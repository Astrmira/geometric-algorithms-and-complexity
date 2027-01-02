# Sharp arbitrary-deficiency sector bound from an actual lower-hull anchor

This gives a new complete geometric subfamily for every b>=2 and every low deficiency. It does not require the ordinary or hybrid low grid to have a prescribed hole shape. It also determines an exact source filtration for the remaining full-height-anchor obstruction.

## Setup and statement

Use the actual planar sector with distinct x and y projections, GP, ordinary x-cup length at most 2 edges, rotated (-y,x)-cup length at most b, C-only cup length at most 1, convex size at most K>=b+2. A B edge is an increasing-x positive-slope edge, a C edge a negative-slope edge. A label is wide if it starts an actual B-only cup of two edges. Write h(p) for its maximal B-only cap length, c(p) for its maximal ordinary incoming cap cardinality, both in the original point set P (h counts edges, c counts vertices).

Put S={c<=b+1}, R={c=b+1}, N=S minus R, M=binomial(b+2,2), delta=M-|S|. Let d1,d2 be the one-column and positive-second-column vacancy counts of the hybrid low census in joint-low-deficiency-transport.md, so d1+d2=delta. For h<b a complete high column means an actual non-wide height-h label in each row c=b+2,...,K. Denote its final top-row vertex q_h.

**Theorem.** The sharp bound

    |P| <= F_b(K) = M+b(K-b-2)

holds under either of the following exact geometric conditions:

(A) A non-wide actual B-cap start W of height b is a vertex of the global lower convex hull (the x-monotone lower hull).
(B) No non-wide actual height-b label exists anywhere, and some non-wide W of height b-1 is both a vertex of the global lower convex hull and has no C outgoing edge (equivalently, W is the minimum-y label of its entire x-suffix).

There is no constraint on c(W); W may be in N, R, or the high stock. These conditions are sufficient, not asserted necessary. The full arbitrary-b problem outside them remains open in this elementary research line.

## 1. Extended simultaneous deletion budget

We first record the slight generalization of the exact hybrid transport lemma needed here. Delete any A subset R, any J subset N, and any labels outside S. For retained low p compute I'(p), its actual incoming ordinary ideal after deletion, and D'=complement(rotation(I')). Define the retained labeling F' as before: for original R labels retaining cap cardinality b+1 use the original exact actual height h(p) as one-column type; all others use D'(p).

The full argument from joint-low-deficiency-transport.md still applies. It is an injection, contains the corresponding old F labelwise, and the increasing nontrivial type arrows split into vertex-disjoint paths ending at an old hole or a freed type. Each retained R label losing cap rank b+1 crosses from a one-column type to a positive second-column type. Its path can only terminate at an original positive-second-column vacancy or an original F(J) type, because these are the only positive vacancies now available. Thus the simultaneous number L(A,J) of lost retained-row cap witnesses satisfies

    L(A,J) <= d2+|J|.

The freed types of A are one-column and do not increase the budget. This is one simultaneous deletion, not a sum over different choices.

Recall also that a complete high h with a low match p_h in R can append its entire actual C column to any b-edge ordinary cap ending p_h. Equal non-wide B ideals force C edges, their c order gives x-order, and every edge after p_h in the column is C, so the first and all subsequent turns are caps. The resulting true cap has K vertices.

## 2. A lower-hull anchor destroys every avoiding K-cap that ends later

Suppose a non-wide W with no C outgoing edge lies on the global lower hull. Let C be any actual K-vertex cap avoiding W, with source s and endpoint q strictly after W in x.

If W precedes s, then W->s is B. Prepending W to C is a cap turn: if the first edge of C is C this is the sign change B-to-C; if B, the absence of a B-only cup2 from W forces a cap. This gives K+1 vertices, impossible.

If s precedes W, then the strict lower hull property implies the actual triangle s,W,q is a cup. In fact the lower hull vertex W lies strictly below every chord with endpoints of P whose x-interval contains W strictly (noncollinearity excludes equality). Its union with the K-cap C is a convex (K+1)-gon by the common-chord criterion. Impossible. The case s=W is excluded by the requirement C avoids W.

Hence no avoiding K-cap can end strictly after W.

## 3. Positions of the relevant top-row endpoints

For a non-wide W of height B0, suppose a top-row q_h of height h<=B0 were strictly before W. The edge q_h->W cannot be C, because then c(W)>c(q_h)=K. It cannot be B either: since q_h is non-wide, it could prepend to the actual B-cap of length B0 starting W, making h(q_h)>=B0+1>h. Thus every such q_h distinct from W is strictly after W.

For condition (A), B0=b and W has no C outgoing edge by the rotated cup bound: otherwise reverse its full B-cap into a rotated b-edge cup and append the C edge. All complete h<b are covered, and none of their endpoints equals W.
For condition (B), B0=b-1 and the absence of C outgoing is an explicit assumption. Again all complete h<b are covered, with the only possible endpoint equality in the single column h=B0 whose top is W.

## 4. Counting condition (A)

There is at most one non-wide actual B-height-b point: two such equal B ideals cannot be B-related, and either as the earlier point cannot have a C outgoing. All high points are non-wide. Let f be the number of complete high columns h<b and e the presence indicator for the extra high height b. As in the general cap census,

    |P minus S| <= b(K-b-2)+f+e.

We prove f+e<=delta.

Delete all high points and delete W too if it is low. A complete h with a retained matching low p_h in R whose cap cardinality remains b+1 has a true low prefix avoiding W. Appending its actual high column gives an avoiding K-cap ending strictly after W. This contradicts section 2. The appended column never includes W, since its height is h<b.

If W belongs to R, its deleted type is one-column b, not any target h<b. At most d1 complete h's miss a low match, and at most d2 retained matched targets lose cap rank by section 1. Here e=0. Hence f<=d1+d2.

If W belongs to N, deletion frees one positive type. Since b is absent from the low R height census and e=0, at most d1-1 complete h's miss a low match. At most d2+1 retained matched targets lose cap rank. Again f<=delta.

If W is high, e=1; b is absent from R, so at most d1-1 complete h's miss a match. No low N labels were deleted, so at most d2 matched targets lose cap rank. Thus f+e<=delta.

## 5. Counting condition (B)

Here e=0 and b is missing from R, so at most d1-1 complete h's lack a low match.

Delete W and all high labels as before. If W is in N, this frees one positive type, giving at most d2+1 lost matched targets and no deleted low matching target. Its height h=B0 equals no high label W itself because W is low; appending the high h column does not reintroduce W. Thus f<=delta.

If W is in R, one matched target p_(b-1) can itself be W and hence is deleted. All other complete matches either lose their cap rank (at most d2) or give a forbidden avoiding cap. Thus f<=d1-1+1+d2=delta.

If W is high, at most one complete high column contains W (its own height b-1). We may leave this entire one column uncharged regardless of whether it is complete; all other complete matches have a cap avoiding W if their retained low cap rank survives. At most d2 lose this rank. Hence f<=d1-1+1+d2=delta.

In each case, adding |S|=M-delta to the high count proves the theorem. The previously established actual sharp constructions are unaffected; the present statement is an upper-bound theorem for these new sufficient conditions and does not assert that every such condition is attained by those exact constructions.

## 6. General full-height-anchor geometry and exact source spectrum (even without lower-hull position)

Suppose now merely that a non-wide actual height-b W exists. As before it has no C outgoing edge. Any B predecessor s of W must be wide: otherwise it could prepend to W's full B-cap, exceeding height b. The B predecessors form an initial x-contiguous bank I. Indeed each is wide and therefore cannot have any C incoming edge; if an earlier predecessor a were above W while a later s were below W, then a->s would be C. All points of I are increasing in both coordinates, each precedes and is below every label outside I, and W is the unique minimum-y point of P minus I. This follows from all other predecessors being above W, and no C edge leaving W. No condition is imposed on other possible wide labels outside I.

For s in I, define the exact prescribed B-cap rank

    kappa(s) = max B-cap length having first edge s->W,

and let r(s) be the actual maximal incoming B-cap length ending s (equal to its maximal ordinary cap length since s is wide). The edge s->W supports a B-only cup2: the turn into W's full B-cap must be cup, or else produce a B-cap of b+1 edges. Consequently every preceding edge must turn cap into s->W (otherwise prepend it to that actual cup2 and create a four-point cup). Therefore

    r(s)+kappa(s) <= b.

This is an actual common-edge concatenation, not an independent product of ranks.

For any s<t in I, the triangle s,t,W is thus a cap. Its chord slopes satisfy slope(s,W)>slope(t,W). Exact kappa(s) equals one plus the largest prescribed B-cap rank of an edge W->z with slope(W,z)<slope(s,W), or one if no such z exists. All these successors are B. This proves kappa is nonincreasing along I.

Let C be any avoiding K-cap to some top q_h with h<b. As above W precedes and is below q_h. Its source s cannot follow W (cap prepend). If s precedes W but lies above W, then the C-B sign change gives the forbidden lower cup s,W,q_h. The only remaining source is s in I, and s,W,q_h must be a cap. Since W is non-wide, W can prepend to the actual Bcap h of q_h. Thus s,W,q_h followed by that Bcap is a true Bcap of length h+2, forcing

    kappa(s)>=h+2,     r(s)<=b-h-2.

All possible sources for height h are therefore contained in the initial segment

    J_h={s in I: kappa(s)>=h+2}.

In particular J_(b-1) is empty; J_(b-2) is either empty or solely the first x label. More generally the actual B-stock J_h has ordinary cup length <=2 and incoming cap length <=b-h-2, so the elementary ordinary rank injection gives

    |J_h| <= binomial(b-h,2),  for 0<=h<=b-2.

This is a nested physical source filtration. It does not alone prove a matching between distinct complete columns and distinct sources. Several avoiding K-caps may begin at one source, so summing those per-source statements would be invalid.

It yields a simultaneous quantitative consequence: for any threshold h0<b, delete J_h0, all high points, and W if low. Every complete h>=h0 having a matching retained row p_h whose low cap rank survives would give an avoiding K-cap starting outside J_h0, impossible by the nested source filtration. All J_h0 labels are wide, hence have c<=b and belong to N. Section 1 therefore bounds the number of such matched complete heights by d2+|J_h0| if W is high or belongs to R, and d2+|J_h0|+1 if W is in N. These are actual common deletion counts.

Finally, this obstruction has an exact simple geometric interpretation:

    W is on the global lower hull iff I is empty or kappa(s)=1 for every s in I.

If W is on the lower hull, all ordered triangles s,W,z across it are cups, giving the displayed ranks. If I is empty, W is the global y-min and hence a lower-hull vertex. Otherwise the first label L of I is the first x label. By the cap triangles a,s,W all earlier chord slopes into W are at most slope(L,W): for s in I this follows by decreasing chords, and for earlier labels outside I the slopes into W are negative. If kappa(L)=1, every slope from W to its later successors is strictly greater than slope(L,W). The strict inequalities hold by GP and absence of any Bcap of length 2 with first edge L->W. A line through W with slope strictly between these two finite bounds therefore supports the entire stock from below, with no other contact. This proves the equivalence. In particular condition (A) is precisely the empty J_0 case, whose full vacancy compensation is proved above.

## Scope

This closes a genuine unrestricted-hole geometric subfamily for every b and K, with a distinct all-actual source-spectrum constraint when W is off the lower hull. The unresolved problem includes stocks with no such anchors, or with a fullheight anchor off the lower hull and nonempty J_0. The source filtration does not imply that the latter remaining matched heights admit an injective source assignment, and it does not replace the existing hybrid or one-hole proofs. No external extremal theorem or computation was used.
