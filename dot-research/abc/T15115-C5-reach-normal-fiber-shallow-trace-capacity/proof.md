# Uniform normal-fiber distance ranking and local shallow-ball capacity for manifold stocks

## Main results
Let X⊂R^d be a compact C² embedded q-dimensional closed manifold without boundary of positive reach τ, q≥1. Let P⊂X be any finite sample of N distinct points. A query/ball center c within the open reach tube has unique nearest u∈X and normal displacement v=c−u of length δ<τ. Then for every p∈X,
   (1−δ/τ)||p−u||²
     ≤ ||p−c||²−δ²
     ≤ (1+δ/τ)||p−u||².                                  (1)
Both scalar coefficients are individually sharp (outward and inward normal centers of a round sphere give exact equality respectively). This is a true metric bound for arbitrary p, not a tangent Taylor approximation.

For a fixed inner tube δ≤r_0<τ let
   A=1−r_0/τ>0,   B=1+r_0/τ,   κ=sqrt(B/A).
If t_k(u) is the kth nearest sample distance from projected center u (including ties), all exact kth-nearest query labels for any c with that projection in the inner tube belong to the centered pool
   {p∈P : ||p−u||≤κ t_k(u)}.
If k<N and t_{k+1}(u)>κ t_k(u), the entire top-k label set is invariant over every such normal displacement; only the ordering within it may vary. A direct one-pair rank-order certificate follows from the same strict squared-distance comparison. This is a possible mathematical bridge to query-relative ANN certification, not a measured index-latency claim and not a claim that both extremal factors of (1) occur simultaneously in one comparative gap.

For a quasiuniformly sampled fixed manifold (fill distance h and minimum sample separation ≥ζh for a fixed ζ>0), all nonempty ordinary ball traces of size at most k<N whose centers satisfy δ≤r_0, even with no a priori radius bound, obey
   diam(trace) ≤ C h (k+1)^(1/q).
The graph joining any two labels that occur together in such a trace has maximum degree ≤C' k. Hence one can choose at least N/(C' k+1) sample labels with no pair co-occurring in any such trace, in particular no full exact-k trace when k≥2. All constants depend only on X,r_0,ζ; the result is not an unrestricted sparse bound for arbitrary finite point data without quasiuniformity.

Furthermore every such shallow ball has its actual radius bounded by
   R² ≤ r_0²+B C_X² h² (k+1)^(2/q).                      (2)
When the explicit right side is <τ², these centers' shallow traces are automatically subreach-radius traces. On a connected closed curve (q=1) they therefore fall under our independently proved exact subreach cyclic hitting phase in T15065. The center restriction and the sample-scale assumptions are essential to that transfer; no free H(16,3) closure follows.

## 1. Exact score inequality from actual empty normal tangent balls
We use the standard Federer reach normal-tube theorem, as stated in Boissonnat–Lieutier–Wintraecken, The reach, metric distortion, geodesic convexity and the variation of tangent spaces, J. Appl. Comput. Topol. 3 (2019) 29–58, DOI https://doi.org/10.1007/s41468-019-00029-8, Theorem 2 and Corollary 2 §3.1. For a closed smooth manifold without boundary, each normal at u of length strictly less than τ projects uniquely to u; the open normal tangent ball of radius τ is empty as well by taking a limit (the Corollary 2 proof). We use this established fact rather than assert an independent new reach characterization.

Write n=v/δ if δ>0, a unit vector in the normal space at u by the first variation of squared distance. For any 0<t<τ the two open tangent balls centered at u±tn with radius t contain no point of X. Hence for every p∈X,
   ||p−u∓tn||²≥t²,
or equivalently
   ± n·(p−u) ≤ ||p−u||²/(2t).
Let t approach τ to obtain
   |n·(p−u)|≤||p−u||²/(2τ).
The inequality is global for every p in X, not restricted to points in a local tangent chart. Expanding the query score,
   ||p−c||²−δ²=||p−u||²−2v·(p−u),
immediately gives (1); for δ=0 it is equality without choosing a normal. The assumption that X has no boundary matters: both opposite normal directions are valid, whereas a boundary's outward conormal need not permit its negative. For the same formula with r_0, replace δ by its upper bound.

For sharpness on the sphere of radius τ (or any circle of radius τ), write u=τ n with n radial outward. Then n·(p−u)=−||p−u||²/(2τ) for all sphere points p by equality of norms. For c=u+δ n the upper factor is attained identically; for c=u−δ n with δ<τ the lower factor is attained identically. These two verifications are separate; we do not claim that the full ratio κ is jointly sharp for a pairwise ranking reversal at the same center.

## 2. Exact top-k fiber certificate for an arbitrary finite stock, without density assumptions
Fix u∈X and let t_k(u) denote the kth nondecreasing distance ||p−u|| over the finite stock. There exist at least k labels whose centered distances are ≤t_k. By (1), uniformly over any c=u+v in the prescribed inner tube, all those labels have shifted squared query score ≤B t_k². A label with ||p−u||>κ t_k has shifted query score ≥A||p−u||²>B t_k², so it cannot be among any top-k selection (including tie choices). Thus the stated closed candidate pool suffices, and actual query distances can be compared only inside it. If t_{k+1}>κ t_k, the k labels with smallest centered score are strictly ahead of every other label at every such c; this proves top-k label-set stability. When the centered kth score is tied with the next, the condition naturally does not assert a unique set. For k=N the pool contains all sample labels and no outside comparison is needed.

This is an exact comparison certificate: nearest projection changes the variable query-score ranking only through a two-sided multiplicative interval on the centered squared distances. It does not assert the same full ordering when some comparison intervals overlap, nor assume the projection is free to compute in a practical ANN system.

## 3. Quasiuniform centered-neighbor capacity
For the fixed compact smooth q-manifold there exist constants c_X,C_X'>0 such that for every u∈X and 0<t≤diam(X) (and with the obvious upper bound also for larger t),
   c_X t^q ≤ H^q(X∩B(u,t)) ≤ C_X' t^q.
Here H^q is intrinsic q-dimensional surface measure. For sufficiently small t the estimates follow from finitely many local bi-Lipschitz smooth charts, by compactness and nondegenerate differentials; for t bounded away from zero adjust constants using finite total measure and the uniform small-ball lower bound. They hold also for disconnected compact smooth X because the local charts are uniform and the added global diameter bound only weakens constants.

Let h=max_{u∈X}dist(u,P) be the sample fill distance; h>0 since q≥1 and P finite. A finite collection of Euclidean h-balls around the stock covers X. For any u∈X and any R>h with R≤diam(X), all of X∩B(u,R−h) is covered by those sample neighborhoods whose centers p satisfy ||p−u||≤R. Each contributes surface measure at most C_X' h^q. Consequently the number of such centers is at least
   (c_X/C_X') ((R−h)/h)^q.
Choose C_X sufficiently large depending only on these constants. At
   R=T=C_X h(k+1)^(1/q)
the displayed lower bound is ≥k+1 if T≤diam(X), by this choice; if T exceeds the diameter, all N≥k+1 labels are already within T. Thus every u∈X has at least k+1 sample centers within T. The same argument with k in place of k+1 bounds t_k by C_X h k^(1/q) (in any small-n edge case the diameter alternative handles it).

Assume now the positive separation condition min_{p≠p'}||p−p'||≥ζh. The centered candidate pool of §2 contains only O(k) labels uniformly: all pool points lie within κ C_X h k^(1/q) of u. Their radius-(ζ h/3) manifold neighborhoods are pairwise disjoint due Euclidean separation, each of surface measure at least constant h^q, and all lie within a common enlarged ball of radius O(h k^(1/q)) about u. The uniform area upper bound then yields O(k) such labels. If an enlarged radius exceeds the global diameter, the bound by total surface measure is still at most a constant times that radius to power q, so no asymptotic small-radius loophole occurs. If ζh/3 exceeds the diameter in a one-point case, there are no nontrivial pair comparisons; otherwise the positive-separation condition ensures it does not. Thus the candidate sparsity is exact for each such finite quasiuniform sample, with constants depending on the fixed geometry and sampling ratio.

## 4. Shallow traces, radius upper bound, and conflict graph
Suppose an actual open or closed ordinary ball of radius R centered at c=u+v with δ≤r_0 contains a nonempty trace of at most k<N sample labels. Among the k+1 labels within T=C_X h(k+1)^(1/q) of u in §3 there is at least one excluded label p_ex. In the open-ball convention its distance to c is at least R; in the closed convention it is strictly greater than R. In both cases (1) implies
   R²≤||p_ex−c||²≤δ²+B T²≤r_0²+B C_X² h²(k+1)^(2/q),
which is exactly (2). Every included label has distance≤R and thus shifted score ≤B T²; using the lower bound (1) gives ||p−u||≤κ T. Consequently the trace's Euclidean diameter is ≤2κ C_X h(k+1)^(1/q).

Define a finite conflict graph on P by joining distinct p,p' if some such nonempty trace of size ≤k contains them both. Every neighbor of p lies in its Euclidean radius-2κ T neighborhood by the just proved diameter bound. Using the same separated manifold-ball packing argument as §3, the number of such neighbors is ≤C' k uniformly (absorb k+1≤2k). For k=1 there are no conflict edges at all, consistent with the statement. A greedy independent-set selection in a finite graph of degree at most C' k removes at most C'k+1 vertices per selected vertex, giving at least ceil(N/(C'k+1)) selected labels. By construction no trace of size ≤k contains two of those labels, so for any exact-k trace with k≥2 it is not fully contained. This is deliberately a stronger pair-separation sufficient condition for safe subsets, not a claim of the exact optimal trace hypergraph independence number in higher manifold dimensions.

If (2)'s right side is strictly less than τ², every such actual radius is strictly subreach. For a connected closed curve, the known subreach arc property and our exact cyclic phase result then apply, even though the initial ball family permitted arbitrary radii. For other q-dimensional manifolds, these balls are known topological/geodesic-convex disks by the cited prior paper; no exact unrestricted finite trace extremal is inferred.

## Scope
The metric comparison holds for any finite stock on a smooth closed manifold in the genuine normal reach tube; quasiuniformity only enters the uniform finite candidate/trace capacity. Boundary conormal one-sidedness, off-tube centers (including generalized limiting large spheres), and arbitrary high-density shells are not covered by those sparsity conclusions. Hence this normal-envelope-derived geometry clarifies a restricted ordinary-ball regime and an ANN comparison certificate, but it cannot by itself resolve the unrestricted C5 free H(16,3) question. The proof neither claims a matching general multidimensional safe-set asymptotic nor extrapolates actual performance of an implementation.
