# High-W source restrictions from a same-row complete-column first successor

This is a genuine further joint constraint in the non-full-first-row case. It does not remove the remaining positive low deficiencies or claim the full signed-sector bound.

Use the original true signed a=2,b>=2,d<=1,K>=b+2 stock, high nonwide fullheight W at c(W)=s>=b+2. Assume there is an actual Kcap starting W whose first successor z lies in the same original incoming row c(z)=s. Write j=h(z)<b. Assume the ordinary height-j column is complete from row s through K (it need not be occupied in all earlier high rows).

## 1. Every original maximal incoming cap to W has a bounded source rank

Take any actual maximal incoming cap to W. Its final edge a->W is negative: its length s-1>b and slopes decrease. By universal C appending, c(a)=s-1>=b+1, hence a is nonwide.

If a->z were positive, its universally prepending property would permit replacing W by a in the given genuine Kcap starting W. This yields a genuine Kcap from a avoiding W. Its original incoming edge rank s-2>=b more than qualifies the fullheight-anchor lowercup at the actual terminal q of that cap. Since W originally starts the cap, W is before and below q; replacing W by its earlier predecessor would give the forbidden convex extension. Thus the edge a->z must negative.

The genuine original incoming cap to W can therefore replace its final point W by z, using that C append, and becomes a maximal s-vertex cap to z. Append the real height-j C column from rank s+1 through K. This gives an actual W-avoiding Kcap whose source v is the original incoming-cap source of W. Its final top lies after and above W because z follows W in the original row and the subsequent C chain follows z, while W has no C successor.

Consequently that original source v must satisfy

    c(v)-1+j <= b-2.

Otherwise the fullheight anchor yields the true forbidden convex extension. This holds for **every** actual maximal incoming cap to W. In particular if j=b-2, all such caps start at the unique original first label g (incoming cardinality one). Deleting g reduces c(W) by exactly one: there is no maximal cap avoiding g, while removing the initial vertex g from any such cap leaves an actual cap one vertex shorter. This is a statement about ordinary incoming rank, not about the true convex maximum after deletion.

## 2. A concrete arbitrary-b first-row-hole application

Suppose W lies in first high row s=b+2, that this row's only absent ordinary slot is height b-1, and that every lower ordinary height 0,...,b-2 has a complete high column (the highest column may have arbitrary additional later gaps, as in highW-strictly-later-highest-gap-necessity.md).

Suppose an actual **complete-left bad-lace edge** of the geometric vacancy matching from highW-arbitrary-first-row-geometric-vacancy-cover.md exists. Thus it has actual complete u, matched complete terminal p=R_h with h<u, first-high-row point z_u preceding p, actual laced low bcap source original rank r=b-1-u, and actual ordinary outgoing cap length t at p in the retained low set T (all terminal R labels in T have complete high columns). Denote the actual nonwide ordinary predecessor depth excluding W by ell(p), as in that theorem.

The first-row missing-slot count above u is exactly one, so its proved equalities give

    ell(p)=b-u-1,  t=u,  r_T=r.

Let z=z_(b-2), the first ordinary high label in W's own row. The actual same-row chain z=z_(b-2),...,z_u followed by positive reverse-c edge into p is an L chain of b-u-1 edges (there are b-u-1 first-row labels in this chain). Prepend W by its actual same-row positive L edge to z, and append the genuine t-edge outgoing cap from p in T. The resulting actual low-ending cap from W has length exactly (b-u)+u=b. Its terminal must lie in original R, retained in T and of complete height. Append its real complete high column, obtaining a genuine Kcap starting W with first successor z, of h(z)=b-2 and c(z)=s. Hence §1 applies: every maximal incoming cap to W starts the first original g, and c(W) drops by one when g is deleted.

In this situation every actual maximal incoming cap to z also starts g. To see this, any such cap can append the genuine complete height-(b-2) suffix, forming a Kcap. If its source is different from W and g, it has original incoming rank at least one and qualifies the fullheight-anchor contradiction; if W is internal, the strict lowercup triangle contradicts the cap subsequence itself. A cap starting W is impossible as well: it must have a first successor y of c(y)>=s strictly before z by the high-W first-step gate. At c=s there is no such ordinary y, since z is the first ordinary point. At c>s its edge into z is reverse-c positive L, forcing h(y)>=b-1, hence h(y)=b-1 (W is the unique nonwide height-b point at rank s). But if such an ordinary high y preceded z, the actual positive L edge y->z could prepend the same first-row chain z,...,z_u,p, producing a depth prefix of b-u edges to p in Q without W, contradicting ell(p)=b-u-1. Thus the W-source possibility is excluded.

We conclude that deleting the original first point g simultaneously reduces both c(W) and the first ordinary point c(z_(b-2)) by exactly one, whenever this precise complete-left bad-lace situation exists. In particular W drops from the first high row into the original low-cardinality range in the reduced stock. No assertion that the reduced stock has true convex maximum K-1 is made; as previously demonstrated that kind of inference is not generally valid.

This is a new exact restriction on how a single missing first-row highest slot can support actual complete-left matching edges. It narrows the situation to a forced common source in the two incoming maximal-cap families. A further global deletion/deficiency accounting argument is needed to rule it out or to deduplicate all such first-row blockers.