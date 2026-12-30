# A4: even-denominator physical circular bases and exact left plateaux of the fixed hyperbolic-radius gap

## New result

Use the actual fixed-source equal-radius hyperbolic circle model of the preceding A4-fixed-hyperbolic-circle proof. In normalized angle units, circumference is 2r>6 and every strict row covers the open interval of half-length 1. Candidate and target stocks are shared. If W=m/q>1 is reduced, then q<m, K=ceil(W), and there are m positive primal labels of weight 1/q with all q-consecutive tight arcs. In particular r(q−1)<m≤r(q+1). The preceding proof also gave the exact maximum for r=k+1/j and a genuinely geometric exclusion of its best even denominator candidate. Here we prove:

**Even-denominator realizability near the upper span.** Let m>q≥2, q even, gcd(m,q)=1, and r_max=m/(q−1)>3. Set g=gcd(m,q−1), ℓ=(q−1)/g. If g>1, then every r<r_max sufficiently close to r_max, with r>3, actually realizes W=m/q and K=ceil(W) on 2m distinct physical sites. An explicit sufficient interval is
    ε=2(1−r/r_max) ∈ (0,8/[4+ℓ(3g+1)]).
All pair comparisons in the construction are strict. If g=1, the span bound is instead separated by an explicit positive amount: uniquely choose T0∈{0,...,m−1} with q+T0(q−1) divisible by m, and let L0=(q+T0(q−1))/m. Necessarily
    r < (T0+1)/L0 = r_max−1/[L0(q−1)].
Thus the span upper endpoint is approachable for a reduced even q exactly when gcd(m,q−1)>1. For odd q, the regular q-neighbor polygon already supplies approach whenever r_max>3. This is about a specified reduced optimum price, not a reduction of arbitrary geometry to even q.

**Global fixed-radius plateau.** For every integer R≥4:
    G_circle(r)=1+1/R
for R−1/(R+1)≤r<R, and the maximum is attained. At r=R the same value is a supremum, never attained. For even R the proved exact plateau extends to
    R−1/R ≤ r < R.
For odd R the lower endpoint R−1/(R+1) is exact from the left: values immediately below it have a strictly larger maximum. For even R the maximal interval on the left of R is not claimed determined. In particular integer R=7 (also R=15,31,...) yields an even-denominator exact physical maximum on its left plateau; regular odd-denominator polygons cannot attain equality there when R+1 is a power of two.

Main novelty: not the Euclidean single-circle gap (known main chapters/15-geometry.tex), nor the preceding newly proved r=k+1/j positive-side arithmetic family. This packet establishes a new physical even-price realization, a sharp approachable/nonapproachable span dichotomy, and an infinite family of exact fixed-radius left intervals in the actual hyperbolic metric.

## 1. Realizability for gcd(m,q−1)>1

Since q=2h is even and gcd(m,q)=1, m is odd, g is odd, and ℓ odd. Write g=2u+1≥3, so h=((ℓ−1)/2)g+u+1. Let
    b=2−ε,
    δ=3ε/4,
    β=ε/8,
    G=b/ℓ,
    L=(G−(g−2)δ)/2.

The prescribed ε interval implies L−δ>β: it is exactly the inequality G>gδ+2β, or (2−ε)/ℓ > ε(3g+1)/4. In particular all gaps are positive, and both long gaps are greater than the other gaps.

Define m primal label coordinates U_i=θ_i, with θ_0=0 and successive cyclic gaps periodic of period g. In one period put two gaps L at residues 0 and u, and all other gaps δ. The period length is G, so the full circumference is (m/g)G=mb/(q−1)=2r. Indices below are extended by θ_{i+m}=θ_i+2r.

Every (q−1)-step advance equals b. Any u+1 consecutive gaps in a period contain one long gap, except the block starting at residue 0, which contains both. This holds because the two long gaps are spaced u and u+1 indices cyclically, there is no all-small block of length u+1, and only the shorter spacing fits two longs. Consequently every h-step advance is
    θ_{i+h}−θ_i =
      1−β           if i mod g≠0,
      1−β+(L−δ)>1   if i mod g=0.
The calculation for a block with just one long gap is ((ℓ−1)/2)G+L+uδ=b/2+δ/2=1−β. Also every h−1-step advance is at most b/2−δ/2=1−7ε/8: the residual block of length u cannot contain both large gaps. Every h+1-step advance is at least 1−β+δ>1.

The unique long residue mod g cannot occur at consecutive starts separated by h, because h≡u+1 is invertible mod g and nonzero. Thus at least one of the two h-step arcs to the sides of every U label is short. Including self, the h−1 neighbors on each side and at least one h-th neighbor give at least q support labels in each U row. Every U-U comparison is strict: advances up to h−1 are <1, h is strictly on one side, and h+1 and later advances until the reverse side are >1. Both minor side arcs have length one and are disjoint because circumference 2r>6.

Define actual target/dual labels T_i by
    φ_i=θ_i + b/2 + e_i  (mod 2r),
where e_i depends only on i mod g. Along the residue cycle i=t h mod g, for t=1,...,g, put e_i=−β if t is odd and +β if t is even. This is well-defined, since gcd(h,g)=1. Residue zero corresponds to t=g, hence both endpoints of the original long h-edge have e=−β. Its h-advance remains >1. The g−1 consecutive originally short h-edges in the remainder of the residue cycle alternate an increase +2β and a decrease −2β in e. Their T-h-step lengths are respectively 1+β and 1−3β. Therefore no two consecutive T-h-step arcs are short. Their (h+1)-step advances remain >1, because the smallest U advance of that size is ≥1−β+δ and the most negative correction is −2β, so the resulting advance is ≥1+δ−3β=1+3ε/8. Every T h−1 advance is ≤1−7ε/8+2β<1. Thus a T row sees at most q T labels, including self; all T-T comparisons are again strict. Order matters here: since
    θ_{i+h−1}−θ_i ≤1−7ε/8 < b/2+e_i < 1−β ≤θ_{i+h}−θ_i,
T_i lies strictly inside the unique gap after U_{i+h−1}, so all T_i are distinct, distinct from U, and in the same cyclic order as their indices.

Finally each T_i sees exactly the q consecutive real U labels i,...,i+q−1. The endpoints are θ_i and θ_i+b, both strictly within 1 of φ_i because |e_i|=β<ε/2. The lower and upper endpoints of its actual interval are θ_i−ε/2+e_i and θ_i+b+ε/2+e_i. The immediately outside U gaps have size ≥δ=3ε/4>ε/2+β=5ε/8, so both outside labels are strictly excluded, and all others follow by cyclic order. The mixed incidences are symmetric, so every U label is incident to exactly q labels T. Neither the possible wraparound of an interval nor an endpoint tie changes these strict arguments; all coordinates are periodic lifts and all included/excluded boundary distances are strict.

Put uniform weight 1/q on U as primal; its rows on U have at least q U, rows on T exactly q U. Put uniform 1/q on T as dual; its column constraints on U see exactly q T, on T see at most q T. Both have price m/q, proving equality of the actual shared physical LP. Circular rounding gives K=ceil(W); no abstract copies of a candidate or target are allowed or needed. The total stock is exactly 2m distinct real hyperbolic sites. To recover physical coordinates, put z=(cos(π θ/r),sin(π θ/r)) for each normalized coordinate θ, set c=cos(π/r)/(1−cos(π/r)), and use x=(c,sqrt(c²−1)z). Strict progress is exactly the normalized minor distance<1.

## 2. Nonapproachable bound for gcd(m,q−1)=1

Let q be even and m,q be reduced. The active basis and support U of the preceding fixed-circle proof imply that every (q−1)-step advance is strictly less than 2. Each U row itself must be covered by mass at least one, hence at least q support labels. Therefore among starts of h-step advances <1 there is a set S having size > m/2: for every i at least one of the starts i or i−h belongs, and m is odd. Some i and i+h both belong to S. A q-step advance from this i is strictly less than 2.

When gcd(m,q−1)=1, there is a unique T0∈{0,...,m−1} satisfying q+T0(q−1) divisible by m. As q<m, T0>0, and the winding number L0=(q+T0(q−1))/m is a positive integer (in fact ≤q−1). Starting at the q-short start, advance q steps then T0 times q−1 steps. Every step has length <2, so total 2r L0<2(T0+1). The difference to r_max is
    m/(q−1)−(T0+1)/L0=1/[L0(q−1)]>0.
There is no requirement that the same short advance be available at other starts. This is an exact necessary bound for every shared stock, complementing the physical near-endpoint construction for gcd>1. It does not claim that this strengthened upper endpoint is itself approachable when gcd=1.

## 3. Upper plateau on r immediately below integral R

Fix integer R≥4 and r=R−ζ with ζ>0. Every stock has K=ceil(W). If K≥R+1, then K/W<K/(K−1)≤(R+1)/R; integer prices have gap 1. For K≤R, write
    d=R−(K−1)≥1,
    W=m/q=R−d+a/q,    1≤a≤q.
If its gap were strictly greater than (R+1)/R, then
    d q>(R+1)a, hence d q≥(R+1)a+1.
The strict span constraint m>r(q−1) gives
    (d−ζ)q<R+a−ζ.
Combining these conditions yields
    ζ(q−1)>R a+1−R,
while also
    q−1 < (R+a−d)/(d−ζ).

If ζ≤1/(R+1), the latter strict inequality implies
    ζ(q−1) < (R+a−1)/R.
For a≥1 and R≥4, (R+a−1)/R≤R a+1−R, with equality possible only at a=1. Contradiction. Thus no stock exceeds the asserted plateau on that interval.

If R is even, enlarge the permitted interval to ζ≤1/R. Then
    ζ(q−1) < (R+a−d)/(R d−1).
For a≥2 this is at most (R+a−1)/(R−1) < R a+1−R. For a=1,d≥2 it is at most (R−1)/(2R−1)<1. The only remaining case is a=d=1. Its arithmetic inequalities force
    q≥R+2,
    q < (R+1−ζ)/(1−ζ) ≤ R+2+1/(R−1),
so q=R+2, m=(R−1)q+1=R²+R−1. This is even q with gcd(m,q−1)=gcd(−1,R+1)=1. Apply §2: the winding number L0 is R, because q−1=R+1, q≡1 mod R+1, m≡−1 mod R+1 and 1≤L0≤q−1; q+T0(q−1)=L0 m implies L0≡−1 mod R+1. It follows that r<r_max−1/[R(R+1)]=R−1/R. This contradicts the entire enlarged interval, including its bottom endpoint. Thus the extended upper bound for even R is proved.

## 4. Attaining the plateau, and odd-R left sharpness

In all cases choose m=R²,q=R+1. The fraction is reduced, W=R−1+1/(R+1), and K=R, giving gap (R+1)/R. If R even, q odd; the regular m-gon obeys both inequalities r(q−1)<m≤r(q+1) throughout the enlarged interval [R−1/R,R). At the lower endpoint the second inequality follows from (R−1/R)(R+2)≥R² for R≥4. The row degree is q, and the regular polygon proves attainment.

If R odd, q even, g=gcd(m,q−1)=R≥5, ℓ=1. For ζ≤1/(R+1) we have ε=2ζ/R≤2/[R(R+1)]<8/(3R+5), precisely within the construction §1. The real U/T stock realizes the price, also at the lower endpoint. At r=R the span inequality itself forbids m=R(q−1), and the preceding fixed-circle theorem already proves the same supremum, unattained by any finite stock.

For odd R, take q'=R+2 (odd) and m'=R²+R−1. When r just below r0=m'/(q'−1)=R−1/(R+1), the strict span lower and weak upper inequalities hold for this regular m'-gon. Its W'=R−1+1/(R+2), K'=R, so G_circle(r)≥R/W'>(R+1)/R. This proves left sharpness of the claimed interval for odd R. For even R the analogous q' is even; its precise lower end beyond §3 is not solved here.

If R+1 is a power of 2 (R=7,15,...), equality for an odd reduced denominator would imply dq=(R+1)a for some d=R−K+1∈[1,R−1], by the same gap identity. For odd q, divisibility by R+1 forces d≥R+1, impossible. K≥R+1 cannot achieve equality by strict rounding, and K=1 has gap 1. Thus the even denominator construction isn't merely a regular circle in disguise: in these cases no odd reduced denominator can achieve the plateau's true maximum.

## 5. Independent exact replay

Run:
    node A4-fixed-hyperbolic-circle-even-replay.js
The checker builds normalized rational angular coordinates as integer grids, retaining exact circumference and angle unit. Because the actual hyperboloid model's progress comparison is precisely minor normalized angle<1, these are exact real hyperboloid points with algebraically specified cosine and sine of rational multiples of π. The replay independently computes every pair distance from the actual integer angle coordinates, checks primal U and dual T column sums and explicit ceil covers, verifies absence of every boundary equality and duplicate, and independently checks the modular step identity. It does not use assumed incidence tables to generate feasibility. Integer arithmetic stays exactly within the JS safe range; no floating trigonometry is used.

25 general gcd>1 construction banks, 20 plateau endpoint stocks R=4..23, and 13 strict greater examples immediately to the left of odd-R endpoints R=5..29: 58 total physical stocks, 13,567 real sites, 6,650,353 strict Lorentz-equivalent comparisons (367,875 true, 6,282,478 false, zero ties). Arithmetic comparison enumerates 1,567,437 reduced candidates at 44 plateau endpoints R=4..47; only the 22 even-R parity candidates beat the plateau numerically, all ruled out by the exact winding identity. The 22 odd endpoints have none. A separate 299-bank test of coprime even spans computes 11,505 modular cycle arcs and the exact positive deficit. The JSON includes representative fully materialized integer angular coordinate stocks. No assertion about arbitrary noninteger radii outside these intervals or the unrestricted hyperbolic plane follows.
