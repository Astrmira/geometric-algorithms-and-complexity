# Private/shared derivative-bank recourse: small shared equation codimension and sparse linear correction

2026-12-28, C3. Generalizes complete derivative direct-sum compression to a large common-isotropic bank with a small number of SHARED equation degrees of freedom. Private equations automatically have derivative product separation, so collapse each bank coordinate to a private-target canonical representative via commuting affine retractions if the verified linear oracle succeeds, or controlled-degree nonlinear switches unconditionally for measured private guard ranks. Remaining shared equations linear along bank, repair with at most r free coordinate toggles (r shared equation codimension), enumerate sparse subsets with exact original target equation verification. Total mixed control rank can be huge; direct-sum bank may be tiny, yet this mechanism removes whole large measured bank. Conditional QP if cumulative shared rank cost O(log N) and multiplicative parameter shrink. Includes tighter telescoping switch degree proof (degree-two single quadratic bypass of affine rank1 obstruction). No generic favorable bank or shared rank, no raw. Credit C3 derivative direct-sum/private guards, C4 common-isotropic quadratic recourse and actual affine/nonlinear backfill, standard sparse linear basis correction. No claim all-target retention or arbitrary near optimum preserved.

## 1. Actual private equation space and measured shared codimension

Start verified actual phase chart x∈GF2^d, original hard equations f_r(x)=0 exactly characterize true exact target words in that chart (native true affine odd chart original count-three indicators degree≤2). Let Q measured linear space of degree≤2 valid equations containing all original f_r (or Q exactly their span). Any true target vanishes all Q; common zeros of Q exactly true targets. If including other valid acquired equations, all kept only for exact-target search. Choose measured independent primal directions v_1,...,v_h, bank V span. Require:

       B_f(v_i,v_j)=0 for ALL f∈Q and bank directions,

verified actual common polar isotropy by basis. For quadratic f this is exact cross finite difference vanishing (D_j D_i f=0), hence f is affine in bank coordinate bits for fixed complement phase. No small TOTAL mixed derivative rank required.

Define linear private subspaces

       Q_i = { f∈Q : D_(v_j) f=0 for all j≠i },
       Q_0 = ⋂_j ker D_j,
       P = Q_sep = Σ_i Q_i   (includes Q_0),
       r = dim Q−dim P.

Exact polynomial coefficient Gaussian, actual derivatives known. If no bank directions trivial; for h≥1 Q0 contained every Q_i. Individual f∈Q_i invariant along all other bank directions. Q_sep is the working PRIVATE equation space, all its equations necessary for true targets but not asserted sufficient. Choose r actual basis polynomials of a complement H of P in Q; call shared equations H. Thus full target system equivalent to P=0 and H=0. The shared codim r is measured actual equation count after linear independence, not number of original rows touching multiple directions.

On Q_sep, combined bank derivative map is automatically direct sum/product of its individual images: D_i(P)=D_i(Q_i), and any member of that image has preimage in Q_i whose other derivatives zero. Sum such preimages gives any tuple. Therefore previous derivative-direct-sum private guard/commuting switch theorem applies to the bank on P (not necessarily on whole Q).

## 2. Canonical private-target retraction: affine when verified, else nonlinear automatic

We want a retraction of each full V-coset to one representative, mapping every P-zero word to another P-zero word. We do NOT require it preserve shared H or full actual targets yet (they will be repaired exactly).

### Affine variant (test, do not assume)

Use previous finite-difference affine bank oracle on PRIVATE coefficient space P. For each fixed v_i seek affine switch t_i=u_i(x)+b_i satisfying u_i(v_j)=δ_ij and for all basis f∈P, t_i D_i f∈P. Exact linear coefficient system in unknown u_i,b_i. If feasible, each R_i=x+v_i t_i maps P-zero set within itself (invariance proof f∘R=f+tD_i f) and they commute by biorthogonality. Joint affine projection has codimension h, one representative per coset, all independent. This is a measured IF; mere derivative direct sum of P does NOT ensure affine maps for arbitrary quadratic P. If oracle fails, cannot use affine conclusion; the next nonlinear variant still possible.

### Automatic nonlinear variant and degree sharpening

For each i choose basis g_1,...,g_m of D_i(P) (m=private guard rank for i) and true private preimages f_j∈Q_i with D_i f_j=g_j (linear lifting exists). All g invariant along every bank direction: D_i²=0, D_l g=D_lD_i f_j=D_iD_l f_j=0 for l≠i. Likewise f_j invariant on other dirs. Choose dual linear u_i with u_i(v_l)=δ_il (bank independent).

Sharpen earlier first-active switch formula, using the true-target zeros of all preimages. We do NOT need selector g_j multiplied into f_j to choose exactly one polynomial on non-target phases. Define prefixes P_j=∏_(a<j)(1+g_a), β=∏_(a=1..m)(1+g_a), and

       t_i = Σ_(j=1..m) P_j f_j + β u_i.                      (1)

All Boolean squarefree polynomial operations. Under translation v_i, prefixes and β invariant, f_j difference g_j, u_i difference1. Telescoping identity Σ P_j g_j=1+β (P_(j+1)=P_j(1+g_j)) gives D_i t_i=1. Under any other v_l everything invariant (D_l u_i=0), so D_l t_i=0. For ANY P-zero word, all f_j=0, hence t_i=β u_i. If any private guard active then β=0 and that direction fixed; if all guards zero every P equation derivative zero along that direction and flipping harmless. Thus R_i=x+v_i t_i preserves P-zero set. All commute and select one representative per coset by exact derivative identities. No membership in higher Q needed to prove automatic map.

For degree k original/private equations (general variant if cross-derivatives vanish), guards degree≤k−1, formula (1) degree≤m(k−1)+1 (each f_j degree k times prefix degree≤(m−1)(k−1), default βu same bound). In quadratic case degree≤m+1, one less than previous first-active selector design that included extra g_j factor on f_j; both correct. If m=0 default linear. With B=max private guard ranks, deg t≤B+1. This degree sharpening also applies to earlier FULL derivative-direct-sum safe switch (P=Q), and single direction. In particular prior logical nondegenerate single quadratic q affine-rank1 obstruction is bypassed by DEGREE TWO switch t=q+(1+δ)u with δ=D_v q and u(v)=1: D_vt=δ+1+δ=1, on q=0 if δ active fixed else flip safe. Previous degree-three δq+(1+δ)u also valid but unnecessary. No generic low m.

### Exact coset baseline

Let W be linear complement of bank V. Each phase written x=w+Σ a_i v_i. Commuting switch retraction image canonical

       y(w)=w+Σ_i t_i(w) v_i,   w∈W ≅GF2^(d−h).              (2)

It maps EVERY P-zero word to P-zero baseline of its same coset. In affine variant image is actual affine parametrization, degree1. In nonlinear variant polynomial degree≤B+1, exact one representative per coset. Baseline need not satisfy shared H / true exact target. That is the point of next sparse repair. For any true parent target, its baseline y(w) certainly satisfies PRIVATE equation space P.

## 3. Free coordinates and sparse shared linear correction

For any w baseline, directions have actual derivative values D_i f(y(w))=D_i f(w) for EVERY f∈Q: common polar isotropy ensures derivatives invariant along any bank direction, independent of switch or affine/nonlinear baseline. In quadratic setting these values are affine functions of w. For w whose baseline P-zero, call bank coordinate i FREE if

       D_i f(w)=0 for EVERY f∈P.                              (3)

These are measured affine guard constraints (use actual basis of P or private derivative basis). If not FREE, some Q_i equation derivative nonzero1 (D_i(P)=D_i(Q_i)). Since that equation invariant under other directions, if both baseline and alternate in same coset satisfy P, coordinate difference a_i MUST zero. Conversely any subset of FREE direction toggles preserves P-zero baseline: by common isotropy f(y+Σ a_i v_i)=f(y)+Σ a_i D_i f(w), all terms zero for private f. Thus within a P-zero coset all true target differences from baseline use only FREE indices. No need know these indices for all w in advance.

Now shared equations choose basis h_1,...,h_r of H complement. At same baseline y(w), their actual equations under correction a supported on FREE indices are

       h(y(w)) + M(w) a = 0  over GF2^r,
       M_(j,i)(w)=D_i h_j(w).                                 (4)

Common-isotropic linear-in-bank identity justifies exact equality. If a true parent target in that coset exists, (4) solvable on FREE columns. Then it has solution of support at most r: any RHS in column span of the FREE r×h matrix is a sum of some independent column-subset basis of that span (over GF2), at most rank≤r nonzero coefficients. Thus there is actual correction toggling at most r FREE directions giving ALL shared equations zero, still PRIVATE ones zero. No need acquire a particular true target, guess guard values for ALL private variables, or assume total mixed derivative rank small.

MECHANICAL branching: enumerate every index subset S⊆{1,...,h}, |S|≤r (binary coefficients1). For each:
* restrict w by actual free conditions (3) for all i∈S, solve affine constraints exactly;
* choose representative
       x_S(w)= y(w)+Σ_(i∈S) v_i;
* require all actual original/full target equations f_r(x_S(w))=0, with exact substitution/verification.

We may also retain baseline private equations f(y(w))=0 as desired; they follow from actual original target on free branch, unnecessary for soundness. No fake claim every baseline is P-zero; final actual equations explicitly checked. Completeness proof: given ANY true parent target, take its coset w, baseline P-zero by verified retraction, use sparse FREE solution of (4) to find one branch S satisfying all f, actual x_S true target. Conversely any child solution maps to original actual true target by direct equations/backfill. Thus existence exactly preserved across branch union, not retaining all words. All bank h coordinates removed in every child, independent remaining complement dimension d−h (free constraints may reduce more). We do not need branch on actual coefficient column values or identify maximal basis columns; enumerate all sparse supports and verify. 

Affine baseline variant: x_S(w) AFFINE true subchart of original phase chart (constant translated image), so residual f_r remain degree≤2, native original material readouts remain affine if input chart was, and actual original row polars retain special rank2 form for further C3/C4 acquisition. This is particularly useful avoiding degree growth.

Nonlinear baseline variant: common isotropy gives exact expansion

       f(x_S(w)) = f(w)+Σ_i [t_i(w)+1_(i∈S)] D_i f(w).

Here interpret w as fixed linear complement representative of ORIGINAL independent phase. For quadratic f and private switches degree≤B+1, residual degree≤B+2 INDEPENDENT of number h of switched bank directions. Free guards (3) still affine in w due common isotropy. Thus broadly works without affine private-map feasibility, controlled one-stage degree, but actual physical backfill nonlinear; do NOT blindly reuse affine material-normal HNF after it. Later polynomial acquisition/solver must use actual substituted equations, measured degree/support. Higher-degree extension valid algebraically if ALL cross finite derivatives vanish so same linear-in-bank identity, free conditions then polynomial rather than affine, degree grows accordingly; no generic repeated degree bound.

## 4. Conditional tree complexity and relation to prior bank methods

Branch count at most Σ_(j≤min(r,h)) binom(h,j) ≤(h+1)^r (r=0 one branch). Every child parameter dimension drops at least h; solve free constraints and recompute actual equations polynomial per measured representation. If measured h≥αd (fixed α>0) on every unresolved chart above terminal cutoff, and shared codimension r=O(1) each, multiplicative rank shrink gives O(log N) branch stages, branch factor N^{O(1)}, deterministic N^{O(log N)} exact decision/backfill. More generally cumulative Σ r along paths O(log N) suffices using product of path branching degree bounds ≤(N+1)^Σr and depth O(log N) (mass assignment or path count); if r=O(logN) at every logarithmic depth, this alone yields larger exponent O(log² N) and not target QP. Measured per-node acquisition work may itself QP and total product still QP. Residual degree/dictionary must be bounded appropriately; affine private-map variant retains quadratic exact native affine chart. Terminal small dimension exact verify. If criterion or other certified stop unavailable, UNKNOWN, no claim universal favorable bank h,r or affine private map.

Special r=0 reduces to full derivative-direct-sum private bank retraction (no shared correction). This new method can handle bank with small shared equation count even if its full derivative dual spaces overlap massively and maximum full direct-sum subbank tiny. It does NOT require small TOTAL mixed control rank as in C4 common-isotropic guard branching, but does require small shared equation codimension r and measured private-map/degree resources. These are different sufficient structural conditions. Nonisotropic low bank equation-rank menu from previous proof also distinct; here common isotropic essential for sparse linear correction formula. Cross polynomial higher-order interactions would invalidate (4) linear claim absent actual cross-derivative verification.

## 5. Strict simple abstract quadratic mechanism control (not unverified native carrier)

Let variables a_1,...,a_h, u_1,...,u_h and g, h≥2, with true logical equations

       f_i=a_i u_i=0   (i=1..h),
       H=(1+Σ_i a_i) g=0.

This is an explicit quadratic system in independent bits, e.g. possible residual verified chart; no claim direct physical native prior compilation. Choose bank v_i=e_(a_i), common isotropic. Its derivatives on Q basis: D_i f_i=u_i, D_i other f_j=0, D_i H=g. The dual derivative subspace of each direction therefore spans its private row coordinate and SAME shared H coordinate (u_i,g independent), so any two such measured bank directions fail full direct-sum condition. Yet Q_sep across whole bank is exactly span of all private f_i: for h≥2 an H coefficient makes derivative g at another direction not cancellable by that direction's independent u_j; hence no H term in any Q_i. Shared codim r=1.

Affine private retraction all a_i=0 preserves every private equation (kill each f_i), but may violate shared H=g. Baseline free direction i iff u_i=0. Sparse correction branch S=empty imposes g=0; each singleton S={i} requires u_i=0 and then Σ a=1 so H identically zero. Every target captured, at most h+1 branches, drops all h bank dimensions. This is strict mechanism beyond private derivative direct-sum on full measured bank, and no requirement total mixed guard span small (all u_i and g independent). It is an abstract actual polynomial system control, not claimed actual proper cubic raw, not hardness. 

The key nonlocal novelty is low SHARED equation codimension recourse with a sparse correction from canonical private representatives, preserving true target existence despite massive derivative dual overlap. No generic small shared rank or solver inclusion, no new raw/sample.
