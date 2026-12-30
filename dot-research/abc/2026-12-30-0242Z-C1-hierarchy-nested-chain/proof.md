# Scale-local sharp net profile of a separated hierarchy

This sharpens main **R12B2**, the separated-prefix proposition in \`paper/geometric-transversals/chapters/12-separated-menu.tex\`. That result gives $\tau_k\le4bN/k$ for a complete $b$-ary hierarchy satisfying the five-center inverse-matrix condition. Here the branching can change arbitrarily by level, and a logarithmic rather than linear branching penalty is localized to the current threshold gap. The theorem concerns actual ordinary balls and all their traces, not only designated witness balls. It is conditional on the geometric separation (or the stated global partial-width condition), not a free-space C1 resolution.

## 1. Setup and theorem

Let $s_0=N>s_1>\cdots>s_d=1$ be integer cluster sizes, with integer ratios $b_j=s_{j-1}/s_j\ge2$. At level $j$, partition the leaves into equal clusters of exactly $s_j$ labels, refining the level $j-1$ clusters; each parent has exactly $b_j$ children. All sites in $\mathbb R^3$ are distinct. A cluster is **partial** for an ordinary open ball if it has at least one site inside and at least one site not inside. Assume at every level and for every ball there are at most $p$ partial clusters **globally at that level**, for fixed $p\ge1$. The condition is not a bound only on the number of partial children of each parent.

For every integer $1\le r<N$, take the unique natural active gap $s_j\le r<s_{j-1}$ and put $R=N/r$. Then the net number for **all** ordinary balls satisfies
\[
\tau_r(P)\le C_p R\,\min\left\{\frac{r}{s_j},\ 1+\ln\frac{s_{j-1}}r\right\}. \tag{1}
\]
For $r=N$ the net number is one. The $p=4$ class that satisfies the actual main five-center separation condition has the matching worst-case lower bound with an absolute positive constant:
\[
\sup_P\tau_r(P)\asymp R\,\min\left\{\frac{r}{s_j},\ 1+\ln\frac{s_{j-1}}r\right\}. \tag{2}
\]
The supremum is over samples with the prescribed full hierarchy sizes and that geometric separation at every level. The constants do not depend on branching sizes, depth or precision.

In fact, given *one prescribed* $r_j\in[s_j,s_{j-1})$ for each level (or any subset of levels), a single sample satisfying the hierarchy separation can simultaneously realize the lower bound in (2) at all those chosen thresholds. This does not say that a single sample realizes the lower profile at every threshold inside a large active gap, which would reintroduce the ordinary all-scales problem on its child-anchor sample.

## 2. An upper construction using actual leaf representatives

Choose one actual leaf representative from each cluster when needed. These representatives are data points, not arbitrary geometric centers. In a level with parent size $S$ and child size $s$, assume first that
\[
s\le r/(4p),\qquad S>r/(4p).
\]
Choose all parent representatives. There are $N/S<4pR$ of them. If a ball avoids these representatives, it cannot wholly contain any parent; all hit sites lie in its at most $p$ partial parents. At child level at most $p$ partial children occur globally, so together they contain at most $ps\le r/4$ hit labels. If the ball has at least $r$ hit labels, fully contained children account for at least $3r/4$. They lie within the at most $p$ partial parents. Thus some one parent contains at least $3r/(4ps)$ fully contained children. In particular the ball contains at least
\[
k=\left\lceil r/(2ps)\right\rceil
\]
of that parent's child representatives.

In each parent independently take a strong net for the ordinary-ball trace family on its $b=S/s$ child representatives at threshold $k$. The standard three-dimensional ball net upper bound $\tau_k\le C (b/k)(1+\ln(b/k))$ for $1\le k\le b$ is the same upper bound used in the monograph (or the finite-VC strong-net theorem). If $k>b$, a missed heavy ball could not have the claimed fully selected child mass, so no such ball exists and only the parent representatives suffice. Otherwise, summing the local representative nets over the $N/S$ parents yields
\[
\frac{CN}{S}\frac{2pS}{r}\left(1+\ln\frac{2pS}{r}\right)
=O_p\!\left(R(1+\ln(2+S/r))\right).
\]
The representatives that hit a local trace are actual leaves inside a ball, whether their cluster is full or partial; there is no false assumption that a representative lies inside every ball intersecting its cloud. We kept the parent representatives too. Thus this level yields the claimed logarithmic upper bound at scale ratio $S/r$.

There is also the trivial competing cover by all $N/s$ child representatives whenever $ps<r$: a heavy ball cannot be supported only on partial children, so it contains a full child and its chosen representative. This costs $R(r/s)$.

For the natural active gap $s_j\le r<s_{j-1}$, if $s_j\le r/(4p)$ apply these two constructions at $S=s_{j-1},s=s_j$. Here $S>r$ ensures the logarithm is comparable to $1+\ln(S/r)$, giving (1). If instead $r<4ps_j$, and $r<4p$, simply take all $N\le4pR$ sites. Otherwise descend to the first finer child size $s_k\le r/(4p)$. The parent size $s_{k-1}$ is larger than $r/(4p)$ but at most $s_j\le r$. The same actual representative construction and child-VC nets give $O_p(R)$, including the $k>b$ branch from above. Since both factors in the minimum of (1) are at least one, this proves (1) also in the short bottom part of a natural gap. The case $r=N$ is immediate, as every qualifying trace contains every label.

The key gain over the older $4bR$ bound is applying a genuine ordinary-ball net to the child representatives inside the few partial parents, rather than purchasing every representative at the scale cut. It only requires the global partial-width property.

## 3. Actual geometric realization of the width-four hypothesis

We recall why the main separation condition supplies $p=4$, now without any constant branching assumption. For each level let the center of each cluster be $a$, with every leaf of it within Euclidean distance $\delta\le1$ from $a$, and $\|a\|_\infty\le M$. For every five distinct centers assume the matrix $U$ of their five rows $(1,a_x,a_y,a_z,\|a\|^2)$ is invertible, and
\[
(6M+6)\delta\,\|U^{-1}\|_\infty<1.
\]
If there are fewer than five centers the partial bound is automatic. Normalize the five affine power coefficients of a ball to coefficient maximum one. A partial cluster forces absolute power at its center no more than $(6M+6)\delta$, by expanding the power from the center to its hit and miss sites. This is true for open-ball misses on the boundary as well, by the weak miss inequality. Five partial clusters would then imply, by $U^{-1}$, that the normalized coefficient maximum is strictly less than one. Contradiction. The conditions allow different $\delta,M,U$ at every level.

One can arrange any finite hierarchy of local finite site-and-ball banks while satisfying these conditions. Work inductively from the root. Give each current parent a sufficiently small open neighborhood, pairwise disjoint between different parents. Inside it place the prescribed finite child-anchor sample after a suitable similarity (translation and scaling). Scale small enough that *all* its finitely many designated witness balls themselves lie within this parent neighborhood. Strict witness powers are stable under sufficiently small changes of the anchor coordinates. Choose a simultaneous tiny generic rational perturbation of the anchors at this entire new level, maintaining these signs and neighborhood membership, so every five lifted center rows are independent. This is possible: each determinant is a nonzero polynomial in the independent center coordinates, and finitely many such zero sets cannot fill a nonempty open product neighborhood. Rational points are dense. If fewer than five centers exist no perturbation condition is needed.

Now give each child center a still smaller open neighborhood of radius at most $\delta$ so that its closure stays within its parent, these child neighborhoods are pairwise disjoint, and every current or ancestral designated witness ball either strictly contains its closure or strictly misses it according to that anchor's sign. All signs are strict and there are finitely many constraints. Choose $\delta$ small enough to meet the displayed inverse-matrix condition for every five centers at this level. This fixes a positive radius restriction for all future descendants. Repeat. At the leaf level choose distinct actual points at the centers themselves (or sufficiently close). The hierarchy has exactly the prescribed sizes; all previous inequalities and full-cloud memberships hold. The procedure is also valid when different parents at the same level use different finite banks. It proves the claimed class is nonempty with actual strict geometry, not a purely abstract trace family.

## 4. Matching lower profile, including simultaneous one-threshold-per-level

For a given active gap $s=s_j$, $S=s_{j-1}$, let $b=S/s$ and $\ell=\lceil r/s\rceil$, $1\le\ell\le b$. Use in each size-$S$ parent a hard ordinary-ball sample of $b$ distinct child anchors at threshold $\ell$. The monograph's established pointwise three-dimensional ball lower bound gives, with a universal constant,
\[
\tau_\ell\ge c\min\{b,(b/\ell)(1+\ln(b/\ell))\}.
\]
This follows for large $b/\ell$ from the stated critical threshold curve $H(b,\ell)\sim b(1-e^{-\ln(b/\ell)/\ell})$ (up to a universal fixed-factor lower estimate), and for bounded $b/\ell$ from the trivial lower one, after fixing a universal large ratio cutoff. The $\ell=1$ case also follows directly by tiny disjoint singleton balls. Select finitely many witness balls realizing the heavy traces of such a hard sample; strict interiors can be preserved and boundary misses made strict by shrinking radii slightly. If a heavy trace has exactly boundary hits this is irrelevant since balls here are open. These are the local banks used in §3.

Every anchor hit by one of its designated balls contributes its whole $s$-leaf child cluster, so each local witness ball is genuinely $r$-heavy in the final hierarchy. Every anchor miss contributes none of that child cluster, and the ball lies within its own parent neighborhood, so it meets no other parent labels at that level. Any $r$-net of the full sample must meet all these witness balls. Project its selected leaves within a parent to their child anchor labels; a selected leaf in a witness trace guarantees its corresponding child anchor is a true hit. Thus the projected labels are a net for that hard local bank, and the selected leaves in that parent number at least its local transversal cost. Sum this over all $N/S$ parents. The lower bound is
\[
c\,\frac NS\min\{b,(b/\ell)(1+\ln(b/\ell))\}.
\]
Since $r/s\le\ell\le2r/s$, the ratio $b/\ell$ is between a fixed half and all of $S/r$, and at least one. Therefore this is, up to absolute constants,
\[
R\min\{r/s,1+\ln(S/r)\},
\]
as claimed.

For simultaneous lower bounds at one chosen threshold $r_j$ per level $j$, prescribe the appropriate hard $b_j$-anchor sample at **every** parent at its selected level, and arbitrary anchors at unselected levels. The geometric construction of §3 preserves all levels' finite designated witnesses while creating the common hierarchy. The preceding projection and disjoint-parent argument applies independently to each prescribed threshold. No separate geometric stock is required for the different selected levels. This proves the simultaneous refinement.

## 5. C1/C3 interpretation: an explicit branching budget

On a natural gap $s_j\le r<s_{j-1}$ the shape in (1) is small near both endpoints: at $r=s_j$ it is at most one, and at a threshold within a constant factor of $s_{j-1}$ it is bounded. Therefore any level size located within the polynomial C1 window $[N^a,N^b]$, $0<a<b<1$, supplies an actual linear-cost threshold for all samples in this class, ruling out the full $\Omega((N/r)\ln(N/r))$ guarantee throughout that window. Even when there is no level size inside the window, a full-log candidate must have a single active branching gap spanning it, with lower and upper endpoint slack sufficient that both factors of the minimum stay $\Omega(\ln N)$: in particular $s_j=O(N^a/\ln N)$ and $s_{j-1}\ge N^{b+\Omega(1)}$ at fixed required coefficient. The unresolved possibility is then inside one large child-anchor gap, not solved by hierarchical copying.

Summing (1) over integer thresholds and using $b_j\ge2$ gives
\[
\frac1N\sum_{r=1}^N \tau_r(P)
   \le O_p\!\left(\sum_{j=1}^d(1+\ln b_j)^2\right)
   =O_p\!\left(\sum_j(\ln b_j)^2\right)
   \le O_p\!\left((\max_j\ln b_j)\ln N\right).
\]
Indeed each active range's harmonic sum is $O(1+\ln b_j)$ and its logarithm factor bounded by the same expression. The sum of $\ln b_j$ is $\ln N$. If every branching factor is subpolynomial in $N$, the full normalized integral is $o((\ln N)^2)$ and the C3 comparison gives divergent menu size against free-three-dimensional optimal values on a polynomial threshold window. For example, for polylogarithmic branching the bound is $O(\ln N\ln\ln N)$ and the corresponding C3 necessary menu size is $\Omega(\ln N/\ln\ln N)$ on the window. This follows from the paper's finite comparison, since the free optimum integrated over such a window is $\Theta((\ln N)^2)$. The conclusion is conditional on global partial-width separation and the common branching bound across the participating samples, not a general C3 lower bound.

The exact replay checks the representative charging against genuine physical ball traces in recursively separated finite hierarchies, including unequal branching across levels, exhaustive small all-ball traces via lifted determinant enumeration, and designated strict local witness balls that work simultaneously at selected thresholds. It also checks the purely combinatorial inequalities in the upper argument across every threshold of the tested trace banks. The asymptotic lower profile follows from the established hard anchor theorem and finite strict-stability argument; finite replay does not by itself validate that asymptotic lower.

## 6. A nested representative chain with the same upper profile

The scale-local upper bound remains valid for a *single nested family* of nets, not just fresh choices. This is additional to (1)–(2). For every sample satisfying the stated global partial-width condition, there exist actual-label nets $Q_r$ with
\[
 r'\ge r\ \Longrightarrow\ Q_{r'}\subseteq Q_r,\qquad
 |Q_r|\le O_p\!\left(\frac Nr\min\{r/s_j,1+\ln(s_{j-1}/r)\}\right)
 \quad(s_j\le r<s_{j-1}),
\]
and $|Q_N|=O_p(1)$. This is an asymptotic profile guarantee, not simultaneous exact cardinality minimization; if some sample's actual $\tau_r$ is smaller it need not approximate that actual optimum.

Choose the representatives consistently throughout the hierarchy, for instance the first leaf in a fixed total order inside every node. Let $U_j$ be the set of level-$j$ representatives. Then $U_{j-1}\subseteq U_j$ and $|U_j|=N/s_j$. For each dyadic integer threshold $t\le N$, independently choose an upper-bound cover $A_t$ by the method in §2. Use the smaller of the local-net construction and all child representatives when applicable. For $t<4p$ if necessary use all labels, and for $N$ itself use a single label (include $N$ as an extra threshold if not a power of two). In particular, for a nontrivial cutoff chosen as the first $s_k\le t/(4p)$, every selected label belongs to $U_k$ (parent reps belong to it too), and this cutoff rule is valid also when the natural gap's bottom branch requires descent.

At a threshold $t$ itself a power of two, with natural active gap $s=s_j\le t<S=s_{j-1}$, consider the union of the $A_v$ for dyadic thresholds $v\ge t$ and the terminal $N$ cover. Those with $v\ge4pS$ use only representatives in levels at or above $j-1$, so the entire union of these coarser covers is a subset of $U_{j-1}$, of size $N/S\le N/t$. The dyadics with $S\le v<4pS$ are only $O_p(1)$ in number; their natural child size is at least $S$, so by (1) each cost is at most $O_p(N/v)$ (the first minimum factor is at most $4p$). Their total is $O_p(N/S)$. The terminal cover adds at most one label.

For dyadics in the same active gap, $t\le v<S$, obtain two independent bounds on their union. First, whenever $v\ge4ps$ the chosen cut is exactly level $j$, so all their covers are subsets of $U_j$. The dyadics $t\le v<4ps$ have only $O_p(1)$ terms, each of size $O_p(N/v)\le O_p(N/t)$ by the small-bottom case. Thus the same-gap union costs $O_p(N/s)$. Second, every cover in this gap has size at most $O_p((N/v)(1+\ln(S/v)))$ by (1). Since $v$ ranges over a geometric sequence at least $t$ and $1+\ln(S/v)\le1+\ln(S/t)$,
\[
\sum_{t\le v<S}|A_v|
\le O_p\!\left(\frac Nt(1+\ln(S/t))\right).
\]
Add the coarser bounds and take the smaller of the two. This gives the desired profile at the dyadic threshold $t$.

Finally for arbitrary integer $1\le r\le N$, take $t$ the largest power of two not exceeding $r$ and let $Q_r$ be the union just defined for that $t$. This is nested in the required direction. It hits every $r$-heavy trace because it includes $A_t$, a $t$-net with $t\le r$. If desired define $Q_N$ instead as the specific terminal singleton cover, still nested. Otherwise the bound at $N$ also follows because $t>N/2$.

The upper profile at $t$ is at most a constant multiple of the one at $r$. If they are in the same natural gap, $N/t\le2N/r$, $t/s\le r/s$, and $1+\ln(S/t)\le1+\ln(S/r)+\ln2$. If they cross a level boundary, the natural upper gap endpoint for $t$ lies at or below $r<2t$, so the logarithm factor at $t$ is $O(1)$ and its cost is $O(N/r)$. This suffices since every factor in the target minimum at $r$ is at least one. Thus the chain has exactly the claimed scale-local asymptotic upper guarantee. No repeated payment across a plateau of a branching gap is required: the consistent representative set contains the entire plateau's union.

The extra replay tests the nested union on every complete small true ball-trace bank and the larger physically sampled bank. It confirms literal set inclusion for every consecutive threshold and coverage for all corresponding traces, separate from any optimality claim.
