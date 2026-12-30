# A5: exact maximum optimizer-preserving margin for every multipartite size and fixed angular threshold

## Scope and main result

The ordinary strict single-source navigation coverage table has n=rm shared distinct labels, r≥2 groups of size m≥3. The reference is complete r-partite plus self: all across-group directions mutually serve, no within-group service except self. Its covering LP has unique uniform optimizer x_i=1/(n−m+1) (cost n/(n−m+1)); its exact full set of optimum integer solutions is all mixed-group pairs. We preserve those entire optimizer sets, NOT the literal reference table. Those optimizer sets and classified replacements were proved in A5-multipartite-optimizer-parity.

We use the **common normalized angular margin** at a fixed service threshold a∈(0,1): every distinct service dot of physical unit directions is ≥a+γ and every distinct nonservice dot ≤a−γ. The maximum of this weak-margin value γ is our objective. Since all maxima constructed below have γ>0, the underlying navigation signs are always strict, including nonedges strictly below a. Self-incidence is always present; self margin is irrelevant and dot=1. There is NO claim that the margins are geodesic perturbation tolerance or unnormalized distance differences.

* For Euclidean source navigation, a=1/2 after inversion and normalization. Every physical replacement with arbitrary distinct original source radii preserving these entire optimizer sets is symmetric by the previous directed-to-symmetric proof, and its normalized unit directions preserve the signs. Thus this angular optimum applies even with arbitrary original radii. If one instead defines the directional angular margin in the inverted equation by
      edge i→j: z_i·z_j≥ρ_j/(2ρ_i)+γ,
      nonedge i→j: z_i·z_j≤ρ_j/(2ρ_i)−γ,
  then both directions for a symmetric physical replacement imply the same normalized dot margin about 1/2, and equal radii attain it. The same maximum therefore applies to that directional margin convention. We do not substitute the normalized threshold for an arbitrary distance-weighted objective; all LP costs here are the ordinary common unit costs.
* The same theorem applies to a fixed threshold a on actual unit directions, especially **a fixed true hyperbolic-radius sphere** with a=cosh(radius)/(1+cosh(radius))∈(1/2,1). At that radius the physical dot threshold is exactly a. We do NOT claim the same margin optimum for freely varying hyperbolic radii.

Put
    γ0=(1−a)/(2m−1),
    γ2=(1−a)/3,
    γE=(1−a)m/(5m−4),
    W(γ)=(1+a)/2−3γ/2+2γ/m,
    T(γ)=a−γ+(1−a+γ)/m .
Then the exact maximum, with dimension unrestricted, is:

* **r=2: γ_max=γ2**, attained, and minimum dimension achieving the maximum is exactly m+1.
* **even r≥4: γ_max=γE**, attained, and minimum dimension achieving it is exactly 1+(r/2)m.
* **odd r≥3:** γ_max=γO, the unique positive root in (γ0,γE) of
      W(γ) T(γ)=(a+γ)².
  It is attained by actual unit points. Dimension 2m is necessary and sufficient when r=3. For odd r>3 we prove necessary d≥2m and sufficient d=(r+1)m/2, without claiming those bounds coincide.

In particular at the original Euclidean threshold a=1/2:
    r=2 maximum=1/6;
    even r≥4 maximum=m/(10m−8);
    odd maximum solves (3/4−3γ/2+2γ/m)(1/2−γ+(1/2+γ)/m)=(1/2+γ)².
These finite m maxima are exact; for large m their respective limits are 1/6,1/10,(5−2√6)/2≈0.05051, independent of r within each indicated regime. For every fixed γ less than the corresponding limiting constant, all r,m in that regime admit real replacements at common margin γ in O_{a,γ}(log(rm)) dimensions, matching the elementary Ω_{a,γ}(log(rm)) necessary dimension order for any fixed positive margin. Thus there is a sharp contrast between strict-sign minimum dimension, maximum-margin dimension, and fixed positive margin achievable with logarithmic dimension.

This extends the independent absolute-margin construction, which provided an absolute Euclidean 1/64 margin for all sizes using O(log(rm)) dimensions and a special fixed-shell hyperbolic extension. Its concrete rational coefficient construction is correct and independently replayed here, but the exact maxima, dimension equality and optimized asymptotic constants above are new. The previous full-table margin theorems are distinct, not overwritten.

## 1. All possible replacement tables and the unpaired obstruction

Recall the classified symmetric physical tables: groups form an involution. A fixed group has only self service within it (unpaired). Two exchanged groups each form a clique and share only a perfect cross matching (paired component). Every two distinct components are completely joined. The proof uses unique uniform positive LP optimum (all rows tight of full rank), every mixed optimum pair and the n distinct possible miss patterns; all label degrees regular. In arbitrary-radius Euclidean geometry the one-way miss arcs strictly increase the inverted radius; balanced in/out degrees make those arcs impossible. Thus all physical replacements reduce to this symmetric normalized table. At any fixed angular threshold the symmetry is inherent and the same combinatorial classification follows. Conversely each realizable involution table has the same exact LP optimizer and entire optimal integer pair set.

For an unpaired group with mean \bar u, m points have mutual dots≤a−γ, hence
    ||\bar u||² ≤ T(γ) = a−γ+(1−a+γ)/m.
Two different unpaired groups have all cross dots≥a+γ, so their means have dot≥a+γ. Cauchy–Schwarz forces T(γ)≥a+γ, equivalent to γ≤γ0. In particular any γ>γ0 permits at most ONE unpaired group. Since the number of unpaired groups has the parity of r, no unpaired group is then possible when r is even; exactly one is necessary when r is odd. For r=2 the unpaired–unpaired table is possible as a reference-type symmetric table but has margin ≤γ0<(1−a)/3, and thus is NOT optimal in the maximal-margin problem.

## 2. Means of a paired component and sharp upper bounds

Take one actual paired component A_1,...,A_m and B_1,...,B_m, matched by equal index. Write means \bar A,\bar B, and
    D=(1/m)∑_i A_i·B_i,
    O=(1/[m(m−1)])∑_{i≠j} A_i·B_j,
    S=\bar A·\bar B=[D+(m−1)O]/m.
The service/miss comparisons imply D≥a+γ and O≤a−γ. By the centered array Cauchy inequality and the arithmetic-geometric mean inequality,
    D−S=(1/m)∑(A_i−\bar A)·(B_i−\bar B)
        ≤ sqrt((1−||\bar A||²)(1−||\bar B||²))
        ≤ 1−(||\bar A||²+||\bar B||²)/2 .
In particular D−S=(1−1/m)(D−O)≥2γ(1−1/m). As each group is a clique, each mean norm squared is ≥a+γ+(1−a−γ)/m. Combining the sum of these two lower bounds with the centered upper yields γ≤(1−a)/3=γ2 for every paired component, exactly including finite m.

For a paired component let w_g=(\bar A+\bar B)/2 be its 2m-label mean. By the same upper bound,
    ||w_g||² = (||\bar A||²+||\bar B||²+2S)/4
              ≤ 1/2−D/2+S
              = 1/2+(1/m−1/2)D+(1−1/m) O
              ≤ W(γ).
The last inequality is tight at D=a+γ and O=a−γ because m≥3. This is sharper than bounding D by one separately; it accounts for the centered variance exactly.

For even r≥4, if γ≤γ0 it is already below γE (m(2m−1)>5m−4 for m≥3). Otherwise all groups are paired and there are at least two components; every cross-component label pair serves with margin, giving w_g·w_h≥a+γ. Cauchy then implies W(γ)≥a+γ, i.e. γ≤γE. For r=2 the paired-case γ2 bound was already shown, and the two-unpaired case is inferior.

For odd r≥3, any γ>γ0 leaves exactly one unpaired group and at least one paired component. Their means have dot≥a+γ, hence
    (a+γ)²≤W(γ)T(γ).
On the interval [γ0,γE], W is positive decreasing and T decreasing. At γ0, T=a+γ0 and W>a+γ0, so the right-hand side exceeds (a+γ0)². At γE, W=a+γE and T<a+γE, so the right side is strictly smaller. Whenever T≥0, the difference W T−(a+γ)² is strictly decreasing; if T≤0, that difference is already negative. Thus a unique root γO exists in (γ0,γE), and T(γO)>0. The inequality forces γ≤γO (for larger γ, either the product decreases below the square, or W/T nonpositive and actual mean norms impossible). This establishes the upper bounds at all sizes without assuming equal radii for Euclidean normalized margin.

## 3. Exact physical construction attaining every maximum

At the specified γ_* (γ2, γE, or γO), define positive squared scales
    H=(1−a−γ_*)/2,
    U=2γ_*(m−1)/m,
    W=W(γ_*)=1−H−U.
Choose a common unit axis e0. For each paired component g choose a vector h_g of norm sqrt(H), and a centered regular simplex (u_{g,1},...,u_{g,m}) of vectors each norm sqrt(U), with offdiagonal dot −U/(m−1). The h-axis and the simplex subspace (rank m−1) of each component are perpendicular to each other, to e0 and to the spaces of all other components. Use label vectors
    A_{g,i}=sqrt(W)e0+h_g+u_{g,i},
    B_{g,i}=sqrt(W)e0−h_g+u_{g,i}.
All are unit, of actual real dimension one plus m for each component, and their comparisons are exactly:
    within either clique, i≠j: 1−2γ_* ≥ a+γ_*;
    matched across pair:       1−2H = a+γ_*;
    nonmatched across pair:    a−γ_*.
The first inequality holds since γ_*≤γ2. Across distinct components all dots equal W≥a+γ_* at γE or γO; at r=2 no such comparisons occur. Thus the even cases attain the upper bounds with all signs strict. This actual comparison table is the classified optimizer-preserving involution table, so no optimization set is lost.

For odd r, add the unpaired group in a new perpendicular simplex space of dimension m−1, with labels U_i=sqrt(T)e0+v_i where T=T(γO)>0, v_i centered regular simplex of squared norm 1−T. This scale is positive: T≤a+(1−a)/m<1. Its distinct internal dots equal T−(1−T)/(m−1)=a−γO; all paired/unpaired dots equal sqrt(W T)=a+γO by the defining root. So all odd comparisons have the required exact margin as well. The construction uses total dimension (P+1)m for P=(r−1)/2 paired components. All labels are actual distinct unit vectors (strict signs and the distinct miss patterns suffice to exclude coincidences). These are genuine maxima of the weak margin γ because every required sign is strict and the previous analytic bounds match exactly. If margins themselves were required strictly greater than γ rather than ≥, these exact boundary maxima would instead be supremal values; every smaller γ is achievable with strict margin slack.

## 4. Dimension at attaining the maximal margin

For a paired component attaining equality in the preceding W bound, all the inequalities in §2 must be equalities: D=a+γ,O=a−γ, centered Cauchy and equal-variance arithmetic-geometric mean. Therefore every individual matched cross dot is a+γ, every nonmatch cross dot a−γ, and the centered arrays coincide:
    A_i−\bar A = B_i−\bar B =u_i for every i .
The means have equal norm. Averaging the known constant row and column sums of the cross-dot table shows each u_i perpendicular to both means. Consequently their dot Gram is the regular simplex Gram, with norm² U>0 and rank m−1. The difference h=(\bar A−\bar B)/2 and common component mean w=(\bar A+\bar B)/2 are orthogonal and have squared norms H>0 and W>0 respectively. The paired component's residual span orthogonal to w is exactly the m-dimensional span of h and the simplex.

For r=2 at γ2=(1−a)/3, equality also occurs in the earlier centered bound (since its clique-mean lower and centered upper coincide), so D,O, centered Cauchy and all resulting structure are forced in the same manner. The table cannot be unpaired by γ2>γ0. Thus dimension at least 1+m is necessary, matched by the construction.

For even r≥4 at γE, W=a+γE. Every paired component mean has norm²≤W and any two means dot≥W; equality in Cauchy forces all component means identical with squared norm W, and equality in each component's W bound. Every cross-component individual dot is ≥W, and its average is W, so every one equals W. Subtracting the common mean and using the residual decompositions above, the m-dimensional residual subspaces of distinct paired components are mutually orthogonal. Hence the dimension at maximum is at least 1+(r/2)m, attained by the construction.

For odd r at γO, all paired component means and the unpaired mean must saturate their upper norms and Cauchy equality with one another. All paired component means therefore equal sqrt(W)e0 and the unpaired mean sqrt(T)e0 for a common axis. Equality for the latter's within-group average forces its every nonedge dot to be a−γO, so it has an orthogonal regular simplex residual of rank m−1. The upper W equality forces each paired component's residual rank m as above. Every paired–unpaired individual comparison must be exactly a+γO, since its mean cross dot is that value. Subtracting the means proves the unpaired residual subspace orthogonal to every paired component residual. Thus d≥1+(m−1)+m=2m. For r=3 there is only one paired component and this matches the construction exactly. For odd r>3, W>a+γO, so the same averaging does not force residual spaces of different paired components to be orthogonal; we do not claim the upper construction's dimension is minimal there.

These maximum-margin dimensional equality conditions concern literal realization at the maximal angular γ. They are not in conflict with the strict-sign parity dimension 3 or 2+d_code(m) of the preceding optimizer-preserving theorem; strictly positive margins arbitrarily smaller than the maximum may collapse dimension.

## 5. Sharp asymptotic limiting constants with logarithmic dimension for ANY number of groups

For r=2 the exact constant is (1−a)/3 for every m. For even r≥4, the exact γE tends to (1−a)/5. For odd r≥3, W and T converge to (1+a)/2−3γ/2 and a−γ; the limiting smaller root satisfies
    γ²−(1+8a)γ + a(1−a)=0
and lies below (1−a)/5 and below a. Thus the maximum tends to
    [(1+8a)−sqrt((1+8a)²−4a(1−a))]/2 .
These limits are uniform in r within each regime because the exact finite maxima have no other r dependence. At a=1/2 this gives 1/6,1/10 and (5−2sqrt(6))/2.

We strengthen the dimension statement of the independent absolute-margin proposal. For any fixed γ strictly below the appropriate limiting constant choose g with γ<g below that constant. Build binary sign code vectors in three mutually orthogonal code spaces: component vectors v_j, matching tags z_i, and unpaired tags q_i when odd. Choose all code pair dot magnitudes ≤ρ where ρ>0 is sufficiently small depending on a,g,γ alone. Such codes of any cardinality M exist in O_ρ(log M) dimensions. Greedily choose ±1 sign rows and delete both Hamming balls of radius floor((1−ρ)p/2) centered at the chosen row and its antipode. This forbids both near-identity and near-antipodal correlations; the deleted union has size at most 2 exp(p H_binary((1−ρ)/2)), exponentially smaller than 2^p. Normalizing, we get the required absolute code and logarithmic dimension. Use continuous coefficients
    B²=(1−a−g)/2,
    C²=2g,
    A²=(1+a)/2−3g/2 .
They are positive with sum one. With a common axis w perpendicular to the code spaces, actual labels in paired component j are
    A w+B v_j+C z_i,
    A w−B v_j+C z_i .
Matched opposite label dot equals a+g. Nonmatching opposite dot≤a−g+2gρ≤a−γ for small ρ. Within clique dot≥1−2g(1+ρ)>a+γ since g<γ2. Distinct components have dot≥A²−(B²+C²)ρ>a+γ for g below the even limiting constant (this type is absent for r2). For odd r add unpaired T w+U q_i with T²=a−g>0,U²=1−a+g. Within-unpaired dots ≤a−g+(1−a+g)ρ≤a−γ. Every paired/unpaired dot AT>a+g>a+γ since g is strictly below the odd limiting root. All component comparisons therefore have margin ≥γ, independently of both r and m. Their exact involution table preserves all optimizers.

The total dimension is 1+O_ρ(log P)+O_ρ(log m) plus another O_ρ(log m) if odd, hence O_{a,γ}(log(rm)). Conversely for any fixed angular margin γ>0, every optimizer-preserving table has distinct miss rows (and by symmetry, distinct columns). For two distinct unit labels x,y there is a target z distinguishing their service status. Therefore |x·z−y·z|≥2γ, even if z is one of x,y since its self dot one is ≥a+γ (actual table has at least one offdiagonal edge, so γ≤1−a). Hence ||x−y||≥2γ and Euclidean radius-γ disjoint balls packing into radius-(1+γ) gives
    rm ≤ (1+1/γ)^d,
i.e. d=Ω_γ(log(rm)). This sharpens the earlier fixed-number-component positive-margin observation. It does not assert that exact maximum finite margin can be attained in logarithmic dimension; the even and r2 exact dimension requirements establish otherwise for growing m,r.

## 6. Independent absolute coefficient and actual physical controls

The earlier independent construction's concrete rational coefficients (A,B,C)=(3295,1920,840)/3905 and (T,U)=(481,600)/769 satisfy exact unit norm identities. With absolute correlation ≤1/8 codes they give Euclidean margin ≥1/64 for all sizes. Its fixed-shell hyperbolic threshold 33/65 differs from 1/2 by 1/130, so retained margin ≥1/64−1/130>1/128 is correct. On every fixed hyperbolic shell threshold a∈(1/2,1), alternatively append a common orthogonal axis to the Euclidean directions:
    x' = sqrt(2(1−a)) x + sqrt(2a−1) w',
so x'·y'=2(1−a)x·y+2a−1. This carries threshold 1/2 to a and the verified Euclidean margin to (1−a)/32. More sharply, the optimized coefficient result in §5 already directly applies at that threshold. The proof of maxima is not dependent on this specific absolute construction.

Run:
    node A5-optimizer-multipartite-max-margin-replay.js
The main bank verifies actual algebraic component realization Gram formulas, every optimizer pair and miss-pattern uniqueness, the exact rational finite maxima for r=2 and even r and the unique odd algebraic root via certified rational sign bisection. The brackets are used only for sign comparisons; equality between paired/unpaired dots and threshold at the odd root follows its exact algebraic defining identity, not a float equality. All actual class dots are the displayed physical component-coordinate dot formulas. There are 100 finite maximum banks, thresholds a=1/10,1/2,3/4,99/100, m=3,4,7,12,21 and r=2,3,4,7,10. Their 4,888 physical unit sites give 232,160 actual pair comparisons including 139,328 exact service-margin equalities and 31,824 nonservice margin equalities, with 232,160 optimizer choices checked and exactly 200,336 mixed pairs. The code also independently evaluates four banks of the independent rational absolute construction using 16 rational Walsh directions with one flipped sign in row zero; raw code dots ≤2/16 in absolute value are checked and 72,918 actual offdiagonal unit-vector comparisons certify the full Euro 1/64 and true fixed-shell H 1/128 margins. The minimum actual Euclidean gap is 20137/1219922 and minimum H gap is 349472/39647465 for these banks.

The universal optimality follows from actual mean/centered Cauchy bounds and equality structures in §§1–4; replay verifies their algebraic realizations. The remaining maximal-margin dimension for odd r>3 and arbitrary non-normalized hyperbolic radii are explicitly not classified here. Previous exact full-table comparison dimension and margin theorems are independent of this optimizer-set theorem.
