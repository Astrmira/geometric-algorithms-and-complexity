# B5 single universal center over triangle-free ground: exact adjacent-run rectangle classification

**Status: proved**, a corollary of the arbitrary-rank linear-trace J+F theorem. This is an exact structural characterization with no bounded-degree, embedding or trace-rank assumption. No assertion about minimum paid price is included.

## Model

Old labels consist of a center x and a finite set A of ground labels with fixed circular boundary order; x is adjacent to every ground label in the prescribed old demand graph. The induced demand graph G on A is triangle-free. All ground-ground and center-ground demands and nondemands are exact; no old self conflicts, old transit, or direct old-old comparison wire allowed. A realization means an actual planar signed matched-pole network in the disk, with the prescribed circular order. Read the ground order linearly starting after x.

## Theorem

The prescribed instance is feasible if and only if the ground graph admits a proper two-coloring with the following property. (Equivalently, every proper two-coloring has this property.)

Break the linear order into maximal monochromatic runs R_1,...,R_k.

1. Every demanded ground edge joins two adjacent runs.
2. At each adjacent gap R_i | R_{i+1}, the edges are either empty or exactly the complete rectangle S_i × P_{i+1}, where S_i is a nonempty suffix of R_i and P_{i+1} a nonempty prefix of R_{i+1}.

Choices at different gaps are independent; the prefix and suffix in a common intermediate run may overlap arbitrarily. No further edges occur. Single colors, empty rectangles, isolated roots, disconnected graphs and repeated component color choices are allowed.

The characterization is intrinsic to the fixed old order and graph support; it does not merely describe a chosen straight-line drawing. In every arbitrary actual B5 realization, if one center x has triangle-free induced ground trace graph G[T_x], then the sub-instance restricted to that center and its traced roots satisfies the same rectangle classification, irrespective of the other centers or their overlaps, by restriction. No independent linearity assumption is required for this necessary consequence.

## 1. Preliminary facts

Use the general triangle-free linear-trace feasibility theorem from the sibling packet `b5-triangle-free-ground-linear-traces-tagged-fan-order-exact-iff`.

A single trace family is linear vacuously. Its exact conditions J and F are:
- J: any two known demanded chords with four distinct alternating endpoints require at least one compatible switched pairing. Here all old statuses are known (there is only one center).
- F: for ground edge u v, direct it from u to v along the linearly ordered ground arc avoiding x. Every root r strictly between u and v is adjacent to exactly one endpoint by J and triangle-freeness. All roots adjacent to v precede those adjacent to u, with either class possibly empty.

Necessity of J follows from ordinary physical carrier crossing, while F is the arbitrary physical rooted fan obstruction established in that theorem. We invoke its proved sufficiency only in Section 3.

For completeness, even J alone forces the ground graph to be bipartite in the single universal center model. On the linear order of all roots, define i≺j iff i precedes j and ij is a ground nonedge. If i≺j≺k but ik is an edge, xj and ik alternate and every switched pairing requires either ij or jk, both forbidden. Thus ≺ is a strict partial order. G is its incomparability graph. Triangle-freeness implies poset width at most two; a decomposition into at most two chains by Dilworth is precisely a proper two-coloring of G. This is a genuine intrinsic consequence, not an assumption.

## 2. Necessity of the adjacent-run rectangles

Take ANY proper two-coloring. Suppose demanded edge u v has u before v, and color(u)=0, color(v)=1 (labels of colors can be exchanged). A root between u and v of color 0 is not adjacent u and therefore must be adjacent v by J. Similarly any color 1 intermediate root must be adjacent u. Condition F requires the color sequence on the closed interval [u,v] to be 0...0 1...1. The two endpoint runs are thus adjacent, proving property 1.

Consider a specific adjacent pair of runs L=(u_1,...,u_a), R=(v_1,...,v_b), opposite colors. Suppose edge u_i v_j exists. Applying J with the universal center spoke x u_k for i<k≤a, we obtain u_k v_j, because u_i u_k is forbidden by coloring. Applying J with x v_l for 1≤l<j gives u_i v_l by the same argument. Thus for each i the neighbor set of u_i in R is an initial prefix of length f_i, where

0 ≤ f_1 ≤ ... ≤ f_a ≤ b.

In other words the edge set is a Ferrers board with nondecreasing row lengths.

Suppose two positive row lengths differ, f_i<f_k with i<k and f_i>0. Choose j≤f_i and f_i<l≤f_k. The four original boundary roots appear in order u_i,u_k,v_j,v_l. Known chords u_i v_j and u_k v_l alternate. Same-color switched pairing u_i u_k and v_j v_l is forbidden. The other switched pairing demands both u_i v_l and u_k v_j; the first is absent by l>f_i. This is a J contradiction. Therefore all positive f_i have the same value p. Their indices form a terminal suffix of L. The full support is exactly that suffix × the first p elements of R. An entirely zero gap is allowed. Since the proof started with an arbitrary proper coloring, every proper coloring of any feasible stock has the claimed property.

## 3. Sufficiency

Conversely suppose a proper coloring and runs with exactly the stated rectangle support are given. Ground graph is bipartite, hence triangle-free. We verify J and F on every original alternating pair of demanded chords; the one-center linear-trace theorem then supplies a physical realization.

- Two spokes share x, so they have no proper alternating crossing.
- Ground edge u∈R_i, v∈R_{i+1} versus spoke x r crosses exactly when r lies strictly between u and v in the ground order. If r belongs to R_i, it occurs after u, lies in the same suffix S_i, and rv is demanded. If r belongs to R_{i+1}, it occurs before v, lies in the same prefix P_{i+1}, and ru is demanded. This verifies compatible J. Moreover the first class occurs before the second, giving exactly F (all neighbors of v before all neighbors of u).
- Two ground edges in the same run-pair have both switched crossed-color edges, by complete rectangle support. Any proper crossing thus passes J.
- Two ground edges from consecutive gaps have form u-v and w-z, with u∈R_i, v,w∈R_{i+1}, z∈R_{i+2}. A proper crossing occurs only if w precedes v in the middle run, with order u,w,v,z. Since v is in the middle prefix for the first gap, w is also in that prefix; since w is in the middle suffix for the second gap, v is also in that suffix. Hence u-w and v-z are both demanded and give the compatible switched pairing. Equal v=w yields a shared endpoint rather than a proper crossing.
- Ground edges in gaps whose indices differ by at least two have disjoint ordered endpoint intervals and cannot alternate.

Every possible J test passes and every F test passes. The general theorem constructs an actual signed-plane representation, including all exact nondemands and no old self. This proves sufficiency independent of the choice of permissible overlaps in a middle run.

## 4. Restriction consequence for arbitrary B5

In any physical realization of a larger B5 graph, retain only old x and its ground neighbors T_x. Delete every comparison incident to any other old label, retain all hidden matching pairs and their comparisons, and remove the other old boundary labels. Any old-to-old literal path between retained labels could not transit an old label originally, so all original demands among retained labels survive. Deleting comparisons cannot create a new demand or self. The ambient boundary may be retained with ignored positions or contracted intervals vacated by deleted labels; inherited circular order is unchanged. Restriction now has exactly one universal center. If the induced graph on T_x is triangle-free, Sections 1-2 give the classification. This is a universal necessary structural restriction valid even with arbitrary nonlinearity among the original centers.

## 5. Exact independent native controls

Run `node replay.js` to reproduce `native-summary.json`.

The executable contains the prior exact rational geometry and independent physical literal BFS / rotation audit, then a separate classification checker. The classification checker does not call J,F internally. It computes actual monochromatic runs, rejects all nonadjacent-run edges, and checks every adjacent support precisely as suffix × prefix.

The exhaustive part enumerates ALL labeled ground demand supports in fixed linear order for d=0,...,6, not merely proper colorings or the generated rectangle families. It filters triangles, compares J+F against the independent rectangle rule, and for each bipartite support tests every proper two-coloring (including both choices for each connected component). Counts:

| d | all supports | triangle-free | J | J+F | full rectangle criterion | proper colorings checked | admitted colorings |
|---|---:|---:|---:|---:|---:|---:|---:|
|0|1|1|1|1|1|1|1|
|1|1|1|1|1|1|2|2|
|2|2|2|2|2|2|6|6|
|3|8|7|6|6|6|26|22|
|4|64|41|22|20|20|162|86|
|5|1024|388|88|69|69|1442|344|
|6|32768|5789|364|241|241|18306|1388|

For every admitted stock with at least three total old labels (d≥2), explicitly construct physical paid networks with actual rotation and literal BFS audit: 338 stocks, 2,231 old, 3,182 paid pairs, 30,422 physical darts, 3,261 learned old pairs, 1,124 proper crossings (904 ground-spoke, 220 ground-ground). The d=0 and d=1 states are trivial actual zero/one-pair networks; excluded from rotation replay only because that auxiliary audit expects a boundary cycle of at least three old labels.

The generated part produces 2,000 additional distinct actual stocks of d=2,...,26 by choosing arbitrary positive run lengths and independent suffix-prefix sizes, allowing zero gaps; checks J+F, the generating coloring, and an independently obtained BFS coloring, then constructs physical networks. All accepted:
- 39,398 old labels; 151,486 paid pairs; 1,143,206 audited physical darts; 66,311 learned old pairs.
- 123,524 proper crossings: 72,424 ground-spoke, 51,100 ground-ground. 1,436 stocks have proper ground-ground crossings.
- 5,080 nonempty gap rectangles, maximum area 42; at most seven runs, maximum degree 11 in these accepted controls.
- 1,702 stocks have BFS coloring different from the generating coloring. Three fixed examples expose varying gap sizes, isolates, and middle-run overlaps.

No sampled false positive or false negative. The actual theorem is Sections 1-4, not the exhaustive or generated controls. The numerical paid-pair counts describe this explicit construction; they do NOT claim optimal price.

## 6. Scope and research direction

This turns an unbounded-rank physical neighborhood into a linear chain of complete rectangles whenever the induced graph is triangle-free, with exact sufficiency for the universal-center model. The general multi-center B5 model and minimum price are separate questions. The exact one-center shape is a structural restriction that any broader price theorem or no-self characterization must respect; it is not itself a claim that arbitrary independent feasible center neighborhoods can be glued globally.
