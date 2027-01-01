# Sharp cubic left accumulation envelope at reciprocal phases

At every proper depth-two rational phase the previous result gives a sharp two-sided linear gap cusp. This theorem describes a different regime: infinitely many such equality phases accumulate at a reciprocal from the left, and the largest possible strict gap decays with third power, not first or second power.

Fix an integer n≥1. Let a approach 1/n from below, through real values with floor(1/a)=n, and put b(a)=1−n a. For all integer q≥1 there are positive constants c_n,C_n,ε_n independent of q such that

    0 ≤ D(q+a)−E(q+a) ≤ C_n b(a)³         whenever 0<b(a)<ε_n.

Moreover there is an explicit rational sequence a_m^*=[0;n,m,2]→1/n from below with

    D(q+a_m^*)−E(q+a_m^*) ≥ c_n b(a_m^*)³

for every sufficiently large m, same c_n and every q. Hence the left envelope exponent three is SHARP:

    0 < limsup_{a↑1/n} [D(q+a)−E(q+a)]/(1/n−a)³ < ∞.

There cannot be a positive pointwise lower bound of this form because the exact proper depth-two phases accumulate at 1/n from below. This theorem includes n=1, i.e. full mean approaching an integer from below. It does not treat the approach from above to a reciprocal or give exact limsup constants.

## 1. Uniform upper slope bound from nearby exact phases

Write a_m=m/(n m+1), b_m=1/(n m+1). These are exact proper depth-two phases by the full arithmetic theorem; for m→∞ they increase to 1/n. For any a sufficiently close on the left choose a_m≤a≤a_{m+1}, and write

    A=a_m, b=b_m, δ=a−A≥0,
    K=n A²+b², E0=A K.

The gap between adjacent phases is 1/[(nm+1)(n(m+1)+1)]≤b², so δ≤b² and b(a)=b−nδ is comparable to b as b→0. We prove uniformly as m→∞, for fixed n,

    D(q+a) ≤ q+E0+[3/n+O_n(b)] δ.                  (UpperSlope)

All constants below independent of q,m for sufficiently large m. If a candidate common full energy q+e has e≤E0 it already satisfies this. Otherwise every full margin q+r_i obeys r_i>sqrt(E0) by the single-column cap, and the base full phase dual applies.

### n=1 or n=2

The base scalar fair-only full column dual lower bounds summed price by β δ+(e−E0)Σπ_i c_i, with β=2b−3K. This is independent of actual table mean. The coefficient lower bound can be taken uniformly as 1−O_n(b): for n=1 the low coefficient≥A−b=1−2b and high c*≥1−2b; for n=2 low coefficient≥1−2b, all other coefficients≥c_* and its explicit rational expression tends to one with regular first-order expansion as b→0. Hence

    e−E0≤ (-β)/(1−O(b)) δ
         ≤[3/n+O_n(b)]δ,

because K=(1−b)²/n+b²=1/n+O_n(b). This works for arbitrary full margins, even above the next integer. Row-price proof remains exact, no local fragmentation assumption.

### n≥3

Use the full clipped reciprocal spectral dual at base A,b with thresholds R_s=2/(n+2),R_h=2/(n+1), fixed scores u, charge, α_g,α_h,α,H. Its row inequality unchanged; actual mean a'=A+δ. As derived in the proper cusp upper proof, the exact perturbed-mean inequality after completing the q-dependent square is

    e(1+H)²≤ E0+(K−2b)δ+2A b α+2A² α_g +(Aα−δ)²/a'.

Also H'=H+δ/A≥γ_g α_g+γ_h α_h≥0. Uniformly for large m:
- r_i≥sqrt(E0) and R_i≥sqrt(E0), so H≤A/sqrt(E0)−1 = (1−b+b/m)^(-1/2)−1=O_n(b).
- Since H'≥0, H≥−δ/A, hence |H|=O_n(b), and H'=O_n(b).
- R_s α≤a'−sqrt(E0)=O_n(b). More precisely at δ=0 the ratio α/b≤(A/R_s)/(1+sqrt(1−b)) tends at most (n+2)/(4n)≤5/12<1/2 for n≥3; adding δ/R_s=O_n(b²) retains a uniform strict α<b/2 for all large m.
- A and a' stay bounded below by a positive n-dependent constant, e≤a'≤1.

We have the exact robust clipping-penalty dominance from the base theorem, because H'≥weighted γ sums and α<b/2:

    E0[(1+H')²−1] ≥ 2A b α+2A²α_g+Aα².           (Penalty)

The difference (Aα−δ)²/a'−Aα² is O_n(b δ) by α=O_n(b) and δ≤b²: expand numerator, account denominator change O(δ), terms αδ and δ². First replacing e(1+H)² by e(1+H')² incurs O_n(δ) using the bounded quantities. Subtract Penalty to infer the coarse e−E0=O_n(δ) with constants uniform m.

Now refine that replacement: its exact difference is

    e[ 2(1+H)δ/A+δ²/A² ]
        = 2K δ+O_n(b δ),

using e=E0+O(δ), |H|=O(b), E0/A=K, δ≤b². Thus the corrected upper is

    e(1+H')²
       ≤ E0+(3K−2b)δ+2A b α+2A²α_g+Aα²
                 +O_n(b δ).

Subtract Penalty once more; as e≥E0, H'≥0, the remaining e−E0 is at most [3K−2b+O_n(b)]δ=[3/n+O_n(b)]δ. This proves UpperSlope for all n. The estimates use the actual spectral cap and drop the nonpositive q square, so uniformity over q is genuine.

## 2. Matching lower slope of E and cubic gap upper

In this interval the first Euclidean quotient remains n (at the limit boundary excluded). Set t(a)=1/a−n. By the exact Euclidean recurrence,

    E(a)=a³[n+E(t(a))],   E(A)=A³[n+E(t(A))],
    t(A)=b/A=1/m.

We use the sharper small-mean E increment estimate. For 0<t'<t≤1, the uniform table scale/fill argument gives E(t')≥(t'/t)³ E(t), and each column energy≤t² because its margin is t. Therefore

    0≤ E(t)−E(t') ≤ 3t(t−t').

Here t(a)≤t(A)=O_n(b), and t(A)−t(a)=δ/(aA)=O_n(δ). Consequently

    a³ E(t(a))−A³ E(t(A)) ≥ −O_n(b δ).

The main term n(a³−A³)≥3n A²δ=[3/n−O_n(b)]δ. Combining,

    E(a)−E(A)≥[3/n−O_n(b)] δ.

Subtract from UpperSlope and use exact D(q+A)=E(q+A)=q+E(A):

    0≤D(q+a)−E(q+a)≤O_n(b δ)≤C_n b³.

Since b(a) comparable to b within the shrinking interval, this proves the desired upper in terms of actual b(a). No global smoothness assumption on D or E is used, and irrational interior points are included.

## 3. A matching strict rational sequence

For m→∞ take the precise right-star depth-three family with last quotient fixed TWO,

    a=a_m^*=[0;n,m,2],
    T=2(nm+1)+n, P=2m+1,
    b=2/T, c=1/T=b/2.

The tree has one central original row with n leaves of mass a, and two core columns connected via c; each core column has m child rows via b, each with n leaves of a. A central leaf U has energy A=a², a core column V has B=m b²+c². Their limits are A→1/n² and B→0, so A−B uniformly bounded away from zero. Leaf fraction p=n a=1−b; base two-choice selected-column probabilities p on U and b on V give exact fair expected energy E(a)=p A+bB.

Choose gauge root row potential zero. Then selection's expected potential minus the uniform mean equals 2 n m b(b−c)=n m b². Since n m b→1 and T=2/b, the total expected energy derivative per T for increasing selected margin by x is

    g1= n m b²/(T−1) ≥ c_n b²

for all large m, with c_n fixed.

Choose x=κ b, with fixed sufficiently small positive rational κ depending only n. All edge derivatives bounded by one (single selected perturbation, others −x/(T−1)); small b and c edges thus lose at most κ b≤b/4,c/2, and all a edges uniformly positive. No actual row positivity issue.

Use the exact two-choice fair-probability repair of the proper cusp proof. Selected energy derivative magnitudes≤2, quadratic coefficient≤P≤T; because x=κ b=2κ/T, energy polynomial change O(x+T x²)=O(x) uniformly. More directly for the selected column, each derivative≤1, at most T incident edges, so this holds. The difference of the base selected energies A−B stays positive constant; hence the probability correction θ=O(x)=O(κ b). Choose κ sufficiently small so this is less than b/2, preserving the small initial core weight b; leaf weight stays positive.

For the total energy effects between choices, their derivatives differ exactly by

    |ℓ_U−ℓ_V|/(T−1)=2(a−c)/(T−1)=O_n(b).

Each total B polynomial has quadratic coefficient≤(P+T−1)/T≤2 by derivative bound. Thus their energy difference at x is O_n(b x+x²)=O_n(κ b²) for bounded κ. The probability repair changes total energy by O_n(κ² b³). The uncorrected mixture has nonnegative quadratic term and linear gain g1 x≥c_n κ b³. Shrink κ so repair is smaller than half that gain. The exact repaired fair bank then has common residual energy

    e−E(a)≥c'_n b³>0.

The selected margin is a+x>a, so the exact singleton-high covariance identity proves true PSD for every integer q, as before. This proves the matching lower envelope along the stated sequence.

## 4. Significance

The proper rational phases have local linear cusps, but their aggregate envelope decays cubically as they accumulate at reciprocal ratios from below. This is an order-of-magnitude sharp statement (limsup bounded above/below by positive constants), not merely a denominator-dependent lower estimate. It ties the arithmetic spacing O(b²) to the matching first-order phase-dual and Euclidean-energy slopes, whose discrepancy is only O(b). No exact coefficient of the envelope or right-side reciprocal cusp is asserted.