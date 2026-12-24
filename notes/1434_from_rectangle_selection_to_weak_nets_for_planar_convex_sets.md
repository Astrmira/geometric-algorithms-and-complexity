# 1434　从矩形第二选择到任意平面凸集弱网

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [平面下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main) · [此前上界](1428_reusing_cuts_across_scales_in_planar_weak_nets.md#main) · [English proof](#english)

<a id="main"></a>

## 现在的上界

对充分大的 $R=1/\varepsilon$ 及任意有限支撑的平面概率分布，全部凸集存在大小
$$
                O\left(R^{3/2}\log R
                         \sqrt{\log\log R\,\log\log\log R}\right)
$$
的弱网。相对 1428 节省的因子为 $\sqrt{\log\log R}/(\log\log\log R)^{3/2}$，趋于无穷。手册原问的幂次差距仍在。

关键是[矩形第二选择紧阶](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#main)的下界。它将直线段交叉定理带入[共同拐角区域的弱网](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#stairs)。用[专著第 6 章](../paper/geometric-transversals/chapters/06-rectangles.tex)的矩形取整定理，再由[批次数控制的前缀分割](1431_prefix_cuts_with_cost_logarithmic_in_the_number_of_arrival_times.md#compress)和[沿参数树相加](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#sum)得到树分割上界。第 2 节写全这条推导，后续按 [参数格](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) 和 1408 的横距集中处理凸集。若只使用经典矩形强网，下面的凸集界多乘一个 $\sqrt{\log\log\log R}$，仍严格改进 1428。

<a id="english"></a>

# From rectangle selection to weak nets for planar convex sets

**Abstract.** For sufficiently large $R$, we construct weak $1/R$-nets for arbitrary planar convex sets of size
$$
                O\left(R^{3/2}\log R
                          \sqrt{\log\log R\,\log\log\log R}\right).
$$
The starting point is a density-sensitive lower bound on the overlap of axis-parallel rectangles spanned by selected pairs. Together with linear weak rectangle nets it gives sharp weak nets for arbitrary unions of rectangles with a common corner. We apply these to initial segments of paths in a parameter tree, charging each record by the logarithmic change in subtree mass. The argument also gives an alternative using only classical strong rectangle nets, at a cost of $O(\sqrt{\log\log\log R})$ in the size bound.

## 1. The planar problem

Let $f_2(R)$ be the least uniform bound on the number of points meeting every convex region of mass at least $1/R$ under any finitely supported planar probability measure. Net points may be anywhere. For $R\ge2$ write
$$
          T=\lceil\log_2(2R)\rceil,\qquad H=\lceil\log_2(2T)\rceil,
                        \qquad E=\sqrt{H\log_2(2H)} .
$$

**Theorem 1.** We have $f_2(R)=O(R^{3/2}TE)$.

This addresses the planar case of [Mustafa and Varadarajan, Problem 2](https://arxiv.org/pdf/1702.03676#page=21). The sharp order is still open. We use the subdivision into slabs and short pairs from [Rubin's argument](https://arxiv.org/abs/1808.02686). The [previous proof](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1428_reusing_cuts_across_scales_in_planar_weak_nets.md) had $H/\log_2(2H)$ in place of $E$.

For equal weights it suffices to pierce the hulls of all selections of $k=\lceil n/R\rceil$ labels out of $n$. We may first replicate all labels by the same factor and then perturb to distinct abscissae and no collinear triples. For each original selection the hull of all its copies is still heavy. Every originally empty intersection of such hulls stays empty under a sufficiently small perturbation, by compactness and finiteness. Each piercing point can therefore be replaced by a point common to its original hulls. We may take $n$ arbitrarily large for fixed $R$. We use the bounded VC dimension net theorem, in particular its [triangle case](https://arxiv.org/pdf/1808.02686#page=10), with cost $O(D\log(2D))$ at threshold $1/D$.

## 2. From crossing families to marks

*Rectangle depth.* In a set of $n$ planar points select $m\ge1$ different unordered pairs. The closed axis-parallel rectangles spanned by these pairs as opposite corners have maximum depth at least
$$
                        {2^{-21}d^2\over L},\qquad
               d=m/n,\qquad L=\log_2(2n^2/m).
$$
This is the lower bound from the [second selection lemma for rectangles](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md). We include the argument. By [Milojević, Morawski, Pach, Sadhu, Sudakov, Tardos, Tomon and Zeng, Theorem 1.2](https://arxiv.org/pdf/2611.21416v4#page=2), a geometric graph on $v$ vertices with no $k$ pairwise crossing straight edges has at most $8kv$ edges.

Perturb to distinct coordinates and general position, preserving all strict coordinate comparisons. If a subfamily of original closed boxes had no common point, two projected intervals on some axis were strictly separated and remain so. With no coordinate ties, the existence of a common interior point depends only on the two coordinate orders. It therefore suffices to bound the maximum interior depth $D$ after perturbation.

We have $D\ge1$. Some vertex has degree at least $2d$. At least a quarter of its incident edges lead into one open quadrant, so a point sufficiently close to the vertex in that quadrant gives $D\ge d/2$. Take $k=\lceil16L\rceil\ge32$. For $d<16k$ this already gives $D\ge d^2/(32k)$.

For $d\ge16k$, retain vertices independently with probability $p=16k/d$ and take the induced straight-line graph. Let $Z$ count its unordered families of $k$ pairwise crossing edges. Deleting at most one edge per family leaves a geometric graph to which the quoted theorem applies. Consequently
$$
                   \mathbb E Z\ge mp^2-8knp=8knp>1.                  \tag{1}
$$

Each crossing family uses $2k$ distinct endpoints. Its open boxes meet pairwise, hence have a common point by the interval property on each axis. Specify an edge giving the maximum left boundary and one giving the maximum bottom boundary. If these are the same edge, include any other edge. Fix all choices by an initial order. The two specified edges determine an interior witness for the entire family. Take the maximum of their left boundaries and the maximum of their bottom boundaries, and increase each by a fixed positive amount smaller than half the minimum coordinate gap on either axis.

There are at most $m^2$ choices for the specified edges, then at most $\binom{D}{k-2}$ choices for the others. Only genuine crossing families enter the expectation, each with probability $p^{2k}$. Thus
$$
             \mathbb E Z\le (mp^2)^2
                             \left({eDp^2\over k-2}\right)^{k-2}.     \tag{2}
$$
If $D<d^2/(65536k)$, the parenthesis is below $1/32$. Also $mp^2=256k^2n^2/m$. Since $4\log_2 k\le k$ and $2\log_2(n^2/m)\le k/8$, the right side is less than one, contradicting (1). In particular $D\ge2^{-21}d^2/L$. Using two sampled edges to specify the witness keeps the logarithm dependent on density alone.

*Weighted version.* Let two lists of sites carry probabilities $\mu_p$ and $\nu_z$. Give their pairs weights $0\le w_{pz}\le\mu_p\nu_z$ of total $\alpha>0$. Some point meets weight at least $2^{-23}\alpha^2/\log_2(8/\alpha)$ in the closed rectangles $[p,z]_\Box$. Indeed give each site the floor of $N$ times its probability in copies, and pad with isolated vertices to $2N$. Select the floor of $N^2w_{pz}$ distinct edges per pair, or all available if fewer. There are $(\alpha+o(1))N^2$ edges. Divide the depth bound by $N^2$ and take the limit, noting that each selected fraction is at most $w_{pz}$.

*Common corners.* Suppose a probability is supported on a finite list of sites $p$. Consider unions of rectangles $[p,z]_\Box$ where $z$ ranges over a second finite list and is common to the entire union. We can pierce every such union containing generating sites of total weight at least $\alpha$ with $O(\alpha^{-1}\log_2(8/\alpha))$ points.

Indeed take as tests a corner $z$ and subweights $0\le s_p\le\mu_p$ summing to $\alpha$. The payoff at $u$ is the sum of $s_p$ over rectangles $[p,z]_\Box$ containing $u$. For any probability on tests let $\nu$ be its corner marginal and $w_{pz}$ the expectation of $s_p$ times the indicator of the indicated corner. By the weighted version, a point attains expected payoff at least $2^{-23}\alpha^2/\log_2(8/\alpha)$. Finite minimax gives a single probability $\lambda$ on points attaining at least this payoff against every test. Only vertices of the subweight polytope and the finite grid of endpoint coordinates are needed.

For each $z$ the sites with $\lambda([p,z]_\Box)<2^{-23}\alpha/\log_2(8/\alpha)$ have total original weight less than $\alpha$. Otherwise they give a violating test. Apply the [linear weak rectangle net of Chapter 6](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/06-rectangles.tex) to all remaining rectangles under $\lambda$. We use only the bound $74/\varepsilon$ for a finitely supported measure. With the classical [strong rectangle nets of Aronov, Ezra and Sharir](https://www.cs.cmu.edu/~odonnell/hits09/aronov-ezra-sharir-small-nets-for-boxes.pdf) one incurs an extra factor $O(\log_2\log_2(8/\alpha))$ here. The extension to arbitrary corners and the matching lower bound for this intermediate problem are in [Note 1430](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#english).

*Batches.* A record of weight $\rho>0$ arrives at a time $i\in[ b ]$ with a label $a\in[ s ]$. The total weight is $U$. For a query consisting of a cutoff $T'$ and anchor label $x$, a mark $(j,t)$ blocks this record if
$$
                 i\le j\le T',\qquad\min(x,a)\le t<\max(x,a).
$$
Given $w>0$, we can leave unblocked weight less than $w$ in records with $i\le T'$ and $a\ne x$ for every query, using
$$
                        O((U/w)\log_2(2\min(b,s)))
$$
marks. For $a>x$ use the point $(i,a-1)$ with common corner $(T',x)$. A mark anywhere in their closed rectangle, rounded down in both coordinates, blocks the record. Use the common-corner result at threshold $w/(2U)$, and reverse the labels for $a<x$. Thus each of the two directions leaves unblocked weight less than $w/2$ for every query. This costs $O((U/w)\log_2(2U/w))$ when $U\ge w$ and nothing is needed when $U<w$.

To charge only for the number of batches, split labels into consecutive blocks of weight at most $bw$, isolating heavier single labels. Pack greedily in each intervening run. If there is more than one block, their number is $O(U/(bw))$, as adjacent greedy blocks in a run have combined weight above $bw$. Mark every block boundary at every batch, at cost $O(U/w)$. Only records in the same block as the anchor remain. Singleton blocks need no internal marks and all others give the desired logarithm of $2b$. Alternatively group times into consecutive blocks of weight at most $sw$, isolating heavier times. Put all cuts at the end of every nonfinal block and also at a heavy final singleton, at cost $O(U/w)$. Only the block of the cutoff time remains, giving the logarithm of $2s$.

*Parameter trees.* Put weighted records with labels in $\{1,\ldots,s\}$ at the leaves of a finite rooted forest. At a node mark a cut between successive labels. It separates records in that subtree on opposite sides of the cut. Write
$$
                D(s)=\sqrt{\log_2(2s)\log_2\log_2(4s)} .
$$

**Lemma 2a.** Given $q>0$, we can place $O(D(s)^2 U/q)$ marks such that in every subtree each selection of total weight at least $q$, bounded by the original weights and with at most $q/4$ per label, has two positively selected records separated by a mark in that subtree.

*Proof.* Binary refinement is harmless since marks at inserted nodes can be put at the original merging node. Use original subtree weights for masses. For nodes of mass at least $sq$ start upward paths at minimal such nodes and mergers with two such children. There are $O(U/(sq))$ paths. Put all cuts at each path start so at most $q/4$ of any unseparated selection comes from the entire starting subtree. Use the side subtrees successively added along each path as batches with threshold $q/2$. Put marks at the corresponding merging nodes. An anchor from the earliest selected side batch rules out weight $q/2$ or more at other labels in the side batches, since at each blocking mark the anchor record is already present. Including the anchor label and the starting subtree still gives less than $q$. These side subtrees are disjoint over all such paths, giving total cost $O((U/q)\log_2(2s))$ for this part.

For masses in $[q,sq)$ group nodes by the floor of the base-two logarithm of their mass divided by $q$. Each connected component of a level is a path. Its initial batch is the entire bottom subtree, followed by successive side additions. Let $M$ be its top mass and $u_i$ the batch masses, ignoring empty batches. For batches smaller than $q$ taken together the total-weight bound at threshold $q/4$ costs
$$
                  O\left(\sum_{u_i<q}{u_i\over q}\log_2(4M/q)\right).
$$
For $u_i\ge q$ put $d_i=1+\log_2(M/u_i)$ and form classes $2^j\le d_i<2^{j+1}$. There are $g=O(\log_2\log_2(4s))$ nonempty classes and the initial batch belongs to one of them. Class $j$ has at most $2^{2^{j+1}}$ batches. Apply the batch-count bound within each class at threshold $q/(4g)$, for a total cost
$$
                        O\left({g\over q}\sum_{u_i\ge q}u_i d_i\right).
$$

Use one anchor from the earliest selected batch of the entire prefix in every class, even those not containing that record. Each class uses its own last time up to the given cutoff. A blocked selected record of different label would be separated from the anchor at the corresponding original node. The total selected weight away from the anchor label is thus less than $q/2$ in an unseparated selection, while that label contributes at most $q/4$.

Each record belongs to at most one path per mass level. Its batch on the next path contains the entire preceding top subtree. Hence the sum of $\log_2(M/\max(q,u_i))$ over these paths is at most $\log_2 s$. Charging the costs per unit of original weight proves the assertion. $\square$

The classical rectangle bound costs an extra factor $O(\log_2\log_2(4s))$ in Lemma 2a. In the batch-count bound this follows after blocking labels, since the weight ratio within a nonsingleton block is at most the number of batches. For the small batches on a path use $M/q\le s$. The alternative proof therefore goes through with the choices
$$
      D(s)=\sqrt{\log_2(2s)}\log_2\log_2(4s),\qquad E=\sqrt H\log_2(2H).
$$

*From parameters to points.* A record now consists of a start $(x_i,y_i)$ in an interval $I$ of length $w>0$, a line $L_i$ through it of slope $\gamma_i$, and weight $\rho_i>0$ of total $U$. Partition $I$ into at most $s$ ordered strips with boundaries avoiding starts. Let $I^+$ extend $I$ by $100w$ at each end.

**Lemma 2b.** Suppose a compact convex set contains the graph of an affine function $b$ throughout $I^+$. It selects weight at least $W>0$ in records with starts in the set and $L_i\ge b$ throughout $I^+$. The selected weight per record is bounded by $\rho_i$ and per strip by $W/(4D_0)$, where $D_0=7000^2$. All such sets can be pierced by $O(D(s)^2U/W)$ points.

*Proof.* Let $c$ be the midpoint and $H_0$ the height of the upper boundary above $b$ there. The vertical height above $b$ is concave and nonnegative on $I^+$. Joining to base endpoints gives height at least $0.99H_0$ throughout $I$ and $h_i=y_i-b(x_i)\le H_0/0.99$ at selected starts. Also $w|\gamma_i-b'|\le h_i/100$ by the extension. If $H_0=0$, all selected lines coincide with $b$. Use the point over $c$ on every line of weight at least $W$.

For $H_0>0$ use half-open dyadic squares in $(L_i(c),w\gamma_i)$ with side $H_0/2000<a\le H_0/1000$. Selected records lie in a square of side $3H_0$, hence in at most $D_0$ grid squares. One square carries selected weight at least $q=W/D_0$. Use Lemma 2a in the inclusion forest of occupied squares. At a marked descendant, possibly this square itself, choose any line $L$ stored in the marked square of side $a'$. At the strip boundary $z$ use the two heights $L(z)\pm3a'$. All lines there differ by at most $2a'$ throughout $I$. When the mark separates two selected records, their chord reaches at least $L(z)-2a'$ at $z$. Thus the lower point works if it is at or above $b(z)$. Otherwise the higher point is between the base and the top since it lies above $b(z)$ by at most $6a'<0.99H_0$.

At a fine level separating distinct parameter pairs stop the forest and use the exact line for any terminal mark. The chord is then on this line. For larger scales the occupied partition eventually stabilizes, so keep the finest representative of its final partition. This only reduces the side required in the estimates. The number of points satisfies the claim. $\square$

## 3. A distribution of partitions shared by all cuts

We first recall the elementary quadratic bound $f_2(D)=O(D^2)$ for $D\ge1$. For $N$ equal copies with threshold $k_0=\lceil N/D\rceil$, recursively bisect in horizontal order, stopping below $k_0/2$. At depth $j$ set $a_j=k_0(1-2^{-1/4})2^{-j/4}/4$. On each dividing line take every $\lfloor a_j^2\rfloor$-th crossing of segments connecting the two children, with multiplicities, ordered by height. Take $N$ sufficiently large that all used $a_j\ge2$. If each child has at least $a_j$ selected labels the section is hit. Otherwise follow a heavier child, losing in all at most $\sum_j a_j=k_0/4$, so some split must succeed. At depth $j$ the cost is $O(2^j(N2^{-j}/a_j)^2)$, summable to $O(D^2)$.

**Lemma 3.** In a bounded horizontal coordinate interval consider a vertical slab with $N\ge r^2$ labels of distinct abscissae, subdivided into $s\le r$ vertical strips by lines avoiding the labels. Fix finitely many candidate nonvertical base lines avoiding these labels. There are $O(r^2)$ guards and a single distribution of partitions into groups of size at most $\lceil N/r^2\rceil$ within individual strips. Every convex set missing the guards and containing a whole candidate base across the slab meets $O(r)$ groups in expectation.

*Proof.* Enclose the labels and base segments in a rectangle bounded by the slab sides. For any probability on the candidates sample $r$ lines independently with replacement. Use their arrangement with the strip boundaries, ignoring duplicate lines. In each open cell order its points horizontally. Put a vertical wall just after every $b=\lceil N/r^2\rceil$-th point with phase uniform in $\{1,\ldots,b\}$. Choose potential wall positions in advance by moving each abscissa slightly to the right, preserving all candidate sides at its original height, crossing no other abscissa or strip boundary and avoiding all proper candidate intersection abscissae. Each wall goes from the cell bottom to the cell top.

At a potential wall, order the candidate lines on each side of the given height by distance. The expected mass strictly before the first sampled position on each side is at most $1/(r+1)$, since the probability of missing a fixed prefix of mass at least $u$ is at most $(1-u)^r$. Conditional on the lines the wall is present with probability $1/b$. Hence the expected probability-weighted number of crossings of open walls is at most $2N/(b(r+1))\le2r$. The finite list of possible partitions with walls is independent of the probability. By finite minimax there is a common distribution with expected crossing count at most $2r$ for each candidate. Approximate by rational weights with bound $3r$.

Count arrangement intersections with multiplicities, including the rectangle boundary, and both endpoints of all new walls. Their total is $O(r^2)$. For any convex set as in the statement the number of groups met is bounded by $1+O(r)$ plus the open wall crossings of its base and the counted vertices in the set. Indeed, insert the old lines one by one. The cells gained at one insertion are bounded by one plus the earlier intersections on its trace in the set. A wall that further increases the count meets the set. Vertical convexity between that meeting point and the base at the same abscissa gives either an open wall crossing by the base or a wall endpoint in the set.

Apply the quadratic bound to the expected counting measure of the vertices with threshold $r$, by rational replication. If the total is below $r$ use no guards. This costs $O(r^2)$ and completes the proof. $\square$

## 4. Excluding a short list of distance bins

We give the horizontal concentration argument to keep track of the number of distance bins independently of coordinate precision. For $s>0$ write $[s]=\lfloor\log_2 s\rfloor$.

**Lemma 4.** Fix $M\ge2$ indexed lines $a_i x+b_i$ and a constant $0<\xi<1$. For each index there are three lists $X_i,D_i,B_i$ of $O_\xi(\log M)$ integers. At any point $(x,y)$ with $x>0$ write
$$
  z_i=a_i,\quad w_i=(y-b_i)/x,\quad h_i=y-a_ix-b_i,\quad
  d_i=h_i/x .
$$
Use only $h_i>0$ with $[x]\notin X_i$.

1. A subfamily with $|z_i-z_j|>128\max(d_i,d_j)$ for every distinct pair has size $O_\xi(M^\xi)$.
2. If also $[d_i]\notin D_i$ and $[h_i]\notin B_i$, the same bound holds for pairwise disjoint $[z_i,w_i]$.

*Proof.* We need a binary tree estimate. For $\alpha\in(0,1)$ there is $C_\alpha$ such that for any two probability vectors $p,q$ on two children,
$$
 \sum_{b=0}^1(p_bq_b)^\alpha
  \exp\big(-C_\alpha\log(1/p_b)\log(1/q_b)\big)\le1,                 \tag{3}
$$
with zero terms interpreted by continuity. Put $e=\min(1/8,\alpha/2)$. If both coordinates on one child are at least $1-e$, let $v$ be the larger probability on the other. The first term is at most $1-\alpha v$, the other at most $v^2$ for $C_\alpha\log(1/e)\ge2$. Otherwise each child has a probability below $1-e$. Choose $0<\eta<e$ with $\eta^\alpha<\alpha e/2$. If a probability exceeds $1-\eta$ its child contributes at most $1-\alpha e$ and the other at most $\eta^\alpha$. In the remaining case take $C_\alpha\log^2(1/(1-\eta))\ge\log2$.

For two measures each of mass at most $M$ on the same binary tree, let $S$ be the path sum of the products of their two logarithmic mass drops at each step. Multiplying (3) down the tree gives
$$
                \sum \exp(-C_\alpha S)\le M^{2\alpha}               \tag{4}
$$
over any antichain of nodes each carrying at least one unit of each measure.

Write $\mu,\nu$ for the counting measures on the slopes and intercepts, respectively, and $\nu'$ for the image of $\nu$ under $b\mapsto(y-b)/x$. For a unit or larger atom $z$ of a measure $\sigma$ put
$$
 A_{\sigma,z}^{(b)}(j)
    =\log{\sigma([z-2^{j+2},z+2^{j+2}])\over
               \sigma([z-2^{j-b-1},z+2^{j-b-1}])}.
$$
Its sum over integral $j$ is at most $(b+3)\log M$ by telescoping. Define
$$
 E_i(k)=4\sum_{t\ge1}2^{-t}\sum_j
       A_{\mu,a_i}^{(t+1)}(j) A_{\nu,b_i}^{(t+2)}(j+k+1).
$$
Summing first over $k$ and then over $j$ gives $\sum_k E_i(k)=O(\log^2 M)$. Set $\alpha=\xi/8$, $\kappa=\xi/(32 C_\alpha)$ and exclude in $X_i$ those $k$ with $E_i(k)>\kappa\log M$.

To see the role of this sum, use a finite range of dyadic lengths with a common shift uniform over the largest period. At the step to cells of length $2^j$, take the logarithmic mass drop for the atom $z_i$ under $\mu$ and for $w_i$ under $\nu'$, each on its own path. If the smaller distance to a cell boundary lies in $[2^{j-t-1},2^{j-t})$, the two drops are bounded by the two $A$ terms above for $k=[x]$. Indeed each parent fits inside its outer centered interval and each child contains the inner interval, converting the second coordinate back by the scale factor $x$. The event has probability at most $4\cdot 2^{-t}$. Thus the expected sum of products is at most $E_i(k)$.

For a separated family select a length in $[16d_i,32d_i)$ for each interval. Take the largest length of the tree greater than sixteen times the span of all endpoints and include all selected lengths. With probability at least $15/16$ the endpoints have a common root. Each interval fits in a cell of its own selected length with probability at least $15/16$. For each index the sum of products is at most $8\kappa\log M$ except with probability at most $1/8$. Some shift therefore retains at least three quarters of the family satisfying all three requirements. Their cells form an antichain by separation. The two paths coincide through each such cell. By (4) the retained size is at most $M^{2\alpha+8C_\alpha\kappa}=M^{\xi/2}$.

For the second claim exclude in $D_i$ the indices $j$ where the $\mu$-mass about $a_i$ at radius $2^{j+22}$ is at least twice that at radius $2^{j-15}$. Use $\nu,b_i$ for $B_i$. Each list has at most $37\log_2 M$ entries. Off these lists the mass at radius $2^{20}d_i$ is less than twice the mass at radius $2^{-14}d_i$, for $\mu$ at $z_i$ and $\nu'$ at $w_i$.

Enlarge each disjoint interval to the ball of radius $256d_i$ about $z_i$. At any point $v$ only constantly many enlargements from a single length bin can overlap. Separate the bins modulo 26 and take one representative per occupied bin through $v$, in decreasing length order. For consecutive representatives $i,j$ we have $d_j\le2^{-25}d_i$. The ball about $v$ of radius $2^{18}d_i$ contains both small endpoint balls and is contained in both large ones. The next such ball misses the small ball at the endpoint of $i$ farther from the interval $j$, since their intervals are disjoint. Hence at least one measure on these nested balls drops by a factor of two. Their product decreases from at most $M^2$ to at least one. This proves depth $O(\log M)$ for the enlargements. Color them greedily by left endpoints into that many disjoint families. Each color satisfies separation, so the first estimate with its spare exponent proves the second claim. $\square$

## 5. Horizontal concentration

**Lemma 5.** Given $N$ labels of positive, distinct abscissae in general position and a threshold $1\le K\le N$, put $R_0=\max(2,N/K)$. There are $O(R_0^{5/4})$ points such that, in every missed compact convex set, all but fewer than $K$ contained labels occupy $O(\log(2R_0))$ dyadic abscissa bins.

*Proof.* We may assume $K$ is larger than a sufficiently large constant times $\log(2R_0)$, since otherwise the whole input suffices. Put $B=\lceil C\log(2R_0)\rceil$ for a sufficiently large constant, $q=\lfloor K/B\rfloor$. It suffices to hit the hull of every $K$-selection with at most $q$ labels per bin. Indeed, if the sum of counts clipped at $q$ is smaller than $K$, the bins containing at least $q$ labels number at most $K/q$ and all other bins contribute fewer than $K$ labels.

Join the extreme selected labels. After reflecting if necessary at least $K/3$ selected labels lie strictly above this base. We can replace the base by one of $M=O(R_0^2\log^2(2R_0))$ fixed graphs while retaining downward segments from at least $K/20$ labels to that graph inside the hull. To see this, dualize each label to the line $ax+b=y$ in the parameter plane. Take a strong net of $O(R_0\log(2R_0))$ labels hitting each open triangle crossed by at least $K/100$ dual lines. This range space has bounded VC dimension by the signs at three vertices. Triangulate the arrangement of the sampled lines in a box containing all possible base parameters. For a closed triangle containing the base parameter, discard labels whose dual lines cross its interior. For each remaining upper label all three vertex graphs are at or below it there, and some vertex graph is at least as high as the base. Choose a common vertex by counting. Equality loses at most two labels by general position. All triangle vertices form the required list, which may be padded to size two.

Apply Lemma 4 with $\xi=1/32$ in the original coordinates and after $(x,y)\mapsto(1/x,y/x)$, which maps segments to segments in the positive half-plane. In the latter chart slopes and intercepts exchange roles and heights become $h_i/x$. Exclude both horizontal lists for the chosen index, converting each reciprocal bin into at most two original bins. For sufficiently large $C$ the cap $q$ loses at most $K/40$ labels.

We use balanced search trees on each parameter list. For a stored parameter and any real query, their two search paths of length $O(\log(2M))$ meet at a key between the values, allowing equality. Use the first separating or terminating comparison.

For labels off both remaining lists $D_i,B_i$, pierce the eligible slope intervals at each label by the minimum-right-endpoint rule in Lemma 4. This takes $O(M^\xi)$ keys per label. For a chosen slope $a$ put $b=y-ax$. Whenever this key pierces an interval for $i$, both $a\ge a_i$ and $b\ge b_i$. Register all pairs of search path keys for $a,b$ at the label. Some registered pair lies on the two paths for $a_i,b_i$ with each coordinate between its two values. Its graph at the label lies between the chosen baseline and the label because $x>0$. If at least $K/80$ labels are in this case, a common pair works for $\Omega(K/\log^2(2M))$ labels. On each registered graph take every corresponding threshold number of registered abscissae in their sorted order. Convexity gives a hit. Round positive thresholds up, using sufficiently small absolute factors throughout.

Otherwise at least $\Omega(K/\log(2M))$ labels have positive heights in one bin $[A,2A)$ in one of the two charts. At each label in that chart scan eligible indices in increasing $d_i$, keeping an index if its slope differs from all retained slopes by more than $128d_i$. Lemma 4 bounds the retained number by $O(M^\xi)$. Register the slope search paths of these indices. For every eligible index $i$ there is a registered key $a$ on its own slope path with $|a-a_i|\le128d_i$. Thus for $\Omega(K/\log^2(2M))$ labels we can fix a single $a$ and have $|y-ax-b_i|\le129h_i$. Subdivide the resulting interval of length $516A$ into a constant number of intervals of length $A$. Some $D=\Omega(K/\log^2(2M))$ labels lie in one subinterval and carry downward segments of length $A$ in the hull.

For any $N'$ labels registered to one slope, this last condition can be pierced for all heights $A$ at cost $O((N'/D)\log^2(2N'/D))$ when $N'\ge D$. Sort by $y-ax$ and bisect by rank down to leaves of size at most $D/2$, using all labels if $D\le3$. At each internal node project the right child's abscissae to the graph of the left child's largest sorted value in these coordinates. Take every $\lceil D/(2h)\rceil$-th projection in horizontal order for tree height $h$. Follow the first selected label to its leaf. At least $D/2$ others belong to right siblings on that path. Some sibling supplies the threshold and the chosen graph is reached by the downward segments there. The horizontal span in the sheared chart lies in the hull. All projections have positive abscissa, permitting the inverse transformation.

The registration totals are $O(N M^\xi\log^2(2M))$ in the first case and $O(N M^\xi\log(2M))$ in the second. Deduplicate each list, so its size is at most $N$. Summing the costs gives $O(R_0 M^\xi\log^6(2MR_0))=O(R_0^{5/4})$. $\square$

## 6. Capping the contribution at a start

Consider one bounded slab $\ell<x<b$, with $s\ge2$ ordered strips. Fix the common distribution of Lemma 3. For each pair $i=(u,v)$, ordered by $x_u<x_v$, let $\rho_i$ be its probability of belonging to one group. Take $u$ as its start and the line through the two labels as $L_i$. Ignore zero weights. Write $U=\sum_i\rho_i$.

Suppose every hull to be pierced contains a base $pq$ with $x_p<\ell<b<x_q$, selects at least $\delta k$ labels above it inside the slab and selects at most $k/(CT)$ per strip. Assume the expected number of groups met is at most $C_0r$, and every triangle in the hull contains fewer than $h=\eta k/r$ input labels. Here $\delta>0,C_0\ge1$ are fixed, $C$ is sufficiently large, $\eta$ sufficiently small and $k/r$ sufficiently large in terms of them.

**Lemma 6.** With $D(s)$ as in Section 2, the cost of piercing all these hulls is
$$
                 O_{\delta,C_0}\left(R^{5/4}
                        +{U r T D(s)^2\over k^2}\right).
$$

*Proof.* On the left half of the slab subdivide every dyadic bin of $x-\ell$ into 128 equal intervals, clipping to that half. Do the same for $b-x$ on the right. Assign endpoints uniquely and take closures when using Lemma 2b. Every resulting interval can be extended by 100 lengths in each direction inside the slab. Apply Lemma 5 to the two distance coordinates on the slab with threshold $\lceil\delta k/8\rceil$, omitting vacuous families. At cost $O_\delta(R^{5/4})$ each missed hull has at least $\delta k/2$ selected labels in at most $A T$ intervals, for a fixed $A$. Retain just these labels.

Fix a hull and a realization of the groups. A pair of retained labels passes if its line dominates the base on $[x_p,x_q]$. Failure at $x_q$ puts $v$ inside the triangle $puq$, and failure at $x_p$ puts $u$ inside $pvq$. Thus among $m$ retained labels in a group at most $2hm$ pairs fail. Put $D=\delta k/(8C_0 r)$ and require $D\ge8$, $h\le D/16$. Use groups with $m\ge D$. Each has at least $m^2/4$ passing pairs. Give each such pair weight $D/m$, at most one. A single start supplies at most $D$ and a used group supplies at least $mD/4$. Smaller groups contain at most $DC_0r=\delta k/8$ retained labels in expectation.

Averaging therefore gives total weight at least $\delta kD/16$ with every record bounded by its fixed weight $\rho_i$, and each start still supplying at most $D$. Some interval has weight at least $W=\delta kD/(16AT)$ from starts. With $C\ge64D_0A/\delta$ each strip supplies at most $kD/(CT)\le W/(4D_0)$ there.

Apply Lemma 2b to each short interval with the original record weights and the strips restricted to that interval. Each record is used only in the interval of its start. Its other endpoint need not lie in the interval. The base extends across $I^+$ and the passing lines dominate it there. The total additional cost is $O(D(s)^2U/W)$ as claimed. $\square$

## 7. The recurrence

Choose large constants $B,C,M$ in this order. Subdivide into $B$ bounded vertical slabs of balanced population and then into $s$ balanced strips per slab. Use
$$
 s=2^{\lceil\log_2(MT^3)\rceil},\quad
 r=\lceil\sqrt R\,E\rceil,\quad h=\eta k/r .
$$
For sufficiently large $R$ we have $s\le r$. Replication gives at least $r^2$ labels per slab and arbitrarily large $k/r$. Recurse if a selection has $k/100$ or more labels in one slab, or $k/(CT)$ or more in one strip. A strong triangle net at cost $O_\eta(RrT)$ ensures the triangle hypothesis of Lemma 6 for missed hulls.

In the middle half of the selected labels in horizontal order, some slab contains at least $k/(3B)$ labels. Since no slab contains $k/100$ selected labels, there are selected endpoints on both sides outside that slab. The line joining them has at least $\delta k$ selected labels on one side inside the slab, where $\delta=1/(6B)$. Handle both orientations. Use Lemma 3 with all possible base lines and add its guards. For a slab of $N$ labels,
$$
             U\le N\lceil N/r^2\rceil/2\le n^2/r^2.
$$
Apply Lemma 6. Its constants determine $C,\eta$ once $B$ is fixed. Since $D(s)=O_M(E)$, the total nonrecursive cost for fixed constants is
$$
 O\left(RrT+r^2+R^{5/4}+{R^2 T E^2\over r}\right)
                    = O(R^{3/2} T E).
$$

For equal weights the two recursive terms use $B$ calls at parameter $200R/B$ and $Bs$ calls at parameter $2CTR/(Bs)$, allowing for rounding. As $E$ is nondecreasing, relative to $R^{3/2}TE$ the coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. Choose $B$ and then $M$ after $C$ so that each is below one quarter. The parameters at least halve for large $R$. The elementary quadratic bound at bounded parameters completes the induction. Approximate real weights by rational weights within total variation $1/(2R)$ and use the equal-weight result at $2R$. This proves Theorem 1. $\square$
