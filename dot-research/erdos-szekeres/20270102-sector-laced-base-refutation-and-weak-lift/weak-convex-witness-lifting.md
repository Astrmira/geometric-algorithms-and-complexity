# A weak convex witness that does lift under last-height deletion

This is a rigorous fragment of a possible replacement for the disproved strengthened B-laced existence induction. It concerns actual convex K-gons in the smaller stock, rather than assuming all excess yields B-laced pairs.

Keep P an actual sector with true convex maximum <=K, and assume no non-wide height-b label in its top c=K row. Let Delta be the last non-wide label of each actual height h<b, if the class is nonempty. Then P'=P minus Delta has ordinary cap maximum K-1 (every original Kcap endpoint was removed, or could append a later same-height C edge). Suppose K>=b+2.

Any convex K-gon in P' must consist of an upper ordinary cap C of K-1 vertices from s to q and a strict lower cup s,w,q with precisely one internal lower vertex w. (If it had no lower vertex it would be a prohibited K-cap in P'; if it had more than one it would contain a four-point cup.) Its original endpoint q has c_P>=K-1 and is non-wide, including the c=b+1 boundary. Assume its actual Bheight h<b. Since q is retained, append its deleted last same-height non-wide label z_h by the actual C edge. This is a true K-cap from s to z_h, and z_h is an original top label. Its Bheight is h.

We prove two exact lifting mechanisms for a C-B lower cup, meaning s->w is C and w->q is B.

## 1. Lower vertex height represented in the original top row

The C-edge entering w implies w is non-wide in P (or it could prepend to its Bcup2). As w->q is B, non-wide w can prepend to q's Bcap, so its exact height g satisfies g>=h+1.

Suppose the original top c=K row contains a label z_g of height g. This label is unique. It must strictly follow w in x: w->z_g is C because equal non-wide B ideals force C, and an edge from top z_g to w would increase original c(w) beyond K. Thus

    y(z_g)<y(w)<y(s).

Because the full top row is B and decreasing in height, z_g precedes z_h and lies below it.

The point z_g cannot precede s, since then its edge into s is B (top no C outgoing), and its non-wide status lets it prepend to the restored K-cap, making K+1. It cannot equal s either: s is the source of a K-cap and therefore not a top label by the touching lemma. Consequently

    s < z_g < z_h,

and their triangle is the strict C-B cup. Add z_g to the restored K-cap (or contradict its strict cap subsequence if already present). This gives a convex K+1 contradiction.

So in any would-be failing deletion induction, **every C-B lower vertex of a smaller convex K-gon whose upper endpoint has h<b must have its true height g missing from the original top row**. This is a precise restriction on bad lower witnesses, not a statement about B-B lower cups.

## 2. Later last-label lower shift

Even if height g of w is absent from the original top row, let z_g be its deleted last non-wide class label; g<b is assumed for this part. Then w<z_g, sameheight forces C, so y(z_g)<y(w)<y(s). Suppose additionally z_g occurs after q in x.

It must precede z_h. Indeed if it followed z_h, since z_h is non-wide of smaller height it cannot have a B edge to z_g (otherwise its Bcap would prepend z_g's and exceed its own height). The C edge from top z_h to z_g is also impossible by cap rank.

If z_g->z_h were C, then q->z_g is also C: q non-wide of smaller height h cannot be B-related as an earlier point to z_g of larger height g. Appending q,z_g,z_h by two C edges to the original K-1 cap C would yield a forbidden K+1 cap. Hence z_g->z_h is B.

Thus s,z_g,z_h is again an actual C-B lower cup (s before w before z_g, and y(z_g)<y(s)), and it upgrades the restored K-cap to convex K+1, contradiction.

Therefore a remaining bad C-B lower witness of height g<b has g absent from the original top row **and its last same-height label occurs before q**, unless already excluded in part 1. The unhandled case g=b would require the unique fullheight non-wide anchor (if any) and is separate from the displayed deletion.

## Scope

These are actual sufficient lifting criteria for a direct convex witness, not an existence theorem saying some smaller-stock convex K-gon always has the right lower vertex. In particular B-B lower cups, lower vertices of missing top height whose last sameheight label is earlier than q, and the exceptional fullheight endpoint cases remain possible. The disproved stronger B-laced base is not used in either argument.
