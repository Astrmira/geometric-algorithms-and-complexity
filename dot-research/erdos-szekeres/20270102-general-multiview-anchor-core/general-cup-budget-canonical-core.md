# Canonical anchor-free core at arbitrary ordinary cup width

This is a general, exact extension of the core and local-certificate results beyond the no-four-cup sector. It does not extend the special cap/convex enumerator formulas to general width.

Let a>=2 be an integer. Consider any actual planar general-position stock with distinct x coordinates and no (a+2)-point cup (maximum cup length at most a edges). Define an a-anchor to be an internal vertex of its global lower convex hull, or a left endpoint from which no a-edge cup starts, or a right endpoint at which no a-edge cup ends. Include the empty and singleton conventions as usual.

Then:
1. Removing a-anchors in any order until none remain yields a unique maximal a-anchor-free substock, the union of all a-anchor-free substocks.
2. A nonempty a-anchor-free stock is exactly one with a single lower-hull chord and an actual a-edge cup starting at the left endpoint and another ending at the right endpoint.
3. Any nonempty core contains an a-anchor-free witness on at most 2a+2 labels. A specified point belongs to the core if and only if some a-anchor-free substock containing it has at most 2a+3 labels.
4. Both constants are sharp, even for actual positive-slope stocks with a fixed small rotated cup budget: respectively b=3 and b=4, and no negative-slope edges.

## Proof of the structural characterization

An internal global lower-hull vertex v has every spanning triple p,v,q a strict cup. No a-edge cup can start at v, since prepending an earlier p using its first spanning cup would yield an (a+1)-edge cup. Similarly no a-edge cup can end at v. Consequently v remains an a-anchor in any substock retaining it: if it still has both sides in x, it lies below every spanning chord and is still an internal lower vertex; otherwise it is the appropriate endpoint, and the absence of its forbidden extremal cup persists on restriction. Endpoint a-anchors are directly hereditary for the same reason that deletion creates no cup witness.

As in the two-edge theorem, a union of a-anchor-free substocks is a-anchor-free, since an anchor at a union label would be an anchor in any member retaining it by heredity. Their union is therefore the unique maximal core. A legal deletion cannot delete any member of that core, and termination gives an anchor-free set, hence exactly the core.

The absence of internal lower vertices is precisely the one-chord lower hull, with all other labels strictly above the chord (general position). The absence of endpoint deletions is precisely the two actual prescribed extremal cup witnesses. Taking the union of these two cups gives at most 2(a+1) labels and retains both endpoint witnesses and the chord condition. It is itself a-anchor-free. Adjoining any other specified core label preserves this geometry and gives the at-most 2a+3 local witness. Conversely any anchor-free witness subset belongs to the unique maximal core.

The same exact pair-of-extremes reconstruction applies: for each ordered pair of original labels p<q, form the stock consisting of p,q and all original interior-in-x points strictly above line pq. It is a-anchor-free exactly when its two endpoints have the required a-edge cups; the union over all eligible pairs is the unique core.

## Sharp actual stocks for every a

Choose D=4(a^2+1), L=a+D. Before an optional common affine shear place two groups

    left:   (t,t^2), t=0,...,a,
    right:  (L+t,(a-t)^2), t=0,...,a.

Each is a strict cup on a+1 points. All pair slopes within the left group are in [1,2a-1], and all those in the right are in [-(2a-1),-1]. Every cross-group slope has absolute value <=a^2/D<1/4. Thus every mixed triple is strict cap. The lower hull is the horizontal chord between the first and last labels, and all others have positive height. The two prescribed a-edge cup witnesses exist, so this full 2a+2-label stock is a-anchor-free.

Optional for the second sharpness instance, insert the midpoint-gap label

    w=(a+D/2, a^2+1).

Its slopes from left labels are strictly positive and <=1/2, and its slopes to right labels are strictly negative and >=-1/2. They are strictly between the local left/right slope bands and separated in the needed order, so all mixed triples involving w are also strict cap. The horizontal lower-chord property is unchanged.

In both examples the only a-edge cups are exactly the entire two local groups: a>=2, so any cup on a+1 points spanning distinct groups or using the optional point would contain a mixed consecutive triple, which is cap. A nonempty a-anchor-free substock therefore needs those two whole witnesses. The same single group cannot serve both endpoint witnesses, since it is a strict cup with an internal lower vertex and contains no labels of any other group between its endpoints. Hence in the first example all 2a+2 labels are necessary. In the second example any core membership witness for w needs the two complete groups plus w, all 2a+3 labels. The local constants are both optimal.

To obtain genuine positive-slope signed geometry for arbitrary a, apply y->y+2a x. Every pair slope becomes strictly positive and all y projections become distinct; orientations and the one-chord lower hull are unchanged. In the first example any cap can contain at most two labels from each cup group, and four is attained since all mixed triples are cap. Thus the Bcap maximum is exactly three edges; with the extra singleton it is exactly four. Because all edges are B, these are exactly the rotated cup budgets b=3 and b=4 whichever a. The original ordinary cup maximum is a in both, and no C edges exist. Any convex polygon has upper cap and lower cup sharing endpoints, so its size is at most a+3 and a+4 respectively. These are in particular genuine zero-slack signed directional stocks K=a+b.

## Scope

The theorem is purely about canonical structure and local certificates for arbitrary cup width. For a=2, the earlier exact deletion bijection from convex subsets containing an anchor to caps after deletion relied on the lower cup having at most one internal label, and the endpoints of an anchor having no two-edge cup. At a>2 the no-a-edge-cup condition is weaker and multiple lower vertices may exist. No direct transfer of those enumerator or sharp-cardinality identities is asserted. Extending those numerical arguments to larger widths is a distinct open direction.
