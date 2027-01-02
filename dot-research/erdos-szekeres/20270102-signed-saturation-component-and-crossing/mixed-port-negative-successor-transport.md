# Negative-successor transport between equal-height roots and an exact switchable blocked case

Keep the signed zero-slack sector and actual Bheight h, and let v be the fixed non-wide minimum-y of the complement of the initial wide bank. There is at most one actual non-wide fullheight h=b label; if it exists, it is v (the fixed bank theorem). Write Cplus(f) for the set of actual negative-slope successors of f in x order.

Let f<z be distinct points with h(f)=h(z)=b-1 and with the actual edge f->z positive (B). Then

    Cplus(f) subset {v} union Cplus(z).                     (1)

Indeed if a C successor w of f precedes z, then w.y<f.y<z.y. It has a C predecessor f and hence is non-wide: a Bcup2 from w could be prepended by that C edge to give a forbidden four-point cup. The B edge w->z therefore prepends to every Bcap from z (otherwise w would start a Bcup2). Thus h(w)>=b, and equality forces w=v by the unique non-wide fullheight property. If instead w follows z, the same strict y inequality gives w in Cplus(z). Equality w=z is impossible because f->z is B. This proves (1) with the actual physical labels.

In particular if z has no C successor and f is mixed, Cplus(f)={v}. No wide assumption on z is needed here; the true B relation is the relevant hypothesis. This sharpens the previously recorded statement for a later nonmixed wide Bport.

A second sufficient test uses an actual K-cap source t of height b-1 with a C successor, and its actual earliest top endpoint q. As previously proved, q is the unique minimum-y of the entire x-suffix after t, and q.y<t.y. If a mixed f of h=b-1 precedes t and satisfies f.y<q.y, every C successor w of f must precede t (else it violates the suffix minimum q); it lies below t and has C predecessor f, hence the same fullheight argument gives w=v. Again Cplus(f)={v}. This uses the true endpoint q and not an assumed height property of an arbitrary top.

## A blocked component that can really be switched

Use the B-only graph and cap-clique hybrid deletion of fullheight-bport-component-switch.md. Consider any collection of components with no high fullheight root, and suppose each mixed Bport to be restored by switching has Cplus exactly {v}. Suppose also that v is a deleted label after the proposed switch, for example it is a fullheight left vertex of one of the switched components (or is the first label). Then switching all ports of the indicated components to all of their fullheight sources is valid **even when they were blocked only by those mixed Bports**.

The R-clique proof of the previous switch theorem is unchanged: any non-R edge from a newly selected fullheight source to a remaining Bport would be a B-graph edge to its own switched component. The first a0 remains. No added high root exists by hypothesis. Thus the same top-port lower-cup gate ensures at most b+1 deleted labels.

Every restored mixed Bport with Cplus={v} still has every mixed rotated b-cup hit: such a rotated cup uses its genuine single C edge f->w, necessarily w=v, and v is deleted. Mixed roots not restored remain deleted. Pure full Bcaps, non-fullheight Kcaps and fullheight Kcaps from switched components are hit as before. The statement does not allow restoring a mixed port with any other C successor unless another actual hitting argument is supplied.

This gives a direct physical endpoint replacement mechanism for some blocked components. It does not prove that all blocked components satisfy its assumptions. In particular v may itself lie in a different blocked component with mixed ports occurring after it, and that component must not be switched merely to obtain v unless it too has a valid hitting scheme.
