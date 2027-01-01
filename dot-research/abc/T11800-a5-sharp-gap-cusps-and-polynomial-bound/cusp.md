# Sharp two-sided linear gap cusp at every proper depth-two rational phase

This establishes a genuine local asymptotic quantitative law for the STRICT-GAIN region adjacent to every isolated nonreciprocal equality phase. Unlike the conservative universal rational denominator estimate, this gives the sharp exponent on both sides of each proper depth-two ratio. It does not compute the exact slope constants or treat the accumulation phases at reciprocal fractions/integers.

Fix n≥1,m≥2 and

    a0=m/(nm+1), b0=1/(nm+1),
    K0=n a0²+b0², E0=a0 K0.

For every integer q≥1 there exist ε0,c,C>0 depending only n,m (uniform in q) such that for every real a with 0<|a−a0|<ε0,

    c |a−a0| ≤ D(q+a)−E(q+a) ≤ C |a−a0|.

Thus the zero of the true unrestricted energy gap is a two-sided linear cusp in order of magnitude. The lower proof uses two explicit natural families of actual trees approaching a0 from opposite sides; both employ the exact singleton-type covariance identity. The upper is a stability consequence of the already proved global phase duals. This is not an explicit value of D at general strict ratios.

## 1. Shared tree facts and singleton PSD for either perturbation sign

Use the rational Euclidean tree construction and node potentials ℓ of rational-depth-three-plus-global-strict-gain-euclidean-tree-potentials.md. On a tree with T columns a selected column receives margin perturbation z; every other column receives −z/(T−1). Its exact internal flow correction is supported on old edges. For any edge, its derivative with respect to z equals the sum of designated column derivatives on its COLUMN-SIDE component (the side containing its column endpoint after cutting the edge), since row derivatives zero and the edge flows from row to column. In particular every edge derivative has absolute value at most one.

For the two selected-column choices below, let S_C(z) be selected energy and B_C(z) total energy per T. Their derivative at zero satisfies B_C'(0)=(ℓ_C−meanℓ)/(T−1). We will use a mixture over ONLY two choices, assigning the selected column to singleton type A of proportion1/T and others to B. If base weights w,1−w make selected expected energy equal E(a), an exact repaired weight at z is obtained from

    f_C(z)=S_C(z)−B_C(z),
    w(z) f_I(z)+(1−w(z)) f_J(z)=0.

Whenever base energies differ by a fixed positive constant and w stays away from0,1, the derivative bounds |S'|≤2 and |B'|≤2 give w(z)=w(0)+O(|z|) uniformly, so exact rational perturbations preserve positive probability. (Quadratic terms are bounded uniformly here as shown below.) The expected common energy is then exactly the repaired expected B.

The genuine covariance verification uses the exact singleton identity of the rational converse. At full mean μ=q+a, full energy q+e, selected margin μ+z, the entire two-type deficit is F_AA times the 2×2 Laplacian, where

    F_AA=(1/T²)[(μ+z)²/μ−(q+e)]
         =(1/T²)[a−e+2z+z²/μ].

For z>0, this is positive by e≤a. For z<0 of sufficiently small FIXED magnitude, it remains positive uniformly in q provided a−e is bounded below by a positive constant. Near the fixed proper phase a0, the Euclidean baseline has a0−E0>0; our perturbations change common energy by O(|z|/T), so such a uniform negative step is admissible. Thus both signs are available here; no alleged PSD preservation by arbitrary transport is used.

### Bounded-subtree derivative and quadratic estimates

In both explicit tree families there is one central root, O(1) central attachments, and ℓ child subtrees each having at most a fixed number of original nodes depending only n,m. The selected column is either in the central attachments or one child subtree. Every edge outside the central attachments and possible selected subtree separates a detached subtree of bounded size, not containing the selected column. Its prescribed column-sum derivative (or the negative, if the column-side is the complement) has magnitude at most L/(T−1) for fixed L. The O(1) exceptional edges have derivative≤1. Since there are O(T) edges, uniformly for each selected choice

    Σ_edges |derivative|=O(1),   Σ derivative²=O(1).

Hence

    B_C'(0)=O(1/T),   quadratic coefficient of B_C=O(1/T).

Also S_C quadratic coefficient bounded O(1): it is a subset of the same square-derivative sum. These estimates justify the uniform probability repair above. For two candidate choices I,J, B_I(0)=B_J(0)=E(a), so |B_I(z)−B_J(z)|=O(|z|/T) for bounded small |z|. Therefore the exact fairness-weight correction changes total expected energy by only O(z²/T). This is stronger than the generic denominator-based estimate.

## 2. Right-side explicit depth-three family

Take a_ℓ=[0;n,m,ℓ] with integers ℓ≥2. Its reduced denominator and numerator are

    T=(nm+1)ℓ+n,      P=mℓ+1,

and residuals satisfy

    a=P/T=a0+1/[(nm+1)T],
    b=1−n a=ℓ/T,     c=a−m b=1/T.

The Euclidean tree has one central original row with n unsplit a leaves. It attaches ℓ core columns by edges c; each core column has m child original rows via edges b, each child row carries n unsplit a leaves. Thus each detached child tree has exactly L=1+n m original columns (and bounded row count), while the central row has n leaves. This is the exact Euclidean recursion for these fractions.

Let A=a² be any leaf energy and B=m b²+c² any core-column energy. The uniform proportion of leaf columns is p=n a=1−b, so E(a)=p A+b B. For large ℓ the energy gap A−B→m(m−1)b0²>0 and p,b stay away from zero.

Choose gauge central row potential zero. A central leaf U has ℓ_U=2a, a core column V has ℓ_V=2c, and every child-row leaf has potential 2a−2(b−c). Select U with probability p and V with probability b. This is exactly fair at z=0 because their weighted base energy equals E(a). The uniform average potential is lower than this selection's expected potential by

    2 n m b (b−c),

since there are n m b T child-row leaves. This has a fixed positive lower bound for large ℓ. The selected-column derivative formula gives a positive derivative ≥c1/T with respect to z.

Choose selected perturbation z=+x with fixed small rational x>0. We must preserve the tiny c edges despite x independent of T. For every central-to-child core edge, its column-side component is the detached child tree of L columns. If selected column lies in that child subtree, its edge derivative is nonnegative; otherwise derivative is −L/(T−1). Thus every DECREASING c edge loses at most x L/(T−1)≤1/(2T) by choosing x≤1/(4L) (T≥2). All a,b edges are uniformly bounded away from zero and have derivative magnitude≤1, so small constant x preserves them too. All row sums and designated col margins remain exact.

By section 1 the two-choice fairness repair is O(x) and corrects energy by O(x²/T). The uncorrected energy's quadratic coefficient is nonnegative. Choose fixed sufficiently small positive x independent of ℓ; then the repaired common residual energy satisfies

    e−E(a) ≥ c2 x/T >0.

True PSD follows from singleton-high identity. Hence for all large ℓ,

    D(q+a_ℓ)−E(q+a_ℓ) ≥ c3/T = c3(nm+1)(a_ℓ−a0),

uniformly in q.

## 3. Left-side explicit depth-four family

Take a_ℓ=[0;n,m−1,1,ℓ], ℓ≥2. These approach a0 from below. The reduced numerator/denominator and remainders are

    P=mℓ+m−1,
    T=(nm+1)ℓ+n(m−1)+1,
    a=a0−1/[(nm+1)T],
    b=(ℓ+1)/T,   c=ℓ/T,   d=b−c=1/T.

Here the Euclidean second quotient is m−1≥1, third quotient one, fourth quotient ℓ. The actual tree consists of one central CORE COLUMN, which attaches m−1 original rows via edges b (each such row carries n a leaves). It also connects via ℓ edges d to ℓ original row-rooted child components. Each child component root row carries n unsplit a leaves and a child core column via one edge c; that core column attaches m−1 child original rows via b, each with n unsplit a leaves. Thus every detached child component contains L=1+n m columns, and the central attachments are fixed-size. All entries and counts follow directly from the first four Euclidean stages.

The central column's raw energy is

    B=(m−1)b²+c d,

because it has m−1 entries b and ℓ entries d. Each child core column has energy C=(m−1)b²+c². All leaves have energy A=a². Limits are

    B→B0=(m−1)b0², C→C0=m b0², A→A0=m² b0².

Since m≥2, A0>C0>B0. The central column has asymptotically negligible fraction; all child core columns together have fraction ℓ/T=c→b0, so E(a)→E0=(1−b0)A0+b0 C0 in (B0,A0).

Choose gauge central column potential zero. A child root row has potential 2d (its central edge d), so a root leaf U in a child component has potential ℓ_U=2a−2d→2a0. The child core column has potential 2c−2d→2b0, and its b-child rows have potential 2b−(2c−2d)=4d, so their leaves also have potential tending 2a0. The finitely many central-attached leaf rows are negligible in the uniform average. Consequently the mean potential tends

    (1−b0)2a0+b0·2b0.

Select only U and central column V, with weights w=(E(a)−B)/(A−B) on U and 1−w on V. This is exact base fairness, and weights stay away from0,1. Their expected column potential minus the uniform mean converges to

    2a0 [ (E0−B0)/(A0−B0) ] − [(1−b0)2a0+2b0²]
      = −2 b0²(m−1)²/(m²−m+1)<0.

Thus the expected total derivative with respect to positive selected z is ≤−c4/T. We use NEGATIVE z=−x, with fixed small rational x>0, so the expected energy derivative with respect to x is positive ≥c4/T.

Check small d edges: each connects a child original row to central column. Its column-side is the COMPLEMENT of the detached child subtree of L columns. If selected column lies outside that child subtree, its derivative with respect to x (selected margin −x, all others +x/(T−1)) equals −L/(T−1) (the child sum is positive and column-side is complement). If selected lies inside, derivative is nonnegative. Thus every d edge that decreases loses at most x L/(T−1)≤1/(2T) with x≤1/(4L). All other masses a,b,c are uniformly bounded away from zero; choose smaller constant x if needed. Row sums and col margins exact.

Use two-choice exact fair repair and derivative bounds from section1. The energy correction is O(x²/T), while uncorrected gain≥c4 x/T. Choose fixed small x to preserve positive gain. The common residual e also obeys e=E(a)+O(x/T), so a−e≥g0>0 for large ℓ since a0−E0>0. Shrink fixed x≤g0/4 if needed; singleton-low PSD then valid for every integer q. Hence

    D(q+a_ℓ)−E(q+a_ℓ) ≥ c5/T = c5(nm+1)(a0−a_ℓ)

for all sufficiently large ℓ, uniformly in q.

## 4. Extend lower bounds from the two exact families to EVERY nearby real ratio

D is monotone in full mean μ (previously established by appending zero-centered mean rows), and E is globally 3-Lipschitz (rational table scaling/fill proof in rational-strict-gain-polynomial-gap-and-uniform-energy-lipschitz.md). On either side the displayed a_ℓ is monotone tending a0, denominators affine in ℓ, and successive gap magnitudes to a0 are Θ(1/ℓ) while adjacent spacing is O(1/ℓ²).

For any real a>a0 sufficiently close choose a depth-three family member a_ℓ≤a<a_{ℓ−1}. Then δ_ℓ=a_ℓ−a0 is comparable to δ=a−a0, and 0≤a−a_ℓ≤C δ². For any a<a0 sufficiently close similarly choose a depth-four family member a_ℓ≤a<a_{ℓ+1}, with δ_ℓ=a0−a_ℓ comparable to δ=a0−a. In both cases

    D(q+a)−E(q+a)
        ≥ D(q+a_ℓ)−E(q+a_ℓ) −3(a−a_ℓ)
        ≥ c' δ−C' δ² ≥c δ

after shrinking the neighborhood. This proves a uniform lower bound on both sides for all real a, not just rational subsequences.

## 5. Matching upper bound from stable phase duals

The upper D(q+a)≤q+E0+O(|a−a0|) near each fixed proper depth-two phase is obtained directly from the earlier full phase proofs, not from the weaker global Hölder modulus. Put δ=a−a0. Consider any attainable common full energy q+e. If e≤E0 the upper is immediate. Otherwise e≥E0 and every full type margin q+r_i satisfies r_i≥sqrt(E0) by the single-column cap, with mean residual a'=a0+δ. Shrink neighborhood so a'∈(0,1).

### n=1 or n=2

The exact full fair-only price dual at the base a0 gives, for every actual full column above the threshold, a positive coefficient c_i with

    Σ_col price ≥ β(M_i−q−a0)+c_i(e_col−q−E0).

These are column inequalities independent of table mean. All allowed coefficients have a uniform positive lower bound c_min>0 for fixed base n,m: n=1 low c≥a0−b0 and high c*>0; n=2 low c≥A_s, bridge c≥c*, upper c*. Summing actual row-price inequality gives

    0≥β δ + (e−E0)Σπ_i c_i.

For δ≥0 this implies e−E0≤(|β|/c_min) δ; for δ<0 no e>E0 satisfies it (or simply use monotonicity). Limit rounding handled exactly as in base scalar dual. Constants depend only phase, not q.

### n≥3

Use the base clipped reciprocal spectral dual parameters a0,b0,K0, threshold caps R_s,R_h, scores and charges. Its full row inequality depends on row sum1 and fixed base parameters, not actual table mean; every cap lower bound still valid since r_i≥sqrt(E0). Define α_g,α_h,α,H exactly as in base proof with mean now a'=a0+δ. Then

    Σπ_i r_i u_i=δ−a0 α,
    H'=H+δ/a0≥γ_g α_g+γ_h α_h≥0,

the second identity by the same reciprocal variance bound since a0−E[R]=-δ+R_s α_g+R_h α_h. Also R_s α≤a'−sqrt(E0). The base proof has a strict margin α<b0/2 at δ=0, so shrink the neighborhood to retain α<b0/2 for all such means.

FullPrice changes exactly to qU2+e Cbar−E0+(2b0−K0)δ−2a0 b0 α−2a0²α_g. True full covariance after centering now uses actual mean q+a', and the score mean is −qH+δ−a0α. Combining gives

    e(1+H)² ≤ E0+(K0−2b0)δ+2a0 b0 α+2a0² α_g
                     −qH²+(qH+a0α−δ)²/(q+a').

For v=a0α−δ the last two terms equal

    v²/a'−[q a'/(q+a')](H−v/a')² ≤ v²/a'.

Since α bounded, a' near positive a0, v²/a'=a0 α²+O(|δ|), with constants independent q. Also H bounded in absolute value by fixed cap range, e≤a'≤1, and H'−H=δ/a0; hence replacing e(1+H)² by e(1+H')² costs at most O(|δ|). Thus

    e(1+H')² ≤ E0+2a0 b0 α+2a0² α_g+a0 α²+O(|δ|).

The original strict penalty dominance at base applies unchanged to H'≥weighted γ sums and α<b0/2:

    E0[(1+H')²−1] ≥2a0 b0 α+2a0² α_g+a0 α².

Indeed its linear part strictly dominates for α>0 by K0γ_g>a0+5b0/4, K0γ_h>5b0/4; at α=0 obvious. Subtract to conclude e−E0≤O(|δ|). This argument works even if H is negative at the perturbed mean; H' is the nonnegative replacement. No actual pure core is assumed.

Taking the supremum over actual finite-type dominated-fair banks gives D(q+a)≤q+E0+C|δ| in all cases. Since E(q+a)=q+E(a) and E 3-Lipschitz, the desired gap upper follows.

## 6. Scope and significance

We obtain a sharp two-sided first-power law, with implicit strictly positive finite constants depending on isolated proper depth-two phase, and uniform over integer q. The phenomenon is arithmetic and geometric: right side a final row-star with many tiny c edges, left side a final column-star with many tiny d edges; the selected-margin perturbation uses opposite signs so every tiny edge that decreases loses only order 1/T, permitting a fixed finite perturbation. The singleton PSD identity accommodates both signs thanks to the uniform row-energy deficit.

This is stronger than the polynomial denominator lower bound and generic Hölder upper. It still does not supply exact slope constants or D values off the equality set. Reciprocal/integers are accumulation phases rather than isolated zeros; no two-sided positive linear bound is possible uniformly there because other exact phases accumulate. Their envelope/cusp scaling remains a separate question.