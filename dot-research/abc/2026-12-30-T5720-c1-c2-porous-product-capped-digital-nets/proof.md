# C1/C2. Compact product doubling laws with gaps: physical inner boxes, capped digital sample nets, and all-polynomial-window linear bounds

## Results and scope

Let d be fixed and let ν_i be compactly supported probability measures on the real line, doubling on their supports (possibly disconnected, singular, or with atoms). Write ν=ν_1×...×ν_d. For the finite stock statements assume the law ν as a whole is atomless so iid observations are distinct almost surely. Dirac or atomic coordinates are allowed if the product remains atomless. All ball queries here are actual ordinary open Euclidean balls of **arbitrary** centers and positive radii in R^d.

1. Every ball B with ν(B)>0 contains a **closed actual axis-parallel box** I with ν(I)≥c ν(B), c>0 depending only on d and the marginal doubling constants. No full-interval-support assumption is needed. In particular the conclusion holds on uniformly porous Cantor products. The earlier product-law inner-box method assumed full rectangular support; the key new point is the selected-orthant baseline and allowing the inner box to cross back out of that orthant.
2. The ideal-law strong net using support points has T_ε=O(1/ε) for all positive mass thresholds ε. The CRT digital net construction itself is the elementary one already used in main chapter 10-jitter; here it applies to this wider physical ball geometry.
3. For iid observations of ν, for each fixed a>0 and B₀≥0, almost surely eventually, uniformly over size-N consecutive blocks at offsets 0≤j≤N^B₀, all integer thresholds k≥N^a, and any deletion of O(log N) observations, there is an actual original-stock strong net of size
       O_{a,d,ν}(N/k).                                     (A)
   The denominator and threshold are measured against the original length N of the block. The same result permits nested selected-label families across all these thresholds, up to a constant factor. This is **linear**, not just sublog, throughout every fixed nontrivial polynomial window. The proof uses only a constant number (depending on a,d) of differently capped digital occupancy profiles, not a sample point in every depth-m cube in all d coordinates.
4. At k≥C log N (with C sufficiently large for the desired offsets), almost surely eventually every low-overlap actual bank of k-heavy balls has at most
       O_{d,ν}(R(1+ln R)^{d−1}),  R=N/k,                     (B)
   if each two distinct traces share at most ζ k labels for a sufficiently small constant ζ depending only on d,ν. If instead each pair of stock labels has codegree at most λ, multiply (B) by λ. This is a precision-free C2 subclass, including genuinely porous singular supports.
5. All the preceding results persist for a fixed finite mixture of such product laws (possibly in different orthogonal coordinate systems), as well as a law comparable above and below to one such product law. For a fixed countable mixture of atomless products, the normalized all-ball empirical net cost is sublog on every polynomial threshold window (section 6).

These are structural restricted-law theorems, **not** statements about arbitrary free 3D stocks or arbitrary atomless laws. In particular, the general C1 single-stock full-log lower profile and C2 precision-free sparse incidence remain open.

## 1. Choose the correct real orthant, then recenter both outer and inner boxes on support

Assume ν_i is doubling in the following closed-interval sense: for p∈supp ν_i and r>0,
       ν_i([p−2r,p+2r]) ≤ D_i ν_i([p−r,p+r]).
The conventional open-interval formulation implies such a closed one by taking radii from above (or changing D_i by an absolute further iteration). Compactness gives nearest support points; no interval filling is assumed.

Write the ball as B={x:Σ_i(x_i−c_i)²<r²}. Partition, or cover, by the 2^d coordinate orthants based at c. Choose one orthant Q with ν(B∩Q)≥2^{-d}ν(B)>0. We may take the two coordinate sides closed, since an overlap on a coordinate plane cannot invalidate this averaging assertion. For each chosen side, its intersection with the compact support of ν_i is nonempty, since the product measure of B∩Q is positive. Let p_i be the nearest support point to c_i on this side and set d_i=|p_i−c_i|≥0. For every support point x in this orthant the point p_i lies between c_i and x_i. Thus
       |x_i−c_i|=d_i+|x_i−p_i|.                              (1)

Let Δ=r²−Σ_i d_i². It is strictly positive because B∩Q has a genuine hit in the product support. For each i let w_i>0 solve w_i²+2d_i w_i=Δ. By (1), every support hit in B∩Q has |x_i−p_i|<w_i. Put
       O_i=[p_i−w_i,p_i+w_i],
       I_i=[p_i−αw_i,p_i+αw_i],   α=1/(2d).

There is no requirement that I_i be contained in the chosen side or wholly in the support. For every real x_i∈I_i, including those on the other side of c_i,
       (x_i−c_i)²≤(d_i+αw_i)²
                  ≤d_i²+α(w_i²+2d_i w_i)=d_i²+αΔ.
Adding proves that the *entire closed physical box* I=∏I_i lies strictly in B, with squared slack at least Δ/2. This is not just a label-trace inclusion.

By doubling centered at the true support point p_i,
       ν_i(I_i)≥D_i^{-ceil(log₂(2d))} ν_i(O_i).
The product O contains the chosen orthant portion of B on the support. Consequently
       ν(I)≥2^{-d}∏_i D_i^{-ceil(log₂(2d))} ν(B).            (2)

The box is robust to completely arbitrary gaps outside or inside each marginal support. Taking one global nearest support point per coordinate without first selecting the orthant would be wrong.

### A real disconnected-support obstruction to the one-global-nearest repair

In one dimension put half the measure on [-2,-1] with mass in [-1-t,-1] equal to t²/2 for 0≤t≤1, and half the measure uniformly on [1,2]. This is a compact doubling law: inside one interval the power density or constant density gives the usual doubling comparison with a constant; at scales comparable to the gap each centered support interval already has a fixed positive component mass, so the ratio is uniformly bounded. More explicitly, the power-density mass of a radius s≤1/4 centered at distance t from -1 is comparable to s·max(t,s), also at the clipped far endpoint up to fixed constants; for s≥1/4 its mass is uniformly bounded below. These estimates prove a finite doubling constant directly.

Take c=-e, r=1+2e with 0<e≤1/8. The ball contains left width 3e and right width e, total mass (9e²+e)/2. Its globally nearest support point is -1. A centered inner interval there with radius (r-|c+1|)/6=e/2 has mass e²/8. The mass ratio is e/[4(1+9e)]→0. On the chosen right orthant, however, p=1 and the inner width e/6 yields exactly 1/6 of that orthant's true mass. This pinpoints why the orthant-specific baseline in (1) is necessary; a globally nearest-point comparison would fail even for regular doubling pieces on two separated intervals.

## 2. Quantile boxes and ideal strong nets

For each marginal use its nondecreasing quantile map Q_i from (0,1) onto its support (with the usual generalized inverse convention). It pushes uniform length to ν_i, whether or not there are gaps or atoms. The inverse image of an actual closed interval I_i is an interval up to endpoint conventions, of length exactly ν_i(I_i). Interior latent values in this inverse image map into I_i. Thus (2) gives, inside the preimage of every ball, an axis box of latent volume ≥c ν(B). We can choose a latent subbox strictly inside those inverse intervals; gaps in the support and plateaus of the distribution function cause no trouble.

Fix a prime base b≥d. Every interval of length t>0 in [0,1] contains a b-adic elementary interval of length at least t/(4b) with closure inside the given interval's interior: choose elementary length s≤t/4 with s>t/(4b), then at least one whole grid cell has both endpoints strictly inside. Taking products, the latent box from (2) contains an elementary box of volume ≥c₀ ν(B), where c₀=c(4b)^{-d}. A b-adic elementary box of total depth l is specified by d base-b prefixes of lengths l_i with sum l; its volume is b^{-l}.

For a mass threshold ε, take
       m=ceil(log_b(1/(c₀ ε))).
Each heavy ball has an elementary box of total depth at most m in its latent preimage, which can be refined to total depth exactly m.

The following standard CRT construction is included to specify the actual selected points. Pick d distinct α_i∈F_b, and use every polynomial f of degree below m. The first m digits of coordinate i are the Taylor coefficients of f at α_i, from low degree to high. To make every coordinate belong to an unambiguous finer b-adic cell, append the fractional tail 1/(b+1)·b^{-m}, which is not a b-adic boundary. Prescribing prefixes of total depth m gives one polynomial, by the Chinese remainder theorem for the coprime powers (T−α_i)^{l_i}. Thus the b^m latent points hit every elementary box of depth m, exactly once. Their coordinatewise quantile images are legitimate support points, in particular inside the relevant true balls. The support point set may deduplicate images at atoms; its size does not increase. It gives O(1/ε) ideal net cost. Taking dyadic mass thresholds and cumulative unions of their nets produces a nested support purchase sequence of the same order.

## 3. Actual iid sample nets by finitely many capped profiles

It suffices to prove the stochastic statement in a coupling where the original observations are independent images of uniform latent d-vectors. This is the exact product law, and existence of actual-stock nets depends only on the resulting observed points. If the product is atomless, distinctness holds almost surely.

We use the standard relative VC fact: for every fixed offset exponent B₀ and sufficiently large C, almost surely eventually, simultaneously for all prescribed size-N blocks and all k≥C ln N,
       observed count in B≥k implies ν(B)≥k/(4N).           (3)
For completeness, the failure probability for one block and k is at most C_d N^{d+2}exp(-c_d k). If the first sample admits a counterexample ball, an independent ghost sample has at most k/2 hits in that ball with probability at least 1/2 by Markov. Condition on the pooled 2N points and randomly split into two N-samples. The number of pool traces is at most C_d N^{d+2}, by lifting balls to affine halfspaces in R^{d+1} and the VC growth bound. In any offending trace the first count is ≥k, the second ≤k/2, so the first count is at least 2/3 of all hits, whose total is ≥k. A hypergeometric tail bound is exp(-c_d k). Union bound and the factor 2 from the ghost step give the claimed inequality. Sum over k≤N and O(N^{B₀}+1) offsets and over N; choose C large. This proves (3). An arbitrary deletion cannot create a heavy ball which was not already heavy in the original sample.

Fix such an N,k and R=N/k. By (2)–(3), each actual k-heavy ball contains a latent elementary box of total depth m, where
       m=ceil(log_b(4R/c₀)),   b^m≤C_{d,ν}R.                (4)

For a positive integer step s, define the **cap profile** of a depth vector (l_1,...,l_d) with total m by
       a_i=s ceil(l_i/s).
Its sum L_a satisfies
       m≤L_a≤m+d(s−1).                                     (5)
Let A be the collection of all such profiles as the depth vector varies over the compositions of m. The number of profiles is
       |A|≤C_d(1+m/s)^{d−1}.                                (6)
Indeed, the integers a_i/s are nonnegative and their sum lies in an interval of at most d+2 consecutive integers starting at ceil(m/s). Count compositions using the binomial coefficient for each sum. Zeros are permitted.

For every cap profile a and every ideal CRT point y of depth m, take the elementary cell with coordinate depth a_i containing y_i, and designate one **actual sample label** in that cell if occupied. (The cells may be reused between profiles.) For any target elementary box of total depth m, select the cap profile obtained by rounding its own depth vector. Its unique ideal y lies in the target box, and every cap depth dominates the respective target depth. Hence that entire designated cap cell is contained in the target box by nesting of elementary intervals. An actual representative in it therefore lies in the true heavy ball, not merely near a latent center.

The total number of designated cap cells is at most b^m |A|, each of latent mass b^{-L_a}≥b^{-m-d(s−1)}. Uniform samples miss a given cell with probability at most exp(-N b^{-L_a}). More generally, a binomial lower tail shows that whenever its expected count is at least twice a given deletion budget, the cell has more labels than that budget except with probability exp(-c N b^{-L_a}). The representatives can be chosen **after** deletions.

For a fixed a>0 and k≥N^a (assume a≤1, otherwise the range is eventually empty), let
       s=max(1,floor(a log_b N/(2d))).
Equations (4)–(6) give |A|=O_{a,d,ν}(1), and for sufficiently large N,
       L_a≤(1-a/2)log_b N+O_{d,ν}(1),
so every cap cell has expected count at least c' N^{a/2}. There are only O_{a,d,ν}(N) cells per k, at most N values of k, and polynomially many offsets. A union bound with these binomial tails is summable in N, including an arbitrary fixed O(log N) erasure budget. Thus almost surely all cells needed for all the stated blocks, thresholds and deletions are occupied by surviving observations, eventually. The union of the selected representative labels has size at most
       b^m |A|=O_{a,d,ν}(R).
This proves (A). One may actually allow any deterministic erasure budget o(N^{a/2}) by the same lower-tail argument, with constants adjusted. The statement for O(log N) is sufficient here.

The use of capped profiles is crucial: requiring one sample point in each full depth-m **cube in all d coordinates** would demand N/R^d≫ln N and would only treat much larger thresholds. Rounding the target depth vectors upward by coarse steps chooses only a fixed number of profiles and moves all needed cells into the much larger-mass regime. This works for any positive polynomial exponent a, not only a>1−1/d.

For a single nested choice across this threshold window, construct the nets at dyadically decreasing thresholds, including down to N^a/2, and let the smaller-threshold set include every previous larger-threshold net. Apply (A) with, for example, a/2 to cover the rounded bottom threshold. The geometric series of their sizes remains O_{a,d,ν}(R); for intermediate k use the chosen next-lower threshold. This is an actual nested set of marked stock labels, not a changing input.

### An optional quantitative bound below polynomial windows

For k≥C₁ ln N with C₁ sufficiently large, replace the step by
       s=max(1,floor(log_b(k/(C₁ ln N))/(2d))).
Then the same proof gives, almost surely eventually uniformly over the stated blocks and thresholds (and fixed O(log N) deletions, increasing C₁ as necessary),
       τ_k ≤ C R [1 + ln(2+R)/(1+ln(k/(C₁ ln N)))]^{d−1}.  (7)
Indeed d(s−1)≤(1/2)log_b(k/(C₁ ln N)), hence each cap cell has mean at least c′ sqrt(k C₁ ln N)≥c′ C₁ ln N. The total number of profile/cell/threshold/offset choices is polynomial in N (times powers of ln N); choose C₁ large for summable error, and use (6) and s comparable with 1+ln(k/(C₁ ln N)). This bound is not claimed optimal near logarithmic thresholds. The polynomial-window result (A) is its particularly clean consequence.

## 4. Low-overlap packing at genuine logarithmic thresholds

Use (3) and elementary box selection (4), without the larger capped cells. There are exactly b^m binom(m+d−1,d−1) elementary latent boxes of total depth m. Each has mass b^{-m}≥c₀ k/(4bN) (with the trivial bounded-R case included by fixed constants). Uniform relative binomial lower tails and a union bound over all these boxes, thresholds k≥C ln N, and polynomial offsets give almost surely eventually at least c₂ k original actual labels in every such box. The same is true after a fixed O(log N) erasure budget if C is enlarged by its appropriate constant.

Assign to each actual k-heavy ball an elementary box contained in its latent preimage, by (2)–(4). All the surviving actual labels in that box belong to the actual ball. For ζ<c₂, two distinct rows assigned the same box would share more than ζk actual labels. Thus any pairwise ζk-low-overlap bank assigns at most one row per box. For bounded point-pair codegree λ, choose once two distinct actual stock labels within each elementary box (c₂ k≥2 eventually); at most λ assigned rows can contain them. The number of boxes above gives (B) and its λ version. There is no coordinate precision or radius restriction, even at k=C ln N where capped occupancy (A) need not hold.

## 5. Truly porous examples and finite mixtures

The middle-third Cantor probability law is compact, singular and atomless, supported on a set with fixed holes at every sufficiently small scale, and doubling on its support. A direct proof of doubling: choose j with 3^{-j}≤r<3^{-j+1}. The level-j cylinder containing p∈Cantor is wholly within distance r of p, has mass 2^{-j}, and the interval of radius 2r intersects at most a fixed number (e.g. 14) of the equally long, mutually interior-disjoint level-j cylinders, each of that mass. This follows simply by bounding their centers in a length O(3^{-j}) interval. Larger r is trivial. Thus the d-fold Cantor dust, intrinsically porous throughout, satisfies the hypotheses including distinctness. Its actual iid strong ball nets are linear on every polynomial threshold window, with no density of its support in the surrounding space.

For a finite mixture ν=Σ_{j=1}^q p_j ν^{(j)} of such product laws, p_j>0, one may rotate each coordinate system separately; rotation preserves true Euclidean balls. Assume the mixture itself is atomless. If ν(B)>0, some term p_j ν^{(j)}(B)≥ν(B)/q. Apply the preceding box and digital constructions to that component with latent threshold ν(B)/(q p_j). The ideal support net union has size O(q/ε) with constants depending on the fixed choices. For actual iid observations, draw an iid component index and its independent latent vector; this is an exact coupling to the mixture. A designated cap cell of component j has probability p_j b^{-L} of receiving a component-j sample, and the appropriate ideal count scale is b^m=O(1+q p_j R). If that component is eligible (the target mass threshold is ≤1), its mean actual cell occupancy is Ω_{q,ν}(k) before cap extra depths. The same cap rounding and union tail prove (A), and total component net size O_{q,ν,a}(R). In particular the argument does not assume component supports disjoint. The packing proof uses actual labels sampled from the same component's elementary box and counts its boxes; summing gives (B) with mixture-dependent constants. Small fixed probabilities p_j only alter constants, not the polynomial exponents.

If instead a probability μ is bounded above and below by positive fixed multiples of one ν (say cν≤μ≤Cν), the upper comparison gives ν(B)≥μ(B)/C. The lower comparison allows the coupling μ=cν+(1-c)ρ (if c=1 no other component), so the cap cells receive samples of ν with a fixed probability c. Thus only the designated ν labels need be considered for occupancy, while (3) applies to the true μ ball mass. The same conclusions follow even if μ is correlated; it is not assumed to be a product. All support points used by an ideal ν-net are in supp μ by the lower comparison.

## 6. Countable mixture sublog (distinct statement)

Let μ be a fixed countable mixture of atomless product laws as above. For every δ>0 choose finitely many components with total probability ≥1−δ; classify observations by their generating component in an iid coupling. Uniformly over polynomial offsets, almost surely eventually the number of tail observations in a length-N block is at most 2δN, by a binomial tail and union bound.

For a ball with ≥k surviving hits, either at least k/2 belong to the finite component bank, or at least k/2 belong to the tail stock. In the first case use the relative VC estimate on ranges of the augmented sample that require the component to be in that fixed finite list and the coordinate point to lie in B. Their trace count is at most that of ordinary balls, since component membership is a fixed filter; hence the same ghost proof applies. A finite-list component then supplies a contribution of order k/N to true ball mass in the finite bank, and the previous capped argument gives an O_{δ,a,μ}(R) actual net hitting all first-case balls. In the second case, apply the elementary constant-VC-dimension strong-net upper bound to the actual tail labels at threshold k/2, costing O((1+δR) ln(2+δR)), or zero if too few tail labels exist. It is immaterial that any mixture membership may be hidden from the observer; this is an existence theorem in an exact coupling.

For every fixed a>0, along all actual polynomial-window thresholds k≥N^a with R→∞, normalized cost by R ln R has limsup ≤C_d δ. Intersect the almost-sure events for a sequence δ↓0; obtain sublog. This does not claim a uniform O(R) constant for countably many components with arbitrarily different constants. Nor does it claim every atomless law is a countable mixture of these products.

## 7. Exact physical and digital controls

The accompanying replay is separate from the stochastic proof and uses exact integer coordinates and rational comparisons.

* A finite depth-4 Cantor support with 16 equally weighted sites in each marginal has 62,208 exact centered doubling-ratio controls (largest ratio 11/4). This discrete finite control need not itself be atomless; it verifies the orthant geometry independently.
* 420 genuine free 3D balls on its product stock, 1,720,320 actual ball-power signs (one boundary tie, treated as a miss), 385 exterior-center cases, 420 orthant-mass choices, 1,260 inner/outer marginal mass checks, and 3,360 actual box-corner strict-hit checks. A direct CRT congruence solve within the inner quantile intervals, followed by a representative in a rounded cap cell, yields 420 real Cantor points all strictly inside their intended balls, with total depth up to 12.
* 78 exact dyadic gap-law cases (e down to 2^-80) reproduce the globally-nearest inner-mass collapse and the correct right-orthant ratio 1/6.
* 224,835 cap-profile rounding checks and 585 profile-cardinality controls; eight enumerated digital banks with 107,010 per-box CRT incidence checks.
* A separate finite-grid pseudorandom latent stock of 70,000 observations exercises the actual sample occupancy rather than merely choosing ideal support points: 13 cap profiles, 1,053 requested cap cells, 910,000 grid membership checks; every cell occupied, 588 distinct actual selected quantile sample sites, and 1,215 box/representative containment checks. This is a deterministic replay control of the cap mechanism, not empirical evidence replacing the iid probability argument.

All remaining unrestricted C1/C2/C3 questions require other laws or geometry. This theorem explicitly rules out broad classes of porous product-based laws, finite mixtures and bounded correlations as a source of full-log **iid** all-polynomial-window behavior; the earlier regular-cylinder hard-law construction is not a product law and is not contradicted.
