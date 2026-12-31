# A5: spectral rank condensation and the exact vanishing-defect staircase

## Result and distinction from the free conjecture

Use the same sharp multipartite spherical geometry and fixed integers h≥1, r≥1, m=r+1. There are c dominant parts of size M=K+h and one smaller part of size K, with δ=1/(2M−1), a=(M−1)δ, b=Mδ. The total dimension may not exceed d₀+K−m, with old rigid dimension d₀=1+c(M−1).

For smaller unit vectors y_i=(sqrt(b)+s_i)e+W_i+z_i, define two actual nonnegative defects

       E_old = ||sum_i W_i||²/(Kδ),
       E_slack = sum_{i≠j} (a−y_i·y_j)/(Kδ).

The sum is over ordered pairs, since it is the sum of entries of a symmetric off-diagonal matrix. Consider sequences K→∞ with c h²/K→α finite, and with E_old+E_slack→0. This is the **vanishing-defect (saturated) class**, not a restriction on each old block individually or each smaller pair separately. It is natural because the earlier physical m-special upper construction, approaching its limiting threshold, has exactly this vanishing-defect property.

Theorem. Every such sequence satisfies

       α ≥ (sqrt(h+m)+sqrt(m))²       if h≤3m,
       α ≥ sqrt(27 h m)                if h>3m.

For h≤3m the first bound is sharp in the saturated class: the true construction attains its limiting α with both defects vanishing. Thus the previously conjectured fixed-r staircase is **proved exactly within this natural saturated class** for h≤3(r+1). For h>3m, the conditional lower and physical upper still need not coincide. The unrestricted first-saving (r=1) exact theorem remains stronger, and the general r≥2 free staircase remains open.

Moreover, when h≤3m and α≤(sqrt(h+m)+sqrt(m))²−ε for fixed ε>0, any actual multiple-saving counterexample sequence must have E_old+E_slack bounded away from zero along its tail. This is a consequence of the theorem by subsequence compactness; it quantifies the type of new mechanism a hypothetical counterexample must invoke, without specifying a numerical minimum defect.

## 1. Actual matrix and energy identities

Each dominant old part consists of sqrt(b)e+f_j with regular-simplex contrasts, sum f_j=0, ||f_j||²=a, f_j·f_l=−δ for j≠l, and sum f_j f_j^T=bI in its old contrast space. The c old contrast spaces are orthogonal. Smaller-label cross lower constraints imply s_i≥0 and W_i·f_{ℓj}≥−sqrt(b)s_i. Let S=sum s_i and θ=2sqrt(b)S/(hδ), so 0≤θ≤1. A saving gives an affine dependence among free z_i; if S=0, that dependence's normalized disjoint positive/negative supports would have common free squared norm ≤−δ, impossible. Thus S>0.

Let x_i=s_i/S, so x_i≥0 and sum x_i=1. For a uniformly sampled old coordinate t=(ℓ,j) (there are cM coordinates), define a nonnegative vector C(t) by

       C_i(t) = x_i+W_i·f_{ℓj}/(sqrt(b)S),     T(t)=sum_i C_i(t).

Then E C_i=x_i exactly, hence E T=1. The actual old Gram matrix is

       W W^T = cM S² [E C C^T−xx^T]
             = Kδ A [E C C^T−xx^T],    A=α_K θ²/4, α_K=c h²/K.

Here W is the matrix with rows W_i. This is the simplex-frame identity applied separately in each old part. In particular

       E_old=A Var(T).

Let Y be the smaller full Gram matrix, G the smaller free Gram, and B the symmetric slack matrix with B_{ii}=0, B_{ij}=a−y_i·y_j≥0 for i≠j. Since y_i are unit vectors,

       Y=b I+a 11^T−B,
       G=b I−δ 11^T−sqrt(b)(s1^T+1s^T)−ss^T−WW^T−B.

Summing all entries of Y or computing ||sum_i y_i||² in actual orthogonal coordinates gives the exact identity

       E_old+E_slack+||sum z_i||²/(Kδ)+S²/(Kδ)
                    = h(1−θ).

Indeed Kb−K²δ=K hδ. In particular both defects are bounded, and the normalization is physical rather than an arbitrary penalty function.

The space V={v: 1^T v=0, Gv=0} has dim≥r, because free rank≤K−m and the additional affine condition reduces dimension by at most one.

## 2. Consequences of vanishing defects: near-coordinate-orthogonal spectral subspace

Pass to any subsequence along which θ converges. Write limits without K subscripts and assume α finite. Since Kδ→1/2, b/(Kδ)=M/K→1, and E_old+E_slack→0, the absolute total B entry sum is o(1), hence its operator norm and ||B1|| are o(1) (entrywise nonnegative B). Also ||sum W_i||=o(1).

For every unit v∈V, the identity v^T Gv=0 gives uniformly

       ||W^T v||² = b−(s^T v)²−v^T Bv = b+o(1),

using S=O_h(1/K). On the other hand E(v^T C)²≤E T², since C≥0, ||v||=1. Therefore ||W^T v||²/(Kδ)≤A E T²=A+E_old. It follows that A≥1−o(1). In particular the subsequential limits A>0, θ>0. As E_old→0, Var(T)→0 and E T²→1.

Since Gv=0, applying v^T G1=0 yields

       (sqrt(b)K+S) S (x^T v)
          = −(W^T v)·sum W_i−v^T B1.

The coefficient on the left equals hKδ θ/2+S² and is bounded away from zero on the subsequence. Both right terms are o(1) uniformly over all unit v∈V. Thus

       sup_{v∈V,||v||=1} |x^T v|→0.

Next pointwise weighted Cauchy with nonnegative C gives

       (v^T C)² ≤ T sum_i C_i v_i².

For unit v, the latter expression's expectation is at most

       sum_i x_i v_i² + E |T−1| T
          ≤ v^T D_x v + sqrt(Var(T) E T²),

where D_x=diag(x_i). This last extra term is o(1), independently of K and v. Combining with the old Gram identity and the exact unit-v old norm above gives

       v^T D_x v ≥ 1/A−o(1)   uniformly over unit v∈V

along the chosen subsequence. In this section and below A denotes the positive limiting value αθ²/4 when it appears in a limit expression. The coordinate dimensions may grow unboundedly; no compact convergence of vectors, subspaces, or coordinate lists is assumed.

## 3. Robust heavy-coordinate spectral lemma

Lemma. Let x^(K) be any probability vectors in varying dimensions, and let V_K be linear subspaces of dimension at least r. Suppose

       sup_{v∈V_K,||v||=1} |x^T v|→0,
       inf_{v∈V_K,||v||=1} v^T D_x v ≥ t−o(1)

for a fixed t>0. Then

       t≤1/(r+1),   liminf_K ||x||²≥(r+1)t².

Proof. Fix any t' with 0<t'<t and, for convenience, avoid all countably many finite-stock values x_i. Split coordinates into H={i:x_i>t'} and its complement. The positive Rayleigh gap over t' implies that restriction of V_K to H is injective for all sufficiently large K (otherwise a unit vector vanishing H has diagonal Rayleigh ≤t'). Therefore |H|≥r.

If |H|=r, the restriction is bijective from an r-dimensional V_K. For any heavy coordinate h₀ choose v∈V_K with v_{h₀}=1 and all other heavy coordinates zero. Its light norm is bounded uniformly: because the actual unit-vector Rayleigh is ≥t−o(1)>t', the inequality

       (t−o(1)−t') ||v_light||² ≤ x_{h₀}−(t−o(1)) ≤1

follows by using x_i≤t' on light coordinates. Hence x^T v=o(1) since normalized x-projection tends to zero. Also v^T(D_x−t'I)v≥0. Therefore

       sum_light (t'−x_i) v_i² ≤ x_{h₀}−t'.

A weighted Cauchy inequality now yields

       (x_{h₀}−o(1))² ≤ (x_{h₀}−t') sum_light x_i²/(t'−x_i).       (*)

All denominators are strictly positive by the choice of t'.

First prove t≤1/m, m=r+1. If t>1/m, take t' strictly between 1/m and t. Then |H|≤r since sum x_i=1, so |H|=r. Put L=sum_light x_i≤1−rt'<t', uniformly separated from t'. Furthermore x_{h₀}+L≤1−(r−1)t'<2t'. Since x_i≤L on light coordinates,

       sum_light x_i²/(t'−x_i) ≤ L²/(t'−L).

The factor (x_{h₀}−t')/(t'−L)≤1, using the latter total mass constraint. The right side of (*) is thus ≤L², bounded strictly below t'², whereas its left side is ≥t'²−o(1), a contradiction.

Next prove the squared-mass bound. If liminf ||x||²<m t², take a subsequence with ||x||²≤m t'²−ε₀ for a fixed t'<t sufficiently close to t and some ε₀>0. Then |H|≤r from the squared mass, hence |H|=r. The other r−1 heavy coordinates each contribute >t'², so with u=sqrt(sum_light x_i²) we have

       x_{h₀}²+u² ≤2t'²−ε₀,  u<t'

with u uniformly separated from t'. The sum in (*) is at most u²/(t'−u). Put y=x_{h₀}/t'>1 and z=u/t'<1. Because y²+z²≤2, we have

       (y−1)/(1−z) = (y−1)(1+z)/(1−z²)
                    ≤ (1+z)/(1+y) ≤1.

Thus (*) again forces (x_{h₀}−o(1))²≤u², impossible by the fixed separation. This proves the lemma including arbitrary dimension growth. It does not assume approximate orthogonality can be replaced by an exactly orthogonal r-dimensional subspace.

Applied to Section 2 with t=1/A, it yields

       A≥m,   liminf ||x||²≥m/A².

The equal-mass m-coordinate nucleus is the natural extremizer of both inequalities: its r-dimensional zero-sum subspace has exact diagonal Rayleigh 1/m and norm-squared mass 1/m.

## 4. Free-mean Schur bound and optimization

For x_perp=x−1/K·1 we have ||x_perp||²=||x||²−1/K. The preceding lemma bounds this away from zero for large K. Let q=x_perp/||x_perp||, a unit zero-sum vector. For any unit zero-sum q, positive semidefiniteness of G and its explicit formula imply

       ||W^T q||² ≤ b+||B|| = O(1),
       q^T Gq ≤ b+||B||.

Hence

       q^T G1 = −(sqrt(b)K+S) S ||x_perp||
                          −(W^T q)·sum W_i−q^T B1,

and the two latter terms are o(1) by vanishing defects. Divide by Kδ and use Kδ→1/2. Cauchy's inequality for the positive semidefinite form G gives

       (q^T G1/(Kδ))² ≤ (q^T Gq/(Kδ))(1^T G1/(Kδ)).

The first factor on the right is ≤1+o(1). The second tends to h(1−θ) by the energy identity, since 1^T G1=||sum z_i||². The left side is (h θ/2)² ||x_perp||²+o(1). Therefore

       h² θ² (liminf ||x||²)/4 ≤ h(1−θ).

In conjunction with ||x||² lower bound and A=αθ²/4 this proves

       α ≥ 4m/θ²,
       α ≥ 2sqrt(hm)/(θ sqrt(1−θ)).

Here θ lies strictly between 0 and 1 (the second inequality and positive mass rule out θ=1). The two right sides equal each other at θ*=2/(sqrt(1+h/m)+1), equivalently h θ*²=4m(1−θ*). For θ≤θ*, the first bound is at least its value at θ*, namely (sqrt(h+m)+sqrt(m))². For θ≥θ*, the second bound applies. Its denominator θ sqrt(1−θ) is maximal at 2/3 by elementary differentiation or direct cubic maximization. If h≤3m, θ*≥2/3, so the second bound is nondecreasing on θ≥θ*, and the common value is a universal lower. If h>3m, the second bound everywhere is at least sqrt(27hm). Thus the claimed bounds hold for every limiting α, irrespective of the convergent θ subsequence chosen.

## 5. Actual physical upper is saturated at the staircase threshold

Use the physical m-special construction from the previous many-savings packet. For every fixed α strictly above the conjectured upper, choose c divisible by m, cyclically assign disjoint blocks of sizes near M/m, equal special height s=hδθ/(2m sqrt(b)), and identical special free vector sqrt(Z)g. In the fixed-parameter limiting construction we choose θ slightly above 2sqrt(m/α), below θ*. Now let α approach the threshold from above, θ approach θ*, and choose K sufficiently large at each step (diagonal sequence) so the finite strict inequalities hold and all limits follow. Equivalently use a sufficiently slow piecewise-constant approach of α and θ as K increases. This establishes actual realizations for all sufficiently large K along such a slow approach, not merely formal limiting Gram matrices.

In this construction s_i/S equals 1/m on specials and zero otherwise. For each old coordinate in block j, T=M/(m k_j), so T→1 uniformly and E_old=A VarT→0. The ordered special-pair total slack normalized by Kδ tends to zero because m is fixed and Z/(Kδ) and its normalized pair upper both tend to 1/m. Every special/nonspecial smaller pair has exact dot a. For the other L=K−m smaller labels, all common free g-coordinates are −v₀ with v₀=(δ+sqrt(b)s)/sqrt Z. Their total ordered slack normalized by Kδ is exactly

       (L/K)[h+m−L v₀²/δ].

Since L/K→1, Z/(Kδ)→1/m and sqrt(b)s/δ→h θ*/(2m), the expression L v₀²/δ tends to m(1+hθ*/(2m))²=h+m. Hence E_slack→0 too. This is the actual sharp saturated upper, regardless of M parity.

Finally if a free sequence with α below the threshold by ε had no strictly positive tail lower bound on E_old+E_slack, a subsequence would have both defects →0. Its α values are bounded by the threshold minus ε and pass to a convergent further subsequence. That contradicts the saturated lower for h≤3m. No claim is made that defects of the true free minimizer vanish.

## 6. Independent exact controls

The replay builds 1,200 rational zero-sum, x-orthogonal subspaces at dimensions r=1,...,12. Exact rational Schur complement tests independently exclude positive definiteness of the diagonal Rayleigh matrix at the rank threshold 1/(r+1) and at rational values strictly above sqrt(||x||²/(r+1)). It also checks 49 exact equal-coordinate nucleus controls. These are sanity checks for the robust analytic lemma, not evidence in place of its proof.

The 60 true finite physical construction controls include m=2,3,5; h=1,2,4,7,12; four target offsets (8%,2%,0.5%,0.1%) above the staircase upper; and both relevant M parities. All geometric inequalities and the full energy identity (old mean, same-part slack, free mean, height terms) are verified with exact BigInt rationals. Numerical candidate selection for the scalar height is not part of mathematical acceptance. Total 19,838 exact assertions, 1,200 spectral banks, 60 physical banks.

## 7. Remaining open question

Is the entire unrestricted staircase sharp, i.e. do multiple-saving minimizers necessarily have vanishing defect, or can positive same-part slack/old-column energy yield strictly lower asymptotic costs? The exact conditional result shows that any counterexample in h≤3m must use the latter mechanism at nonvanishing strength. Neither vanishing defect nor the full rank-condensation conjecture has been established in the unrestricted family.
