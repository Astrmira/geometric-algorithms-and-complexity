# A1: intrinsic finite-scale precision ellipsoid theorem via a spherical isoperimetric margin collar

This is a **resolution of the first conjecture** in the preceding decision-rigidity-margin-tilt-entropy packet (its original conjecture document remains historical). It does not resolve that packet's stronger atlas conjecture below the multiway ambiguity threshold.

The key missing link was a dimension-uniform relation between the measure of near-three-way query ambiguity and the total thick exposed interface area. Spherical isoperimetry supplies exactly the required bound, absorbing the nonlinear tangent-normalization error. Consequently the actual finite-scale ellipsoid code overhead depends on original intrinsic stock dimension, not on the potentially much larger edge-tilt linear span.

## 1. Setting and resolved statement

Use the preceding conjecture's true labeled generic full-dimensional normalized unit stock P, d≥3, n vertices (the proof below does not actually need simpliciality). Let l=min_{i≠j}||p_i−p_j||>0 and η=R/l≤1/(32 sqrt(d)). Let

    V = ⊕_i p_i^⊥,  m=n(d−1),
    D = {v∈V: ||v||₂≤R/2},
    P(v)_i = (p_i+v_i)/||p_i+v_i||.

All P(v) are actual nearby normalized vectors within R of their base sites, remain distinct, and queries range over the full unit sphere with uniform probability μ. Distortion d(v,w) is the probability their true nearest-neighbor labels differ (ties null). Let B_opt(δ) be minimal code bits for every stock P(v), v∈D, to attain actual decision error≤δ with a shared decoder (arbitrary index/decoder). This is an unknown-table information model, not a claim about storing a single known table for free.

Let M_R=μ{base top1 score minus top3 score ≤64η}. For 0<δ<1 and δ≥M_R, there exists a centered positive-definite ellipsoid E in the **original** m-dimensional tangent space such that

- for any v,w∈D with v−w∈E, actual decision distortion is at most A δ for an absolute constant A;
- D is covered by translates of E centered at true representatives in D using a code of at most B_opt(δ)+K m bits, with an absolute K.

In the conservative explicit constants below A=305 works. No dependence on number of graph edges, effective nonlinear tilt-span rank, actual score margin dynamic range or conditioning enters the overhead coefficient K. This resolves the first conjecture's exact coding formulation at the specified resolved margin scales δ≥M_R. It does not cover δ<M_R, any multiplicative ANN quality or production latency.

For R=0 the family is a singleton, B_opt=0 and any ellipsoid covers it safely. For R>0 with M_R=0 the bracket below forces all actual decision maps in the family identical, also a one-code trivial case. We use δ>0 throughout.

## 2. Spherical isoperimetric collar bound

For each base exposed edge e=ij let u_e=(p_i−p_j)/||p_i−p_j|| and its equator S^{d−2} in u_e^⊥. For a≥0 define the proper thick interface subset

    F_e(a) = { y in that equator : y·p_i=y·p_j ≥ max_{k≠i,j} y·p_k + aη }.

Write ν=dH^{d−2}/H^{d−1}(S^{d−1}) on the equator, retaining the full sphere normalization from the preceding finite-scale theorem (do not replace it by equator probability without the dimension-dependent ratio).

Since d≥3, the equator dimension k=d−2≥1 (including the circle when d=3). There is an actual third site since the full-dimensional base has at least four vertices. Projection of p_i−p_k onto the equator's linear subspace for any third k is nonzero: otherwise p_i,p_j,p_k would be three distinct collinear unit vectors, impossible. Its positivity condition confines F_e(40), whenever nonempty, to an equator cap strictly smaller than a hemisphere. Thus it has at most half the equator area.

The margin functions y↦y·(p_i−p_k) are 2-Lipschitz in geodesic metric (unit vector differences norm≤2). Hence the entire geodesic 10η-neighborhood of F_e(40) within the equator belongs to F_e(20). This is a set inclusion, not a claim about a normal ray passing through a particular vertex.

Use the classical spherical isoperimetric inequality of Lévy: among sets of fixed surface measure on the sphere, a cap minimizes the measure of each geodesic neighborhood. It is a prior geometric theorem, not ours. For a statement with geodesic neighborhoods and proof reference see P. Lévy's theorem as stated, for example, in the concentration notes by Alexander Barvinok (https://www.math.uchicago.edu/~shmuel/AAT-readings/Combinatorial%20Geometry%2C%20Concentration%2C%20Real%20Algebraic%20Geometry/Barvinok%20concentration%20notes.pdf, section 13); for the classical theorem and related extensions see M. Gromov, Generalization of the spherical isoperimetric inequality (IHES preprint https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/GROMOV/1980-1989/M_85_51/M_85_51.pdf).

For completeness the quantitative consequence needed here is elementary from the cap formula. Let the equal-area cap have geodesic radius θ≤π/2. If F_e(40) has zero area, the desired collar inequality is trivial. Otherwise θ>0, and its normalized cap measure is

    V_k(θ) = c_k ∫_0^θ sin^{k−1}(s) ds
            ≤ c_k θ sin^{k−1}(θ).

Put a=10η. For every s∈[0,a], since cosθ≥0,

    sin(θ+s) ≥ sinθ cos a.

Moreover cos a≥1−a²/2, and (k−1)a²/2≤100/2048<1/2 because η≤1/(32sqrt d). Bernoulli gives cos^{k−1}(a)≥1/2 (also valid at k=1, exponent zero). Hence

    V_k(θ+a)−V_k(θ)
        ≥ (a/2)c_k sin^{k−1}(θ)
        ≥ (a/π) V_k(θ)
        ≥ 2η V_k(θ),

using θ≤π/2 and π<4. Here θ+a<π, so the cap neighborhood formula is valid. The calculation is dimension uniform and works directly for the circle k=1. By spherical isoperimetry and the geodesic inclusion,

    ν(F_e(20) \ F_e(40)) ≥ 2η ν(F_e(40)).

The equator-to-full-sphere normalization cancels in this ratio.

## 3. Actual disjoint top-two tubes convert collar area into M_R

For each collar y∈F_e(20)\F_e(40), consider actual full-sphere query points

    q(t,y)=t u_e + sqrt(1−t²) y,   |t|≤η.

At y the two base pair labels tie above all other labels by margin g with 20η≤g<40η. We have ||q−y||≤2η. Each original score-difference norm≤2, so at q, both i,j beat every other label by ≥16η. Therefore the **unordered actual base top-two set is exactly {i,j}**, even if those two tie with each other. For a third label attaining the margin g at y, its gap from either i or j at q is at most g+4η<44η. Hence actual top1-minus-top3 gap≤44η<64η, so every such tube point belongs to the base multiway ambiguity set measured by M_R.

Tubes from distinct unordered edges are disjoint, because their actual base top-two sets are unique and different. No overlap multiplicity bound or arbitrary assignment to edges is being assumed.

In these coordinates the full normalized sphere measure is

    (1−t²)^((d−3)/2) dt dν(y).

For |t|≤η≤1/(32sqrt d) the density factor is at least 1/2, as in the preceding exact tilt bracket. Thus each tube contributes probability at least η times its collar ν-area. Summing disjoint tubes yields the key inequality

    M_R ≥ η Σ_e ν(F_e(20)\F_e(40))
        ≥ 2 η² Σ_e ν(F_e(40)).

We can use the weaker M_R≥η² A_R, where A_R=Σ_e ν(F_e(40)). This lower bound on multiway query ambiguity may be strong even if the base is nearly degenerate. Its proof needs neither adjacency stability nor an assumed low overlap of interfaces: the collar's positive third-label margin made the actual base top-two tubes exactly disjoint.

## 4. Uniform tangent approximation to the exact tilt metric

For each base edge e=(i,j) of length l_e≥l, define the *linear* tangent tilt map

    ℓ_e(v) = proj_{u_e^⊥}(v_i−v_j)/l_e.

The previous packet's exact nonlinear tilt is

    ρ_e(P(v)) = proj_{u_e^⊥}(P(v)_i−P(v)_j)
                    / [u_e·(P(v)_i−P(v)_j)].

Let Δ_i=P(v)_i−p_i. Tangency gives the exact normalization bound

    ||Δ_i−v_i|| = sqrt(1+||v_i||²)−1 ≤ ||v_i||²/2 ≤ R²/2,
    ||Δ_i||≤||v_i||≤R.

For the edge write Δ=Δ_i−Δ_j. Then ||Δ||≤2R and ||Δ−(v_i−v_j)||≤R². Its exact tilt denominator l_e+u_e·Δ is positive at least l_e−2R≥l_e/2. Therefore

    ||ρ_e(P(v))−ℓ_e(v)||
      ≤ R²/(l_e−2R)
        + (2R)(2R)/(l_e (l_e−2R))
      ≤ 2R²/l_e + 8R²/l_e²
      ≤ 12 (R/l_e)² ≤12η²,

using l_e≤2 for unit points. This is a uniform norm bound independent of the number of vertices, edge directions, ambient dimension and conditioning, not a local asymptotic with hidden shape constants.

Define the intrinsic linear thick-interface seminorm on V by

    L_lin(a) = Σ_e ∫_{F_e(40)} | y·ℓ_e(a) | dν(y).

It is an L1 norm on its linear effective quotient, whose rank is at most original tangent dimension m. For any v,w∈D, the exact nonlinear thick-tilt functional L_R satisfies

    |L_R(P(v),P(w))−L_lin(v−w)|
        ≤24η² A_R ≤24 M_R.

Combine with the preceding finite-scale bracket L_R/4≤d≤2L_R+M_R to obtain the uniform additive comparison

    L_lin(v−w) ≤ 4 d(v,w) + 24 M_R,
    d(v,w) ≤ 2 L_lin(v−w) + 49 M_R.

This is the needed bridge in the original tangent coordinates. It holds on the entire chart D, including possible nonlinear changes of weak adjacency, because the base multiway margin mass pays for both the discarded thin interfaces and the uniform nonlinear-to-linear tilt remainder.

## 5. Intrinsic ellipsoid code and exact representation overhead

Take an optimal δ-error shared-decoder code for the actual stock family. Within each occupied code class choose a true representative w∈D. Any v in that class has d(v,w)≤2δ by the triangle inequality, even if the code's actual decoder is not itself a stock. Thus if δ≥M_R,

    L_lin(v−w) ≤ 8δ+24M_R ≤32δ.

Project V orthogonally onto W=ker(L_lin)^⊥. On W the induced L_lin is an L1 norm. If W has rank r_eff>0, let K be its unit ball and E0 its maximal-volume inscribed ellipsoid. The established Ball L1 volume-ratio theorem cited in the preceding packet gives vol(K)/vol(E0)≤v0^r_eff with a universal v0. As previously proved by maximal separated ellipsoid packing, K is covered by (3v0)^r_eff translates of E0. Hence each projected 32δK ball for a code class is covered by at most that number of translated 32δE0 balls.

For each occupied projected cover cell choose a true representative from the corresponding actual stock class (even if the ellipsoid cover center is not itself a feasible projection). The difference of any original parameter in this cell and its new representative has projected ellipsoid norm at most 64δ by the center-doubling triangle inequality. Its kernel projection has Euclidean norm at most R because D has diameter R.

Lift the quotient ellipsoid to a **positive-definite ellipsoid E on original V** by the orthogonal decomposition V=W⊕ker(L_lin):

    E = {a+b : ||a||_{E0}²/(128δ)² + ||b||₂²/(2R)² ≤ 1}.

Omit a zero-dimensional component if necessary. Every parameter in an occupied cell differs from its true representative by a vector in E, since each displayed normalized term is at most 1/4. Therefore those true centers give a cover of D by E translates. The number of new centers is at most the original number of decoder code classes times (3v0)^r_eff, yielding at most

    B_opt(δ) + O(r_eff) ≤ B_opt(δ) + O(m)

bits (a variable-length encoding adds at most another constant bit to the class count).

For **any** v,w∈D with v−w∈E, L_lin(v−w)≤||proj_W(v−w)||_{E0}≤128δ, because E0⊆K. The additive metric upper inequality gives

    d(v,w) ≤ 256δ +49 M_R ≤305δ.

Thus the ellipsoid itself is uniformly safe throughout the original tangent ball, not just a collection of cluster-specific representatives. If r_eff=0, L_lin=0 and actual distortion between any two stocks is ≤49M_R≤49δ, so one true representative and a sufficiently large ordinary Euclidean ellipsoid suffice; rank-zero case needs no volume theorem. The R=0 and M_R=0 trivialities were noted above.

This exactly resolves the first intrinsic ellipsoid conjecture. The constants are intentionally loose; no sharp distortion factor is claimed. The same ellipsoid's semiaxes give the elementary mixed-bit spectral covering interpretation on the tangent Euclidean ball as in the original conjecture. The stronger finite atlas conjecture for δ<M_R remains open, as does the more demanding possibility of one uniform ellipsoid at an arbitrarily small distortion factor close to one.

## 6. Independent exact geometric controls

The verifier constructs true rational normalized unit-vector stocks in d=3,...,5 with actual polytope facets and strict exposed edge cores. It rotates one actual site by a small rational rotation and computes its exact inverse tangent chart; it independently checks the rational squared error between the exact normal tilt and its tangent linearization on every actual base edge. For each physical thick edge core it constructs an actual boundary normal from an incident facet where a third site ties, and finds a real rational direction between that boundary and the thick core satisfying the exact collar margin interval [20η,40η) by exact bisection of normalized score inequalities. It then checks three actual sphere query directions in that collar's thin top-two tube, confirming unique pair labels and the 64η multiway score-gap condition. The global area estimate uses the analytic spherical isoperimetric inequality, not sampling; exact rational Bernoulli cosine-power prerequisites are additionally checked.

MATCH:
- 84 true normalized site and tangent-chart banks, 2,098 actual edge tilt linearization controls.
- 2,084 physical thick core and actual boundary-to-collar interpolation controls.
- 6,252 exact actual top-two tube and multiway margin membership checks.
- 1,998 exact rational cap-expansion Bernoulli prerequisites through dimension 2,000.
- 370,032 assertions MATCH. There is no empirical claim for the global collar area, information entropy result, or actual ANN engine latency; the proofs establish the stated mathematical model.

The substantive cross-disciplinary transfer is the use of Lévy's spherical isoperimetry to pay a nonlinear geometry remainder by the actual multiway query margin probability, then Ball's Banach-space volume ratio to turn that intrinsic rigidity seminorm into a near-optimal original-coordinate precision ellipsoid. This converts the prior ambitious finite-scale coding conjecture into a theorem on exactly its resolved-margin regime.
