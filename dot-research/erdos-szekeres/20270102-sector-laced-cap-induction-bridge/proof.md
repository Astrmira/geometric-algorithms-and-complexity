# Sector-specific laced caps and a sharp slack induction bridge

This is a new reduction of the K-dependence of the elementary sector bound. It uses actual B-cap lengths as the laces instead of ordinary cap lengths. The ideas of interweaving and lacing are inspired by Jineon Baek, *On the Erdos–Tuza–Valtr Conjecture*, arXiv:2206.04260v2 (2022), Definitions 4.4–4.5 and Lemmas 5.1–5.2; see https://arxiv.org/html/2206.04260v2 . The sector-specific two-lace condition, the actual nonwide-height deletion, and the induction transfer below are separate arguments. We do not assume the missing sector laced-cap existence assertion follows from Baek's ordinary laced-cap theorem.

Use the actual a=2,b,d<=1 sector without assuming a convex bound when explicitly stated; retain an ordinary cap size upper K. For a label s let r_B(s) be its maximum incoming B-only cap length in edges, and h(q) its maximum outgoing B-only cap length. For a K-cap from s to q call it B-laced if

    r_B(s)+h(q)>=b-1.

A pair of K-caps from a to q_j and s to q_h is interweaved if a<s<=q_j<q_h in x. In a stock with actual convex maximum <=K, we will see the overlap equality s=q_j is impossible.

## 1. Two touching K-caps already force convex K+1

Suppose one ordinary K-cap ends at x and another starts at x. Let a be the penultimate label of the first and z the second label of the second, so a<x<z. Assume for contradiction no ordinary cap or convex subset exceeds K.

The actual first-edge ordinary cup rank of a->z is one or two. If one, replace x by a as the first vertex of its outgoing K-cap. Its joining turn is cap because the edge cannot start a cup2. Let q be that cap's endpoint. Triangle a,x,q if cup adds x as a lower vertex to the replacement cap; if cap, it appends q to the K-cap ending x (whose last predecessor is a). Both violate K.

If the rank is two, the edge a->z supports an actual cup2, so every preceding turn into it must be cap, or would create a four-point cup. Replace x by z as the last vertex of the incoming K-cap. Let p be that cap's source. Triangle p,x,z if cup adds x as lower vertex to the replacement; if cap, it prepends p to the K-cap starting x (whose second point is z). Again contradiction.

This proves the touching obstruction in actual geometry. It is the reflected actual version of the general laced-cup touching mechanism in Baek's Lemma 5.1 (attributed there to Balko–Valtr).

In particular no K-cap source can itself have incoming ordinary cap cardinality K. Combined with the cap-only-record argument of global-maximum-cap-source-order.md, **all K-cap sources strictly precede the earliest top label q1**. This eliminates the potential W=q1 case of top-row-prefix-anchor-rigidity.md: if a top prefix has internal anchor W, it necessarily precedes every top label.

Moreover, if a non-wide fullheight b label U is itself top (c(U)=K), no top label q of actual height b-1 can exist. Such q follows U and is above U. Any K-cap ending q that avoids U and starts after U can prepend U, since U has no C outgoing and is non-wide. If its source s precedes U, then triangle s,U,q is either a lower cup (add U, or contradict its presence on a cap), or all B cap. The latter lets U prepend to q's Bcap of b-1 edges and s prepend this prescribed cap, making b+1 Bcap edges. Thus any K-cap ending q must start at U. The touching obstruction with a K-cap ending U is the promised contradiction.

## 2. An interweaved B-laced pair forces convex K+1

Assume K>=b+1, ordinary cap max <=K, and suppose such a pair exists. If convex K+1 already exists the conclusion is finished, so assume the true convex bound K toward contradiction.

Both endpoints q_j,q_h are in the same c=K row, hence B-related, and are non-wide (this holds already when c=b+1). Consequently their exact Bheights satisfy j=h(q_j)>h=h(q_h), since q_j can prepend to the Bcap of q_h. By section 1 sources and endpoints do not coincide.

As in the earlier actual paired-cap conflict, s precedes q_j. If s were above q_j, triangle s,q_j,q_h would be a C-B lower cup for the cap ending q_h. If below q_j but this triangle were cup, it again adds a lower vertex. Either is impossible (if already on the cap it is an immediate strict-subsequence contradiction). Hence s below q_j and the triple is an actual B-cap turn. Its prescribed Bcap(s,q_j) length is at least h+2 by appending the actual Bcap from q_h (non-wide q_j ensures the appropriate further turn).

The B-lace condition for the cap from s says r_B(s)+h>=b-1. Therefore joining a maximal actual incoming Bcap of r_B(s) edges to the prescribed Bcap(s,q_j) would exceed b:
    
    r_B(s)+(h+2)>=b+1.

If r_B(s)=0, the prescribed Bcap already exceeds b and we have contradiction directly. Otherwise the last incoming turn into s->q_j must be cup. Consequently the prescribed edge s->q_j cannot start a Bcup2, since that incoming predecessor would extend it to a four-point cup. It can therefore prepend to q_j's actual Bcap of j edges, giving prescribed Bcap(s,q_j)>=j+1.

Consider the source pair a<s. If a is above s, triangle a,s,q_j is C-B cup, a lower vertex for the cap from a. If a is below s, then a->s is B. Let v be the second vertex of the actual K-cap from s. The turn a,s,v must be cup, or it would prepend a to a K-cap. Its last edge is B by d<=1. Thus a->s supports an actual Bcup2 and every preceding turn into this prescribed edge is cap. Concatenate a maximal actual incoming Bcap of r_B(a) edges ending a, then a->s. If triangle a,s,q_j were cap, concatenate also the prescribed Bcap(s,q_j) of length at least j+1, obtaining a Bcap of length at least

    r_B(a)+1+j+1 >= b+1,

by the B-lace condition of the cap from a. (The case r_B(a)=0 just starts at a.) Impossible. Therefore triangle a,s,q_j is a strict cup in this sign case too. Its endpoints coincide with those of the K-cap from a. Add s if absent, or use its contradictory strict-cap subsequence if present. This proves the B-laced interweaving conflict.

No common-source assignment, abstract row occupancy, or assumption that a and s are both wide is used in this lemma.

## 3. Deleting actual last height labels preserves and lifts B-laced caps

Here is the slack transfer in a clean domain. Suppose K>=b+3, capmax<=K, and any non-wide actual height-b label U (if it exists) has original c(U)<=b+1. Thus no high fullheight anchor exists.

For each actual height h in 0,...,b-1, delete the last x label among non-wide points of that height, if the class is nonempty. Call the set Delta. There are at most b labels. For each retained non-wide point p of such height the removed last label is strictly later and C-related, because equal non-wide B ideals cannot be B-related. Thus any ordinary cap ending p can append that removed label as a true cap turn, regardless of the preceding edge sign.

Let P'=P minus Delta. Its ordinary cap max is at most K-1. Indeed every original K-cap endpoint is non-wide with c=K and height<b by the no-high-fullheight condition. If retained, its later deleted same-height label would extend its K-cap in P, impossible.

Suppose P' contains two interweaved B-laced (K-1)-caps, with endpoints r1<r2 in the top c_P'=K-1 row and their fixed sources a<s. Both endpoints are originally non-wide because c_P>=c_P'=K-1>=b+2, and have original height below b since U, if any, has c_P(U)<=b+1. They are B-related as equal cap-rank labels in P'. In full P this implies their exact Bheights h1>h2 (non-wide r1 can prepend to r2's maximal Bcap).

Append each removed same-height label z_i of its respective class to the corresponding (K-1)-cap. Since the joining edge is C, this gives a genuine K-cap from the same source to z_i. Hence c_P(z_i)=K. Their actual heights h1>h2 order them z1<z2 in the full top row. Since r1<z1 and a<s<=r1 in the old pair, the new caps are still interweaved.

The B-lace is preserved: each source's maximal actual incoming Bcap in full P is no smaller than in P', and the new endpoint's full height h(z_i)=h_P(r_i) is at least the old h_P'(r_i). Thus the lifted pair is B-laced in P.

There is also stability of the no-high-fullheight hypothesis. A non-wide actual height-b label of P' must have height b already in P, since deleting points cannot increase Bcap length beyond the same bound. If it was already non-wide, it is the original U with c_P<=b+1. If originally wide, it has c_P<=b (a wide label cannot have original incoming cap length >b, and if c_P=b+1 it is non-wide as proved earlier). In either case its new caprank is no larger than b+1.

Finally |Delta|<=b agrees with the exact slack difference

    F_b(K)-F_b(K-1)=b.

Thus an overage above F_b(K) transfers to an overage above F_b(K-1) in P', with the same sector and no-high-fullheight condition; any B-laced interweaving pair at the smaller ordinary cap size lifts exactly as above.

**Conditional reduction.** To prove existence of interweaved B-laced K-caps for all K>=b+2 and stocks above F_b(K) in this no-high-fullheight domain, it would suffice to prove the strengthened base existence theorem at K=b+2 (zero slack) for the same domain. The step above is exact. This is not yet a proof of that base, and the previously established convex-only results in base subfamilies do not automatically furnish its stronger laced-cap assertion. Also the arbitrary stocks with a high fullheight U remain outside the deletion step.

## Scope

The touching and B-laced pair lemmas are complete and unrestricted within the displayed sector. The slack-lifting theorem is rigorous in its no-high-fullheight domain and preserves that domain under deletion. It leaves the zero-slack laced existence statement and the high-fullheight exception open. Although Baek's already proved ordinary theorem gives a different unconditional route to the known small-axis sharp bound via the external bank reduction, this particular directly geometric sector induction is not claimed complete.
