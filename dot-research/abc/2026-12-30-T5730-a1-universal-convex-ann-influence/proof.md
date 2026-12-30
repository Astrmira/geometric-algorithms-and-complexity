# A1: universal convex physical insertion influence domains, all degenerate selectors included

## Scope

For the canonical sharp-degree external ANN graph, T4610 defines two fixed-direction convex hull optimizations at every source x (radial clipping and Lorentz). The separate packet `A1-canonical-sharp-degree-dynamic-recourse-and-influence-balls` independently proves random-build recourse and the positive Lorentz / Slater radial influence-ball predicates. This packet closes the geometry of the **closed physical influence domain** of every selector, including zero and non-Slater radial cases. It does not claim a new degree bound, the complete time of an online update, or a ready-to-run HNSW replacement.

In particular:
- Every selector's strict-value-increase domain in original physical insertion coordinates is convex, is radially inward toward the source, and has the source on its closure.
- Its closure is an intersection of closed balls (through the source) and halfspaces (through the source), with an exact finite classification of at most TWO elementary shapes for every positive-valued selector. Positive Lorentz: one ball; positive radial with Slater: one or two balls; non-Slater positive radial: either a halfspace or a ball intersected with a halfspace. Zero selectors: convex cones.
- Outside this closed domain the canonical selection is provably unchanged. In its interior the optimal value provably increases. Same-value canonical-label changes can occur only on its boundary; singular radial boundary value increases can also occur there. Hence exact closed point reporting captures all necessary optimizer updates, while boundary cases have separate exact predicates/reoptimization.

## 1. Convex shadow and its inversion

Translate the source to x=0. Inversion of a new nonzero actual displacement y gives w=y/||y||². Old inverted convex hull W contains 0. For each selector let Q be its strict superlevel target set, i.e.

- Radial: Q={p∈C_z:z·p>h}, where C_z={p:z·p≥c||p||}, 0<c<1, and h is the old maximum z·p.
- Lorentz: Q={p in the closed forward Lorentz cone:F_z(p)>v}, v the old maximum F_z.

In both cases Q is convex with nonempty ordinary interior, W∩Q is empty, and the objective is positive homogeneous. For Lorentz, convexity follows either by concavity of F_z on its forward cone (reverse Lorentz Cauchy) or by the equivalent second-order cone inequality of the superlevel set. Inserting w strictly increases the optimal value iff conv(W∪{w}) meets Q. The full set I of such inverted insertions therefore has the exact form

             I={ (1+a)q−a p : q∈Q, p∈W, a≥0 }.                 (1)

Indeed any improving point in the new hull is (1−t)p+t w, where t>0 (it cannot be in old W alone); solve for w with a=(1−t)/t. Conversely every representation (1) gives such a new feasible improving point. I is convex: a convex combination of two such representations has a weighted average a≥0, a convexly averaged q with weights proportional to the factors 1+a_i, and, if a>0, a convexly averaged p with weights proportional to the a_i; for a=0 the p term disappears. I contains Q, is full-dimensional, and is disjoint from W including 0. It is radially outward-closed: if w∈I and s≥1, then conv(W∪{sw}) contains w because 0∈W, so sw∈I.

Let J={y≠0:y/||y||²∈I} be the true physical strict-value-increase region. Then J is radially inward towards 0 and has 0 in its closure. More importantly J is convex. For y1,y2∈J and y=(1−t)y1+t y2, it is impossible to have y=0 when t is strictly between 0 and 1, because this would make their inversions opposite on a line and I convex would contain 0. For y≠0,

    y/||y||² = [(1−t)||y1||²/||y||²] w1 + [t||y2||²/||y||²] w2.

The two coefficients are nonnegative and sum to at least one by convexity of squared norm. Normalize to a convex combination in I, then scale outward by their sum. This proves y∈J.

This simple argument applies to any convex strict-superlevel target set disjoint from a hull containing 0; no smoothness, tie-free geometry, or strict feasibility is needed. All projective ratios are explicit Euclidean inversion quantities.

## 2. Exact closed influence region via all separators

For a nonzero vector g define H(g)=max_{p∈W}g·p (≥0), α(g)=inf_{q∈Q}g·q (possibly −∞). From (1),

    inf_{w∈I}g·w = α(g) if α(g)≥H(g),
                       −∞ otherwise.

If α≥H, every expression (1) is at least α and its inf is already approached with a=0. If α<H, choose a q with scalar product below a maximizing p∈W and let a→∞. Consequently the separating-halfspace description of the closed convex set closure(I) is precisely

    closure(I) = ⋂_{g: α(g)≥H(g)} {w:g·w≥α(g)}.

Every finite offset here is nonnegative. By the inversion homeomorphism off 0, and 0∈closure(J), this gives a true description on the entire physical displacement space:

    closure(J) = ⋂_{g: α(g)≥H(g)} {y:g·y≥α(g)||y||²}.           (2)

If α>0 each constraint is a closed ball through the source with centre g/(2α) and radius ||g||/(2α); if α=0 it is a closed halfspace through source. The vector g=0 is vacuous. In actual coordinates untranslate by x everywhere. In particular no inverse image of a generic convex set was silently assumed convex; that fact required the radial outward property in §1 and the nonnegative offsets in (2).

J has ordinary interior since inversion of the nonempty open part of Q lies in J, and for any full-dimensional convex set, int(closure J)=int J (e.g. approximate the vertices of a simplex strictly surrounding a point of int closure by points of J). Thus every point strictly inside the closed influence domain truly increases value; membership solely on its boundary must be treated separately. Formula (2) is a closed reporting certificate, not an assertion that each boundary point strictly improves.

## 3. Finite shapes for every positive selector

When the old value is positive and an old optimizer is q, positive homogeneity gives q∈closure Q. Any separator g with α≥H therefore satisfies α=g·q=H. Thus g is a minimum-side supporting normal of the closed target superlevel set at q, and a maximum-side supporting normal of W there. The following explicit local normal-cone descriptions yield a finite set of physical shapes.

### Lorentz positive value

At its positive q, the forward cone is locally open and F_z differentiable with gradient proportional to J_z q, where J_z=2zz^T−I. (Do not confuse this matrix with the physical set J.) Smoothness at timelike q and Euler homogeneity imply the minimum-support normals of closure Q form exactly the positive ray of g=J_z q. This also follows from reverse Lorentz Cauchy. The old optimality gradient supports W there. Thus (2) is exactly the single closed influence ball
    g·y≥(g·q)||y||².
The strict-value domain is its open interior, as already independently proved. There can be a representation-only change on the spherical boundary, despite unique optimum q.

### Radial positive value, interior clipping point

At a radial optimizer q with φ(q)=z·q−c||q||>0, the cone constraint is locally inactive. All minimum-support normals of closure Q are nonnegative multiples of z; z supports W by first-order optimality. Formula (2) gives the single closed ball z·y≥h||y||². Its open interior is the strict increase region.

### Radial positive value, cone-boundary optimizer

Now φ(q)=0, h=z·q>0, and put η=∇φ(q)=z−c q/||q||. Then η·q=0, η·z=1−c²>0, and z and η are linearly independent because 0<c<1. The closed superlevel target is K={p∈C_z:z·p≥h}. Its minimum-support normals at q are exactly

                   g=a z+b η,  a,b≥0, not both zero.         (3)

Proof: every direction v with z·v>0 and η·v>0 gives feasible q+εv for small positive ε; the direction z is strict for both, so the closure of these directions is precisely their two-inequality tangent cone. A minimum-support normal has nonnegative scalar product with every such direction, hence belongs to the dual cone generated by z,η (elementary finite-dimensional linear separation). Conversely for any p∈K, z·(p−q)≥0 and, by concavity, η·(p−q)≥φ(p)≥0, proving every nonnegative combination is a valid minimum-support normal. Its offset is g·q=a h.

For a>0 normalize to g=z+uη, with u=b/a≥0. Its condition of supporting W is exactly

                   M={u≥0: (z+uη)·(p−q)≤0 for all p∈W}.

This interval is identified by finitely many linear scalar constraints at old hull vertices. The a=0 case contributes a possible halfspace η·y≥0 exactly when η supports W at q.

*If W has strict cone feasibility* (some old p with φ(p)>0), then η·p>0, so a=0 is impossible. The separator set is nonempty because W and I are disjoint convex sets, I has nonempty interior, and 0∈W is not in I; weak separation applies. Their closures may meet (in particular at q), so no strict separation is asserted. Equivalently this follows from ordinary strict-feasibility convex multipliers. Thus M is nonempty compact interval [u_-,u_+], bounded above by that strictly feasible old p. Formula (2) over u in the interval reduces exactly to both endpoint inequalities
    (z+u_-η)·y≥h||y||²,   (z+u_+η)·y≥h||y||².
These are the two closed balls of the earlier packet.

*If W has NO strict cone feasibility*, every point of W satisfies η·p≤0, else a small segment from q to p enters C strictly. So a=0 is a valid separator and η·y≥0 always appears.

- If M is empty, this is the only separator ray from (3): the closed influence domain is exactly the entire closed halfspace η·y≥0. Interior η·y>0 strictly increases the value, exterior η·y<0 cannot change the selector.
- Otherwise M=[u_-,∞), because coefficients η·(p−q)≤0 impose only lower bounds or vacuous constraints. The intersection of the ball inequalities over this ray is exactly one ball plus the halfspace:
    (z+u_-η)·y≥h||y||²,   η·y≥0.
Both strict gives interior, failure of either gives exterior. No unbounded list of balls is required.

On the tangent halfspace boundary η·y=0 in the non-Slater cases, genuine strict increases can occur or fail; do not substitute the earlier Slater strict-endpoint test here. The enlarged hull remains in the support tangent plane and C intersects it along the old boundary ray only, so a direct exact radial-ray clipping LP decides that boundary value (or recompute the selection). This is a finite closed reporting shape for **all** positive selectors, extending the preceding packet which left some non-Slater cases to direct search.

## 4. Zero selectors are closed convex influence cones

For radial Q, write p=t v normalized by z·v=1. Since C_z is homogeneous, its normalized slice is v=z+u with u⊥z and ||u||≤sqrt(c^{-2}−1), and Q requires t>h. Therefore when

    σ(g)=g·z−sqrt(c^{-2}−1)||g−(g·z)z||,

α(g)=hσ(g) if σ≥0, and −∞ if σ<0. In particular when h=0, all finite valid offsets are zero and the closed influence region consists solely of halfspaces through source, with normals satisfying σ(g)≥0 and H(g)≤0. It is a genuine convex cone; strict value-increase may include some boundary rays, determined by the exact feasibility of a nonnegative combination in C with z·p=1. This is because Q includes its radial sides even at positive objective.

For zero Lorentz, since Q is the open forward timelike cone, α(g)=0 exactly on the dual closed Lorentz cone (and −∞ otherwise), and H(g)≤0 is the old separator condition. Again the closed physical influence region is a convex cone. Its interior is exactly the strict activation domain, because Q and the shadow I are open. A convenient normalized separator stock from the previous packet is D0={g:z·g=1, ||g||≤sqrt2, g·p≤0 for every old inverted vertex}; compact and nonempty. The signs of min_{g∈D0}g·y classify interior (positive), boundary (zero), and exterior (negative). For zero radial same normalization is possible since σ≥0 with nonzero g forces z·g>0, and its corresponding dual slice is compact. These cone shape tests may involve many old support inequalities: the result is geometric, not constant representation complexity for zero selectors.

## 5. Canonical basis-only changes are confined to the boundary

Use the fixed-order canonical basis of the preceding recourse packet. If adding a distinct new label changes the selection, its new selected support contains the label. If its optimal value stays the same and is positive, choose a new optimum q' represented by that selected support. Its coefficient t on the new w is strictly positive: otherwise a smaller support omitting it would be available, contradicting the canonical minimum cardinality rule. Change just the proposed insertion from w to w+ε q'/t for small ε>0, keeping other representation weights fixed. The represented point becomes (1+ε)q', feasible in the new hull and in the homogeneous constraint cone, with strictly larger objective. Thus w is in closure(I) and the original physical y is in closure(J). It was not a strict improvement, hence lies on the boundary by §1–2. If both old and new value are zero, the canonical empty list is unchanged. Thus all changes lie within the closed shape. In particular there is no missed tie-only update outside the closed influence domain.

## 6. Consequence for an implementable index, without a time guarantee

For every nonzero-valued selection, maintain the above one/two elementary physical shapes. Insertion of a site y can point-report all closed shapes containing y (for intersections filter both components). Reported interior selections necessarily change value; reported boundary selections have the exact algebraic tests or canonical reoptimization described above. Selections outside are guaranteed unchanged. Zero selectors can be stored with their dual-cone predicates. Deletion continues to use inverse support membership, requiring exactly the affected selectors. The earlier random-order expected number of genuine changes and edge recourse is unchanged, but reported boundary candidates can exceed actual recourse. No claim of a particular worst-case point-stabbing data structure, numerical throughput, or full insertion time is made; zero-cone representations, high-dimensional range searching and reoptimization remain engineering work. Outward conservative arithmetic or toleranced closed tests can avoid missing necessary updates.

## 7. Independent exact controls

The verifier combines four actual rational planar stock banks with six rational unit directions, using c=4/5 as a testing wedge. It independently optimizes every subset as in the earlier packet, then classifies all 33,408 actual insertion transitions by *exact closed* influence signs, including 10,013 zero Lorentz, 10,201 zero radial, and 386 positive non-Slater radial (nonempty multiplier ray). Each exterior prediction is checked unchanged, each interior prediction strictly increased, and every tied-value basis change lies on the shape boundary. In addition, for every pair of independently verified strict physical insertion candidates on an old subset, the replay inserts their midpoint in a separate copy and reoptimizes; likewise it inserts half of every improving displacement towards source. These test all actual combinations in these finite banks, not synthetic dot values. Results: 26,345 exterior, 6,482 interior, 581 boundary cases; 141 strict boundary increases, 64 boundary basis-only changes. 3,093 midpoint strictness tests and 6,623 strictly closer actual displacement tests pass.

An additional exact 3D physical control exercises the **empty non-Slater multiplier interval**, impossible in this planar wedge geometry. At x=0, z=e_x, c=4/5, old inverted hull is conv(0,q,p) with q=(4,3,0), p=(8,6,1). Both lie on η=(9,-12,0)/25's support plane; only combinations with no positive coefficient of p lie in the cone (the third coordinate otherwise positive). Thus q is the optimizer with h=4, but no finite multiplier can support p, whose first coordinate is 8 while η·p=0. The predicted closed shape is the halfspace η·y≥0. Inverted w=(1,0,0) is inside and the explicit feasible convex combination (25/4,9/2,3/4) of p,w certifies strict improvement. Inverted w=(1,1,0) lies outside and cannot change. Boundary w=(8,6,-1) gives feasible midpoint (8,6,0) with strict increase; boundary w=(2,3/2,0) is on the shorter old ray and leaves the value unchanged, since all feasible combinations remain along the old ray with first coordinate≤4. Every actual original site is w/||w||² or q,p similarly, recorded as rational values in the data. This exhibits both possible outcomes on a genuine singular boundary and the necessity of the closed rather than indiscriminately strict classifier.

Final independent replay: {"asserts":262912,"banks":4,"selectors":22004,"optimizerTransitions":33408,"changed":6687,"Lpos":6691,"LposInc":1700,"LposTie":76,"LbasisTie":26,"Lzero":10013,"LzeroActivate":1826,"RSlater":6117,"RSlaterStrict":1165,"RSlaterTie":92,"RbasisTie":38,"RnonSlater":386,"RnonSlaterNeg":184,"RnonSlaterPos":172,"physicalBalls":28414,"doubleBall":1120,"recourseIdentities":316,"closedOutside":26345,"closedBoundary":581,"closedInside":6482,"closedLzero":10013,"closedRzero":10201,"closedRnonSlaterEmpty":0,"closedRnonSlaterRay":386,"closedBoundaryInc":141,"closedBoundaryBasis":64,"convexityTests":3093,"closerTests":6623}. Analytic proof yields arbitrary fixed dimension; the controls specifically exercise all selector classes and physical invariances, not a full HNSW performance claim.
