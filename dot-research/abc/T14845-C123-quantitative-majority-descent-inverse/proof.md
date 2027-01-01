# Quantitative relative-scale guard in 3D: majority descent, and a finite polylog-scale hard-query inverse

This refines the universal relative-diameter inverse of 303. We now keep the dependence on the desired relative tube width lambda explicit. The new localization cost is logarithmic in the required depth, not the entire number of depth-t descendant cells. Using the size-sensitive local guard from 301 then gives a finite-resolution consequence for the original full-log hardness scale.

## 1. Statements
Let P be any N distinct points in R^3, k>=2, R=N/k. Fix 0<lambda<=1/10 and 0<delta<=1/2. Constants in this packet are absolute unless a subscript indicates otherwise. There are two useful guard variants, all selected labels being actual input points.

(I) Fixed exception count. There is a guard of at most
    O(delta^(-1) R lambda^(-12) log(2/lambda))                         (1)
labels such that every missed ordinary open/closed ball with hit set H, |H|>=k, diameter D>0, has at least 1-delta of its normalized hit mass in O(log(2/delta)) true circle/line tubes of width lambda D and O(log(2/delta)) point-neighborhood balls of radius lambda^2 D. The counts of these regions do not grow with lambda.

(II) Tradeoff for finer finite resolution. Fix 0<q<=6. There is instead a guard of at most
    O(delta^(-1) R lambda^(-2(6-q)) log^2(2/lambda))                  (2)
labels with the same cover for missed queries but with at most
    O(lambda^(-q) log(2/delta))
point-neighborhood balls of radius lambda^2 D (the circle/line tube count stays O(log(2/delta))). The constants for q in a fixed allowed interval can be chosen depending only on that interval and the geometric constants. If the local parent count is below the chosen local threshold, the points are already covered by at most that many small parent cells; no local guard is needed.

In particular q=2 in (II) gives guard size O(delta^(-1) R lambda^(-8) log^2(2/lambda)), and the exceptional point-cell count O(lambda^(-2) log(2/delta)). In normalized hit coordinates (divide physical lengths by D), at least 1-delta of the hits of every such missed query can be covered by ordinary balls of two small radius scales with total s-dimensional content at most

    O_s(log(2/delta) [lambda^(s-1) + lambda^(2s-2)]),   every s>1.      (3)

Here content means the sum of diameters to the power s of the covering balls, not an assertion about the Hausdorff dimension of a finite atomic stock.

Consequently if a sequence of stocks has tau_k(P)>=c0 R log R for fixed c0>0 and R->infinity, one may take lambda=(log R)^(-gamma) for ANY fixed gamma<1/8, and fixed delta (or delta=(log R)^(-xi) for positive xi with 8gamma+xi<1). For large R the guard in (II) with q=2 is strictly smaller than tau_k(P). Thus some true k-heavy ball has the finite relative-scale mass-cover in (3), with the stated explicit polylogarithmic shrinking widths and point-cell scale. If delta also shrinks as above, the covered proportion tends to one and the bound in (3) tends to zero for every s>1. This is a quantitative necessary geometry of at least one missed heavy witness, not a free C1 closure. Because q=2 has a growing number of tiny exceptional cells, (3) alone does not imply a countable-carrier weak limit as in the fixed-count theorem 303. The fixed-count variant (I) remains available, with gamma<1/12 if the same log-hard comparison is desired.

## 2. Linear-size heavy branching forest with majority descent
Use the same 27 NESTED shifted dyadic grids as packet 303. For any finite hit set H of diameter D there is a cube Q in one of them containing H, with side length L satisfying 6D<L<=12D (see 303 exact third-offset construction). Choose an integer t with 2^t>=24 sqrt(3)/lambda^2 and t=O(log(2/lambda)). A depth-t descendant of Q thus has diameter <=lambda^2 D/2.

The new heavy threshold is b*k, where
    b=delta/(14t).
A cube is selected if at least TWO of its EIGHT immediate children contain at least b*k STOCK labels (not necessarily hit labels). Each grid's heavy cells form a nested tree/forest, and there are at most N/(b k) selected cubes. The same finite-truncation proof from 303 applies with ONE-step parent edges: for any finite collection of selected nodes, truncate to a finite interval of levels including their immediate children, retain all heavy nodes there, and count branching nodes by disjoint heavy leaves. Arbitrarily long unary ancestor chains are never charged. Across 27 grids the bound is O(R t/delta). There is no factor 2^(3t), nor a residue-class factor t from a depth-t-step forest.

For a particular k-heavy hit set H, start at its containing cube Q. If current cube is selected, stop. Otherwise at most one immediate child is heavy. As long as at least (1-delta/2)|H| of original hits remain in the current cube, it MUST have a heavy child: if none, the total stock mass there would be <8 b k <=4delta k/(7t) <(1-delta/2)k. Follow its unique heavy child. The sum of STOCK counts in the seven other children is <7 b k = delta k/(2t). Hence the ORIGINAL query hits discarded at this step are at most delta |H|/(2t). Repeat for at most t steps. By induction the retained hit mass after any number of these steps is >=(1-delta/2)|H|, so the heavy child argument remains valid. The process is well-defined for these t steps unless stopped early.

If it never reaches a selected node within these steps, the depth-t descendant holds at least 1-delta/2 of the original hit mass in one physical ball of radius <=lambda^2 D. If it reaches a selected node Q' earlier, put H'=H intersect Q'. This is EXACTLY the given ball's trace on the restricted stock P intersect Q', has cardinality at least (1-delta/2)|H|, and is not required to equal all original H. Since Q' is a descendant of Q its side is <=12D. The discarded mass bound does not depend on the depth of the local selected node, on the distribution of hit weights inside retained children, or on which of the other children were empty of hits.

## 3. Local guards of the stated quantitative size
For EVERY selected cube Q' of the whole stock, normalize it to the unit ball about its center using its circumradius sqrt(3) times side length divided by 2. Choose
    tau' = c_1 lambda^2,     epsilon' = c_2 lambda^2
with sufficiently small FIXED positive constants c_1,c_2. Choose c_2<=c_1 times the universal cloud-scale coefficient of 301. In the normalized cube the physical circle tolerance from 301 is <=C sqrt(tau') and fine clouds have radius <=epsilon'. Upon scaling back, their summed width <=lambda D and each cloud radius <=lambda^2 D, for any original query containing cube Q ancestor with side<=12D and D its original hit diameter. These inequalities follow by fixing c_1,c_2 small relative to the universal factor 6 sqrt(3) in that last physical scale conversion. There is no need to know which original H will later use Q'.

Partition the normalized Q' into fine spatial cells of diameter <=epsilon' and choose one actual representative of each nonempty cell as its parent. The number of parents M' is at most O(lambda^(-6)), independently of the number of stock labels in Q'. (Three spatial dimensions, cell side of order lambda^2.) Let h0 be the fixed universal weighted-cover threshold from 302. If M'<h (whatever h is chosen below), use the EMPTY local guard. In this case all query hits on this stock are already in fewer than h fine clouds of the prescribed radius, so their required cover uses only these exceptional balls. There is no reason to select all the fine labels.

For variant (I), take h=h0. Use ALL pair items from the uniform atlas and endpoint construction of 301 as the local guard (not the compressed epsilon-net if it would cost an extra logarithm). Its size is O(M'^2)=O(lambda^(-12)), and it catches all parent-dispersed subsets of size>=h0 by the same successful-item argument. Every missed true ball on this local stock then has the hereditary concentration property of 302. Applying that theorem at mass tolerance delta/2 puts all except delta/2 of its local fine-hit mass in O(log(2/delta)) near-circle/line tubes and O(h0 log(2/delta)) exceptional parent clouds. Here h0 is an absolute fixed constant, so the cell count is independent of lambda.

For variant (II), take h=max(h0,ceil(lambda^(-q))). For M'>=h the size-sensitive actual guard of 301 has size O((M'/h)^2 log(2+M'/h)). With M'=O(lambda^(-6)) and h>=lambda^(-q), this is
    O(lambda^(-2(6-q)) log(2/lambda)).
Use the same hereditary weighted-cover theorem 302. The number of carrier tubes is unchanged and the exception count is now O(h log(2/delta))=O(lambda^(-q) log(2/delta)), uniformly for 0<lambda<=1/10 after absorbing the absolute h0. If M'<h, the empty-guard cover noted above has even fewer exception cells and no carriers. At q=6 the bound remains a constant order local parent ratio (the displayed logarithm is a harmless upper); if finer a local mesh constant makes M' bigger than h by a constant factor the item guard still has constant order.

Build these local guards on the ENTIRE stock P intersect Q' of each selected cube, and union actual selected labels from all selected nodes of all 27 grids. Section 2's branch count yields (1) and (2) by multiplication with the respective local costs. No runtime guarantee or production timing comparison is claimed.

Now if a true ball misses the global guard, follow the majority descent of section 2 from its containing Q. If no selected node is reached within t steps, the single radius-lambda^2 D exceptional ball already covers at least 1-delta/2 of its hits. Otherwise at the selected Q', the global miss implies the local missed query on stock P intersect Q'. The retained hit mass H' is at least 1-delta/2 of original, and the local weighted cover catches at least 1-delta/2 of H'. Thus it covers at least (1-delta/2)^2 >=1-delta of ORIGINAL normalized hit mass. The local query need not equal original H; its outside mass has been accounted for explicitly. The local normalized widths, when scaled back, are <=lambda D for carriers and <=lambda^2 D for exceptional balls because the selected descendant's side is <=12D as above. This completes both uniform cover variants.

## 4. Explicit logarithmic-hard witness at a shrinking finite resolution
Set q=2. In the normalized hit ball (bounded unit region), a tube of width lambda about any true circle or line is covered by O(1/lambda) physical balls of radius O(lambda), uniformly even for huge circles; this is the bounded-region arc length argument of 302. The O(log(2/delta)) such tubes have an s-cover cost O_s(log(2/delta) lambda^(s-1)). The O(lambda^(-2) log(2/delta)) exceptional balls have radius lambda^2, giving s-cost O_s(log(2/delta) lambda^(2s-2)). The single-cell case obeys the latter as well. This proves (3).

For a sequence with tau_k(P)>=c0 R log R, put lambda=(log R)^(-gamma) with gamma<1/8 and delta fixed positive. The guard size from (2) is at most
    O(delta^(-1) R (log R)^(8gamma) (log log R)^2) = o(R log R).
Hence some genuine heavy ball misses it. If delta=(log R)^(-xi), the same comparison holds under 8gamma+xi<1, and the covered mass approaches one. For every fixed s>1, multiplying each vanishing power of lambda in (3) by log(2/delta)=O(log log R) still tends to zero. The effect is a finite-log-scale structural inverse rather than only a subsequential limiting statement. The original unrestricted logarithmic-hard existence claim is neither used as a universal fact nor re-proved; this is a necessary consequence IF the indicated lower bound holds on the stock.

For the fixed exception variant (I) one analogously needs 12gamma+xi<1. Its exception and carrier counts stay independent of lambda for each fixed delta; the universal countable-carrier limiting theorem of 303 is consequently consistent with that variant.

## 5. Scope and controls
The new localization is purely by nested heavy cells and keeps track of ORIGINAL hit mass at early stopping. Packet 303's finite truncation and dyadic grid construction are unchanged except for using immediate-child branches rather than depth-t residue forests. The local geometry/VC/weighted steps are those rigorously proved in 301–302. This is not an unconditional lower or upper bound for the general C1/C2/C3 original questions; it constrains a heavy witness on any stock with the specified large transversal. No new external priority claim is made.

Independent exact controls construct actual nested weighted cube paths (weights are label counts) with and without early selected nodes, check the retained mass inequalities at every descent and at early stopping, count selected immediate branching nodes in finite forests, and verify the two-scale guard arithmetic. The rank/physical-circle cores and actual ball tests were independently checked in 301–303.
