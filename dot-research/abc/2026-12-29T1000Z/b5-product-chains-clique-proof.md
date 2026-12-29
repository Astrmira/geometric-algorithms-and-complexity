# Arbitrarily many independent monotone chains still cannot exceed 2t planar clique capacity

**Setting.** Free-placement polar networks with matched opposite physical poles, arbitrary inter-pair comparison wires, and old-to-old direct wires forbidden. Suppose the exact productive hidden sign bank factors as a Cartesian product of monotone threshold chains, with any number r of independent factors. Factor j has a_j paid variables and a_j+1 cut states, and t=sum_j a_j is the total paid budget. Factors of zero length may be ignored. This includes but is not limited to the preceding exact two-chain subclass.

**Theorem.** Every planar old clique whose hidden sign bank is such a monotone-chain product has size n<=2t, for every t>=1 and every number of factors. The proof is analytic and uses a new four-cheap-box bound independent of product dimension. The entire arbitrary-chain-product subclass attains this upper bound: for t>=2 choose two positive chain lengths summing to t and use the preceding spherical perimeter construction; for t=1 the two extreme states give K2. The bound is not claimed attainable for every fixed list of r>=3 chain lengths (all one-variable factors give the depth-one subclass and its exact ceiling eight). General non-chain sign banks remain outside this theorem.

## 1. Boxes of monotone cut states and augmented plane incidence

Write the allowed grid of threshold states as

    W = product_j {0,...,a_j}.

A nonempty old contact trace is an axis-parallel inclusive integer box B=product_j I_j, where I_j is a nonempty interval of cut indices in the j-th chain. This follows because specifying either sign of a chain variable imposes a lower or upper bound on its cut. Old clique traces are nonempty and mutually disjoint. In each coordinate interval, delete contacts except the actual strongest nontrivial lower and upper bounds, using the physical implication-antichain wire deletion result. The required contact count on that factor is

    d_j = 2 - (number of global cut endpoints contained in I_j).

So a full-axis interval needs zero contacts, a proper endpoint-anchored interval needs one, and a proper interval containing neither global endpoint needs two. The total old contact count d(B)=sum_j d_j. No extra sign dependency is placed on different coordinate factors.

By the literal implication cover theorem, each original factor's consecutive monotone comparison wires are mandatory (literal strong classes are singleton, and distinct factors have independent signs). Contract the physical matching edges and retain these chain adjacency edges together with old-to-pair contact incidence. This gives a plane augmented unsigned graph: r paths on the separate coordinate factors and the old contact spokes. Its contact-only subgraph is bipartite and simple, so for n boxes

    sum_B d(B) <= 2(n+t)-4.

It is important to keep the augmented chain paths while transforming the boxes, because they certify the planar coordinate contractions below.

## 2. Eliminate one-chain slabs

Call an old box a **slab** if exactly one of its coordinate intervals is proper and all other intervals are full-axis. Such a box is present precisely when its contact requirements act in only one monotone factor (one or two contacts). Any other disjoint box must have its interval in that factor disjoint from the slab's interval, since the slab spans all other dimensions. Remove this old label and delete all cut positions in its proper interval on that chain. All remaining boxes lie entirely within the retained cut positions of that factor; mapping those positions increasingly to a new interval of indices is a bijection on their surviving traces and preserves their disjointness. A remaining interval that avoided the slab does not have a hole: it lies on one side in this factor, so its image is still an interval. No other factor changes.

The resulting chain has a_j' equal to its retained number of cut positions minus one. If the removed slab occupied k>=1 cut positions, a_j'=a_j-k and the total parameter t decreases by k. We may simply ignore an axis reduced to one cut state and zero paid variables. The reduced box restrictions are realized in a planar **augmented unsigned contact graph** by the same threshold compression used in the two-chain proof: on the retained ordered cut positions each original chain variable is constant, or equivalent to a threshold between two consecutive retained positions. Constant endpoint coordinates are deleted; each contiguous block of original variables inducing one new threshold is contracted along the original chain adjacency edges, retaining the path between distinct blocks. Delete the old slab vertex and all its contacts, map the remaining old contacts, merge duplicates and remove redundant bounds. All operations are graph minor/subgraph operations on the augmented plane graph. The surviving traces stay exactly nonempty and disjoint under the coordinate projection. We do not assert that the physical sign-separated graph is preserved by these contractions; the necessary augmented unsigned plane model suffices for the upper bound.

If n>2t were true, removing this one slab gives

    n'-2t' = (n-1)-2(t-k) = n-2t + 2k-1 >= n-2t+1.

Thus the excess strictly increases while t decreases. Repeatedly remove available slabs; a prior compression may create a new slab, which is removed at the next step. The process cannot end with no old trace or with only one old trace and t'>=1, because the strict positive excess is preserved. If t'=0 the entire cut bank has at most one state and hence at most one disjoint nonempty trace; since some reduction was required to reach zero from t>=1, the excess has increased to at least two, a contradiction. Likewise if only one nonzero factor remains, the disjoint cut intervals number at most t'+1<=2t' for t'>=1. Alternatively with one factor every nontrivial surviving box is a slab. A box spanning the full product alone would force n'=1 by disjointness. Hence the only possible terminal core of a hypothetical counterexample is a nonempty box family in which every box has proper intervals in at least two distinct monotone factors. Its augmented contact graph is still plane, total t' still positive, and n'>2t'.

## 3. Four cheap boxes in any such proper-factor core

We now prove the dimension-independent key lemma: in a pairwise disjoint family of boxes each touching at least two factors, at most four boxes have contact count exactly two.

Every count-two box has proper intervals in exactly two distinct chain factors, each anchored at one of that factor's two global endpoints; every other factor interval is full. Describe such a box by its two-element factor support e={i,j} and the two endpoint anchor choices. If two count-two boxes have disjoint factor supports, their boxes must intersect: in each coordinate where one box is proper the other is full, and all proper intervals are nonempty. Hence the used two-element factor supports of the count-two boxes are pairwise intersecting.

The structure of a pairwise-intersecting family of distinct two-element sets is elementary: it is either a star (all supports contain one common factor) or the three edges of a triangle. Indeed choose two distinct intersecting supports {u,v},{u,w}; any support not containing u must intersect both, and hence equals {v,w}. If that third edge exists, no further distinct support can meet all three. A family with only one support is included as a degenerate star.

If two cost-two boxes on **different** factor supports share their unique factor u, their proper intervals must be disjoint in that factor, because in each other proper coordinate of one box the other is full. Their two anchored intervals must therefore anchor at opposite endpoints of u: those with the same anchor would both contain that common endpoint. This immediately bounds the number of boxes:
- One used support {u,v}: at most one box for each of its four possible anchor pairs. Any two with the same anchor pair would both contain the chosen two-factor corner, and all other axes are full. Thus at most four boxes.
- Two distinct supports of a star: their shared factor anchors must be opposite. All boxes on the first support must use the same anchor on that shared factor, opposite every box on the other support, so each support has at most two possibilities for its other anchor. Total at most four.
- Three or more distinct supports of a star: impossible. Choosing one box from each of three supports would require three pairwise opposite anchor choices in just two possible endpoints of the shared factor.
- Triangle of three supports: at every factor shared by its two incident supports, the anchor is opposite across them. Thus all boxes of a given support have its anchor fixed in both coordinates (one by each of the two other supports), so there can be at most one box per support, i.e. at most three.

This proves the four-cheap-box lemma for arbitrarily many chain factors. It depends on the special proper endpoint intervals of threshold chains and cannot be applied to arbitrary sign banks where a single contact might select more complicated trace shapes.

In the no-slab core, every box has cost at least two and all but at most four have cost at least three. Thus sum d(B)>=3n'-4. The plane contact Euler inequality preserved from the augmented graph gives sum d(B)<=2(n'+t')-4. It follows n'<=2t', contradicting the preserved excess. This completes the upper bound for every chain-product bank.

The earlier two-chain lower construction, with all boundary grid cells and the two spines placed on opposite sides of the corner contact cycle, attains n=2t for any two positive lengths. Hence the whole arbitrary-product-chain subclass has exact extremal capacity 2t, although the distribution of chain lengths matters for whether a particular product attains it.

## 4. Finite controls independent of the proof

The companion replay enumerates every pairwise-disjoint possible pair-anchor word family for r=2,...,12 factors. It uses one endpoint bit per factor: two count-two anchor boxes with different supports can be disjoint only if a shared factor has opposite anchors, as in the lemma; taking the proper intervals to be their singleton anchor endpoints makes this condition exactly the combinatorial disjointness test. It exhausts all families of such two-support words, checks pairwise-intersecting supports and their star/triangle form, and observes exact maximum four at each r. At r=12 it checks 14,630 nonempty families of 264 possible words, including 990 single-support, 11,880 two-star and 1,760 triangle families.

Separately it exhausts every disjoint integer box family in the two small three-factor cut grids with chain lengths (1,1,1) and (1,1,2), totaling 138,308 families. It independently performs the slab restriction/projection on those boxes and on another 1,000 deterministic random larger-dimensional grid packings, verifies literal interval images and disjointness, numerical excess gain, and the four-cheap-box/contact-deficit bound on every resulting no-slab core. It checks 8,018 slab reductions, 138,343 proper-factor cores and 158,613 count-two-box incidences. The actual planarity preservation is the elementary augmented chain graph minor argument of Section 2, not an empirical assumption about these finite box controls.

**Scope and significance.** This moves the exact 2t upper proof from just two chains to the entire product of arbitrarily many monotone threshold factors. It is a structural, arbitrary-budget theorem based on degree-two contact geometry and interval traces, independent of the seven-pair finite enumeration. Non-product threshold structures, branching constraints and general implication posets remain possible routes to a counterexample or a full proof and are not claimed settled.