# A full-dimensional smoothed result on the tangent-line sample

Let P be the unreplicated full site sample from note 49, N=(d+3)2^d/4. There exists η(P)>0 such that, with probability ≥1−N⁻³, independent uniform **solid 3D ball** displacements of radius η give

    τ_k(P') = O(N/k)    simultaneously for every k ≥ C log(2N).

The event can be taken common to **every** 0<η<η(P) by scaling the same draws. One may even use a different positive displacement radius for each column within this bound. All balls are allowed as tests, not only the original query roster. This is a vanishing-noise result, not an assertion that larger random displacements are harmless, nor a bound for arbitrary adversarial jitter. It removes planarity and cosphericity in the column corollary of [the localization lemma](../c1-tangent-localization/README.md). In fact with probability one no five displaced sites are cospherical at a given positive radius.

Importantly this sample is hard at small logarithmic thresholds. By shrinking η(P) if necessary we retain every prescribed strict trace. Note 49's path partition therefore gives τ_k≥N−(k−1)2^d/2, in particular Ω(N) for k≤d/4. Thus for this noisy family the location of the transition from near-total to linear-cost nets is pinned within constant factors of log N. This does not settle the free common-sample problem.

## 1. A deterministic cap condition on a single column

Normalize a column by translation and similarity to nominal sites (0,v_j), where v_j=(cos ψ_j,sin ψ_j), the complete binary angular list at level i in increasing order, of length m=2^(i−1). Its angular span is ≤2/7, distinct angles are separated by ≥h_d=1/(K8^d), and first difference at bit l gives distance between h_l and 3h_l. Write actual points as

    (0,v_j) + ε Z_j,    ||Z_j||≤1,    0<ε≤h_d²/(1024 N⁴).

The only noise statistics needed are the projected residuals r_j=(Z_{j,x}, Z_{j,⊥}·v_j) in the closed unit disk. For a unit vector u∈R² write cap(u,h)={r: 1−u·r<h}. Assume for absolute B≥1, H≥1 that on every aligned dyadic angular rank block I of length L and every 0<h≤1,

    # {j∈I : r_j∈cap(u,h)} ≤ B(L h² + H);
    if L h² ≥ B H, at least one such j exists.                              (1)

Then for every s≥C_B H the displaced column has τ_s=O_B(m/s). It suffices to prove this for s≤m. This is a deterministic restriction: a large local excess at threshold s requires either cap overcrowding or holes at scales H proportional to s; mere smallness of the displacements is not a substitute for (1).

## 2. Exact powers and angular concentration

Use a ball of radius ρ centered at (c,b) with b∈R². Put D=√(1+c²), M=||b||/D. Its interior test after division by 2εD is exactly

    F_j + u·r_j + E_j > 0,
    F_j=(ρ²−D²−||b||²+2 b·v_j)/(2εD),
    u=(c,−1)/D,        E_j=b·Z_{j,⊥}/D−ε||Z_j||²/(2D).

In particular |E_j|≤M+ε/2. If M≥N⁻³, uncertain indices |F_j|≤1+M+ε/2 occupy at most two positions: the cosine band has width ≤2ε(1+M+ε/2)/M<h_d²/8. On either monotone part of the cosine, distinct positions have projection gap ≥1−cos h_d≥h_d²/8. The remaining sure hits form at most two rank intervals, so choosing every floor(s/4)-th rank suffices in this case for s≥8.

Now M<N⁻³ and |E_j|≤e:=2N⁻³. Put f_j=1+F_j and A=max f_j. Necessarily A>−e if hit. Let W be the list f_j>−e. Writing a=min(1,A+e), all hits have r_j∈cap(u,A+e). For A+e≥1 simply bound their count by |W|. Otherwise W consists of at most two rank intervals; each interval of length l is covered by at most two aligned dyadic blocks each of size <2l, by rounding its length up to a power of two. By (1) there is a constant B' depending only on B such that

    s ≤ B' (|W| a² + H).

For s≥2B'H this implies |W| a²≥s/(2B'), and a≥8e for all sufficiently large N (small N are absorbed by increasing C_B).

There is a contiguous aligned dyadic block I of length L≥c₀|W| throughout which f_j≥a/2. Here is the digit argument in detail. The constant case is immediate. Otherwise F_j=constant+q cos(ψ_j−φ), q>0. Let D₀ be the nearest circular distance to φ on the list. W requires a cosine decrease from the discrete maximum of <(A+e)/q. Reducing this allowed decrease to one fourth retains a constant fraction of W. Indeed let Δ be the distance increment to reach the original decrease, capped at π−D₀. For 0≤z≤π−D₀,

    cos D₀−cos(D₀+z) ≍ z(min(D₀,π−D₀)+z)

by the product of sines. Thus points within a sufficiently small constant times Δ of one maximizing angle qualify at the reduced allowance. The outer W lies in at most two circular intervals of length Δ. Their count is at most a constant times the centered count: at most O(1) initial bits separate the necessary common prefix for length Δ (h_l>Δ) and the sufficient prefix for the centered interval (3h_l greater than its radius), since h_l shrinks by eight. Split at an angular cut if necessary. A singleton or zero available increment is immediate. The reduced list satisfies f_j≥3(A+e)/4−e≥a/2 and splits into at most two rank intervals. Take an aligned dyadic subinterval of length at least a quarter of the longer interval. This gives I as asserted.

## 3. A sparse choice of actual labels

For some absolute γ=γ(B)∈(0,1], the preceding block has L a²≥γs. On **every** aligned dyadic block of length L≥γs choose the depth

    h=(γs/L)^(1/2)/4 ≤ 1/4.

For a block arising in §2 one has h≤a/4, so every residual in cap(u,h) is an actual hit on the block even after the E_j error. We need only O(h^−1/2) labels to hit all directions simultaneously. Cover the unit circle by a list of that size within Euclidean distance √h/4. For each listed direction v, select one label of the block in cap(v,h/8); it exists by (1), since L(h/8)²=γs/1024≥B H on increasing C_B. It belongs to cap(u,h) whenever ||u−v||≤√h/4, because ||r−v||≤√(2(1−v·r)) and

    1−u·r ≤ (1−v·r) + ||u−v||²/2 + ||u−v|| ||r−v||.

Summing over all eligible dyadic lengths costs

    O_B( Σ_L (m/L)(L/s)^(1/4) ) = O_B(m/s).

The selected points need not depend on the amplitude ε. This proves the deterministic result.

## 4. Why the condition holds and how it transfers

For independent uniform Z_j in the solid unit ball, the cap probability is h²(3−h)/4 for 0<h≤1, by integrating circular slices. For clarity the event is simultaneous over a continuum. Use dyadic h₀ from 1 down to the first value ≤N⁻¹ and direction lists of spacing at most h₀/8 in Euclidean distance. There are O(N) directions summed over depths and O(N) aligned blocks over all columns. At every such pair of block and direction inspect caps of depths h₀/4 and min(1,2h₀). By the binomial Chernoff bound, except with probability ≤N⁻³ in total, each count is at most a constant times its expectation plus H, and nonzero if its expectation ≥H, with H=C log(2N) for a sufficiently large absolute C. Indeed the empty probability is ≤exp(−H) there and the probability of count ≥4 times its mean plus H is ≤exp(−H) by the exponential moment at one. The argument also allows independent nonidentical distributions with densities between two fixed positive multiples of the uniform density, changing constants.

For h₀/2<h≤h₀, approximate u by a listed v at depth h₀. The smaller inspected cap is contained in cap(u,h), and the larger contains it when 2h₀≤1. Otherwise h>1/2 and use the entire block for the upper bound. This proves (1) with absolute constants; depths below the finest scale need only its upper bound, since L h²≤1. All estimates are independent of the nominal angles and of the column radii.

In the original coordinates, choose η(P) below the localization lemma's tolerance, the strict-trace tolerance and the minimum over interior columns of their nominal transverse radius times h_d²/(1024 N⁴). The localization lemma with w=1 reduces the cost, beyond O(N/k), to the sum of column nets at s=ceil(k/8). These cost O(N/k) altogether because columns are disjoint. This proves the claim. The comparison uses arbitrary ball traces on fixed finite displacements, not an asymptotic approximation that discards near ties.

## 5. Explicit deterministic, nonplanar columns at every threshold

One can enforce (1) with H=1. On a column of size m=2^t, identify the bits of the angular rank with the low-to-high coefficient list of a binary polynomial of degree <t. Let p_j be the binary fraction with reversed bits and q_j that with the coefficients in increasing order after translating the variable by one. Allow each fraction to vary independently anywhere in the interior of its dyadic cell of length 1/m. Define

    r_j=(1−q_j^(2/3))(cos(2πp_j),sin(2πp_j)).

Choose the tangential component of Z_j arbitrarily in the remaining open interval allowed by ||Z_j||<1. This leaves three open parameters per site; no common plane or sphere is required.

On every aligned angular block of length L=2^l the pairs (p_j,q_j) have exactly one entry per dyadic rectangle of area 1/L. Indeed the rank prefix fixes t−l low coefficients, while the two other prefixes of lengths b,c with b+c=l fix b high coefficients and c translated low coefficients. For the homogeneous system the polynomial is divisible by X^(t−l)(X+1)^c and has degree <t−b, hence is zero. This proves the assertion by dimension.

Write u at phase p₀ in turns and use circular distance on the first parameter. A cap of depth h contains the rectangle

    |p−p₀|≤√h/16,     q≤(h/4)^(3/2),

and is contained in

    |p−p₀|≤√h,        q≤h^(3/2).

Indeed the inner loss is bounded by q^(2/3)+2π²|p−p₀|²<h. For the outer bound the radial loss is at least q^(2/3), and when h<1 a cap hit has positive cosine, so its loss is also at least 1−cos(2π(p−p₀))≥8|p−p₀|². For h=1 the angular bound is automatic. Splitting around the cut and taking dyadic subintervals, the inner rectangle contains a dyadic rectangle of area ≥c h² for absolute c>0, hence is nonempty when Lh²≥1/c. For the outer rectangle round both coordinate lengths up to dyadic lengths, covering by O(1) dyadic boxes of area O(h²); each has count at most max(1,L times its area), by nesting or subdividing into boxes of area 1/L. Thus (1) holds with absolute constants. The column itself has linear nets at **all** thresholds, taking the whole column for s<C_B. The global conclusion still starts only at C log(2N) because of the original table.

The accompanying replay checks finite prefix bijections, endpoint constants, exact cap-probability polynomials and the directional approximation budget. It does not sample any displacements to infer the theorem.
