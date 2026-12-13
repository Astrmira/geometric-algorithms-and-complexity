// Integer certificate for the three-dimensional greedy charging bound.
// See notes/42_euclidean_three_dimensional_gap.md. C++20, no dependencies.
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <vector>

namespace {
using I = std::int64_t;
using Vec = std::array<I, 3>;

I dot(Vec a, Vec b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }

I ceil_root(I n) {
    I a = 0, b = 32000;
    while (b-a > 1) {
        I m = (a+b)/2;
        if (m*m < n) a = m;
        else b = m;
    }
    return b;
}

// Rays through a square of a cube face. The other two coordinates vary
// independently. The fixed coordinate and the other two use cyclic order.
struct Square {
    int axis;
    I fixed, a, b, side;
    Vec corner[4];
    I norm[4], lo, hi; // squared corner norms, bounds on 2000 times the parameter

    Square(int axis_, I f, I x, I y, I s, bool mutual)
        : axis(axis_), fixed(f), a(x), b(y), side(s) {
        I xmin = 16, xmax = -16, ymin = 16, largest = 0;
        for (int i=0; i<4; ++i) {
            Vec& u = corner[i];
            u[axis] = fixed;
            u[(axis+1)%3] = a + (i&1)*side;
            u[(axis+2)%3] = b + (i>>1)*side;
            norm[i] = dot(u,u);
            largest = std::max(largest, norm[i]);
            xmin = std::min(xmin, u[0]);
            xmax = std::max(xmax, u[0]);
            ymin = std::min(ymin, u[1]);
        }
        // Outward bounds from 1.7 < sqrt(3) < 1.8.
        lo = 0;
        if (mutual || ymin > 0)
            lo = std::max<I>(0, 1000*xmin + (ymin >= 0 ? 1700 : 1800)*ymin);
        hi = 2000*xmax;
        if (mutual) hi = std::min(hi, ceil_root(1000000*largest));
    }
    bool possible() const { return hi > 0 && lo <= hi; }
};

// Three necessary inequalities, each tested separately. If one of them
// fails throughout the two squares, the pair can be discarded.
bool compatible(const Square& a, const Square& b) {
    bool angle = false, forward = false, backward = false;
    for (int i=0; i<4; ++i) for (int j=0; j<4; ++j) {
        I v = 2*dot(a.corner[i], b.corner[j]);
        angle    |= v <= 0 || v*v <= a.norm[i]*b.norm[j];
        forward  |= v*a.lo <= a.norm[i]*b.hi;
        backward |= v*b.lo <= b.norm[j]*a.hi;
        if (angle && forward && backward) return true;
    }
    return false;
}

struct Check {
    bool mutual;
    int need;
    std::vector<Square> initial;
    const Square* picked[7]{};
    I levels[4]{};

    explicit Check(bool both) : mutual(both), need(both ? 6 : 7) {
        for (int axis=0; axis<3; ++axis)
            for (I f : {-16,16})
                for (I a=-16; a<16; a+=8) for (I b=-16; b<16; b+=8) {
                    Square s(axis,f,a,b,8,mutual);
                    if (s.possible()) initial.push_back(s);
                }
    }

    // At level zero choose unordered lists of distinct initial squares.
    // Later levels choose one of the four children of each chosen square.
    bool search(int depth, int at, int first) {
        if (at == need) {
            ++levels[depth];
            if (depth == 3) return true;
            return search(depth+1,0,0);
        }
        if (!depth) {
            for (int i=first; i+need-at<=static_cast<int>(initial.size()); ++i) {
                int j = 0;
                while (j<at && compatible(initial[i], *picked[j])) ++j;
                if (j<at) continue;
                picked[at] = &initial[i];
                if (search(0,at+1,i+1)) return true;
            }
        } else {
            const Square* parent = picked[at];
            I w = parent->side/2;
            for (I i : {0,1}) for (I j : {0,1}) {
                Square s(parent->axis, parent->fixed, parent->a+i*w, parent->b+j*w, w, mutual);
                if (!s.possible()) continue;
                int k = 0;
                while (k<need && (at==k || compatible(s,*picked[k]))) ++k;
                if (k<need) continue;
                picked[at] = &s;
                if (search(depth,at+1,0)) return true;
                picked[at] = parent;
            }
        }
        return false;
    }
};
} // namespace

int main() {
    for (bool mutual : {true,false}) {
        Check proof(mutual);
        bool survivor = proof.search(0,0,0);
        std::cout << (mutual ? "mutual" : "one-way") << " boxes " << proof.initial.size()
                  << " need " << proof.need << " surviving tuples";
        for (auto n : proof.levels) std::cout << ' ' << n;
        std::cout << '\n';
        if (survivor) return 1;
    }
}
