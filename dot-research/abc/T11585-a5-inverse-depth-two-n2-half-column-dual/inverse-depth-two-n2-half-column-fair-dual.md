# Exact inverse n=2 uniform phases on the entire half-column pure-core class

This is a new global-within-class fair-only theorem at a=m/(2m+1), independent of the previous local spectral rigidity theorem. It does NOT establish unrestricted D(q+a), because actual q pure rows and residual margins≤1/2 remain assumptions.

For every integer m≥2 put

    b=1/(2m+1), a=m b=(1−b)/2, A=a−b,
    A_s=1−2b, K=2a²+b², E0=aK,
    β=2b−3K<0.

Consider any full row-one bank containing q actual pure unit rows per column; after removing those rows, every residual margin belongs to [0,1/2], the mean residual margin is a, and common limiting type-average residual raw energy is e. Arbitrary fragmentation and finite type proportions. **Theorem:** e≤E0. Uniform stars (two unsplit pieces per row, one small b, m small per split column) achieve E0. No covariance condition is needed for this upper. q≥1 corresponds to geometric ratios; q=0 is the analogous abstract residual theorem.

Since E0<a², this is beyond the single-column saturation bound. The restriction on residual margins is a fixed, macroscopic range, not a small-deviation or local condition.

## 1. Price and row inequality

Define piecewise prices for fragment s≤1/2:

    p_s(s)=s(s²+A_s s−2a²),                     0≤s≤1/3,
    p_m(s)=−p_s(1−2s)/2,                       1/3≤s≤1/2,
    p(s)=p_s(s) at s≤1/3, p_m(s) otherwise.

At 1/3 the actual price is the small branch, intentionally lower than the medium limit. Since p_s(s)/s increases on this range and its value at 1/3 is −(3b−1)²/18<0, all positive small pieces have negative price. Small p_s is strictly convex and superadditive on feasible sums≤1/3 (the polynomial difference is uv[3(u+v)+2A_s]≥0). Medium p_m is concave.

Every row summing to one with all fragments≤1/2 contains at most two medium pieces strictly above 1/3.

- No medium: sum of prices nonpositive.
- Two mediums of total 1−t, remaining t<1/3: Jensen gives total medium price≤2p_m((1−t)/2)=−p_s(t), while all small prices sum≤p_s(t). 
- Exactly one medium s∈(1/3,1/2]: other small mass is 1−s∈[1/2,2/3). A convex maximization over each small piece's interval [0,1/3] subject to fixed sum has a vertex with as many full 1/3 pieces as possible and at most one remainder. Thus their small price sum is ≤p_s(1/3)+p_s(t), where t=2/3−s∈[1/6,1/3]. The exact polynomial certificate

    p_s(2t−1/3)/2−p_s(1/3)−p_s(t)>0

holds on this entire box and cancels the sole medium price. For independent algebra, the difference is [9b²−72bt²+48bt−14b+108t³−36t²−12t+5]/36; substitute t=(1/6+(1/3)y)/(1+y), b=1/(5+z), y,z≥0, and its rational numerator and denominator have positive coefficients (see explicit certificate table below).

Thus every residual row satisfies Σp≤0.

## 2. Column dual lemma

For every residual r with sqrt(E0)<r≤1/2 there is positive c=c(r) such that EVERY partition of r obeys

    Σ p(s)−c Σ s² ≥ β(r−a)−c E0.                     (ColumnPrice)

We give exact algebra and coefficient certificates over the entire unbounded integer m range.

Write x=r−a, P0=a²−E0=a b A, Γ=r²−E0=P0+2ax+x²>0, J=2bA+(3+2b)x−4x². Since E0≥(2/5)*(9/25)=18/125>1/9, r>1/3 and hence p(r)=p_m(r). The following exact identities hold:

    p_m(a+x)=P0+(2b−K)x−2(1+b)x²+4x³,
    c=[p_m(r)−βx]/Γ=1−xJ/Γ,
    2Γ−aJ=x[a(1−2b)+(2+4a)x].

For 0≤x≤b/2, J>0; c≤1. Further

    (c−A_s)Γ=2bP0+2b(a+b)x−3x²+4x³.

The right side is strictly concave in x on this interval (second derivative −6+24x<0); its value at x=0 is positive, and at x=b/2 equals b²(1/4−b+3b²/2)>0. Thus c>A_s>0 throughout.

For x<0 set v=−x. Since E0/a²=K/a≥1−b≥4/5>(8/9)², 

    0<v<a−sqrt(E0)≤(9/17)b A.

Also bA=(b−3b²)/2≤1/24. Hence

    J≥bA[2−(3+2/5)(9/17)−4(9/17)² /24]>0.

Consequently c>1>A_s. All c positive, c>A_s uniformly.

Define the small-piece lower envelope:

    L(c)=min_{0≤s≤1/3} [s²+(A_s−c)s−2a²].

Every small fragment contributes p_s(s)−c s²≥s L(c). We need prove

    H=r L(c)−βx+c E0≥0,                              (Small)

with strictness for x≠0. The minimizing s is (c−A_s)/2 while c≤A_s+2/3 and otherwise 1/3.

## 3. Exact positivity of Small

For the uncapped branch write k=c−1. Direct algebra yields

    H=2(K−b)x+k[a(K−b)−b x]−r k²/4.

For x≥0 we automatically have c≤1 and thus uncapped. At x=0 equality. For x>0 define

    N=H Γ²/x²,

substituting k=−xJ/Γ in this expression. The substitution x=b y/[2(1+y)], b=1/(5+z) makes N a positive rational function with all positive numerator and denominator coefficients, degrees (5,6) and (5,7), respectively, in (y,z). This exact polynomial certificate proves H>0 for every 0<x≤b/2, including endpoint (take leading y coefficient). Coefficient list is recorded below and the independent symbolic verifier derives it directly.

For x<0 and capped c≥c_cap=A_s+2/3, H is affine increasing in c since its slope E0−r/3≥a(K−1/3)>0 (K≥9/25>1/3). At c=c_cap, L=−2a²−1/9. Thus

    H≥Hcap=r(−2a²−1/9)−βx+c_cap E0>0.

The positivity of Hcap over v=−x∈[0,(9/17)bA], b≤1/5 is certified by v=(9/17)bA y/(1+y), b=1/(5+z); all coefficients positive (below).

For x<0 and uncapped, v=−x, k∈[0,kcap] with kcap=2/3−2b. Set k0=2v/a and

    B=a(1−2b)−(2+4a)v,
    M=a(K−b)+b v−(a−v)(kcap+k0)/4.

Both B,M are positive on the full v box by the same rational coefficient certificate. The identity 2Γ−aJ above gives

    k=k0+v² B/(aΓ) ≥ k0,   Δ=k−k0≥0.

At k0, H(k0)=(2ab−r)v²/a². By exact difference of quadratics and k≤kcap,

    H(k)−H(k0)
      = Δ[a(K−b)+b v−r(k+k0)/4] ≥ Δ M.

Hence

    H(k) ≥ (v²/(a²Γ)) N2,
    N2=(2ab−r)Γ+a B M.

For every m≥3, b≤1/7, substituting v=(9/17)bA y/(1+y), b=1/(7+z) certifies N2>0 by all positive coefficients. For the exceptional m=2,b=1/5, split v at bA/10. For v≤bA/10 use directly the uncapped H numerator N at x=−v, whose exact polynomial is

    N=(1250000v⁵+1375000v⁴−189375v³−56750v²−2380v+72)/312500.

Substitute v=(bA/10)y/(1+y) at b=1/5; all positive coefficients. For v≥bA/10 use N2 and v=[bA/10+(9/17)bA y]/(1+y), again at b=1/5; its numerator has all positive coefficients. This covers every uncapped negative-x case.

## 4. Transparent coefficient certificates (descending lexicographic monomials)

The coefficients below are those of rational numerators after exact symbolic factor/cancellation and common integer factors removed; all listed cases have positive denominators with nonnegative coefficients. For b bounds use b=1/(d+z) with d=5 unless specified. Each relevant box interpolation uses y∈[0,∞), including upper endpoint by its positive leading y coefficient. These explicit certificates are finite exact algebra for infinitely many real b in the stated intervals, not numerical sampling.

- Hpos N, (5,6), 42 terms: [6,127,1075,4552,9674,8411,455,26,533,4370,17920,36824,30689,1006,44,871,6903,27456,55270,46937,5079,36,685,5228,20164,40192,36459,8836,14,254,1852,6888,13604,13248,4784,2,34,232,812,1536,1488,576].
- One medium row, (3,2): [2,8,8,6,24,24,10,60,104,5,34,63].
- Negative-x B, (1,3): [17,168,565,696,17,204,799,1020].
- Negative-x M, (2,4): [578,7497,36062,75330,57140,1156,15300,74545,157590,120904,578,7803,38726,83232,64736].
- Negative-x N2 for m≥3, d=7, (3,7): [9826,363851,5770650,50835775,268769570,853179726,1506116844,1140686928,29478,1086351,17063325,148062639,766482315,2366962938,4036816872,2932811712,29478,1081149,16805061,143321169,723160365,2154522744,3500519436,2384721648,9826,358649,5512386,46098679,225526352,641264412,971359056,594276480].
- Capped Hcap, (1,4): [34,319,1092,1628,896,34,391,1632,2924,1904].
- m=2 direct small-v N: [192375729,997412850,2062949625,2128162500,1095250000,225000000].
- m=2 large-v N2: [434957500,955355800,569894995,50274729].

All polynomials above are derived directly from the displayed expressions in the independent SymPy verifier, which checks numerator and denominator coefficients and endpoint leading terms. This closes Small rigorously.

## 5. Finish the column inequalities and aggregate

For an all-small column, sum small lower envelope and Small. Otherwise r≤1/2 permits exactly one medium entry P>1/3, all others small. The price-energy contribution is at least

    p_m(P)−cP²+(r−P)L.

This is strictly concave on [1/3,r], so its minimum is at an endpoint. At P=r equals βx−c E0 by c definition. At P=1/3, the medium limiting price −p_s(1/3)/2 exceeds the actual negative p_s(1/3); hence the value is at least r L≥βx−c E0. This proves ColumnPrice.

Suppose a fair bank within the stated pure-core, half-margin class has e>E0. Every fixed limiting residual type margin r_i has r_i²≥e, so r_i>sqrt(E0) and its actual margins eventually inside the dual domain. Apply ColumnPrice to each actual residual column and compare its sum to the row sum of prices≤0. After bank averaging and limit,

    0≥β (a−a)+(e−E0)Σ_i π_i c(r_i)>0,

contradiction. The uniform Euclidean star construction achieves E0. The proof needs neither row/column degree nor any spectral information.

When q≥1 this is an exact restricted geometric transport invariant: a real pure-core realization satisfies PSD at the uniform margin by symmetry, while the upper bounds even the larger fair-only class. It is not unrestricted D because columns with residual margin above 1/2, large integer parts, or no actual q pure rows are excluded. Extending price beyond 1/2 is a separate open issue.