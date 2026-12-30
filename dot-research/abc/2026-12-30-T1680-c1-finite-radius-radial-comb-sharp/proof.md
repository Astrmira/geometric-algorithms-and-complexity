# Sharp finite radius-repertoire sensitivity on genuine 3D lacunary radial combs

This uses the exact radial transfer and ordered halfplane net theorem of c1_radial_comb_ordered_halfplanes to classify the effect of a finite allowed radius set on the same high-precision model. A single radius (even one varying with the stock scale) gives linear nets. A larger repertoire contributes a doubly logarithmic rather than a single logarithmic factor, and the order is matched by actual ball examples with many repeated uses of each radius. This is not a theorem for arbitrary free 3D samples or for every fixed numerical radius list.

## 1. A fixed radius fixes the left scale boundary

Use $P=\{0\}\cup\{\rho_i d_i:1\le i\le n\}$, with $\rho_i=\lambda^i$, directions in finite general position as in the earlier radial-comb theorem, and sufficiently small common $\lambda$. Write $m>0,M<\infty$ for their minimum and maximum lengths. Balls containing zero are handled by the single anchor label.

Fix a positive radius $R_0$. Define $\ell(R_0)$ as the first index with $\rho_\ell\le4R_0/m$, or regard it as absent if none exists. Any ball of this radius with at least two angular labels as hits has no hit earlier than $\ell$. Indeed if its minimum hit index is $a$ and another hit index is $b>a$, their distance is at least
\[
 \|\rho_a d_a-\rho_b d_b\|\ge \rho_a(m-\lambda M)\ge (m/2)\rho_a
\]
for sufficiently small $\lambda$. The diameter $2R_0$ therefore implies $\rho_a\le4R_0/m$. In particular no such ball exists if the boundary index is absent.

Discard the one possible hit label at $\ell$. On the remaining suffix $i\ge\ell+1$, take the last hit index $b$ if any. For the translated ball power $F(x)=D+B\cdot x+\|x\|^2$ with $D\ge0$, one has $\|B\|=2\|c\|\ge2R_0$ because the ball avoids the anchor. All true hits have negative dot product with $g=B/\|B\|$. For any missed index in $[\ell+1,b]$, the necessary inequality at the true hit $b$ and $i<b$ show
\[
 \frac{D}{\rho_i\|B\|}\le M\lambda,\qquad
 \frac{\rho_i\|d_i\|^2}{\|B\|}
                      \le (2M^2/m)\lambda.
\]
The second inequality follows because $\rho_i\le\lambda\rho_\ell$ irrespective of the last hit. Thus every signed direction dot product for the desired hit/miss sign pattern on this suffix-prefix interval is at most a fixed multiple of $\lambda$.

The same signed-convex-hull argument used in the exact radial transfer now shows that this pattern is the trace of a strict origin hemisphere on that interval. Namely any nonrepresentable finite sign pattern in a generic direction stock has a convex hull of signed vectors containing zero in its interior, giving a positive uniform support lower bound. There are finitely many patterns, so take $\lambda$ small enough that the above residual dot-product bound lies below every such support lower bound. This uniform choice does not depend on $R_0$, since the comparison constants above depend only on $m,M$. This argument works equally for the shorter suffix when $b=\ell+1$.

Consequently **every** ball of radius $R_0$ avoiding zero with at least two hits, after removal of at most the boundary label at $\ell(R_0)$, has trace
\[
       \{i:\ \ell(R_0)+1\le i\le b,\ \ g'\cdot d_i<0\}
\]
for a strict hemisphere direction $g'$ and some last index $b$. This is an ordered hemisphere range whose left start is fixed by the radius, not by the unknown query centre. We do not need to select each boundary label: at an actual threshold $r\ge2$ the suffix still has at least $r-1$ hits, so a net for the suffix family at that threshold hits a genuine ball label. At $r=1$ use all labels.

For a repertoire of at most $g$ radii, there are thus at most $g_0\le\min(g,n)$ distinct effective left starts (discard those with empty suffix). All genuine heavy traces outside the anchor, with the one-boundary-label convention, reduce to the family of hemisphere intervals with their left starts in this fixed set.

## 2. Ordered halfplane nets with only a fixed set of left starts

For any arbitrary ordered planar stock of $n$ labels, suppose intervals in the halfplane-intersection family must start at one of $g_0$ fixed indices. Then at absolute threshold $k$, with $R'=n/k$, the strong-net bound is
\[
                    O\left(R'\ln(2+\ln(2+\min(g_0,R')))\right),
\]
interpreting an empty start set as an empty range family. For one start it is $O(R')$.

This follows by a direct modification of the anchored complement-cell sampling proof, not by multiplying by the number of starts. If $g_0\le R'$, build a rank interval tree splitting at median allowed start (split immediately before this start, with at least one start on either side), recursively until a node has one allowed start. Tree depth is $O(1+\ln(2+g_0))$ and the number of nodes $O(g_0)$. At the first split crossed by an allowed interval, one side has at least half its hits, belonging to an anchored prefix or suffix on that child block. If an interval remains entirely in a leaf of this tree, its left start is the leaf's single allowed start; it is a prefix on the suffix of that leaf block beginning there. Thus all required queries reduce to a constant number of anchored halfplane variants per node and leaf.

Apply the Bernoulli sample plus exact anchored-complement-cell repairs from the ordered halfplane theorem. Summing sampled block sizes by depth and node additive constants gives $O(s(1+\ln(2+g_0))+g_0)$ expected cells at the reduced sampling probability. Include the leaf suffix blocks, of total size at most $n$, which fit in the same bound. For sample size $s=A R'\ln(2+\ln(2+g_0))$, the identical exponential repair decay consumes this logarithmic factor, leaving expected total cost $O(s)$. If $g_0>R'$, use the earlier unrestricted interval tree bound with the factor $\ln(2+\ln(2+R'))$ instead. The single-start case needs only the anchored complement-cell proof on one suffix, whose expected cell count is $O(s+1)$, so $s=O(R')$ suffices.

As before, split the direction stock into two generic central-projection halves to transfer hemisphere intervals in $\mathbb R^3$ to ordered planar halfplane intervals. A left start in the original index order produces at most one inherited start index in each half; the count of distinct starts does not increase. Apply the bound at half the threshold in each half and use the anchor. Since $r-1$ and $r$ are comparable for $r\ge2$, this proves the actual three-dimensional restricted-radius upper
\[
 \boxed{\quad \tau_r(P)\le
 O\left(\frac Nr\min\{r,\ln(2+\ln(2+\min(g,N/r)))\}\right). \quad} \tag{1}
\]
The trivial all-label bound supplies the first term of the minimum. The same statement holds with $g_0$ replacing $g$ (up to additive constant anchor cost). For every fixed finite repertoire, and in particular the single unit radius, the order is linear. The unrestricted-radius doubly-logarithmic bound follows again when effective starts are unconstrained.

## 3. Exact reverse transfer with one radius per left start

For a finite bank of strict ordered hemisphere interval tests $[a,b]$ with direction $g$, we can realize **all those sharing left index $a$ by one and the same ordinary radius**. Let $\lambda=s^2$ as in the earlier exact radial transfer, and prescribe the radius
\[
                              R_a=s^{2a-1}.
\]
For each strict direction choose a unit vector $u$ with the same finite strict signs. It may be rational if desired: rational points on the unit sphere are dense by its rational stereographic parametrization, so a sufficiently close rational unit vector keeps all strict signs. Put
\[
         z=\tfrac12s^{2b+1},\qquad c=-(R_a+z)u.
\]
The ball of centre $c$ and radius **exactly** $R_a$ has coefficients
\[
 B=(2s^{2a-1}+s^{2b+1})u,\qquad
 D=(R_a+z)^2-R_a^2=s^{2(a+b)}+\tfrac14s^{4b+2}>0 .
\]
Inside the specified interval $a\le i\le b$, divide its true power by the positive factor $s^{2a-1+2i}$. The result is
\[
 (2+s^{2(b-a+1)})u\cdot d_i
 +s^{2i-2a+1}\|d_i\|^2
 +s^{2b+1-2i}+\tfrac14 s^{4b-2a+3-2i}.
\]
The non-hemisphere terms are uniformly $O(s)$; their last exponent is at least three. Thus all strict interval signs survive for sufficiently small $s$. For $i<a$, the quadratic term dominates the linear one (their adverse ratio is $O(s)$); for $i>b$, the constant term dominates it by the same factor. Every outside label and the anchor are strictly missed. There are finitely many tests, so one common sufficiently small ratio works for all. The radii for different left starts are distinct, and no dependence on the right endpoint or direction remains in the radius itself. Centres and radii can all be rational under the strict rational direction perturbation.

## 4. Matching lower dependence on the repertoire by interleaved copies

The following lower attains the asymptotic order of (1), with the actual inverse fraction within a universal constant of any desired large ratio $R$ and the actual integer threshold equal to any prescribed $r\ge1$. It does not assert the exact same cardinality $N$ for every triple of integers.

Use the explicit rectangle hard-stock construction in Pach and Tardos, Tight Lower Bounds for the Size of Epsilon-Nets, Theorem 4 proof, primary paper https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf . For an integer $d$ and positive integer $r_0$ satisfying $4r_0\,4^{r_0}\le d$, that construction gives a planar stock of $n_0=r_0\,2^d$ labels and a canonical axis-parallel rectangle witness bank each containing exactly $r_0$ labels, whose transversal number is at least $n_0/4$. We use precisely this finite parameter statement, not a claim about arbitrary rectangle stocks. The finite rectangle witness signs can be made strict: choose each coordinate boundary in a gap just on the needed side of its tied rank, preserving all actual memberships. Tiny subsequent label perturbations then preserve the finite strict signs.

Let $U=\min(g,R)$. For sufficiently large $U$ choose $d=\lfloor\tfrac12\log_2 U\rfloor$, $R_1=2^d$, and $r_0$ the minimum of the desired $r$ and the largest positive integer satisfying the displayed condition. Then $r_0=\Theta(\min\{r,\ln\ln U\})$, and $n_0=r_0R_1\le g$ for all sufficiently large $U$. Take $L=\lfloor R/R_1\rfloor$ copies of this base stock, translating their second coordinates into mutually disjoint intervals, but keeping their first-coordinate ranks identical. If the desired threshold exceeds $r_0$, make $w=\lceil r/r_0\rceil$ close labels in place of each original label in each copy, preserving all finite strict rectangle memberships. Each local designated witness now hits $w r_0\ge r$ labels in its own copy only. The stock size before adding the anchor is $Lw n_0$, and the inverse fraction at threshold $r$ lies between $R/2$ and $2R$.

The essential step is the ordering of the labels. Sort all copies and clones by the **common original first-coordinate rank** of the base label, interleaving copies within each rank block. For each base rectangle, its first-coordinate interval corresponds to the same contiguous rank-block interval in this single common order for every copy. In particular its left start is from a common set of at most $n_0\le g$ indices; the number of copies and the number of clones do not multiply the number of left starts. Its second-coordinate interval, translated into the chosen copy's private vertical interval, excludes all labels of all other copies.

For a label with second coordinate $y$ use the direction $(y,y^2,1)$; the second-coordinate interval $(\alpha,\beta)$ is the strict hemisphere sign $(y-\alpha)(y-\beta)<0$. We may perturb tied vertical coordinates of all labels by tiny distinct values, keeping all the strict finite witness signs and preserving their first-coordinate block assignment. Every three resulting directions are linearly independent by the Vandermonde determinant. Place the labels on one actual radial comb in the interleaved rank order. Section 3 realizes each copied rectangle witness by a genuine ordinary ball with radius determined exclusively by its common left start. Thus **the same repertoire of at most $g$ radii serves all copies**, irrespective of their number.

Every strong $r$-net of the actual stock must hit all these designated true ball traces. Within one copy, project the selected labels to the base un-cloned labels; they hit all canonical rectangle witnesses of that copy, requiring at least $n_0/4$ distinct base labels and hence that many selected actual labels. The copies are disjoint and their local witness balls genuinely miss all other copies. Summing over copies gives
\[
                 \tau_r(P)\ge L n_0/4
                   =\Omega(Rr_0)
                   =\Omega(R\,\min\{r,\ln\ln U\}).
\]
For bounded $U$ use the simpler linear lower construction: choose $R$ disjoint groups of $r$ labels in disjoint vertical-direction intervals, use the same entire index interval and the hemisphere selecting its group's second-coordinate band, and realize all by the single allowed radius of its common left start. Each actual designated ball then hits exactly its own $r$-label group and misses the anchor. This can be done with distinct vertical labels, strict signs and generic directions by the same parabola lift. Rounding $R$ to an integer changes only constants.

Consequently the asymptotic worst growth in this radial-comb repertoire model is, in the above parameter-comparable sense,
\[
        \Theta\left(R\min\left\{r,\ln(2+\ln(2+\min(g,R)))\right\}\right).
\]
The lower allows choosing the numerical repertoire; it is not a lower for every prescribed list of $g$ radii. The unit-radius comb alone cannot exhibit the doubly logarithmic phenomenon, whereas additional left-start scales can progressively realize it. As with the original radial comb, the construction can require high radial precision and does not answer the unrestricted normalized C2 radius or bit budgets. It also does not give a full-log C1 all-scales stock.

The replay verifies same-radius reverse traces across all intervals sharing a left start, exact fixed-radius suffix structure against physical queries, restricted-start rank-tree splitting, and actual interleaved-copy physical witnesses using shared radius lists and disjoint vertical label groups. The asymptotic lower relies on the established rectangle witness theorem, not on extrapolating finite numerical examples.
