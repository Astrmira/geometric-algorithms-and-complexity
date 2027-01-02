# Full gap-pressure budget for F0 height at most two

For every three-injective-coordinate rank stock without unanimous pairs, if the F0 comparability height is at most two, its actual K palette admits an integral ordinary0-chain cover using at most Q(A,h) colors for every d gap. This strengthens the existing low-height cover theorem by an exact occupancy budget. It applies to abstract pair-consistent rank stocks as well as true no-coherent score-plane stocks.

## 1. Monotonicities and universal base

The compatible pair palette cardinality is monotone under arbitrary substock inclusion, even when restricting to a union of principal eligibility regions: keep one supplying bank fixed, replace the other using its pointwise true cumulative-rank dominance, count per opposite arc by a single rectangle, and then repeat in the other role. In particular any common-list count for designated roots cannot decrease when adding stock. This is the staircase rank monotonicity proved in the preceding F0-prepend packet.

The pair-pressure Q_{u,v}(A,h) is also substock-monotone with the restricted gap. To see this, insert the same full u×v tile marker B_0 at the chosen gap in A. On deleting any subset of A roots, the remaining marker join is exactly the analogous shifted join in the restricted gap. The total genuine pair palette cardinality of the former is uv+Q_{u,v}(A,h), and of the latter uv+Q_{u,v}(A',h'), by the previous exact formula. Pair-count monotonicity and cancellation of uv give the inequality for every u,v. Taking the minimum proves Q(A',h')<=Q(A,h).

The universal base color consists of the G loop at the global c maximum and H loop at global a minimum. These are actual critical arcs. Their d outputs/inputs are compatible: a-min root and c-max root if distinct form an ordinary0 comparison from the former to the latter, so d decreases. Their threshold rectangle contains all roots. All F0-minimal roots form an ordinary0 chain; color them base.

When F0 height <=2, the remaining nonminimal roots form an ordinary0 chain M. Any y∈M has a predecessor x in F0; on that two-point stock ordinary0 height is one and the true pair palette contains at least two colors by the strict F0-prepend Hall (or direct two-point DP). Both can be assigned to y, including the base. The same substock monotonicity then gives at least one nonbase color at y. For each color its eligible positions along M are an interval (a and c increase).

If two distinct y,v∈M share an F0 predecessor p, they have at least two common eligible colors. Indeed the pair palette of the two ordinary0-comparable roots y,v contains a universal color, and prepending p gives a strict Hall surplus and a distinct new base for both; the old color's rectangle survives via containment. Alternatively this is a direct three-point mixed-rank check. Both common colors persist in count under further enlargement.

## 2. At most three colors always suffice

Greedily cover the linearly ordered M by intervals for nonbase colors. At the first uncovered root choose a color whose eligible interval extends furthest right, and continue. The starts of distinct greedy runs have pairwise disjoint nonbase lists, since any common color would extend the earlier chosen run to the later start. We show three such starts cannot occur.

More generally suppose y1,y2,y3 are nonminimal in ordinary0 order and their pairwise common lists contain only base. They cannot share an F0 predecessor by §1. Choose predecessors p1,p2,p3. Each is private: it cannot precede any other y_j in F0, since then they would share a predecessor. The six labels are distinct (preds have height1 and y's height2). The coordinate orders are forced:
  a-order p1,y1,p2,y2,p3,y3,
  c-order y1,p1,y2,p2,y3,p3.
For example, p_i is before y_i in a and above it in c. For i<j, p_i is not a F0 predecessor of y_j, so c_{p_i}<c_{y_j}; p_j not preceding y_i and c_{p_j}>c_{y_i} forces a_{p_j}>a_{y_i}. Every point of an earlier two-point block is therefore a- and c-below every point of a later block; no unanimous pair forces its d rank above the later block. There are exactly 2^3=8 choices for internal d ordering. The native exact bank calculation verifies every such six-label order has at least two common K colors for some two y's (its literal table is archived). By common-list monotonicity this contradicts the full-stock assumption. This finite small enumeration covers all necessary coordinate patterns, not a sample. Hence at most two nonbase greedy runs cover M, and the base covers the minima. This proves actual chain usage <=3.

## 3. If Q=2, two colors suffice

Q>=height(F0) by the earlier rank-code proof. Height one is a single ordinary0 chain covered by base, cost 1. In height two, only Q=2 requires improvement over the three-color bound.

If the extremes y,v of M (earliest and latest in its increasing a,c order) share a nonbase color, the interval eligibility property gives that same color to all of M. With base for the minima we obtain two colors. If not, they have exactly one common color (base), and cannot share predecessors. Choose their private F0 predecessors p,q as above. The forced four-label order is
   a: p,y,q,v;  c: y,p,v,q.
The normalized c word is (1,0,3,2), and no unanimous pair forces the two earlier d ranks above the two later ones. The only four d words and exact common-color counts and Q gap profiles are:
   (3,2,1,0): common 2; Q=(2,3,4,3,2);
   (3,2,0,1): common 1; Q=(3,3,4,3,3);
   (2,3,1,0): common 4; Q=(4,3,3,3,4);
   (2,3,0,1): common 2; Q=(2,3,4,3,2).
These are independently obtained by the native exact mixed-rank and interface formula. By common-list monotonicity only the second pattern can occur when y,v have just one common full-stock color. That pattern has Q>=3 in *every* restricted gap. By substock monotonicity of Q, the full stock also has Q>=3, contradiction.

Thus if Q=2, all of M have one shared nonbase color. Together with §2 this proves the budget for every gap. The resulting integral cover implies the same fractional bound, so the weighted clipped inequality follows by the LP dual from the earlier packet.

The four-label pattern with common=1 in §3 illustrates genuine width-only failure even in height two: minima labels 0,2 only permit base; successors labels 1,3 each have a different nonbase color. A strict actual realization is (0,1),(3,0),(6,5),(7,3) with d=−a−c and all four determinants nonzero (native control). The exact rank certificate has F0 height2 and usage optimum3 (a 0/1 dual can also certify it). Q's third color precisely covers this local obstruction. No general height-three or arbitrary-height budget assertion is made.
