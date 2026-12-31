# Fixed-measure random counterexample to multiscale bare-window antichain law

**Theorem.** There exists one fixed nonatomic circle measure \(\mu\), absolutely continuous with respect to arclength, and integers \(n_j\to\infty\), such that for iid stock \(P_{n_j}\), with probability tending to one,
\[
 E(P_{n_j})\ge n_j^{5/4-o(1)},\qquad
 n_j+\nu_{\rm bare}(P_{n_j})\le n_j^{6/5+o(1)} .
\]
Here \(E\) is the minimum real SPD ellipse shape count for all pair selections, and \(\nu_{\rm bare}\) is the maximum number of pairwise disjoint **bare sum windows** from all pairs of active three-bin neighborhoods over all dyadic scales, using shifts of 0, 1/3 and 2/3 of bin width, optionally mixing two shifts. A neighborhood is active if it has at least three stock observations. Its sum window is the sum of its entire angular containing interval with the other block's, not the actual Voronoi intervals of a specially selected middle point. Overlapping neighborhoods are allowed. The lower also holds in expectation. Thus the naive multiscale bare-window packing invariant with baseline n cannot determine the palette exponent, even for a fixed absolutely continuous sampling law without a positive Frostman bound. The deterministic comb counterexample and earlier fixed-law single-scale spectrum counterexample are logically separate.

## 1. Fixed finite stages with extremely sparse comb slots

Use raw measure \(\lambda+\sum_{j\ge1}w_j\nu_j\), where \(\lambda\) is unit-mass uniform arclength, \(w_j>0\) decrease at least geometrically by factor four and sum to less than 1, and \(\mu\) is its normalization by \(M_*\in[1,2]\). Each \(\nu_j\) is a finite union of intervals with finite constant densities. The resulting fixed probability measure is absolutely continuous. Choose pairwise disjoint short stage arcs \(J_j\) beforehand inside a common small angular sector, lengths \(2^{-O(j)}\).

At stage j let \(D_j\) be a finite density bound on the earlier raw aggregate (including uniform base), since it is a finite union of earlier interval densities. Choose integer \(n_j\) very large, increasing, so
\[
 n_j\ge e^{j^2},\quad w_j\ge n_j^{-1/j},\quad D_j\le n_j^{1/j}.
\]
The raw effective stage size \(N_j=n_jw_j=n_j^{1-o(1)}\). Put
\(m=\lfloor N_j^{1/2}\rfloor,\ r=\lfloor N_j^{3/4}\rfloor\).
Each stage has m separated group cores, each with r tiny comb slots carrying equal raw mass \(w_j/(mr)\).

Choose \(H_j=n_j^{-10}/(1+D_j)\) and a dyadic subinterval \(J'_j\subset J_j\) of length \(s_j\le\min(H_j/100,n_j^{-j})\), with dyadic depth \(L_j=O(j\log n_j+\log D_j+j)\) (take a suitable dyadic interval of comparable length to this minimum inside J_j). Its left endpoint \(a_0\) is dyadic at that depth. Within \(J'_j\) place m dyadic Sidon cores
\[
 a_i=a_0+s_j\,2^{-K}\beta_i,\quad
 \beta_i=4m^2i+i^2,\quad i=0,\ldots,m-1,
\]
where \(K=O(\log m)\) is large enough that \(2^K>100(1+\max\beta_i)\). Their distinct unordered pair sums are distinct as before (integer linear-sum separation, then sum of squares). Their absolute grid alignment depth is \(L_j+K\). Put \(\Delta=s_j2^{-(K+10)}\), \(\rho=32\), and for each group define slots
\[
 J_{i,\ell}=[a_i+t_\ell,\ a_i+(1+\eta)t_\ell],\quad
 t_\ell=\Delta\rho^{-\ell},\quad
 \ell=1,\ldots,r,\quad \eta=1/100 .
\]
These are tiny disjoint intervals in groups, with ample separation between groups. Place uniform density of raw mass \(w_j/(mr)\) in every slot. Dividing the stage measure by \(w_j\) defines \(\nu_j\). Each stage is a finite bounded-density measure despite its extremely small slots. Then choose \(0<w_{j+1}\le\min(w_j/4,n_j^{-40})\), ensuring all future total mass \(\le2n_j^{-40}\). Continue. This is one recursively specified measure, not a law depending on the actual sample or changing between observations.

## 2. Lower: same-depth matched singleton slots make many disjoint real requests

Poissonize at mean \(n_j/2\) and retain labeled stage-j observations only. Their disjoint slot counts are independent Poisson of mean
\[
 \lambda_j=\frac{n_jw_j}{2M_*mr}=\Theta(N_j^{-1/4}).
\]
For any two distinct groups i,j, at every depth \(\ell\) the event that **both** their slots have exactly one observation has probability
\((\lambda_j e^{-\lambda_j})^2=\Theta(N_j^{-1/2})\), independently over depths. Hence the number of matched singleton depths for each group pair is binomial of mean \(\Theta(r N_j^{-1/2})=\Theta(N_j^{1/4})\). By Chernoff and union over at most \(m^2=O(N_j)\) group pairs, with probability tending to one every group pair has \(\Omega(N_j^{1/4})\) matches (independence between different group pairs not needed).

Fix such a pair of groups. Order their matched depths increasing (outermost to innermost) \(\ell_1<\ell_2<\cdots<\ell_u\). Choose every other interior match, skipping first and last. Its two slot observations are each unique in their slot. They both have immediate cyclic neighbors in their own group in the stage stock because an earlier and later match exist. In each group, the selected observation is at offset in \([t_\ell,(1+\eta)t_\ell]\), its smaller-offset neighbor has positive offset, and its next larger-offset neighbor has offset at most \((1+\eta)t_{\ell_{\rm prev}}\) where \(\ell_{\rm prev}\) denotes the preceding matched depth (there may be still closer other observed slots in between). Therefore the **actual allowed Voronoi sum interval** for the selected pair, by the circular criterion, has lower endpoint at least
\(a_i+a_j+t_\ell\) and upper endpoint at most
\(a_i+a_j+(1+\eta)(t_\ell+t_{\ell_{\rm prev}})\le a_i+a_j+3t_{\ell_{\rm prev}}\).
For consecutive chosen (alternate) matches \(\ell<\ell'\), the predecessor of \(\ell'\) is deeper than \(\ell\), so \(t_{\ell'_{\rm prev}}\le t_\ell/\rho\). Hence the deeper demand's upper endpoint is less than the shallower demand's lower endpoint, since \(3/\rho<1\). These are actual strictly disjoint permissible shape-direction intervals. Every pair is nonadjacent because both selected observations have neighbors within their own different groups.

Different core-pair sums are separated on the dyadic anchor grid by much more than the total comb offset diameter \(\Delta\); hence all demand intervals from different group pairs are disjoint as well. We obtain at least
\(c m^2 N_j^{1/4}=N_j^{5/4-o(1)}=n_j^{5/4-o(1)}\)
pairwise disjoint actual doubled-axis demand intervals. Any shape hits at most one. Adding other components' observations cannot decrease the required palette, and coupling Poisson mean \(n_j/2\) to iid size \(n_j\) transfers the lower with high probability.

## 3. An antichain bound for any finite old stock

For any finite circular stock with at least three distinct points, the maximum disjoint window family of **bare** active-neighborhood sums, permitting usual shifts and all scales, is at most \(E(P)+2|P|+O(1)\).

Indeed for a window formed by two disjoint active blocks, choose an interior (in circular order) observation among at least three in each block. Their two true neighbors are in the respective blocks because each is a connected arc and the chosen point is not first/last within it. The chosen pair is nonadjacent and its allowed Voronoi sum interval is contained in the bare window. Thus every disjoint such window in a packing forces its own physical shape. For overlapping active blocks, either they share a sample point (then their sum contains its doubled direction), or they share none but their union is connected, and there is an adjacent pair of actual observations transitioning from one exclusive portion to the other within that union. Their sum is in the window. This last point also holds if the union is the whole circle; follow the cyclic observations between the two types. A window whose sum covers a full circle is harmless (at most one in a disjoint packing). These doubled-point and adjacent-pair sums form at most \(2|P|\) anchors. For a stock avoiding bin endpoints every corresponding anchor is interior to its window; endpoint coincidences can be avoided here almost surely because there are countably many fixed grid endpoints and the stock is absolutely continuous. Each disjoint window containing an anchor then needs a different one. This proves the claimed bound for the stocks used here.

## 4. Upper the random bare-window antichain

For the upper Poissonize at mean \(2n_j\). Active block families and their bare antichain count are monotone under adding points; thus a high-probability upper transfers to fixed iid \(n_j\) by coupling \(N_{\rm total}\ge n_j\). Future stage mass is \(\le2n_j^{-40}\), so no future observation with high probability.

Call the uniform base and all stages before j the old part. With probability tending to one, no old observation lies within angular distance \(20H_j\) of \(J'_j\), and no two distinct old observations are within angular distance \(10H_j\) of each other. The expected counts of these events are \(O(n_jD_jH_j)=o(1)\) and \(O(n_j^2 D_jH_j)=o(1)\) respectively, by bounded old density and the Poisson mean. Thus at levels with bin width \(h<H_j\), every active block is purely stage j: a block touching a stage point contains no old observation, and one not touching any stage point can contain at most one old point. Future points are absent.

For pure old-old windows at all levels use the old-stock antichain bound of section 3. Its conditional normalized angular distribution has density bounded by \(D_j\) up to constants. The bounded-density circle pair theorem's elementary upper gives for sample size \(O(n_j)\) expected old palette \(O(n_j^{6/5}D_j^{4/5}+n_j)\): take one angular grid plus pairs whose two endpoint Voronoi widths are both small, with upper \(\mathbb E E\le C(h^{-1}+n_j^6D_j^4 h^4+n_j)\), since each endpoint's two-neighbor-small mark has mean \(O(n_j^3 D_j^2 h^2)\) and variance \(O(n_j)\). Optimize h. The old Poisson count is \(O(n_j)\) with high probability (exponentially small larger tail; one can condition count). By \(D_j\le n_j^{1/j}\) and Markov with factor \(n_j^{1/j}\to\infty\), the old-stock palette, and hence its bare antichain, is \(n_j^{6/5+o(1)}\) with high probability. This upper is for old-only active blocks, which are a subset of the old stock's bare family even when considered in the full stock.

At levels \(h\ge H_j\), all stage-j observations lie inside an interval of width \(s_j\le H_j/100\). For each of the three shifted grids, they meet at most two bins and hence O(1) possible neighborhood centers. Every other active block at these levels is purely old. Each represented full-stock window at such a level involving a stage-containing block therefore comes from a pair with one among O(1) centers and the other among \(O(n_j)\) active centers (bound follows by associating any active block to one of its observations; total observations \(O(n_j)\) with high probability). Their total count over these levels is \(O(n_j\log(1/H_j))=n_j^{1+o(1)}\), since \(D_j\le n_j^{1/j}\). This controls both mixed old/stage windows and all-stage windows at those levels.

For intermediate levels \(h<H_j\) but \(k<L_j+K+3\), all active blocks are purely stage and each group support width is much smaller than h; it meets at most two bins for any shift. Hence at most \(C m\) active block centers, at most \(C m^2\) sum windows per level. The number of these levels is at most \(L_j+K+3=n_j^{o(1)}\), giving \(n_j^{1+o(1)}\) windows.

At fine levels \(k\ge L_j+K+3\), in addition to \(h<H_j\), core alignment is dyadic and 3-bin blocks cannot span different groups (half-open conventions immaterial). Consider a purely stage active block in one group. If its observations occur in at least two distinct comb slots, let \(t_{\min}\) be the smallest of those slot offsets. The larger slot begins at least \(\rho t_{\min}\), while points in the smallest slot have offset at most \((1+\eta)t_{\min}\). Since the block length is \(3h\),
\[
 (\rho-1-\eta)t_{\min}\le3h,\qquad
 (1+\eta)t_{\min}<h/3 .
\]
Thus some observation lies in the same shifted bin as its dyadic core. With shifts \(0,1/3,2/3\), the rightward distance from the core to that bin's next boundary is respectively \(h,h/3,2h/3\). The block therefore contains its core with positive rightward extension. If instead the active block's observations all lie in a **single slot**, that slot has at least three observations in the stage stock; the block contains an actual observation from such an exceptional slot. Associate the block to this observation as an anchor.

Let \(X_{\rm exc}\) count all stage observations in slots having at least three stage observations, under Poisson mean \(2n_j\). Their slot means \(\lambda=\Theta(N_j^{-1/4})\) are small; a Poisson K satisfies \(\mathbb E[K{\bf1}_{K\ge3}]=\lambda\Pr(\mathrm{Pois}(\lambda)\ge2)\le C\lambda^3\). There are \(mr=\Theta(N_j^{5/4})\) slots. Hence \(\mathbb E X_{\rm exc}\le C N_j^{1/2}\); by Markov,
\(X_{\rm exc}\le n_j^{1/2+1/j}\)
with probability tending to one. All fine-scale active blocks contain (possibly in closure but with right extension) an anchor from the set of m cores plus these \(X_{\rm exc}\) actual exceptional observations. Every fine-scale sum window therefore contains a sum of two such anchors with positive right extension; all finite windows containing the same anchor sum meet in a right segment even if the anchor is a boundary. The number of anchor sums is at most \((m+X_{\rm exc})^2=n_j^{1+o(1)}\), bounding the fine part of any disjoint packing.

Classify any disjoint-window family into pure old-old windows, coarse stage-involving windows, intermediate stage-only windows and fine stage-only windows. Each class has just been bounded respectively by \(n_j^{6/5+o(1)}\), \(n_j^{1+o(1)}\), \(n_j^{1+o(1)}\), and \(n_j^{1+o(1)}\), simultaneously with high probability. Thus the stated bare antichain upper holds for the Poisson stock. Since it is monotone on adding points (active blocks and their sum-window family can only grow), the coupling from mean \(2n_j\) to fixed size \(n_j\) proves it in the original model. Combine with the lower of section 2.

## Scope

The stage mechanism uses one observation in matched comb slots, whose actual Voronoi intervals lie in distinct successive non-overlapping angular bands. Bare 3-bin windows around many of those scales simultaneously contain the dyadic core, so filling the true guard direction with the whole containing interval loses the demand displacement. Slots with ≥3 observations would have escaped that effect, but these are rare because their mean occupancy is \(\Theta(N_j^{-1/4})\); their total anchor count is controlled separately. This explicitly extends the deterministic bare-antichain failure to a fixed nonatomic iid model and does not require any claim about arbitrary decorated-window invariants. A new universal replacement must keep nontrivial directional birth information (and likely asymmetric Voronoi geometry), rather than merely taking an antichain of unmarked containing blocks.