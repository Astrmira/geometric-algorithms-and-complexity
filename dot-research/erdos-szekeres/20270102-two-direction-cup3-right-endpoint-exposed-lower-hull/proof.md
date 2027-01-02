# One-edge lower hull: exact obstruction after deleting the last x label

This develops the single-chord residual geometry using the proven internal-lower-hull theorem. It gives a strong necessary equality configuration for any counterexample in this new subfamily, and several further full sharp cases. It is not a full proof for all one-edge lower hulls.

Keep the same actual a=2,b,d<=1 sector, K>=b+2, F=M+b(K-b-2), with GP and distinct projections. Write Z for the rightmost x label. Suppose P has a single-edge global lower hull, but P0=P minus {Z} has an internal lower hull vertex W. (It is unique because the ordinary cup maximum is two edges.)

## 1. W is almost a universal anchor in the full stock

In P0, all triples beginning at W or ending at W are caps, by the opposite-side lower-cup argument from any-internal-lower-hull-sharp.md.

This remains true in the full stock. The only newly possible beginning triple has form W,s,Z with s after W in P0. If it were a cup, choose any earlier p in P0; the strict lower-hull cup p,W,s followed by it gives a forbidden four-point cup. No ending triple at W acquires Z because Z is later.

Thus W starts no ordinary cup2 anywhere in P and is non-wide. Furthermore, for any successor q of W in P0, take a predecessor p in P0. The actual lower-hull cup p,W,q must have final edge B (original C-only cup2 is prohibited and B-C is always a cap). Hence W->q is B for every successor other than possibly Z. In particular W has Bheight at least one, since W has a successor in P0.

Any K-cap in P that avoids W and ends before Z is impossible: it is wholly in P0, and there the internal-hull anchor would extend it or add a lower vertex as before. All such K-caps containing W must have W as first or last endpoint. This does not claim the same for K-caps ending at Z, which is exactly the escaping direction.

If an actual non-wide height-b label U exists, it must equal W. If W preceded U, use W's absence of any ordinary cup2 and the full B-cap at U: the first edge W->U is either B and allows a b+1 Bcap or C and gives a C-B cup, both impossible. If U preceded W, choose a successor q of W in P0. Because U has no C outgoing and is non-wide, no ordinary two-edge cup starts U. But U,W,q is an actual strict lower-hull cup in P0. Impossible. U cannot be Z since height(Z)=0. This proves the claimed uniqueness.

## 2. The only additional possible column overage is the actual h=0 column

Use the full P caprank and hybrid census, S,R,N,delta,d1,d2,f,e, as defined before, and delete all high labels plus W if low. A complete h<b column with a low match p_h in R that retains its cap cardinality b+1 can append its entire actual high column to its low avoiding prefix.

Provided its own column avoids W, the resulting K-cap avoids W. By section 1 it can only end at Z. Its top-rank endpoint has actual height h, whereas height(Z)=0. Thus the only additional uncharged possibility beyond the exact internal-lower-hull count is **h=0**.

All counting cases of the earlier internal-lower-hull theorem remain valid for columns other than this one exception. If the fullheight non-wide U is absent, e=0 and b is absent from R, leaving only d1-1 missing heights h<b. W in R removes at most one target; W in N frees one positive type; W high belongs to at most one actual high height column. The simultaneous loss budget d2 or d2+1 is unchanged, so these charges sum to at most delta. If U=W, the same three cases using its height b and the absence or presence of e give f+e<=delta once again except for the possible h=0 escape.

Consequently f+e<=delta+1. Since |P0|<=F by its internal-lower-hull theorem and |P|=|P0|+1, any strict violation must be exactly

    |P|=F+1, |P0|=F, f+e=delta+1.

The slot upper bound must be attained, so every incomplete h<b column has exactly one high-rank vacancy. The h=0 column must be complete, its low match must exist and retain an actual cap of b edges after the stated single deletion, and the h=0 column itself must avoid W. Otherwise it is one of the already charged columns, giving f+e<=delta. Its top endpoint is Z, so c(Z)=K.

In the case U absent and W high, an actual exception for W's own height is necessary too, for otherwise the charge total drops one and the bound holds. Since W has h(W)>=1 and no C outgoing except possibly to Z of height0, W cannot have a later same-height high label (such an equal non-wide B type would require a C edge). Therefore its complete column requires c(W)=K. In particular U absent and W high but not itself the top endpoint of a complete positive-height column is a fully sharp subfamily.

## 3. The actual penultimate point is forced

Under a strict violation, take the genuine h=0 cap from section 2, starting low s, ending Z, with its matching p0 and the successive high height-zero labels. Let q be the vertex immediately before Z in this concatenation. It has actual height zero and c(q)=K-1; when K=b+2, it is exactly the low R target p0.

Height zero means all its later edges, if any, are C. The prefix cap ending q has K-1 vertices and avoids W. Thus for every label t strictly after q other than W and Z, append the C-edge q->t. It gives a K-cap in P0 avoiding W, which is impossible by section 1.

If W followed q, there would be an actual label of P0 after W because W is internal to its lower hull. This gives just such a forbidden t. Hence W precedes q, and there is no label between q and Z. The penultimate x label in the full stock is precisely q, with non-wide height zero and caprank K-1.

Moreover s must precede W: if it followed W, the universal starting-cap property of W in the full P would prepend W to the K-cap ending Z. W itself was excluded from the prefix. Because s,W,q is an actual strict lower cup in P0, while s,W,Z must be a cap to avoid adding W as a new lower vertex to the K-cap, we have the strict actual slope sandwich

    slope(W,Z) < slope(s,W) < slope(W,q).

There is no claim the lower triangle to Z survives; its reversed strict sign is precisely the terminal escape.

## 4. Full sharp case U absent and W in the low maximal-cap row R

Suppose U absent and W in R. The conclusion of section 2 for a violating stock says W's actual height is positive (as section 1 already gives). No complete high column can have its same actual height: an equal non-wide B type to any later label forces a C edge, and W's only possible C successor is Z of height zero. The later ordering for a hypothetical complete column follows from its greater c and the C-edge rank increase.

Therefore deleting W removes **no matching target of a complete column**. This uses real geometry, not an assumed abstract height order.

The missing low heights h<b contribute at most d1-1, since no non-wide fullheight b exists. The positive vacancies pay at most d2 lost retained row ranks because W is in R and no N labels were deleted. The possible extra escape h=0 contributes at most one. Thus

    f <= (d1-1)+d2+1=delta, e=0,

a contradiction to any overage. So this entire subfamily is fully sharp.

## 5. All earlier B predecessors of W in a remaining violating stock must be wide

Suppose instead some earlier label a below W is non-wide. If the fullheight U exists it is W, in which case a could prepend to W's full Bcap and exceed b, impossible. Thus U must be absent and e=0.

Every point of P0 after W is above W, hence above a. Apply the actual lower-hull predecessor replacement proof within P0 (all relevant caps ending before Z lie there). Every K-cap in P0 must have W as endpoint or source. A cap starting W and ending later in P0 can replace W by a, since a is non-wide and its edge to that cap's second point is B. Add W as a strict lower cup between the replacement endpoints to get K+1 convex vertices, impossible. A cap ending before W is already impossible. Thus the only possible c=K labels of P are W and Z.

Accordingly at most two h<b columns are complete, f<=2 and e=0. If delta>=2 this suffices for the sharp count. The established complete delta0/1 theorem covers smaller deficits. Therefore no violating stock has such an earlier non-wide B predecessor a.

As a consequence, for any still-violating stock in this exposed-hull class, the B predecessors of W form an initial increasing x/y bank I of actual wide labels. To see initial contiguity, any earlier label above W followed by some predecessor a below W would give a C incoming edge to wide a, impossible. All labels in I precede and lie below every label of P0 outside I, and W is the unique minimum-y label there. The possible final Z may lie below W, but it is the sole later exception. This gives precise additional bank geometry in the single-edge residual case.

## Scope

The endpoint-exposed lower hull assumption is explicit. Nothing here asserts it holds after one deletion for every single-edge lower hull, or that the remaining equality configurations are realizable. The two lower-hull deletion anchors, the forced h=0 complete column, exact penultimate point and actual strict slope sandwich are new physical necessary conditions, and the low-R/no-fullheight case is a full sharp result. No computation, projective reorientation, or external extremal refinement is used.
