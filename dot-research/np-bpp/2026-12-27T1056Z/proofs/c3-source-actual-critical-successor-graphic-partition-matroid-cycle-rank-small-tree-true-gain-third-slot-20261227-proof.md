# Actual OR3 critical-successor choice by graphic/partition matroid intersection: cycle-rank small-tree gain and third-slot deficiency

Date: 2026-12-27. C3 sequel to the repeatable 2P2N source theorem, coordinated with NAV's true Hall root forests and C7's paired-token re-pairing. This is a target-independent conditional source-level gain mechanism. All clauses, variables, signs, and row IDs are actual. No raw numerical experiment is used.

## 1. Model and result

Take an arbitrary proper signed OR3 source on n active variables and m distinct clause IDs. The number of occurrences per variable is bounded by D (D=5 in the balanced exact5 source). Let g be its actual Berge girth (incidence cycle length divided by two). At an incumbent w, let h be the actual number of false clauses and t the number with exactly one currently true literal. Call the latter critical. For each critical row r, let o(r) be its sole oldtrue variable and a(r),b(r) the two actual oldfalse variables.

We will choose one successor s(r) from {a(r),b(r)} for each critical row; the selected actual directed edge o(r)->s(r) is labelled r. Its undirected multigraph G has n vertices and t edges. Parallel edges retain separate actual row identities; there are no loops by properness. Let beta(G)=t-n+c(G) be its cycle rank, with isolated vertices counted in c. There is a deterministic polynomial algorithm attaining the minimum possible beta over all actual choices.

Let C range over the selected G's weak components, and beta_C=|E(C)|-|C|+1. Let b_v be the number of ACTUAL originally bad row IDs incident to variable v, and B_C=sum_{v in C} b_v. Define

    A_v = 1 + b_v - outdeg_G(v),

where outdegree counts selected labelled critical arcs. For any positive integer L with D L < g, there is a polynomial-time true strict-gain test whose success is guaranteed when

    3 h > sum_{C : B_C>0} beta_C + n/L.                         (1)

A stronger directly measured sufficient test is that some component C has

    B_C > beta_C + |C|/L.                                     (2)

The algorithm can compute connected pieces and actual clause changes from just the current word. Criterion (1) repeats at every visited incumbent where it holds. There is no assertion that it holds on every YES input or after every earlier gain.

This differs from a matching of all bad/critical demands: no injective false successor is required, no designated bad-root matching is needed, and repeated repair labels count legitimately because each tested small connected support can contain at most ONE variable of any original bad clause. We only use aggregate sums across alternative individual trials to prove that ONE true improving trial exists; we never claim simultaneous gain for overlapping trials.

## 2. Mechanical minimum cycle rank

Construct a ground set with two candidate labelled edges per actual critical row, each from its sole oldtrue to one actual oldfalse. Even coincident endpoint pairs are different edge identities. The partition matroid permits at most one edge per row. The graphic matroid permits undirected forests in this multigraph. Standard deterministic polynomial-time matroid intersection yields a maximum common independent set F, of size r.

For every critical row not yet represented in F, choose either of its two actual edges. Both must individually have endpoints already connected in the forest F, for otherwise adding that edge would be an independent set of size r+1 in BOTH matroids, contradicting maximal cardinality. It follows that arbitrarily completing all omitted row choices never joins different F components. The final selected graph G has t edges, exactly the F components, and rank r in the graphic matroid. Thus beta(G)=t-r.

Conversely, for ANY full successor selection G', a maximum spanning forest of G' is an independent set in both original matroids (one edge per row). Its size is at most r. Hence beta(G')=t-r_graph(G')>=t-r. This proves exact optimum, not only an approximation. The procedure needs no irreducibility, no actual satisfying assignment, and no false-degree cap.

There is also an exact useful minimum-rank formula. Write E_S for the union of BOTH genuine candidate edges of all critical row IDs in subset S. Matroid-intersection min-max gives

    beta_min = max_{S subset of critical rows}
                ( |S| - r_graph(E_S) )
             = max_S ( |S| - |V(S)| + kappa(S) ),             (3)

where V(S) is the union of actual triple variables of those rows and kappa(S) is the number of nonempty connected components of their candidate graph. To verify the first equality directly from the general min-max theorem, for any subset X of candidate edges let S consist of rows having both candidates in X. Then r_partition(E minus X)=t-|S|, and r_graph(X)>=r_graph(E_S). Conversely use X=E_S for any S. Rank in the graphic matroid is |V|-kappa; each row's two alternatives form a connected star on its three distinct actual variables, so kappa(S) agrees with the number of connected components of the actual incidence subhypergraph on S. Empty S has value zero. This formula is a necessary structural interpretation and not a claim that its deficiency is always low.

For fixed selected G we use its original forest F as one actual spanning tree per weak component. The undirected degree bound is at most D because each original source occurrence can participate in at most one selected incident edge from its clause; every selected edge is labelled by a distinct physical critical row.

## 3. Actual gain for a small connected support

Take a nonempty connected vertex set T of one selected spanning tree, with |T|<g. Its connecting tree edges have distinct actual critical row IDs, and subdividing them by their actual row IDs gives a tree subgraph of the original incidence graph.

Any originally bad row or originally multi-true row is not one of these connecting critical row IDs. If such an external row contains two distinct variables in T, its two incidence edges together with the unique connecting incidence-tree path give a simple original incidence cycle of Berge length <=|T|<g. This is impossible. Thus every original bad or multi-true row touches at most one variable from T.

Flip exactly the variables of T. All original multi-true rows remain satisfied, since each has at least two distinct oldtrue literals and at most one touched variable. The number of repaired originally bad row IDs is EXACTLY sum_{v in T} b_v: each touched originally bad row was allfalse and has at most one touched variable, and no untouched bad row changes. This is why the factor three is legitimate, not an assumption of independent repairs.

For a critical row, if its sole oldtrue owner is outside T it stays satisfied. If its owner lies in T and chosen false successor lies in T, that successor becomes true and the row stays satisfied. A critical row can be lost only if its owner is in T and chosen successor is outside T. There may be fewer losses because the other false successor could also flip. The number of these outgoing labelled arcs is

    sum_{v in T} outdeg_G(v) - |E_G(T)|.

The selected spanning-tree connector edges inside T are |T|-1 distinct labelled arcs of G, ignoring direction. Thus |E_G(T)|>=|T|-1; if g is finite and T is as above, in fact extra selected edges would produce an incidence cycle, but the inequality suffices. Subtracting the upper bound on critical losses gives the following actual source-word gain lower bound:

    h(w) - h(w flipped on T)
      >= sum_{v in T} b_v - sum_{v in T} outdeg_G(v) + |T|-1
       = sum_{v in T} A_v - 1.                              (4)

An integer sum of A_v of at least 2 therefore yields a strictly better actual source word. This criterion can permit losing some original critical clauses, unlike the all-oldgood-preserving Hall theorem; the actual gain includes those losses. All source rows are evaluated, not just the selected-edge relations.

## 4. Small-piece certificate and exact tree search

We give an explicit bounded-degree tree partition. Root an arbitrary component spanning tree, process nodes postorder, and carry up a connected residual piece of size < L from each child (possibly empty). Combine the current node and these residues. If its size is >=L, output it as a piece and carry nothing to the parent; otherwise carry it upward. At the root output any nonempty remaining residue. Every output piece is connected in the original spanning tree, pieces are disjoint and cover all variables of the component. Every nonfinal emitted piece has size at least L and at most 1+D(L-1)<=D L (D>=1). The final residual has size <L. If k_C pieces result, k_C<=|C|/L+1. When g is finite and D L<g, every piece satisfies §3. The same argument works for any finite L if g=infinity.

Since all selected outgoing edges of a component stay in that component,

    sum_{v in C} A_v
      = |C| + B_C - |E(C)|
      = 1 + B_C - beta_C.                                   (5)

Sum (4)'s lower-bound expressions over the partition's ALTERNATIVE individual trials:

    sum_pieces (sum_{v in T} A_v - 1)
      = 1+B_C-beta_C-k_C
      >= B_C-beta_C-|C|/L.                                  (6)

If (2) holds, this sum is positive, so one piece has strictly positive actual gain. There is no double counting in that one trial: the girth proof in §3 makes bad row repairs distinct inside it. The same row may contribute to alternative trials and the sum serves only as an averaging certificate for existence of one good trial.

Summing (6) over components with B_C>0 gives (1), since all three distinct variables in every original bad clause contribute once to the total sum_v b_v=3h. Components with no bad incidence can be ignored. The exact measured condition 3h > sum beta_C + sum_{B_C>0}|C|/L is a modest improvement over using n.

We can avoid relying on the arbitrary partition to find a gain. On each selected spanning tree use the usual finite tree dynamic program for the maximum of sum A_v among connected tree subsets with cardinality at most K. Root the tree. For every node v and size j, keep the best sum among connected subsets of j nodes in its rooted subtree containing v; combine independent child table choices of size 0 or a connected set containing the child. This recurrence is exact by the unique tree paths. A connected subset has a highest node, so taking the best state over all v,j finds the maximum. A standard knapsack combination of child states costs O(n K^2) with bounded degree (and in fact polynomial for arbitrary D). Keep actual witness backpointers. Use K=min(n,g-1) for finite integer g, and K=n for g=infinity; one can also choose a smaller size cap. Actual graph girth can be computed by ordinary shortest-cycle search on the incidence graph, but the partition criterion needs only a verified lower bound on it. Any witness of integer sum >=2 is an actual gain by §3.

The DP allows a search over all small connected supports in the chosen spanning tree, not just one partition. It is not an optimizer over all actual source flip subsets or over every possible selected graph. After every accepted move verify the entire original source word and recompute the critical graph, matroid intersection, and candidate moves. Actual h decreases by at least one, so at most m accepted moves and total time polynomial. If at all states with h above a desired target one of these tests passes, this is a complete conditional descent algorithm. The required all-states guarantee is not established for arbitrary exact5 YES.

## 5. Explicit third-slot bound, stricter than excess from all false occurrences

Suppose each source polarity has at most three occurrences per variable. Define d_v^crit as the number of currently false occurrences of v specifically in originally critical rows, not all false occurrences. Let

    E_c = sum_v max(0,d_v^crit-2).

Here E_c equals the number of actual variables with exactly three false occurrences in critical rows. Each such variable has all its false-polarity occurrences in critical rows and hence cannot occur in an originally bad row. For balanced exact5, these variables are currently minority-polarity (their false polarity occurs three times), but not all current minority variables are counted. E_c is an actual mechanically measurable quantity.

For a fixed row subset S in (3), every component has t_C critical rows and v_C distinct actual variables. It has exactly 2t_C false incidences in S. Each actual variable contributes at most two plus its possible excess counted in E_c, so

    2t_C <= 2v_C + E_c(C),
    t_C-v_C+1 <= E_c(C)/2 + 1.                               (7)

Here E_c(C) can use the full currently critical excess of its variables. Distinct components use disjoint variables. Components whose contribution t_C-v_C+1 is nonpositive can be omitted from S without decreasing the expression (3). A positive-contribution component satisfies t_C>=v_C. Its actual incidence subgraph cannot be a tree: a connected acyclic incidence graph on t_C row and v_C variable vertices would have 3t_C=t_C+v_C-1, hence v_C=2t_C+1 and negative contribution. Thus it contains an actual incidence cycle and at least g distinct variable vertices. There are at most n/g positive components. Equations (3) and (7) prove

    beta_min <= E_c/2 + n/g                                   (8)

for finite g; when g=infinity beta_min=0 because the selected critical graph cannot have a cycle at all.

This improves the coarse bound based on the total false-degree excess by using only the third slot OCCUPIED BY CRITICAL rows. It is also stronger in the small-tree gain accounting, because (1) uses three distinct repair incidences per bad clause across alternative small trials. For any positive L satisfying D L<g, a true gain is assured whenever

    3h > E_c/2 + n/g + n/L.                                 (9)

For g large vs D one can take, for example, L=floor((g-1)/D) >=1, and equation (9) yields a stopped-source bound

    h <= E_c/6 + (n/g+n/L)/3.

All quantities E_c and beta_min may be recomputed after each move; no small bound on them is guaranteed by balanced exact5 incidence alone. In particular minority variables appearing in bad rows do NOT count toward E_c, but they may still take part in other critical obligations. The previous Hall bound based on E(w)=sum max(0,false_degree-2) controls unmatched-demand root trees and gives an oldgood-preserving move; this new criterion can be stronger because it is not constrained to keep all oldgood clauses. It pays actual lost critical rows in its signed gain expression.

The source class with both signs occurring at most twice has the separate stronger unconditional Hall theorem U<=n/g that preserves every oldgood row at each move. The present criterion should not replace it with a worse constant.

## 6. Honest scope and remaining bridge

The graphic cycle-rank minimum is an exact, target-free certificate for arbitrary critical successor choices; the support DP only uses actual spanning-tree edges and true actual clause counts. It handles arbitrary number of initially third-slot false variables whenever their critical cycle excess is small relative to the present actual bad count. Arbitrary source highgirth prevents short bad interactions but does not by itself bound beta or E_c relative to h. A successful move may change every such quantity. It remains unproved that under satisfiable balanced exact5 promises this or any mechanically selectable *different* successor forest always makes enough progress down to arbitrary fixed epsilon.

The related sign-symmetric cap2 highgirth class has universal sublinear error for all instances, so its fixed positive gap NO set is empty; it cannot be used as a genuine promise-preserving fixed-gap hardness target. The present criterion admits cap3 violations and can carry nonempty gap NO, but supplies only a conditional acquisition. No NP inclusion, fixed-gap source solver for all YES, global successor-policy reachability, or algorithmic lower bound follows.

No external data or numerical tests are invoked. Primary mathematical dependencies are classical Hall matching and Edmonds' exact matroid-intersection min-max/algorithm for a partition and graphic matroid. The internal independent NAV audit of the preceding 2P2N theorem passed; no claim is made that it audited this new cycle-rank extension yet.
