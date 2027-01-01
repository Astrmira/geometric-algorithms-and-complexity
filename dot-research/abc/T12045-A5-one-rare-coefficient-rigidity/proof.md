# Exact reciprocal coefficient and spectral rigidity with one rare type, arbitrary low types and clean primaries

This is a substantial upper theorem beyond the previously exact two-type model. It permits arbitrary low type count/margins, arbitrary primary row grouping and actual deviations, and arbitrary physical tail fragmentation/mixing. It resolves both the exact leading coefficient and the proposed two-scale/spectral rigidity within a broad, explicitly stated one-rare clean-primary class. The fully unrestricted coefficient conjecture still remains open, since neither clean primaries nor one rare type have been established for all actual optimizers.

Fix q≥1,n≥2,a0=1/n,C0=a0(1−a0),c=2a0(n−1). Let

    t*=(sqrt((2n−1)²+8)−(2n−1))/4,
    D*=(1−t*)/(2n),   H*=sqrt(C0(1−t*²)),
    P*=(1−D*)/H*,    L*=(1−D*)H*.

Consider any sequence of actual dominated-fair competitors at full means q+a0+δ, δ↓0, under the architecture of section 1. Then

    limsup [e−a0²]/δ^(3/2) ≤ L*.

The earlier generalized three-type construction gives exactly this coefficient as supremal liminf within the class (low margins Oδ and only one rare high), so the coefficient is sharp here. Since the uniform Euclidean baseline differs from a0² by Oδ², this is also the sharp leading gap coefficient.

Moreover every sequence achieving normalized gain L* in this class necessarily has the precise two-atom margin-budget limiting spectrum and saturates the aggregate 2×2 spectral slack block, with additional physical interaction/tail rigidity detailed in section 6.

## 1. Precise architecture, allowing arbitrary low types and arrangements

For every fixed δ, in every actual bank table:

- Each column has q dedicated pure unit rows and exactly one residual primary (one cell of nonnegative mass z). Every primary row consists of exactly n residual primaries from distinct columns, summing to1, without other entries. Thus the number of primary rows is exactly T/n. Near the relevant regime the primaries are automatically positive, so allowing formal zero values is harmless.
- All residual leftover column mass after its primary is allocated in separate physical tail rows, completely arbitrarily across rows and types. There are δT such rows, all sum1. Tail fragmentation degree unbounded.
- All columns retain their fixed type margins q+a0+d_i and actual full type-average common raw energy q+e, with the same true covariance cap as the unrestricted invariant. Primary roles and deviations may differ arbitrarily between columns and among bank variants; no fixed grouping or pair pattern presumed.
- Exactly one type H is distinguished as potentially rare, with margin excess d_H and proportion p. Every OTHER (low) type has nonnegative excess d_i, and its maximum d_max over the low types satisfies d_max=o(sqrt δ) along the sequence. There is no fixed bound on the number of low types, and their proportions may tend to zero. The H scaling is not assumed; it is derived for any nonvanishing coefficient sequence.

All claims apply to exact limiting bank mixtures of such actual arrays; per-column rounding and finite counts can be handled by taking their defining table-size limit for each fixed δ before sending δ→0. The q pure rows are a genuine architecture assumption for this theorem, not presumed true of all global optimizers.

For e≥a0² all excess d_i≥0 are forced by the actual single-column cap even if not assumed. If e<a0² then its contribution to an upper on normalized positive gain is trivial.

## 2. Nonzero coefficient forces one mesoscopic reservoir

It suffices to consider a subsequence with (e−a0²)/δ^(3/2)→g>0 (finite by the previous true global sharp upper). The arbitrary-type margin-spectrum theorem (reciprocal-near-optimal-margin-spectrum-structure.md) says that for any such sequence its margin-budget measures must have a nonzero finite positive scaled band, and positive budget below every positive cutoff. In the present class, all LOW margin scales d_i/sqrt δ uniformly tend to zero. Only the single H type can supply a positive finite band. Therefore after subsequence,

    d_H/sqrt δ→H>0,    p/sqrt δ→P>0,
    m_L/δ→D>0,        D+P H=1,

where m_L=Σ_low π_i d_i. Indeed its scaled margin location must stay in a fixed bounded-positive interval along a nonzero-coefficient subsequence (otherwise a further weak limit would have support only at 0,∞). Its total budget p d_H/δ must stay bounded below there. Compactness gives H and this budget limit, hence P. The smaller-scale support condition then enforces D>0. In particular p=Θ(sqrt δ), d_H=Θ(sqrt δ) and d_max=o(sqrt δ). These scaling statements are forced, not additional assumptions in the upper.

Every residual primary z obeys z≤a0+d_i. Since each primary row has exactly n such masses summing to1, for all columns its deviation x=z−a0 satisfies

    −(n−1) max(d_H,d_max)≤x≤max(d_H,d_max).

Thus uniformly all actual primary masses are a0+O(sqrt δ), bounded below by a0/2 for δ small. Its leftover tail mass is W=d_i−x≥0.

## 3. Aggregate physical energy asymptotics without prescribed primary pairing

Write gδ=e−a0². For this section every sum of column or row quantities is normalized by T and averaged over the actual prescribed bank. We omit the factors for readability; all bounds are on normalized actual mass/energy. Errors are uniform over row arrangement, finite type count and width.

### 3.1. High-containing rows have controlled low margin budget

Apply the previously proved disjoint-score bilinear physical interaction bound from reciprocal-near-optimal-margin-spectrum-structure.md:

    Mix(v,w)≤2 M(v)M(w)/(q+a),

with v_i=d_i on low types and 0 on H, and w_i=1 on H and 0 on low. Here M(v)=O_(q,n)(m_L)=Oδ, M(w)=p(q+a0+d_H)=O(sqrt δ). Thus Mix=O(δ^(3/2)).

Any primary row with H contains high mass≥a0/2; each actual low primary therein has mass≥a0/2. Consequently the sum D_HL of low margin excess d_i over ALL low primaries on high-containing rows is O(δ^(3/2)), via this same physical mixed-row product. In particular the total positive low deviations X_+ on these rows, bounded by d_i per primary, obey X_+≤D_HL=O(δ^(3/2)). This includes rows with more than one H primary, and makes no random pairing assumption.

### 3.2. Low-only primaries and low tails on such columns are lower order

On any primary row containing only low types, deviations sum exactly zero; positives≤d_max, and the absolute value of every negative≤(n−1)d_max. As in the earlier squared-row estimate, its total squared deviation is≤(n+1)d_max times the sum of its positive deviations. Hence the sum of all such square deviations is O(d_max m_L)=o(δ^(3/2)).

For each low column on these low-only primary rows, W=d_i−x≤n d_max. Its actual tail square total is at most W²≤n d_max W (no restriction on where its fragments appear). Across these columns the total W equals sum d_i, because the deviations on each low-only row cancel. Thus their entire tail raw square energy is also o(δ^(3/2)).

### 3.3. Significant negative low shifts cannot hide in mixed rows

For low columns whose primary occurs on a high-containing row, let X_- be the normalized sum of negative deviation magnitudes. Each |x| and W=d_i−x is O(sqrt δ). Thus their total primary squared deviations plus raw tail square energies is at most

    O(sqrt δ) (D_HL+X_++X_-),

by x²≤max|x|·|x| and W²≤max W·W. Summing ALL low column energies above a0², exact low-only row deviation cancellation gives

    (1−p) gδ = 2a0 (X_+−X_-)
                  + total low primary square deviations + total low raw tail squares.

The low-only square/tail terms are o(δ^(3/2)), and X_+,D_HL=O(δ^(3/2)). Since the left side is nonnegative,

    0 ≤ (2a0+O(sqrt δ)) X_+ − (2a0−O(sqrt δ)) X_-
            +o(δ^(3/2))+O(sqrt δ)D_HL.

For small δ the coefficient on X_- is negative uniformly away from zero. It follows X_-=O(δ^(3/2)), so ALL low primary square deviations and low raw tail energies together are in fact o(δ^(3/2)). Therefore the leading low gain is exactly linear energy transport:

    (1−p) gδ = 2a0 Σ_(all low primaries) x + o(δ^(3/2)).     (LowLinear)

Here the sum on low-only rows is zero, so only high-containing rows matter. This conclusion uses actual positive/negative deviations and exact row sums, not a presumption of small negative shifts.

### 3.4. High primary square deviations also disappear, and tail raw energy finances the gain

For high indicator w, true Cross(w)≤M(w)²/(q+a)=Oδ. Every primary row containing at least two high primaries contributes at least a fixed positive amount to that interaction (each actual primary mass≥a0/2). Thus such rows have normalized count Oδ. Their total high primary squared deviations are O(δ²), because each squared deviation Oδ.

On a row with exactly one H primary, its deviation is negative the sum of low deviations. Across these rows the total absolute high deviation is O(X_++X_-)=O(δ^(3/2)). Its squared sum ≤O(sqrt δ) times this, hence Oδ². Therefore the total actual high primary squared deviations is Oδ².

Every primary row has zero total deviation. Using LowLinear,

    2a0 Σ_H x = −(1−p)gδ + o(δ^(3/2)).

Let S_H denote actual normalized total high-tail raw square energy. Exact high type fairness now gives

    p gδ=2a0 Σ_H x+Σ_H x²+S_H
         =−(1−p)gδ+S_H+o(δ^(3/2)),
    gδ=S_H+o(δ^(3/2)).                                  (TailEnergy)

And by actual individual leftover masses W=d_H−x,

    S_H≤Σ_H W²=p d_H²−2d_H Σ_H x+Σ_H x²
                   =p d_H²+O(δ²)+o(δ^(3/2)).

Thus

    g≤P H².                                              (TailBound)

This identity is a genuine physical first-order transfer law across arbitrary primary configurations, including high–high rows. In the one-rare class such rows cannot make leading new energy: they merely carry negligible square deviations and conserve the aggregate high linear deviation.

## 4. Sharp aggregate covariance cross/variance trade-off

For any actual type score, write F for the true symmetric covariance deficit of the bank, so F≽0. Let w denote high indicator. Its full margin mass is M(w)=p(q+a0+d_H). The high type raw tail energy is S_H=O(δ^(3/2)) by above. Its total actual high tail MASS is

    M_tail,H=p d_H−Σ_H x=p d_H+O(δ^(3/2)).

All those physical tails are in exactly δT separate rows. Cauchy–Schwarz gives their normalized high-type row-mass-square sum B_tail,H obeying

    B_tail,H ≥ M_tail,H²/δ.

The main-row high-type Gram consists of its actual primary raw squares plus nonnegative high–high primary interaction J_H. Subtract the fair diagonal from the full covariance comparator; equivalently direct expansion using q pure rows gives

    wᵀFw = p² C_HH + S_H−B_tail,H−J_H,
    C_HH=(q+a0+d_H)²/(q+a0+δ)−q−e → C0.

The limit is uniform in fixed or varying integer q≥1 by the exact identity used in prior packets. Since S_H=oδ, dividing by δ and using Jensen yields

    0≤limsup (wᵀFw)/δ ≤ P²(C0−H²).                      (HighVariance)

Consequently H²≤C0.

Next define v_i=d_i/δ on low types, and 0 on H. This score may grow with changing low type distributions; all calculations below retain its exact physical diagonal subtraction and nonnegative cross terms. Its mean ∑π_i v_i=m_L/δ→D, and

    M(v)=(q+a0)m_L/δ + Σ_low π_i d_i²/δ,
    Σ_low π_i d_i²/δ ≤ d_max m_L/δ=o(1).

For fixed q, the standard covariance deficit expression, cancelling the exact fair diagonal, gives

    0≤vᵀFv = M(v)²/μ−(q+e)(∑π_i v_i)²−Cross(v)
             ≤ C0 D²+o(1),                            (LowVariance)

where Cross(v) is nonnegative actual distinct-column row interaction. This uses no bound on individual v_i except the displayed weighted second moment.

Because v,w have disjoint types, their off-diagonal deficit equals

    vᵀFw = M(v) M(w)/μ−(q+e)(m_L/δ)p−B_vw,

where B_vw is actual mixed row product. The first two terms combined, divided by sqrt δ, tend to C0 P D. PSD Cauchy–Schwarz and the previous bounds imply

    limsup B_vw/sqrt δ ≤ C0 P D [1+sqrt(1−H²/C0)].       (MixedUpper)

For a matching LOWER on actual B_vw, focus only on main primary rows containing H. Each such row has total actual high mass≥a0−O(sqrt δ), and each low primary on it has actual mass≥a0−O(sqrt δ). Thus their product gives

    B_vw ≥ [a0²−O(sqrt δ)] (D_HL/δ),

because v_i=d_i/δ. All omitted physical row products, including tails, are nonnegative. The low linear shift obeys Σ x≤D_HL there, since each x≤d_i. By LowLinear,

    liminf B_vw/sqrt δ ≥ a0² g/(2a0)=a0 g/2.

Combine with MixedUpper, using 2 C0/a0=2(1−a0)=c, to obtain

    g≤c P D [1+sqrt(1−H²/C0)].                          (NeighborBound)

This is the exact aggregate spectral preference bound. The derivation applies to arbitrarily many low types and arbitrary actual primary pairing, including multiple rare columns per row; no designated special low type or absence of same-type interactions needed.

## 5. Optimize and obtain the sharp coefficient

From TailBound, NeighborBound and mass budget,

    g≤P min{H², c D(1+t)},     t=sqrt(1−H²/C0)∈[0,1],
    D+P H=1, H>0.

For fixed H (hence t), substitute P=(1−D)/H. The first branch (1−D)H is strictly decreasing in D. The second branch c(1+t)(1−D)D/H is increasing over D≤1/2. Their crossover occurs at

    D0=H²/[c(1+t)] = C0(1−t)/c=(1−t)/(2n)≤1/4.

For D≤D0 the second is the smaller branch, and increasing; for D≥D0 the first is smaller, and decreasing. Hence the maximum over allowed D is exactly

    (1−D0) H = [1−(1−t)/(2n)] sqrt(C0(1−t²)).

Its unique maximum over t∈[0,1] is L*, with t* stated above, by the elementary derivative sign 1−(2n−1)t−2t². This proves the asserted architecture upper for every positive-gain subsequence. The prior actual three-type construction fits this broader class (one rare H, low d_i=Oδ, n primaries and separate tails), and its coefficient lower attains the supremum L*. The uniform E baseline error Oδ² is negligible.

## 6. Exact rigidity at equality within this broader class

Suppose gδ/δ^(3/2)→L*. Every subsequence with scaling limits as above must achieve equality through the scalar optimization of section 5. The maximizers there are unique, since t*∈(0,1) and the two D branches meet at a strictly increasing/decreasing crossover. Thus necessarily

    H→H*,    m_L/δ→D*,    p/sqrt δ→P*.

All other scaled low margin locations tend to zero by the assumed maximum condition. This proves the actual margin-budget weak law

    ν_δ ⇒ D* pointmass(0)+(1−D*) pointmass(H*),

throughout this class, and not just along a nominated construction.

Moreover TailBound and NeighborBound both saturate. Denote D*,P*,t* by D,P,t in the following formulas. Since g=c P D(1+t), the lower B_vw/sqrt δ≥a0 g/2 equals C0 P D(1+t), matching MixedUpper. The cross deficit therefore tends to −C0 P D t after dividing by sqrt δ. The individual diagonal upper bounds and PSD Cauchy–Schwarz must also saturate (all constants positive, t>0). Hence

    vᵀFv → C0 D²,
    wᵀFw/δ → C0 P² t²,
    vᵀFw/sqrt δ → −C0 P D t.

This is the predicted rank-one aggregate spectral slack matrix. Concrete physical consequences follow from the exact identities:

- LowVariance gives Cross(v)→0. Thus weighted low-excess distinct-column interaction vanishes in the leading scale, even if the actual low types themselves are heterogeneous.
- HighVariance equality means B_tail,H/δ−(M_tail,H/δ)²→0 and J_H/δ→0, since both the Jensen gap and the main high–high interaction are nonnegative and the other terms tend to their exact upper. The first is precisely the vanishing variance of the aggregate high mass over actual tail rows (normalized by the tail-row count). The second implies the normalized number of primary rows with at least two H columns is oδ.
- TailEnergy and TailBound saturation give actual high tail raw square energy S_H/δ^(3/2)→P H² and Σ_H W²/δ^(3/2)→P H². Hence the physical tail square-packing loss Σ_H (W²−sum of actual tail-cell squares) is o(δ^(3/2)). This is a genuine aggregate sharp-mass concentration law, NOT a claim that every tail must be unsplit.

All limit statements are independent of how many low types are used, and use exactly the true physical fair and covariance constraints. Conjecture I and II (plus optional aggregate spectral rigidity) are therefore resolved in this substantially broadened architecture, not for unrestricted competitors.

## 7. Remaining structural obstruction

The proof isolates the hard next mechanism: multiple mesoscopic high types with differing h_i can transfer Oδ^(3/2) energy among themselves via Oδ rare high–high primary rows. For one high type those internal transfers cancel in its aggregate high energy and the single Jensen bound is exact. Several high types may retain nonuniform tail margins and use a coupled covariance matrix, not just one scalar capacity. Similarly nonpure primary geometry or a margin hierarchy without a single finite-scale rare type is excluded from the current architecture. These are real unresolved routes for the original unrestricted coefficient conjecture, not hidden assumptions in the theorem above.
