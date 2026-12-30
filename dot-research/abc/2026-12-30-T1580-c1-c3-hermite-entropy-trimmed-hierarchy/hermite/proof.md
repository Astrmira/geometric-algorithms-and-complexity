# All-antichain geometric separation by confluent Hermite rows

This supplies the missing genuine geometric realization for the heterogeneous antichain hierarchy theorem in c1_heterogeneous_antichain_hierarchy. Any finite hierarchy, with arbitrary finite strict local ball test banks specified at its internal nodes, can be realized by one ordinary geometric stock while preserving all local tests and giving partial width four on **every** antichain cut in three dimensions. The construction works in dimension $d$ with width $d+1$ and a single common small similarity ratio per depth. It is stronger than the older common-level five-center separation: the unweighted inverse-norm condition applied directly to mixed-depth raw rows can be far too pessimistic. The proof below instead uses scaled row differences at their actual splitting depths.

## 1. Statement and construction

Let an arbitrary finite rooted tree have singleton leaves and each internal node at least two children. At every internal node $u$, prescribe a distinct point $a_{u,c}\in\mathbb R^d$ for each child $c$ and any finite list of strict ball tests on these child anchor points. Strict here means that no child's anchor lies on any designated test sphere. We are allowed arbitrarily small perturbations of the anchors preserving the signs; the tests themselves can remain fixed in their local coordinates.

There exist perturbations $b_{u,c}$ arbitrarily close to the anchor points and a sufficiently small positive common ratio $\varepsilon$ with the following realization. Root position is zero, the depth of root is zero, and node positions satisfy
\[
 x_c=x_u+\varepsilon^{\operatorname{depth}(u)+1}b_{u,c}.
\]
Take the actual distinct site labels to be the positions of the leaves. A test with local centre $z$ and radius $R$ at $u$ becomes the physical ball with centre $x_u+\varepsilon^{\operatorname{depth}(u)+1}z$ and radius $\varepsilon^{\operatorname{depth}(u)+1}R$. It contains exactly the full descendant leaf clouds of those immediate children that the local test hits, and no leaf outside $u$'s subtree. The point set has the additional absolute property that no ordinary ball partially intersects $d+2$ pairwise incomparable nodes. Hence the partial width on every antichain cut is at most $d+1$.

Distinctness and all designated test signs follow from finite strict stability: in the scaled coordinates of $u$, deeper descendant offsets are $O(\varepsilon)$, and leaves outside the subtree separated at an earlier ancestor are at distance tending to infinity from $u$ in these coordinates. The first distinct child offset along two leaf paths is nonzero. Taking $\varepsilon$ sufficiently small makes all these statements simultaneous. It remains to select the offsets to control arbitrary balls, not merely prescribed witnesses.

## 2. A Hermite five-row lemma, in general dimension

Put $U(x)=(1,x_1,\ldots,x_d,\|x\|^2)\in\mathbb R^{d+2}$. For any partition $d+2=s_1+\cdots+s_g$ with $g\ge2$, consider a bank of $s_j$ linear conditions on the power coefficient vector at each centre $a_j$: the value row $U(a_j)$ and $s_j-1$ directional-derivative rows
\[
 D_w U(a_j)=(0,w,2a_j\cdot w).
\]
For freely chosen distinct centres and derivative directions, the determinant of this total square bank is not the zero polynomial; hence it is nonzero on a dense open set.

Here is an explicit construction for every partition. A power function is $f(x)=A+B\cdot x+C\|x\|^2$.

If $g=2$, use centres $a_1=0,a_2=e_d$ and the $d$ coordinate derivative directions $e_1,\ldots,e_d$, assigning exactly $s_j-1$ to each centre arbitrarily. The first $d-1$ derivative conditions give $B_1=\cdots=B_{d-1}=0$. The two value conditions give $A=0$ and $B_d+C=0$. The remaining derivative in direction $e_d$, at whichever centre it is assigned, gives either $B_d=0$ or $B_d+2C=0$, forcing $B_d=C=0$. The derivative and value rows are independent.

If $g\ge3$, there are $D=d+2-g$ derivative directions, with $0\le D\le d-1$. Assign distinct coordinate axes $e_1,\ldots,e_D$ to the required derivative slots, and put all centres in their complementary $(g-2)$-dimensional coordinate space. The derivative constraints give the first $D$ entries of $B$ equal to zero. Choose the $g$ centres in the complement to be the origin, all $g-2$ coordinate unit vectors, and twice the first unit vector. The remaining affine-power coefficient space in the complement has dimension $g$; zero values at these centres imply $A=0$, $B_i+C=0$ for each remaining coordinate, and $2B_1+4C=0$ at the twice-unit point. Thus $C=0$ and all other coefficients vanish. This proves invertibility for every partition including $g=d+2$ without derivatives.

## 3. Scaled contrast rows for mixed depths

Fix any $d+2$ incomparable nodes $v_1,\ldots,v_{d+2}$. Let $w$ be their least common ancestor. There are $g\ge2$ different children of $w$ containing these nodes; call these the top groups. Rescale coordinates by translating $x_w$ to zero and dividing by $\varepsilon^{\operatorname{depth}(w)+1}$. In this chart all selected node centres are bounded, and the centres in each group tend to its top child offset $a_j=b_{w,c_j}$ as $\varepsilon\to0$.

In the induced selected subtree choose one reference selected node recursively in each nonempty child branch (any fixed deterministic choice). At the top retain one value row for the reference node of each top group. At each branching node $u$ below $w$ with $h_u$ nonempty selected child branches, choose one reference child and for each of the other $h_u-1$ children add the contrast row between its selected reference $v_i$ and the reference $v_j$ in that first child:
\[
 \frac{U(\bar x_i)-U(\bar x_j)}
      {\varepsilon^{\operatorname{depth}(u)-\operatorname{depth}(w)}} ,
\]
where bars denote rescaled coordinates. This is an invertible row transformation of the original $d+2$ selected rows: within each group the unscaled differences form edges of a spanning tree on its selected nodes, and its reference value plus these differences recover all the original rows. There are exactly $s_j-1$ contrasts in a group of $s_j$ selected nodes. Equivalently this follows by recursively counting each branching node's $h_u-1$.

The scaled coordinate difference in a contrast tends to the difference $b_{u,c}-b_{u,c_0}$ of the offsets of its two different child branches, because contributions from deeper edges are smaller by factors of $\varepsilon$. Also $\bar x_i+\bar x_j\to2a_j$ for the common top group. The exact identity for the quadratic coordinate difference,
\[
 \|\bar x_i\|^2-\|\bar x_j\|^2=(\bar x_i+\bar x_j)\cdot(\bar x_i-\bar x_j),
\]
shows the contrast row tends precisely to the directional derivative at $a_j$ with direction that offset difference. Thus the whole contrast bank tends to a Hermite bank of §2 with partition given by the top-group sizes.

For this fixed set of incomparable nodes, all the required top centres and contrast directions can be assigned freely for the purpose of proving its determinant polynomial nonzero. The top centres use the independent offsets at $w$. At each lower branching node assign the reference child offset arbitrarily and assign the other selected-child offsets independently to produce the desired differences. Distinct branching nodes have distinct offset variables; unused edges can take arbitrary values. This realizes the explicit independent configuration of §2. Therefore the limiting determinant for this particular node set is a nonzero polynomial in all the edge-offset variables.

There are finitely many incomparable node sets. Their finitely many nonzero determinant polynomials cannot vanish collectively throughout any open set of perturbations, because the product of nonzero real polynomials is nonzero and a nonzero polynomial cannot vanish on an open box. Include distinct sibling offsets in the same generic choice, and choose the perturbation open box small enough to preserve the prescribed strict local signs. We can choose rational offsets in this dense open set if desired. For all incomparable selected sets at once, the corresponding contrast matrices now converge to invertible limits, and their inverse norms in the rescaled chart are bounded uniformly as $\varepsilon\to0$ (only finitely many sets).

## 4. Excluding partial intersections of arbitrary balls

Suppose a ball partially intersects the $d+2$ selected incomparable nodes. Work in their LCA rescaled chart as above. Normalize its affine power coefficient vector $\theta$ in $U$ to maximum absolute coefficient one; this is always possible for a real ball and even works for arbitrary nonzero affine combinations of these power features. On the fixed bounded spatial coordinate set the resulting power function has a Lipschitz bound independent of the ball. Every leaf within selected node $v_i$ lies within $O(\varepsilon^{\operatorname{depth}(v_i)-\operatorname{depth}(w)})$ of that node centre in this rescaled chart, by summing the descendant offsets. Since a partial cloud has one strictly inside point and one outside or boundary point, its normalized centre value has absolute value at most that Lipschitz bound times the cloud radius. In particular every retained group-reference value row applied to $\theta$ is $O(\varepsilon)$.

For a contrast splitting at $u$, both its reference selected nodes are strict descendants in different children of $u$ (incomparability is crucial). Thus each error exponent is at least $\operatorname{depth}(u)+1-\operatorname{depth}(w)$, one more than the exponent of the contrast denominator. Both errors divided by that denominator are $O(\varepsilon)$; their difference is also $O(\varepsilon)$. Therefore **all** contrasted matrix rows applied to the normalized coefficient vector have magnitude $O(\varepsilon)$. The inverse bound from §3 forces $\|\theta\|_\infty=O(\varepsilon)$, contradicting its normalization for sufficiently small $\varepsilon$. Constants can be chosen uniformly over the finite selected sets.

This proves the claimed antichain width. The argument includes arbitrary radius, arbitrary centre and boundary misses, and does not assume query balls are among the local bank. In three dimensions it excludes five incomparable partial clouds, with exact width bound four. One may use any hierarchy with unequal masses and local hard child banks; no assumption of aligned global depth is needed.

## 5. Quantitative rational precision for fixed dimension

If every prescribed local anchor and ball parameter (centre coordinates and squared radius) is rational of bit height at most $B$, one can arrange the above realization with rational coordinates of height $O_d(h(B+\log(T+2)))$, where $h\ge1$ is the maximum tree depth and $T$ is the total number of nodes. This uses a common dyadic perturbation grid and a dyadic $\varepsilon$. Constants depend only on the fixed dimension.

Indeed any nonzero prescribed rational power comparison has magnitude at least $2^{-O_d(B)}$ by clearing its fixed number of denominators, while anchor and test coordinates and the local Lipschitz constants are at most $2^{O_d(B)}$. An open product box of side length $2^{-O_d(B)}$ around the anchors therefore preserves every strict local sign and distinctness (the same rational difference estimate applies to distinct anchors). The limiting Hermite determinants above have total degree bounded only by $d$, and their number is at most $T^{d+2}$; a product over them plus sibling-distinctness polynomials has degree $O_d(T^{d+2})$. A nonzero polynomial of total degree less than the cardinality of each coordinate grid cannot vanish on their full Cartesian product. This follows by induction on the number of variables from the univariate root bound. Choose the grids within the open boxes, with a common dyadic spacing and $O_d(T^{d+2})+1$ choices per coordinate. Their point heights are $O_d(B+\log(T+2))$, and some grid bank avoids all determinant zeros. Thus the limiting determinant nonzero values are at least $2^{-O_d(B+\log T)}$, entries at most $2^{O_d(B+\log T)}$, and cofactor inverse bounds at most $2^{O_d(B+\log T)}$.

For $\varepsilon\le1/2$, all chart coordinate bounds, descendant radius constants, Lipschitz constants, and rates of convergence of each contrast bank to its limit depend polynomially only on the maximum absolute edge offset, not on depth: each leftover offset sum is bounded by a convergent geometric series. Consequently choosing a sufficiently small dyadic $\varepsilon=2^{-O_d(B+\log(T+2))}$ satisfies both the inverse-norm contradiction and all prescribed sign/isolation inequalities. At a depth-$h$ position the denominator from the common dyadic edge grid and powers of $\varepsilon$ has bit height $O_d(h(B+\log(T+2)))$. The finite witness balls are scaled by the same powers, with rational squared radii, and have the same order of height. This gives quantitative bit control but does not solve the free logarithmic-bit all-scales problem when the tree depth itself grows.

The replay checks actual mixed-depth incomparable sets, their exact integer limiting Hermite determinants, exact rescaled physical contrast rows and strict witness signs. It also compares all Hermite partition patterns in dimensions two through five. The geometric proof is asymptotic in the common small ratio, while the replay supplies independent finite rational instances and a conservative inverse bound at explicit dyadic ratios.
