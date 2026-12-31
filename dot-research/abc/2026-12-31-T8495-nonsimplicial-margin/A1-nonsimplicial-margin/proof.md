# A1: rank-condensed near-tie margin spectrum on nonsimplicial stocks and a Gaussian law for high-order box ambiguity

This generalizes the earlier simplex normal-face margin spectrum to actual nonsimplicial normalized stocks. The small-margin exponent is determined by the dimension of the smallest proper face carrying enough labels, not their number. An actual unit box exhibits sharp logarithmic-in-label-count rank condensation; its high-order transverse coefficient has an exact Gaussian-quantile asymptotic via weighted subset sums.

These are geometric/statistical theorems, not measured ANN recall or engine performance. In high dimensions we explicitly take the fixed-stock small-margin limit first before any separately stated dimension/count limit.

## 1. General near-tie exponent and coefficient

Let P be a finite full-dimensional convex hull of distinct actual unit vectors in R^d (no simplicial assumption). Each vector is an extreme vertex. Queries are uniform on the full unit sphere; scores are dot products. For r≥2, define M_r(t)=Pr[top score minus rth score ≤t] as before.

Let

    α_r = min{ dim F : F is a proper actual face of P with at least r vertices },

with α_r=∞ if no proper face contains that many. For a proper face F of dimension α_r, at least r vertices, let V_F=span(F−F) and Γ_F its relative-open spherical exposing normal cell in S(V_F^⊥); ν_F = H^{d−α_r−1}(Γ_F)/H^{d−1}(S^{d−1}).

For z∈V_F use the true linear scores z·p_i for labels i∈F and define

    g_{F,r}(z)= maximum F score − rth highest F score,
    H_{F,r}={ z∈V_F : g_{F,r}(z)≤1 }.

Then H_{F,r} is bounded, with positive finite α_r-dimensional volume, and

    M_r(t) = t^{α_r} Σ_{F: dim F=α_r, |F|≥r} ν_F · vol(H_{F,r})
                + o(t^{α_r})     as t↓0.

If α_r=∞, M_r(t)=0 for all sufficiently small t. As before a continuous query density merely weights the normal-cell measure. For a simplicial F with exactly r vertices, α_r=r−1 and H_{F,r} is the range polytope transformed by actual face Gram, recovering the earlier r/J_F formula.

### Bounded transverse near-tie region

The gap function g_{F,r} is continuous and positively homogeneous. For any unit z∈V_F its linear scores are nonconstant on F, since differences span V_F. If g_{F,r}(z)=0, a proper exposed subface of F contains at least r vertices, contradicting the minimal dimension α_r. Thus g_{F,r} is strictly positive on the unit sphere of V_F and has a positive minimum there by compactness. This proves H_{F,r} bounded. It contains a neighborhood of zero by the upper Lipschitz bound on score range, hence has positive volume. It can be a nonconvex piecewise-polyhedral star-shaped body; convexity is not asserted.

### Polyhedral error bound for near maximizers

Partition actual top-r queries by their r-label set I (unique almost everywhere). Let F_I be the minimal actual face containing its vertices (possibly P itself). The cone of all directions where every label of I is a maximizer is

    K_I = {q : (p_j−p_i)·q ≤0 for all i∈I, j∈P}.

Indeed a maximizing face containing I contains the minimal face F_I, so K_I is the closed normal cone of F_I (or {0} if F_I=P, since P full-dimensional).

If a query has actual top-r set I and gap≤t, every inequality defining K_I is violated by at most t, because every i∈I is within t of the global maximum.

Here is a direct finite-polyhedral error bound suited to this situation. For any fixed finite homogeneous inequality cone K={q:a_l·q≤0}, project q orthogonally onto y∈K and let e=q−y. If e≠0, it lies in the finite conic hull of normals a_l active at y. Otherwise separate e from this closed cone to obtain a direction h with a_l·h≤0 for all active rows and e·h>0; for small positive step from y along h all inactive strict inequalities remain satisfied, contradicting the projection variational inequality e·h≤0. For any nonzero e in that active-generated cone, max over its active rows of a_l·e is strictly positive: writing e=Σ λ_l a_l with λ_l≥0, if all such dots were nonpositive, ||e||²=Σλ_l(a_l·e)≤0, contradiction. By compactness on the unit sphere of each such finitely generated cone and finitely many possible active sets, there is a positive constant c depending only on the fixed rows such that this maximum is ≥c||e||. For active rows a_l·y=0, so the violation at q is a_l·e. Therefore if all violations ≤t, dist(q,K)≤t/c.

Apply this with K_I. If F_I=P then dist(q,{0})=1 for unit queries, so its near-tie event is impossible at small t. Otherwise K_I⊂V_{F_I}^⊥, and the tangent projection of q onto V_{F_I} is O(t). A uniform sphere's tube of tangent radius Ct around that perpendicular subspace has probability O(t^{dim F_I}) by the same transverse spherical density formula used previously. Thus every I whose minimal face dimension exceeds α_r contributes o(t^{α_r}), and only I in minimum-dimensional feasible faces can affect the leading term. This bound is for each fixed stock; constants may degenerate as the stock changes, and no dimension-uniform remainder is claimed.

### Leading term on every minimum-dimensional carrying face

If F has dimension α_r and at least r vertices, any r-subset of its vertices has minimal containing face exactly F (by minimality). Distinct such faces therefore represent disjoint actual top-r label set classes.

Use actual orthogonal coordinates q=z+sqrt(1−||z||²)y with z∈V_F and y the unit normal-space point. If the actual top-r set is contained in F, its within-F gap equals global gap, which is g_{F,r}(z) exactly because y annihilates F differences. Thus after z=t ξ its event requires ξ∈H_{F,r}, a fixed bounded region. The full normalized sphere density is

    (1−||z||²)^((d−α_r−2)/2) dz dH^{d−α_r−1}(y)
        / H^{d−1}(S^{d−1}).

As t→0, this factor tends to one uniformly on the bounded rescaled ξ domain. For any y strictly exposing F, all F labels stay above outsiders for sufficiently small t and fixed ξ, so the global top-r set is contained in F. For y outside the closed normal cone, an outsider is strictly above the F ties at y, so the event is eventually false. Relative boundary directions are measure-zero proper tie hyperplanes (an outside vertex cannot lie in the affine span of a proper face, since its strict exposing normal would then tie it identically). The zero-dimensional normal sphere of a facet is the usual unique outward direction case.

Dominated convergence therefore gives leading contribution ν_F vol(H_{F,r}) t^{α_r}. Add the finite number of minimum-dimensional faces and negligible higher-order terms. This proves the nonsimplicial theorem.

## 2. Actual axis-aligned unit boxes: logarithmic tie rank

Let

    P = { (s_1 a_1,...,s_d a_d) : s_i∈{−1,+1} },
    a_i>0, Σ_i a_i²=1.

All 2^d labels are true unit vectors; this is precisely the nonsimplicial decision-rigidity exception from the preceding packet. Every f-face has 2^f vertices, so for 2≤r≤2^{d−1},

    α_r = ceil(log₂ r).

For r>2^{d−1} the event is eventually zero. Thus large r-way near ties can condense into logarithmic-dimensional actual faces, unlike the generic simplicial exponent r−1. This is a geometric phenomenon of the exact real score domain, not an abstract combinatorial family of desired label ties.

For a face F with free coordinate set I of size f=α_r, its differences lie in the coordinate subspace I. A corner's deficit from the maximum tangent score is a subset sum of the nonnegative numbers x_i=2a_i |z_i| for i∈I (one sign flip contributes one x_i). Hence the rth score deficit≤1 iff at least r of its 2^f subset sums are ≤1 (including the empty sum). Define the positive-orthant volume

    V_f(r)=vol {x∈R_+^f : at least r subset sums of x are ≤1}.

Since r>2^(f−1), every x_i≤1 is necessary, so this is bounded. Including all 2^f sign orthants of z and the diagonal scaling gives

    vol(H_{F,r}) = V_f(r) / ∏_{i∈I} a_i.

Normal cells for all faces with fixed free-coordinate set I partition the unit sphere of its complementary coordinate subspace by all sign assignments (null boundaries), so their total ν_F is the full H^{d−f−1}(S^{d−f−1})/H^{d−1}(S^{d−1}). Therefore the leading actual box margin coefficient is explicitly

    M_r(t) ∼ t^f · [H^{d−f−1}(S^{d−f−1})/H^{d−1}(S^{d−1})]
                  · V_f(r) · Σ_{|I|=f} ∏_{i∈I} a_i^{-1}.

Thus its geometric factor is an elementary symmetric polynomial of inverse side half-lengths times a universal subset-sum range volume. A different nonsimplicial physical example is the unit cuboctahedron (permutations of (±1,±1,0) normalized by sqrt 2), with six square and eight triangular facets. Its fourth-label near-tie exponent is two due to actual square faces (rather than generic cubic exponent), and fifth-label near ties are impossible sufficiently close to zero.

Small transverse volumes are exact:
- f=1,r=2: V_1(2)=1.
- f=2: V_2(3)=1 (each x_i≤1), V_2(4)=1/2 (simplex sum≤1). In any such box M_4/M_3→1/2 when d≥3.
- f=3: order coordinates 0≤x≤y≤z. The fifth, sixth, seventh and eighth smallest subset sums are respectively max(z,x+y), x+z, y+z, x+y+z. Integrating these constraints over the ordered unit cube and multiplying by six gives V_3(5)=3/4, V_3(6)=1/2, V_3(7)=1/4, V_3(8)=1/6.
- For general f,r=2^f, the last sum constraint is Σ x_i≤1, and V_f(2^f)=1/f!.

## 3. Universal Gaussian exponent for high-order subset-sum margin volume

Fix any θ∈(1/2,1) and r_f=ceil(θ 2^f). Let Φ be standard normal CDF, z_θ=Φ^{-1}(θ)>0. Then

    lim_{f→∞} (1/sqrt(f)) log[ (f! / 2^f) V_f(r_f) ]
          = −sqrt(2) z_θ.

Equivalently

    V_f(r_f) = (2^f/f!) · exp[ −sqrt(2f) Φ^{-1}(θ) + o(sqrt(f)) ].

The logarithm here is natural. This is a universal high-order coefficient law for the actual unit-box margin spectrum: factorial leading rarity, with a sharp Gaussian quantile correction at √f scale. Take ambient d≥f+1 if realizing the corresponding box face. The fixed-stock margin asymptotic t↓0 is taken before this separate f→∞ coefficient asymptotic; no interchange of limits or uniform small-margin remainder is claimed. It does not cover θ→1 or θ→1/2 depending on f.

### Dirichlet radial identity

Write any positive x as x=sW with s=sum_i x_i and W in the unit probability simplex. For fixed W let Q_f(W) be the r_fth smallest among the 2^f subset sums of W. Then the desired property is exactly s Q_f(W)≤1. Uniform Lebesgue direction in the positive simplex is uniform Dirichlet(1,...,1), and the positive simplex ball of sum≤s has volume s^f/f!. Integrating radially gives the exact identity

    V_f(r_f)= (1/f!) E[Q_f(W)^(−f)].

Subset sums pair with their complements (scores add to one). Since r_f>2^(f−1), Q_f(W)≥1/2 always, even at ties. Thus the normalized expectation (f!/2^f)V_f = E[(2Q_f)^(-f)] lies in [0,1].

Represent uniform Dirichlet W_i=E_i/S_f with independent standard rate-one exponential E_i, S_f=Σ E_i. Conditional on the weights, a uniformly chosen subset has sum Σ W_i ξ_i, where ξ_i independent Bernoulli(1/2). The centered scaled subset-sum variable is

    X_f = sqrt(f) Σ W_i (ξ_i−1/2)
        = Σ a_i R_i,   a_i=sqrt(f) W_i/2,  R_i independent signs.

Its conditional variance is σ²=(f/4) Σ W_i², and the r_fth sorted quantile of X_f is exactly sqrt(f)(Q_f−1/2) at probability r_f/2^f.

We use the classical independent-summand Berry–Esseen inequality and Hoeffding bounded-sum concentration as prior results: Berry, The accuracy of the Gaussian approximation to the sum of independent variates, 1941 (https://doi.org/10.1090/S0002-9947-1941-0003498-3), Esseen 1942, and Hoeffding, Probability inequalities for sums of bounded random variables, 1963 (https://doi.org/10.1080/01621459.1963.10500830). Their use below is explicit; no novel CLT is claimed.

### Lower asymptotic bound from typical Dirichlet weights

LLN gives S_f/f→1 and Σ E_i²/f→2 in probability, so σ²→1/2. Also max E_i /sqrt(f)→0 in probability by the exponential tail union bound, hence max |a_i|→0. The conditional Berry–Esseen error for independent signs is at most C Σ |a_i|³/σ³≤C max |a_i|/σ, tending to zero in probability. Therefore the conditional standardized subset distribution approaches N(0,1/2) uniformly in probability, and since the limiting CDF is continuous strictly increasing and r_f/2^f→θ,

    sqrt(f)(Q_f−1/2) → z_θ/sqrt(2)   in probability.

For any ε>0, with probability tending to one,

    Q_f ≤ 1/2 + (z_θ/sqrt(2)+ε)/sqrt(f).

Restricting the expectation to this event gives

    liminf (1/sqrt(f)) log E[(2Q_f)^(-f)]
        ≥ −2(z_θ/sqrt(2)+ε).

Let ε↓0. A law-in-probability calculation alone is not sufficient for the upper asymptotic bound on this exponentially tilted expectation; rare Dirichlet weights could conceivably dominate. The next argument excludes that explicitly.

### Upper asymptotic bound: heavy coordinates cannot improve Gaussian central mass

Fix any z with 0<z<z_θ/sqrt(2). Choose a fixed truncation M large enough and a small tolerance h>0 so that

    σ_*² = [ E(E_1² 1_{E_1≤M}) − h ] / [4(1+h)²] >0,
    Φ(z/σ_*) < θ.

This is possible because the truncated second moment tends to 2. By the exponential moment bound for S_f and Hoeffding for bounded E_i² 1_{E_i≤M}, with probability ≥1−exp(−c f) (absorbing constant factors) we have

    1/2 ≤ S_f/f ≤1+h,
    Σ E_i² 1_{E_i≤M}/f ≥ E(E_1² 1_{E_1≤M})−h.

Here c>0 depends on the fixed choices of θ,z,M,h, not f. The two stated concentration conditions follow from standard Chernoff bounds with exponential moments and Hoeffding bounded independent variables. On this event the regular-coordinate portion A_f of X_f with E_i≤M has conditional variance σ_reg²≥σ_*². Its largest coefficient is ≤M/sqrt(f), so its conditional Berry–Esseen error from N(0,σ_reg²) is uniformly O_M,h(f^-1/2).

Write X_f=A_f+B_f, where B_f is the sum of the omitted heavy-coordinate independent signs. Conditional on W the sums are independent and symmetric. For any fixed shift b, Berry–Esseen gives

    Pr[ |A_f+b|≤z | W ]
       ≤ Pr[ |N(0,σ_reg²)+b|≤z ] + O(f^-1/2)
       ≤ Pr[ |N(0,σ_reg²)|≤z ] + O(f^-1/2).

The second inequality is just that the centered interval has maximal measure for a symmetric unimodal normal density. It applies to every shift, no matter how skewed or concentrated the rare heavy-coordinate weights. The first uses both CDF and left-limit bounds (normal CDF continuous) so exact atoms cause no problem. Average over B_f. Symmetry of the full X_f implies its CDF at z≥0 equals one half plus half of its closed centered-interval probability (tails strictly outside that interval have equal mass). Thus on the good exponential-weight event

    Pr[X_f≤z | W] ≤ Φ(z/σ_reg)+O(f^-1/2)
                   ≤ Φ(z/σ_*)+O(f^-1/2) < θ

for sufficiently large f. Since r_f/2^f≥θ, the r_fth subset quantile obeys Q_f>1/2+z/sqrt(f).

Consequently

    E[(2Q_f)^(-f)]
       ≤ (1+2z/sqrt(f))^(−f) + exp(−c f).

On the exponentially rare exceptional event the factor was only bounded by one, using Q_f≥1/2. The rare-event term is negligible compared with exp(−2z sqrt(f)+O(1)). Taking log divided by sqrt(f) gives limsup≤−2z. Let z↑z_θ/sqrt(2), matching the lower bound. This completes the stated sharp asymptotic exponent, including the potential rare heavy-weight contribution rather than an unjustified annealed use of a conditional CLT.

## 4. Native exact physical and combinatorial controls

The verifier constructs actual normalized coordinate box stocks with all sign vertices, enumerates actual proper coordinate faces and their capacities, and checks the minimum face rank for every r. For real normalized direction queries it independently sorts all true vertex scores and all weighted sign-flip subset sums, confirms identical rth score gaps, and checks the minimal containing face active energy condition for near-tied sets. It also verifies actual cuboctahedral square and triangular facets.

For small f it exhausts integer cost grids and checks the stated square/cube subset-sum order identities; additional weighted integer subset banks verify complement symmetry, exact weighted Bernoulli moments, and independent regular-heavy convolution interval counting. These are exact controls for the geometry and algebra used in the asymptotic proof; they are not Monte Carlo evidence for the limit.

MATCH:
- 80 actual true unit box banks through d=9; 295,120 actual proper exposed faces and 10,120 capacity/minimal-rank checks.
- 1,920 actual normalized box queries (446 top-score ties), 242,880 true rth score gap/subset-sum identities and 40,800 physical minimum-face rank and energy controls.
- 625 square and 9,261 cube integer range-grid banks, exact r=3..8 ordering identities.
- True normalized cuboctahedron: six square and eight triangular exposed facets.
- 90 weighted integer subset banks through dimension 16, 786,408 exact subset-sum complement checks, 180 moment identities, 90 exact regular/heavy convolution interval count controls.
- 1,573,386 exact assertions MATCH.

The key new information for margin/rank interpretation is the actual minimal carrying face dimension and its transverse range body; logarithmic tie rank in a true unit box and the Gaussian subset-sum coefficient describe geometry very different from the generic simplex hierarchy. A stronger globally optimal multichart index precision law below the top-three margin threshold remains open.
