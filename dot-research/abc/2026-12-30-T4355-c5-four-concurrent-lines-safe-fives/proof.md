# Four concurrent lines, 16 distinct sites: at least fifteen safe fives

## Theorem

Let $P$ be any sixteen distinct points in Euclidean space, contained in the union of at most four straight affine lines through one common point. Then at least **15 distinct five-subsets** of $P$ contain no strict ordinary three-point ball trace on the full sixteen-site stock. Consequently $\tau_3(P)\le11$ in this entire geometric class. The result allows arbitrary line directions (even coplanar or linearly dependent), unequal numbers of sites per line, the common point as one of the sites, and arbitrary nongeneric geometry. It is not a theorem on arbitrary skew lines or unrestricted $H(16,3)$; the bound 15 is a guaranteed minimum, not an asserted sharp value.

For finite sites, every closed range with exactly three labels can be made strict by slightly increasing the radius. If a ball missed by the other eleven sites contains at least three labels in a five-set, perturb its center slightly to make all point distances distinct while retaining all original strict inequalities, and reduce its radius to select exactly three. Thus a safe five as used here really gives a valid size-eleven strong set at threshold three.

## I. Unequal allocations and a count of additional safe fives

Assign each site to its line; distinct concurrent lines intersect only at the common point. If that point is among the sites, assign it to a line containing the greatest number of other sites, so the resulting maximum line population is at least five; in particular the allocation is not $(4,4,4,4)$. Lines meeting no assigned points have population zero.

A Euclidean ball intersects a straight line in an interval. Therefore any set of mutually nonadjacent labels in the linear order of the assigned points on one line has at most one selected point in a ball avoiding all other labels. A five-set formed using at most two lines with nonadjacent choices on each is automatically safe. If there are $m$ assigned labels on a line, the number of nonadjacent $k$-sets in its path order is $\binom{m-k+1}{k}$ (subtract $0,1,\ldots,k-1$ from the ordered selected positions). This counting remains valid if the common point is assigned elsewhere; every nonadjacency still supplies an omitted *assigned* point on the same line between the two chosen points.

For each unordered partition of 16 into at most four parts, the total number of such five-sets is
\[
\sum_i\binom{m_i-4}{5}+
\sum_{i<j}\sum_{k=1}^4
\binom{m_i-k+1}{k}\binom{m_j-(5-k)+1}{5-k}.
\]
Unattainable binomial arguments count zero. Apart from $(4,4,4,4)$, enumerate the 63 partitions exactly. All have at least 15 such sets except $(5,4,4,3)$, whose count is seven.

To strengthen the latter exceptional allocation, use a common center parameter for every line. Translate the common point to the origin. On a line with a chosen orientation and norm parameter $q=\|d\|^2>0$, physical coordinates are $td$; for a ball of center $c$ and radius $r$, put $b=r^2-\|c\|^2$ and $z=d\cdot c$. The strict point score is
\[
b+2tz-qt^2.
\]
For a nonzero ray parameter magnitude $u=|t|$, selection on that ray is equivalent to a scalar projection exceeding the threshold
\[
A_u(b)=\frac{qu}{2}-\frac{b}{2u},
\]
with the direction of the scalar projection reversed on the negative ray. If a label is the sole chosen label on its ray, its threshold must be strictly the smallest among all labels on that ray. For ordered positive magnitudes $u_1<\cdots<u_k$, the pairwise threshold crossing is $b=-q u_i u_j$, and the lower-envelope minimizer goes from outermost to innermost as $b$ increases. Its consecutive changes are precisely the adjacent-magnitude product crossings: for an interior label $j$, its interval is between $-q u_j u_{j+1}$ and $-q u_{j-1}u_j$; the end intervals are unbounded at their appropriate ends. This follows directly by comparing $A_u-A_v=(u-v)(q+b/(uv))/2$. Thus the necessary singleton parameter intervals on each nonempty ray partition the whole real $b$ axis up to boundary points; there are $k$ such intervals.

For two rays containing $k,l$ labels, their two interval partitions intersect in at most $k+l-1$ distinct ordered label pairs: their merged breakpoints define at most that many open intervals, and each nonempty intersection of two prescribed open singleton intervals contains one of them. Hence at least $(k-1)(l-1)$ pairs of labels have disjoint necessary singleton $b$ intervals. Summing over the nonempty signed rays of two lines with no origin label and populations $m,n$ gives at least
\[
(m-\#\text{nonempty rays on first})(n-\#\text{nonempty rays on second})\ \ge (m-2)(n-2)
\]
such distinct label pairs.

For the $(5,4,4,3)$ allocation choose the unique nonadjacent triple of labels on the five-site line (positions 0,2,4). If the origin is a labeled site, it was assigned to this unique longest line, so the other lines contain none. From two of the other three lines choose singleton labels with disjoint necessary $b$ intervals. Every three-trace on the resulting five would be rainbow across the three lines by the interval nonadjacency property, hence would include both singleton labels, impossible by their disjoint intervals. These give at least $2\cdot2+2\cdot1+2\cdot1=8$ additional, distinct safe five-sets (using three lines, not previously counted). The total is at least $7+8=15$.

It remains to treat the balanced $(4,4,4,4)$ allocation, where there is no origin label.

## II. Balanced population, singleton relaxation in all fifteen sign types

Reverse each line orientation as needed and relabel its linear order. Let $p_i\in\{0,1,2\}$ be the smaller of its two signed-ray populations. Relabel the four lines so these four types are nondecreasing; there are exactly 15 such multisets. On a type-0 line the singleton lower envelope of its 4-site ray goes through 3 ordered transitions. Type-1 has two ordered transitions on its 3-site ray and a constant singleton on the other. Type-2 has one transition on each 2-site ray, independently ordered across rays. For each fixed $b<0$, any one-site selection on a line must be a current singleton minimizer on one of its nonempty rays. For $b\ge0$ this remains the last, innermost singleton on each ray. The common parameter $b$ is the same for all lines; all comparisons arising from the actual center projections and fourth-line omission may be ignored as a deliberate upper relaxation of possible rainbow triples.

The exact interleaving of threshold crossings across rays can be arbitrary, subject only to the within-ray order. Enumerate every interleaving. Coincident thresholds can be refined in any order, introducing additional intermediate possibilities but not losing any actual strict triple. Alternatively a strict witness permits varying $b$ slightly at fixed center, thus avoiding all finitely many critical values. On each interval allow every rainbow triple formed by choosing one of the current singleton labels on each of three distinct lines.

Use the 432 five-candidate masks with population distribution $2,2,1$ on three lines, and nonadjacent pairs on both 4-site lines. Their only possible three-traces are rainbow. For every complete interleaving, accumulate the candidates covered by any allowed rainbow triple in any interval. In this relaxation every uncovered candidate is certainly an actual safe five, regardless of the geometric realizability of the interleaving.

The forward enumeration and a separately implemented reverse-order enumeration agree on every type and every minimum count. For the ten types containing a type-0 line, their exact minimum numbers of surviving candidates (lexicographic order of the type multiset) are
\[
160,104,104,58,58,64,18,18,25,40.
\]
Thus all such physical stocks have at least 18 safe five-sets. The other five type multisets require a stronger relaxation. In particular the singleton-only model gives full coverage of its 432 candidates in 192 of 2520 interleavings of type $(1,1,1,1)$ and 96 of 5040 of type $(1,1,1,2)$; these are explicitly just weak method counterexamples, not real configurations.

## III. Stronger full-prefix relaxation for the five no-type-0 cases

Every nonempty sign ray now has at most three labels. At $b<0$ a ball cannot include labels of both opposite signed rays of the same line, because both magnitudes' selection inequalities require the center's projection to be simultaneously strictly positive and strictly negative. Within a selected ray, any possible subset is a prefix of the increasing threshold ordering. The other ray is omitted. The empty choice is also allowed. For $b\ge0$ the thresholds on each ray are strictly increasing in the positive magnitudes; a selected subset on the line must consist of an innermost prefix on each ray. The latter two prefixes may be chosen independently in our relaxation even when actual center inequalities would prevent their simultaneous realization.

For a 3-site ray, ordered by magnitude inner to outer, the complete threshold ordering for increasing $b<0$ starts outer/middle/inner; at the three pair-product crossings it becomes middle/outer/inner, middle/inner/outer, inner/middle/outer. The crossings are strictly ordered because all three magnitudes are positive and distinct: products of the outer two, extreme two, then inner two in decreasing order. A 2-site ray has just one crossing; the 1-site ray has none. Thus there are three ordered events on each type-1 line, and two independent one-event ray chains on each type-2 line.

Enumerate all interleavings of these chains. For each state, allow all combinations of local ray-prefix choices whose total size is exactly three labels; for $b\ge0$ also include all combinations of the two innermost-prefix choices per line with total size three. Every actual trace is in this union catalogue, by the threshold comparisons above. The ignored constraints all enlarge its possible traces. Here count the uncovered members of **all 4368 five-masks**, not just the nonadjacent $2,2,1$ candidates.

Forward and reverse enumeration independently agree:
- $(1,1,1,1)$: 369600 complete interleavings, minimum 32 uncovered five-masks.
- $(1,1,1,2)$: 184800, minimum 27.
- $(1,1,2,2)$: 100800, minimum 28.
- $(1,2,2,2)$: 60480, minimum 44.
- $(2,2,2,2)$: 40320, minimum 70.

Every balanced allocation therefore has at least 18 safe fives. Combined with Part I, this proves universal 15 for four concurrent lines.

The finite computations are small integer bitset enumerations with transparent checker: a triple covers precisely the five-masks containing it. The forward singleton method updates the currently minimizing labels as each chain event occurs; the independent reverse method uses the directly indexed interval state. For the full-prefix checker each state separately forms all permissible subset combinations; a reverse checker builds prefix sets independently and reverses all chain traversals. Complete order counts are also given by multinomial interleavings of the fixed chain lengths. No statistical or geometric feasibility assumption is used to exclude the abstract type or an actual physical trace.

## IV. Exact actual ball witnesses and impossibility certificates for independent physical controls

For a separate actual 3D control family choose four rational directions $d_i$ whose sum is zero and whose first three span $\mathbb R^3$, and four distinct nonzero rational parameters per line. Then $z_i=d_i\cdot c$ are precisely the four-vectors with sum zero. For any prescribed triple, every selected or omitted score imposes a strict affine lower or upper bound $A_t(b)$ on $z_i$. At fixed $b$, these produce interval lower and upper extremes $L_i(b),U_i(b)$, possibly infinite. There exists a sum-zero vector in the product of four open intervals exactly when all four intervals are nonempty and $\sum_i L_i<0<\sum_i U_i$ (interpreting infinite endpoints). The sufficiency follows by finding one interior vector with negative sum and one with positive sum and interpolating. Each inequality is a finite family of affine strict inequalities in the one variable $b$: compare every lower with every upper within a line, compare every finite sum of one lower from each line with zero, and similarly all upper sums. Thus exact one-variable interval intersection decides every prescribed physical triple, even though the full stock has collinearities.

The replay additionally verifies **literal physical certificates**, not just the reduced interval test. For a positive case choose rational $b$ strictly between the derived endpoints (or in an unbounded interval), shrink the four bounds inward, and rationally interpolate two sum-opposite-sign vectors to get sum zero. Recover a rational center from the first three independent direction equations by exact Cramer's determinants; check all four projections and $r^2=b+\|c\|^2>0$, then directly check all sixteen original strict Euclidean score signs. For a negative case, the incompatible one-variable inequalities were each obtained by positive combinations of original signed ball-score constraints: a within-line lower/upper comparison sums the two divided constraints; a sum of lower or upper constraints uses $\sum d_i=0$ to cancel the three center variables. Either a constant inequality is already nonpositive or two incompatible endpoint bounds can be positively combined to eliminate $b$. The verifier explicitly reconstructs the resulting positive rational multipliers and checks that all physical center and radius-threshold coefficients vanish while the constant is nonpositive. Thus no strictly feasible original score vector can exist.

The 19 rational controls include all 15 sign types, symmetric tetrahedral directions, irregular independent directions, and the best configuration found by an exploratory 72085-evaluation search. Across these stocks, all 10640 candidate triples have exact literal certificates: 2700 positives (43200 direct ball-power checks) and 7940 negatives (33710 positive-weight coefficient contributions checked). The best physical control has 170 true three-traces and 188 safe five-sets; the theorem's 15 is not claimed sharp.

No inference from these controls or from the abstract minimum count assumes that every abstract interleaving or prefix catalogue is geometrically realized. All upper relaxations intentionally ignore constraints, and their surviving safe five-sets therefore give rigorous lower bounds for the actual geometry.
