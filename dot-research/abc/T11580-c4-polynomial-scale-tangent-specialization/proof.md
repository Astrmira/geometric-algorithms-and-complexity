# Polynomial-scale simultaneous tangent specialization for generic finite trace repertoires

## Theorem

Let x_e(θ) be a jointly real-analytic family of strictly positively curved regular embedded ovals for e near zero, with x_0(θ)=u(θ)=(cosθ,sinθ), not identically ellipses on any neighborhood of zero. The affine-equivalent case of a fixed nondegenerate ellipse base is included by fixed invertible affine map. Sample n iid angles θ_i from a fixed law with density bounded above relative to angular Lebesgue measure (lower density bound not needed for this theorem).

Use the analytic five-anchor trace-2 conic normalization and first nonconic jet order k≥1 of c4_analytic_germ_fixed_stock_tangent_final. The effective limiting tangent model is

    h(θ)+B1 cos2θ+B2 sin2θ+a·u(θ)+d,

where h analytic not in L_2=span_R{1,cosθ,sinθ,cos2θ,sin2θ}, B ∈R² is the shared shape coordinate, affine terms a,d may vary for each trace request. At e>0 the physical model is actual common SPD ellipse shapes, trace-normalized and testing all strict labels of entire stock (not just pairs).

For EVERY fixed J>0 there exists finite D=D_J (depending on the fixed analytic germ, angular law density upper bound, J) such that with probability at least 1-O(n^-J), for ALL real e in (0,n^-D] simultaneously, the family of all groups of strict trace requests feasible by a single common actual SPD shape in x_e(θ_i) is EXACTLY the tangent family's corresponding common-B feasibility family on θ_i.

Here a trace request is any subset S⊂[n] to select strictly inside, every remaining actual point strictly outside; groups arbitrary finite collections of such subsets, not limited to pair requests. The equality of families therefore gives exact equality of ALL finite set-cover costs for any chosen target trace collection on this same stock. We claim no n-independent D uniform over unrelated analytic germs, no uniform assertion for all nonanalytic perturbations, and no conclusion for perturbation e_n larger than the polynomial threshold established for desired J. No asserted efficient way to compute D. All positive e scales inside interval exact on one common high-probability event; not a union over discrete e-values.

This strengthens the earlier generic fixed-n almost-sure eventual specialization, which left e_*(stock) entirely uncontrolled. The new threshold is obtained by analytic smallball over all nonstructural determinant patterns plus bounded witnesses for every feasible strict sign cell. Crucially, structural determinant zeros persist exactly, and nonstructural occasional equalities or accidental near-zero determinants are excluded by the same polynomial-probability event; we do NOT assume deterministic genericity for every random stock or merely track a finite choice of actual shapes.

## 1. Effective analytic common-shape line arrangement (full strict traces)

Recall the five fixed anchor angles conic normalization: fit unique analytic trace2 Q_e,b_e,c_e vanishing at their five curve points. Q_e→I, SPD for small e. The residual divided by e^k extends jointly real analytically as h_e→h, with h not low Fourier; see cited original theorem (finite order exists because not identically ellipses). Use full physical trace2 SPD domain

    Q = Q_e+e^k Bhat,  Bhat=[[B1,B2],[B2,-B1]],   Q SPD.

Every trace2 SPD Q represented at each positive e, no artificial bounded B assumption. Corresponding affine terms b=b_e+e^k a,c=c_e+e^k d. Positive rescaling e^k gives exact restriction

    W_e(B;θ)+a·x_e(θ)+d,
    W_e(B;θ)=h_e(θ)+x_e(θ)^T Bhat x_e(θ).                     (1)

At zero x_0=u, W_0=h+B1cos2+B2sin2. The effective vectors V_e(θ)=(x1²−x2²,2x1x2,h_e) jointly analytic through zero. For each unordered four-index set A, take one canonical order (increasing original sample label, no angular resort needed). Let X_e,A be rows (1,x_e1,x_e2) at its four angles. Its canonical affine-null row w_e,A,i is (-1)^i times 3×3 determinant omitting row i (index i starting zero). Set

    L_e,A = Σ_(i∈A) w_e,A,i V_e(θ_i) ∈R³,
    ℓ_e,A(B)=L_e,A·(B1,B2,1).                              (2)

These expressions analytic jointly e and all four angular variables on full compact torus, including repeated-angle configurations. They involve NO divided denominators or normalizing a possibly tiny row. With distinct points on strictly convex oval every three affine rows independent, all w_i nonzero, their signs remain fixed as e varies continuously on a small interval (same angular stock; no collinearities). These signs, not their magnitude, specify signed halfplane lists for actual traces.

Recall from c4_analytic_germ_all_trace_specialization_addendum proof that each strict trace request S imposes EXACTLY a finite conjunction of signed halfplanes σ_A ℓ_e,A(B)>0, one for every four-node positive dependence consistent with its inside/outside labels. A brief restatement: write σ_i=−1 for inside,+1 for outside; desired inequalities σ_i(W_e+a·x_e+d)>0 mean affine image in R^n intersects open positive orthant. By separating affine subspace from that orthant, feasible iff for every nonzero λ≥0 with Σ λ_iσ_i(1,x_e(θ_i))=0, we have Σ λ_iσ_iW_e>0. Normalize Σλ=1; feasible dependency polytope compact (or empty), minimum linear expression attained at extreme point with support≤4 by its four linear equalities. Any three affine rows independent, so extreme support exactly4. The signed affine row λ_iσ_i on that support is positive or negative scalar multiple of w_e,A. Thus each valid dependency gives precisely required sign of (2), with orientation sign fixed from label agreement with w. Conversely all such signed four-node inequalities imply positivity for every extreme dependency and hence all. Empty/full requests trivially realizable by any SPD shape (a small genuine ellipse excluding all or sufficiently large ellipse); they also satisfy signed affine criterion. Every nonempty inside selection yields genuine nondegenerate ellipse since SPD quadratic has negative value at an inside point. A group of requests with independent affine terms has conjunction of their finite signed halfplane lists for common B. Nothing else enters effective shape-feasibility except the actual SPD domain. Duplicate same-line constraints with opposite signs impossible in all models; same signs merge.

Thus it suffices to stabilize all strict sign lists of the canonical finite arrangement (2), and show that the physical shrinking parameter does not remove any feasible sign list by bounding required witnesses.

## 2. Finitely many nontrivial analytic determinant PATTERNS, not deterministic pointwise genericity

Define for distinct four-sets A,A' the B-normal plane determinant

    P_(e,A,A') = det( (L_e,A)_1,2, (L_e,A')_1,2 ),

using 2D components. For three distinct four-sets A,B,C define homogeneous determinant

    T_(e,A,B,C)=det(L_e,A,L_e,B,L_e,C).

Each depends jointly analytically on e and their union of at most 8 or 12 angular variables via raw minors (2). At e=0 the earlier structural classification states:
* Every distinct quadruple pair P_(0,A,A') is a NONIDENTICALLY-zero analytic function of union variables. Indeed limiting B-normal direction proportional (sin(S_A/2),−cos(S_A/2)), S_A=sum of four angles, and equality modulo phase difference occurs only when S_A−S_A'∈2πZ, an a.s.-null condition on distinct labels. Raw canonical row B normal nonzero for distinct angular points by four-node degree2 interpolation formula. Thus existing genericity implies nonidentity on full angle torus; coincidences may give additional zeros, but function analytic there.
* If three distinct quadruples' union has size5, T is STRUCTURALLY zero for every e at distinct stock: their affine-null rows embedded on five common indices lie in nullspace of 5×3 rank3 affine evaluation, dimension2, so their projections to L line rows are dependent. This includes all small e and any angular realization with distinct stock (no need smallball).
* If three distinct quadruples have union size≥6, T_0 is a NONIDENTICALLY-zero analytic function of union variables. Recall proof to rule out hidden analytic-h exceptions: if a private index occurs in only one quadruple, condition all others with other two rows independent (generic pair-normal result); varying private angle through circle, its canonical projected row spans R³ because if one fixed nonzero effective combination were annihilated for all fourth angles, its restriction would coincide with a unique affine interpolant through the other three, hence h+degree2 would give an impossible linear relation in independent analytic functions 1,cos,sin,cos2,sin2,h. Thus determinant analytic not identically zero along that private variation for generic others. If no private index, twelve memberships and union≥6 force union=6, each occurs twice, quadruples A={a,b,c,d}, B={a,b,e,f}, C={c,d,e,f}. Circle affine-null kernel in real half-angle coordinate t=tan(θ/2) has weights proportional (1+t_i²)/∏_(j≠i)(t_i−t_j); independence of three embedded rows follows generically from unequal weight ratios on shared a,b (ratio condition nontrivial polynomial), and six analytic functions' generic six-point evaluation matrix invertible by independence. Projection into effective coefficient row space therefore independent. All this is the earlier proof and applies arbitrary analytic h∉L_2; it proves nonidentity, not uniform lower for particular random realizations.

There are only finitely many overlap PATTERNS of ordered distinct two or three four-sets up to relabeling their union of ≤12 variables (include canonical order of each four-set, which can at most introduce sign changes). For any n every determinant above corresponds to one member of this FIXED finite family of analytic functions f on a product torus dimension≤12 at e=0. The nonstructural functions are nonzero analytic functions on the entire connected torus, even if some special angle configurations make them vanish. We need quantitative smallball for ALL those patterns, including nonstructural near-collisions.

## 3. Uniform analytic smallball on compact angle-product torus and n-dependent union

Elementary fact: for any fixed nonzero real analytic f on connected compact torus T^d, there exist c,C>0 such that

    Leb{ x : |f(x)|≤t } ≤ C t^c,     0<t≤1.                 (3)

Use finite-type argument from uniform analytic-germ sharp theorem (§3), here in dimension≤12 rather than pair domain. At every point some derivative of finite order is nonzero by analyticity/identity theorem, otherwise full Taylor series zero gives local identity and then global by connectedness. For a nonzero mixed derivative of order j, directional derivative of same order nonzero for some real direction v (homogeneous polynomial in v not identically zero). Choose small coordinate box oriented along v where |∂_v^j f|≥c0>0, fixed sign. For j=0 value nonzero gives empty small sublevel. For j≥1, fix other coordinates and use elementary one-dimensional derivative sublevel bound: if |f^(j)|≥c0 on interval and its |f|≤t set has measure m, choose j+1 such points separated by at least m/[2(j+1)] (greedy measure deletion), j-th divided difference ≤C_j t/m^j while generalized mean value via Rolle equals f^(j)(ξ)/j! of magnitude≥c0/j!; hence m≤C'_j(t/c0)^(1/j). Fubini over transverse coords gives box sublevel measure O(t^(1/j)). Finite cover compact torus, choose minimum positive exponent and adjust constants for t not tiny. This proves (3), including neighborhoods of high-multiplicity accidental equalities, without claiming all zeros regular or using algebraicity. Since angular law density bounded above, independent union angles in each pattern have product density bounded by fixed constant depending at most dimension12; hence same probability upper C t^c for all patterns after taking min exponent and max constant.

For n distinct sample identities (points distinct a.s. by absolute continuity), there are O(n^8) distinct quadruple pairs and O(n^12) distinct quadruple triples. For arbitrary target J>0, choose K large finite so c K>12+J (strict, e.g. cK≥13+J), and t_n=n^-K. Union bound all NONSTRUCTURAL determinants (including pair normals) yields high-probability event G_n:

    |P_(0,A,A')|≥t_n for every pair A≠A',
    |T_(0,A,B,C)|≥t_n for every distinct triple with union≥6,

    Pr(G_n^c) ≤ C n^12 t_n^c = O(n^-J).

Structural union5 exactly zero not subjected to threshold. Event also require distinct stock, probability one. No assumption of independence across determinants; union simply over fixed possible labels. No simultaneous uncountable parameter issue yet; this event depends ONLY on original angle stock evaluated at e=0.

## 4. Sign stability simultaneously through polynomial e interval

Because raw rows (2) and their pair/triple determinant functions are jointly analytic in e and all angle variables for each of finitely many patterns, their e derivatives uniformly bounded over fixed compact parameter-box [-e0,e0] × full angle product tori. Likewise all row coefficients uniformly bounded by some constant R independent of n,stock,e. This holds even arbitrarily coalescent sample angles because no divisions. Let C_e be common bound for changes of determinant per |e|. On G_n, nonstructural pair/triple signs fixed and magnitudes≥t_n/2 for every 0≤e≤t_n/[2(1+C_e)]. Structural triple zeros exactly persist for actual distinct convex stock throughout fixed e0. Every distinct pair of B normals therefore remains independent and nonzero (n≥5 gives at least two distinct quadruples; asymptotic theorem only needs sufficiently large n). Actual circuit orientation signs w_i remain fixed by strict convexity as already noted; no quantitative lower on their magnitudes necessary for list orientation, because deterministic actual geometry guarantees sign cannot cross zero. This handles accidental equalities: at zero event excludes any extra nonstructural exact zero or margin<t_n; if such zeros occur outside event no claimed stability, while structural zeros tracked exactly.

We explain why these determinant signs suffice for ALL signed halfplane lists over full unconstrained B plane (old theorem's proof). Different quadruple lines have nonparallel normals. Sign each required line row by ±; same-line opposite requirements impossible identically. Single or pair constraints always feasible for nonparallel normals. For triple signed rows (a_i,c_i), a_i∈R², define w=(det(a_2,a_3),det(a_3,a_1),det(a_1,a_2)), all entries nonzero, unique relation w^T A=0 (A normals matrix rank2). Image of affine map B↦(a_i·B+c_i)_{i=1}^3 is {y∈R³:w·y=w·c}. If w has both signs, {w·y:y_i>0}=R, feasible. If all one sign orient w positive, then image is (0,∞), feasible exactly w·c>0. w·c is signed homogeneous triple determinant (with chosen orientation), so feasibility determined by pair-normal and triple signs, exact zero correctly infeasible in same-sign case. These signs stable on polynomial e interval. Finite planar Helly theorem (valid for open convex sets too) implies arbitrary finite signed list feasible iff each subset of ≤3 feasible. Therefore entire all-plane sign-list feasibility family exactly equal for all e in interval and e=0. This includes list of every trace group by §1, not merely fixed sign pattern under a fixed B.

Still must show real SPD domain doesn't delete any feasible list. We now do so with uniform witness bound, avoiding a union over exponentially many lists.

## 5. Every feasible sign cell has a polynomially bounded shape witness

Fix stock in G_n and e in sign-stable interval. Arrangement consists of finite real affine lines ℓ_A(B)=0, with pair-normal determinants magnitude≥t_n/2, all row coefficients ≤R. For ANY feasible strict partial sign list, perturb its existing B witness within open intersection to avoid all remaining finitely many lines (empty list choose generic point). This extends to a full feasible sign vector (tope). It suffices to find a small-norm interior point of that full-dimensional cell; no need preserve other original witness coordinates.

Lemma: a nonempty strict sign cell C of a finite planar line arrangement with at least two nonparallel lines and every pair nonparallel has a vertex in its closure. To prove directly, write closure as weak sign intersection P (true equality since for any weak point, interpolate toward a fixed strict point, making every sign strict for any positive fraction). Start at interior point z. Move along a direction decreasing one signed line value, so first boundary hit occurs in finite time (that line's zero is finite distance or another earlier). Along path until hit all weak signs hold. If hit lies on two lines already, vertex (normals independent). Otherwise exactly one equality line l; from hit point move along l choosing tangent direction that decreases some OTHER signed line value (exists because any other line nonparallel to l). All remaining signed values initially strictly positive; move along l until first other line hit, at finite time because selected decreasing one must cross. This gives a point in P, intersection of two nonparallel lines. Multiple simultaneous hits harmless. Both constructions use finitely many inequalities, so first hits exist, and no unbounded-cell exception. Thus every tope closure contains at least one actual line intersection.

At any vertex v of two affine lines (a_i,c_i),(a_j,c_j), Cramer's rule gives coordinates with numerators sums of two coefficient products, bounded by 2R² each, denominator |det(a_i,a_j)|≥t_n/2. Consequently

    ||v||_2 ≤ ||v||_1 ≤ 8 R²/t_n.

Take any interior z of that tope; choose positive sufficiently small η so z_η=(1−η)v+η z satisfies ||z_η−v||≤1. All signs strict by convex interpolation weak vertex with strict z. Thus EVERY feasible full or partial list has witness B of norm≤8R²/t_n+1, simultaneously, solely from pair-determinant bounds. No enumeration or choice continuity in e needed. This also covers unbounded chambers and many structural concurrences. Our proof does not presume a fixed universal witness can realize many DIFFERENT request groups, only one for each group, as required.

Actual shape Q_e+e^k Bhat is SPD whenever e^k||Bhat||op=e^k||B||_2<λ_min(Q_e), which is ≥1/2 throughout sufficiently small fixed e0. Since witness bound O(n^K), choose D≥K+2 (increase fixed D if desired) so for sufficiently large n and all 0<e≤n^-D, both e in sign-stable interval and e^k(8R² n^K+1)≤e(8R² n^K+1)<1/4 (e<1,k≥1). Then every feasible all-plane list has actual SPD witness, all actual infeasible lists remain impossible by all-plane equivalence. This holds for every e in interval on same G_n; no need union over e or trace groups. Combined §§1–4 proves theorem.

## 6. Stochastic corollaries toward first-jet pressure conjecture (not leading constant)

Let M_n=n^6/5/(log n)^1/5. For pair palette T_h(P_n) of tangent model and actual E_e(P_n), both finite and ≤binom(n,2) (tangent bound from earlier fixed-stock specialization or direct individual pair feasibility using strong contact construction plus constant shift). On G_n they are EXACT equal simultaneously 0<e≤n^-D_J. Thus for any fixed u>0,

    sup_(0<e≤n^-D_J) E[ |E_e(P_n)/M_n−T_h(P_n)/M_n|^u ]
       ≤ C n^(4u/5) (log n)^(u/5) n^-J →0    if J>4u/5.

Moreover the POINTWISE supremum of the difference over this whole interval is dominated by the measurable indicator of G_n^c times the same deterministic power; hence its outer expectation has the same bound, without requiring any further measurability theorem for uncountable suprema. In particular for any prescribed u choose D large enough; for any deterministic e_n→0 faster than every power of n, all fixed positive u enjoy normalized L^u difference→0. This holds independent of whether T_h(P_n)/M_n converges to a coefficient. It is a quantitative same-leading-statistic comparison for genuinely polynomial-small perturbation range, stronger than mere uniform order.

For two analytic germs whose first nonconic jet classes agree up to adding low Fourier L_2 and multiplying by positive scalar, their tangent full-trace families are EXACT same for each stock (translate B by fixed degree2 low coefficient, absorb ≤1 affine parts, positively rescale entire functions). Apply theorem to both with common angle stock and desired J, take max D and union event. Then actual common-shape trace-group families for both germs agree exactly simultaneously on respective ranges 0<e,e'≤n^-D with probability 1-O(n^-J), irrespective different analytic higher-order residual terms/order k. In particular all pair palette costs equal jointly there and normalized L^u difference small. This is a genuine partial first-jet pressure universality statement even when higher-order perturbations differ, rather than extrapolating equality of leading constants from Θ bounds.

The full sharp uniform global all-moment order and tangent-model order are already proven in other packets. The stronger conjecture of deterministic leading pressure coefficient and arbitrary ε_n→0 same-jet equality remains open, especially e_n decaying more slowly than every power or with small polynomial exponent: our determinant stability event may not apply in that regime. We explicitly do not guarantee e_*(n) uniform across arbitrary unrelated analytic h, nor try to estimate optimal D. Quantitative polynomial degree/discriminant bounds for special algebraic profiles could refine exponent, distinct problem.

## Dependencies and control

Original structural line classification c4_analytic_germ_fixed_stock_tangent_final; all-subset signed affine criterion c4_analytic_germ_all_trace_specialization_addendum; finite-type analytic smallball used in c4_uniform_global_analytic_germ_sharp_final (reproved above for arbitrary ≤12 angle dimensions); elementary planar Helly and Cramer's rule. No new analytic Noetherian result needed here.

Independent exact arithmetic control uses actual radial third-harmonic family x_e=(1+e cos3θ)u and rational half-angle stocks: raw quadruple L_e rows are polynomials in e degree≤4, pair/triple determinants degree≤8/12. It verifies all structural triple polynomials identically zero and nonstructural constants nonzero for generic finite stock; obtains rigorous rational interval threshold from coefficient-sum derivative bounds, not isolated evaluated e points. It compares all full line arrangement sign cells, and checks every line intersection has bounded physical B inside SPD disk at the certified interval endpoints, with uniform analytic polynomial bounds also covering interior e. This is finite replay of deterministic geometric mechanism; theorem's probability derives from proved analytic smallball union, not empirical sample threshold.
