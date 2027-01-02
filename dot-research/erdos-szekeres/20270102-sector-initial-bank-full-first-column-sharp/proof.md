# Arbitrary initial B bank with a full first incoming-rank chain: elementary sharp bound

This is another partial extension of the actual a=2,b,d<=1 sharp sector theorem. It handles any number of initial wide labels if the remaining stock has peak/valley geometry and, after its global minimum is removed, the first incoming B-rank column is completely occupied. It is not a complete unrestricted arbitrary-b proof.

## Hypotheses and statement

Let P satisfy the usual actual sector conditions (no four-point ordinary cup, rotated cup length <=b, C-only cup length <=1, no convex-position subset of size K+1), with distinct x/y projections, b>=2, K>=b+2. Suppose P contains an initial bank I of r>=1 labels, all before and strictly below all the remaining labels P' in both coordinates, and such that I is itself increasing in both coordinates. Suppose P' has no B-only cup of length 2. We impose no extra restriction on B triangles of I.

Write v for the global minimum y label of P' and T=P' minus {v}. Assume T contains exactly K-1 labels of incoming B-chain rank t=1 (i.e. no B predecessor within T). Then

    |P| <= F = binomial(b+2,2)+b(K-b-2)
              = 1+bK-b(b+1)/2.

The initial-bank assumption is satisfied by a prefix of simultaneous x/y minima in the successive remainder. The weaker no-B-cup2 condition on P' suffices, even if bank labels are not all wide.

## 1. Rank grid and contradiction regime

In P', every B-B and C-C turn is a cap. The non-wide-minimum deletion argument (arbitrary-b-nonwide-min-sharp.md, section 1) implies T has maximum ordinary cap size K-1 and maximum B-cap length b-1.

For every T label define t as maximum number of vertices of an all-B chain ending there, and c as maximum number of vertices of an ordinary cap ending there. Exactly as in arbitrary-b-core-sharp.md, the pairs (t,c) are injective in

    1<=t<=b,     t<=c<=K-1.

Let delta be the total number of missing pairs. Thus |T|=F-1-delta. Let delta_top be the number of missing pairs in row c=K-1. If |P|>F, then r+1+|T|>F, so

    delta < r.                                            (1)

Let p_1,...,p_{K-1} be the T labels with t=1 in increasing x-order. (They have no B predecessor, so are C-related, strict descending caps.) By the complete-column hypothesis their c ranks are 1,...,K-1, respectively. Write w=p_{K-1}, q=p_{K-2}. The label w is the unique global minimum y of T, since every prefix minimum has t=1 and the last such label is the global minimum.

## 2. The bank is forced to be an actual B cap

For any I label a, the chain a,p_1,...,p_{K-1} is a cap: a -> p_1 is B and all remaining edges are C. It has K vertices.

For any earlier/later pair a,a' of I, both B-related, the triangle a,a',w must be a cap. Otherwise this is a lower cup with common endpoints a,w, which together with that upper cap would give K+1 convex-position vertices.

On the other hand a,a',p_1 must be a cup: if it were a cap, then a,a',p_1,...,p_{K-1} would be a cap of K+1 points. Thus every such triple with last label p_1 is a cup.

It follows that every triple inside I is a cap. Indeed if I contained a cup triple a,b,d, then b,d,p_1 is also a cup by the preceding fact, so a,b,d,p_1 is a forbidden four-point cup. Since all I edges are B, I is a B-only cap, including the cases r<=2.

## 3. The exchanged cap forces I,v,w cap turns in original coordinates

Exchange axes (x,y) to (y,x). The t=1 chain reverses x-order, but its C-only caps remain caps because determinant sign and chain order both reverse. Its first label is w. The point v is the global minimum new x of P', so prepend v to the exchanged C cap w,...,p_1. The edge v->w may be B or C in exchanged coordinates; either followed by C yields a cap turn. We have an actual exchanged K-cap v,w,...,p_1.

Every I label a precedes v in exchanged coordinates by a B edge. If v.x>w.x originally, then v->w is C in the exchanged coordinates, making a,v,w a cap turn there. It would yield K+1 convex-position vertices. Consequently v.x<w.x originally, so v->w is B in both observations.

For every a in I, the exchanged turn a,v,w must be cup to avoid extending the K-cap. Because these three labels are B-increasing in both coordinate orders, exchanging axes reverses the turn. Therefore

    a,v,w is an original B-cap turn for every a in I.       (2)

## 4. The only possible deficit is exactly r-1 in the top row

The T row c=K-1 contains b-delta_top labels, including w with t=1. Every two labels in the row are B (a C-edge would strictly increase c). Their order strictly increases t, hence w is first, and all turns are B caps. Denote its B-cap chain starting at w by w,z_1,...,z_l, where l=b-delta_top-1.

If l>=1, v,w,z_1 is a cap because v is non-wide in P'. By (2), slope(a,v)>slope(v,w)>slope(w,z_1) for every a in I. The slope a->w is a strict positive-x weighted average of slopes a->v and v->w, so slope(a,w)>slope(w,z_1). Thus a,w,z_1 is a cap. When l=0 no such turn is needed.

We have seen that I is a B cap and the turn from its final two vertices into w is a cap, from the convexity argument of section 2 (for r=1 there is no such turn). Therefore concatenation of the whole I and the row beginning w is an actual B cap, of length

    r + l = r+b-delta_top-1 <= b.

Thus r<=delta_top+1. In conjunction with (1) and delta_top<=delta, this forces

    delta=delta_top=r-1.                                   (3)

All missing cells lie in the top row. If r=1, equation (3) means l=b-1. By (2) and the fact v,w,z_1 is cap, the actual chain a,v,w,z_1,...,z_l has B-cap length b+1. Contradiction. Hence r>=2.

Let a,a' be the last two I labels. If a,a',v were a cap, the entire I could be followed by v, then w and its row: the joining turns are caps by (2) and the non-wide v. This B cap would have length r+1+l=b+1 by (3). Therefore

    a,a',v is an ordinary B cup.                           (4)

## 5. The penultimate full row gives a forbidden four-point cup

We already know v.x<w.x. Suppose q.x<v.x (q is the penultimate t=1 label). The chain

    a,p_1,...,q,v

is a cap. Its first edge is B and subsequent edges C, including q->v because v is lower than all of T. It has 1+(K-2)+1=K vertices. The cup a,a',v from (4) has the same endpoints and a distinct internal vertex, so their union is a convex (K+1)-gon. Contradiction.

Thus v.x<q.x, and v->q is B. By (3), row c=K-2 is completely occupied. Since K-2>=b, it contains b points of t=1,...,b, begins at q, and is a B cap of length b-1. Prepend v, which has no B-only cup of length 2 in P', obtaining a B cap of length b. The original B-turn a',v,q must be a cup: if cap, it extends this B cap to length b+1. Therefore

    a,a',v,q

is an ordinary B-only four-point cup, using (4) and this last cup turn. This violates the original cup budget 2.

We have contradicted every |P|>F under the stated hypotheses.

## Scope

The complete t=1 column hypothesis was used to create an actual K-cap from each initial label, and an exchanged K-cap from v. Neither condition follows merely from rank injection when that column has holes. This proof does not assert the same compensation for arbitrary hidden t=1 vacancies, for wide labels interspersed throughout P', or for the overall full a=2,b sector. It is a rigorous sharp result for a substantially larger family than a single-wide label, and explains an exact geometric mechanism that pays all initial bank labels from genuine cap-rank vacancies when t=1 is full.
