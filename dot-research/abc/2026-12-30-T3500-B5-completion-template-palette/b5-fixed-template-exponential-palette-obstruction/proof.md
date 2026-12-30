# Exponential fixed-geometry template palette obstruction in circular B5

## Setting and theorem

A **template** is one fixed complete-terminal proper pseudosegment arrangement on n cyclically ordered old roots. Each demand arc is obtained by restricting this template to its two designated terminal roots; every pair with alternating endpoints has exactly one crossing and otherwise interiors are disjoint. For a particular demand graph H we discard all nondemand arcs. At every remaining crossing we are free to choose either signed switch orientation, split it into a matched physical pole pair, and use the resulting signed route construction: an oriented demand arc enters one pole of the pair, crosses the matching edge, and exits the complementary pole, with comparator connections to consecutive pairs along its path. Private pairs can represent uncrossed demanded arcs. The full signed propagation must have no unary and must realize exactly H. Only the geometry/order of the template is fixed, not switch bits. Hidden pairs/actual geometry not based on a fixed template may of course be redesigned for each H.

The preceding completion theorem proves this class of full templates is sufficient in principle for every realizable H. But for n≥6, any palette of templates that supports every realizable H in this manner must contain at least

  2^{floor(n/6)}

distinct templates. This is true already for disjoint unions of realizable complete tripartite graphs K_{2,2,2} on consecutive blocks of six old terminals, with any leftover terminals isolated. For this entire particular family the bound is exact: the completion theorem yields a separate full template per graph. The lower bound holds even for unrestricted topological templates, and hence also for any straight-chord templates, whenever the latter are sufficient for a considered family. It also holds if extra comparator wiring is allowed alongside the fixed-template route implementation, since adding wiring cannot remove the forced conflicts below.

This is a geometry/template obstruction only. It is not a lower bound on the paid pairs of an individually realized graph, and not a statement that its arbitrary physical realization is unavailable.

## Two opposite six-terminal patterns

Take six roots cyclically 0,1,2,3,4,5. Define

  H_0 = K_6 minus {05,12,34};
  H_1 = K_6 minus {01,23,45}.

They are complete tripartite graphs of three two-element independent color classes, each class occurring in one contiguous circular block. They are feasible in the original signed no-old-old physical model by the preceding all-size tripartite circular theorem. The independent exact base replay provided here also constructs them directly, without relying on that theorem: for H_1 take rational convex points (4^i,16^i), i=0,...,5. For H_0 rotate those coordinates by one label, namely point i is the old point (4^{i+1 mod 6},16^{i+1 mod 6}). These six points have strict convex cyclic hull; the rotation preserves cyclic order. For each graph retain the demanded chords, calculate their intersection order exactly by integer determinants, choose the crossing switch orientation required by its missing matching edges, and build the actual 18-paid-pair subdivision (15 crossing pairs and three uncrossed private pairs). The replay checks integer crossings, absence of triple crossings, actual local paired-pole rotations and Euler with a marked spacer rim, all 15 old root pairs and all six no-unary propagations for each positive. It also verifies each graph on the opposite geometry has no exact switch assignment. These positive examples do not claim a minimal paid price; only existence matters.

Let three demanded diameter arcs be

  d_0=(0,3), d_1=(1,4), d_2=(2,5),

oriented from smaller to larger root. Each intersects the other two exactly once in a template. At a crossing between paths a→b and c→d, if the two entering literals agree (same sign), the forced cross conflicts are a–d and c–b. If they disagree (opposite signs), the forced conflicts are a–c and b–d. These are necessary because the original endpoints force their respective entering or exiting poles at that physical crossing. This uses only propagation along their own route, with matching and consecutive comparator edges.

In both H_0 and H_1, the d_0–d_1 crossing is forced to use the same-sign entering choice. For H_0 the opposite choice would force 3–4, a nonedge; for H_1 it would force 0–1, a nonedge. Their allowed same-sign cross edges 0–4 and 1–3 belong to both demand graphs. Similarly in both graphs the d_0–d_2 crossing is forced to use the opposite-sign entering choice: the same-sign choice would force 0–5 in H_0 or 2–3 in H_1. Its allowed opposite-sign cross edges 0–2 and 3–5 belong to both.

Orient d_0 0→3 and let p_1 be its entering literal at the d_0–d_1 crossing, p_2 its entering literal at the d_0–d_2 crossing. Then root 1 forces p_1, root 4 forces its mate; root 5 forces p_2, root 2 forces its mate. Along d_0, if p_1's crossing occurs before p_2's crossing, propagation contains p_1→p_2 (possibly through intermediate crossings). Hence root 1 forces p_2 and conflicts with root 2. This is forbidden in H_0. H_0 therefore requires d_2 before d_1 along d_0. If p_2 occurs first, propagation contains p_2→p_1; then root 5 forces p_1 and conflicts with root 4. This is forbidden in H_1. H_1 requires d_1 before d_2. These two feasible fixed-rim graphs have mutually exclusive geometry order requirements.

No further crossings or switch choices can suppress this direct path implication. In particular, the proof does not assume a particular straight placement, a convex chord crosspoint order outside the three specified arcs, or any absence of additional comparator connections.

## Amplification by independent boundary blocks

Partition the first 6r old terminals into r consecutive disjoint circular blocks of size six, r=floor(n/6), and let the rest be isolated. For each binary word β∈{0,1}^r, let H_β be the disjoint union of the appropriately relabeled H_{β_i} on the i-th block.

All H_β are realizable. For every block its six-root physical stock can be embedded in a disk-like cap meeting the outer rim in a small arc containing precisely those six roots. Choose the caps with disjoint interiors and boundaries except potentially unused exterior boundary; since the blocks are consecutive their separating crosscuts can be taken disjoint, for example in a convex disk by placing a curve between the first and last old root of each block along a narrow neighborhood of their containing rim interval. The cap is a closed Jordan disk and the local cyclic order of its old roots agrees with the original. An orientation-preserving homeomorphism transfers the given six-root plane stock into this cap, leaving all its hidden vertices in the cap interior. The signed components from different blocks are disjoint, so there are no cross-block conflicts. Unused roots are isolated.

Each template has one binary choice for the relative three-diameter crossing order in each block, independent of which demanded arcs are later selected; additional auxiliary arcs can lie between but cannot reverse the two relevant crossing positions. The block argument shows that if it supports H_β then the entire vector of these bits is exactly β (with the fixed conventions above). Hence no one template supports two distinct H_β. There are 2^r realizable graphs in this family. This proves the palette lower bound. Conversely apply the completion theorem to each disjoint union of the positive six-root demand arc arrangements, giving a full pseudosegment template for each H_β; the original positive sign assignment remains exact when all nondemand curves are removed. Therefore the lower bound is exact for this particular family of graphs.

## Exact controls

The accompanying base replay gives both explicit rational complete six-root chord orders, full signed physical edge/rotation/witness data and the exact projection for each. There are 15 crossings and three private pairs in each positive. All 15 demanded/non-demanded pair checks per stock and 300 total physical darts are checked. Only one orientation assignment per geometry is allowed by the crossing-edge conditions in this six-root case, so the opposite geometry failures are exact, not budget cutoffs. The analytic three-diameter implication above is the actual general obstruction independently of the replay.

The preceding independent completion control further checks both individual six-root templates and all four two-block 12-root full templates by actual face cuts, fixing the intended geometry of the demanded arcs using exact rational intersection orders, then adding every missing/interblock curve. It verifies all final local three-diameter order bits (10 checks), every old-route order preservation event, and every physical crossing rotation. The exact general lower does not rely on finite testing.

### Optional explicit universal chord baseline

There is a particularly clean deterministic convex arrangement that illustrates why the fixed-template premise matters. For all n, put terminal i at (x_i,x_i²) with x_i=4^i. Consider a chord P=(a,b), oriented increasing, and any crossing neighbor with one endpoint x indexed strictly between a,b and another outside endpoint. All left-type crossings Q=(c,d), c<a<d<b, occur before all right-type Q=(c,d), a<c<b<d. Indeed the left intersection abscissa is

  X_Q=x_a+(x_a−x_c)(x_d−x_a)/(x_a+x_b−x_c−x_d),

so 0<X_Q−x_a≤x_a/(4−1), hence X_Q<x_{a+1}; the right intersection abscissa is

  X_Q=x_c+(x_c−x_a)(x_b−x_c)/(x_c+x_d−x_a−x_b),

hence X_Q≥x_c≥x_{a+1} and X_Q<x_{c+1}. Inside the left type, distinct internal indices d are in increasing order: bounding the ratio of the lower bound for the larger d to the upper bound for the smaller d gives 4(1−1/4)^3/(1+1/4)=27/20>1. At equal d, the expression increases with x_a−x_c, so c decreasing. Inside the right type, distinct c are increasing by their disjoint intervals; at equal c, d decreasing because the denominator increases with d. Thus all left neighbors sorted by internal d increasing then outer c decreasing, then all right neighbors sorted by internal c increasing then outer d decreasing, gives every crossing order strictly, with no triple crossing. For three mutually alternating arcs, each order of the other two neighbors is increasing in the lexicographic edge index. This deterministic geometry, though valid for every possible crossing graph, cannot support H_0, even at six roots; it supports H_1. No single universal chord arrangement suffices, however large or carefully spaced its coordinates.
