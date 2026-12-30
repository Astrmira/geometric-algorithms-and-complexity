# Bit-free sparse-incidence theorem on axis-aligned ellipses and full 3D cylinders

**Theorem.** Fix any constant positive lower/upper multiples in k asymptotic to ln N. Let a family of distinct k-element traces on N arbitrary-precision stock labels have pair codegree lambda (each pair of distinct labels appears together in at most lambda traces). In each of the following families,
\[
  M \le (1+\lambda)\,N
       \exp\!\left(O\!\left(\frac{\ln N}{\ln\ln N}\right)\right),     \tag{1}
\]
with constants depending only on the fixed geometric family format and the k bounds, not on numerical precision, spacing, coordinate magnitudes, radii or aspect ratios.

* all axis-parallel planar ellipses (indeed all diagonal planar conic tests);
* **all true Euclidean balls with free centers and free radii on a fixed parabolic cylinder z=y^2**, not just a designated trace subfamily;
* fixed bounded-format plane-curve extrusion surfaces P=(v,gamma(u)) in R^3 with a finite bounded-format continuous parameter-chart cover, including the common circular cylinder.

Thus for lambda=N^{o(1)} these support families cannot have a polynomial-in-N average degree at k asymptotic to ln N without any bit assumption. The same applies to all branches of our generic fixed tangent-shape exact local diagonal sphere pencil, including positive definite ellipses. This is a restricted-support resolution of the C2 sparse-incidence route. It does not establish (1) for arbitrary free 3D stocks or a general strong-net bound.

The method is rank-balanced recursive localization followed by a common-domain 2D graph-union incidence bound. In contrast to the earlier metric grouping, its recursion depth is controlled purely by label counts, not by geometric scale.

## 1. The needed graph-piece hypothesis and incidence ingredient

Use coordinates (u,v) on the parameter stock. Suppose every true query's trace can be covered by a bounded number C of pieces, each piece exactly its membership on a domain
\[
 l<u<r,\qquad v>h\quad\text{or}\quad v<h.
\]
On that domain its membership is one graph inequality v<f(u) or v>f(u), with a continuous fixed-format graph on (l,r). The cutoffs depend on the query and may be infinite. We require a bounded algebraic/semialgebraic format for these graphs and a fixed bound s on crossings of distinct graphs over any common interval, after arbitrarily small sign-preserving generic perturbations to avoid coincident subarcs. We count only true queries' actual-label subsets; no arbitrary new incidences are allowed. There are just two graph inequality orientations, which we group separately.

A family of m such same-oriented graph tests on one **common u-interval**, with stock known to satisfy the corresponding common domain restrictions, has a K_{2,2}-free incidence bound
\[
 I(n,m)\le C_0\big(n+m\,\phi_s(m)\ln\ln(m+3)\big).                    \tag{2}
\]
Here phi_s(m) is a standard fixed-order Davenport--Schinzel overhead, e.g. take a nondecreasing upper envelope of 1+lambda_s(m)/m, bounded by exp(O(alpha(m)^C)) for this fixed s. Consequently phi_s(m) ln ln(m+3) = (ln m)^{o(1)}. (For the specific parabolic cylinder and axis-ellipse graphs, s=4.) We use the published theorem of Timothy Chan and Sariel Har-Peled, *On the Number of Incidences When Avoiding an Induced Biclique in Geometric Settings*, Theorem 5.7 in the author PDF https://sarielhp.org/research/papers/22/klan/klan.pdf. In their notation the bound for avoiding K_{t,t} is O(t n+t U(m)(log log m+log t)), for well-behaved shapes with union-complexity upper U and fixed primal shatter dimension. We use t=2.

Here is why its hypotheses hold. Clip all these graph regions to one common finite u-interval on which every graph is defined, and a common vertical bound below all these upper graphs (or above lower graphs) and outside all relevant stock positions. The resulting union boundary is just the upper or lower envelope of the graphs, plus common rectangle edges. Its complexity for any subfamily of m' graphs is O(lambda_s(m')+m'), since pair graph crossings are uniformly bounded on the common interval. The arrangement has O(m'^2) complexity, and the bounded-format continuous arcs and rectangle edges have vertical decompositions into constant-format cells with count proportional to their arrangement-cell complexity. Coincident common bottom/side edges are counted once; equivalently stagger them microscopically outside stock (inside the available u-domain slack), and use the bounded-domain-arc DS envelope upper of a fixed larger order, which is just as sufficient for (2). Distinct graph equality on subarcs can likewise be avoided by tiny independent vertical shifts preserving every finite strict membership; bounded semialgebraic format gives only a bounded number of constant-difference values per pair on which an identical subarc could persist. Primal shatter dimension is fixed because these are constant-complexity semi-algebraic tests on a bounded number of real parameters; alternatively on the common u-domain, a shattered set would give arbitrarily long exclusive alternation in the u-order, impossible for two graphs with bounded crossings. Tied u-values cannot be freely shattered by a same-orientation graph family. These are exactly the well-behaved and shatter hypotheses in the cited theorem, not an incidence result for full ellipses' quadratic union complexity. Every application is to a common graph domain with pair codegree one inherited from original true queries.

## 2. Rank localization, independent of all bit lengths

First assume lambda=1. For finite stock/trace family make all true membership signs strict by small witness threshold changes when needed. For the listed geometric families, perturb input parameter pairs arbitrarily little to make u and v coordinates each distinct, preserving all full trace signs. If more than one label occupied the same parameter location, this perturbation still preserves signs (and produces distinct coordinates). Actual surface points are moved only within their fixed parameter charts. The incidence problem is unchanged for labels. If some query has a domain endpoint or its center h at a site coordinate, the corresponding boundary rank block will simply be excluded below, so no tie-sensitive side assumption is needed.

For each original query choose one of its at most C pieces with at least k/C actual hit labels. Its piece interval and side are fixed thereafter. We count only these chosen piece hits. Start at a root node with the entire stock and all columns. Fix a branching parameter b (same global value at every node, chosen later).

At a node of n' stock labels, create two independent partitions: into at most b consecutive u-rank blocks, and into at most b consecutive v-rank blocks, each of size at most ceil(n'/b) when n'>=b, or singleton blocks if n'<b. Regard the rank blocks as intervals of the corresponding real coordinate by placing cuts between successive distinct coordinates; allow two sentinel block IDs if a query endpoint lies outside the coordinate extent of the node stock.

For a column at this node, let its fixed piece have domain l<u<r with chosen side v>h (or v<h). Record the rank blocks of l,r relative to the u-partition, and of h relative to the v-partition. The **common safe domain** is the set of stock labels in u-rank blocks strictly between the two recorded endpoint blocks, and v-rank blocks strictly above (or below) the recorded h block. This domain depends only on the three integer block IDs and the chosen side. Every point of the safe domain is within the specified u interval and v half-plane of *every* query with this code; its graph inequality exactly agrees with its true membership. All other labels of the original chosen piece must lie in one of the at most three exceptional rank blocks (endpoint l, endpoint r, center h); outside the piece domain they were not counted, so cannot be the lost marks.

If at least half of the column's current piece-hit labels are in its safe domain, call it good at this node. Group all such good columns by code (at most 2(b+2)^3 groups). On each group use as stock its entire common safe domain, not just its marked hits. The single graph test agrees with actual query membership at every label of this stock. The group is K2,2-free since original pair codegree one. Thus (2) applies.

If a column is not good, more than half its current piece hits lie in at most three exceptional blocks. Assign the entire column to one of these blocks containing at least 1/6 of its current hits, and restrict its stock to that block. This forms the child nodes: at most one node per rank block of the u- or v-partition of the current parent, independently of good codes. Each bad column is sent to exactly one child, not duplicated. Each stock label occurs at most twice across all children (once in its u-block, once in its v-block). Consequently at depth j the sum of stock sizes over all nodes is at most 2^j N. Every bad step loses at most a factor six of that column's piece-hit size. When n'>=b, a child stock has size <=2n'/b. When n'<b the rank blocks are singletons, and no bad column can remain if its current hit size is >6, because the three exceptional blocks together cover at most three labels.

For explicit parameters set
\[
 J=\left\lfloor\frac{\ln\ln N}{4\ln6}\right\rfloor,\qquad
 b=\left\lceil N^{2/J}\right\rceil
\]
for all sufficiently large N (so J>=1). If the recursion has not already stopped, after J bad steps its node stock size would be <=N(2/b)^J<=2^J/N<1; thus every column is good at a node of depth <=J. Throughout, its current piece count is at least
\[
 k/(C6^J)=\Omega((\ln N)^{3/4}),
\]
and a good domain captures at least half this. This also justifies the singleton-stop claim above. No geometric spatial diameter or precision is used in this rank-depth bounding.

In each good group at a node, let m_g be its column count and n_g its safe stock size. The term phi_s(m_g) ln ln(m_g+3) in (2) is (\ln N)^{o(1)}. Indeed each group is still pair-codegree one and each column has >=2 labels, so m_g<=binom(N,2), even if the original family were huge. Thus for all sufficiently large N the m_g term of (2) is less than half the lower from its captured hit count:
\[
 c(\ln N)^{3/4}m_g
 \le I_g
 \le C_0(n_g+m_g\phi_s(m_g)\ln\ln(m_g+3)).
\]
It follows that m_g<=C_1 n_g/(\ln N)^{3/4}. Summing over good groups of each node gives at most O(b^3 n'/(\ln N)^{3/4}), and across all depths total
\[
 M\le O\big(b^3\,2^J\,N/(\ln N)^{3/4}\big)
 \le N\exp(O(\ln N/\ln\ln N)).
\]
Here the total of all node stock masses through depth J is <=2^{J+1}N, and each original query is counted once. All dependency constants are fixed by the graph format and the k bounds.

For lambda>1, first color the original columns greedily to ensure every pair of columns in one class intersects in at most one label. For a fixed k-element column, the number of other columns sharing >=2 labels with it is at most (lambda-1) binom(k,2), by charging a common pair. Thus at most O((1+lambda)k^2) classes suffice. Apply the lambda-one result to each. The polynomial in ln N factor is absorbed in the displayed exponential overhead. This proves (1). In particular M k/N=N^{o(1)} for lambda=N^{o(1)}. No assumption on bit sizes of stock or queries occurs.

A simpler parameter reading suffices for the qualitative statement: choose b=N^delta for any fixed small delta>0, obtaining O_delta(1) depth and constant fractional marks retained. Then M<=O_delta(b^3 N/ln N) up to the lambda coloring cost. The explicit J choice is only a stronger quantitative statement.

## 3. Applying the hypothesis to actual axis-aligned ellipses and true balls on a parabolic cylinder

**Axis-aligned ellipses.** Write any strictly interior query as (u-u0)^2/A^2+(v-h)^2/B^2<1. Its horizontal domain l=u0-A,r=u0+A and v split about constant h supply the two required pieces. The relevant graphs h±B sqrt(1-(u-u0)^2/A^2) have at most four intersections on any common interval (conic Bezout; identical branches kept or perturbed as above). Good groups use only one graph inequality, not ellipses as a whole. The proof permits arbitrarily large/small axes.

All diagonal quadratic tests likewise split into a bounded number of pieces of the form v above/below a graph on a single u-interval, possibly simpler constant graph tests. One can see this by completing the v square, when its quadratic coefficient is nonzero: its vertical interval endpoints, if present, are h±sqrt(p_2(u)), for a fixed query-dependent quadratic p_2, with a constant center h. The intervals of u where p_2 has each sign are at most three. If the v coefficient is positive it is the interior interval, if negative it is the exterior of that interval (or all points where p_2 has the other sign); intersect the chosen side of h and use the corresponding upper/lower graph or constant h graph. If the v-square coefficient is zero but its linear coefficient nonzero, the test is an ordinary polynomial graph epigraph or hypograph on the entire u-axis (split by half-planes v>h or v<h if desired, e.g. h=0). If all v coefficients vanish it is just a bounded union of u intervals and can likewise split by a constant graph v=0. For this larger diagonal family first make the full test strict on the finite stock and then perturb its constant term by an arbitrarily small amount, preserving signs and avoiding a zero of the completed-square radicand at any stock u-coordinate. This ensures even the exterior-branch hits on a former zero-radicand line lie in one of the resulting open parameter intervals. If the polynomial in v vanishes entirely, on each accepted u-interval the two pieces can use the constant graph v=0 and the matching side of that graph itself, or any constant vertical bound outside stock. Perturb stock labels slightly away from center equality when needed, preserving all strict signs, or assign equality to a side initially; the center rank block is always excluded from the safe domain. Full/empty tests are immediate. Thus the piece cover contains every original hit. These constant-format pieces have uniformly bounded intersections after generic shifts. This covers all sign branches of the earlier local diagonal pencil, not just its positive-definite interior branch.

**Parabolic cylinder.** Use parameter (u,v) with physical site P=(v,u,u^2), and arbitrary real center C=(h,c_2,c_3), radius r>0. Genuine ball membership is exactly
\[
 (v-h)^2<q_C(u),\quad
 q_C(u)=-u^4+(2c_3-1)u^2+2c_2u+
        (r^2-c_2^2-c_3^2).
\]
The region q_C(u)>0 has at most two connected open intervals for a real quartic with negative leading term. On each interval, split the trace by v above/below the **constant** center h. The two graphs are h±sqrt(q_C(u)), continuous algebraic functions on that interval; the inequality is against the corresponding graph. There are at most four pieces per original ball. Thus the actual all-ball trace family on this fixed real surface satisfies the same hypothesis. This includes arbitrarily large-radius, very flat, and arbitrarily tiny-radius or microcluster traces; no approximation of a ball by an ellipse is made.

There is even an explicit bound of four on crossings of its graphs in a common interval. For two physical query centers h_i,h_j, equality at graph point (u,v) entails
\[
 (v-h_i)^2=q_i(u),\qquad (v-h_j)^2=q_j(u).
\]
If h_i!=h_j, subtracting determines v as a polynomial of degree <=2 in u, since the leading -u^4 terms cancel in q_i-q_j. Substitution gives a polynomial of degree exactly four with positive leading coefficient 1+the square of the quadratic coefficient of v, not identically zero. If h_i=h_j, the difference q_i-q_j has degree <=2; it vanishes at at most two roots unless identically zero, where the corresponding same-orientation branches coincide. This directly verifies the bounded-crossing premise rather than relying only on algebraic format.

**Fixed bounded-format extrusion surfaces.** The more general stock P=(v,gamma(u)) for a fixed bounded-format continuous semialgebraic plane curve gamma has actual ball membership
\[
 (v-h)^2<r^2-||\gamma(u)-c'||^2 .
\]
The positive right-side domain has boundedly many parameter intervals by fixed-format semialgebraic complexity. Each of its two graph branches in v and common u-domain meets the same constant-center requirement, with a fixed intersection bound after generic graph shifts by semialgebraicity. A finite union of parameter charts changes only constant factors (choose a chart accounting for a constant fraction of hits first). In particular the circle admits the usual rational parameterization after deleting one pole, or two fixed charts; the common circular cylinder is included. The arbitrary precision assertion is for the actual possible parameters at any fixed format. It does not assert an absolute constant uniform over increasingly complicated curve definitions.

## 4. What's still open

This closes the no-polynomial-average-degree statement for the true ball trace family on these extrusion supports, where prior bit bounds and our deterministic logarithmic-degree examples applied, and for axis-aligned ellipses without any bit restriction. It also shows the exact local generic nonumbilic diagonal pencil cannot produce a polynomial-average-degree low-codegree counterexample at this critical threshold. It is stronger in its support-specific scope than requiring centered local disks, near-neighbor scale comparability or bit-limited metric grouping.

It does not apply to arbitrary free 3D balls: two-dimensional upper spherical graphs over disks can have much more complicated 3D union envelope, and the rank interval localization here needs the single-dimensional graph domain plus scalar center cutoff. Nor is a bound on arbitrary rotated ellipse centers (their vertical chord midline is tilted) obtained by this simple two-coordinate rank construction. The general free C2 statement remains open; high-degree low-codegree incidence could escape through geometry not of these restricted forms. The incidence upper also does not settle general all-threshold net questions.

## 5. Exact controls

The companion replay checks the rank localization mechanism on six physical banks of 256 sites each. It uses true axis ellipses with bit-scale extremely tiny rank clusters for three banks, and actual balls on the parabolic cylinder with strict quadratic power identity verified for three banks. Cylinder q polynomials are chosen in the factored forms (u^2-a^2)(b^2-u^2) or (b^2-u^2)(a^2+u^2) with positive rational a,b, giving exact one/two interval endpoints and genuine positive r^2. The center cutoff is the actual h. All rational signs, group membership equality on the entire common safe stock, the retained-fraction inequalities, recursive partition mass sums, and the positive leading coefficient of the crossing quartic are checked independently.

The finite results contain 122,880 physical tests, 15,566 common-domain exact signs, 330 good groups, 291 genuine bad-child assignments, 1,167 retention checks, 8,226 quartic leading-coefficient checks, and depth up to three. The selected queries all reach valid good groups (no terminal exceptions). These are controls of the new rank localization on actual geometry, not empirical claims of large low-codegree families or a substitute for the published graph-union incidence bound.
