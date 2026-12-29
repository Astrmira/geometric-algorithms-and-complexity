# Sharp 3/10 weighted cover of strict four-macro all-tangent supports; real five-sphere witness

This solves a natural obstruction left by the rank-two repeated-pair results: the *all-singleton macro facets* for which every participating source has a tangent first-order direction plane. Their strict four-macro support hypergraph has a universal weighted cover of at most three tenths of macro weight, and that constant is exactly attained by five mutually tangent actual spheres. It also provides a conditional lower-independent-set transfer for two-dimensional direction clusters including the non-all-tangent singleton macro case. It does not settle the arbitrary inscribed-four-polytope polynomial-saving question.

## 1. The all-tangent strict support hypergraph

Fix m distinct macro sites p_i in three-dimensional space, with a prescribed two-dimensional tangent plane \(p_i+T_i\) for each. A strict four-macro support is an actual oriented empty sphere, containing sphere, or affine plane in the stereographic chart whose power is zero exactly on four macro sites, strictly positive on all others, and whose four lifted contacts are affinely independent. Suppose it is tangent to \(p_i+T_i\) at every one of its four contact labels. Put these four labels into a hyperedge; call this the strict all-tangent macro hypergraph. A single four-contact facet is counted once. Tangency of a supporting plane means equality of the two planes, and for a sphere means its radius normal aligns with the prescribed normal line.

Proof.md of c6-rank2-tangent-first-contact supplies the exact first/last contact uniqueness argument: each macro belongs to at most **two** qualifying tangent support surfaces, including both sphere orientations and the possible plane. Two distinct geometric support surfaces cannot be tangent to the same assigned plane at two different common macro sites. For spheres this follows since tangency puts their centers and shared points on one line; two spheres sharing both intersection endpoints on that line are identical. A plane tangent to a sphere meets it in just the one contact point; two distinct planes cannot share a point and its same tangent plane. A single strict four-macro support has a fixed four-set. Thus this hypergraph is four-uniform, **linear** (two hyperedges meet in at most one label), and every macro label belongs to at most two hyperedges. Isolated macro labels can be ignored for covering.

The following sharp cover theorem needs exactly these hypergraph assumptions, so applies in particular to the physical tangent support hypergraph.

## 2. Sharp weighted cover theorem for any such four-uniform hypergraph

Give labels arbitrary nonnegative real weights, total W. A cover is a label set meeting every hyperedge.

Construct a simple graph G whose vertices are the hyperedges and whose ordinary edges correspond to labels occurring in exactly two hyperedges. Simplicity follows from linearity. Its maximum degree is four. Labels occurring in exactly one hyperedge are private slots at that graph vertex; a vertex of degree d has precisely 4−d private labels. Covering original hyperedges means covering graph vertices by shared ordinary edges and private slots, at their prescribed label costs. Zero-incidence labels need not be paid for.

### 2a. Exact reduction to simple 4-regular graph edge covering

Take six disjoint copies of the shared graph G. Within each copy replicate the original shared edge and its cost. The complete graph on the six copy indices has five edge-disjoint perfect matchings (e.g. fix one index and use the five circular round-robin matchings). For each original private label at a graph vertex v, assign a distinct one of four of those matchings. In every matching pair of copies connect the two corresponding copies of v by an edge of cost **twice** that private label's weight. Such an edge represents the private label simultaneously in the two corresponding copies. Different private slots use disjoint matchings, so no parallel edges arise. This produces a simple 4-regular graph \(\widetilde G\) with total edge weight exactly \(6W'\), where W' is the total weight of labels with positive incidence (≤W).

Any edge cover of \(\widetilde G\) projects to a valid original macro cover in each copy: a within-copy edge selects its shared label, and a cross-copy private edge selects that private label in each incident copy. The sum of the costs of these six valid macro covers is precisely the expanded edge-cover cost (one weight per within edge, two per private cross-copy edge). Thus an expanded edge cover of cost at most \(0.3\cdot6W'\) suffices, by selecting its cheapest projected copy.

### 2b. Uniform 0.3 edge-cover vector is in the edge-cover polytope

Use the established Edmonds–Johnson capacity-one b-matching polytope theorem: \(0\le y_e\le1\), \(y(\delta(v))\le b_v\), and
\[
 y(E(U))+y(F)\le\left\lfloor\frac{b(U)+|F|}{2}\right\rfloor
 \quad (U\subseteq V,\ F\subseteq\delta(U))
\]
describe the convex hull of capacity-one b-matchings. This is the general capacitated matching theorem, not the weaker degree-only fractional relaxation. A primary exposition is A. Schrijver's CWI text [§6.15(6.16)](https://ir.cwi.nl/pub/6177/6177D.pdf#page=39), attributing it to Edmonds and Johnson (1970, 1973).

In any simple 4-regular graph take \(y_e=7/10\) for every edge and \(b_v=3\). The degree sums are 2.8≤3. For a subset U with s vertices, e internal edges and f=|F|, we have \(e\le2s\), \(e\le\binom{s}{2}\) by simplicity, and \(f\le4s-2e\). The slack of the blossom inequality **before flooring** is
\[
\frac{3s+f}{2}-\frac{7}{10}(e+f)
=\frac{3s}{2}-\frac{7e}{10}-\frac f5
\ge\frac{7s}{10}-\frac{3e}{10}\ge\frac{s}{10}.
\]
For s≥5 this is at least 1/2, so the possible half-unit floor is harmless. For s=1,2,3,4 use \(e\le\binom s2\) in the middle bound: the respective slacks are at least 0.7, 1.1, 1.2 and 1.0, again at least 1/2. The empty subset inequality is trivial. Thus all exact capacitated b-matching constraints hold.

The uniform vector y is therefore a convex combination of integral edge subsets of degree at most three. In a 4-regular graph the complementary edge set meets every vertex, so \(1-y\equiv 3/10\) lies in the convex hull of genuine edge covers. Its weighted mean cost is \(0.3\) times the total expanded edge weight. Some cover attains no larger cost. Project through §2a to an original macro cover of weight at most \(3W/10\).

This proves a **weighted** theorem (not just unweighted), and thus a complementary macro independent set of weight at least \(7W/10\).

For unweighted stock there is also a direct matching proof. Let G have f vertices, e shared labels, d=4f−2e private labels; the distinct incident label count is \(m'=4f-e=2f+d/2\). Its minimum macro cover is \(f-\nu(G)\): a maximum matching covers two vertices per edge, and any remaining vertex can be covered by one label; conversely a minimum edge/private cover with no removable edge decomposes into shared-edge stars and privately covered vertices, permitting a matching with at least f minus its cover size. By Tutte–Berge, \(\mathrm{def}=f-2\nu\) is the maximum of the number of odd components of G−S minus |S|. Each odd small component (one or three vertices) consumes at least four cut incidences into S plus original degree deficits (for three vertices simplicity gives a bound at least six). Hence their number minus |S| is ≤d/4. Each other odd component has at least five vertices, so at most f/5 in all. Thus \(\mathrm{def}\le f/5+d/4\), and
\[
\tau=(f+\mathrm{def})/2\le3f/5+d/8\le3m'/10 .
\]
The weighted proof supersedes this count bound but both identify the role of the 5-vertex simple dual obstruction.

Sharpness in the abstract class is the dual graph \(K_5\): ten labels correspond to its edges, five hyperedges correspond to vertex stars. Every cover label hits only two stars, so at least three labels are necessary; three suffice. Equal weights attain 3/10, so no uniform weighted factor smaller than 3/10 is possible.

## 3. Actual five tangent spheres attain the sharp macro cover

Here is an exact physical witness, not just an abstract dual. Let outer containing sphere 0 have center \((0,0,0)\), radius 1. Let inner empty spheres have centers and radii
\[
\begin{array}{c|c|c}
1 & (1/2,0,0)&1/2\\
2 & (-1/2,0,0)&1/2\\
3 & (0,2/3,0)&1/3\\
4 & (0,1/3,\sqrt3/3)&1/3 .
\end{array}
\]
Each pair of inner spheres is externally tangent: direct squared center distances equal \((r_i+r_j)^2\). Each inner sphere is internally tangent to sphere 0, since its center distance from 0 equals \(1-r_i\). Thus all ten unordered pairs of spheres define distinct actual tangency labels. Write p_{0i}=c_i/(1-r_i), and for inner pairs
\[
p_{ij}=\frac{r_j c_i+r_i c_j}{r_i+r_j}.
\]
Every sphere meets exactly its own four contact labels. All noncontact labels are strictly outside its empty interior (inner spheres) or strictly within the outer containing sphere. These comparisons follow directly from the actual positions and are also checked exactly in \(\mathbb Q(\sqrt3)\). Assign to each macro label the common tangent plane of its two incident spheres.

For each sphere its four contact labels are affinely independent in ordinary three-dimensional coordinates (the explicit determinants are nonzero, exactly checked). Their signed sphere powers therefore give actual strict tetrahedral facets in the four-dimensional inscribed hull after inverse stereographic mapping; independence and strictness follow by the positive-denominator transform. The macro lifted hull is full-dimensional because each such facet has an outsider strictly off its support. Each macro label belongs to exactly those two qualifying tangent supports: they already exhaust its two allowed candidates. Thus the strict macro all-tangent support hypergraph is precisely the K5-star hypergraph (irrespective of what other nontangent macro facets may exist). Its minimum macro cover is exactly three out of ten. No claim is made that all ten-macro polytope's other facets are simplicial, or that this covers its whole unrelated facet hypergraph.

For additional literal physical corroboration, replace each macro p by a small cluster of four actual sites. Keep its central label exactly at p and take three finite direction labels in its assigned tangent plane, e.g. u,v,−u−v for independent u,v. At an inner-inner contact simply displace by \(\epsilon y\); every noncentral label is strictly outside both tangent inner spheres by the squared tangent displacement. At an outer-inner contact p (unit radial vector), use
\[
x=p+\epsilon y-\epsilon^2 h p,\qquad
h=\frac{\|y\|^2}{4}(1+1/r_i)>0.
\]
Since \(1/2<h/\|y\|^2<1/(2r_i)\) for nonzero y, this makes the noncentral label strictly inside the outer sphere and outside its tangent inner sphere for small ε. At both types of contacts the other three sphere comparisons remain strict by continuity of their positive macro gaps. Thus the same five supports are actual strict tetrahedral facets on the corresponding central labels across the respective four clusters; the rest of each physical local cluster is excluded. This supports the tangent-macro witness genuinely in rank-two local geometry. It is not a lower bound on total label transversal size after blow-up: one could remove selected central labels rather than entire macro clusters.

The replay verifies all tangencies and exact powers in the quadratic field, full four-contact independence, exactly two qualifying supports per source (enumerated by the first/last-contact ratios), and the sharp cover over all 1,024 macro subsets. It additionally fixes ε=2^{-6},2^{-10},2^{-14} and approximates each actual algebraic site coordinate rationally at 160-bit precision; all 15 specified strict facets on these literal rational site stocks are independently certified by integer affine cofactors through their actual four contacts, against every site. Since exact geometric tangency constraints need not persist under rational perturbation, the exact tangent macro witness is the quadratic-field stock, and the rational approximants are claimed only for the strict physical facet preservation. Counts: ten exact pair tangencies, 50 macro power signs, 200 tangent candidate signs, 600 algebraic cluster support signs, 120 actual rational site labels across three physical stocks, 600 literal rational support signs and 15 preserved strict facets.

## 4. Conditional consequence for all singleton cross facets in rank-two architecture

Take a fixed macro stock whose four-dimensional stereographic macro hull is full-dimensional and simplicial. The possible limiting supports of actual intermacro facets containing four singleton clusters are then its actual strict macro tetrahedral facets: a face containing those four macros must be a simplicial facet, and its oriented support is unique after normalization. Assume all local direction banks are planar of rank two with no-three-collinear or maximum directional line multiplicity H as in the preceding rank-two theorems. A fixed macro facet which is not all-tangent has at least one participating macro i where the limiting support gradient projected into T_i is nonzero. By first-order support comparisons its surviving local singleton must be among the direction labels on that **fixed** planar supporting line, at most H of them (including multiplicities). Choose one such non-tangent macro per non-all-tangent macro facet and forbid all of those at most H particular labels.

There are at most \(H f_3(Q_0)\) forbidden labels in this deletion inventory, where \(f_3(Q_0)\) is the macro hull facet count. By strict comparisons, compactness and the finite labeled macro/facet inventory, this deletion eliminates all singleton-cross facets limiting to non-all-tangent macro facets at sufficiently small ε. No assumption about higher-order local scores is needed for this exclusion: any point outside the fixed first-order minimizer set has a positive first-order gap. The remaining singleton-cross facets limit to all-tangent macro facets; drop macros from a cover of that hypergraph.

More quantitatively, let α_i be the achievable intra-cluster independent size in each actual local stock. First choose any such local independent sets, then remove their forbidden labels (total loss ≤\(H f_3(Q_0)\)). Apply the arbitrary-order rank-two local graph theorem on the surviving sets, keeping at least a \(1/C_H\) fraction of their sum and avoiding every cross facet with a repeated cluster. Here \(C_H=4d_H+1\) for the bounded-collinear extension, or 12 in the no-three-collinear case, with the stronger planar local cases as established there. Give each macro the weight of the labels retained at this step. Apply the sharp weighted 3/10 macro cover theorem, retaining at least seven tenths of this weight. All all-tangent singleton-cross facets now miss a macro; all other singleton-cross facets miss their earlier forbidden candidate, and all repeated-cluster and intra-cluster facets were already avoided. Hence the full actual facet independence satisfies the conditional bound
\[
\alpha \ \ge\ \frac{7}{10 C_H}\bigl[\sum_i\alpha_i-H f_3(Q_0)\bigr]_+ .
\]
For the no-three-collinear case one may set H=2 and \(C_H=12\). This is meaningful when the available local mass dominates the fixed macro facet candidate cost, e.g. balanced very large local banks with a fixed macro skeleton. It is not useful when macro complexity grows too fast relative to local mass, and does not resolve arbitrary rank-one or non-simplicial macro-limit architectures. In particular it does not assert that all possible all-singleton assignments can be avoided at a constant factor under arbitrary simultaneous macro/local growth.

## 5. Exact combinatorial weighted controls

The companion cover replay independently checks the integer arithmetic for every abstract blossom profile \(s\le50\), \(0\le e\le\min(2s,\binom{s}{2})\), \(0\le f\le4s-2e\), totaling 176,825 exact inequalities, including all small odd-parity boundaries. It constructs 1,101 actual simple 4-regular six-copy completions (39,630 vertices, 79,260 edges), verifying distinct edges, exact degrees and doubled private-slot cost conservation. It separately enumerates the exact weighted hitting optimum by subset dynamic programming on 1,100 small dual simple-degree-at-most-four graph stocks with arbitrary integer shared/private costs; every optimum obeys the 3/10 bound, and the K5 equal-weight example gives exactly 3/10. These independent controls are not used in place of the established b-matching polytope theorem and the analytic completion argument.
