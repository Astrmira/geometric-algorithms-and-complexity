# Actual source dark critical-core deletion: exact Rado-nullity SFM credit, soft boundary loss, and basis-contraction improvement

Date: 2026-12-27. Sequel to C3's actual critical-successor graphic/partition matroid cycle-rank small-tree gain. All quantities refer to a fixed actual signed proper OR3 incumbent. This result acquires nonlocal candidate search regions with certified repair margin; it is not a solver of the arbitrary source, nor an assertion that the source's true target avoids the deleted region.

## 1. Actual row Rado matroid and rank deficiency

Keep the preceding notation: active variable set V, n=|V|; actual critical row set H (rows having exactly one true literal at the given word); h actual bad rows. For r in H the sole currently true variable is o(r) and its two currently false variables are a(r),b(r). There are two labelled candidate edges o(r)--a(r), o(r)--b(r) (distinct actual row/choice identities) in the underlying graphic matroid. A subset of actual row IDs I is called independent if one candidate per row can be selected into a graphic forest.

The independent row subsets form the standard Rado matroid M: the sets of possible representatives are the two candidate edges for each row, and independence means a system of distinct representatives independent in the given graphic matroid. Its rank on a row subset S is the largest common independent set of the graphic and unit-row-capacity partition matroids restricted to those rows. This is computable deterministically in polynomial time by ordinary matroid intersection. The Rado rank formula is, equivalently,

    r_M(S) = min_{T subset of S} ( |S minus T| + r_graph(E_T) ),

where E_T denotes both labelled candidates for every row in T. Here the candidate sets are actually disjoint across row IDs; the formula also follows directly from Edmonds' min-max theorem for graphic/partition intersection by grouping the two candidates in each row. We use the classical Rado matroid theorem, so r_M is a matroid rank function, in particular integer, monotone, and submodular.

Define beta(S)=|S|-r_M(S), its nullity. This is nonnegative, monotone, and SUPERmodular, and for disjoint sets A,B, beta(A union B)>=beta(A)+beta(B). In particular beta(H) is the exact minimum cycle rank of a full critical successor choice, as proved in the previous note. A computable upper bound from any feasible full successor selection may substitute for beta(H) when used only on the adverse side of a gain certificate.

## 2. Hard reverse-closed deletion baseline

Let R subset of V be variables we forbid from flipping in the prospective move, and Y=V minus R. Let D(R)={r in H : o(r) in R}; these are rows whose oldtrue owner will stay unchanged, so they impose no protection requirement. The map R->D(R) preserves unions AND intersections because every physical critical row has exactly one owner.

Write b_v for the number of actual oldbad rows incident to variable v (all actual occurrences, so sum_v b_v=3h). Let B(R)=sum_{v in R} b_v. Fix positive integer L and the preceding spanning-tree piece size criterion D_max L<g, with D_max the bound on total actual variable occurrences and g the actual Berge girth. Alternatively use the preceding connected-subtree DP with any independently verified size cutoff <g; the quantitative margin criterion below specifically uses the stated piece-size condition.

First require that R is reverse-closed under both false-to-owner arcs a(r)->o(r),b(r)->o(r) for all r in H. Thus if either false candidate lies in R, the owner does too. Each row of H minus D(R) then has both its oldfalse candidates in Y. Ordinary minimum-cycle-rank successor acquisition inside Y has exact cycle rank beta(H minus D(R)), even though rows owned in R may also have candidate edges touching Y in the original source.

The preceding small-tree theorem on this restricted graph gives a true gain if

    B(Y) > beta(H minus D(R)) + |Y|/L.

All critical rows owned outside Y remain satisfied by their unchanged true literal. Oldbad incidence weights still refer to the full source, and every small connected actual support touches at most one variable in any oldbad row by the true Berge girth argument. No oldbad double count occurs in a single trial.

By nullity superadditivity,

    beta(H minus D) <= beta(H) - beta(D).

Therefore a certified sufficient residual margin is

    M0 + Phi(R),
    M0 = 3h - beta(H) - n/L,
    Phi(R) = beta(D(R)) - B(R) + |R|/L.                       (1)

The true residual margin may be strictly larger. Optimizing this certificate is polynomial: Phi is SUPERmodular since D preserves unions/intersections and the other terms are linear. Consequently -L Phi is an integer SUBmodular value oracle, using one actual Rado rank query. To constrain reverse-closure, add a penalty M times the number of actual violated directed arcs (tail in R, head not). This directed cut penalty is submodular; choose integer M>L|H|+n (or any larger verified bound), so every infeasible R has objective >0 while the feasible empty R has objective zero. Exact polynomial-time submodular minimization yields a maximizer of Phi on reverse-closed R. Nothing here assumes finding a matrix representation of M: the rank oracle suffices.

The case R=V gives a lower residual margin of exactly zero (all variables removed, no prospective move). Thus a positive optimum certifies a nonempty usable region; zero is no positive certificate, not a source NO. We may tie-break by smallest R via integer scaling and a linear cardinality secondary objective. Actual restricted graph rank and actual subtree trial gain must still be recomputed.

## 3. Soft deletion: no closure requirement, one charged physical row per boundary

The reverse-closure condition may be unnecessarily restrictive. We now allow arbitrary R subset of V. For a critical row with owner in Y, let q1 count the actual row IDs having exactly one false candidate in R, and q2 those with both false candidates in R. Let q=q1+q2. In the restricted critical successor graph, keep both choices on unaffected rows, keep the single actual remaining false choice on q1 rows, and omit q2 rows from the graph entirely. An omitted row has no available oldfalse successor in Y; it may be lost if its owner flips, so charge ONE unary loss to that actual owner per omitted row. There is no artificial choice for it.

Let t'=|H minus D|. The new selectable row bank has t'-q2 rows (some one-choice). Its maximum forest rank r_G is at least r_M(H minus D)-q1-q2: take a maximum forest of full candidate choices on H minus D; deleting the selected edges of every affected row loses at most q1+q2 forest edges, and all remaining edges are genuine available candidates in Y. This proves the rank inequality independently of how the actual restricted maximum forest is chosen. Thus its minimum completed cycle rank satisfies

    beta_G = t' - q2 - r_G
           <= beta(H minus D) + q1.                          (2)

This is the candidate deletion RANK cost. It is distinct from the q2 unary true row-loss cost.

Choose the restricted successor graph via graphic/partition intersection as before (or use any selection with an independently verified cycle-rank upper bound). Put

    A_v = 1 + b_v - outdeg_G(v) - u_v   for v in Y,

where u_v counts omitted q2 actual critical rows owned by v. For any nonempty connected selected-tree support T subset of Y with |T|<g, oldbad and multi-true original rows are not among its critical tree edge labels, hence each touches at most one T variable, exactly as in the preceding note. Bad repairs equal sum_{v in T} b_v; multi-true rows cannot be lost. Critical rows owned in R are unchanged true. A retained critical row can be lost only if its owner flips but its chosen available false successor does not; an omitted row can be lost only if its owner flips. Every selected internal tree edge saves one counted outgoing protection. Consequently

    true gain >= sum_{v in T} A_v - 1.                       (3)

Summing these lower bounds over the alternative connected small pieces of all restricted components yields a sufficient positive margin

    B(Y) - beta_G - q2 - |Y|/L.

Use (2) and q=q1+q2 to get the simpler certified lower margin

    M0 + Phi_soft(R),
    Phi_soft(R) = beta(D(R)) - B(R) + |R|/L - q(R).           (4)

Each affected critical row is charged AT MOST ONCE in the combined conservative bound: q1 enters possible extra cycle rank, q2 enters actual unary loss after the row is omitted. We do not charge both for the same q2 row. The actual measured beta_G, q2 and actual tree-DP gain can strictly improve this bound.

Finally q(R) is SUBmodular. Its row contribution is

    1_{ (a(r) in R OR b(r) in R) AND o(r) notin R }.

This is a directed hyperedge cut. One explicit proof is to add an auxiliary vertex e_r with arcs from both false candidates to e_r of capacity M>1 and an arc e_r->o(r) of capacity 1. For fixed actual membership R, minimize over auxiliary membership. If both false candidates are outside, choose e_r outside and pay zero. If at least one false candidate is inside, putting e_r outside costs >1, whereas inside pays exactly 1 if the owner is outside and zero otherwise. Hence the min auxiliary cut cost equals the displayed row indicator. Directed cut capacity is submodular in the total vertex set; minimizing over auxiliary memberships preserves submodularity on the actual vertex set (use minimizers for two inputs and their union/intersection as valid auxiliary witnesses). Summing over actual row IDs proves q submodular. Thus Phi_soft is SUPERmodular, and exact SFM of -L Phi_soft optimizes the entire lower-certificate objective over ALL deletions R, without imposing any closure. The hard version is the q=0 special restriction, not necessary for true repair.

It remains essential to backfill the restricted actual graph (single-candidate rows and omitted rows as described), compute the actual weights and true original source clause counts, and return only actual strict gain. There is no claim that a positive rank saving without this actual accounting is a valid repair.

## 4. Stronger contraction credit from actual retained rows

Fix any actual row set K subset of H to remain in the full residual bank. Mechanically force R to exclude every owner of K, so K is disjoint from D(R), regardless of whether some of its false candidates are later disallowed in the soft restricted graph. It suffices that K is retained in the FULL candidate row bank for the following rank inequality.

Define the nullity in the contracted Rado matroid M/K:

    beta_K(D) = |D| - [r_M(D union K)-r_M(K)].

This is again an integer supermodular function of D, including when K is dependent (matroid contraction uses its rank). Since K subset H minus D, diminishing marginal rank gives

    r_M(H)-r_M(H minus D) <= r_M(D union K)-r_M(K).

Thus the ACTUAL full-bank cycle-rank saving satisfies

    beta(H)-beta(H minus D)
      = |D| - [r_M(H)-r_M(H minus D)]
      >= beta_K(D) >= beta(D).                              (5)

Substitute beta_K(D) in (1) or (4). The same exact SFM works with forced-keep actual owners; restriction to the ground set V minus those owners preserves submodularity, or use a larger positive unary deletion penalty for them. There is no need to pretend that K remains independent after restricting graph candidates. Candidate deletion and omitted-owner costs are still paid via q1,q2 exactly as in §3.

There is an exact tightness fact for the HARD full-candidate case. At any actual reverse-closed R, choose K to be a basis of the remaining row matroid M restricted to H minus D(R). It has rank r_M(H minus D) and spans that entire residual, so

    r_M(D union K)=r_M(H), and r_M(K)=r_M(H minus D).

Consequently (5) is equality at that R. For arbitrary R the full-bank beta-saving part is also tight at a residual basis, but the further soft boundary estimate (2) may still be slack compared with the actual restricted graph's beta. Do not conflate these.

## 5. Conditional nonlocal ascent and its genuine limitation

For fixed L define the hard residual margin as B(Y)-beta(H minus D)-|Y|/L, or in soft mode the explicitly measured/full-bank margin B(Y)-beta(H minus D)-q(R)-|Y|/L. The actual restricted-graph margin in soft mode is B(Y)-beta_G-q2-|Y|/L, at least this full-bank conservative value but not necessarily equal. The contracted certificate at R is exact for the respective full-bank margin if K is its retained full-bank basis.

Starting from any measured R, compute such a full-bank basis K. Optimize the hard or soft contracted SFM credit under its forced owner-keep condition. The current R is feasible and its certificate is exactly its full-bank margin, so the chosen candidate's certified margin is no smaller. If the candidate has a strictly higher certificate (or independently verified strictly higher full-bank margin), update R and repeat with a fresh basis. Scaling by L gives integer margins of polynomially bounded magnitude O(L(n+m)+n), so strictly increasing rounds are polynomial for L<=n. We can independently test the actual restricted graph and true small subtree moves at any stage. For a fixed incumbent this improves a verified candidate-region margin, not a true source word until an actual positive-gain flip is returned.

This policy is not a global optimizer of the actual saving. In fact beta(H)-beta(H minus D(R)) is SUBmodular as a function of R (nullity is supermodular under complements), so maximizing the exact saving with the linear terms is not the same tractable SFM objective. The tractable credit is a SUPERmodular lower bound. Optimizing over all anchors K would achieve the optimum full-bank margin (since a basis of an optimal retained bank is an exact anchor there), but no bound on the number of anchors or proof of globally successful anchor acquisition is given. Starting from the empty deletion forces all owners of whatever full initial basis K is selected, and can obstruct the best deletion entirely even in a tiny actual formula; see §7.

A deterministic collection of initial seeds (for example a single actual variable or one true dense row core) may help. This is not a proof that such a collection includes a near-optimal seed, and no universal progress claim is made. No target word is used in the acquisitions.

## 6. Lower-cost mechanical cut certificates and dark-core interpretation

For a given basis B of the actual row matroid M, let C_e be the fundamental circuit of each row e not in B. It can be found using exact row-rank queries: C_e consists of e and those b in B for which replacing b by e retains independence. If all owners of C_e are in R, then C_e subset D(R), and e lies in the span of B intersect D. Distinct such e are outside the original basis; deleting them all from D does not lower its rank, so beta(D) is at least the number of fully deleted fundamental circuits. There is no double count even when their basis portions overlap, because each circuit reward corresponds to its own distinct nonbasis physical row.

Use a maximum-closure reward node of weight 1 per such circuit requiring all its actual owners in R, variable weights 1/L-b_v, and (in soft mode) the actual directed hyperedge boundary costs from §3. This ordinary mincut network optimizes a possibly weaker but exact verified certificate; no general SFM iterations required once the circuit bank is acquired. At any given R choose B extending a basis of D(R); then every e in D minus B has its fundamental circuit within D, so this simple circuit credit is exact beta(D) there. Adapting B is a policy, not guaranteed to find global optimum without the SFM rank theorem.

Likewise the max-deficiency row witness S* for beta(H) can be split into its actual nonempty connected candidate-star components. Its positive deficiency values delta_C=|rows(C)|-|vars(C)|+1 are guaranteed nullity lower rewards on these pairwise variable-disjoint, row-disjoint groups. Fully deleting their owners (or all their vertices) legitimately charges their sum against beta(D), by disjoint nullity superadditivity. More generally use any collection of certified row-disjoint deficient groups. Such groups give natural dark-core reward nodes. Keeping their entire variable set forbidden is not an all-target necessary pin; it is only a restriction on the proposed repair and can be chosen entirely target-free.

A simple efficient conservative bank needs neither exact matroid rank nor fundamental circuits. By the exact min-max formula,

    beta(D) >= max_{S subset of D} ( |S|-|V(S)| ).

This drops the component bonus, possibly weakening the certificate. Encode this lower bound jointly with deletion choice by a maximum-closure graph: a selectable reward node of weight 1 per critical row r used in S requires both deletion of its actual owner and membership of three separate footprint nodes for its actual variables. Each footprint node costs 1, once regardless how many selected rows touch it; it is a counting copy, not a forced physical deletion. Add variable deletion weights 1/L-b_v and the actual soft boundary hyperedge cut costs. All implications have an independently sufficient dominant capacity, and every genuine network node is distinguished by role. This mincut optimizes the stated lower bound exactly; no component bonus is assumed. Any actual full successor choice with cycle rank beta_upper may replace beta(H) in M0, conservatively. This gives a practical one-shot dark-core deletion proposal even when repeated exact matroid-rank oracle calls are too expensive. Actual restricted forest, q2, and actual tree-DP gain must be checked before accepting a source move.

A weaker region restriction without rank certificates can also compute the greatest Y avoiding a prescribed forbidden set F such that every critical owner in Y has some actual false successor in Y, by iterative deletion of blocked owners. Every actual target flip set avoiding F is contained in this Y (all its critical obligations must be satisfiable). This is the ordinary dual-Horn greatest closed support, credited to the earlier actual protector/grant work. The soft method permits even blocked owners in Y, charges their actual potential loss, and does not assert that F avoids any unknown true target.

## 7. Fixed actual arithmetic control and strict anchor stall

One small deterministic proper signed OR3 control, no random seed or target. Actual distinct variables (a,x,y,z,w,u0,u1,u2,u3,u4). All signs below are physical source signs. Its ten clauses, incumbent all zero:

    (not a, x, y)
    (not a, z, w)
    (not x, y, z)
    (not y, z, w)
    (not z, w, x)
    (a, u0, u1)
    (x, u1, u2)
    (y, u2, u3)
    (z, u3, u4)
    (w, u4, u0)

All clause triples are proper and have distinct supports. The source is connected, max total occurrence 5, but z and w have four positive occurrences and it is NOT 2P2N or the balanced exact5 class. It has true Berge girth 2, so the choice L=2 here tests exact margin algebra and SFM objective distinctions ONLY, not the highgirth small-piece guarantee. All five initial critical rows are the first five; all five initial bad rows are the last five. Actual positive/negative degree vector is (1,2),(3,1),(3,1),(4,1),(4,0),(2,0),(2,0),(2,0),(2,0),(2,0).

Independently enumerate the two choices of every selected critical row subset and compute graphic rank by actual union-find of candidate endpoints. All 32 row-subset ranks in binary-mask order with row 1 as low bit are

    [0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,
     1,2,2,3,2,3,3,4,2,3,3,4,3,4,4,4].

Thus beta(H)=1, and K={critical rows 3,4,5} has rank 3 and is a basis of the retained rows after R={a}. Enumerating every 2^10 actual forbidden variable mask gives 128 reverse-closed masks. Scale all payoffs by L=2.

- Uncontracted credit Phi, on the hard domain, has unique optimum R=empty, scaled value 0.
- Uncontracted soft credit over all 2^10 masks likewise has unique R=empty, scaled value 0.
- The true full-bank cycle-saving objective beta(H)-beta(H minus D)-B(R)+|R|/L on reverse-closed masks has unique optimum R={a}, scaled value 1. Here D is the first two critical rows, beta(D)=0 but beta(H minus D)=0; the exact saving 1 exceeds deletion nullity 0. The true credit is 1-1+1/2=1/2, while the uncontracted credit is 0-1+1/2=-1/2.
- For anchor K above, forcing its owners x,y,z kept, the contracted hard and soft credit both have unique optimum R={a}, scaled value 1. Indeed beta_K(D)=2-(4-3)=1 and the boundary q=0.
- All 1,048,576 pairs of actual deletion masks passed the supermodularity inequality for uncontracted credit, in both hard-objective and soft-objective formulas without domain restriction. All 16,384 pairs of masks permitted by the fixed anchor passed it for the contracted hard and soft formulas. These are exhaustive FINITE control checks, not the proof of submodularity.
- All full initial row bases (size 4) have masks 15,23,27,29,30. Every one contains at least one a-owned row. Therefore a contraction ascent policy starting at R=empty which forces owners of an arbitrary current retained basis to stay cannot delete a, regardless of that basis tie. Any hard reverse-closed mask deleting x,y,z,w also deletes a. Only auxiliary deletions remain and have negative margin contribution. The hard policy stalls at empty even though {a} strictly improves the true full-bank margin. For the soft policy its lower-bound credit with any such full basis likewise cannot certify a strict rise: for D disjoint from the forced basis, beta_K(D) <= |D|, and direct finite check if required may test each of the five bases on all allowed masks. We make no unverified assertion about all possible alternative region policies.
- The actual source truth counts are independently evaluated at all-zero and all ten singleton flips: initial bad 5; singleton bad counts in variable order [6,5,5,5,4,3,3,3,3,3]. In particular there are easy strict actual gains on this control unrelated to the margin construction; it is not a difficult SAT instance or a speedup benchmark.

The companion standalone control enumerates all these fixed actual states, row subsets and rank choices exactly. The proof above is general; the control deliberately distinguishes certified lower-credit optimization from exact residual saving and shows why basis adaptation alone need not reach the best deletion.

## 8. Scope

This is a source-level target-free nonlocal acquisition of a certified candidate region, not a general SAT solver. Reverse-closed or soft deletions can be optimized by genuine polynomial rank/cut certificates, and contraction may improve a lower bound strictly; the correct physical output remains an actual strictly better word found by the earlier small-tree theorem and exact original clause verification. No universal positive margin, no guarantee a chosen removal retains an exact target, no uniform all-incumbent descent to arbitrary epsilon for exact5, and no NP inclusion is obtained.

Root independently fixed additional genuine source controls for the underlying critical-forest small-tree backend (including the 27-variable GQ and a larger 6009-variable source). Those tests are not used to establish SFM performance or any mathematical bound here; their raw files and distinct evidence are the coordinating root's to archive.


## 9. Post-freeze exact finite checks and separate fixed large-plateau control

The remaining soft policy assertion in §7 has now been checked exhaustively: for EACH of the five initial full row bases (masks 15,23,27,29,30), enumerate every actual deletion R with its owners kept and optimize its scaled contracted SOFT lower-credit objective. In every case the unique maximizer is R=empty, value 0. Thus all initial-anchor choices really do stall on this fixed actual example, in both hard and soft policies, despite the strict full-bank improvement from R={a} and the tight alternative rank-3 anchor K=28. This is a scoped finite counterexample to the initial-basis iteration, not a general runtime lower bound.

One parent-predeclared larger control was run exactly once on the complete B6 incumbent of the fixed Q2003 actual balanced exact5 source stock: recipe n=6009,m=10015, actual source Berge girth 6, plateau produced by the previous two-method fixed continuation. Its raw recipe and exact incumbent are the separate files `B2-ordinary-balanced-exact5-cyclic-K35-Q2003-source-g6-control-20261227-recipe-initial-and-repair-words.json` and `root-Q2003-fixed-two-method-plateau-B6-20261227.json`. This control uses ONLY the conservative direct mincut credit of §6, not the exact Rado-nullity SFM. Fixed L=5 and actual small tree cutoff K=5, no parameter change, no target. Reconstruct all actual rows, classify the incumbent, then choose the canonical minimal source-side cut, verify both exact flow value and original finite cut cost, extract the actual deletion, and attempt one restricted successor forest and tree-DP batch.

The actual bad rows are [2763,3741,5201,6047,6930,7854] (zero-based), 5309 critical rows. Exact maxflow/cut value 26617, sum of positive network weights 32536, scaled certified objective optimum 5919. The canonical deletion contains ALL 6009 variables, all 18 bad incidences, zero rewarded critical row nodes and zero footprint nodes, q1=q2=0. Its retained region is empty, so no actual tree candidate exists. The complete original word was evaluated unchanged on all 10015 signed clauses, giving B6 to B6. This is a real stall/negative diagnostic of the fixed coarse lower-certificate acquisition: its size rebate dominates and it acquired no nonzero deficiency credit on this input. No alternative parameters or forced retained bad variables were tried. It establishes neither failure of exact rank-SFM nor impossibility of a different true nonlocal algorithm. The fixed replay and result are companion evidence.
