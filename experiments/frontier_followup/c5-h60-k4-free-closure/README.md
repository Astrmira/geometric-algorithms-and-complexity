# C5 H60: residual-first exact search for the remaining diamond joins

The inherited C5 setting has sixteen sites and H is the complement of the exact bounded-open-ball two-site trace graph. This packet treats **60 edges and K4-free H**. Its starting point is the prior proof that every diamond has a disjoint diamond, that all joins between disjoint diamonds have size e in {4,5,6}, and that three disjoint diamonds cannot occur. The companion four-edge-join replay excludes e=4. Here we test all outstanding e=5,6 strata; the K4-containing equality case is not examined.

## Coverage and monotone restrictions

For a selected disjoint pair of diamonds A,B, let R consist of the other eight vertices. Every residual v sees at most two vertices of each anchor diamond: if it sees a triangle, those four vertices form K4; otherwise it sees both tips and a center. Then the common H neighborhood of the tips contains both centers and that outside vertex, and one center has two internal neighbors there, forbidden. The previous deficit theorem gives deficits dA,dB≤e−3 from 16 attachments into R, and
\[
 |E(R)|=18-e+d_A+d_B.
\]
Since R is diamond-free by the no-three-diamonds theorem, its four-block decomposition gives |E(R)|≤16. The program enumerates E from 18−e to 16, with exact sum dA+dB=E−(18−e). Thus e=5 tests E=13 through 16 and e=6 tests E=12 through 16.

Use the same four-block chart cover as the preceding residual census: choose a densest four-block, identify it and its four-complement with their unlabeled internal four-vertex representatives, and enumerate their cross masks modulo **independent internal** automorphisms. The source uses the inherited outside-to-densest cap of two, using it on the reverse direction only when the two blocks tie for maximum. It verifies the first block is actually densest, the graph diamond-free and the inherited monotone predicate safe. Chart counts need not give pairwise nonisomorphic R.

For a residual subset S and x in A∪B, each pair in S may acquire at most its remaining cap of five common H neighbors. Using deg_S(x)≤1+binom(deg_S(x),2), the deficit on S is therefore at least the positive part of
\[
 4|S|-8-\sum_{\{u,v\}\subseteq S}\big(5-|N_R(u)\cap N_R(v)|\big).
\]
Take the maximum sum of these bounds over disjoint subsets of R. The code computes this by subset recurrence on the 256 masks; it rejects only if the lower bound exceeds the total available deficit.

For each retained R, enumerate all 11 possible zero-, one-, or two-anchor types per residual vertex into one labeled diamond, with total deficit at most min(e−3,dA+dB). Keep the **whole** known R during one-vertex, two-vertex and live induced tests, and branch on all remaining types at the most constrained vertex. Use only monotone necessary safe conditions; in particular forced triple witnesses persist under addition of edges, and crossing reciprocal partners remain obligations even if later witnesses enlarge the forced sets. If a size-limited forbidden pattern gains more witnesses, it still violates its size cap.

Take the Cartesian products of the labeled single-anchor assignments with complementary deficits. Swapping the names A and B allows dA≤dB before attachment assignment without loss. With both anchor attachments present and no A–B edges yet, discard prefixes failing safe or already containing K4. For every other prefix add every e-edge join bitmap satisfying the inherited attachment cap into each anchor diamond, a necessary common-neighbor filter and K4-free filter on the eight anchors alone. No join bitmap is discarded for a symmetry relative to either attachment. The exact final graph must have 60 edges; apply safe and K4-free checks, the inherited all-disjoint-pair condition, and the 24-edge deletion lower bound for each four-set.

## Analytic closure of e=6, E=16

The prior exact dense residual census (replayed in the four-edge companion) says R at 16 edges is K4,4. Its four residual neighbors on the opposite part contribute four common neighbors for each same-part pair. Therefore for each part P the eight anchors satisfy Σ_x binom(k_P(x),2)≤6. The total number of external attachments into P is at most 8+6=14. Here dA+dB=4, so the total into both parts is 28; each part must have exactly 14. Equality in k≤1+binom(k,2) forces every one of the eight anchors to have exactly one or two neighbors in that part (at k=0 or k≥3 this inequality is strict), and six anchors have two. But no anchor x can have two in *both* parts: take its two neighbors in one part. Their H common neighborhood comprises the four vertices on the opposite part plus x (a set of five, already exhausting the cap). Inside it x has two neighbors, prohibited even by the maximum-degree-one condition. The two six-element anchor sets would have to be disjoint among eight anchors, contradiction.

## Exact replays and scope

The two frozen output files record each complete stratum, including numbers of charts, congestion exclusions, locally attachable charts, backtracking nodes, paired attachment assignments, safe joined-prefix charts, actual join candidates and final passing checks. Every accepted output would emit its explicit sixteen adjacency masks. Zero passing candidates in the eight replayed strata and the analytic E=16 last stratum, together with the e=4 certificate and inherited alternatives, excludes K4-free H60. It does not imply the full strict universal lower bound on the pair trace count while a K4-containing case remains.

    g++ -O3 -std=c++17 residual.cpp -o residual
    ./residual 5 | diff - E5.txt
    for E in 12 13 14 15; do ./residual 6 "$E"; done | diff - E6-replay.txt

The finite check uses C++ integer bitmasks and enumerated graph logic, not a numerical geometry oracle, SAT solver, or assertion of sufficiency for any tested condition. The inherited source is included.
