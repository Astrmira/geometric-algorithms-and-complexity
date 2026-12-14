# C5, H58 without a K4: every diamond needs a disjoint partner

In the sixteen-distinct-site, bounded open Euclidean ball problem in three dimensions (minimum strong net size 12 for traces of size at least three), H denotes the complement of the exact two-site trace graph. Suppose H has 58 edges and no four-clique. Then it contains a diamond and **each** diamond has a disjoint diamond. This does not exclude packings of two or more or establish realizability.

## Why only five attachment searches suffice

If H is diamond-free, take a densest four-set. It has exactly four edges: otherwise there is no four-cycle, so every pair has at most one common neighbor. That would give Σ choose(deg,2) ≤ 120, whereas balancing 116 incidences over 16 vertices gives at least 364. The only possibilities are a cycle and a paw. Alternatively, suppose a diamond has no disjoint partner; select it as the densest four-set (five edges). Either way, the remainder R is a diamond-free twelve-set with at most 31 edges by the [induced diamond-free cap](../c5-h60-equality-structure/README.md).

Each exterior vertex sends at most two edges into a densest four-set: on those five sites its degree is minimal, and minimum degree ≥3 would mean a five-clique minus at most two disjoint edges, violating the common-neighborhood matching rule (take the endpoints of a missing edge, or any pair if complete). Thus R has E=30 or 31 in the first case and 29, 30 or 31 in the second. The deficit from 24 attachment edges is respectively E−30 or E−29. In particular the diamond case at E=31 includes **both** two singly attached vertices and a single unattached vertex.

## Completeness of the exact search

As in [the H59 exterior enumeration](../c5-h59-every-diamond-paired/README.md), pick a maximum four-block in R, then a maximum block in its remaining eight vertices, then the last four. The nine allowed shapes omit K4 and diamond. Internal counts are nonincreasing. Each of the three joins has size ≤8 by the preceding greedy bound; when block counts tie the reverse vertex cap applies as well. Their total is E minus the three internal counts (at least 17 for this total). Enumerate every compatible size and every labeled join. Normalize only the last-two-block join under its internal automorphisms, leaving their joins to the first block unrestricted. Check actual maxima on eight and twelve vertices. Discard an isomorphic repeat only with an exact adjacency-preserving permutation, never by signature alone.

At each representative try every outside vertex's mask with at most two anchor neighbors within the remaining deficit, branching on a smallest remaining domain. In the diamond-anchor search additional diamonds are allowed. During partial assembly only persistent obstructions are used: a common neighborhood has at most five vertices, induces a matching, and at size five has at most one edge; for adjacent endpoints its induced edges would create K4. For each H edge, sites other than its endpoints adjacent to at least two common neighbors are forced completions. At most three can occur; three must be independent and cannot be shared by different edges. Two adjacent forced completions impose [reciprocal partnership](../c5-reciprocal-diagonal-completions/README.md) and exclude extras by independence at saturation. Further edges cannot destroy a witness, and exceeding a saturation count is itself a violation. At full depth every four-set must touch ≥22 edges by the [twelve-site cap](../c5-h12-strength/README.md). No 59-edge touch, cross-size or packing hypothesis is reused.

## Replay

The streams are regenerated, not committed. DIAMOND.txt counts all surviving charts before deduplication, then the search on representatives. FREE.txt uses the same representatives. All five attachment profiles have zero leaves.

    for f in d29 t29; do g++ -O3 -std=c++17 "$f.cpp" -o "$f"; done
    for e in 31 30 29; do
      ./d29 "$e" > "S$e.txt"; tail -1 "S$e.txt"
      ./t29 62 "$((e-29))" 0 < "S$e.txt"
    done | diff - DIAMOND.txt
    sha256sum -c STREAMS.sha256
    for e in 31 30; do for m in 30 39; do
      ./t29 "$m" "$((e-30))" 0 < "S$e.txt"
    done; done | diff - FREE.txt
