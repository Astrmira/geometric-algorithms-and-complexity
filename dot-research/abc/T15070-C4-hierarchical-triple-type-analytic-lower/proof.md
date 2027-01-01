# Analytic C≥1/12 for the common conic and microscopic pair-palette coefficient

**Theorem.** The sharp worst complete pair-palette coefficient C for a circle/affine ellipse, parabola, one hyperbola branch, and each fixed-generic microscopic analytic local curve type satisfies
                          C ≥ 1/12 = 0.0833333333... .
Together with the earlier upper, the certified interval is now
                          1/12 ≤ C ≤ 3/25.
This is an analytic lower with arbitrary many scale types. It supersedes the previous numerical finite-mixture lower (including the independently verified nineteen-type bound .07708058...). No sharp value of C is asserted.

The construction uses literal complete SPD palette requests (ordinary ellipses with common quadratic form and independently varying centers/radii), not a surrogate covering model.

## 1. A finite hierarchy of triple-cluster motifs

Fix integers m≥2, k=3m and number of motif types r≥2. For each type j=1,...,r choose two scales δ_j>0 and R_j>0:
- δ_j strictly decreases with j;
- R_j strictly increases sufficiently rapidly that R_l is much greater than the entire span of every type j<l.
These requirements are simultaneous for arbitrary finite r. For example take
δ_j=10^(−3j),
R_j=(100k)^j.
Then R_j>3δ_j, all intra-triple gaps are exactly δ_j, and the inter-triple gaps R_j−2δ_j are larger than δ_j. The j-type pattern U_j consists of m successive triples
(a R_j, a R_j+δ_j, a R_j+2δ_j), a=0,...,m−1.
It has exactly k ordered distinct parameters, span D_j=(m−1)R_j+2δ_j.

For any j<l, the displayed scales ensure δ_l<δ_j and
2 R_l>2 D_j + 2 δ_l
(in fact a much stronger inequality), since R_l≥100k R_j and D_j<m R_j. There is no bound on type separation needed: for each finite r these are finite positive real parameters, even if large.

## 2. Exact strictly disjoint cross-type guard windows

Recall the literal parabolic ordinary-ellipse model on a parameter stock T. For any two nonadjacent interior sites with indices i,j, the set of common SPD shape parameters capable of supporting that pair is the exact open window
(t_{i−1}+t_i+t_{j−1}+t_j,  t_i+t_{i+1}+t_j+t_{j+1}).
It is the sum of their two-neighbor guard intervals. The same model holds on one hyperbola branch in log-parameters. Every SPD shape corresponds to a single such real parameter z (e.g. z=−2B/C for normalized quadratic coefficients Q=[[A,B],[B,C]]), so a collection of disjoint windows necessarily requires distinct metrics. The positive-definite condition does not remove any z: the form [[1+z²/4,−z/2],[−z/2,1]] is SPD with determinant 1. This is the previously proved exact physical criterion.

Consider distinct motif types j<l. In the larger-spaced type l, use only the middle site of each of its m triples. Its literal two-neighbor guard interval at center a has endpoints
(2a R_l+δ_l, 2a R_l+3δ_l),
hence width 2δ_l; both immediate neighbors lie inside its own triple.

In type j, with sorted parameters u_0,...,u_{k−1}, use every other interior site: indices b=1,3,... up to k−2. Their count is precisely ceil((k−2)/2). Call their guard intervals V_b=(u_{b−1}+u_b,u_b+u_{b+1}). For consecutive selected indices b,b+2, the physical gap between the two open guard intervals is
lower(V_{b+2})−upper(V_b)
= u_{b+2}−u_b≥2δ_j,
because every successive site gap of type j is at least δ_j. When both windows are added to the *same* selected guard interval from type l, this gap decreases by exactly the width 2δ_l, retaining a **strictly positive** separation. Thus for each of its m selected middle sites we have ceil((k−2)/2) pair windows mutually disjoint with strict gaps.

Between two successive selected middle-site centers of type l, the difference of guard interval lower endpoints is 2R_l. The entire range of any guard endpoint sums from type j is contained in [0,2D_j]. Therefore all windows involving one A-triple center occupy a total region of width at most 2D_j+2δ_l, strictly smaller than 2R_l. Different selected A-triple centers consequently have strictly separated window regions as well.

We have produced
K_m=m·ceil((3m−2)/2)
pairwise-disjoint literal cross-type windows for *each unordered distinct type pair*, with strict separation, not merely open touching. Every selected site is an interior site of its motif (including the first and last triple middle sites), so its two immediate guards remain inside that motif. Selected endpoints are in different motif blocks, hence nonadjacent in the full physical stock. This immediately gives b(U_j,U_l)≥K_m for every j≠l, where b is the prior finite-block cross-packing kernel. It does not rely on the values of any same-type kernel.

## 3. Simultaneous realization of all cross-block pairs in a full stock

For any finite collection of occurrences of these r patterns, possibly with repetitions, fix a single L larger than four times the maximum pattern span. Translate occurrence a by L·2^a. These centers are strictly separated, and any two distinct unordered occurrence-pair center sums L(2^a+2^b) are distinct with gap at least L, by binary uniqueness. Each literal full-stock cross-block window is its local motif window translated by 2L(2^a+2^b). Since patterns have nonnegative parameters bounded by the maximum span D, all local window endpoints lie in [0,4D]. Therefore two different unordered occurrence pairs have globally disjoint window regions with positive gap (2L>4D).

Within each occurrence pair of different motif types, take the K_m windows produced in §2. Every selected endpoint retains both of its actual immediate neighbors because they are inside its own occurrence, while the occurrence blocks do not interleave. The displayed windows are therefore **exact** admissible common metric parameter windows against the complete stock, not windows computed with missing boundary outsiders. Their global union is disjoint; each requires a separate common SPD metric under the literal shape criterion recalled above. This proves physical realization of the finite-pattern packing. All positive gaps also survive a sufficiently small four-sum-generic perturbation if desired.

## 4. Limits: exact 1/12

For fixed m and fixed finite r, take the equal-weight law on the r motifs of §1. Independent pair sampling has different types with probability 1−1/r, and same-type kernel contribution nonnegative. Therefore its exact expected kernel is at least (1−1/r)K_m. The previous finite-block law (proved by replicating a fixed finite motif mixture into arbitrarily many Sidon-separated occurrence blocks, as in §3) yields
C ≥ (1−1/r) K_m/(2 (3m)²).
The order of quantifiers is important: m,r and their finite real patterns are fixed first, then the number of occurrence copies tends to infinity with those type frequencies to obtain this coefficient. Next let r→∞; a new finite nested hierarchy is allowed for each r, so
C ≥ m·ceil((3m−2)/2)/(18m²).
Finally let m→∞. Since ceil((3m−2)/2)=3m/2+O(1), the right-hand side tends to 1/12.

An equivalent direct realization places one occurrence of each type for r growing, with the same Sidon translations chosen separately for each finite stock. Its size is 3mr and it has at least binom(r,2)K_m disjoint physical windows; this gives the same asymptotic lower. The finite-mixture derivation above avoids any interchanging of fixed-pattern and growing-pattern limits.

The compact conic universality theorem identifies the same C for circle/affine ellipse and for the two noncompact conic cases. The finite-n genericification theorem P_gen(n)=B_n gives C_gen=C, and the exact microscopic finite-jet universality then transfers the same lower to every analytic local curve type in its fixed-generic microscopic sense. The current upper C≤3/25 is from the independent diagonal-run square packing theorem. Nothing here determines the exact unrestricted global coefficient of an arbitrary analytically curved oval.

## 5. Exact physical controls

The standalone standard-library checker constructs the explicit scales δ_j,R_j for three finite choices of m,r. For every distinct type pair it reconstructs all indicated sum windows from literal consecutive parameter guards, verifies their exact K_m pack and strict gaps, and then assembles actual full parabolic stocks with one block per type at distinct Sidon centers.

The three stocks have n=36,75,144 actual sites, 72,350,1320 globally disjoint pair requests respectively. Each selected window is checked against the physical full-stock guard formula. Choose its rational midpoint z and use the genuine common metric Q(z) with determinant 1 as above. Its quadratic divided-difference ratio is
R_Q(t)=A−z(t+p+q)+t²+t(p+q)+p²+pq+q², A=1+z²/4.
Choose γ exactly between the maximal inside and minimal outside ratio values. Then the literal graph restriction (t−p)(t−q)(R_Q(t)−γ) is a valid SPD quadratic-affine form vanishing at the pair. The checker verifies strict positivity at every full-stock outsider, totaling 2,448 + 25,550 + 187,440 = 215,438 exact physical outsider controls. All arithmetic is rational.

The finite controls are illustrations of the strict all-type pack, not an approximation used in the analytic limit proof.

## 6. Research scope and a precise sharp-value conjecture

The prior finite numerical exploration, including a nineteen-type rational bank with lower 843622636319/10944683483375≈.07708059, is superseded by the 1/12 analytic lower. It remains reproducible but is not needed for this theorem.

**Conic palette constant conjecture (unproved):** C=1/12. The large/small gap role asymmetry above realizes exactly an asymptotic product of one-third (a protected center in each triple of the larger-spaced type) and one-half (alternating guard slots of the smaller-spaced type), with unordered-pair factor one-half. It is tempting to believe no multiscale interaction asymptotically improves this density; the current upper remains 3/25 and does not establish this. This conjecture can be combined with, but is logically independent of, the much broader global analytic-oval universality conjecture. No external priority claim is made.
