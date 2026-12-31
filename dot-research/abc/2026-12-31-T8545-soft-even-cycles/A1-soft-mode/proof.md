# A1: exact normalized fan-flex integrability and sharp two-scale soft-mode information law for coordinate boxes

This packet studies decision-preserving and near-degenerate precision modes in actual unit-vector ANN stocks. It is separate from the higher-dimensional multiway-margin atlas conjecture below M_R. The results here are a general local information upper/lower and a matching two-scale law for actual coordinate boxes in d≥3.

## 1. All normalized infinitesimal fan flexes integrate exactly

Let P=(p_1,...,p_n) be distinct real unit vectors, E the actual edge graph of their convex hull (connected, except a singleton trivial stock). Let V=⊕ p_i^⊥ be the original product-sphere tangent space, and define the linear same-fan kernel

    K = { v∈V : v_i−v_j is parallel to p_i−p_j for all ij∈E }.

Use the actual tangent chart P(v)_i=(p_i+v_i)/||p_i+v_i|| for sufficiently small v. The exact labeled nearest-neighbor decision map is assumed on the whole unit sphere with distinct coefficient sites, as in the earlier oriented-edge-equivalence theorem.

Claim: in a sufficiently small chart neighborhood, stocks P(v) having exactly the same decision partition as P are precisely v∈K. In particular all infinitesimal unit tangent flexes integrate, the local same-fan fiber is flat in this chart, and there is no hidden higher-order obstruction to an individual infinitesimal flex.

Proof. On an edge put e=p_i−p_j and m=(p_i+p_j)/2. Unit norms imply m⊥e. Let d=v_i−v_j=αe+l, l⊥e, and s=v_i+v_j. Subtract tangency equalities p_i·v_i=0 and p_j·v_j=0 to obtain

    m·d + (e·s)/2 =0,  hence e·s=−2m·l.

Consequently

    ||v_i||²−||v_j||² = d·s = l·(s−2αm).

In particular if v∈K so l=0 on every edge, connectedness gives equal norm ||v_i|| for every item. All normalized P(v)_i therefore use the same normalization denominator. Along each edge their difference is a positive multiple of e for sufficiently small v (because p_i−p_j+v_i−v_j is parallel e with positive scale near one). By the earlier exact oriented-edge equivalence, their decision maps are identical.

Conversely suppose nearby true normalized Q has the same decision map. That equivalence gives q_i−q_j=λ_e(p_i−p_j) along every original edge with λ_e>0. Unit norms imply the Q midpoint is also perpendicular to e, so expanding the two endpoint dots gives p_i·q_i=p_j·q_j on each edge. Connectedness makes this a common number c>0 (positive in a small neighborhood). The inverse tangent chart is

    v_i = q_i/(p_i·q_i) − p_i = q_i/c − p_i.

It is tangent and has v_i−v_j=(λ_e/c−1)e on every edge, so v∈K. This completes the exact claim. It applies to nonsimplicial stocks too; no generic rigidity assumption was used.

The displayed squared-norm identity also explains why normalization-induced pair tilt corrections vanish exactly on an individual infinitesimally parallel edge.

## 2. General local two-scale upper bound near a fixed normalized stock

For this section assume P full-dimensional and n finite. Let k=dim K, m=n(d−1), r=m−k, and orthogonally decompose tangent v=a+b with a∈K^⊥, b∈K. Let d_dec(v,w) be true uniform full-sphere decision-label disagreement between P(v),P(w). For sufficiently small tangent radius R (depending on this fixed stock), we prove

    d_dec(v,w) ≤ C_P [ ||a_v−a_w|| + R ||b_v−b_w|| ]

for all v,w in the tangent ball of radius R/2 (and the same up to constants for radius R). C_P depends on the fixed actual geometry and dimension; no universal shape-independent value is claimed.

First arbitrary nearby perturbations are locally Lipschitz for decision disagreement with upper constant C_P: if two stock labels differ at a query, the comparison sign between those two actual winning labels differs. Union bound over pair hemispherical sign disagreements, with their measures equal to normalized comparison-direction angular distances divided by π, gives a Lipschitz bound because all pair separations stay bounded below in a fixed small neighborhood. Split the move v→w through the intermediate tangent parameter having a_v and b_w (still within O(R) of base); its transverse-only step is thus bounded by C_P||a_v−a_w||. It suffices to bound a move changing only K by Δb, within O(R) of the base.

**Original edges.** For each ij∈E(P), its normalized comparison direction φ_e(v) is a smooth function of v near zero. Its derivative at zero restricted to K is zero, exactly by the parallel-tangent definition. Bounded second derivatives on the fixed neighborhood imply ||Dφ_e(v)|_K||≤C_P||v||, so integration along the K-only move gives direction change at most C_P R||Δb||. The corresponding pair sign-disagreement probability is bounded by the same order.

**Nonedges.** Suppose actual query winners differ as labels i,j that are not an original hull edge. Both i and j are within O(R) of the highest base score, because actual score displacement is O(R) under normalization. Let F be the minimal actual P face containing both labels. If F=P, no such near-tie query exists for sufficiently small R: the cone of directions where both maximize is {0}, and the fixed polyhedral error bound from the nonsimplicial margin-spectrum packet gives dist(q,{0})≤C_P R, impossible for a unit q.

Otherwise f=dim F≥2 (they are not an original edge). The same polyhedral error bound applies to directions where all the fixed two labels maximize, giving

    ||proj_{V_F} q|| ≤ C_P R,

with V_F the face difference tangent space. Let u=(p_i−p_j)/||p_i−p_j|| in V_F, write z′ in V_F∩u^⊥, y unit in V_F^⊥, and split the sphere point in this tube as

    q = t u + z′ + sqrt(1−t²−||z′||²) y,

with |t|,||z′|| ≤ C_P R. For any perturbed stock Q near P, the pair difference d_Q=Q_i−Q_j gives the scalar comparison

    F_Q(t)=d_Q·u t + d_Q·z′ + sqrt(1−t²−||z′||²) d_Q·y.

On the indicated small transverse tube, its derivative in t is

    d_Q·u − [t / sqrt(1−t²−||z′||²)] d_Q·y.

Here d_Q·u≥||p_i−p_j||/2>0 for R small, and d_Q·y=O(R) because y is orthogonal to the base pair difference. Thus the derivative is bounded below by a positive fixed stock-dependent constant. Between the two K-only perturbed stocks the comparison functions differ by at most C_P||Δb|| uniformly, since the true site normalization chart is locally Lipschitz. If their signs differ, one scalar function lies within C_P||Δb|| of zero; strict monotonicity with derivative lower bound gives a t-set of length at most C_P||Δb|| for every fixed z′,y.

The normalized sphere transverse measure is bounded on this small tube (density (1−t²−||z′||²)^((d−f−2)/2) up to the fixed sphere surface normalization, including a zero-dimensional normal sphere for facets). Integrating over z′ of dimension f−1 and radius O(R), and the fixed normal sphere, gives nonedge mismatch probability ≤C_P R^(f−1)||Δb||≤C_P R||Δb|| since f≥2. This argument includes newly created comparison edges and does not assume perturbed stocks retain the base fan.

Summing over the finitely many possible winner pairs proves the stated bound.

### Information consequence for arbitrary base stocks

Let B_opt(P,R,δ) be the minimum maximum bits of any shared index code to represent every actual normalized stock P(v) with ||v||≤R/2 at uniform-sphere label disagreement at most δ. Decoder computation and common side information are unrestricted, as in preceding information-theoretic packets.

Cover the transverse radius-R ball at Euclidean precision proportional to δ, and the K radius-R ball at precision proportional to δ/R, with stock-dependent constants from the proved metric upper bound. For each occupied product cell choose a true representative in the tangent parameter ball (doubling radii costs constants only). Standard Euclidean packing covers each component at most (1+constant ratio)^dimension. Thus

    B_opt(P,R,δ)
       ≤ r log₂_+(R/δ) + k log₂_+(R²/δ) + O_P(m),

where log_+(x)=max(0,log x), constants absorb fixed numeric scales, and R is sufficiently small depending on P. This is a genuine soft-mode upper bound: exact same-fan tangent directions need only enter the precision budget at a finer quadratic perturbation scale.

The general transverse lower bound is

    B_opt(P,R,δ) ≥ r log₂_+(R/δ) − O_P(m).

Indeed the normalized **original** edge-direction map Φ(v) has derivative with kernel K at zero. On the K^⊥ transverse slice its derivative is injective, so on a sufficiently small local chart ball the map is lower Lipschitz there. True decision disagreement dominates differences of the old edge directions by the strict pair-core gnomonic patch argument in the preceding rigidity packet. Pack the transverse radius-R slice. Any shared decoder assigning the same code to two stocks bounds their actual pair disagreement by 2δ, giving the information lower bound.

This is local to a fixed base stock and uses stock-dependent conditioning; it is not a uniform intrinsic ellipsoid theorem below M_R.

## 3. Actual unit coordinate boxes: all soft modes open at first order

Now take the true unit coordinate box P_s=(s_1 a_1,...,s_d a_d), a_j>0, Σ a_j²=1, s_j∈{−1,+1}; d≥3, n=2^d. The old hull edges join sign vectors differing in one coordinate.

A parallel tangent velocity in K must have its coordinate j depend only on the sign s_j: changing any other sign is an edge whose parallel difference has zero j-coordinate. Hence it is t_j+s_j b_j. Tangency at every signed vertex gives

    Σ_j s_j a_j t_j + Σ_j a_j b_j =0 for every sign vector.

Thus all t_j=0 and writing b_j=a_j c_j gives

    κ_s=(s_j a_j c_j)_j,  Σ a_j² c_j=0.

Consequently k=d−1, and m=n(d−1), r=m−k=(n−1)(d−1). The edge parallel scale of this flex on j-edges is c_j.

Choose a single true unit tangent perturbation h_s at every vertex such that for every coordinate pair j≠k, at least one old square in those two coordinate directions has mixed second vertex difference

    Δ_{jk} h = h_{00}−h_{10}+h_{11}−h_{01}

with a nonzero component outside the coordinate plane span(e_j,e_k). Such h exists generically: for each fixed square and an outside coordinate l (d≥3), a tangent perturbation at only one corner obtained by projecting e_l to that vertex's tangent plane has l-component 1−a_l²>0, so the forbidden vanishing is a proper linear subspace of the full tangent product. Avoid finitely many such subspaces, one square per pair, and normalize h to aggregate norm one.

Let A(t)=DΦ(t h), the derivative in original tangent parameter coords of the normalized old-edge-direction map at stock P(t h). At t=0 its kernel is exactly K.

### First-order opening has no surviving K mode

Suppose some κ∈K and tangent z satisfy

    A(0) z + A′(0) κ=0.

Consider derivative velocity in the actual normalized stock at P(th) corresponding to parameter direction κ+t z. It has expansion κ_s+t y_s+O(t²) for some ambient coefficient vectors y_s, by smooth chart. Meanwhile old actual edge vector has expansion

    e_{ss′}(t)= e_{ss′}(0)+t(h_s−h_s′)+O(t²).

The normalized-edge-direction derivative is O(t²) by the assumed annihilation. Thus on a j-edge, the actual velocity difference is parallel to e_{ss′}(t) up to O(t²). At t=0 its scale is c_j. The smooth projected edge scale has expansion c_j+t λ′_{ss′}+O(t²); comparing first-order coefficients yields

    y_s−y_s′ = c_j(h_s−h_s′) + λ′_{ss′} e_{ss′}(0).

Sum these equations around an old j,k square, with consistent edge orientation. The y differences sum to zero. The λ′ terms lie in the plane spanned by e_j,e_k. The terms from h combine to (c_j−c_k) Δ_{jk}h. Project outside that plane: by our choice of a square with nonzero projected mixed difference we obtain c_j=c_k. This holds for every coordinate pair, so all c_j equal; tangent constraint Σ a_j² c_j=0 forces all zero and κ=0. Therefore no nonzero K direction can be canceled by a first-order transverse variation of the old-edge derivative.

### Quantitative singular-value opening

It follows that the minimum singular value of A(t) is at least c_P t for all sufficiently small t>0. Otherwise take t_l↓0 and unit vectors x_l with ||A(t_l)x_l||=o(t_l). Decompose x_l=κ_l+z_l in K and K^⊥. Since A(0) is bounded below on K^⊥ and A(t)−A(0)=O(t), we have z_l=O(t_l). Pass to a subsequence κ_l→κ unit in K, z_l/t_l→z. Divide by t_l and use smoothness, obtaining A(0)z+A′(0)κ=0, the contradiction just proved.

The r initially nonzero singular values remain bounded above and below away from zero by continuity. The remaining k singular values are Θ_P(t): lower bound just proved, upper bound since A(t)|_K=O(t) by smoothness and min-max characterization. Thus actual old-edge score geometry already exposes every soft box mode at first order in the perturbation amplitude. We do not need to use newly created diagonals or small-area new interfaces for this lower bound.

## 4. Matching two-scale information lower at true nearby box stocks

Take t proportional to R, for example t=R/4 with ||h||=1, and a small tangent ball centered at t h of radius b t (fixed b≤1/2 small depending P). This ball lies in the original tangent radius-R/2 family. On it, smoothness of Φ gives its derivative within O(b t) of A(t). Choose b so this operator error is at most half the lower singular bound c_P t. Then integrating the derivative on line segments yields for any v,w in this local ball

    ||Φ(v)−Φ(w)|| ≥ (1/2)||A(t)(v−w)||.

The old P edge strict exposed interface cores remain present as two-label comparison neighborhoods for every sufficiently nearby table regardless of topology changes elsewhere. The previous local decision-metric lemma thus bounds actual Hamming disagreement below by a positive stock-dependent constant times this old-edge norm. So on the center ball the actual decision metric dominates the ellipsoidal metric ||A(t)(v−w)||.

That ellipsoid has r semiaxes of order t and k of order t² on a parameter ball of radius b t. A δ-packing/covering lower bound (volume projection onto axes larger than a constant δ) forces

    B_opt(P,R,δ)
       ≥ r log₂_+(R/δ)+k log₂_+(R²/δ)−O_P(m).

In detail, any two stocks represented by a common δ-error codeword differ in actual decision maps on probability at most 2δ. Choosing one true representative per occupied code cell therefore covers the lower ball in the dominated ellipsoid norm at radius C_P δ. Projecting its image ellipsoid onto any collection of wide singular axes, the number of such radius balls must be at least their volume ratio, the product of the semiaxis/δ factors. The r singular values bounded below and k of order t give the stated sum after absorbing fixed stock-specific constants and t/R into O_P(m). This is valid whether the scale is above or below the smaller axes; log_+ simply omits unresolvable modes.

Combining with the general upper theorem gives the **sharp two-scale information law for actual true unit coordinate boxes in d≥3**:

    B_opt(P,R,δ)
       = (n−1)(d−1) log₂_+(R/δ)
          + (d−1) log₂_+(R²/δ)
          + O_P(n(d−1))

for sufficiently small R, uniformly in positive δ (a trivial one-code bound covers large δ). The constants depend on the fixed actual box and dimension; the two distinct powers R and R² are exact.

This is a genuine geometric precision phase: the d−1 exact decision-preserving side-length flexes at the original fan carry no shape information when staying exactly in that fiber, and in a whole nearby data-stock family they become resolvable only at a quadratic perturbation scale. Finer bits are needed there because old-edge direction sensitivities open linearly away from the base. It connects exact polytope rigidity to neighborhood index information beyond just a margin cutoff. It is not a claim for every nonsimplicial stock, and d=2 is deliberately excluded from the opening proof (there is no direction outside a square plane; planar even cyclic fan flexes persist in their own setting).

## 5. Independent native exact controls

The verifier builds actual rational normalized positive-side coordinate boxes in d=3,4,5. It computes the exact linear old-edge unit-tangent rigidity kernel dimension d−1. It generates actual tangent perturbation vectors, verifies nonzero outside-plane mixed differences on appropriate old squares, and independently builds the full exact linear first-order opening system in unknown vertex velocities, edge scales and box flex scales. It compares rank with/without flex columns to verify every nonzero flex scale vector is obstructed in the tested systems.

It also retracts the true perturbation vectors along rational sphere curves at small positive rational t (exact preservation of unit norms), and recomputes full unit-tangent parallel ranks using only the original box edges. Finally constructs actual normalized rational same-fan flex deformations and checks common inverse-chart dot products and every oriented parallel edge.

MATCH:
- 12 true normalized unit coordinate boxes, dimensions 3,4,5; initial tangent kernel dimensions exactly 2,3,4.
- 76 exact nonzero outside-square mixed perturbation controls; 12 exact full first-order opening rank checks.
- 24 actual rational nearby unit tables with fully rigid old-edge unit-tangent constraint ranks.
- 12 real exact same-fan rational flex tables; 496 oriented parallel old edges, 12 common inverse-chart dot identities.
- 704 top-level assertions, with exact integer rank elimination throughout. The singular-value order, uniform metric upper and sharp entropy lower/upper are proved analytically; the controls do not infer an information scaling exponent from sample sizes.

No production ANN measurement is claimed. The earlier all-scale atlas conjecture is still broader; the sharp soft-mode law here is proved for actual coordinate boxes, and the general upper/lower statement is scoped as above.
