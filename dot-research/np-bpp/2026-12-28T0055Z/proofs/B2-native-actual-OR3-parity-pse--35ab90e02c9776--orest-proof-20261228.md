# Growing joint-affine rank barrier via dual projected short vectors, nearest-plane and lattice covering

2026-12-28. Stronger than the earlier rank≤5 Erdahl cone step. On the actual OR3 selector high-RAW-girth fixed-gap NO family with the verified parity-even pseudo-moment functional, every direct joint-profile affine quadratic lower of rank t with 8 t^4 < source Berge girth is pseudo-valid, no assumption local coordinate support. Uses true integer image normalization, dual Euclidean short quotient lattice, elementary nearest-plane size reduction, actual local forest moment law and Banaszczyk's classical covering transference. Thus growing rank Ω((log raw N)^{1/4}) barrier for these DIRECT affine lower certificates. No full tight joint minimizer-hull, new virtual Boolean acquisition from these parity moments, arbitrary solver lower or NP inclusion. No new raw computation.

## 1. Verified moment setup and actual projection normalization

Use the independently audited previous moment proof

B2-native-actual-OR3-selector-parity-even-local-law-orthogonal-clause-pair-residual-global-integer-scalar-secant-pseudo-rank5-joint-envelope-barrier-highRAWgirth-proof-20261228.md.

It gives a rational degree-two PSD moment functional E on the full true invariant integer subchart L_* (or repeated L_* in actual typed raw lift), with ordinary physical binary energy radius 2N/9. Independent integer parameter lattice unrestricted Z^d, full POSITIVE DEFINITE covariance on its actual free parameter directions. For every integer-valued affine readout n on L_* let q count nonzero independent private pair-split coefficients, and let t0 count clauses with nonzero selector parameter coefficient vector OUTSIDE gate clauses of those active splits. Then

    Var_E(n) ≥ q/24 + t0/18 ≥ (q+t0)/24.

This explicitly accounts for cancellations of selector coefficients caused by pair aggregate terms. All source clauses needed for evaluating n's private selector/split-gate dependence lie in a set of size≤q+t0 (other involved roots may be isolated). For ANY finite set of such readouts whose union of needed source clauses has cardinality<source Berge girth g, this entire touched source subsystem is a forest. The actual local parity-even selector law, independent gadget bits, and true conditional pair splits jointly realize all its relevant first and second moments exactly as E. Local integer assignments extend to actual L_* by arbitrary unused independent integer parameters. No globally true Boolean solution assumed.

Take an arbitrary t0-dimensional actual joint profile of the physical chart, with exact verified affine integer image on a current larger chart containing L_*. Any claimed joint quadratic-affine lower means a quadratic nonnegative on the entire TRUE current integer image. We may RESTRICT this inequality to the actual image of L_*; do not substitute its rational saturation. This smaller affine lattice has some rank t≤t0. Choose its true affine origin and actual independent integer image basis A (e.g. image HNF after the current genuine integer profile normalization), so vectors in restricted image are uniquely a+A u, u∈Z^t. The basis coordinates u are actual affine readouts integer-valued on L_*; if original projected image nonprimitive, A retains that nonprimitivity, not just coordinate rank. The pullback of a valid inequality is a real quadratic f(u)≥0 for ALL u∈Z^t. Covariance C of u is SPD: its readout linear map on independent L_* parameter directions has rank t and that parameter covariance SPD. Constant t=0 case trivial. Write pseudo mean m. We prove E f≥0 for every such nonnegative quadratic under 8 t^4<g. All integer linear combinations bᵀu are true integer affine readouts on L_*.

## 2. Euclidean dual geometry and primary transference

Equip the integer-readout coefficient lattice Z^t with inner product

    <b,c>_C = bᵀ C c,

so squared norm of b is the actual pseudo variance of bᵀu. This is a genuine Euclidean metric (C SPD). Orthogonal projections and Gram-Schmidt below are in this metric.

Use classical primary result W. Banaszczyk, *New bounds in some transference theorems in the geometry of numbers*, Mathematische Annalen 296 (1993), 625–635, Theorem (2.2), p.632, https://doi.org/10.1007/BF01445125 . The original-paper mirrored text at https://paperzz.com/doc/7332762/new-bounds-in-some-transference-theorems-in-the-geometry-of was rechecked (Theorem (2.2), proof uses sqrt(n/2) bounds; OCR renders 1/2 as '89'). In ordinary Euclidean lattice notation the result is

    λ_1(Λ*) μ(Λ) ≤ s/2

for any full-rank lattice Λ in s-dimensional Euclidean space, μ covering radius, λ_1 shortest nonzero dual length. Dimension1 equality case also covered. We use only this classical inequality, not an algorithm that finds optimal lattice points. It applies to an integer lattice with any SPD metric via a real isometric basis change.

## 3. Iterative short projected dual vectors with controlled original length

Maintain independent integer coefficient vectors b_1,...,b_r in Z^t, span H_r over R, r initially0. This is rational because integer spanning vectors. Let π_r be C-orthogonal projection onto H_r^⊥. Then Λ_r=π_r(Z^t) is a FULL-rank DISCRETE Euclidean lattice of dimension s=t−r. Justification: H_r∩Z^t is a primitive subgroup (if nonzero integer multiple of integer v lies in it, v lies in rational/real H_r too); its integer basis extends to a unimodular basis of Z^t by Smith normal form. Project the remaining t−r basis vectors: they're independent modulo H_r, hence real independent in complement, and generate all projected integer points. This proves discreteness even when chosen short b_i are not a primitive basis themselves.

If r=t stop full span. Otherwise if shortest nonzero length of Λ_r is >s/2, STOP with residual complement. If not, choose any nonzero projected vector of length δ_{r+1}≤s/2 and lift to b∈Z^t. This is an existence argument; no claim of efficient arbitrary SVP search. Use the previous actual integer vectors b_1,...,b_r to size-reduce b along their span by elementary nearest-plane subtraction:

Let b_i^* be their C-orthogonal Gram-Schmidt residual vectors (norm δ_i). Express the H-component in this orthogonal basis. In reverse order i=r,...,1, subtract the nearest integer multiple of ORIGINAL integer b_i so that its coefficient on b_i^* is in [−1/2,1/2]. This is exact because b_i=b_i^* plus earlier b_j^* terms, so subtracting b_i does not change any already reduced later coefficients. All subtractions integer, keep same nonzero projection π_r(b); choice of tie arbitrary. Denote resulting integer vector b_{r+1}. It is independent of earlier b_i, its Gram-Schmidt residual norm still δ_{r+1}, and orthogonality gives

    ||b_{r+1}||_C² ≤ δ_{r+1}² + (1/4) Σ_{i≤r} δ_i².

Every δ_i≤(t−i+1)/2≤t/2 by its selection step. Thus for r total selected,

    Σ_{j=1}^r ||b_j||_C²
       ≤ r t²/4 + t² r(r−1)/32
       ≤ t³/4 + t⁴/32.

At most t selections. For each b_j the variance bound from §1 implies number of needed source clauses ≤24||b_j||_C² (active integer split coefficients plus active clause groups outside their gates). Therefore UNION of needed actual source clauses for all chosen readouts has size at most

    24 Σ_j ||b_j||_C² ≤ 6t³ + (3/4)t⁴ < 8t⁴.

If no b chosen union empty. Under g>8t⁴ this is a true source forest. The local law in §1 realizes all first/second moments of the chosen b_j readouts SIMULTANEOUSLY, including arbitrary directly used root/gadget bits and active private pair gates. Because all other clauses' selector params outside this union are not needed, arbitrary outside integer extensions suffice.

If r=t, every affine profile u_j is a real affine combination of these independent readouts, so this actual local law realizes entire profile mean/covariance m,C. Every sample gives a true integer u∈Z^t by actual integer parameter extension; hence nonnegative f has E f≥0. The result also holds if some readout dependencies existed before actual rank normalization in §1.

## 4. Primitive short-span coordinate split and residual dual metric

If r<t at stop, let H=H_r, s=t−r. Choose a true primitive integer basis of H∩Z^t (not necessarily the short b basis), and complete to a unimodular full coefficient basis. The resulting integer-affine coordinate transform replaces u by (v,w)∈Z^r×Z^s, true entire lattice since transform unimodular. Each primitive H readout v_j is a real/rational linear combination of the actual chosen short b_i readouts; thus the preceding single local forest law realizes ALL v means and pairwise moments exactly and gives actual integer v values. No requirement primitive basis itself have small original length: its actual parameter dependence remains in the SAME union of short basis supports by linear span. If r=0 there is no v, constant law.

Let covariance blocks in these coordinates be C_vv,C_vw,C_ww. Define residual covariance

    S = C_ww − C_wv C_vv^-1 C_vw,

or S=C_ww if r=0. This s×s matrix SPD by Schur complement. For any integer coefficient d∈Z^s, its corresponding complement dual vector is the integer combination of the chosen complement basis forms. Squared norm of its C-orthogonal projection to H^⊥ is exactly dᵀ S d: minimize the squared C-norm of this vector minus arbitrary REAL combination of primitive H basis; normal equations yield the displayed Schur form. The entire projected dual lattice Λ_r is exactly this Z^s coefficient lattice with metric S because complement vectors generate Z^t modulo primitive H, as shown earlier. Stop condition therefore is

    min_{nonzero d∈Z^s} sqrt(dᵀ S d) > s/2.

Take the primal integer w-space lattice Z^s with SPD metric S^-1. In Euclidean coordinates it is S^-1/2 Z^s and its ordinary Euclidean dual is S^1/2 Z^s, so its dual shortest is exactly the projected coefficient norm above. Banaszczyk gives primal covering radius ≤1 (strict for positive s under stop). Consequently for EVERY real center h∈R^s there exists true integer w with

    (w−h)ᵀ S^-1 (w−h) ≤1.

For any PSD Q on w-space this implies

    (w−h)ᵀ Q(w−h) ≤ tr(Q S),

by (w−h)(w−h)ᵀ ≼S (Cauchy/direct square). Thus residual integer lattice covering is compared in precisely the covariance metric, not arbitrary original Euclidean labels. No actual conditional profile distribution or nearest-away physical word assumed.

## 5. Nonnegative quadratic completion and moment proof

After the unimodular transform let f(v,w) be any real quadratic nonnegative on Z^r×Z^s. Its leading symmetric quadratic form is PSD: restrict to all integer directions scaled by arbitrarily large integers, then extend to real directions by density. To handle singularities rigorously, for any ε>0 replace by f_ε=f+ε|| (v,w)||². This is still nonnegative on the entire true integer coordinate lattice and has positive definite leading matrix. Prove E f_ε≥0 and let ε→0 (finite E||coordinates||²). Thus it suffices to assume positive definite leading part, avoiding unproved linear-kernel completion.

Block-complete square in w, whose leading block Q_ww is SPD:

    f(v,w) = f_red(v) + (w−h(v))ᵀ Q_ww (w−h(v)),

where h(v) is an affine function of real v, f_red a quadratic in v real values. For EACH true integer v, apply §4 covering to its center h(v), obtaining an integer w with quadratic term≤tr(Q_ww S). As f(v,w)≥0 on entire integer lattice, necessarily

    f_red(v) ≥ −tr(Q_ww S)

for every integer v. (If r=0 just a constant inequality.) The true local law realizing all v means/cov moments yields

    E f_red(v) ≥ −tr(Q_ww S).

No assumption on global conditioning, nearest actual full physical word, or extension of w under local law: only whole normalized profile image Z^r×Z^s and true v marginal matter.

For pseudo moments, for ANY affine h(v)=h0+M v, covariance of w−h(v) is

    C_ww−M C_vw−C_wv Mᵀ+M C_vv Mᵀ
      = S + (M−C_wv C_vv^-1) C_vv (M−C_wv C_vv^-1)ᵀ ≽ S

(and r=0 simply S). Its mean outer product is additional PSD. Therefore

    E[(w−h(v))ᵀ Q_ww(w−h(v))] ≥ tr(Q_ww S).

Combining these two exact comparisons gives E f≥0 for all positive definite leading forms, and by ε limit all nonnegative quadratics on the normalized integer profile lattice. This is a proof in moment expectations and classical lattice covering, not constructing a joint profile distribution with the pseudo covariance. The primitive H coordinate normalization is crucial: nonnegative on actual lattice entails all integer residual w allowed for each integer v, since transformed coordinate lattice is TRUE Z^t.

Thus every direct joint quadratic-affine lower verified on any actual current chart containing L_* is pseudo-valid if its rank≤t0 and 8 t0^4<g (restricted rank t≤t0). This includes true projected-norm affine envelopes at any slopes and actual profile lattice (possibly nonprimitive before normalization). No Erdahl low-dimensional cone assumption here.

## 6. Native growing-rank certificate obstruction, limitations

The high-RAW-girth OR3 fixedgap NO family has source Berge girth g=Ω(log N_raw), verified actual physical gap, and repeated L_* invariant in raw exact integer affine chart. Prior Gram gives PSD and physical binary target radius2N_raw/9 exactly, supported in that real affine subchart. Therefore every direct PSD-frame affine lower using joint profile ranks at most t with 8t^4<g (and true physical projector/slope accounting) is pseudo-valid on raw chart, cannot certify positive excess above binary target. There exists growing t=Ω((log N_raw)^(1/4)) satisfying this. Same holds after any refinements already independently proved to retain L_* (e.g. exact scalar tight hull/PSD-zero equalities or bounded-rank full-Boolean-profile closure with applicable bank). This strengthens earlier rank≤5 one-shot affine lower barrier on same native family, independent of classification of perfect Delaunay dimensions.

No claim that a tight JOINT minimizer integer hull at these growing ranks preserves L_*; the proof establishes affine lower validity only. New virtual bits Boolean merely on parity-even support may not satisfy full satisfying forest menu; do not combine automatically with adaptive full-Boolean dictionary theorem. No efficient algorithm for acquiring these dual quotient shortest vectors required or asserted; this is an existence separation/certificate lower argument. No general SAT solver, arbitrary integer inference lower, NP inclusion or arbitrary high-rank solver obstruction. No new stock computation; primary geometric theorem and actual forest/coefficient lemmas fully stated.
