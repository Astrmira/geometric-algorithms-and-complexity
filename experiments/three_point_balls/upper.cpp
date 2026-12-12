// Exhaustive upper bound for three-point traces. See notes/39_three_point_ball_extremals.md.
// A vertex is one bit, a set of vertices is their bitwise OR. No geometric
// coordinates, floating point predicates, files or external solvers are used.
#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <memory>
#include <stdexcept>
#include <unordered_set>
#include <utility>
#include <vector>

namespace {
using std::popcount;
using Mask = unsigned;
using Bits = std::uint64_t;
constexpr int max_n = 11;
constexpr int subsets = 1 << max_n;
constexpr int bases = 462;    // C(11,5) = C(11,6)
constexpr int quadruples = 330;
constexpr int max_facets = 44;  // f3 = f1 - f0 <= C(11,2) - 11
using Key = std::vector<std::uint16_t>;

void require(bool ok, const char *message) {
    if (!ok) throw std::logic_error(message);
}

template<typename T> constexpr T low(T x) { return x & (T(0) - x); }
constexpr int index_of(Mask vertex) { return std::countr_zero(vertex); }
constexpr Mask bit(int i) { return 1u << i; }

// Iterate over the individual bits of a mask in increasing order.
struct Vertices {
    Mask left;
    Vertices begin() const { return *this; }
    Vertices end() const { return {0}; }
    bool operator!=(Vertices other) const { return left != other.left; }
    Mask operator*() const { return low(left); }
    void operator++() { left &= left - 1; }
};

struct Hash {
    std::size_t operator()(const Key& faces) const {
        Bits result = 0;
        for (auto f : faces) result = 1000003 * result + f;
        return result;  // unordered_set also compares the entire vector
    }
};

// Boundary of a simplicial 4-polytope. opposite[abc] consists of the
// two possible fourth vertices. neighbors[i] uses ordinary vertex indices.
struct Boundary {
    Mask full;
    int count;
    Mask facet[max_facets], neighbors[max_n], opposite[subsets];
    void reset(Mask vertices) {
        full = vertices;
        count = 0;
        std::fill_n(neighbors, max_n, 0u);
        std::fill_n(opposite, full + 1, 0u);
    }
    void add(Mask f) {
        require(count < max_facets, "facet storage exceeded");
        facet[count++] = f;
        for (Mask v : Vertices{f}) {
            neighbors[index_of(v)] |= f ^ v;
            opposite[f ^ v] |= v;
        }
    }
    Mask adj(Mask v) const { return neighbors[index_of(v)]; }
    bool edge(Mask e) const { return (adj(low(e)) & e) != 0; }
    bool closed() const {
        for (int i = 0; i < count; ++i)
            for (Mask v : Vertices{facet[i]})
                if (popcount(opposite[facet[i] ^ v]) != 2) return false;
        return true;
    }

    // A tie-breaking invariant, not an isomorphism test. Smaller degrees
    // come first, followed by a histogram of incident edge valences.
    Bits priority(Mask a) const {
        Bits key = Bits(popcount(adj(a))) << 48;
        for (Mask b : Vertices{adj(a)}) {
            int valence = 0;
            for (Mask c : Vertices{adj(a) & adj(b)})
                valence += (opposite[a|b|c] != 0);
            key += Bits(1) << (4 * valence);
        }
        return key;
    }

    // Number an ordered initial facet 0,1,2,3. A labeled ridge with one
    // known opposite vertex uniquely determines the next label. Connectedness
    // of the facet graph suffices. Only relabeled lists of actual facets are
    // stored. A failure to identify two copies would only cause extra work.
    Key relabel() const {
        Bits rank[max_n];
        for (Mask v : Vertices{full}) rank[index_of(v)] = priority(v);
        using Order = std::array<int,4>;
        using Colors = std::array<Bits,4>;
        Colors minimum;
        minimum.fill(~Bits(0));
        Key best;
        for (int j = 0; j < count; ++j) {
            Order order;
            int k = 0;
            for (Mask v : Vertices{facet[j]}) order[k++] = index_of(v);
            do {
                Colors code{rank[order[0]], rank[order[1]], rank[order[2]], rank[order[3]]};
                if (code > minimum) continue;
                if (code < minimum) { minimum = code; best.clear(); }
                Mask old[max_n], label[max_n]{};
                int used = 0;
                auto name = [&](Mask v) {
                    old[used] = v;
                    label[index_of(v)] = bit(used++);
                };
                for (int i : order) name(bit(i));
                Mask known = facet[j];
                while (known != full) {
                    Mask add = 0;
                    for (int i = 2; i < used && !add; ++i)
                        for (int b = 1; b < i && !add; ++b)
                            for (int a = 0; a < b && !add; ++a) {
                                Mask tips = opposite[old[i] | old[b] | old[a]];
                                if (tips & known) add = tips & ~known;
                            }
                    if (!add) {
                        Key original;
                        for (int i = 0; i < count; ++i)
                            original.push_back(static_cast<std::uint16_t>(facet[i]));
                        std::sort(original.begin(), original.end());
                        return original;
                    }
                    name(add);
                    known |= add;
                }
                Key candidate;
                candidate.reserve(count);
                for (int i = 0; i < count; ++i) {
                    Mask f = 0;
                    for (Mask v : Vertices{facet[i]}) f |= label[index_of(v)];
                    candidate.push_back(static_cast<std::uint16_t>(f));
                }
                std::sort(candidate.begin(), candidate.end());
                if (best.empty() || candidate < best) best.swap(candidate);
            } while (std::next_permutation(order.begin(), order.end()));
        }
        require(!best.empty(), "empty boundary");
        return best;
    }
};

// Each row lists the eligible triples of a four-set lacking a triangular
// face. A nonfacial cut triple induces a path on three boundary vertices.
struct Cover {
    struct Row { int size; Mask item[4]; };
    Row rows[quadruples];
    int count;
    bool build(const Boundary& b, const std::vector<Mask>& quads) {
        count = 0;
        for (Mask q : quads) {
            bool face = false;
            for (Mask v : Vertices{q}) if (b.opposite[q ^ v]) { face = true; break; }
            if (face) continue;
            Row& r = rows[count++];
            r.size = 0;
            for (Mask v : Vertices{q}) {
                Mask t = q ^ v;
                int edges = 0;
                for (Mask x : Vertices{t}) edges += b.edge(t ^ x);
                if (edges == 2) r.item[r.size++] = t;
            }
            if (r.size == 0) return false;
        }
        return true;
    }
};

// A bit in a six-set's 64-bit domain denotes an assignment to its six
// sorted 5x5 minor signs. Cofactor signs alternate, hence XOR with 101010.
// Both global sign choices give the same Radon partition.
struct Rule { int circuit; Bits patterns; };
struct Circuit {
    int minor[6];
    struct Partition { Mask a,b; Bits patterns; };
    std::vector<Partition> splits;
};

struct Tables {
    Mask full;
    int id[subsets]{}, num_bases = 0;
    std::vector<Mask> triples, quads;
    std::vector<Circuit> circuits;
    std::vector<Rule> blocks[subsets];
    std::vector<int> uses[bases];
    std::vector<std::array<int,6>> plucker[bases];
    Bits positive[6]{};

    explicit Tables(int n) : full(bit(n) - 1) {
        for (Mask s = 1; s <= full; ++s) {
            if (popcount(s) == 3) triples.push_back(s);
            if (popcount(s) == 4) quads.push_back(s);
            if (popcount(s) == 5) id[s] = num_bases++;
        }
        for (int m = 0; m < 6; ++m)
            for (int j = 0; j < 64; ++j)
                if (j & bit(m)) positive[m] |= Bits(1) << j;
        for (Mask s = 1; s <= full; ++s) if (popcount(s) == 6) {
            int k = static_cast<int>(circuits.size());
            Circuit h;
            int j = 0;
            for (Mask x : Vertices{s}) {
                h.minor[j++] = id[s ^ x];
                uses[id[s ^ x]].push_back(k);
            }
            // Each unordered 2+4 or 3+3 split once. A singleton would be
            // inside the convex hull of the other five. An empty side is
            // impossible because the coefficients sum to zero.
            for (Mask a = s; a; a = (a - 1) & s) {
                Mask b = s ^ a;
                if (popcount(a) != 2 && !(popcount(a) == 3 && a < b)) continue;
                int signs = 0b101010;
                for (Mask x : Vertices{a}) signs ^= bit(popcount(s & (x - 1)));
                Bits patterns = (Bits(1) << signs) | (Bits(1) << (63 ^ signs));
                h.splits.push_back({a, b, patterns});
                for (Mask t : triples)
                    if ((t & s) == a || (t & s) == b)
                        blocks[t].push_back({k, patterns});
            }
            circuits.push_back(std::move(h));
        }
        require(num_bases <= bases && circuits.size() <= bases, "bad table size");
        for (Mask t : triples) for (Mask q : quads) if (!(t & q)) {
            Mask a = low(q), b = low(q ^ a), c = low(q ^ a ^ b), d = q ^ a ^ b ^ c;
            std::array<int,6> h{id[t|a|b], id[t|c|d], id[t|a|c],
                                id[t|b|d], id[t|a|d], id[t|b|c]};
            for (int i : h) plucker[i].push_back(h);
        }
    }
};

// Necessary conditions only. Partial orientations need not extend to a
// chirotope. Even a partial solution survives to the next enumeration level.
struct State {
    const Tables& g;
    const Cover& cover;
    signed char selected[subsets]{};   // +1 required, -1 disabled, 0 open
    signed char sign[bases]{};
    int pending[bases]{}, size = 0, next_domain = 0, next_gp = 0;
    Bits domain[bases]{};

    State(const Tables& tables, const Cover& rows) : g(tables), cover(rows) {}

    bool assign(int i, int value) {
        if (sign[i]) return sign[i] == value;
        sign[i] = static_cast<signed char>(value);
        pending[size++] = i;
        return true;
    }

    bool initialize(const Boundary& b) {
        // Reversing ambient orientation allows one arbitrary sign.
        Mask first = b.facet[0];
        assign(g.id[first | low(g.full ^ first)], 1);
        int previous;
        do {
            previous = size;
            for (int i = 0; i < b.count; ++i) {
                Mask f = b.facet[i];
                auto parity = [&](Mask x) { return popcount(f & (x - 1)) % 2 ? -1 : 1; };
                int side = 0;
                for (Mask x : Vertices{g.full ^ f}) {
                    int value = sign[g.id[f|x]];
                    if (value) { side = value * parity(x); break; }
                }
                if (!side) continue;
                for (Mask x : Vertices{g.full ^ f})
                    if (!assign(g.id[f|x], side * parity(x))) return false;
            }
        } while (previous != size);

        for (std::size_t k = 0; k < g.circuits.size(); ++k) {
            for (auto [a, c, mask] : g.circuits[k].splits) {
                // A proper face cannot intersect the hull of the other side.
                if (popcount(a) == 2 ? b.edge(a) : (b.opposite[a] || b.opposite[c]))
                    continue;
                domain[k] |= mask;
            }
            if (!domain[k]) return false;
        }
        return true;
    }

    bool narrow(int k, Bits mask) {
        if (!mask) return false;
        if (domain[k] == mask) return true;
        domain[k] = mask;
        for (int j = 0; j < 6; ++j) {
            int i = g.circuits[k].minor[j];
            if (!(mask & g.positive[j]) && !assign(i, -1)) return false;
            if (!(mask & ~g.positive[j]) && !assign(i, 1)) return false;
        }
        return true;
    }

    bool propagate() {
        while (next_gp < size) {
            while (next_domain < size) {
                for (int k : g.uses[pending[next_domain++]]) {
                    Bits mask = domain[k];
                    for (int j = 0; j < 6; ++j) {
                        int value = sign[g.circuits[k].minor[j]];
                        if (value) mask &= (value > 0 ? g.positive[j] : ~g.positive[j]);
                    }
                    if (!narrow(k, mask)) return false;
                }
            }
            for (const auto& h : g.plucker[pending[next_gp++]]) {
                // [Tab][Tcd] - [Tac][Tbd] + [Tad][Tbc] = 0.
                int x =  sign[h[0]] * sign[h[1]];
                int y = -sign[h[2]] * sign[h[3]];
                int z =  sign[h[4]] * sign[h[5]];
                int sum = x + y + z;
                if (sum == 3 || sum == -3) return false;
                if (sum != 2 && sum != -2) continue;
                int j = !x ? 0 : (!y ? 2 : 4);
                int u = h[j], v = h[j+1];
                if (!sign[v]) std::swap(u, v);
                int product = (j == 2 ? sum : -sum) / 2;
                if (sign[v] && !assign(u, product * sign[v])) return false;
            }
        }
        return true;
    }

    bool take(Mask triple) {
        selected[triple] = 1;
        for (auto [k, mask] : g.blocks[triple])
            if (!narrow(k, domain[k] & ~mask)) return false;
        return true;
    }

    bool possible(Mask t) {
        if (selected[t]) return selected[t] > 0;
        for (auto [k, mask] : g.blocks[t])
            if (!(domain[k] & ~mask)) {
                selected[t] = -1;
                return false;
            }
        return true;
    }

    bool solve() {
        for (;;) {
            if (!propagate()) return false;
            int shortest = 5;
            Mask branch = 0;
            bool changed = false;
            for (int i = 0; i < cover.count; ++i) {
                const auto& r = cover.rows[i];
                int left = 0;
                Mask choice = 0;
                for (int j = 0; j < r.size; ++j) {
                    Mask t = r.item[j];
                    if (selected[t] > 0) { left = 5; break; }
                    if (possible(t)) { ++left; choice = t; }
                }
                if (!left) return false;
                if (left == 1) {
                    if (!take(choice)) return false;
                    changed = true;
                } else if (left < shortest) {
                    shortest = left;
                    branch = choice;
                }
            }
            if (changed) continue;
            if (!branch) return true;
            auto include = std::make_unique<State>(*this);
            if (include->take(branch) && include->solve()) return true;
            selected[branch] = -1;
        }
    }
};

struct Level {
    const Tables& g;
    Boundary old, child;
    Cover cover;
    Bits around[subsets], adjacent[max_facets];
    int remaining[max_n];
    std::unordered_set<Key, Hash> candidates;
    Bits regions = 0, tested = 0;

    explicit Level(const Tables& tables) : g(tables) {}

    void inspect(Bits region, Mask support, int degree) {
        ++regions;
        for (Mask w : Vertices{old.full ^ support})
            if (remaining[index_of(w)] < degree) return;
        Mask apex = old.full + 1;
        child.reset(g.full);
        for (int i = 0; i < old.count; ++i) {
            Mask f = old.facet[i];
            if (!(region & (Bits(1) << i))) { child.add(f); continue; }
            for (Mask x : Vertices{f}) {
                Mask ridge = f ^ x;
                if (around[ridge] & ~region)
                    child.add(ridge | apex);
            }
        }
        if (popcount(child.adj(apex)) != degree || !child.closed()) return;
        // We can delete a least-priority vertex. Ties are all retained.
        Bits priority = child.priority(apex);
        for (Mask w : Vertices{old.full})
            if (popcount(child.adj(w)) == degree && child.priority(w) < priority) return;
        ++tested;
        if (cover.build(child, g.quads)) candidates.insert(child.relabel());
    }

    // Connected sets in the dual graph. At each node, an already tried
    // frontier facet is excluded from every subsequent sibling branch.
    void grow(Bits region, Bits available, Bits frontier, Mask support, int lost) {
        int d = popcount(support);
        if (popcount(region) == d - 3 + lost) inspect(region, support, d);
        while (frontier) {
            Bits chosen = low(frontier);
            frontier ^= chosen;
            available &= ~chosen;
            int i = std::countr_zero(chosen);
            Bits next = region | chosen;
            Mask f = old.facet[i];
            Mask enlarged = support | f;
            int needed = popcount(enlarged);
            Mask removed[6];
            int count = 0;
            for (Mask x : Vertices{f}) for (Mask y : Vertices{f & (x-1)}) {
                if (around[x|y] & ~next) continue;
                removed[count++] = x|y;
                --remaining[index_of(x)];
                --remaining[index_of(y)];
            }
            // Deleted old edges never return as the region grows. Each
            // old vertex can gain at most the one edge to the new vertex.
            bool viable = true;
            for (Mask x : Vertices{old.full})
                if (remaining[index_of(x)] + 1 < needed) { viable = false; break; }
            if (viable)
                grow(next, available, frontier | (adjacent[i] & available), enlarged, lost + count);
            for (int j = 0; j < count; ++j)
                for (Mask x : Vertices{removed[j]}) ++remaining[index_of(x)];
        }
    }

    void extend(const Key& key) {
        old.reset(g.full >> 1);
        for (Mask f : key) old.add(f);
        std::fill_n(around, old.full + 1, Bits(0));
        for (Mask a : Vertices{old.full}) remaining[index_of(a)] = popcount(old.adj(a));
        for (int i = 0; i < old.count; ++i) {
            Mask f = old.facet[i];
            for (Mask x : Vertices{f}) {
                around[f^x] |= Bits(1) << i;
                for (Mask y : Vertices{f & (x-1)}) around[x|y] |= Bits(1) << i;
            }
        }
        for (int i = 0; i < old.count; ++i) {
            Mask f = old.facet[i];
            adjacent[i] = 0;
            for (Mask x : Vertices{f}) adjacent[i] |= around[f^x];
        }
        Bits available = (Bits(1) << old.count) - 1;
        for (int i = 0; i < old.count; ++i) {
            Bits root = Bits(1) << i;
            available ^= root;
            grow(root, available, adjacent[i] & available, old.facet[i], 0);
        }
    }
};

void run() {
    std::vector<Key> parents{{15, 23, 27, 29, 30}};  // facets of the 4-simplex
    std::cout << "n parents regions tested candidates survivors\n";
    for (int n = 6; n <= max_n; ++n) {
        Tables tables(n);
        Level level(tables);
        for (const Key& p : parents) level.extend(p);
        std::cout << n << ' ' << parents.size() << ' ' << level.regions << ' '
                  << level.tested << ' ' << level.candidates.size() << std::flush;
        parents.clear();
        for (const Key& k : level.candidates) {
            auto& b = level.child;
            b.reset(tables.full);
            for (Mask f : k) b.add(f);
            require(level.cover.build(b, tables.quads), "relabeling failure");
            State state(tables, level.cover);
            if (state.initialize(b) && state.solve()) parents.push_back(k);
        }
        std::cout << ' ' << parents.size() << std::endl;
        if (n == 10) require(!parents.empty(), "lost all ten-point witnesses");
    }
    require(parents.empty(), "eleven-point candidates remain");
}
}  // namespace

int main() {
    try { run(); }
    catch (const std::exception& e) { std::cerr << e.what() << '\n'; return 1; }
}
