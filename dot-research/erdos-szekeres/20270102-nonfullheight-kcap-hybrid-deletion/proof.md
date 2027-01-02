# An actual cap-clique deletion that removes all non-fullheight K-cap sources

In the signed planar sector with x-cup bound two edges, negative-only cup bound one edge, rotated cup bound b>=2, true convex maximum K=b+2, use the exact ordinary incoming ideals I=(r,k) and actual outgoing positive-only cap height h. All point coordinates are in strict x/y general position. Let B denote a positive slope, C a negative slope. Label a genuine ordered edge R if every earlier point makes a strict cap triangle ending with that edge (so it appends to every actual cap at its earlier endpoint). A genuine R-clique is necessarily an actual ordinary cap in x order.

Let a0 be the first x label. Define the following actual distinct-label deletion set D:

* a0;
* every B-port, i.e. a label of h=b-1 and incoming ideal I=(r,1);
* every mixed root, i.e. a label of h=b-1 having any C successor;
* every source of a genuine K-vertex ordinary cap whose actual h is less than b.

Then |D|<=b+1. Deleting D hits all original maximum pure Bcaps, all original maximum mixed rotated cups, and every original K-cap with non-fullheight source. The only K-caps this scheme can miss start at actual h=b sources. Such sources are all contained in the fixed initial wide bank I_bank union {v} (nonfirst-top-source-initial-bank-reduction.md), regardless of their ordinary cap endpoint. The theorem does not assert that all these remaining caps are hit.

## 1. The whole hybrid deletion is a genuine R-clique

Every label of the first B-port/mixed-root union has h=b-1 and incoming second height at most one. For the mixed-root bound use the established ordinary incoming/actual Bcap complementary rank inclusion in [2]x[b]; B-ports satisfy it by definition. For equal-height labels x<y, their edge is R: a C terminal edge is universally cap-prependable, while a B edge must join the first edge of a longest equal-height Bcap at y by a cup turn, else h(x)>h(y). This witnessed outgoing cup2 forbids any cup turn from an earlier point into x->y, by the no-four-cup condition. Thus any two selected height-(b-1) labels have an R edge.

Every actual K-cap source t is cap-only, I(t) second height zero, by the actual first-edge cup argument: if it is nonfirst, every predecessor edge into t supports a true outgoing cup2 along the K-cap's first edge; an incoming cup2 would extend that very last edge to a four-point cup. The first source is trivially cap-only. Consequently every edge into t is R.

It remains to consider an edge from an added non-fullheight K-cap source t (h(t)<b) to a later selected height-(b-1) label p. If p is cap-only, it is R. Otherwise p has second incoming height exactly one. If the actual edge t->p were not R, there would be a genuine incoming two-edge cup ending with t->p. Its last edge must be B (a negative last edge would give two negative edges or an impossible positive-to-negative cup). Then t->p can prepend to *every* actual Bcap starting p: a cup turn into its first edge would extend the witnessed incoming cup2 to a forbidden four-point ordinary cup. Thus h(t)>=1+h(p)=b, contradiction. So t->p is R in all cases.

All cross pairs and within-family pairs are now checked; a0 has vacuous R condition for any outgoing edge because there is no earlier label. Hence D in its true x order is a single ordinary cap and contains a0 as its first label. This argument uses no matching assumption and does not identify a longest ordinary cap with a pure Bcap.

## 2. The strict one-unit improvement over the ordinary convex bound

Every mixed root is low (incoming cap rank <=K-1), because a C successor would append to any incoming K-cap. Every K-cap source is low by the previously proved actual source-before-earliest-top theorem (the touching-cap obstruction). Every B-port may be low or high; a high one has c=K and I=(K-1,1).

Since D is an actual cap, it has at most K labels. Suppose it has exactly K. Its last label q is high (its incoming cap rank is K), and therefore it must be a B-port. An incoming cup2 ending on some prescribed edge a->q exists, and a is nonfirst. Its preceding edge can be selected from some point before a. Because q has incoming second height one, the maximum incoming cap edge count on that prescribed last edge is exactly one, so **every** earlier point t<a makes t,a,q a cup. In particular a0,a,q is a strict cup.

The K-cap D starts at a0 and ends q. If a already lies in D, its strict cap triple a0,a,q is contradicted. If it does not, that lower cup shares actual endpoints with D and adds a lower convex vertex, giving a strict convex (K+1)-gon. Both are impossible. Hence |D|<=K-1=b+1.

No no-high-fullheight hypothesis is used in this cardinality argument.

## 3. What is hit, and what remains

Any pure b-edge Bcap starts at height b. If its source is a0 it is hit directly. Otherwise every earlier edge into its source supports the witnessed outgoing cup2 (a preceding C edge cups into its first B edge, a preceding B cap turn would exceed b). Its second label consequently has incoming second height one by the exact incoming/B-outgoing complement, and actual h=b-1 by prepend and upper-bound equality. It is a B-port. Every original maximum pure Bcap is therefore hit, including any possible high fullheight source.

A maximum mixed rotated cup has original root of height exactly b-1 with a C successor, since its positive-only cap part has b-1 edges and its single negative part is one edge; a fullheight label cannot have a C successor under the rotated bound. It is hit at that actual root.

Every K-cap whose source has h<b is hit at its actual source by construction. Thus the surviving stock has rotated cup maximum b-1. If no Kcap from h=b survives, it also has ordinary cap maximum K-1, precisely the desired numerical induction step and deletion budget.

All fullheight sources belong to I_bank union {v}, by the prior bank reduction: deleting that fixed initial wide bank and its complement's non-wide global y minimum reduces pure Bcap maximum to b-1 while preserving every remaining label's original actual outgoing B ranks. In particular the sole remaining maximum ordinary caps start in this physically prescribed set; K-only ports incident exclusively to non-fullheight Kcap sources no longer require any extra deletion.

This substantially narrows the arbitrary K-only matching budget problem. It is not an unrestricted proof of the central signed-sector cardinality bound. The final obstruction is covering surviving K-caps from fullheight initial-bank sources without exceeding the cap-clique budget. The complete proof here is analytic and uses no computation or external ETV result.
