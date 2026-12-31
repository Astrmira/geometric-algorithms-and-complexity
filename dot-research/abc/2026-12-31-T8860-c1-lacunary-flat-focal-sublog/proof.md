# C1: Slowly lacunary fat-Cantor focal area law also has vanishing full-log coefficient for all ordinary balls

This strengthens the previous flat-focal example, and does not use the rapidly growing circular-reference dictionary. The original slower sequence e_j=2^{-j²−20j} suffices; the proof works at **every** query offset, even offsets smaller than every fixed power of 1/R. The genuinely oscillatory positive-area fixed law has full-log coefficient zero despite all its mass at infinite-flat contacts, infinitely many true focal components, and no countably analytic rectifiable description. This is a theorem about this fixed law, not arbitrary smooth surfaces or arbitrary finite stocks.

## 1. Law and result

Take the exact fat Cantor set A and generalized cylinder of the preceding flat-focal construction. At depth j remove each middle gap of length g_j=2^{-3j}; equal remaining intervals have length between (5/6)2^{-j} and 2^{-j}. All t∈A have a unique infinite binary address. Set

    e_j=2^{-j²−20j},  H_A(t)=Σ_{j≥1}(-1)^j e_j t_j,
    ρ(t)=1+δ_0 H(t),  E(t)=((1−t²)/(1+t²),2t/(1+t²)),
    X(t,v)=(ρ(t)E(t),v),   t,v∈[0,1].

H is the previous smooth flat-on-A gap interpolant; δ_0>0 is sufficiently small fixed. Write θ(t)=2 arctan t, so θ is bi-Lipschitz increasing from [0,1] onto [0,π/2]. The law μ is normalized area on X(A×[0,1]); in parameters it has density w(t)1_A(t) on the unit square, with 0<c≤w(t)≤C on A. In particular it is a product horizontal law times uniform vertical law. Everything below works for any such bounded positive horizontal density. A disk or ball witness is never used outside its proved containment on this actual support.

For measure nets, as R→∞, the minimum actual-support net cardinality for all ordinary open or closed balls of μ-mass ≥1/R is o(R ln R). On one iid sequence of actual labels, almost surely,

    lim_{D→∞} limsup_{N→∞} max_{1≤k≤N, N/k≥D}
           τ_k(P_N)/[(N/k) ln(2+N/k)] = 0.             (1)

More quantitatively, for each fixed κ>0 and ζ>0, eventually simultaneously for k≥κ ln N,

    τ_k(P_N) ≤ C_{κ,ζ} R[1+ln ln(4+R)]
                + C (ζ+o(1))R ln(2+R),  R=N/k.       (2)

The absolute VC-term constant C is independent of ζ, κ. The eventual random starting prefix and other constants may depend on them and this fixed law. The same decomposition gives C_ζ R + C ζ R ln(2+R) for measure nets. No explicit near-linear rate after optimizing ζ is asserted. The physical surface and law are exactly the earlier slow example; none of the geometric samples are rescaled or moved.

## 2. Address order and a true inner coaxial core

Two distinct addresses first differing at d have horizontal parameter separation at least g_d and |ρ(t)-ρ(t')|≤2δ_0 e_d. The tail after depth j is ≤2e_{j+1}. Different depth-j prefix radius stocks are genuinely ordered, in the signed digit order, with pairwise distance ≥(δ_0/2)e_j between their entire radial value sets (j≥1). These follow from e_{d+1}/e_d=2^{-2d-21} and the first differing digit. The corresponding ρ² value stocks also have pairwise gap ≥c δ_0 e_j. At j=0 there is just one leaf.

For an arbitrary finite-radius actual Euclidean ball, write its center as (s cosφ,s sinφ,b), s≥0, and put C_0'=r²−s². Its true condition is

    h(t)+(v−b)² < C_0',       h(t)=ρ(t)²−2sρ(t)cos(θ(t)−φ).

Closed balls use ≤. Define v_0=clamp(b,[0,1]), U(v)=(v−b)²−(v_0−b)²≥0, C'=C_0'−(v_0−b)², and D(t)=C'−ρ(t)². Write ℓ_b(d)=|{v∈[0,1]:U(v)<d}| for d≥0, with ℓ_b(0)=0. This is nondecreasing and concave. Indeed on each of the one or two monotone branches from v_0, U is convex and increasing with its minimum zero; its inverse length is increasing concave, and clipping at the endpoint preserves concavity. This includes b outside [0,1]. Consequently ℓ_b(ad)≥aℓ_b(d) for 0≤a≤1.

For s=0 all traces are exactly linear-halfplane ranges under the fixed map (t,v)→(v,ρ(t)²+v²), already giving linear strong nets. Assume s>0. Fix M=2 max ρ. The actual open coaxial core

    B_0={ (t,v): ρ(t)²+(v−b)² < C_0'−Ms }

lies inside the query B, regardless of φ. The core is empty if the corresponding squared radius is negative; its algebraic condition is still a planar halfplane. For any K>2M, on every t with D(t)≥Ks, the B labels outside B_0 lie in the true two-sided axis power shell

    S={D(t)≥Ks, |ρ(t)²+(v−b)²−C_0'| ≤ Ms}.

At each such t the shell's vertical length is at most ℓ_b(D+Ms)−ℓ_b(D−Ms)≤[2M/(K−M)] ℓ_b(D−Ms), by concavity. Therefore

    μ(S) ≤ [2M/(K−M)] μ(B_0) ≤ O(1/K) μ(B).          (3)

This shell is an explicit fixed-complexity family. Its trace is an intersection of a threshold in ρ² and two affine halfplanes in (v,ρ²+v²), hence has a fixed polynomial shatter bound independent of K. No cylinder proxy is involved in (3).

A B label not in B_0 or S must have −Ms < D(t) < Ks (endpoints may be included for a closed ball). Choose J_K a sufficiently large constant multiple of K+M and j=max{d≥1: δ_0 e_d ≥ J_K s}, or j=0 if this set is empty. Then always s>δ_0 e_{j+1}/J_K. By the true radial separation above, the interval of ρ² values determined by −Ms≤D≤Ks intersects at most a fixed number (say three after choosing J_K large enough) of depth-j prefix stocks. Even at j=0 there is only one prefix. This is a statement about actual signed address radius order and does not require angular order. All B labels outside the core and shell therefore occur in O(1) active depth-j intervals. We may retain their entire true ball traces, not an approximate depth cut.

## 3. A finite local refinement makes angular order exact

Given η>0, select an integer L depending on J_K,η,δ_0 and the fixed geometry only. Refine each active depth-j prefix into its 2^L actual descendants at depth j+L; their total number is a constant independent of j,s,R,N. For t,t' distinct in any such leaf, their first differing index d≥j+L+1. We have uniformly

    C_1(1+s)|ρ(t)-ρ(t')| ≤ η s g_d².                (4)

Indeed for s≤1, the left divided by s is bounded by a constant times J_K e_d/e_{j+1}; inequality (4) follows since, for d≥j+L+1, the binary exponent (d²+20d)−((j+1)²+20(j+1))−6d tends uniformly to +∞ as L grows. Its minimum over d≥j+L+1 and j≥0 tends to +∞, as is seen at d=j+L+1 where it equals (2L−6)(j+1)+L²+14L. For s≥1 the ratio (1+s)/s≤2 and e_d/g_d²→0 uniformly for d≥L+1. Enlarge L as needed for the fixed C_1 and η.

Split the leaf interval at the cosine critical angles φ+mπ; there are at most two monotone branches since the total θ range is π/2. On one branch, the absolute cosine difference between any two points is at least c|θ−θ'|²≥c'|t−t'|²≥c'g_d²: for an interval of length a within a monotonic half-period, the minimum integral of |sin| is 1−cos a ≥ c a². Let u,w be two actual A parameters on such a branch. The exact algebra is

    h(u)−h(w)
     = 2sρ(w)[cos(θ(w)−φ)−cos(θ(u)−φ)]
       +(ρ(u)−ρ(w))(ρ(u)+ρ(w)−2s cos(θ(u)−φ)).

By (4) the second term has absolute value no more than η times the first term's absolute value (choose C_1 large enough). Thus **h is strictly increasing in the order of decreasing cosine** on the actual branch stock, and every pairwise difference is within relative 1±η of the displayed circular difference with reference radius at the second endpoint. This is not an approximate angular ordering, and holds through arbitrarily fine address separation, not just for nearby points selected in a finite sample.

## 4. Two circular models sandwich the true trace on every active branch

Orient a branch in its increasing h order. On the actual A portion, the horizontal viable set h(t)<C' is an initial segment. If it is nonempty, take its terminal point t_* in its closure in A on the closed branch interval; h(t_*)≤C', by continuity. Let I be the real interval from the initial branch boundary to t_* (one may ignore empty branches). For every actual A point in I, h(t)≤h(t_*) by the exact order. Every actual open B point in the branch lies in I×[0,1]. If there is equality h=C' at the endpoint it has zero vertical width. Put

    m_* = C'−h(t_*)≥0,
    W(t)=2sρ(t_*)[cos(θ(t)−φ)−cos(θ(t_*)−φ)]≥0 on I,
    m_±(t)=m_*+(1±η)W(t).

Equation (4) and the preceding exact pair-difference comparison give

    m_−(t) ≤ C'−h(t) ≤ m_+(t)   for t∈A∩I.         (5)

The model strips S_±={(t,v) in I×[0,1]: U(v)<m_±(t)} are circular-cylinder type traces clipped horizontally: their vertical slices are nested intervals as t moves along the branch. They are auxiliary models on parameter coordinates. The inner S_- contains only true B points of the actual support by (5); every actual B label on the branch is in S_+. The proof of containment does not transfer any proxy coordinates to the real sphere. A branch with no viable A point contributes no actual open-ball sample label. We may further clip I by **any** horizontal fixed macro intervals without changing (5).

For 0<η<1/4, m_−≥(1−3η)m_+, hence ℓ_b(m_−)≥(1−3η)ℓ_b(m_+) pointwise by concavity. In particular both parameter area and actual law satisfy the same relative loss bound,

    |S_+−S_-|≤3η |S_+|,
    μ(S_-)≥(1−3η)μ(S_+).                           (6)

The last statement uses the product density w(t) 1_A(t) independent of v. Equation (6) works even when the angular interval is arbitrarily small, hits a gap, or the vertical interval is clipped near a domain endpoint.

## 5. Actual rectangle extraction with quantitative outer error cover

We give this step to handle iid thresholds at *every* positive coefficient of ln N; the proxy family need not have bounded VC density independent of the error parameters.

On any further horizontal clipping interval I', m_± belongs to the fixed analytic space span{1,cos θ(t),sin θ(t)}, and m_+≥0 throughout. The uniform short-interval Markov inequality for fixed finite-dimensional real analytic spaces (proved in the analytic-surface packet) shows that on a subinterval of length ≥c|I'|, m_+ is at least half its peak. The vertical concavity then shows that if Q=I'×V_max is the bounding rectangle of S_+ on that interval (V_max its largest clipped vertical slice),

    |S_+∩(I'×[0,1])| ≥ c_2 |Q|,                   (7)

with one fixed c_2>0 for all clips, centers and radii. For zero-width situations there is no positive-area piece. This also follows directly by applying (3) of the analytic-revolution packet to m_+ and using ℓ_b(d/2)≥ℓ_b(d)/2. Uniformity includes arbitrary positions of θ clipping.

Partition I' into q equal intervals. On each take the open vertical slice of S_- corresponding to its minimum m_- on the closed subinterval, and use its product with the open horizontal interval as an inner rectangle. Every actual support label in this rectangle belongs to the true B (strict). The omitted labels of S_+ lie in at most two vertical end strips per subinterval, obtained by taking its largest S_+ slice minus its smallest S_- slice, and the finitely many subdivision boundary lines. The summed area of these outer error rectangles is at most

    (3η+2/q)|Q|.                                  (8)

To see this, upper and lower Riemann sums for the monotone clipped slice lengths differ from their integrals by at most |I'|ℓ_b(max m_+)/q each; subtract and apply (6). Using closed error strips or adding degenerate rectangles covers all endpoints. Thus this is a true rectangle **cover** of the residual, not merely an area bound for a nondefinable difference set.

Fix an arbitrarily small ζ>0. By one-dimensional Lebesgue differentiation on the fat set A, there are a fixed measurable G⊂A with μ(t∉G)≤ζ and fixed ℓ_0>0 such that every interval within [0,1] containing a point of G and of length≤ℓ_0 contains A of relative length at least 1−c_2/4. This uses the uncentered interval differentiation theorem (or a centered double interval with twice the error) and monotone exhaustion of good density scales. Choose a fixed macro angular subdivision into intervals of length≤ℓ_0, and apply (7)–(8) on each intersection of a branch with it. Retain only pieces that contain at least one actual G point of B (equivalently one may retain pieces containing a G sample label when proving the finite-stock conclusion). Then the A holes remove at most (c_2/4)|Q| from S_+, since Q's horizontal interval contains that G point. With w bounded above and below, (7) and (6) give

    |Q| ≤ C_2 μ(B∩piece).                          (9)

All retained piece horizontal intervals are disjoint apart from endpoints, because the active prefixes, refined leaves, monotone branch cuts and fixed macro cuts are partitions. The constant in (9) is independent of their number and of ζ after choosing ℓ_0; in particular the summed |Q| is ≤C_2 μ(B). By (8) the total area of the error-rectangle cover of the good B labels outside the coaxial core/shell and inner rectangles is ≤C_2(3η+2/q) μ(B). The number of all inner and error rectangles is bounded by some constant depending on K,L,ℓ_0,q, **not** on j,s or R. No shape complexity assumption on the original nonanalytic profile at its infinitely many focal branches is made.

## 6. Sample transfer with fixed-VC shell and true rectangle occupancy

Fix κ>0. The many-ghost lemmas of the analytic-revolution proof, applied to the true ball class, give eventually almost surely μ(B)≤A_κ n_B/N for every B with n_B≥κ ln N. Choose K so large in (3) that its shell probability obeys μ(S)≤η_κ n_B/N, where η_κ is small enough from the same many-ghost lemma for the shell class at threshold κ ln N/8. That class has fixed polynomial shatter exponent independent of K, so this choice is noncircular. It follows eventually that n_S<n_B/8 for every such B. For s=0 no shell is needed.

Apply the previous local-rectangle occupancy transfer to the actual parameter law (bounded planar density). Almost surely for all large N there is an exceptional sample set of size o(N) so that every axis rectangle Q has at most C_3 N|Q|+A_3 ln ln N nonexceptional labels, simultaneously for all parameter rectangles including arbitrarily thin ones. This assertion already holds over every dyadic prefix interval; no proxy shatter assumption is used. Combine this exception set with sample labels whose t∉G. By the strong law their total size is at most (ζ+o(1))N.

Choose η small and q large in (8), using A_κ and C_3, so that eventual good-label count in the summed error rectangle cover is at most n_B/8+o(ln N). The latter term comes from a fixed finite number of rectangles times ln ln N (the count can depend on η,q,ζ but is constant once fixed). The choice of L for (4) may grow as η decreases; it is **not** used in a VC/double-sampling exponent. The true error cover and its uniform occupancy estimate avoid that circularity.

Now prepare three actual-label nets for a given k≥κ ln N:
* a generic VC strong net on the exceptional subset for all ball traces of at least ceil(k/8) exceptional labels, of size O((ζ+o(1))R ln(2+R)) with the usual absolute constant;
* a planar-halfplane strong net for all coaxial cores having at least ceil(k/8) actual labels, size O(R);
* the planar axis-rectangle strong net at threshold ceil(k/C_4), with C_4 a sufficiently large fixed multiple of the maximum number of inner pieces from Section 5, size O_{κ,ζ}(R[1+ln ln(4+R)]).

For any actual open B with n_B≥k, if n_bad≥n_B/8 or n_{B0}≥n_B/8, its corresponding net hits. Otherwise discard those labels, the ≤n_B/8 shell labels, and the ≤n_B/8+o(ln N) good error labels. A positive constant fraction of the original labels remains in the **actual contained** inner rectangles, so one of them contains at least k/C_4 labels and the rectangle net hits. This proves (2). General position of the iid actual law holds: a plane vertical in v intersects the strictly convex directrix in at most two angular parameters (δ_0 small ensures the strictly increasing tangent angle spans less than π, so a fixed line's signed-distance function has at most one stationary point), and every other plane determines at most one v at each t; hence plane mass zero. Every sphere determines at most two v values each t, also of mass zero. Distinctness and conditioning on the first defining points give no four coplanar, no five cospherical almost surely over all prefixes. Thus closed and open traces differ by at most four labels; use the open proof with a constant factor lower threshold for closed balls (and trivial small k). Alternatively zero-width error rectangles account for endpoint labels directly.

For k<κ ln N, τ_k≤N=kR and ln(2+R)≥(1−o(1))ln N uniformly in that regime. Divide (2) by R ln(2+R), send D→∞ and then ζ,κ→0 along countable sequences, establishing (1) on the same iid sequence.

For completeness, in the measure version no sample shell estimate is needed, only (3). Use a generic VC measure net for the ζ-mass exceptional component, a linear coaxial halfplane net, and a linear rectangle measure net for μ. The latter is obtained directly by the quantile map of the non-atomic horizontal marginal on A and the uniform vertical coordinate: all rectangles pull to intervals in the two uniform coordinates, preserving mass, hence a bit-reversal dyadic net of O(R) points hits every rectangle of mass ≥c/R. Choose quantile representatives in A and dyadic cell interiors to respect open intervals. The ordinary linear halfplane measure net follows from finite approximation and compact support, using a slightly smaller threshold before taking a convergent net subsequence; for open halfplanes one can use closed inner halfplanes of strictly lower required mass and enlarge the query back. The same containment and error-area reasoning now proves C_ζ R+CζR ln(2+R), giving o(R ln R).

## 7. Scope and independent exact control

The critical new mechanism is not that the number of circular approximants at resolution R is small. It is that each actual ball has a genuine coaxial core, a uniformly low-VC low-mass shell, and only O(1) active radial parent prefixes, whose fixed-depth refinement makes true angular order exact. Thus arbitrarily fine address depth is harmless. The proof does not claim deterministic sublog nets for arbitrary stocks on this cylinder, does not handle general nonlacunary smooth flat focal laws, and is not a solution of free finite-stock C1/C2/C3. It gives a stronger countermechanism to positive flat mass or true focal component count as a sufficient source of fixed-law full-log hardness.

The independent check uses exact rational circle points at actual fat-Cantor endpoints, signed radius digits and rational centers; it checks true squared-distance signs of coaxial inclusion, actual branch order and relative comparisons, true model sandwich and contained rectangles. The smoothness, sample and measure theorems are proved above and do not depend on finite controls.

Exact replay: {"checks":4930,"depths":6,"actualBranches":150,"relativeOrders":150,"realSandwichPairs":150,"actualSphereSigns":2262,"innerPoints":1050,"outerExclusions":900,"trueCoreInclusions":153,"deepShellSigns":120,"activePrefixTests":236,"maxActivePrefixes":1,"clippedVerticalCases":300}. The check evaluates six genuine adaptive radial depths; the largest active-prefix count in the tested banks is one (the proof permits three), and uses actual rational center directions and squared Euclidean distances rather than lifted sign approximations. Outer exclusions and inner endpoint checks are independent of the analytical occupancy argument.
