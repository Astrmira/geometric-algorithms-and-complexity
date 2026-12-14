# C5: 62 exact pair traces would require a K4-free complement

In the sixteen-distinct-site Euclidean-three-space C5 problem (bounded open balls, minimum strong net size 12 for balls containing at least three sites), let H be the complement of the exact two-site trace graph. **H cannot have 58 edges and a four-clique.** This is a necessary condition for equality at 62 traces, not a global exclusion of equality.

Fix such a clique C. Exterior sites have at most two neighbors inside C. Let u have fewer than two and z have none, counted inside u. Of the 58 edges, six are internal, 24−u−z cross and E=28+u+z are exterior. The [induced twelve-site cap](../c5-h12-strength/README.md) implies E≤36, i.e. u+z≤8. Thus the sum of visible deficits 2−attachment count for any fully visible clique and sites whose incident edges to it are known is at most **eight**. The corresponding full-graph touch lower bound is **22** for each four-set. Neither stronger H59 threshold is used.

All rejection tests are on induced subgraphs. For every pair its common neighborhood has size at most five, induces maximum degree at most one, and at size five contains at most one edge. For an H edge ab, each vertex other than a,b adjacent to two of their common neighbors gives a forced completion. Their union has size at most three; a saturated triple is independent and cannot serve two distinct edges. If two forced completions themselves form an H edge, the [reciprocal-diagonal rule](../c5-reciprocal-diagonal-completions/README.md) makes the two edges unique partners: further completions in either direction would contradict independence at saturation. Witnesses persist on adding sites. For any visible four-clique the deficits 2−attachment count over visible exterior sites are nonnegative and their sum is at most eight by the same twelve-site cap on its full exterior. A doubled label occurs at most three times and a triple is independent (completions of the opposite edge). These guards apply also to an individual vertex attached to R, because its adjacency to R is then fully known. No unknown incident edge to a future site is counted as absent.

## E ≤ 32: enumerate the double labels

A doubly attached site carries its clique pair as label. Distinct intersecting labels ij, ik at adjacent sites s,t would put i,k,s in the common neighborhood of j,t with i adjacent to both others, impossible. Complementary label classes of sizes a,b therefore contribute together at most ab+[a=2]+[b=2] ≤ 3(a+b)/2 internal edges, since triples are independent. For u=0 or 1 this bounds total edges by 6+24−u+floor(3(12−u)/2)+u(12−u), at most 56. For all six profiles 2≤u≤4, z≤u, u+z≤4 use the [double-label enumeration](../c5-h59-k4-u4-closure/README.md), with target 58, deficit eight and touch 22. Enumerate class sizes up to anchor permutation, all eligible double edges, and every internal nondouble graph up to isomorphism. With r internal nondouble edges and degrees dᵢ there, the mixed edge count M satisfies

    (u−1)M ≤ choose(u,2)(12−u+5) − Σ choose(dᵢ,2).

Indeed each double site with t nondouble neighbors contributes choose(t,2) ≥ (u−1)t−choose(u,2) to the summed common-neighbor count over all pairs of nondoubles. Balanced degrees minimize the quadratic correction at fixed r and give a safe preliminary cap. M must be positive because E≥30 while double and nondouble internal edges together number at most 15+6. Test all admissible new vertices against the core, then every ordered mixed assignment respecting the internal graph and zero-label count, retaining all necessary guards. SMALL.txt gives zero leaves.

## E ≥ 33: enumerate the exterior before attaching C

1. Choose a densest four-set A in R, then a densest four-set B in R−A, leaving D. Internal counts are nonincreasing. An exterior site into a densest four-set has at most two neighbors: otherwise on those five sites the omitted site has minimum degree ≥3, impossible under the common-neighborhood matching rule (audit checks all 1,024 labeled masks). This bounds each join by eight. Reverse caps hold only for tied internal counts, when the second block is also densest at that stage. The eleven shapes cover all four-site graphs. Enumerate every compatible join size and labeled 4×4 mask. Normalize BD under B,D internal automorphisms; independently normalize AB under A automorphisms only, keeping the already fixed B labels. AD remains fully labeled. Two-block maximum tests and the full maximum test enforce the greedy choices. No restriction between different joins is inferred from their separate normalizations.
2. Bucket the surviving R charts by degree, adjacency and codegree signatures. Discard a repeat **only** after an exact adjacency-preserving bijection is found, never by signature equality alone. Every possible C attachment is still allowed on the representative.
3. For each of the four interchangeable vertices of C select one entire subset of R, in nonincreasing order of cardinality and then bitmap (repetitions allowed). Pretest all 4,096 subsets as single vertices. Each selected vertex joins all previously selected vertices of C. Never use any exterior column more than twice. With i vertices assigned and L edges still needed out of the original 52−E, the next size d must satisfy d≤L≤(4−i)d by ordering. At every step use only the hereditary guards above; all four-site touch bounds are checked at full depth but not needed. No candidate even reaches the third anchor.

| E | twelve charts tested | surviving rows | nonisomorphic R | after one anchor | after two | after three |
|---:|---:|---:|---:|---:|---:|---:|
|33|1475895841|2654409|25135|159620|10002|0|
|34|379582706|144981|712|2200|127|0|
|35|76761839|5141|17|24|28|0|
|36|12651551|7|2|30|135|0|

## Replay

Generated exterior streams are hashed but not committed. No spatial optimization or floating solver is used.

    for f in small outer attach; do g++ -O3 -std=c++17 "$f.cpp" -o "$f"; done
    for u in 2 3 4; do for z in $(seq 0 "$u"); do
      if [ $((u+z)) -le 4 ]; then ./small "$u" "$z"; fi
    done; done | diff - SMALL.txt
    for e in 33 34 35 36; do ./outer "$e" > "$e.txt" 2> "$e.log"; tail -1 "$e.log"; done | diff - COUNTS.txt
    sha256sum -c STREAMS.sha256
    for e in 33 34 35 36; do ./attach "$e" < "$e.txt"; done | diff - RESULTS.txt
    python -B audit.py | diff - AUDIT.txt
