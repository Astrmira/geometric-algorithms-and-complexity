# C1/C3: partial-child noise, retained whole pieces, and a necessary cross-node spread condition

This note strengthens the arbitrary unbalanced whole-child tree integrated theorem to tolerate bounded partial-child noise in each usable local group. It also turns that upper bound into a precise restriction on any hypothetical full-logarithmic polynomial-window stock. It does not assume all queries themselves obey whole-child decompositions.

## 1. Bounded omissions preserve a local VC bound

Fix a finite stock with a finite rooted partition tree as in the preceding note. For a query ball B and node v, write F_{B,v} for the child-index subset of v consisting of children whose entire descendant stocks are hit by B. Define the partial children of v as those having at least one hit and at least one miss. Full-child membership is a geometric subset condition, while partial membership is not declared to be full.

For each node retain any collection of such local full-child groups that use at most h_v complete children and have at most b partial children (b is a fixed nonnegative integer). The original queries need not lie inside v or be assigned uniquely to it. Choose one fixed representative stock label per child at v. For every retained group, its child subset equals the original ball trace on those representatives after deleting at most b representative labels: only representatives chosen from partial children can be hit by the ball without the whole child being hit.

If the representative ball family has VC dimension D, its shatter function on m child indices is at most Σ_{j=0}^D binom(m,j) (Sauer's lemma). After at most b deletions the full-child family has shatter function at most

  (Σ_{j=0}^D binom(m,j)) (Σ_{j=0}^b binom(m,j)),

bounded by a fixed polynomial in m for fixed D,b. Hence its VC dimension is bounded by a constant depending only on D and b. This argument also applies after restricting to any light-child weight band. Thus the local full-child groups are eligible for the preceding tree theorem with the new bounded dimension, even though their originating query balls split some child clusters. The chosen net label lies in an actually whole-hit child, not merely an accidentally hit representative.

Each retained local full-child group may be treated as a trace in its own right, contained in v and a union of whole children. Its full label set is genuinely a subset of the original ball trace. The preceding theorem therefore gives one local-group net at every mass threshold t and the integrated bound

  J_local <= C_{D,b} [ W(1+H) + Σ_light w_c a_c min(a_c,ln(2h_v)) ],

in its previous notation. In particular, with unit stock and h=max h_v, J_local=O_{D,b}(N ln(2N)(1+ln(2h))).

## 2. A robust retained-mass criterion for actual queries

Fix alpha∈(0,1] and positive integer p0. Call an actual query B **piece-easy** if there exist at most p0 retained local full-child groups originating from this same ball (at any nodes of the tree) whose union has weight at least alpha times its actual trace weight. The groups may overlap or occur at different depths; no disjointness or query-contained-in-node assumption is needed. Empty groups can be discarded.

For any such query of weight >=t, at least one of the groups has mass >=alpha t/p0, since the sum of their weights dominates their union. The local-group net at threshold alpha t/p0 hits that group, and therefore hits the original ball. Consequently, writing τ_easy(t) for the least cost of hitting the actual piece-easy queries of weight >=t,

  τ_easy(t) <= τ_local(alpha t/p0),
  ∫_0^W τ_easy(t) dt <= (p0/alpha) J_local.

With unit weights the integrated estimate is the exact sum over integer original thresholds. The substitution bound is valid for all real local thresholds, including alpha/p0<1; no rounding loss is needed (equivalently use the next integer local threshold on unit stock). Weighted versions follow without changes.

This is weaker than requiring every actual query to be entirely one local group: arbitrary partial children and outside-node hits are permitted, provided enough true full-child mass is captured in few retained groups. The bounded b assumption is used only to keep the VC complexity of local full-child sets under control.

## 3. Necessary hard-trace spread on a polynomial window

Suppose a stock of N unit labels has full logarithmic cost for free actual ball traces on a fixed polynomial window I_N=[N^a,N^beta]∩Z, 0<a<beta<1:

  τ_total(k) >= c N ln(N/k)/k   (k∈I_N).

Fix any partition tree and a retained-local-group rule as above (with a fixed partial-child bound b_0; write beta for the window's upper exponent). Allow h,p0,alpha to depend on N, provided

  (p0/alpha) (1+ln(2h)) = o(ln N).                            (2)

Let τ_hard(k) be the cost for the remaining actual queries that are *not* piece-easy. The two query families partition the actual ranges and taking a union of their nets gives

  τ_total(k) <= τ_easy(k)+τ_hard(k).

The integrated easy cost from Sections 1-2 is o(N ln²N) under (2). Put c'=c(1-beta)>0. For any k in the window, ln(N/k)>=(1-beta)ln N. Define E_bad of thresholds for which τ_easy(k)>=(c'/2)N lnN/k. Summing these easy lower costs gives

  Σ_{k∈E_bad} 1/k
      <= [2/(c' N ln N)] Σ_k τ_easy(k)
      = O_{D,b_0,c,a,beta}((p0/alpha)(1+ln(2h))) = o(ln N).

The total window weight Σ_{k∈I_N}1/k is Θ(lnN). Consequently at all but an o(1) fraction of its thresholds in logarithmic weight,

  τ_hard(k) >= (c'/2) N lnN/k.

This is a necessary condition on any hypothetical all-window full-cost sample. For **every** chosen hierarchical partition and retained-group choice satisfying (2), almost the full logarithmic window must still have an expensive family of actual balls whose hit mass cannot be captured to fraction alpha by any p0 of the allowed local full-child groups. In particular with one allowed group and subpolynomial local row size, a slowly vanishing alpha with alpha≫ln(2h)/ln N suffices for the conclusion. It concerns the remaining expensive family, not necessarily each individual expensive query or fixed labels across all thresholds.

The original free-C1 existence question is still open. The result supplies a genuine cross-node mass-spread requirement rather than turning partial children into whole clusters or assuming the expensive ranges already lie in a tree model.

## 4. Why bounded local partial branching alone is insufficient

A singleton-comb tree repeatedly splits off one leaf and keeps all remaining labels in its only other child. Every subset of the stock, with no geometric assumptions at all, has at most one partial child and at most one complete child at every internal node, except when it includes the entire two-child node (then both children are complete). In particular before the last partial node, b=1 and h=1 suffice to describe every arbitrary subset. Thus a mere local bound on partial branching and complete-child count, even together with tiny local child-index VC dimension, does not impose any meaningful global restriction.

There is even a simple actual-ball example of the retained-mass issue. On collinear integer stock 1,...,N with comb tree peeling labels in increasing order, take a strict ball whose trace is the initial prefix 1,...,floor(N/2). At every node intersecting that prefix but still containing any later labels, at most the peeled singleton is fully hit, the remaining long child is partial or missed. After the prefix ends, all deeper nodes miss. Thus every nonempty local full-child group has weight one, and any p0 of them capture at most p0 labels. This true ball is not piece-easy for fixed alpha>0 and p0=o(N), despite its partial count <=1. (Its geometric family still has linear nets; this is a structural counterexample to an unwarranted model extension, not a lower bound.)

By contrast an aligned balanced binary tree on the same line permits much larger full-child pieces in every interval. The replay checks this distinction on literal strict-ball traces, not just arbitrary incidence tables.

## 5. Controls and scope

The independent replay enumerates true strict ball interval traces on ordered integer stocks, checks actual partial counts and the exact deletion-of-representatives property, extracts local complete-child traces from arbitrary intervals, constructs the shared-chain plus band nets on these groups at all required mass thresholds, and verifies retained-piece hits. It includes balanced and singleton-comb controls and actual large prefix traces with only singleton full groups. The theorem's global necessary-window conclusion follows from the integrated bound and harmonic-weight argument above, not finite replay.
