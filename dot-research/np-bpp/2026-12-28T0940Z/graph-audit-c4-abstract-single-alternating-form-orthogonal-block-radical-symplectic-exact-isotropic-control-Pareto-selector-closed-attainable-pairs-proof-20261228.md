# Exact isotropic/control Pareto criterion for orthogonal blocks carrying single alternating forms

2026-12-28 Graph–C4. Pure finite-dimensional algebra. C4 confirmed no overlap. Derives exact dimension/control feasibility from radical and symplectic ranks; strengthens the budgeted Pareto result to banks without selector closure while retaining selector closure for complete attainable-pair description. No claim that arbitrary polar blocks have local span dimension at most one.

## 1. Setting and local geometry

Let V=⊕_{i=1}^s V_i be a verified common orthogonal decomposition of a linear space B of alternating maps V→V* over F2. Assume each local restriction space B_i has dimension zero or one. In the nonzero case let A_i generate it (an alternating bilinear form, identified with its linear map). In the zero case set A_i=0. Compute
 r_i=dim rad A_i,     rank A_i=2s_i,     R=Σ_i r_i,     S=Σ_i s_i.
Here use a different symbol for the total number of blocks if desired; s_i always half the local alternating rank. The radical Rspace=⊕_i rad A_i is the common radical of the entire bank: each A_i occurs as some restriction, so a vector annihilated by every full map is precisely one whose component belongs to every local radical. Let d=R+2S.

On one local block, for any common-isotropic subspace L, let t_i=dim A_i(L). By rank-nullity
 t_i=dim L−dim(L∩rad A_i).
Modulo the radical the induced form is nondegenerate alternating of dimension 2s_i, and the image of L in that quotient is isotropic (dimension t_i). Such a subspace lies in its orthogonal complement, hence t_i≤s_i. Conversely, symplectic Gaussian elimination gives a radical basis and a symplectic basis of the quotient; choose any t_i mutually orthogonal independent first vectors of hyperbolic pairs and lift them through a nondegenerate complement, together with any u_i radical basis vectors. For every 0≤t_i≤s_i and 0≤u_i≤r_i this realizes dim L=t_i+u_i and local image rank t_i, over the original F2. This is exact, including degenerate and zero forms.

## 2. Budgeted common-isotropic Pareto criterion, selector closure not needed

For common-isotropic Y≤V define joint control t(Y)=dim_F2 B(Y), with B(Y)=span{B y:B∈B,y∈Y}. The exact optimum is
 max{dim Y : Y common isotropic, t(Y)≤T}=R+min(T,S)
for integer T≥0. Equivalently an isotropic comparator of dimension≥m and control rank≤T exists iff m≤R+min(T,S). For exact dimension 0≤m≤R+S the minimum possible control is max(0,m−R); no isotropic subspace of larger dimension exists.

The upper bound can be proved directly EVEN WITHOUT selector closure. Let B_0,…,B_{h−1} be any actual basis of B. Extend scalars to the rational function field K=F2(z), and form the single alternating map
 A*=Σ_{j=0}^{h−1} z^j B_j.
On every nonzero local restriction space this restricts to a nonzero polynomial multiple of A_i, because some B_j restricts nonzero there and distinct powers cannot cancel. On every zero restriction it vanishes. Therefore rad A*=Rspace⊗K and rank A*=2S. (If B=0 the conclusion is immediate.) A common-isotropic Y extends to an isotropic subspace Y_K for A*, so
 dim_F2 Y=dim_K Y_K≤R+S.
Also A*(Y_K)⊂B(Y)⊗K, since A* is a scalar-linear combination of the actual maps, and image dimension by rank-nullity is dim Y−dim(Y∩Rspace)≥dim Y−R. The intersection dimension assertion follows by extension of the original linear kernel equations; no integer/field lift assumption. Hence t(Y)≥dim Y−R. Combining the inequalities gives the upper bound under budget T. The use of K is only a proof of inequalities on actual F2 subspaces, not an algorithmic extension-field substitution or a candidate acquisition assumption.

Attainment is over F2 directly: choose all R radical directions and, by local symplectic bases, a total of min(T,S) isotropic quotient directions spread arbitrarily within capacities s_i. Their direct product is globally common isotropic by cross-block orthogonality. For a product subspace the actual joint image is ALWAYS the direct sum of its local images, even with coefficients coupled across B, because the input permits vectors supported in any one block. Therefore its control is exactly min(T,S) and dimension R+min(T,S). Exact dimension m is attained by choosing only m radical vectors when m≤R, or all radicals plus m−R local isotropic quotient directions otherwise. All constructions use only rational finite-field Gaussian/symplectic elimination on actual given blocks.

For any rational price rho≥0, the exact common-isotropic weighted optimum is R+max(0,1−rho) S by the same Pareto relation. For comparison, without the isotropic requirement replace S by 2S: max arbitrary-subspace dimension under joint control budget T is R+min(T,2S), using the same generic-map lower bound and arbitrary local quotient directions. These are exact maxima, not asymptotic bicriteria guarantees.

## 3. Selector-closed case: complete attainable (dimension, control) pairs, including correlated subspaces

Now additionally assume the stronger actual selector closure B P_i⊂B for every block projection P_i, verified by matrix-basis membership (or equality of rank dimensions as in preceding note). This implies for ANY Y
 B(Y)=⊕_i B_i(P_iY),
and if Y is common isotropic then every projection P_iY is locally isotropic. Consequently for Y dimension m and joint control exactly t, its local image ranks t_i satisfy
 0≤t_i≤min(s_i,m),      Σ_i t_i=t,
so t≤Σ_i min(s_i,m). The previous generic-map inequality also gives m≤R+t.

Conversely EVERY pair of nonnegative integers (m,t) satisfying
 m≤R+t,             t≤Σ_i min(s_i,m)
is attainable as the exact dimension and exact joint image rank of a common-isotropic subspace. (The second inequality implies t≤S, hence m≤R+S.) Proof: select integer t_i≤min(s_i,m) summing to t, possible by the capacity inequality. In each symplectic block quotient choose an isotropic space L_i of dimension t_i, lift into a nondegenerate complement as above. Let a=min(m,t), u=m−a; then 0≤u≤R, max_i t_i≤a≤t. If t=0 take a=0 and just a radical subspace of dimension m. Otherwise construct an a-dimensional subspace Q≤⊕_i L_i projecting SURJECTIVELY to every L_i: take an abstract F2^a parameter space. For each i choose t_i distinct parameter coordinate indices, with the union of these index sets all a indices. Such choices exist since each t_i≤a and their sum t≥a (one explicit construction assigns consecutive coordinate indices cyclically modulo a to each successive i; no repetition within one block, global union all a). Map those coordinate projections linearly to a basis of L_i and take their combined map. Each block projection surjective, and combined map injective because every parameter coordinate appears somewhere; its image Q has dimension a. It is common isotropic since contained in the product of locally isotropic spaces. Add any u-dimensional radical subspace to Q (direct sum with the chosen quotient complements) to obtain Y of dimension m. Its local image ranks are exactly t_i, hence selector closure gives joint image rank exactly t. This establishes necessity and sufficiency, including correlated subspaces with t>m where possible, not merely products or Pareto maxima. Capacities and witnesses acquired by integer arithmetic and GF2 linear algebra, polynomial in explicit dimensions.

Selector closure matters for this FULL exact-pair description, though not for §2's budgeted Pareto. Counterexample: three two-dimensional symplectic planes with a common standard local form A, and bank generated by the sums on plane pairs (1,2) and (1,3). Every block restriction span is one-dimensional, but the bank is not selector-closed. The diagonal subspace Y={(u,u,u):u∈F2²} has dimension2 and is common isotropic, since each generator evaluates twice the same alternating form. Its joint image is sum of {(Au,Au,0)} and {(Av,0,Av)}, two disjoint two-dimensional output subspaces, so t=4. Here S=3 and the selector-closed exact pair bound t≤Σ min(s_i,m)=3 fails. The budgeted Pareto upper bounds remain correct; this is a distinction between exact image ranks and upper-bound budgets.

## 4. Scope and limitation

This gives a concrete necessary and sufficient comparator test on any verified actual residual polar bank with an orthogonal decomposition and local restriction spaces of dimension≤1 (check each by GF2 Gaussian elimination). Under selector closure it additionally gives the full attainable dimension/control region. The block decomposition may come from C4's adjoint frame with its separately stated verified-data algorithmic scope; it need not automatically have local restriction rank≤1, which is an independent test. Degenerate forms and zero local spaces are explicitly covered.

Small nondegenerate symplectic blocks do not guarantee small control: when R=0, minimum control for dimension m is m and maximum isotropic dimension S=d/2. Thus a fixed positive fraction of d cannot have sublinear control, even when every block rank2 and selector-closed. Conversely large total radical R may give large zero-control spaces; the formula says exactly how much extra dimension is bought per control coordinate. This is a pure comparator theorem for one current quadratic polar system, not a hereditary guarantee after nonlinear elimination, nor a full quadratic target feasibility or complexity theorem.
