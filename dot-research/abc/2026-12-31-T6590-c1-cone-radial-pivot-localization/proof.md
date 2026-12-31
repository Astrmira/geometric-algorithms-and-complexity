# C1/C3: precision-free radial pivot localization on genuine circular cones

## 1. Statement and scope
Let P be N labelled sites on one fixed nondegenerate right circular cone, with arbitrary real coordinates, either one nappe or both. The vertex is o; after an isometry take o=0. On one nappe write
$
 p=r d(t),\quad r>0,quad
 d(t)=(a(1-t^2)/(1+t^2), 2at/(1+t^2), b),\quad a^2+b^2=1,
$
with the one missing angular direction covered by a second chart. No radial, angular or query spread bound is assumed. The constants below are absolute for circular cones, not dependent on the opening angle. The same proofs work for a fixed bounded-format semialgebraic collection of unit ray arcs by univariate elimination, with format-dependent constants.

For an actual ball J of center c and squared radius S>0 define C_J=||c||^2-S. For C_J>0 put ρ_J=sqrt(C_J). This is the radius of the inversion sphere of J around o, not its physical radius. For each fixed direction the product of its two (real) radial boundary roots equals C_J. We establish:
* Every N-site cone stock admits an O(R[1+ln ln(4R)]) strong net for all balls containing or touching o, at absolute threshold k, R=N/k>=1. All ball radii and center positions remain free.
* More generally choose any B>=1 finite positive radial anchors. Include the artificial pivot-free group of all stock. A ball J with C_J>0 is admissible if at least α k of its actual hits lie outside the open gap between consecutive anchors containing ρ_J; include the unbounded end gaps. If ρ_J is itself an anchor the gap is empty. All vertex-containing k-heavy balls are also admissible. One common net of
$
  O(\min\{N,  (R/α)[1+ln(2+B)+lnln(4R/α)]\})
$
hits this entire admissible family, for 0<α<=1. The constants do not depend on B, angular/radial spacing, or where the anchors lie.
* Choose B radial rank quantiles with every open interior or end gap containing at most ceil(N/B) labels. If τ_k(P)>=c R ln R and R is sufficiently large, for a sufficiently small δ=δ(c)>0, take B=ceil(R^δ), α=1/2. After deleting at most (c/2)R ln R selected labels, the remaining unhit heavy traces still require at least (c/2)R ln R labels and every such actual ball has C_J>0 and more than k/2 of its hits in its own pivot gap. This gap has only O(N/R^δ) stock labels. The same statement applies independently at every threshold in a polynomial window.

This is a precision-free necessary structure for expensive cone samples. It is not a universal upper bound for all balls on a cone: queries with most of their hits inside the gap containing their inversion radius remain unrestricted. It is also not an assertion that a cone attains the full logarithm across all thresholds. The main monograph 12-separation.tex already includes a finite-coordinate-bit cone integrated estimate; our new claim has no bit or spread restriction and localizes all residual costly queries.

All statements concern strong nets made of actual labels. The vertex, if present, is selected first and costs one; it is excluded from all following radial charts. If the original threshold is k=1, selecting all labels gives the claimed cap. Otherwise losing the vertex never changes an unhit query, since it must exclude that selected label. Ties and closed balls are allowed with the appropriate inequalities.

## 2. Exact radial monotonicity and angular exclusive alternation
After dividing exterior power by r>0, membership in an open ball is precisely
$
 g_J(r,t)=r+C_J/r-H_J(t)<0,q\quad H_J(t)=2c\cdot d(t).
$
If C_J<=0 then g_J is strictly increasing in r on (0,∞); its trace on each ray is an initial interval. If C_J>0, the derivative is 1-C_J/r^2: g_J is strictly decreasing on (0,ρ_J] and increasing on [ρ_J,∞), with derivative zero only at ρ_J. Consequently, for a fixed common anchor a0:
* queries with C_J<=0 are increasing on the whole radial domain;
* queries with C_J>0 and ρ_J<=a0 are increasing on r>=a0;
* queries with C_J>0 and ρ_J>=a0 are decreasing on 0<r<=a0.

On any one such group the accepted radial sections of two queries are initial intervals in a common domain, or final intervals in that domain. For two queries A,D in the same monotonic group, define E_A to be the angles t admitting a radial position r in the common domain accepted by A but not D, and define E_D conversely. They are disjoint: two simultaneous radial initial intervals (or two final intervals) are nested at each angle. This applies to either boundary convention; rays and angle ties cannot alternate between E_A and E_D.

The sets E_A,E_D have a bounded number of interval components and isolated points, uniformly in all parameters. Here is a direct fixed-format check specialized to the circular cone. Multiply by r to give the radial polynomials
$
 f_J(r,t)=r^2-H_J(t)r+C_J.
$
Each H_J has denominator D(t)=1+t^2 and numerator degree<=2. Subdivide the angular line at nonidentically zero polynomial roots from:
1. the two discriminants H_J^2-4C_J, after clearing D(t)^2 (degrees <=4 each);
2. each comparison f_J(a0,t)=0 with a finite positive domain endpoint (degree <=2 each); for the endpoint zero, additionally include H_J=0 (degree <=2 each) to resolve C_J=0 roots;
3. H_A-H_D=0 (degree <=2);
4. the radial common-root comparison
$
  (C_A-C_D)^2-H_A(C_A-C_D)(H_A-H_D)+C_A(H_A-H_D)^2=0
$
after clearing D(t)^2 (degree <=4).

At most 22 cut points result in the half-line domains used here (and a fixed number for any fixed interval domain). On each remaining open angular interval the radial real root count, root order relative to the domain, and mutual root order are constant, with any coincident branches kept together. Indeed a root count changes only at the discriminant; a root crosses the radial endpoint only at the endpoint comparison (or r=0, for which C_J=0 is constant and the other root H_J crosses at its zero); equality of roots of two polynomials requires the resultant comparison. If the resultant is identically zero and H_A-H_D is not, its common root is exactly (C_A-C_D)/(H_A-H_D), which is continuous on each remaining interval; it cannot switch between the two radial roots without a discriminant zero. If H_A-H_D is identically zero and C_A!=C_D, there are no common roots; if both differences vanish, the queries coincide on the cone. A persistently double root has the same order throughout each interval and its open radial trace is empty; in the closed case its only accepted position is the root, necessarily at the end of any monotonic common domain where it lies. Thus the status of E_A,E_D is constant on each open interval. Cut points themselves contribute at most one status apiece. This gives fewer than 64 successive private-angle components, so no two full group traces have an alternation of length 64 (using, if needed, 128 instead as a loose absolute constant). This direct bound is only for the rational angular chart; partition two charts beforehand and assign each label once. The second nappe is another constant partition. For bounded-format unit ray arcs the same statement follows immediately by quantifier elimination of r in fixed degree, followed by the univariate sign decomposition.

For clarity the marked set used below is the whole restricted trace in the common group. Competitors are compared on that same group (not on a clipped part of the competing trace). The angular exclusive alternation is a statement about all actual possible radial values, hence also any stock, any sample, and repeated labels.

## 3. Ordered packing turns the decomposition into one common net
We use the main monograph's already proved Ordered Packing lemma in paper/geometric-transversals/chapters/11-precision.tex, section "Ordered packing": on an ordered weighted universe of mass W and at most n positions, a family with pairwise full-trace intersections <l and marked mass >=4^s l per trace, forbidding exclusive alternation of length s, has at most 4*2^s(1+ceil(log2 n))^s W/l members. This statement uses the full competitor even when only some marks are counted. Here no marks are discarded, and s=128 is a fixed safe constant. Equal angular coordinates may be refined in arbitrary fixed order; both directions of private membership at the same angle cannot occur, so refinement creates no new private alternation.

We spell out the sampling/repair estimate, including the dependence on B. Let a family be divided into K<=O(1+B) common monotonic groups. A label may occur in every group. Each group is a fixed subset of stock, every range in it is an **actual** ball trace intersected with that subset; the total occurrence count at most K N. Assume a target absolute threshold h>0, put A=N/h>=1. If h<=1 or the desired bound is >=N, use all labels. The family of all ball traces intersected with an arbitrary radial halfline and one of the fixed constant chart partitions has bounded VC dimension, independent of K. For instance on m labelled positions the ball traces have polynomial count by affine lifting, the radial prefixes/suffixes contribute a factor at most 2(m+1), and the finite fixed charts a constant factor.

Take an additive 1/(4A) approximation by n=ceil(C(2A)^4) uniform draws with replacement from the stock, for this bounded-VC family. The usual VC approximation theorem applies to a finite multiset; equivalently use the two-sample symmetrization and independent-sign tail argument from 11-projection.tex. This sample simultaneously preserves every restricted trace of size >=h as a trace of sample size >=n/(2A). Repeated sampled positions may be regarded as distinct ordered labels. In the remainder work on this sample of n positions; every point selected from it projects back to one genuine stock label.

For each dyadic size band [t,2t), t starting at max(1,n/(2A)), and each group G, greedily select a maximal family of traces in the band with pairwise intersection <l=t/4^s. Ordered packing bounds the number of representatives by O_s((n_G/t)[1+ln(2n)]^s). This also holds when l<1 (then pairwise disjointness itself suffices). A maximal family gives every target in that band an intersection of size >=l with some representative; a representative covers itself. Summing over groups, the number of representative records in the band is at most
$
 O_s(K(n/t)[1+\ln(2n)]^s).
$

In one round, O_s(n/t) independent uniform sample-position draws provide a relative l/(2t) net on any given representative with probability at least one half: its expected local draw count is a sufficiently large constant, a binomial lower tail yields that many draws with probability >=3/4, and conditional local draws are uniform, so the relative constant-density VC net theorem succeeds with probability >=3/4. The local range family is the restrictions of actual ball-plus-anchor traces; its VC dimension remains uniformly bounded. Use L=O_s(1+ln(2+K)+ln ln(4n)) independent rounds, and on each representative for which no round succeeded add a deterministic constant-size local relative net. The failure probability is <=1/[K(1+ln(2n))^{s+2}] for a suitable absolute round constant. The expected number of repaired records in this band is O(n/t). The sample plus expected repair cost is O_s((n/t)L); hence a deterministic choice no larger than that expectation exists. Every target meets one of these representative nets in its actual restricted trace.

Sum over doubling t; ∑ n/t=O(A). Since n=O(A^4), this proves
$
 	au_h(“union of monotonic groups”)le
 O(A[1+\ln(2+K)+\ln\ln(4A)]).
$
This argument is why we pay ln B and not B. All samples and repairs are actual labels, not angular or radial auxiliary points. No precision parameter occurs.

## 4. Applying the common net to the pivot menu
Take K<=2B+1 groups before splitting by the constant angular charts/nappes: the all-stock increasing group for C_J<=0; and for every anchor a0 the group r>=a0 for increasing queries with pivot <=a0 and the group r<=a0 for decreasing queries with pivot >=a0.

For C_J>0 whose pivot lies strictly between a_- and a_+, all actual hits outside the open gap occur in the two valid restricted monotone traces on r<=a_- or r>=a_+. In an end gap only the one applicable trace is needed. If pivot equals an anchor, the two groups at that anchor cover the entire trace, including any label exactly on the pivot. If at least α k hits are outside the gap, a restricted side and chart contains at least an absolute constant times α k hits. The common net estimate with h=c0 α k gives the claimed order. The vertex-containing queries have all their unselected hits in one increasing all-stock group (up to the same chart partitions). Closed inequalities preserve the monotonicity because the equality endpoint belongs to the appropriate initial/final interval.

For rank anchors sort the positive radial labels, ties arbitrary, and choose radii at ranks m,2m,..., and at the final rank if needed, with m=ceil(N/B). Deduplicate equal radii; there are at most B+1 anchors, and every strict gap between them, or at either end, has fewer than m labels. This follows because any interval of m consecutive ranks contains one selected rank; endpoint ties cannot belong to its open interior. Large radial multiplicities thus do not enlarge a gap (a pivot equal to the tied anchor is fully covered). Use virtual endpoints zero and infinity with no stock there.

When τ_k(P)>=cR ln R, set α=1/2 and B=ceil(R^δ). The bound is at most C0 R(1+δ ln R+ln ln(4R)) for an absolute C0, so choose δ<c/(4C0) and R sufficiently large to make it <=(c/2)R ln R. This net hits all pivot-free balls and all those with at least k/2 hits outside their gap. Every unhit heavy trace therefore has C_J>0 and >k/2 hits in its own gap. If its remaining family could be hit by fewer than (c/2)R ln R points, their union with our menu net would contradict the original lower bound. The residual trace sizes count original labels; removing selected points does not shrink any remaining trace because it avoids all selected points. Gap size <=ceil(N/B)=O(N/R^δ). This is purely a localization alternative, not a solution of the remaining inside-gap family.

An immediate all-scale corollary: for vertex-containing balls only, ∑_{k=1}^N τ_k=O(N ln(2N) ln ln(4N)), compared with the unrestricted free 3D benchmark Θ(N ln^2 N). A fixed menu of B=exp(o(ln N)) anchors likewise has o(N ln^2 N) cost over any fixed polynomial threshold window for the admissible queries, with fixed α>0. Thus neither arbitrary precision of a cone nor arbitrary center/radius values by themselves defeat this monotonicity obstruction; a full-log cone construction must concentrate inward, at its varying inversion radius.

## 5. Independent controls
The companion check.js evaluates exact rational physical p=(r d(t)) and actual ball power, independently from the divided score. It checks radial monotonicity, permitted upper/lower anchor restrictions, closed/equality endpoints, pairwise private-angle alternations, rank anchor gaps in the presence of huge ties, and the exact partition of true actual ball hits into the two outer sides and the unresolved pivot gap. The finite controls are not the proof of the alternation bound or the universal net estimate.

### Genuine non-pseudodisk control
The two apex-containing balls A,D with C_A=-1,C_D=-4 and centers respectively (5/6,0,15/32),(5/3,0,-15/16) give H_A=cos(theta)+3/4, H_D=2cos(theta)-3/2 on the cone a=3/5,b=4/5. Their common radial roots satisfy r^2-3r+2=0, hence r=1,2 with cos(theta)=-3/4,+3/4 respectively. Both are positive radial upper roots and both occur twice on the full circular angle. The exact replay finds alternating actual exclusive signs at t=-4,-1,0,1,4, radial positions 47/50,139/100,221/100,139/100,47/50. Thus even the apex-containing case is not a general pseudodisk family; one must not replace the bounded-alternation reasoning by a claim of two boundary intersections.
