# Common top-prefix anchor: no false column exception, interval order and source spectrum

Strengthens top-row-prefix-anchor-rigidity.md. Keep the same actual sector and top cap rank K. Suppose there are top prefixes with an internal lower hull, so all share the single actual anchor W. Call a complete h<b column internal if its top prefix has this internal lower hull; call other complete columns record columns. The full lower hull may be a single chord as in the residual case.

## 1. The common anchor is not an exception in its own internal column

Every K-cap ending an internal top endpoint necessarily begins at W.

If W is in the low row R and its own actual height h<b matches an internal complete column, take any actual b-edge cap ending W (by its c=b+1) and append the actual same-height C column. This is a K-cap in which W is internal, not first, contrary to the necessary source. Thus this cannot be an internal complete matched column at all.

If W is high and is itself a member of an internal complete high column, an actual matching low prefix with retained cap cardinality b+1 could be appended as before. It would produce a K-cap that contains W after a nonempty low prefix, not as its first point, a contradiction. Thus that high membership does **not** create a separate column exception: such a column is either missing a low match or loses its low caprank in the ordinary simultaneous deletion count.

Delete all highs and W if low. Let m_int be the number of internal complete h<b columns. If the full stock has no non-wide height-b label, the missing low heights h<b consume at most d1-1, and the above two observations remove the formerly allowed one-column W exception when W is in R or high. Therefore

    m_int <= delta-1 + 1[W in N].

The only extra positive-type release is W in N. In particular, the full sharp bound holds when no non-wide height-b U exists, W is in R or high, and at most one complete column has a single-chord top prefix. When W is in N, the earlier all-internal sharp case is unchanged. This strengthening never assumes an extra free vacancy for a high W that is actually reintroduced by column appending.

## 2. A fullheight U distinct from a non-wide W is impossible

Assume the common anchor W is non-wide in the full stock, which is automatic if W in R or high. Let U be a non-wide actual height-b label if one exists. Choose any internal top prefix ending q with anchor W.

U cannot follow q: q->U would be C and increase c beyond K, or be B and let non-wide q prepend to U's full Bcap. If U=q this is included in the following argument for W<U.

If U strictly precedes W, U,W,q is a strict lower cup in this actual prefix. But U has no C outgoing (fullheight), and starts no Bcup2, so no ordinary cup2 starts U. Impossible.

If W<U<=q, choose any predecessor p of W in the prefix. The lower-hull cup p,W,U has final edge B by d<=1. Thus W->U is B. Non-wide W can prepend to U's full Bcap, exceeding b, impossible.

Therefore every such U equals W. This conclusion does not assume the common prefix anchor is a global lower hull vertex.

## 3. Order of internal and record top prefixes

The top labels whose prefix lower hull has internal vertex W occur consecutively among the top labels, except for the possibility of an initial single-chord top q1=W.

Indeed in the earliest case W precedes q1 and is already its internal lower hull vertex. Once a later top prefix has single-chord lower hull, W lies strictly above its endpoint chord. That chord persists in all later prefixes, and W can never become a lower hull vertex again. The common-anchor theorem then excludes further internal top prefixes.

In the case W=q1, its own prefix is single-chord. An internal prefix with W may begin only before W is above some later prefix endpoint chord; as soon as any later prefix loses W by such a chord, W is permanently disqualified in all larger prefixes. In particular no intervening single-chord top with q>W can precede a later internal top prefix. This proves the stated two forms: a block of internal tops followed by records, or an initial record W followed by a block of internals and then records.

The order is actual x order and hence decreasing exact Bheight on the top c=K row.

## 4. Source spectrum for later record escapes when W is a non-wide suffix minimum

Assume additionally W has no C outgoing in the full stock, so every successor is above W (this is automatic if W is a top label or actual height b). Let q_int be the last internal-prefix top label. All its predecessor/successor cross cups through W are genuine lower cups within that prefix.

Every earlier B predecessor s of W is wide: use the actual B-B cup s,W,q_int. They form the initial contiguous increasing bank I, with all points outside I above W as before. For each s in I the prescribed edge s->W supports an actual Bcup2, so every preceding actual turn into that edge is cap. Write kappa(s) for its prescribed first-edge Bcap length, and r(s) for its actual incoming Bcap length. Exactly as with a fullheight anchor,

    r(s)+kappa(s)<=b,

and kappa is nonincreasing along I since the actual slopes s->W strictly decrease (a,s,W cap). Here no fullheight assumption on W is needed: the true cross cup into q_int is the needed witness of Bcup2. In fact any B-cap from s whose prescribed first edge is s->W and length at least two must have its third vertex strictly after q_int, since every earlier third vertex above W in that prefix gives a lower cup.

Suppose a K-cap avoiding W ends at any later record top q_h with actual height h. Its source cannot follow W because W is non-wide and has no C outgoing, so it could prepend to the cap. A source before W and above it would give a C-B lower cup through W, forbidden. Thus its source s is in I and the actual triangle s,W,q_h is cap. Since W is non-wide and below q_h, it can prepend to q_h's actual Bcap h, and the cap triangle gives kappa(s)>=h+2. Consequently

    s in J_h={s in I:kappa(s)>=h+2},   r(s)<=b-h-2.

These are nested initial segments with |J_h|<=binomial(b-h,2) for h<=b-2 and J_(b-1)=empty, by exactly the incoming-cap bound on the actual B-stock J_h. All s in I are wide and belong to N. Joint deletion of a chosen J_h plus W and the highs is therefore controlled by one positive-vacancy budget. No injective source assignment for multiple record columns is claimed.

In addition W must have actual Bheight at least two whenever it is such a non-wide suffix-minimum anchor and the globally first L is below it. Let a K-cap starting W to q_int be W,z1,z2,...,q_int. Its first edge is B. If its next edge z1->z2 were C, replace W by L (L->z1 B), whose joining turn into this C edge is cap. This gives a K-cap from L to q_int avoiding W; the genuine lower-hull cup L,W,q_int then adds W to give K+1. Hence the first two edges of this cap are B and their turn is cap, yielding a real Bcap of length two from W. This uses an actual cap of K vertices, not just the existence of a prefix anchor.

## Scope

The sharper internal-column charge is unconditional under the displayed vacuum of non-wide height b. The exact common-anchor uniqueness and ordering are unconditional within the sector. The source spectrum requires W to be non-wide and a suffix-y minimum in the full stock, and only addresses record tops after the internal block. It does not remove the general single-chord record overage.
