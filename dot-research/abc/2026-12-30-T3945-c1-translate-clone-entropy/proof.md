# A translate-clone entropy obstruction to the three-dimensional all-scale window

We consider a natural attempt to obtain one hard sample at every polynomial threshold: copy a macro hard table along one common spatial direction, and allow a true ball to take a prescribed macro subset across an entire block of clone levels. Earlier height-pair tests and the specified-table bounds exclude other restricted models. Here the real three-dimensional ball geometry gives an exact height-span inequality, and a single entropy budget along each clone leaf excludes simultaneously expensive nested scales. No coordinate precision, macro placement, or global separation of the clone offsets is assumed.

## 1. The physical model and exact geometry

Let \(p_1,\ldots,p_M\) be fixed macro points in \(\mathbb R^3\), e a fixed unit vector, and \(t_1<\cdots<t_K\) arbitrary real clone offsets. Take distinct labeled sites
\[
p_{ij}=p_i+t_j e,\qquad N=MK.
\]
Write \(h_i=e\cdot p_i\). A designated test on a clone block \(J=[l,r]\) is an actual open ball on the *whole stock* whose trace is exactly
\[
\{p_{ij}:i\in S,\ j\in J\}
\tag{1}
\]
for some macro label subset S. We may retain any selection of these tests. In particular no omitted clone of a selected macro label may be hit. Extra actual ball traces not satisfying (1) do not enter this prescribed range family.

For an interior block \(1<l<r<K\), put
\[
D_J=t_r-t_l>0,\qquad
G_J=\tfrac12[(t_l-t_{l-1})+(t_{r+1}-t_r)].
\]
Here D_J is the physical span of the selected clone block; G_J is half the sum of its two exterior gaps. If c is the ball center and \(z=e\cdot c\), any i∈S has
\[
\left|h_i+t_r-z\right|<\left|h_i+t_{l-1}-z\right|,
\quad
\left|h_i+t_l-z\right|<\left|h_i+t_{r+1}-z\right|.
\]
This compares an actual hit and miss on the same fibre, whose perpendicular squared distances to c cancel. The strict inequalities hold even if the outside point is exactly ball-boundary, because the included point has strictly smaller full distance. Solving them gives
\[
h_i+(t_{l-1}+t_r)/2<z<h_i+(t_l+t_{r+1})/2.
\]
Consequently every test (1) has its hit macro heights in an interval of length at most G_J:
\[
\boxed{\max_{i\in S}h_i-\min_{i\in S}h_i<G_J.}\tag{2}
\]
For a singleton hit subset the span is zero and the assertion still holds. In particular the bound uses exterior gaps, not the length of the block, and is uniform in macro geometry and ball radius.

A separate fact applies inside any fixed set F of macro labels whose height span is at most D_J. Lift all physical sites to \((p,\|p\|^2)\in\mathbb R^4\). Every open ball becomes an affine halfspace. For each finite trace we can shrink its radius slightly to make every missed label strict, while preserving all hits. Choose a common height H in the intersection of intervals \([h_i+t_l,h_i+t_r]\), i∈F; the intersection is nonempty by the span bound. For every i mix the two lifted endpoint sites \(p_{i,l},p_{i,r}\) convexly to reach H. The resulting representatives have their actual physical-position height coordinate equal H. For every designated full-block test (1), the two endpoints of a given macro both hit or both miss, so this convex mixture preserves its entire strict sign. The mixed representatives lie in an affine three-dimensional space of the lift, not in a claimed physical plane of the original sites. Therefore all macro traces of tests (1) restricted to F are realized by affine halfspaces in dimension three. Their strong-net cost at absolute threshold k is \(O(|F|/k)\) by the standard three-dimensional halfspace linear bound. Mixed representatives need not be distinct, but for the finitely many strict sign tables one can make an arbitrarily small perturbation in the affine space preserving all signs; alternatively use the weighted halfspace bound. The resulting net selects original macro labels. Selecting any one clone of such a macro in J hits its true ball because the trace is all of J.

## 2. A single block: trade height entropy for macro net cost

For a fixed interior non-singleton J, let 
\[
a_J=\lfloor\log_2 D_J\rfloor,\qquad
b_J=\max\{a_J,\lceil\log_2 G_J\rceil\}.
\]
Use the common dyadic grid on the real height axis (intervals \([n2^a,(n+1)2^a)\), also for negative heights). Denote by \(\mathcal F_J\) its partition of macro labels at scale \(2^{a_J}\) and by \(\mathcal C_J\) the partition at scale \(2^{b_J}\), ignoring empty cells. The fine partition refines the coarse partition; each fine cell has height span at most D_J. By (2), any designated hit subset S is entirely in at most two coarse cells, because its height span is strictly at most \(2^{b_J}\).

Fix an integer L≥1, and inside every coarse cell C take its L most populous fine cells (or all if fewer). Let \(\theta_J\) be the total macro fraction outside these chosen fine cells, summed over the coarse cells. At macro threshold k, put \(R_m=M/k\) (use \(k\ge1\) integer). Any heavy designated query takes at least k/2 labels in one coarse cell. Either at least k/4 are in its selected top L fine cells, in which case a fine cell has at least k/(4L), or the tail of that coarse cell contributes at least k/4.

On the top L fine cells use the three-dimensional halfspace linear nets just proved, at threshold k/(4L). On the tail of a coarse cell, use the general VC ball-net bound at threshold k/4: restrict the macro representatives to the single actual endpoint clone layer l, equivalently translate its ball to the original macro positions, so these are actual three-dimensional ball tests. The two payments over all C give
\[
\boxed{\quad\tau^J_k\le C_0 R_m\big[L+\theta_J\ln(2+R_m)\big].\quad}\tag{3}
\]
The constants are absolute. When a allocated threshold is below one, use all labels of that subpart; its count is no more than the displayed cost. Empty and subthreshold parts can be ignored. No assumption about macro heights or their occupancy distribution is needed.

Equip the macro labels with the uniform probability measure. Write ordinary entropy using natural logarithms. Inside each coarse cell, every tail fine cell has conditional probability at most \(1/L\), since at least L cells are as populous. Therefore
\[
\boxed{H(\mathcal F_J\mid\mathcal C_J)\ge\theta_J\ln L.}\tag{4}
\]
Equations (3),(4) mean that a block of full logarithmic cost requires a definite fraction of its macro labels in many different fine height cells of each relevant coarse group.

## 3. Arbitrary nested clone partitions: one entropy budget per leaf

Take a sequence of nested partitions of the ordered clone levels into disjoint consecutive equal-size blocks, with sizes
\[
2\le w_1<w_2<\cdots<w_t\le K
\]
dividing K. Each larger block is a union of smaller blocks. First assume every successive ratio \(w_{i+1}/w_i\) is at least a sufficiently large fixed integer B. At scale i let the prescribed query family consist of arbitrary designated tests (1), each for one of its blocks. Write \(\tau_i(r_i)\) for their strong-net cost at absolute site threshold \(r_i\in[1,N]\), \(R_i=N/r_i\).

A block J at any nonlast scale is called good if it is neither the first nor last child in its parent block P at the next scale. Its two outer-neighbor clone levels then belong to P. Hence the two exterior gaps of J are both inside P, their sum is at most D_P, and
\[
G_J\le D_P/2\quad\Longrightarrow\quad b_J\le a_P.\tag{5}
\]
This is why no assumption of separated global arms or lacunary coordinate scales is needed. It uses actual block containment. The bad fraction of clone labels on each nonlast scale is at most \(2/B\).

For a good block apply (3) at macro threshold \(k_i=\lceil r_i/w_i\rceil\). A heavy designated full-block trace on that block is precisely a macro trace of size at least k_i. If \(k_i>M\) the scale has no heavy tests. On each bad block use the ordinary VC ball-net bound \(C(M/k_i)\ln(2+M/k_i)\) on a single actual endpoint layer, selecting one clone of each marked macro in that block. This works also at global first and last clone blocks lacking outside neighbors.

Choose a uniform clone leaf j. Since a scale's blocks are disjoint and equal-sized, the law of its block \(J_i(j)\) is uniform. Summing the block costs and using
\[
(K/w_i)(M/k_i)\le N/r_i=R_i
\]
gives
\[
\tau_i(r_i)\le C_1 R_i\left[L_i+\left(\mathbb E_j[\theta_{J_i(j)}\mathbf1_{\rm good}]+2/B\right)\ln(2+M/k_i)\right]\tag{6}
\]
for any chosen integer \(L_i\), used in all good blocks of that scale. This is just a sum of original selectable labels, not a fractional relaxation.

Now call a nonlast scale expensive when \(\tau_i(r_i)\ge cR_i\ln R_i\) for fixed c>0, and restrict to \(R_i\ge N^\kappa\) for fixed \(\kappa>0\) and large N. Choose B large depending only on c and C1; put \(L_i=\lfloor c_2\ln R_i\rfloor\) with sufficiently small constant c2>0. Since \(M/k_i\le R_i\) and \(\ln(2+R_i)\le2\ln R_i\) for large N, (6) implies
\[
\mathbb E_j[\theta_{J_i(j)}\mathbf1_{\rm good}]\ge c_3>0.
\]
Combined with (4), every expensive nonlast scale therefore consumes expected macro height entropy at least
\[
\mathbb E_j[H(\mathcal F_{J_i(j)}\mid\mathcal C_{J_i(j)})\mathbf1_{\rm good}]
\ge c_4\ln\ln N.\tag{7}
\]

For a single fixed clone leaf j, follow its containing blocks along the hierarchy, retaining just the good ones. Their physical spans are nondecreasing along ancestors. Equation (5) implies that the fine-to-coarse dyadic exponent windows of successive retained blocks do not overlap, even if intervening bad blocks are omitted. The dyadic partitions at all integer exponents are nested. Conditional entropy equals the difference of their ordinary entropies; telescoping over disjoint exponent windows gives
\[
\sum_{i:J_i(j)\,{\rm good}} H(\mathcal F_{J_i(j)}\mid\mathcal C_{J_i(j)})\le\ln M.
\tag{8}
\]
This holds for every clone leaf, no probabilistic assumption on the heights or clone offsets. Take expectations in (8) and sum the charges (7). The number of expensive scales is bounded by
\[
\boxed{\#\{i:\tau_i(r_i)\ge cR_i\ln R_i,\ R_i\ge N^\kappa\}
\le 1+O_{c,\kappa}\left(\frac{\ln M}{\ln\ln N}\right).}\tag{9}
\]
The one accounts for the last scale. For the usual hierarchy of consecutive dyadic clone blocks, apply this argument to a subsequence with sufficiently many levels between adjacent scales (ratio≥B). A fixed spacing of \(\lceil\log_2 B\rceil\) suffices; partition the dyadic levels into that many residue classes. Even if only a subset of levels is expensive, this changes (9) by a fixed factor. The singleton clone level, if present, adds at most one.

Thus no such translate-clone hierarchy can carry full logarithmic costs at Θ(log N) different designated polynomial scales. The entropy budget holds for arbitrary macro geometry and arbitrary irregular, even astronomically separated clone offsets, with no bit or spread constraints. This statement concerns full-block prescribed traces.

## 4. Entire union of standard bounded-depth full-block tests

There is a further consequence relevant to the usual proposed multiscale hard-table construction. Use all the designated tests across the dyadic clone hierarchy, and suppose their macro hit counts are bounded by
\[
|S|\le D\le C_2\ln N
\tag{10}
\]
as in the standard critical-size hard tables. Here the macro subset may change arbitrarily by block, scale and query; no common macro address permutation or repeated macro pair is assumed. We claim their union cannot attain a constant fraction of the unrestricted ball benchmark throughout any fixed polynomial window \([N^a,N^b]\), \(0<a<b<1\).

Fix a heavy site threshold r in that window, R=N/r. A level whose block size w is less than r/D has no heavy designated test. At every level with
\[
w\ge A r/\ln R
\]
take one arbitrary clone of every macro identity per block. This hits every nonempty full-block test at those levels. Summing their cardinalities over dyadic w gives at most \((C/A)R\ln R\). Choose a fixed A sufficiently large compared with the proposed full-log fraction c, so this is at most \((c/2)R\ln R\).

The remaining block sizes lie in
\[
r/D\le w<A r/\ln R.
\]
By (10) and \(\ln R\ge(1-b)\ln N\), their ratio is bounded by a constant depending only on A,C2,b; thus only a bounded number J0 of dyadic levels are here. If the union of all designated tests requires at least cR ln R hits, subadditivity of net size across range families implies that at least one of these levels has \(\tau_i(r)\ge(c/(2J_0))R\ln R\).

Choose thresholds r spaced by a sufficiently large *fixed* geometric ratio through the window, so their displayed intermediate block-size windows are disjoint. This is possible by taking the ratio larger than \(2AC_2/(1-b)\). There are Θ(log N) such thresholds; each would identify a distinct expensive dyadic level, with its own polynomial-window r. Equation (9), already allowing a different threshold for each level, bounds their number by \(O(\ln M/\ln\ln N)=o(\ln N)\), a contradiction.

The obstruction therefore applies to the **union** of all prescribed full-block levels of the bounded-logarithmic macro-depth translate model, not just level-by-level candidate nets. The extra bounded macro depth hypothesis is needed for this union step, not for (9). No conclusion about the unrestricted union without (10), extra actual ball traces that partially intersect clone blocks, or non-translational deformation of identities follows. In particular C1 and C3 in unrestricted three-dimensional geometry remain open.

## 5. Exact independent replay

Run `node replay.js`. Four distinct stock banks use irregular and lacunary actual ordered clone offsets, nested block sizes among 2,8,16,32,128, and true translated 3D macro labels. There are 436 actual rational-ball full-block witnesses with 372,736 exact individual strict signs. Every selected macro height range passes (2). The convex mixes of actual endpoint paraboloid lifts give 3,488 common-height and 3,488 exact preserved sign checks.

Independent macro height distributions of 64 labels are used to test the entropy accounting on each actual clone hierarchy, including 136 good-block exterior-gap/ordered-window checks and 384 full leaf chains. Conditional entropy comparisons are exact integer product inequalities, not rounded logarithms. Namely if \(E(\mathcal P)=\prod_{C\in\mathcal P}|C|^{|C|}\), then \(M H(\mathcal F\mid\mathcal C)=\ln(E(\mathcal C)/E(\mathcal F))\). The replay checks \(E(\mathcal C)\ge E(\mathcal F)L^{M\theta}\) and along each leaf checks the full product of ratios is at most \(M^M\). The analytic proof gives arbitrary labels, blocks, and polynomial thresholds; the finite controls are independent sign and counting checks, not evidence substituted for the asymptotic theorem.
