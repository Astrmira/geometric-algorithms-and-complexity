# A5: odd multipartite optimizer-preserving maximum margin needs only Θ(m+log r) dimensions

## Strengthening of the finite-maximum theorem

Use the fixed normalized angular threshold a∈(0,1) and full optimizer-set preservation of A5-optimizer-multipartite-max-margin. The groups have equal size m≥3 and odd number r≥3. Reference integer optima are precisely the mixed pairs and the unique LP optimizer is uniform. The exact attainable maximum common normalized angular margin is γ=γO, the smaller positive root from
    W T=(a+γ)^2,
    W=(1+a)/2−3γ/2+2γ/m,
    T=a−γ+(1−a+γ)/m.
There is exactly one unpaired group and P=(r−1)/2 paired components at this maximum. Here W denotes the squared norm of a paired component mean (not the LP value). The earlier proof characterized equality, with lower dimension 2m and upper dimension (P+1)m for odd r. We now determine its sharp growth order:

    The minimum ambient dimension to attain this EXACT maximum margin
       is Θ_a(m+log r) for every fixed a∈(0,1), uniformly m≥3 and odd r≥3.

The upper has an absolute big-O constant uniform over all a∈(0,1); the lower is also uniform for a≥1/2 (the Euclidean and fixed hyperbolic-shell thresholds). In contrast the even-r≥4 exact-maximum dimension remains exactly 1+(r/2)m. This is about ATTAINING the finite optimum γO, not approaching a smaller constant margin or preserving only strict signs. It does not close the exact dimension integer for each odd r>3; r=3 is already exactly 2m.

## 1. Equality structure and the uniform residual slack

From the prior equality proof, the unpaired group's mean is sqrt(T)w and its centered simplex residual spans an (m−1)-dimensional space perpendicular to w. Every paired component has mean sqrt(W)w and its residuals are
    R_{g,±,i}=±h_g+u_{g,i},
where
    ||h_g||²=H=(1−a−γ)/2,
    ||u_{g,i}||²=U=2γ(m−1)/m,
and u_{g,i} is a centered regular simplex, perpendicular to h_g. This gives an m-dimensional residual space for each paired component. All paired residual spaces are perpendicular to w and to the unpaired residual space; their mutual cross-component orientations remain free. Every residual vector has squared norm H+U=1−W. To keep the exact maximum margin, every actual cross-component residual dot need only be ≥−Δ, where
    Δ=W−(a+γ)>0.
Positivity follows from γ being strictly below the even-r maximum.

We first show an absolute uniform slack fraction
    Δ/(1−W) ≥1/11
for all a∈(0,1), m≥3. Set e=1−a, x=1/m∈(0,1/3], t=γ/e. Then write
    W=1−e A,   A=1/2+(3/2−2x)t,
    T=1−e B,   B=(1−x)(1+t),
    a+γ=1−e C, C=1−t.
The defining equality and arithmetic-geometric mean give W+T≥2(a+γ), so A+B≤2C. Thus
    t≤(1+2x)/(9−6x).
The residual slack fraction is
    (C−A)/A=[1/2−(5/2−2x)t]/[1/2+(3/2−2x)t],
which decreases with t. Substituting the preceding upper bound yields
    Δ/(1−W) ≥ (1−2x)/(3+2x) ≥1/11 .
This is stronger than continuity at each fixed threshold and lets the upper dimension constant be absolute, even near a→1.

## 2. Lower dimension: pair-component axis code

Average all true across-component comparisons between components g,h for fixed sign ± in each, varying i,j over both centered simplices. The residual averages are ±h_g and ±h_h. Every such actual comparison is ≥a+γ, thus both possible signs of h_g·h_h are at least −Δ. Consequently
    |h_g·h_h|≤Δ.
The unit vectors h_g/sqrt(H), one per component, form an absolute-dot code with threshold τ=Δ/H. Moreover
    H−Δ=2(1−x)γ>0,
so τ<1. We need this quantitatively away from one as m grows at fixed a. The finite exact margin root γ is at least its m→infinity limit g∞, because W,T both no smaller at finite m for fixed γ, and the unique root increases as their product increases. Here g∞ is the smaller root of
    g∞²−(1+8a)g∞+a(1−a)=0,
so g∞/(1−a)=a/(1+8a−g∞)≥a/(1+8a)>0. Therefore
    τ=1−4(1−x)t/(1−t)
is at most a constant τ_a<1 uniformly in m, using 1−x≥2/3 and t≥a/(1+8a). For a≥1/2, t≥1/10 and hence τ≤1−8/27=19/27, a universal absolute separation bound.

Let p=d−m be the dimension available after removing the common w-axis and the unpaired simplex span. Each individual paired residual space already needs rank m, so p≥m. The P unit h directions in that space are separated by at least sqrt(2−2τ_a)>0, and disjoint Euclidean balls give p≥c_a log P. Thus d=m+p≥Ω_a(m+log r). This lower uses the equality structure specific to the maximal γO, not merely distinct labels at positive margin. If a≥1/2, its constant can be chosen independent of a.

## 3. Upper dimension by rational orthogonal Walsh embeddings

Use a common p-dimensional residual space in addition to the common axis and the unpaired simplex space (total m+p). A fixed paired template can be represented in R^(m+1) as follows: take h along coordinate 0 with norm sqrt(H); take
    u_i=sqrt(U m/(m−1)) (e_i−1/m*1)   in coordinates 1,...,m.
This has the actual required centered simplex Gram matrix. Its span with h has rank m; the extra ambient coordinate merely permits a convenient exact expression. For every template residual x=±h+u_i,
    ||x||_1=√H + 2√(U(m−1)/m) ≤√5 √(H+U)=√5√(1−W),
by Cauchy–Schwarz. Extend the template by zeros to any p≥m+1.

Pick p a power of four, and let F_p be a normalized real Walsh-Hadamard matrix of dimension p (entries ±1/sqrt(p), hence rational, orthogonal). For each component g choose a diagonal sign matrix D_g independently, with independent uniform signs. Embed its paired template by the true rational orthogonal transformation O_g=D_g F_p. For g≠h the cross-coordinate matrix
    O_g^T O_h = F_p^T D_g D_h F_p
has each entry distributed as the average of p independent Rademacher signs (for that fixed pair of groups and fixed two column indices). Thus
    Pr(|entry|>1/64) ≤ 2 exp(−p/(2·64²))
by the elementary exponential Markov bound/cosh(t)≤exp(t²/2). A union bound over all group pairs and all entries among the first (m+1) coordinates is sufficient; choosing
    p=O(m+log(rm))
with a sufficiently large absolute constant and rounding up to a power of four makes the probability of any bad entry less than one. Therefore actual finite sign masks exist with every needed cross entry bounded by 1/64. This is an exact rational orthogonal construction, not a claim that numerical rotations preserve equality.

For any two residual labels from distinct components the resulting dot is bounded in magnitude by
    ||x||_1 ||y||_1 /64 ≤ (5/64)(1−W) < Δ,
where the last strict inequality is §1's 1/11 bound. Thus all such actual cross-component comparisons have dot >W−Δ=a+γ, preserving the EXACT maximal common margin. Within components the orthogonal embedding changes no dot at all, so all previous equalities for matched/nonmatched, internal cliques and unit norms remain exact. The unpaired centered simplex lies in its disjoint (m−1)-space and cross paired/unpaired dot stays sqrt(W T)=a+γ exactly. Common mean axis is independent. Hence the full required optimizer-preserving graph has exactly its maximal margin γO. The total dimension m+p=O(m+log r) uniformly in a∈(0,1). This is an existence argument with explicit rational finite orthogonal choices; exhaustive search of the finite sign masks would find one but no efficient search bound is claimed.

## 4. Independent exact physical controls using smaller Walsh-mask witnesses

Run:
    node A5-optimizer-odd-max-dimension-replay.js

The replay uses p=4096 as a fixed exact control space and constructs deterministic rational orthogonal matrices O_g with binary quadratic masks rather than relying on a random trial. The index space consists of pairs (x,y) of six-bit vectors. For component g use mask (-1)^parity(x & gf(g,y)), with gf multiplication in the bit polynomial field reduced by x^6+x+1. For distinct masks the difference is a nonzero multiplier; the checker explicitly verifies its bijectivity on the six-bit field for every multiplier used. Summing over x leaves one term for every Walsh character, so the exact cross Walsh coefficient magnitude is sqrt(p)=64. The replay independently fast-Walsh-transforms all 15 possible nonzero mask differences, verifying all 61,440 coefficients have that magnitude; actual normalized cross entries are ±1/64.

For each finite bank, the exact quadratic-root interval for γO and rational interval bounds on sqrt(H U m/(m−1)) certify every actual residual dot across components strictly exceeds −Δ. The residual formula is evaluated from real rational orthogonal matrix entries and the explicit algebraic template, not assigned from a graph. Banks vary m=3,6,11; P=2,5,9; a=1/10,1/2,99/100. All 27 actual geometry banks pass 93,624 residual cross comparisons in exact arithmetic. The fixed p in this control is not asserted optimal or asymptotically additive; the general probabilistic mask-counting argument proves the O(m+log r) existence and the code verifies the concrete same geometry mechanism at exact maximal margin.

This supplement strengthens only the odd-r attaining-dimension theorem of A5-optimizer-multipartite-max-margin: sharp order for every fixed threshold, uniform upper constant, while the exact finite minimum for odd r>3 remains open. The even and r2 exact maximal-margin dimensions, the optimizer-preserving strict-sign parity formula, and all full-table dimension/margin results retain their separate scopes.
