# C5 H59: every K4 has at least five nondouble exterior sites

Under the inherited sixteen-site C5 hypotheses, let H have 59 edges and fix a four-clique C. Among its twelve exterior sites let u have at most one neighbor in C and z have zero. The outside anchor cap is two. The four-deletion touch bound 23 gives u+z≤7, and the exterior edge total is 29+u+z. Prior category bounds exclude u=0,1 (at most 48,56 total edges). All eleven exact strata u=2,3,4 and 0≤z≤min(u,7−u) are excluded here. Thus every K4 in a hypothetical H59 has 5≤u≤7, with z≤7−u. Higher u and physical realizability remain outside this result.

Label all double attachments by their clique pair. Each label has capacity three by forced completion of the opposite clique edge; a triple of one label is independent. Distinct intersecting labels cannot be adjacent by the induced matching requirement on common neighborhoods. Complementary labels and equal labels occurring twice both remain eligible, so no H60-only linear clique-overlap theorem is used. Enumerate all double cores modulo the 24 anchor permutations. Fix every possible internal nondouble graph up to isomorphism. By summing the common-neighborhood size cap over pairs of nondoubles, their mixed-edge total is at most the integer floor of

    [choose(u,2)(12−u+5)−sum choose(deg_internal,2)]/(u−1).

For each internal edge count a degree-balanced sum lower-bounds the quadratic correction, so this gives the initial sound outer bound too. Enumerate every exact mixed attachment with the correct number of zero/one anchor neighbors, keeping the actual internal nondouble edges in each induced prefix. Enforce the inherited local common-neighborhood, forced completion, saturation and reciprocal guards, the current deficit≤7 for every visible four-clique, and all final four-deletion touch bounds. No H60 equality profile or numeric solver is used.

    g++ -O3 -std=c++17 k59.cpp -o k59
    for u in 2 3 4; do for z in $(seq 0 "$u"); do
      if [ $((u+z)) -le 7 ]; then ./k59 "$u" "$z"; fi
    done; done | diff - RESULTS.txt
    python -B audit.py | diff - AUDIT.txt
