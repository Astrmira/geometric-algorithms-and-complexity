# A sharp codimension threshold for completely jet-flat ordinary ball query families on smooth area laws

This isolates a structurally sharp subclass of smooth carrier hardness. It does not assert that every hard query of an unrestricted ball family must have completely flat contact. That deeper conjecture is recorded separately.

## 1. Coordinate-free flat power spaces

Let M be a regular C∞ embedded m-dimensional manifold in R^d, 1≤m≤d, codimension c=d−m. In a regular local chart X(t) write the lifted vector
\[
                     H(t)=(X(t),|X(t)|^2,1)\in\mathbb R^{d+2}.
\]
For an actual ball power \(F(Z)=a|Z|^2-2b\cdot Z+e\), a>0, regard its coefficient as a linear functional on H (the fixed factor −2 and coordinate order are irrelevant invertible conventions). Include plane powers a=0 only in the linear spaces of tests; witnessing balls below always have a>0.

At p=X(t) let \(J_p^{(\ell)}\) be the linear space of coefficient functionals for which all chart derivatives of positive orders through ℓ vanish at p (the value need not be zero). Put
\[
 J_p^\infty=\bigcap_{\ell\ge1}J_p^{(\ell)},\qquad
 I_p^{(\ell)}=J_p^{(\ell)}\cap\{F:F(p)=0\},\qquad
 I_p^\infty=J_p^\infty\cap\{F:F(p)=0\}.
\]
These definitions are chart-independent: vanishing of every derivative through a fixed order except the constant term, or of all positive-order derivatives, is invariant under a smooth regular coordinate change by the chain rule. The constant functional belongs to each J, with value one at p, so
\[
            \dim J_p^{(\ell)}=\dim I_p^{(\ell)}+1                  \tag{1}
\]
and likewise at infinite order. This distinction between the value-including and derivative-only spaces matters for the halfspace dimension below.

The spaces are finite-dimensional. Their dimensions are Borel as functions of p: for each finite order this follows by rank of a continuous finite derivative matrix, and for infinite order the rank is the supremum of the finite-order ranks (bounded integers).

## 2. Exact second-order rank formula and codimension ceiling

Let T_p,N_p be the tangent and normal spaces, II_p the vector-valued second fundamental form, and g_p the induced Euclidean tangent metric. Define
\[
 r_2(p)=\dim\operatorname{span}\{
                (II_p(v,w),g_p(v,w)): v,w\in T_p\}
                       \quad\subset N_p\oplus\mathbb R.             \tag{2}
\]
Then \(r_2(p)\ge1\), and exactly
\[
       \dim J_p^{(2)}=c+2-r_2(p),\qquad
       \dim I_p^{(2)}=c+1-r_2(p),\qquad
       \dim I_p^\infty\le c.                                       \tag{3}
\]
Proof: the positive first derivatives of H span an m-dimensional subspace of the first d+1 coordinates (last homogeneous coordinate zero), namely \(\{(v,2p\cdot v):v\in T_p\}\). Quotient the first d+1 coordinates by this subspace via the linear map
\[
                   (u,w)\longmapsto
                     (P_{N_p}u,\ w-2p\cdot u).
\]
Its kernel is exactly the indicated m-dimensional first-jet space. A chart second derivative of H has first components \(X_{ij}\), last quadratic component \(2\langle X_i,X_j\rangle+2p\cdot X_{ij}\), and zero homogeneous component. Its quotient is \((II_p(X_i,X_j),2g_p(X_i,X_j))\), whose span dimension is (2). The factor two is invertible on the final coordinate. Thus the span of all positive derivatives through order two has dimension m+r_2. Its annihilator in d+2 coordinates is J^(2), proving the first equality. The second follows from (1), and the third from r_2≥1 because the metric is positive definite. This proof does not suppose any normal form, nonzero curvature, or choice of arclength. In particular the parabolic lift itself supplies an independent second-jet direction even on an affine flat M.

More generally if the positive lifted jet span has additional dimensions at higher orders, each reduces I_p^\infty by exactly one. At a fixed p with a constant-norm sphere base and flat extra coordinates, the first and second jets can saturate the minimal derivative span m+1.

## 3. Fixed common derivative-flat query family: halfspace reduction and exact upper coefficient

Let \(\mathcal B\) be any family of actual balls all of whose powers have zero positive first and second derivative jets on M at a **single common regular point p**. It is enough instead that for each ball separately its positive jets through order two vanish at μ-almost every point of a probability law on M: take a finite basis of the linear span of the corresponding coefficient functionals, intersect their finitely many full-measure sets, and choose p therein. The a.e. version with all positive-order jets zero gives the same statement with I^\infty. A shared value of the power is **not** required (no shared boundary sphere or zero value condition is assumed).

Let W be the linear span of the ball coefficient functionals plus the constant functional. Then W⊂J_p^(2), or W⊂J_p^\infty in the all-order case. Put s=dim W−1. Taking a basis \(1,F_1,\ldots,F_s\) of W, each of the actual ball tests in the allowed family is an affine halfspace test on the fixed feature map
\[
                      Z\longmapsto(F_1(Z),\ldots,F_s(Z)).
\]
All equalities and inequalities, open or closed as appropriate, are exact. This applies to arbitrary ambient finite site stocks, not merely those on M, because the coefficient relation is an ambient polynomial identity. Repeated feature values cause no problem for finite labels; one can use a weighted halfspace net or the usual sufficiently small perturb of distinct labeled points preserving the finitely many strict representative traces. On the a.e. flat-family hypothesis, choose p with the minimal available dimension up to null sets, so
\[
   s\le\dim I_p^{(2)}=c+1-r_2(p),\quad\text{or}\quad
   s\le\operatorname*{ess\,inf}_{p\ {\rm under}\,\mu}\dim I_p^\infty
                \le c                                               \tag{4}
\]
respectively. For the second-order a.e. version one may likewise take the essential infimum.

For s≤3 affine halfspaces have linear strong nets (in dimension three see the five independent proofs in Har-Peled et al., [ε-Nets for Halfspaces Revisited](https://www.sarielhp.org/research/papers/14/enet/); embed lower dimensions into three). For s≥4 the existing main threshold profile thm:profile in paper/geometric-transversals/chapters/09-switch.tex for halfspaces in R^s gives leading universal bound
\[
                  b_s=\max\{0,\lfloor s/2\rfloor-1\}
\]
on τ/(Rln(2+R)); at b_s=0 the stronger linear bound is intended. Thus for any fixed compact support law and its actual iid labels,
\[
     h_{\mathcal B}(\mu),\ h_{\mathcal B,\rm iid}(\mu)
                               \le b_s\le b_c.                       \tag{5}
\]
The subscript means only the permitted balls of \(\mathcal B\) are required to be hit. On a finite stock the corresponding upper bound is the standard halfspace one in s dimensions at every threshold, in particular asymptotically b_s RlnR as a uniform leading upper. For iid the finite uniform upper directly gives the all-prefix directed bound.

For completeness the deterministic measure bound transfers with the same leading coefficient. The continuous feature map sends the compact support into a compact subset of R^s. Choose finite approximating stocks of original support labels with their empirical laws weakly convergent to μ, use finite halfspace nets at the slightly lower threshold (1−δ)/R, and take convergent subsequences of their tuples of original support points (pad to the fixed allowed cardinality if needed). Any open query of mass≥1/R has an inner strict-margin open subquery of mass>(1−δ)/R by increasing exhaustion; empirical mass of that inner query is eventually above the lower threshold. A convergent tuple then hits the original open query, including when its limiting representative lies on the inner query boundary. It suffices to apply the halfspace net to the entire feature halfspace class, so the inner subquery need not itself belong to the original family. Closed queries follow by outward open halfspace enlargement and finiteness of the same tuple. Take δ small before passing to the leading R limit. The bounds for finite weighted labels also follow from strictification of traces on the distinct feature sites (move the separating constant inward or outward to retain the given trace with strict inequalities), then a sufficiently small common perturb of duplicate feature-label positions for their finitely many traces. Thus (5) involves no synthetic output point.

In particular **codimension at most three precludes a full logarithm for every common second-order-jet-flat family**, even on arbitrary ambient finite stocks; the all-order a.e. law formulation is also covered. The exact more restrictive curvature-rank criterion \(c+1-r_2(p)\le3\) applies even in large codimension. Notice that complete gradient/Hessian vanishing across all m tangent directions is required for this result, not merely vanishing along one soft direction.

## 4. Matching sharp lower in every codimension c≥4, even for completely derivative-flat powers

The higher-codimension area-law construction 117 becomes a sharp characterization for this restricted query class. For m≥1 and c≥4, take a base unit sphere S^m in R^{m+1} and a hidden coordinate space of dimension c−1. Use the already established main thm:profile with D=c for actual ordinary balls in R^{c−1}; for finite threshold parameter L it gives finite distinct stock and finite true spherical witnesses with a strong hitting lower \((b_c-o(1))L\ln L\). The geometry needed in 117 is not special to dimension three: it uses only finite true Euclidean ball witnesses preserved by similarities, compact closed boxes preserving each strict sign, source gap fractions and coordinatewise smooth extension. We recall the entire quantifier transfer here.

At generation j, with P_{j−1} parent slots, choose L_j so large ln L_j≥j(1+ln P_{j−1}), choose a finite genuine hidden bank of m_j sites and finite strict witnesses at threshold m_j/L_j requiring T_j≥(b_c−o(1))L_jln L_j hits. Strict traces on a distinct finite stock can always be represented by slight radius changes (strictify either boundary convention retaining the finite prescribed subset). Use the identical bank in each parent. First divide each equal source parent interval into m_j equal retained closed children and positive equal gaps of total length e_j times the interval length, with 0<e_j<1/4 summable. Let g_j>0 be each gap and P_j=P_{j−1}m_j. Now choose in each old hidden closed box a much smaller similar copy of the entire bank, with **all witness ball closures inside that parent box**, sibling representatives in a region of diameter less than g_j^{j+1}/2. Surround them by sufficiently small mutually disjoint hidden child boxes so the whole union of siblings has diameter≤g_j^{j+1}, each individual box diameter≤2^-j P_j^-j, and every selected old/new actual sphere power has the required strict sign throughout every current closed box. All constraints are finite, achieved by positive scales and strict margins, and balls inside different parent boxes cannot hit the other parents. This is exactly the physical induction of 117 in the fixed hidden dimension c−1.

The fat source intersection A has positive length, every depth-j source address contains its 1/P_j fraction of A, and the nested hidden addresses define a continuous map f:A→R^{c−1}, injective. If two distinct source points first differ at generation j, their distance is at least g_j whereas |f(t)−f(t')|≤g_j^{j+1}. As in 117, this is a coordinatewise Whitney-flat smooth extension across the gaps (smoothstep interpolation with all positive jets at endpoints zero): every fixed derivative order is uniformly small on gaps shrinking to a point of A; the all-positive-order derivatives at A are zero. Thus f extends C∞, all its positive jets zero on A. Every originally saved ball has its exact intended address trace on the entire hidden limiting set, not just on its finite representatives.

Choose a local sphere chart X_0(t,z) on a rectangle in R^m with constant positive area Jacobian, by the usual coordinate integration of the smooth positive area density and inverse function theorem on a smaller chart. Let
\[
                X(t,z)=(X_0(t,z),f(t))\in\mathbb R^{m+c}.
\]
Extend the extra-coordinate function with a smooth cutoff equal to one on this compact rectangle to the whole S^m, making a compact smooth graph. The law μ equal to normalized m-area on the compact K=X(A×J') (J' a nondegenerate (m−1)-rectangle, or singleton when m=1) has its exact uniform address marginal, since f' vanishes on A and the original sphere chart has constant area Jacobian. Its support is K as every retained address interval has positive A length and the parameter rectangle has positive transverse volume. The area law is bounded-density relative to the actual smooth surface, supported on positive area, not a singular law. Optional arbitrary global small common scaling of all hidden values and witnesses makes the graph arbitrarily close to the base sphere in prescribed fixed C^k norms.

Every actual hidden witness (center v, radius r) gives the one ordinary ambient ball with center (0,v), radius sqrt(1+r²), with exact power
\[
             |X(t,z)-(0,v)|^2-(1+r^2)
                       =|f(t)-v|^2-r^2.                             \tag{6}
\]
Since all positive jets of f vanish at t∈A, all positive-order derivatives of every such ambient power vanish at every point of K. Thus the whole witness family is in the **all-order common flat class** of section 3, although its values vary among the address slots.

At R_j=P_{j−1}L_j, every generation-j witness is μ-heavy at threshold 1/R_j and has its strict address trace in a single parent. Any support net must occupy at least T_j distinct child slots in each parent, so τ≥P_{j−1}T_j≥(b_c−o(1))R_jln R_j. For iid, choose deterministic increasing N_j so every depth-j slot has almost surely eventually at least (1−δ_j)N_j/P_j labels, with δ_j↓0 and summable lower Chernoff union failure (choose N_j arbitrarily large). At integer threshold k_j=floor((1−δ_j)N_j/R_j), positive with N_j/R_j→∞, all these real witnesses are actually heavy. The same hit-slot lower and N_j/k_j~R_j give h_iid≥b_c. This is the actual-label finitely many selected prefix lower needed for the directed limsup definition, not a statement of all-prefix lower. 

Together with (5), which bounds every member of this one flat family from above, we have exact leading coefficients \(h_{\mathcal B}=h_{\mathcal B,\rm iid}=b_c\) on this fixed area law. This attains the codimension ceiling exactly. More explicitly at every p∈K, all hidden-coordinate positive jets vanish, the base norm is constant, and the base sphere's positive derivatives span its entire m+1 dimensional ordinary coordinate space (first jets span tangent, a second has a nonzero radial component). Thus the positive lifted jet span has rank exactly m+1, \(\dim J_p^\infty=c+1,\ \dim I_p^\infty=c\). The second-order pair span has r_2=1. The hidden family realizes the genuine minimal-rank degeneracy of (3). The equality coefficient in this paragraph concerns the completely derivative-flat **query family**, not an upper bound for all unrestricted ambient queries on the constructed law.

Consequently codimension four is the exact first codimension at which a fixed smooth area-AC law can have positive leading log hardness from a family of queries completely derivative-flat almost everywhere on that law; codimension c≥4 even realizes the optimal leading coefficient b_c for that class. This is a structural rank statement, not merely a coordinate-count of a particular example. It establishes a physical obstruction to lowering the number of invisible hidden query degrees of freedom in a fully flat construction.

## 5. Scope and relation to the separate conjecture

The result constrains common full-flat query families, or common first-and-second-jet-flat ones for the upper. It does not say that a generic original ball with only one or several soft directions at a hit has low global coefficient rank, nor that queries with different derivative-flat subsets can be grouped in one span W. Query-specific contact and nonflat directions can still interact. In particular a ball family on a generic nonumbilic surface in R³ is not assumed to have a common point of fully flat Hessians; this theorem does not substitute for 127–129 or settle that case.

The new conjecture in its independent note replaces the global common-jet assumption by a proposed local mass budget for unrestricted ordinary balls, using the dimension of I_p^\infty. Its natural constant agrees with the sharp flat-family subclass just proved, but its general claim is **not** a deduction from that result.

The independent native controls verify (3) on genuine polynomial graph Taylor jets with arbitrary translated basepoints and normal Hessian matrices, and the real ambient sphere power identity with exact rational stereographic sphere-base points across multiple codimensions. They also check fixed coefficient rank and rank gain from a higher hidden jet. All asymptotic lower coefficients rely on the existing main threshold profile and the rigorous physical flat-map transfer, not on the finite controls.
