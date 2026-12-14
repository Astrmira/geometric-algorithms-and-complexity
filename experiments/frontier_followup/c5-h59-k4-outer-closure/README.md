# C5: the universal floor reaches 62 exact pair traces

In the sixteen-distinct-site Euclidean-three-space C5 setting (bounded open balls, minimum strong net size 12 for balls containing at least three sites), let G be the graph of exact two-site traces and H its complement. **G has at least 62 edges.** This is not an attainment claim, a proof of optimality, or the determination of H₁₆.

The [H60 closure](../c5-h60-complete-closure/README.md) gives at most 59 edges in H. [The final K4-free exclusion](../c5-h59-three-diamonds-full-low/README.md) implies any H59 contains a four-clique C. The [small-deficit exclusion](../c5-h59-k4-u4-closure/README.md) implies at least five of its twelve exterior vertices have at most one neighbor in C. Write u for that count and z for the zero-neighbor count. Every exterior vertex has at most two neighbors in C. Thus its twelve-site exterior R has E=59−6−(24−u−z)=29+u+z edges. By the [induced-twelve cap](../c5-h12-strength/README.md), E is 34, 35 or 36. We exclude all three without assuming R is clique-free or that two cliques have limited overlap. This gives |H|≤58, hence |G|≥120−58=62.

## Reversal: classify the exterior before attaching the anchor

All rejection tests are on induced subgraphs. For every pair its common neighborhood has size at most five, induces maximum degree at most one, and at size five contains at most one edge. For an H edge ab, each vertex other than a,b adjacent to two of their common neighbors gives a forced completion. Their union has size at most three; a saturated triple is independent and cannot serve two distinct edges. If two forced completions themselves form an H edge, the [reciprocal-diagonal rule](../c5-reciprocal-diagonal-completions/README.md) makes the two edges unique partners: further completions in either direction would contradict independence at saturation. Witnesses persist on adding sites. For any visible four-clique the deficits 2−attachment count over visible exterior sites are nonnegative and their sum is at most seven by the same twelve-site cap on its full exterior. A doubled label occurs at most three times and a triple is independent (completions of the opposite edge). These guards apply also to an individual vertex attached to R, because its adjacency to R is then fully known. No unknown incident edge to a future site is counted as absent.

1. Choose a densest four-set A in R, then a densest four-set B in R−A, leaving D. Internal counts are nonincreasing. An exterior site into a densest four-set has at most two neighbors: otherwise on those five sites the omitted site has minimum degree ≥3, impossible under the common-neighborhood matching rule (audit checks all 1,024 labeled masks). This bounds each join by eight. Reverse caps hold only for tied internal counts, when the second block is also densest at that stage. The eleven shapes cover all four-site graphs. Enumerate every compatible join size and labeled 4×4 mask. Normalize BD under B,D internal automorphisms; independently normalize AB under A automorphisms only, keeping the already fixed B labels. AD remains fully labeled. Two-block maximum tests and the full maximum test enforce the greedy choices. No restriction between different joins is inferred from their separate normalizations.
2. Bucket the surviving R charts by degree, adjacency and codegree signatures. Discard a repeat **only** after an exact adjacency-preserving bijection is found, never by signature equality alone. Every possible C attachment is still allowed on the representative.
3. For each of the four interchangeable vertices of C select one entire subset of R, in nonincreasing order of cardinality and then bitmap (repetitions allowed). Pretest all 4,096 subsets as single vertices. Each selected vertex joins all previously selected vertices of C. Never use any exterior column more than twice. With i vertices assigned and L edges still needed out of the original 53−E, the next size d must satisfy d≤L≤(4−i)d by ordering. At every step use only the hereditary guards above; all four-site touch bounds are checked at full depth but not needed. No candidate even reaches the third anchor.

| E | twelve charts tested | surviving rows | nonisomorphic R | after one anchor | after two | after three |
|---:|---:|---:|---:|---:|---:|---:|
|34|379582631|144680|708|2200|96|0|
|35|76761839|5141|17|24|0|0|
|36|12651551|7|2|0|0|0|

## Replay

Use a scratch copy for the generated row streams (reproducible, not committed). No spatial optimization or floating solver is involved.

    g++ -std=c++17 -O3 outer.cpp -o outer
    g++ -std=c++17 -O3 attach.cpp -o attach
    for e in 34 35 36; do ./outer "$e" > "$e.txt" 2> "$e.log"; tail -1 "$e.log"; done | diff - COUNTS.txt
    sha256sum -c STREAMS.sha256
    for e in 34 35 36; do ./attach "$e" < "$e.txt"; done | diff - RESULTS.txt
    python -B audit.py | diff - AUDIT.txt
