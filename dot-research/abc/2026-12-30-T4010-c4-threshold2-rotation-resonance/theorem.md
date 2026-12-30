# Scale-dependent threshold-two strong nets: exact quarter-turn resonance and general finite-order lower/upper

## Results

Fix kappa>1 and major a, minor a/kappa on a unit circle. Let T_2(n;kappa,a) be worst size of a strong point net hitting every closed (or separately every strict) translate/rotation of that one shape containing >=2 of n distinct circle labels. Define Z=(a²-kappa^-2)/(1-kappa^-2). Together with the previous critical Z=1 result, we obtain:

* Z<=0: T_2=ceil(n/2) for all sufficiently large n (threshold depending on the fixed axes).
* Z>1: T_2=n/2+O_(kappa,a)(1), sharply in leading coefficient.
* Z=1: previous theorem floor(3n/4)<=T_2<=3n/4+6 kappa+1.
* **Z=1/2**: T_2=3n/4+O_kappa(1), despite only O_kappa(n) exact pair edges at this subcritical scale. This is a distinct quarter-turn resonance, not the quadratic-edge singularity.
* For all other 0<Z<1, let sigma=2 arcsin(sqrt(Z)) in (0,pi). At a rational rotation angle sigma/(2pi)=p/q in lowest terms, q>=3, we prove

      (1 - floor(2q/3)/(2q)) n - O_(kappa,a,q)(1)
       <= T_2(n;kappa,a)
       <= (1 - floor(q/2)/(2q)) n + O(kappa q + 1).                (R)

  For irrational sigma/(2pi), liminf T_2/n>=2/3 and limsup T_2/n<=3/4. The general rational/irrational bounds do not assert a matching coefficient except q=4 (sigma=pi/2).

All statements are about threshold-two **full heavy-range hitting**, not just exact-pair vertex covers. In the upper we use adjacency-independent omissions plus closed/strict exact nonadjacent pair exclusion, and in the lower exact pair ranges already force the bound. The upper/lower constructions can be made actual rational Cartesian circle stocks when needed (the angular regular-circle witness itself is actual).

## 1. Boundary-safe geometric reduction

For any nonadjacent exact pair the closed ellipse/circle intersection must have two components separated by excluded labels, using all four roots of the nonzero degree-two trigonometric score counting multiplicity. As in the critical threshold-two theorem, write components centered at u,v with half-width alpha,beta>=0 (zero for an isolated double-root tangency). Put d=(v-u)/2, t=min(d,pi-d), M=max(alpha,beta), A=cos alpha, B=cos beta and L=cos² t+kappa²sin² t. Then the exact physical scale equation is

      Z=sin² t+E,
      E=L[1-(A+B)²/4]+L*kappa²(A-B)²/4>=0.

For M<=1/kappa, E<=(17/16)kappa² M². Label angular distances from root midpoints are <=their widths. Neighbor interval length w_i is the arc from predecessor to successor through label i, sum_i w_i=4pi and each associated width <=w_i/2. For the strict convention, if a pair requires two negative arc components they also use four roots counted with multiplicity; a shared zero gap is allowed, and an open positive-score region exists unless the entire circle lies in the ellipse closure. For Z<=1, a<=1 and the noncircle minor axis <1, so such entire-circle containment cannot occur. For Z>1, if the closed ellipse contains the entire circle and strict negative arcs split at two isolated tangencies, both tangencies require two common zero roots without sign change and the physical harmonic can have negative-signed double-root product. We address this case explicitly in section 2 instead of assuming positive scalar.

For the full heavy-range upper, use the following elementary fact: the ellipse intersection (closed or strict) has at most two circular arc components, including isolated tangency points in the closed version. If an omission set I is adjacency-independent, each component contains at most one omitted label whenever all labels in the component are omitted. Any missed heavy range of size >=2 must therefore have exactly two nonadjacent labels from I. Thus if I avoids all exact nonadjacent pairs, its complement is a full strong net.

## 2. Supercritical Z>1 and Z<=0

For closed exact nonadjacent pairs Z>1 we have E>=Z-1>0. Therefore at least one width is >=eta=min(1/kappa,sqrt(Z-1)/(2kappa)); otherwise E<(Z-1). Its endpoint has w_i>=2eta, so only <=2pi/eta labels can participate as that larger-width endpoint. Delete all these into the net, then select an adjacency-independent omission set from the remaining labels of size >=n/2-O(1/eta+1). The boundary-safe reduction proves the full strong-net upper.

For strict exact nonadjacent pairs with a positive open-score arc, the same root argument and upper holds. It remains to consider a strict ellipse whose closed disk contains the entire circle but whose strict trace contains exactly two nonadjacent stock labels. The score then has no positive region and can have at most two isolated zero locations (each of even multiplicity). Since all excluded stock labels have zero score, there are at most two excluded labels. This forces n<=4, and can be absorbed by the constant. For n>=5 such an ellipse cannot give an exact pair. Thus the full strict threshold-two upper also holds; this handles all closed-containment degeneracies without using a false positive-root-product assertion.

For Z<=0 no nonadjacent exact pair is possible since t>0 and Z>=sin² t. Here a<=1, so the positive open-score case always applies to strict pairs. Consequently the adjacency cycle cover of ceil(n/2) points already suffices for all ranges.

In both cases a matching baseline lower is achieved on a regular n-gon once n large enough to have sin(pi/n)<a. Every adjacent pair is an actual strict exact pair via a tangential-major radially shifted ellipse: in the angular midpoint frame take x0=cos(pi/n), y0=sin(pi/n), c=x0+b sqrt(1-y0²/a²), b=a/kappa; its circle score is strictly decreasing for x<=x0, zero at the two labels and positive at every other. A tiny inward shift makes the pair strict. The resulting cycle has vertex cover ceil(n/2).

## 3. Uniform near-rotation bound for 0<Z<1

Put t0=arcsin sqrt(Z), sigma=2t0. Then t<=t0, E=sin² t0-sin² t>=sin²(t0-t)>=4(t0-t)²/pi². For M<=1/kappa, |2t-sigma|<=pi sqrt(E)<4 kappa M; when M>1/kappa the same bound holds trivially. After adding label offsets, the actual pair's directed angular difference modulo 2pi lies within 6 kappa M of either +sigma or -sigma. If i is its larger-width endpoint, this is <=3 kappa w_i.

Suppose U is a finite union of disjoint open circular intervals such that U shifted by either +sigma or -sigma is disjoint from U. Choose a uniformly random global phase for U. Retain a label i only if it is in U and its circular distance to the complement of its containing U component exceeds 3 kappa w_i. If U has J boundary endpoints, expected retained count is at least

      n |U|/(2pi) - (3 kappa J/(2pi)) sum_i w_i
        = n |U|/(2pi) - 6 kappa J.

Indeed each boundary kills at most a length 3 kappa w_i within its U-side as phase varies; overlapping buffers can only decrease the rejection length. Any two retained labels giving an exact nonadjacent pair would have a larger-width endpoint i; its angle shifted by the appropriate +/-sigma lies in U shifted with a distance to its complement >3 kappa w_i, while the other label lies in U, disjoint from the shifted U. This contradicts the near-rotation bound. Thus a best phase followed by an adjacency-independent choice omits at least n |U|/(4pi)-3 kappa J-1 labels. The full-heavy-range reduction applies. This argument works for both strict and closed; a<1 implies the entire circle cannot lie in the ellipse, so no negative-product containment case occurs.

If sigma/(2pi)=p/q in lowest terms, partition circle into q equal angular cells. The rotation by sigma permutes them in one q-cycle; choose an independent set of floor(q/2) cells in that cycle and take their open interiors. They satisfy the disjoint shift conditions exactly, have length 2pi floor(q/2)/q and at most J=q boundary endpoints (or use the loose J<=2floor(q/2)). This yields the upper in (R). In particular for q=4, U is two alternating quarter circles, giving T_2<=3n/4+12 kappa+1.

If sigma/(2pi) is irrational, there exist reduced rationals p_j/q_j with q_j tending to infinity and |sigma/(2pi)-p_j/q_j|<1/q_j² by Dirichlet approximation. For each such rational shift take the same floor(q_j/2) selected cells and shrink each by angular margin 2pi/q_j² at both ends. Their union U_j is still disjoint from its actual sigma-shifts in both directions (the nominal selected cells map into unselected ones, and the shrink absorbs the displacement). Its normalized length tends to 1/2. For each fixed j the boundary error is a constant in n. Taking the limsup in n and then j tending to infinity gives T_2/n limsup<=3/4.

## 4. Actual regular-circle chord lower at finite angular order

Let sigma=2pi p/q, 1<=p<q/2, gcd(p,q)=1. Take n=q m equally spaced labels with angular spacing Delta=2pi/n, and k=p m so the k-th step equals sigma. For n sufficiently large consider both chord offsets k and k-1; they are nonadjacent. We prove each is realized by the same given shape. Let alpha=beta=Delta/2 and put S=sin²(Delta/2). Their normalized scale as a function of root midpoint half-separation d is

      Z(d)=sin² d+L(d) S
           =[1+(kappa²-1)S] sin² d+S.

At d=t0, Z(d)>Z. At d=t0-Delta/2, the baseline decrease from sin² t0 is at least c_(t0) Delta (by positive derivative sin(2t0) on a small interval), whereas L S<=kappa² Delta²/4. Thus Z(d)<Z when n large. The intervening solution d* lies strictly in (t0-Delta/2,t0); indeed its sin² d*=(Z-S)/(1+(kappa²-1)S) is explicit.

Given two labels at separation s=k Delta or (k-1) Delta, choose midpoint centers at first label -r and second label +r, r=d*-s/2. For offset k, r belongs to (-Delta/2,0); for offset k-1 it is in (0,Delta/2). Both widths Delta/2 now place each of its two roots strictly in its adjacent angular gaps: root offsets are -r±Delta/2 and +r±Delta/2, with one negative and one positive, absolute values strictly smaller than Delta. The exact constructor of their four roots and normalized scale gives a true fixed ellipse and strict exact pair for both offsets. Rotating yields every chord of these offsets. The same regular stock has all adjacency pairs as above.

Write a label as row r in Z/q and column c in {0,...,m-1}, index r m+c. Relabel rows by the invertible permutation given by multiplication by p, so offset k=pm joins adjacent rows in the same column (a q-cycle). Offset k-1 joins row j in column c+1 to row j+1 in column c (ignoring extra wrapped boundary chords, which only strengthen the graph), and offset 1 joins corresponding rows in neighboring columns.

Let independent-set sizes in consecutive columns be b_c,b_(c+1). Occupied rows in a column are independent in a q-cycle. Each such row blocks its own row and its predecessor in the next column, two distinct sets because the occupied rows have no adjacent members. Thus 2b_c+b_(c+1)<=q and, by the reverse blocking, b_c+2b_(c+1)<=q. Adding gives b_c+b_(c+1)<=floor(2q/3). Pair the consecutive columns (at most one unmatched); hence every independent set has size <=(m/2) floor(2q/3)+O(q). The actual strict exact-pair ranges force a strong net of size >=n-(m/2) floor(2q/3)-O(q), proving the rational lower.

For q=4 this is alpha<=m+1, so T_2>=3m-1 at n=4m. To handle any n, reduce to a nearby multiple n' of q and replace a few labels in that stock by multiple distinct nearby circle labels to fill n-n' additional places. Since every chosen exact-pair witness had strict signs, each now contains the union of its two full clouds and is a heavy (>=2) range. Any point net for those ranges induces a vertex cover of the original pair graph, so cannot be smaller than its bound. This loses only O(q) in the n-scaled estimate. Rational perturbation of the entire finite stock preserves each strict witness. Therefore q=4 matches the upper up to an additive O(kappa), and all rational lower estimates hold for arbitrary n.

## 5. Irrational angle lower

For every sufficiently large regular n with fractional part f of n sigma/(2pi) in [1/4,3/4], take k=floor(n sigma/(2pi)). The two adjacent offset classes k,k+1 both admit the same strict root construction with widths Delta/2: the explicit d* from section 4 lies within O_(kappa,a)(Delta²) below t0, so its center shift relative to either offset s lies strictly inside (-Delta/2,Delta/2) because f is uniformly bounded away from 0 and 1. This yields actual edges of differences 1,k,k+1. For all sufficiently large n the triangles (i,i+1,i+k+1) are distinct three-label sets and each translated triangle meets an independent set in at most one label. Summing over all n translations counts each label three times, forcing alpha<=n/3. Hence T_2>=2n/3 at these n. For irrational rotation by sigma/(2pi), visits to the open interval (1/4,3/4) have bounded gaps: its translates by nonnegative powers cover the circle by density/minimality, and compactness gives a finite subcover. Thus every sufficiently large n has one of these n' within a constant prior gap; the same finite cloud-extension construction preserves the lower, giving liminf T_2/n>=2/3.

## 6. Controls and scope

The companion replay independently checks the actual two offset classes of finite rational-order regular stocks using rigorous rational interval evaluation of the explicit sin² d* scale and every physical circle score. It verifies proper root midpoint shifts strictly inside their gaps. Rigidly rotating these actual witnesses gives every pair in either separation class. Independent small triangle-cylinder masks and larger column-pattern controls verify the row-cycle/adjacent-column inequality, in particular q=4. A separate rational-angle endpoint test verifies shifted boundary deletion for exact finite-order selected cells. All of this checks actual ellipse geometry and ordinary angular combinatorics; the general rational bounds or irrational interval are not asserted sharp except the specified quarter-turn case.
