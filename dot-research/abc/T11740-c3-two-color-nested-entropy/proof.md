# C3: symmetric actual parabola crossing stock has a strictly larger nested-net loss than the interval constant

This is a new genuinely geometric C3 lower beyond the complete interval-run laws 183/184/189. We work on one explicit ordinary planar parabola stock crossing the even-dimensional sign transition (188), for free actual disks. Although its independent strong-net optimum is asymptotically N/k (not 2N/k), any nested system over a polynomial-width threshold window incurs an asymptotic factor at least \(1/H(1/3)>1/\ln2\). This gives a strict separation from all fixed-m complete interval-union families. The exact optimal nested constant of this new two-color problem remains open.

## 1. Statement

Let \(N=2n\) and take the actual planar stock
\[
                   P_n=\{(t,t²):t\in\{-n,\ldots,-1,1,\ldots,n\}\}.
\]
A range is a genuine open Euclidean disk of arbitrary center and positive radius. Write \(\tau_k\) for the minimum number of original labels hitting every disk containing ≥k labels. Fix \(0<a<b<1\), \(k_-=\lceil N^a\rceil,\ k_+=\lfloor N^b\rfloor\). For nested strong nets \(S_k\), \(k≤j\Rightarrow S_j\subseteq S_k\), write \(C_N\) for their minimum possible maximum ratio \(\max_{k_-\le k\le k_+}|S_k|/\tau_k\).

Define binary entropy with natural logarithms \(H(u)=-u\ln u-(1-u)\ln(1-u)\), with \(H(0)=H(1)=0\). Then
\[
               \tau_k=(1+o(1))N/k \quad\text{uniformly in this window},
                                                                    \tag{1}
\]
and
\[
 \boxed{\quad
       \frac{1}{H(1/3)}\ \le\ \liminf_{N\to\infty} C_N
         \ \le\ \limsup_{N\to\infty} C_N\ \le\ \frac{2}{\ln 3}.
             \quad}                                                 \tag{2}
\]
Numerically \(1/H(1/3)=1/(\ln3-\tfrac23\ln2)\approx1.5711\) and \(2/\ln3\approx1.8205\). In particular the lower is strictly larger than \(1/\ln2\approx1.4427\) because H(1/3)<ln2. Thus a complete interval-union model alone does not describe the nested difficulty of actual even-dimensional curve stocks with mixed lifted-curvature signs.

This is a **physical planar** example. It transfers as isometric actual stocks in R³ with free radii: restriction of any 3D ball to the embedded plane gives a planar disk or empty set (boundary/degenerate cases strictified), and every planar disk is realized by a 3D ball with center in that plane. It therefore supplies an actual example in the original C3 ambient dimension as well. No matching exact optimum for (2), no unrestricted C3 upper, and no arbitrary symmetric curve claim are made.

## 2. Exact physical parabola traces and the folded two-color metric

A genuine planar disk's power at parameter t is
\[
          t^4+t²-(a_2t²+a_1t+a_0),
\]
a monic quartic with no cubic term. Conversely any polynomial of this form is the power of a genuine circle if it is negative at some stock label: set c=(a₁/2,a₂/2) in actual Cartesian coordinates, and r²=|c|²+a₀>0 from that negative value. In any actual open-ball trace we may make all selected/excluded label signs strict by decreasing radius squared very slightly, preserving included points and positivity of radius. A monic quartic has at most two negative runs on an ordered finite stock; if there are two internal runs it has four distinct roots in the four necessary open gaps and cannot have additional roots.

Add labels t=±1,±n to a net permanently if absent, at an additive cost at most four. This cost is asymptotically negligible in the polynomial window. In the following exact metric description assume these four endpoints are selected. Reflect the negative side to positive coordinates and represent the selected labels on {1,…,n} as two color tracks (negative reflected and positive). Each track contains 1,n. For x∈[1,n], write
\[
      d_L(x)=\min_{j\ \text{on selected reflected-negative track}}|x-j|,
       \quad d_R(x)=\min_{j\ \text{on selected positive track}}|x-j|,
       \quad D(x)=d_L(x)+d_R(x).
\]
Then the **maximum number of actual labels missed by a disk** is exactly
\[
          \max_{x\in[1,n]}
                \big\{\max(0,\lceil2d_L(x)\rceil-1)
                         +\max(0,\lceil2d_R(x)\rceil-1)\big\}.       \tag{3}
\]

We prove both directions of (3). If a missed disk has two nonempty runs, both are internal to some sign tracks because the four endpoints were selected. No run can cross zero (it would contain ±1). If both runs were on the same sign track, their four bracketing roots would all have that sign, contradicting the zero cubic coefficient's root sum zero. Thus exactly one run lies on each sign track. Write their four real roots in ascending order. Sum zero means the negative interval after reflection and the positive interval have the same midpoint x, though their widths may differ. Both root intervals are within gaps of the corresponding selected track, because a selected label could not be strictly inside either of the two negative intervals of this monic quartic. Their halfwidths are therefore at most d_L(x),d_R(x), and x∈[1,n]. Strictifying original signs permits boundary cases as well. The count in an open interval (x−d_i(x),x+d_i(x)) is exactly \(\max(0,\lceil 2d_i(x)\rceil-1)\): at least one endpoint is an integer selected label, and all integers strictly inside are missed labels. A single missed run is contained in one gap on one track. Taking its full gap midpoint makes its count at most the corresponding term of (3), so covers the one-run case too.

Conversely at any x choose the two root intervals
\[
              (-x-d_L(x),-x+d_L(x)),\qquad
                        (x-d_R(x),x+d_R(x)).
\]
They lie respectively on the negative and positive sides because endpoints at 1,n are selected, hence \(d_i(x)≤x-1\) and \(d_i(x)≤n-x\). They have a common midpoint after reflection, so their four roots sum zero. Their monic quartic product is exactly a physical ball power of the displayed form (since its cubic coefficient vanishes); if either interval contains a label their squared radius is positive by strict inclusion of such a label. A zero halfwidth just produces a double root at a selected point with no negative interval there. The two open negative intervals miss all selected labels, including any boundary equalities. If neither interval contains a label, an empty trace suffices for that zero count. This realizes precisely the count in (3) at every x, proving equality. Actual closed-ball analogues follow by slightly shrinking the constructed radius to remove boundary exclusions while preserving included labels, and by strictifying closed traces for the upper.

Since \(2d-1≤\max(0,\lceil2d\rceil-1)≤2d\) (the upper strict for d>0), a k-net necessarily satisfies
\[
                    D_{\max}<h+1,\qquad h=k/2,
                                                                    \tag{4}
\]
and \(D_{\max}≤h\) suffices for a k-net (if D>0 at least one ceiling bound is strict, giving count<2h=k; D=0 trivially misses none). In particular there is an additive at most one metric-threshold discrepancy, not a multiplicative comparison hidden in the asymptotic result.

## 3. Independent optimum asymptotics

Put L=n−1, the length of the folded positive-coordinate segment [1,n]. Consider the sorted union of the two selected tracks, ignoring duplicate folded locations; call the intervals between consecutive union positions the **folded gaps**. If one has length ℓ, at its midpoint each distance d_i≥ℓ/2, since no selected point of either track is in the open gap. Thus \(D_{\max}≥\ell\) and a k-net has all folded gaps shorter than h+1 by (4). There are at least L/(h+1) folded gaps and hence at least that many distinct selected folded positions, which is a lower bound on the number of selected original labels after endpoint augmentation. Consequently for the original unaugmented net \(\tau_k\ge L/(h+1)-4\).

For an upper choose folded positions from 1 to n with every consecutive distance ≤floor(h), by evenly filling integer lattice positions with steps of length floor(h) and one shorter final gap. Alternate the colors of these folded positions (one original label at each position), and select both colors at the two endpoints. Between consecutive opposite-colored selected points x_L,x_R, for any x in their gap one nearest red distance plus nearest blue distance is at most \(|x-x_L|+|x_R-x|=x_R-x_L\); hence D≤floor(h)≤h. This yields a valid net by (3)–(4), with at most L/floor(h)+O(1) original labels. In the polynomial window h→∞ and L/h→∞ uniformly, so both bounds give (1). Thus individual net efficiency is as good as for the single interval system, even though the actual ball traces permit coupled two-run choices.

## 4. Nested entropy lower: three partitions coupled by two-color distances

For an arbitrary nested net family augment the four endpoints at all thresholds. Let \(M_k\) be its augmented number of actual selected labels. There are three ordinary partitions of [1,n] into gaps: the folded union, the negative track alone, and the positive track alone. For a partition with gap lengths ℓ summing to L define
\[
                       \mathcal E=\sum_\ell \ell\ln(L/\ell).
\]
Total entropy E is the sum of these three partition entropies. Empty/zero gaps need not be entered. Inserting one actual label either splits a folded gap into two or leaves folded positions unchanged if the opposite color is already selected at that coordinate, and splits exactly one of the two single-color gaps. The other track is unchanged. For a split of lengths a,b≥0 the entropy gain is
\[
        (a+b)\ln(a+b)-a\ln a-b\ln b=(a+b)H(a/(a+b)).
\]

Here is the key coupled bound. Suppose just before one insertion \(D_{\max}\le H_0\), where H₀ denotes a positive length scale, not the entropy function. In the folded gap being split, its length is ≤H₀ by the midpoint argument. Let \(uH_0\) be the distance from the new location to its nearest existing folded position, so \(0≤u≤1/2\). For a duplicate-folded insertion take u=0. The folded entropy gain is at most \(H_0 H(u)\): with normalized minimum splitting distance u and total length≤1, extending the larger distance up to 1−u only increases the entropy gain (monotone partial derivative), and at that sum the gain is H(u). This also holds for duplicate-folded insertion (gain zero).

At that same location, the distance to the nearest selected site of **either** particular color is at least \(uH_0\), so distance to the nearest selected site of the inserted label's own color is at most \((1-u)H_0\), since sum of the two color distances ≤H₀. Every gap of a single track has length≤2H₀, by applying its nearest-distance triangle at that track gap's midpoint. Thus the own-track split has total length≤2H₀ and smaller part≤(1−u)H₀. Its entropy gain is at most \(2H_0 H((1-u)/2)\): normalize by H₀, extend the larger part to obtain a total of 2 (only increases the gain), then the smaller part maximizing it is 1−u≤1 because binary entropy increases up to balanced splitting. This includes the duplicate-folded case without special estimates.

Adding the two possible entropy gains gives the fundamental inequality
\[
         \Delta E
             \le H_0\left[H(u)+2H\!\left(\frac{1-u}{2}\right)\right]
             \le 3H_0 H(1/3).                                    \tag{5}
\]
For the last maximum differentiate on (0,1/2): the derivative is
\(\ln((1-u)^2/(u(1+u)))\), positive before u=1/3 and negative after; endpoint continuity completes the proof. At u=1/3 both entropy arguments equal 1/3, giving the claimed maximum. This strict improvement over the naive three separate entropy maxima \(3H_0\ln2\) is the new coupling cost. It comes from the actual two-track physical ball condition, not an imposed requirement to alternate colors at every threshold.

Now let α_N be the maximum approximation ratio of the unaugmented nested family on the window. The eventual upper in §5 is bounded, so in proving the lower we may restrict to sequences with α_N bounded (an unbounded sequence cannot lower the liminf). By (1), uniformly in the window,
\[
                     M_k\le(2\alpha_N+o(1))L/k.
\]
The additive four is harmless since L/k_+→∞. Process thresholds in descending integer order from k_+ to k_-, inserting labels one by one when passing from k to k−1; even if many labels are inserted at a single threshold, every intermediate insertion decreases both nearest distances. Just before each such insertion, D_max<k/2+1 by (4) for the previously valid k-net. Thus (5) gives
\[
 E_{k_-}-E_{k_+}
       \le 3H(1/3)\sum_{k=k_-+1}^{k_+}(k/2+1)(M_{k-1}-M_k).       \tag{6}
\]
Summation by parts bounds the sum by
\[
       ((k_-+1)/2+1)M_{k_-}
                         +\frac12\sum_{k=k_-+1}^{k_+-1}M_k
       \le(\alpha_N+o(1))L\big(1+\ln(k_+/k_-)\big).
\]
We discarded the nonpositive final boundary term. This is the exact weighted insertion accounting, with the +1 metric discrepancy absorbed uniformly since k_-→∞.

For the upper-threshold initial E, each of the three partitions has at most M_{k_+}+1 gaps, so by the entropy bound for a probability distribution on that many possibilities,
\[
                       E_{k_+}\le3L\ln(M_{k_+}+1)
                                     \le 3L\ln(L/k_+)+O(L)
\]
uniformly for bounded α_N. At the lowest threshold every folded gap is ≤k_-/2+1; every own-color gap is ≤k_-+2. Each individual gap contributes ℓ ln(L/ℓ) at least its length times the log using that maximum length. Summing the three partitions yields
\[
                       E_{k_-}\ge 3L\ln(L/k_-)-O(L).
\]
Subtract, use ln(k_+/k_-)→∞ because 0<a<b, and compare to (6):
\[
             3L\ln(k_+/k_-)-O(L)
                   \le 3H(1/3)(\alpha_N+o(1))L\big(1+\ln(k_+/k_-)\big).
\]
Thus \(\liminf\alpha_N\ge1/H(1/3)\). This proves the first inequality of (2) for any nested family. In particular the lower does not follow just from an optimum at a single threshold or from a combinatorial constraint requiring perfect color alternation.

## 5. Uniform ternary phase construction (upper)

Keep both endpoint colors selected. Construct a nested sequence of folded positions whose consecutive positions can always be assigned opposing colors in the following explicit way. Start with a partition of [1,n] into integer seed lengths and assign alternating colors to its consecutive endpoints (the other color at an endpoint may remain selected there too). Whenever a folded gap is too long at a given threshold, split it into **three as-equal-as-possible positive integer gaps**, adding two original labels at the internal cuts with colors alternating from the existing left endpoint to the existing right endpoint. Because the parent endpoints are opposite, three child gaps permit the same endpoint colors to be retained while alternating along all children. No already chosen actual label is ever removed. For thresholds k in the window, split recursively until every folded gap length is ≤\(\lfloor k/2\rfloor\), which tends to infinity uniformly. Thus all splits have enough integer interior positions for three positive child gaps. Every constructed net is valid by the opposite endpoint estimate D≤gap length and (4); nestedness follows from monotone splitting on decreasing k.

Choose seed lengths with evenly mass-weighted ternary phases. Here are explicit uniform asymptotics. Let \(h_+=\lfloor k_+/2\rfloor\), \(h=\lfloor k/2\rfloor\), \(h_-=\lfloor k_-/2\rfloor\). Pick J→∞ slowly so \(J h_+=o(L)\), e.g. \(J=\lfloor(L/h_+)^{1/2}\rfloor\). For j=0,…,J−1 use seed length \(\ell_j=\lceil h_+ 3^{j/J}\rceil\), and take \(\lfloor L/(J\ell_j)\rfloor\) copies of this length. Their sum is ≤L and differs from L by O(J h_+)=o(L); put the remaining integer length, if positive, in one additional seed gap. Concatenate these actual integer segments in any order to get the folded partition. All seed boundaries can be assigned alternating colors. The sum of lengths of seeds at phase j is L/J+O(h_+), giving total mass discrepancy o(L) across J phases. There is no need to choose seed labels off the actual lattice.

An equal-third round with integer cuts gives each child length within 2/3 of one-third its parent's length. Inducting on depth j, all depth-j descendants differ from the ideal seed length divided by 3^j by at most 1 (geometric sum of 2/3 errors). Consequently for a seed length ℓ, by depth
\[
                    d_h=\max(0,\lceil\log_3(\ell/(h-1))\rceil)
\]
all descendant gaps are ≤h. The actual threshold-triggered splitting stops no later than this depth, hence yields at most \(3^{d_h}\) leaf gaps. This remains valid although some smaller siblings may stop earlier. For main seeds ℓ≥h_+≥h and h→∞,
\[
        \frac{h\,3^{d_h}}{\ell}
          \le \frac h{h-1}\,
                 3^{\lceil\log_3(\ell/(h-1))\rceil-
                                      \log_3(\ell/(h-1))}.          \tag{7}
\]
For the leftover positive seed, if already ≤h it contributes one gap (normalized penalty h/L=o(1) for all window thresholds), else its normalized cost is at most
\(3h/((h-1)L)\) times its mass, hence o(1) uniformly.

The periodic phase function \(f(u)=3^{\lceil u\rceil-u}\) is bounded, has bounded variation on a period with a single jump, and its average is
\[
                        \int_0^1 3^{1-u}\,du=2/\ln3.
\]
The log₃ phases of main seed lengths differ from \(\log_3 h_+ + j/J\) by O(1/h_+). For any shift \(-\log_3(h-1)\), the equally spaced j/J phases have discrepancy O(1/J); the perturbations increase their discrepancy by at most O(1/J+1/h_+) (any interval count changes only for points within the small endpoint neighborhoods). By bounded variation, their average f tends to its integral uniformly in that shift. Equivalently one can split at the single jump and use the elementary Riemann-sum error bound on the two continuous pieces. The mass discrepancy of the seed weights is o(L), f bounded, and h/(h−1)→1 uniformly. Summing (7) across the seeds therefore bounds the total number of final folded gaps by
\[
                           (2/\ln3+o(1))\,L/h
\]
uniformly over the entire polynomial threshold window. Each folded position uses one selected original label (plus the other colors at the two endpoints), and no duplicate interior positions are needed. The net size is accordingly at most this gap count +3. By (1) and h=floor(k/2), this gives maximum ratio ≤2/ln3+o(1), proving the upper in (2).

The ternary bound is constructive and works with actual integer labels, not fractional centers. Binary equal splits do not automatically preserve the folded two-color condition: an inserted label inevitably matches one original endpoint's color, so a same-color folded gap may still have high D even after its geometric length is halved. Our lower 1/H(1/3) quantifies this effect without forbidding such intermediate same-color gaps. Whether a more subtle nonalternating nested scheme improves the ternary constant, or an enhanced lower raises 1/H(1/3), is open.

## 6. Exact controls and scope

Native controls enumerate all actual parabola traces on small symmetric stocks via the already independently proved finite alternating-circuit criterion 201. For parabola h=t²+t⁴, the order-three divided difference in a four-label affine moment tuple has sign of the sum of its four parameters; affine minors are positive, so the criterion is exact including zero. For every selected stock containing the four endpoints, compare its maximum missed count among all those actual traces to the two-track metric (3). Distances at fractional x are handled in exact quarter-integer arithmetic: all ceiling-count change events lie at integer or half-integer x, so the full maximum is obtained by evaluating those breakpoints and a point in each open interval between them. For each maximizing witness with nonempty trace, construct the actual quartic from the matched interval roots and verify genuine positive radius and its exact missed label signs. Additional checks verify the coupled insertion gap inequalities and alternating ternary split validity on small integer stocks. They do not substitute for the continuous entropy proof or asymptotic phase averaging.

The C3 lower here is a genuine new obstruction even in 3D by planar isometric embedding, and its derivation explains why the interval constant of odd-dimensional moment curves or one-sided even stocks cannot automatically certify the crossing case. It is not the exact general C3 optimum, nor an exact optimum for this new symmetric parabola family. Both the explicit two-color metric and the strictly larger lower constant give concrete next targets.
