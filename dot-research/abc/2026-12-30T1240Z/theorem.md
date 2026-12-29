# Sharp width-sensitive actual ellipse shape palettes (co-axial and rotated)

This combines the planar Minkowski-chain VC bound with a new product anchor/triple construction. An actual shape sample fixes semiaxes/scale and orientation, allowing arbitrary translations only (not arbitrary radius after selecting a normalized metric). Let S range over families of actual planar ellipses with Minkowski-summand width at most w, a positive integer, and let n be the site count. Define d=4 for co-axial ellipses, d=5 for arbitrary rotations. Then the sharp worst complete shape-palette size is
    Θ(min{w n³, n^d}).
For fixed heavy fraction 0<α<1 the same order holds with constants depending on α. For symmetric-difference approximation at tolerance δn, writing b=min(n,1/δ), the sharp order is
    Θ(min{w b³, b^d}),
including fixed-heavy-trace approximation. If w is unbounded, interpret the second term as the upper cap. The lower construction uses at most w normalized metric values, each with its own homothetic-scale chain; all actual witness shapes can be arbitrarily near the same reference disk. It confines the requested traces against any replacement ellipse, even outside the source family, under the corresponding coaxial or rotated convention. The claimed quantity samples the actual scale as well as the normalized metric; it cannot be interpreted as a free-scale metric palette.

## Upper bounds

Any finite Minkowski-chain of actual planar convex shapes produces O(n³) traces by the diagonal-crossing VC≤3 proof in c4-planar-chain-cubic-shape-palette-theorem.md. On a finite stock select one witness per trace and partition its (finitely many) shapes into ≤w summand chains by Dilworth, giving O(w n³) total traces. Independently the normalized affine ellipse score arrangement has d real parameters (4 coaxial, 5 rotated), so O(n^d) traces. The hereditary bound on every substock k is the same min(w k³,k^d), and VC dimension at most d. The unit-distance packing proof supplied in c4-affine-law-cubic-palette-theorem.md therefore bounds any δ-separated trace family by O(min(w δ^-3,δ^-d)); if sample size 1/δ exceeds n use the full count. Choose a maximal separated subfamily for a symmetric-difference cover. The arguments restrict to heavy trace families without change. This upper needs no special parametric form for the source shape chains.

## Separate one or two metric coordinates from the three local translation/radius coordinates

Normalize an ellipse score as
    F(p)=||p||²−1+h(p_x²−p_y²)+2k p_x p_y + l p_x + m p_y + c,
with normalized SPD metric Q=[[1+h,k],[k,1−h]]. Coaxial means k=0. Work near the unit-circle point (1,0), with rational circle parametrization U(t)=((1−t²)/(1+t²),2t/(1+t²)). Take positive small κ, ε, μ, θ with μ=ε θ/κ³. Introduce three free variables y=(y0,y1,y2) and metric variables z:
    h=μ z1/8,
    k=μ(z1/8−z2/2) in rotated case, k=0 in coaxis case,
    l=−4h−ε y2/(2κ²),
    m=−2k+ε y1/(2κ),
    c=3h+ε y2/(2κ²)+ε y0.
These are an invertible affine parameterization of all ellipse scores (three y plus one/two z, together d). Reorganize:
    F(p)=||p||²−1+h A(p)+k B(p)
                  + ε[y0+y1 p_y/(2κ)+y2(1−p_x)/(2κ²)],
    A(p)=p_x²−p_y²−4p_x+3,
    B(p)=2p_y(p_x−1).
On the unit circle these are A=2(p_x−1)²=O(t⁴) and B=O(t³). Thus metric effects at the tiny local patch are suppressed, while at the distant anchor U_A=(-1,0) one has A=8,B=0 (metric contribution exactly μ z1), and U_B=(0,1) one has A=2,B=−2 (contribution exactly μ z2). This makes one/two metric coordinates separately specifiable by far anchor pairs without spoiling a three-root local family of full actual circle-like traces.

## Actual sites, polynomial-height roots and parameter budgets

Choose integer m sufficiently large, take m distinct finite-field-encoded roots x_i∈(0,1/4] with gap g and distinct three-element sums separated by g. Explicitly use prime m<p<2m,p>3, encode integers A_i=Σ_{j=1}³ (i^j mod p)(3p)^{j−1}, sort, and x_i=A_i/(4 max A_i), g=1/(4 max A_i). No digit carry and Newton identities give the required sum uniqueness; g is inverse-polynomial in m. For these roots g<1/100.

The following generous fixed powers make all independent approximation errors much smaller than the selected signs:
    η=g⁸,
    θ=τ=ω=g²⁰,
    κ=g⁴⁰,
    μ=g²⁰⁰,
    ε=g³⁰⁰=μκ³/θ.
At each variable base make two actual rational sites
    p_i^σ=(1+ε(x_i³+ση)/2) U(κ(x_i+σ τ)), σ=−1,+1.
For each anchor type j use a list of a_j distinct metric target levels z_(j,i)=i/(4m), i=0,...,a_j−1, with 1≤a_j≤m. Coaxis uses j=1 only; rotated uses j=1,2. At each level make two distinct anchor sites with radial factor
    1+μ(−z_(j,i)+ση)/2
on rational unit-circle directions near U_A or U_B respectively. Choose all angular arguments in the respective shifted rational circle chart in [0,ω], distinct and spaced ≥ω/[4(m+1)], e.g. offsets ω(2i+1+(σ+1)/2)/(2(a_j+1)). Different clusters across the three patches are far separated.

Any site can also be expanded to a cluster of arbitrarily many points at the same radial factor with tiny distinct angle arguments within one quarter of the smallest original separation in its patch. For variables choose extra argument size <κτ/4; for anchor patches <ω/[16(m+1)]. All points are strictly exposed by their own unit radial directions. In the same cluster equal radii give strict exposure. Across clusters the minimum angular gap is bounded below by a constant times κτ (or the larger anchor gap); its squared angular support separation is Ω(g¹²⁰), overwhelmingly bigger than every radial perturbation O(μ)=O(g²⁰⁰). Use exact identity 1−U(t)·U(v)=2(t−v)²/[(1+t²)(1+v²)]. Thus the actual rational stock remains strictly convex and of O(log m + log cluster count) coordinate bit length.

## Uniform coefficient error and global two-block localization

Set e=10⁴ g²⁰. For each variable site the following actual global score estimate holds for all real y,z:
    |F(p_i^σ)/ε − [x_i³+ση+y0+y1 x_i+y2 x_i²]|
                ≤ e(1+||y||∞+||z||∞).                    (1)
To verify, the radial score has error ≤ε. On this patch |t|≤κ and |t/κ−x_i|≤2τ, so the free feature p_y/(2κ) differs from x_i by O(τ+κ²+ε) and (1−p_x)/(2κ²) from x_i² by O(τ+κ²+ε/κ²). On the unit direction A≤8κ⁴ and |B|≤8κ³; radial change adds at most 10ε to each. Multiplying the metric feature by μ/ε=θ/κ³ yields <100θ times ||z||∞ in either rotated or coaxis basis. These bounds fit the conservative e.

For each type-j anchor at level Z=z_(j,i) the score similarly obeys uniformly
    |F(p_(j,i)^σ)/μ − [−Z+ση+z_j]|
                ≤ e(1+||y||∞+||z||∞).                    (2)
Here the radial error is ≤μ, the free feature magnitude after scaling ε/μ is O(κ/θ)=O(g²⁰), and anchor-angle/radial shifts perturb the unit metric features by O(ω+μ), since the quadratic feature derivatives are bounded on the [-2,2] square. The exact anchor unit values are as above, and small cluster shifts respect these bounds.

For any selected triple I of variable bases let W_I(x)=Π_{i∈I}(x−x_i)=x³+y2^I x²+y1^I x+y0^I. Its coefficients satisfy ||y^I||∞≤1, and y2^I=−Σ_{i∈I}x_i varies by at least g across distinct triples. Choose one target level Z_j for each anchor type, and use z=(Z_1[,Z_2]), all coordinates in [0,1/4]. At y=y^I and these z values the uniform error <3e≪η shows exactly the following strict requested trace: each of the selected root-sign pairs and selected anchor-sign pairs splits minus-in/plus-out; each unselected variable pair follows sign W_I(x_i), of absolute value ≥g³; each unselected anchor pair follows sign z_j−z_(j,i), of magnitude ≥1/(4m)≥g. All samples, including clusters, have true strict signs. Q is SPD because |h|,|k| small, and at least one included site gives positive completed-square radius.

Conversely any candidate ellipse obeying one matching sign representative per selected variable and anchor sign satisfies, from (1) and the 3×3 Vandermonde inverse bound J=6g^-2,
    ||y−y^I||∞≤J[η+e(1+||y||∞+||z||∞)].
Equation (2) gives the same bound for ||z−Z||∞ with J replaced by one. Put D0=max(||y−y^I||∞,||z−Z||∞). Rearranging yields
    D0≤J(η+3e+2eD0)≤4Jη=:ρ<g/100,
because 3e<η and 2Je<1/2. This is global even for initially arbitrarily distant candidate parameters. The target metric groups therefore have disjoint feasible z intervals; within a group the target triple y2 intervals are also separated.

## Actual shape incompatibility within a fixed metric group

A normalized metric Q and its squared ellipse radius M together determine an actual centered shape uniquely. The exact completed-square formula is
    M=1−c+(l,m) Q^(-1) (l,m)^T /4.
Suppose the *same actual shape* supplies two of the requested traces. It has identical normalized metric h,k, hence identical z, forcing equal anchor targets by the preceding disjoint z bands. If the target triples differed, their candidate y2 values differ by at least g−2ρ, whereas ||y||∞ and ||z||∞≤2 for both.

With identical h,k, the additive constant difference obeys
    |Δc|=|ε Δy2/(2κ²)+ε Δy0|
          ≥ (ε/κ²)(g/3),
using |Δy0|≤4, g−2ρ>0.98g and κ²≪g. On the other hand all linear coefficient vectors (l,m) have norm ≤10μ because ε/κ²=μ κ/θ≪μ; their difference for fixed metric has norm ≤4ε/κ², and ||Q^(-1)||≤2. The completed-square center correction difference has absolute value at most 1000 μ ε/κ²≪(ε/κ²) g/3. Thus the squared radius difference cannot vanish, contradiction. This conditional radius argument is required because, across varying metric choices in a narrow anchor band, the additive constant also depends on the metric; it does not assume absolute pairwise disjoint radius intervals independent of Q.

We have proved pairwise incompatibility over arbitrary replacement *actual shapes*, not merely distinct chosen witnesses. Each of the product metric levels is one fixed SPD metric with a free radius chain. The entire lower source family may be just the union of these fixed metric chains (or the finite witness shapes themselves). Its Minkowski width is at most a_1 (coax) or a_1 a_2 (rotated). Requested traces number
    binom(m,3) a_1                     (coaxial),
    binom(m,3) a_1 a_2                 (rotated).
Their full traces are distinct because selected root/anchor bases have split signs and all others have unsplit signs. Choosing m proportional to n and levels with product ≤w and individually ≤m gives Ω(n³ min(w,n)) or Ω(n³ min(w,n²)), respectively: when w≤m choose w levels in the first anchor, one in the second; for m<w≤m² take m and floor(w/m); above m² cap both. The actual witness metric/scale values tend to the unit reference disk as the constants shrink, so they may all be inside an arbitrarily small fixed shape-space neighborhood. Additional sites may be placed in existing clusters.

## Heavy and approximate lower variants

For any fixed α<1, restrict the triple root choices to three windows of width floor((1−α)m/100), two neighboring rank windows near m/4 and the final window. The negative regions of the monic cubic occur before the first root and between the second and third, so at most 3 window-width nonselected bases are positive; each chosen root has only one excluded sign. Restrict the anchor-level budgets a_j≤c_α m, where c_α=(1−α)/100, taking at least one level when m is large. This makes the entire bank heavy even if *all* anchor signs were excluded: the total excluded number of clusters is at most 10(1−α)m/100+3, and there are at least 2m clusters. Under balanced cluster multiplicities L,L+1 their size ratio at most two preserves the same α margin for large m. The level product remains within a constant α-dependent factor of min(w,m) or min(w,m²), and the root count stays Ω_α(m³).

For δ-approximation choose m a sufficiently small constant times b=min(n,1/δ), with the constant also depending on α if needed. There are at most 6m clusters in the rotated construction, and choosing m≤b/24 ensures balanced multiplicities all strictly exceed δn. Any candidate trace approximating a requested trace within δn must match at least one point from every selected variable/anchor sign cluster. Therefore the global localization and conditional shape incompatibility proof applies verbatim. One sampled shape cannot approximate two distinct chosen trace requests. This gives the stated approximate lower min(w b³,b^d), with the constant baseline for bounded b or bounded α-adjusted m. The unrestricted exact lower is the same argument with no multiplicity budget.

## Exact independent controls

The standard-library Fraction replay independently constructs the physical rational sites in all three patches, verifies actual convex exposure, coefficientwise global error bounds on every real site's score, and checks every requested trace via both raw quadratic and actual completed-square radius formulations. The coaxial stock has 16 sites, three normalized metric chains and 30 distinct incompatible trace-shape witnesses; the rotated stock has 20 sites, six metric chains and 60 witnesses. All 1,680 real signs and exact distinct actual shape parameters pass. The analytic conditional-radius localization, not just inequality of witness parameters, delivers the global lower. No floating geometry or optimizer is used.
