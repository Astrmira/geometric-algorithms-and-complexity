# Sparse-incidence obstruction on arbitrary one-point circle pencils and their unions

The uniform three-dimensional line-pair-cover argument needs no line-position or angular condition, and its scale-layer extension controls arbitrary along-line spacings of polynomial spread. This allows inversion to give a new support class with the same logarithmic-precision sparse-incidence obstruction. Only *one* shared point is needed for all circles in a pencil; the sharper strong-net result for circles sharing two points was a different theorem. Even a union of \(s=o(\log N)\) separate one-point pencils is allowed.

## 1. Statement

Let N distinct sites in R³ be assigned among at most g circle or straight-line carriers, partitioned into s≥1 groups. Within each group assume either:
- all assigned carriers are straight lines (no concurrency needed), or
- all assigned carriers are circles, or straight lines through a common point o of that group, with every circle containing o.

Different groups may have completely unrelated common points, carriers and positions. The common points may be arbitrary real points with no bit bound and may approach stock sites arbitrarily closely. All assignments of duplicate carrier incidences are made so an input site is counted only once.

Let \(W_0=\operatorname{diam}(P)/\min_{p\ne q}\|p-q\|\ge1\), for N≥2. For any family \(\mathcal E\) of distinct actual open-ball r-uniform traces with pair codegree at most C, assume \(r>8s\). Then
\[
                 \frac{r|\mathcal E|}{N}
          =O\!\left(Cr(g+1)^2
                        \max\{1,(9W_0^3)^{12s/r}\}\right)
\tag{1}
\]
with an absolute implied constant, independent of the common point locations, line/circle angular geometry, coefficients, radii or position condition numbers. (Groups with no assigned sites may simply be dropped.)

Consequently on O(log N)-bit rational sites, \(W_0\le N^{O(1)}\). If \(r\asymp\ln N\), \(g,C=N^{o(1)}\), and \(s=o(r)\), the average degree in (1) is \(N^{o(1)}\). In particular, a fixed one-point pencil or a fixed finite union of arbitrary one-point pencils cannot realize C2's logarithmic-size polynomial-average-degree bounded-codegree actual ball hypergraph with logarithmic coordinate precision. The statement is about these support classes, not unrestricted R³.

For a single pencil s=1, the bound is \(O(Cr(g+1)^2 W_0^{36/r})\) up to an absolute constant. It is independent of the precision of the shared inversion point, even if its distance to one stock site is far smaller than any site-site separation.

## 2. Inversion preserves polynomial gap spread after removing one nearest site

For each circle-pencil group choose its common point o and remove exactly one assigned site nearest to o if the group has any sites. If o itself is a site, it is the removed one. We discard from the trace family any original trace containing any such removed site (thus the remaining traces still have r labels). The degree bound from pair codegree gives at most \(sC(N-1)/(r-1)\) removed edges.

Put \(\delta=\min_{p\ne q}\|p-q\|>0,\ D=\operatorname{diam}(P)\). Every nonremoved label x of that group has \(\|x-o\|\ge\delta/2\). Otherwise its distance and the chosen nearest site's distance would both be strictly less than δ/2, implying that those two distinct original sites are closer than δ. If the remaining substock is nonempty, its maximum/minimum distances to o have ratio at most \(1+2D/\delta\) by the triangle inequality. This also covers o far from the group.

Use inversion \(I_o(x)=(x-o)/\|x-o\|^2\) on all remaining labels in the group. A circle through o maps to a straight line (as in the two-point circle-pencil packet), and a straight line through o maps to itself as a direction line through the origin. Inversion is injective on finite nonzero points. On any two original group labels it satisfies the exact identity
\[
                   \|I_o(x)-I_o(y)\|
                       =\frac{\|x-y\|}{\|x-o\|\|y-o\|}.
\tag{2}
\]
This follows by squaring both sides, expanding the inner product and multiplying by \(\|x-o\|^2\|y-o\|^2\). Consequently the ratio of maximum to minimum positive pairwise distances among all the transformed labels in that group is at most
\[
                         W_0(1+2W_0)^2\le9W_0^3 .
\tag{3}
\]
This bounds its consecutive assigned scalar-gap spread as well: those gaps are Euclidean distances between distinct labels on the same transformed line. Straight-line-only groups need no inversion and already have gap spread at most W_0. The potential single near-pole site has been charged without assuming anything about the precision of o. Equation (3) is the reason inversion does not introduce an uncontrolled spacing deterioration.

If a group consists of one original site, the removal causes no difficulty; if after removal only one label remains on a given carrier, that label is an endpoint and is handled below. Multiple labels may belong geometrically to several carriers, but use the image of its assigned original carrier; all assigned parts remain disjoint.

## 3. Inner, outer, and plane query types

For a ball of center c and radius b>0, measure c-o from the inversion point and write \(D_c=\|c-o\|^2-b^2\). On transformed nonzero labels y its exact strict test is
\[
                     1-2(c-o)\cdot y+D_c\|y\|^2<0 .
\tag{4}
\]
If \(D_c>0\), this is an actual inner ball. If \(D_c<0\), it is an exterior ball (the strict complement of a closed ball), and if \(D_c=0\), an open halfspace. On each carrier line an exterior ball or halfspace has a trace consisting of an initial and/or a terminal segment of the assigned order (the complement of a single closed interval or the intersection with a halfline). Thus if the trace of either of these two types is nonempty on any group, it contains an assigned endpoint in that group's transformed stock. Every group is either in the inner-ball case or such an endpoint-hit case. The straight-line-only groups are always ordinary inner-ball tests without transformation.

Across all groups there are at most 2g assigned endpoints, so by pair codegree every trace touching any endpoint, including the above exterior or halfspace cases, can be charged in a bound \(2gC(N-1)/(r-1)\). There is no need to represent an exterior query by an inner ball on the entire stock. Similarly, if any remaining edge hits multiple labels on one assigned line in any group, it must do so in an inner-ball case, and its interval contains an assigned consecutive pair; charge to one of at most N such pairs, giving at most CN edges. The rest of the trace family hits only interior singleton labels in each of its hit groups, all of which have real inner-ball queries after the group transformation.

## 4. Uniform line pair covers and the group-scale pigeonhole argument

Within each transformed group we can now use the uniform R³ line-scale pair-cover theorem of the companion packet, since its query on that group is a true inner ball and all relevant hits are interior singletons. The original pair identities are preserved by each group's injective map: pair codegree still bounds the number of original r-edges containing any selected within-group pair. There is no need for the projected coordinates of different groups to coexist in a single physical three-dimensional configuration.

Set \(W_*=9W_0^3\) and \(B=\max\{2,W_*^{4s/r}\}\), so \(\log_B W_*\le r/(4s)\). Each nonempty transformed assigned stock has local maximum adjacent gap between that group's minimum and maximum positive consecutive gap. By (3) it therefore has at most \(\lfloor\log_B W_*\rfloor+2\) nonempty local-gap classes, using the half-open scale convention of the line theorem. Across all s groups, the number of possible (group, scale) classes is no more than
\[
                              s(\log_B W_*+2)
                                \le r/4+2s<r/2
\]
because r>8s.

If an r-edge contains no covered pair, the uniform line-scale theorem says that in each single group it avoids every coplanar carrier pair and has at most two labels in each local-gap class. Since all its r hits are still present, the preceding total class count makes this impossible. Thus every uncharged edge contains some within-group pair from the covers. Their total size is at most
\[
                O\!\left(B^3\sum_j N_j(g_j+1)^2\right)
                       =O\!\bigl(N(g+1)^2 B^3\bigr),
\]
where \(N_j,g_j\) are the assigned size and carrier count of each group after deletion. This follows from the absolute pair-cover theorem, with no line geometry constants. Coupled with the already charged edges the bounded pair codegree gives
\[
                |\mathcal E|\le
                 O\!\left(CN\left[\frac{s+g}{r-1}+1+(g+1)^2B^3\right]\right).
\]
Since each nonempty group has at least one carrier, s≤g after dropping empty groups. Multiply by r/N and use \(B^3=\max\{8,W_*^{12s/r}\}\) to obtain (1).

The proof works with unbounded real inversion points, arbitrarily close circles, arbitrary line directions, mixed inner/outer queries across groups, and arbitrary original stock gap patterns. It specifically requires relatively few groups of circles with fixed common inversion points (or straight-line groups); it does not treat arbitrary free curvature carriers or arbitrary free-3D site stocks.


## 5. Mixed supports: add plane or sphere parts

A separate useful corollary permits p additional assigned parts on arbitrary planes or (ordinary two-dimensional) spheres, with line/circle groups as in Section 1 for all other labels. Assume \(p<r\) and \(r-p>8s\). In a planar part of m sites, lift to the strictly convex paraboloid; in a spherical part, use its physical coordinates after translating the sphere center to zero. In each case all distinct sites are convex hull vertices and an actual two-point ball trace gives a hull edge: the two lowest vertices for a separating linear functional are adjacent by the edge descent argument in the uniform line-scale packet. Thus every subsample has O(m) actual two-point traces.

Let M be the number of distinct pairs cooccurring in any actual ball trace of size at most r on one such assigned part of m sites. For each pair retain one witnessing ball. Sample independently each site with probability \(1/r\). With probability \((1/r)^2(1-1/r)^{r-2}=\Omega(1/r^2)\) both selected labels survive and every other site of its witnessed trace is absent. The pair is then an actual two-point trace on the subsample. The expected number of these distinct two-point traces is O(m/r) by the preceding hereditary hull bound. Therefore \(M=O(mr)\), uniformly. Across all p surface parts the total size of this pair cover is O(Nr). Any original r-edge with at least two labels on a single surface part contains one of these pairs, and they cost at most O(CNr) edges by bounded pair codegree.

Every edge not thus charged contains at most p labels from all the additional surface parts combined. It therefore still has at least \(r-p\) labels in the line/circle groups. Reuse the full proof of Section 4 with this guaranteed number, choosing \(B=\max\{2,(9W_0^3)^{4s/(r-p)}\}\); the number of group-scale classes is less than \((r-p)/2\). Endpoint and adjacent-pair charges retain their original valid r-uniform codegree estimates. The resulting bound is
\[
      \frac{r|\mathcal E|}{N}
            =O\!\left(
               Cr\left[
                  r+(g+1)^2\max\{1,(9W_0^3)^{12s/(r-p)}\}
                  \right]\right).
\]
For a log-bit stock, \(r\asymp\ln N\), \(C,g=N^{o(1)}\), \(p\le(1-\epsilon)r\) for any fixed \(\epsilon>0\), and \(s=o(r)\), the average degree remains subpolynomial. No geometric assumptions connect these additional planar/spherical parts to any pencil or line group. If all labels lie on p<r planes or spheres and there is no line/circle part, the first pair charge alone yields the bound O(Cr²).
