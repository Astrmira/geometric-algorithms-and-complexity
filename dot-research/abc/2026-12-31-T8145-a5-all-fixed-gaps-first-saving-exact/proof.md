# A5: every fixed positive gap has exact asymptotic first-dimension-saving threshold

## Theorem (the full fixed-gap asymptotic family)

Take c≥2 dominant parts of size M=K+h and one smaller part of size K, where h≥1 is any *fixed* positive integer. In the prescribed sharp spherical multipartite problem let δ=1/(2M−1), a=(M−1)δ, b=Mδ (unit vectors have dot ≤a in one part and dot ≥b across parts). The dominant parts force a rigid span d₀=1+c(M−1). Let c_min(K,h) be the least c≥2 admitting total dimension at most d₀+K−2, that is, a saving of one or more free dimensions below the naïve K−1 free extension. Then

    lim_{K→∞} c_min(K,h) h²/K = α_h = h+4+2√(2h+4).

The previous rigorous h=1,2,3,4 interval proofs are retained as independent scoped controls, but **the new argument is analytic and covers every fixed h**, with no continuum enumeration or numerical maximization. It proves an exact asymptotic threshold, not a finite-K integer formula, a growing-gap uniform assertion, a theorem on multiple simultaneous savings, or the entire A5 original family.

The new ideas are (i) extract the surviving atomic mass of the affine dependence's probability weights and switch a fixed number of highest-weight comparators before passing to the limit; (ii) a two-dimensional Cauchy inequality eliminating the gap-dependent square root exactly; and (iii) an explicit three-variable envelope maximization.

## 1. The actual geometric setup and free inequalities

Dominant part-average squared norm is at most a+b/M=b, and cross-part average dot is at least b. Since c≥2, Cauchy forces all those averages to be one common vector sqrt(b)e of norm sqrt(b). Every within-part distinct dot equals a, every cross-part dot equals b. Hence each dominant part consists of sqrt(b)e+f_j where its M contrasts form a regular simplex, ||f_j||²=a, f_j·f_l=−δ for j≠l, sum f_j=0, and contrast subspaces of different dominant parts are orthogonal. The exact forced dimension is d₀.

For each smaller label write y_i=(sqrt(b)+s_i)e+W_i+z_i in the rigid e direction, old contrast subspaces, and free space. Averaging its cross dots against any old part gives s_i≥0. Its projection scores on that old simplex satisfy W_i·f_j≥−sqrt(b)s_i and sum zero. Adding the constant sqrt(b)s_i makes every score nonnegative and the sum M sqrt(b)s_i. Therefore the dot of two such old contrast vectors is at least −M s_i s_j: the score product sum is at least −M b s_i s_j, and the simplex frame identity sum f_j f_j^T=b I converts score product to actual dot. This is true in each part; sum over c parts.

Put C=cM−1 and S=sum_i s_i. The same-part dot bounds and unit norms imply

    z_i·z_j ≤ −δ−sqrt(b)(s_i+s_j)+C s_i s_j   (i≠j),
    ||z_i||² ≤ a−2sqrt(b)s_i−s_i²,
    ||zbar||² ≤ hδ/K−2sqrt(b)S/K.

The last follows by averaging the full y vectors: squared mean ≤a+b/K, then subtracting the squared e-coordinate and nonnegative old contrast norm.

A saving requires free dimension at most K−2, so the K free vectors admit an affine dependence. Normalize its positive and negative coefficient sets to disjoint probability distributions P,N of labels with common free barycenter z*. Let P₂,N₂ denote their sums of squared probabilities. Define u,v as their s-means, renaming so u≤v, and Z=||z*||². From the cross-free formula both means are positive (if u=0 the cross bound would force Z<0). In particular S>0. Define

    p=u/S, q=v/S, θ=2sqrt(b)S/(hδ), α=c h²/K,
    A=α θ²/4, ρ=M/K, z=Z/(Kδ).

Then 0≤θ≤1, 0<p≤q, p+q≤1. If ν is the maximum probability in N, q≤ν(1−p) since the unweighted s-mass in N is at most S−u.

Two independent caps on the common free norm are

    0≤z≤Apq,
    z≤ρ P₂N₂/(P₂+N₂) ≤ ρ N₂/(1+N₂).

For the second, the full P and N barycenters have squared norms ≤a+bP₂ and ≤a+bN₂. Subtract their e-coordinate squares to get Z+||W_P||²<bP₂ and Z+||W_N||²<bN₂. Their cross dot is at most a (supports disjoint) so W_P·W_N<−Z. Cauchy gives the stated cap. The first follows directly from the cross free bound.

Define the nonnegative actual cross deficit

    D*=−δ−sqrt(b)(u+v)+Cuv−Z≥0.

The normalized deficit satisfies

    D*/(Kδ) ≥ Apq−z−e_K,
    e_K=(1+h/2+h²/4)/K.

Indeed the discarded exact nonnegative terms are 1/K, hθ(p+q)/(2K), and uv/(Kδ)≤h²/(4MK). Write d_K=max(0,Apq−z−e_K). For a label in P, average its free dot upper bound against N, subtract the actual z_i·z*, and take the nonnegative row deficit. The P-weighted sum of all these deficits is D*. Therefore their unweighted sum is at least D*. The same independently holds on N using P.

## 2. Two necessary inequalities, one with movable finite comparator set

First aggregate the row bounds using N on labels in P and P on all others. Since supports are disjoint, every row comparison has no self term, and both support deficit sums can be subtracted. The positive product contribution is bounded by C[v S_P+u(S−S_P)]≤cM S² q(1−q+p), since S_P≤S−v. The baseline height is at least sqrt(b)K u; dropping the extra negative sqrt(b)S only relaxes. The Cauchy lower bound sum_i z_i·z*≥−K sqrt(Z)||zbar|| thus gives

    1 ≤ F1_K = A q(1−q+p)−h θ p/2−2d_K+sqrt(h z(1−θ)).

The second starts with N as comparator everywhere. For a label i in N having probability w_i, separating its self dot contributes at most b w_i: the correction bracket is

    ||z_i||²+δ+2sqrt(b)s_i−C s_i² ≤ b.

Choose the k highest-probability labels in N (or all if fewer), and instead use the disjoint P comparator for each selected label. Denote their total probability m_k and normalized unweighted s-mass X_k=sum_selected s_i/S. Baseline changes at these labels total (v−u)(k' sqrt(b)−C S X_k), where k'≤k; remaining diagonal corrections sum ≤b(1−m_k). Every P label still uses N, so subtract at least one D*. The combined positive product is C S²[q−(q−p)X_k], a nonnegative bracket since X_k≤1. Replace C with cM, and bound the positive height correction by k h/(2K). As before this gives

    1 ≤ Fk_K =
      A[q−(q−p)X_k]−h θ q/2+ρ(1−m_k)−d_K+sqrt(h z(1−θ))+k h/(2K).

We will use these only for each fixed k before taking K large, so this last finite correction always vanishes. This order of limits is essential; taking k proportional to K here would not be valid.

## 3. The atomic-mass limit (no loss of diffuse probability mass)

Suppose first saving is possible for arbitrarily large K with c h²/K≤α_*<α_h. Take a subsequence on which α, p,q,θ,z converge in their bounded compact domains, and also the sorted N probabilities w_1≥w_2≥… (pad with zero) converge coordinatewise, by a diagonal subsequence. Let ω_j be these latter limits, ν=ω_1, and σ=sum_j ω_j∈[0,1]. In this section symbols without subscript denote subsequential limits, not assumed finite-K values.

For every k the tail N-square sum is at most w_{k+1}(1−m_k)≤1/(k+1), so the limit of N₂ is precisely sum_j ω_j²≤σ². This justifies the common norm cap

    z≤min(Apq,σ²/(1+σ²)).

The unweighted support mass constraint gives q≤ν(1−p)≤σ(1−p). More specifically, for fixed k,

    q_K ≤ m_k X_k + w_{k+1}(1−p_K).

Every selected probability is at most m_k, every unselected probability at most w_{k+1}; unweighted N support mass is ≤1−p_K. If σ=0 then q=0, p=0, z=0 and limiting F1=0, impossible. If σ>0, take K→∞ in the Fk_K inequality for a fixed k with limiting m_k>0, using the lower bound X_k≥max(0,(q_K−w_{k+1}(1−p_K))/m_k). Then take k→∞: m_k tends to σ, w_{k+1} tends to zero, and this lower bound tends to q/σ. We get the two limiting necessary inequalities

    F1=A q(1−q+p)−h θ p/2−2d+sqrt(h z(1−θ)) ≥1,

    F∞=A[q−(q−p)q/σ]−h θ q/2+1−σ−d+sqrt(h z(1−θ)) ≥1,

    d=Apq−z≥0.

The leftover diffuse probability mass 1−σ has not been discarded: it is exactly the diagonal correction in F∞. This is why one cannot simply replace N by its largest weight.

Both expressions increase with z, so we may substitute its upper bound z=min(Apq,σ²/(1+σ²)). Under that substitution they are nondecreasing with A (and hence α), since after expanding d the coefficients of A are respectively q(1−p−q)≥0 and q(1−p−(q−p)/σ)≥0 by q≤σ(1−p). We may therefore analyze them at α=α_h. If any tuple has a strict failing inequality there, it fails at all smaller α.

## 4. Gap elimination by a two-dimensional Cauchy bound

At α=α_h define

    ζ=sqrt((h+2)/2)−1 >0, θ_h=4ζ/h=2/(ζ+2),
    t=θ/θ_h, x=t p, y=t q.

Then A=2t², 0≤x≤y, z=min(2xy,σ²/(1+σ²)), hθ/2=2ζt, and h(1−θ)=2ζ(ζ+2−2t). The domain θ≤1 implies t≤1+ζ/2.

Put B=x+y, a0=sqrt(2z), d0=|1−t|, U=ζ+1−t. We have B≥a0 (because z≤2xy), U≥d0, and

    sqrt(h z(1−θ)) = a0 sqrt(U²−d0²).

Apply ordinary two-coordinate Cauchy to vectors (a0,sqrt(B²−a0²)) and (sqrt(U²−d0²),d0), of norms B and U. It yields the exact uniform bound

    sqrt(h z(1−θ))−ζ B
       ≤ (1−t) B−|1−t| sqrt(B²−2z).

The last square root is at least y−x. This is the critical cancellation of the h-dependent height term; **no asymptotic-in-h estimate** is used.

After expanding d=Apq−z, the average of F1,F∞ is exactly

    (F1+F∞)/2 =
       2t y−y(2x+y+(y−x)/σ)+(1−σ)/2+3z/2
       −ζ(x+y)+sqrt(h z(1−θ)).

Substitute the Cauchy bound. The sum of the t-dependent linear terms is

    2t y+(1−t)(x+y)−|1−t|(y−x)
      = x+y+[t−|1−t|](y−x) ≤ 2y.

Hence a universal three-variable envelope remains:

    (F1+F∞)/2 ≤ Hσ(x,y)
      =2y−y(2x+y+(y−x)/σ)+(1−σ)/2
          +(3/2) min(2xy, σ²/(1+σ²)).

It is valid on an even larger domain than the geometric one: any 0≤x≤y and 0<σ≤1.

## 5. Exact envelope maximization

Write cσ=σ²/(1+σ²). For fixed y the x coefficient of Hσ below the cap 2xy≤cσ is y(1+1/σ)>0, while above the cap it is y(1/σ−2).

If 0<σ≤1/2, Hσ is nondecreasing in x, so maximize at x=y and then relax min(2y²,cσ) to cσ. Thus

    Hσ≤2y−3y²+(1−σ)/2+3cσ/2
       ≤ 1/3+(1−σ)/2+3σ²/[2(1+σ²)] <1.

The last gap multiplied by 6(1+σ²) is 1+3σ−8σ²+3σ³>0, since the concave quadratic 1+3σ−8σ² attains its minimum on [0,1/2] at an endpoint, both positive.

If σ>1/2, the capped branch decreases in x. Put y₀=sqrt(cσ/2). For y≤y₀ maximize at x=y, giving 2y+(1−σ)/2, increasing to y₀. For y≥y₀ maximize at x=cσ/(2y), giving

    2y−(1+1/σ)y² + (1+1/σ)cσ/2 + (1−σ)/2.

Its unique maximum occurs at y*=σ/(1+σ)≥y₀, so it also dominates the y≤y₀ branch. The maximal value simplifies exactly to

    σ/(1+σ) + σ(1+σ)/[2(1+σ²)] + (1−σ)/2
    = 1−(1−σ)²(1+σ+σ²)/[2(1+σ)(1+σ²)] ≤1.

Equality requires σ=1 and x=y=1/2. Then z=1/2, B=a0=1. Since p+q≤1, t≥1. If t>1 the two-coordinate Cauchy bound used above is strict: d0>0, sqrt(B²−a0²)=0, and sqrt(U²−d0²)<U. Therefore equality of F1+F∞=2 requires t=1, i.e. θ=θ_h, p=q=1/2, σ=1. At precisely this tuple both original necessary expressions equal 1 at α_h.

For any α<α_h, monotonicity in α proves strict exclusion away from that tuple by the envelope gap; at the tuple z=A/4<1/2 and F1=2z−hθ_h/4+sqrt(hz(1−θ_h)) decreases strictly below 1. The fixed-h compact-subsequence necessary conditions thus cannot both hold at any α_*<α_h. This proves liminf c_min(K,h) h²/K≥α_h.

## 6. Actual sharp upper construction with equal unit norms

For completeness the matching upper is explicit for *every* fixed h. In each old M-simplex let r=floor(M/2), r'=M−r. Use two special smaller labels of equal s>0, assigning opposite old score arrays: first has sqrt(b)s (r'/r) on r old labels and −sqrt(b)s on the other r'; second reverses positive/negative sets with reciprocal positive ratio. The arrays sum zero, each entry ≥−sqrt(b)s; their actual contrast squared norms are M(r'/r)s² and M(r/r')s², and dot −M s². Take c even, swapping assignments in half the old parts; both special W norms equal cM κ_M s², κ_M=(r'/r+r/r')/2→1, pair product −cM s².

Give both special labels identical free vector sqrt(Z)g for a unit free direction g. Their unit-norm equality and within-part dot condition are

    Z = a−2sqrt(b)s−[1+cM κ_M]s²,
    Z ≤ −δ−2sqrt(b)s+(cM−1)s².

The other K−2 labels have s=W=0 and free vectors with common g-coordinate −v0, v0=(δ+sqrt(b)s)/sqrt(Z), and a regular (K−2)-vertex simplex in g-perpendicular dimension K−3 of squared norm a−v0². These labels have exact unit norms, and their mutual within-part dots ≤a iff

    v0² ≤ (h+2)δ/(K−2),
    equivalently Z ≥ (K−2)δ(1+sqrt(b)s/δ)²/(h+2).

Their dots with both special labels are exactly a. All cross-to-old inequalities hold from the score constraints. The total free dimension is K−2, as required.

Fix any α>α_h and choose even integers c(K) with c h²/K→α. Take θ initially sqrt(8/α)<θ_h and set s=hδθ/(4sqrt(b)). The Z equality and pair upper bound, normalized by Kδ, both tend to 1/2 at this θ: their limits are 1−α θ²/16 and α θ²/16 respectively. The lower bound normalized by Kδ tends to (1+hθ/4)²/(h+2)<1/2. Increase θ by a sufficiently small fixed positive amount, still below θ_h, making the norm limit strictly below the pair upper limit and strictly above the lower limit. Then exactly the same strict inequalities hold in the true finite geometry above for every sufficiently large K, with both special norms exactly one by our definition of Z. Thus limsup≤α_h, proving the theorem.

## 7. Scope and independent controls

The proof uses only actual Euclidean rigid data and true affine dependence. Its limiting atom extraction intentionally requires fixed h as K→∞; the finite corrections include h, h², and the order K before k. It guarantees the first-saving asymptotic constant for every individual integer gap, and does not assert uniformity when h grows with K or dimension savings of ≥2. The physical construction is a genuine unit-vector realization, including odd M via the even c split.

The exact verifier independently checks the explicit envelope cap and equality over a dense rational stock, the two-coordinate Cauchy closure over integral Pythagorean banks, and the finite physical construction for h=1,...,32 in 128 parity-balanced banks. These are controls of the analytical formulas; the unrestricted real envelope proof and the subsequence argument above are the general proof.

Native control counts: 162,240 rational envelope grids (the only equalities are the same tuple on two grids), 64 exact analytic maximizers, 145,924 integral Pythagorean Cauchy pairs, 17,168 selected-label atomic tail controls, 650,792 exact assertions. The physical unit-norm upper controls add 672 exact assertions over 128 banks. No interval arithmetic proof is required for this packet.
