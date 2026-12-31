# A5: rank-condensation staircase — physical upper, many-savings sharp leading law

## Theorem and scope

Fix positive integers h,r. In the same sharp spherical multipartite family as the exact first-saving theorem, take c≥2 dominant parts of size M=K+h and one smaller part of size K. Put δ=1/(2M−1), a=(M−1)δ, b=Mδ; require unit vectors with within-part distinct dots ≤a and across-part dots ≥b. The old dominant parts force a rigid span d₀=1+c(M−1). Let c_min(K,h,r) be the least c≥2 for which there is an actual realization of dimension at most d₀+K−1−r. Thus the free extension saves at least r dimensions; r is fixed while K→∞.

Write α⁻(h,r)=liminf_K c_min(K,h,r) h²/K and α⁺(h,r)=limsup_K c_min(K,h,r) h²/K.

1. For every fixed h,r, the actual physical construction gives

       α⁺(h,r) ≤ (sqrt(h+r+1)+sqrt(r+1))².

   This is the upper half of the previously stated rank-condensation staircase conjecture. No general matching lower is claimed here.

2. For r≥2, define

       L_h(α,θ)=α θ²/4−hθ/2+(θ/2)sqrt(h α(1−θ)),  0≤θ≤1.

   Then necessarily

       r ≤ max_{0≤θ≤1} L_h(α⁻(h,r),θ),
       α⁻(h,r) > h+4r.

3. The exact first-saving endpoint is strictly separated from every fixed multiple saving:

       α⁻(h,r) > α_h = h+4+2sqrt(2h+4)    (r≥2).

   This is a nonquantitative strict separation. It follows by applying the earlier first-saving stability theorem to two different affine dependencies in the *same* actual realization.

4. For each fixed h, as r→∞,

       4r+3h/2−O_h(1/r) ≤ α⁻(h,r) ≤ α⁺(h,r)
                                      ≤ 4(r+1)+2h+O_h(1/r).

   In particular the leading multiple-saving coefficient is exactly four:

       lim_{r→∞} α⁻(h,r)/r = lim_{r→∞} α⁺(h,r)/r = 4.

This is an iterated K→∞ then r→∞ law at fixed h. It asserts neither a uniform joint K,r,h limit nor existence of the K limit for r≥2; it does not prove the exact fixed-r staircase.

## 1. Actual rigid geometry and necessary affine-dependence bounds (prior theorem)

For a smaller label y_i decompose orthogonally as

       y_i=(sqrt(b)+s_i)e+W_i+z_i,   s_i≥0.

Here e is the unit old mean direction, W_i comprises its old contrast coordinates, and z_i lies in the free extension. Each dominant old part consists of sqrt(b)e+f_j with regular simplex contrasts: ||f_j||²=a, f_j·f_l=−δ (j≠l), sum f_j=0, and sum f_j f_j^T=bI on the respective old contrast space. The c old contrast spaces are pairwise orthogonal.

In each old part the scores of W_i against f_j are bounded below by −sqrt(b)s_i and sum zero. Shift them up by sqrt(b)s_i to get nonnegative entries. The frame identity then proves W_i·W_j≥−cM s_i s_j after summing parts. Consequently

       z_i·z_j ≤ −δ−sqrt(b)(s_i+s_j)+(cM−1)s_i s_j     (i≠j),
       ||zbar||² ≤ hδ/K−2sqrt(b)S/K,   S=sum s_i.

If free dimension ≤K−1−r, the linear space

       V={v∈R^K : sum v_i=0 and sum v_i z_i=0}

has dimension at least r. Every nonzero v∈V yields disjoint positive and negative probability supports by dividing their coefficient masses by the common absolute positive/negative sum. Their common free barycenter is z*, their s-means are u≤v' (rename signs if necessary). Both means strictly positive by the cross bound, hence S>0.

Define p=u/S, q=v'/S, θ=2sqrt(b)S/(hδ), α=c h²/K, A=αθ²/4, z=||z*||²/(Kδ). Then 0≤θ≤1, 0<p≤q, p+q≤1. The exact finite inequalities from the prior all-fixed-gap proof include

       0≤z≤Apq,
       1≤A q(1−q+p)−h θ p/2−2d_K+sqrt(h z(1−θ)),   d_K≥0.

For clarity the row aggregation behind the second inequality uses the negative comparator on all positive-support labels, the positive comparator on all other labels, and subtracts both nonnegative cross deficit sums. One may drop the extra negative height and replace cM−1 by cM. Thus this inequality is valid for **every** actual dependency, not merely one minimizing a statistic.

## 2. The heavy-coordinate affine-subspace lemma

Lemma. Let x_i≥0 with sum x_i=1, let r≥2, and let W⊂{1,x}^⊥ be a linear subspace of R^K of dimension at least r−1. There exists a nonzero w∈W with

       sum_i x_i |w_i| / sum_i |w_i| ≤ 1/r.

Proof. Let H={i:x_i>1/r}. Then |H|≤r−1. If the restriction map W→R^H has a nonzero kernel, choose a nonzero member vanishing on H. The weighted average of the remaining coordinates is trivially at most 1/r.

Otherwise the restriction is injective. By dimension, dim W=|H|=r−1 and the restriction is bijective. Fix any h₀∈H. Choose w∈W with w_{h₀}=1 and w_h=0 on the other heavy coordinates. Let z₀=max_{i∉H} x_i≤1/r and L=sum_{i∉H}|w_i|. Because x·w=0, z₀ L≥x_{h₀}>0; so z₀>0. Therefore the required weighted average is at most

       (x_{h₀}+z₀ L)/(1+L).

This expression decreases with L since x_{h₀}>z₀. It is at most 2x_{h₀}z₀/(x_{h₀}+z₀), which by the arithmetic/harmonic mean inequality is at most (x_{h₀}+z₀)/2. The other r−2 heavy coordinates each exceed 1/r, so x_{h₀}+z₀≤2/r from the total mass one (also when r=2). This proves the stated upper bound. No sign or rank assumption beyond the subspace hypotheses is hidden.

Apply this with x_i=s_i/S and W=V∩x^⊥. Since V⊂1^⊥ and dim V≥r, dim W≥r−1. The positive and negative parts of the selected w have equal coefficient mass, and x·w=0 implies equal normalized x-means. Thus the affine-dependence scalars satisfy p=q exactly and

       p=q = sum x_i |w_i| / sum |w_i| ≤1/r.

This uses a fresh dependency chosen from the available subspace, rather than assuming arbitrary r-dimensional dependencies form an r+1 label nucleus.

## 3. Lower bound from the common-mean dependency

For the chosen dependency with q=p, drop −2d_K in the finite row inequality and use z≤Ap². This gives

       1 ≤ p[A−hθ/2+sqrt(h A(1−θ))]
         = p L_h(α,θ).

The bracket must be positive. Since p≤1/r, every actual finite instance with a saving of at least r≥2 satisfies

       r ≤ L_h(α,θ) ≤ max_{0≤θ≤1} L_h(α,θ).

Complete the square by elementary AM–GM:

       2sqrt(h α(1−θ)) ≤ h+α(1−θ).

Substitution yields L_h(α,θ)≤θ(α−h)/4. Thus α≥h+4r, and equality is impossible: it would require θ=1, but then L_h=α/4−h/2=r−h/4<r because h>0. By the upper construction below α⁻ is finite. Choose minimal-c realizations along a subsequence achieving α⁻, and pass to a convergent θ subsequence. Continuity gives r≤L_h(α⁻,θ), so the equality exclusion proves the strict bound on α⁻ itself, not just strict inequalities for individual finite K.

To obtain the many-saving asymptotics at fixed h, set t=sqrt(α(1−θ)/h), so θ=1−h t²/α with 0≤t≤sqrt(α/h). The exact identity is

       4L_h(α,θ)=(1−h t²/α)[α−h((t−1)²+1)].

At t=1/2, for α large, the right-hand side is α−3h/2+O_h(1/α). Any maximize point is positive for large α, and its value is at most α−ht² (since the bracket is at most α and the outside factor is nonnegative). Thus t is bounded by a constant depending only on h (indeed one can take t²≤2 for all sufficiently large α). Uniformly on that bounded interval,

       4L_h=α−h(2t²−2t+2)+O_h(1/α).

The quadratic has minimum 3/2 at t=1/2, proving

       max 4L_h = α−3h/2+O_h(1/α).

Since α⁻≥h+4r, its inverse lower bound is α⁻≥4r+3h/2−O_h(1/r). The physical upper below expands as 4(r+1)+2h+O_h(1/r), establishing the exact leading law.

## 4. Strict gap above the first-saving optimum

Any r≥2 realization is also a first-saving realization, hence α⁻≥α_h by the earlier theorem. If equality held, choose actual minimal-c realizations along a sequence K→∞ with α→α_h. The first-saving stability theorem applies to *any* affine-dependence sequence. Choose one nonzero member of V at each K. It concludes that there are disjoint label indices i_K,j_K of relative height x_i,x_j→1/2, respectively, and all other total relative height →0.

Since dim V≥2, its restriction to the one coordinate i_K has nonzero kernel. Choose a nonzero member of that kernel for each K. This new dependency does not use i_K. First-saving stability applies independently to this full sequence too, and it would require two distinct labels other than i_K with relative heights approaching 1/2. But outside i_K only j_K can have nonvanishing mass, a contradiction. Therefore α⁻>α_h. This argument does not assume the two chosen dependencies are orthogonal or have disjoint overall supports.

## 5. Physical m-nucleus construction, all fixed savings and both M parities

Set m=r+1; K is sufficiently large that M≥m and L=K−m≥2. For each old M-simplex partition its M labels into m blocks of positive sizes k_j differing by at most one. Let c be divisible by m. Use m special smaller labels with equal positive height s. In each old part assign the m special labels different blocks, cycling the assignments across each group of m old parts so every special label receives each block size equally often.

For a special label assigned block j, prescribe its old projection scores as

       +sqrt(b)s (M/k_j−1) on block j,
       −sqrt(b)s elsewhere.

These scores sum zero and meet all old cross-dot constraints. The simplex frame identity realizes each score array uniquely in its old contrast space; its actual squared norm is M(M/k_j−1)s². For two distinct assigned blocks, the exact actual contrast dot is −M s², since their nonnegative shifted score arrays have disjoint support. Across c old parts the total W norm is the same for every special,

       ||W||²=cM κ_M s²,   κ_M=(1/m)sum_j (M/k_j−1)→m−1,

and every distinct pair of specials has total W_i·W_j=−cM s².

Give all m special labels identical free vector sqrt(Z)g for a unit free direction g. Their exact unit norm and pair upper conditions become

       Z=a−2sqrt(b)s−(1+cM κ_M)s²,
       Z≤−δ−2sqrt(b)s+(cM−1)s².

The other L=K−m smaller labels have s=W=0, free g-coordinate −v₀ with v₀=(δ+sqrt(b)s)/sqrt(Z), and a regular L-vertex simplex in g-perpendicular dimension L−1, each contrast of squared norm a−v₀². Their unit norms are exact. Their mutual within-part dot condition is

       v₀² ≤ (h+m)δ/L,

obtained by requiring their free pair dots (L v₀²−a)/(L−1)≤−δ. For large K this also ensures the regular simplex squared norm is nonnegative. Equivalently,

       Z ≥ Lδ (1+sqrt(b)s/δ)²/(h+m).

All pair dots between special and nonspecial smaller labels equal a exactly. All cross-old inequalities hold because the score arrays were bounded below. The total free dimension is 1+(L−1)=K−m=K−1−r, so this is true physical dimension saving with unit vectors, not a Gram relaxation.

Now let α>(sqrt(h+m)+sqrt(m))², choose c(K) divisible by m with c h²/K→α, and set s=hδθ/(2m sqrt(b)). Normalize the three bounds for Z by Kδ. At fixed θ their respective limits are

       Z equality:   1−(m−1)αθ²/(4m²),
       pair upper:   αθ²/(4m²),
       simplex lower:(1+hθ/(2m))²/(h+m).

Start at θ₀=2sqrt(m/α). At this value Z and upper both equal 1/m. The lower is strictly less than 1/m because

       θ₀ < θ*=2/(sqrt(1+h/m)+1)
       and 1+hθ*/(2m)=sqrt(1+h/m).

Here θ*<1 for h>0. Increase θ by a sufficiently small fixed amount while keeping θ<θ*. Then the norm limit becomes strictly below the pair upper limit and remains strictly above the simplex lower. All these strict inequalities hold for every sufficiently large finite K by convergence of c h²/K and κ_M. Thus the required exact construction exists, proving α⁺≤(sqrt(h+m)+sqrt(m))².

## 6. Independent exact controls

The native replay builds 2,199 rational subspace banks W of dimension r−1 (r=2,...,12), using an explicit integer basis orthogonal to 1 and x, and random invertible basis shears. A rational elimination independently selects either a vector vanishing on heavy coordinates (2,066 banks) or a prescribed heavy-coordinate image (133 full-rank banks). It checks nonzeroness, both orthogonality conditions, and the exact weighted inequality; one equality is encountered.

The 70 finite physical construction banks cover h∈{1,2,4,7,12}, m=2,...,8, K∈{100000,100001}; every one has exact finite unit-norm feasibility, old block score sums, frame identities, pair bounds and free-simplex bounds checked by BigInt rationals. There are 35 odd and 35 even M instances. Approximate arithmetic chooses candidate θ through the scalar x=s sqrt(b)/δ; **all acceptance comparisons are exact rational**, and the replay records the exact Z, pair upper and simplex lower as normalized by δ. The numerical candidate selection is not used in the analytic construction proof or lower bound.

Replay total: 13,851 exact assertions, 2,199 subspace banks, 70 physical construction banks. The historical conjecture remains broader than these theorems: fixed-r exact threshold and m-special extremal rigidity are still open.
