# A direct linear bound from three opposed rooted forests (all local capacities one)

## General strict-order setting

Let a nonempty ground stock P consist of n labels with three strict total stage orders I_0,I_1,I_2, indices cyclic modulo three, and no distinct pair increasing in all three orders. This includes true additive scores (a,b-a,-b), but the theorem uses only the stated consistency. A role-r chain is increasing in both stage orders r and r+1; its unrestricted largest cardinality is g_r. Let L_r(A,C) be the exact suffix/prefix role-r chain capacity. The local capacity of x in role r is

  q_r(x)=L_r(I_r(x), I_(r+1)(x)).

These three simultaneously feasible local cut values are at least one. Our hypothesis here is **all q_r(x)=1 for all roots and all three roles**. It is hereditary under restriction to any nonempty subset of roots.

The direct count body D^+ consists of all positive integer triples dominated by a compatible triple of role-chain counts as in the previous exact common-cut theorem.

**Theorem.** Under this all-local-one hypothesis,

  n <= g_0+g_1+g_2-2 <= |D^+|.

This is an all-size ordinary combinatorial theorem for the stated rank class, not the general count-body conjecture and not a finite verification.

## Opposing partial orders are rooted forests

For each role r define its opposing NW partial order N_r by
  x <_r y iff I_r(x)<I_r(y) and I_(r+1)(x)>I_(r+1)(y).

It is a strict partial order, distinct from the role-r increasing-chain poset. For two distinct roots x,y, either they are comparable in N_r or they are role-r comparable, exactly one of these alternatives: their two stage rankings agree or are opposite. Therefore an N_r-antichain is exactly a role-r chain (pairwise comparability in the latter partial order makes a total chain).

The principal upper ideal of a root x in N_r, including x itself, is precisely the local rectangle with stage-r rank at least I_r(x) and stage-(r+1) rank at most I_(r+1)(x). Its width (maximum antichain size) equals q_r(x), by the preceding complementarity. Hence the hypothesis says that every principal upper ideal is a chain.

In a finite poset with this property, each nonmaximal element has one unique immediate successor, its parent. Iterating parents reaches a maximal root; the Hasse diagram is a disjoint union of rooted trees with edges oriented from child to parent, and the partial order is the descendant-to-ancestor order. The downsets of two incomparable vertices are disjoint: any common descendant would have both as incomparable ancestors in its principal upper ideal. In particular the rooted-subtree sets are laminar. This makes each N_r a rooted forest order (with possible singleton trees).

The width of a rooted forest order equals its number ell_r of minimal vertices (leaves, i.e. vertices with no children in this orientation). The leaves themselves form an antichain. Conversely each vertex of any antichain has a minimal descendant leaf, and the downsets of different antichain vertices are disjoint, so those chosen leaves are distinct. Thus g_r=ell_r.

There is one crucial joint property of these three forests. For any distinct x,y, among the three cyclic signs I_s(y)-I_s(x) there is at least one positive and at least one negative. In a cyclic list of three nonzero signs there is exactly one transition + to - and exactly one transition - to +, with the remaining adjacent pair equal signs. Therefore there is exactly one role r with x<_r y, exactly one other role s with y<_s x, and the third opposing order makes them incomparable. Equivalently, for each root x, its proper descendant sets in the three forests partition P minus {x}, as do its proper ancestor sets.

## Three-forest leaf lemma, self-contained

**Lemma.** Suppose three rooted forest ancestor orders on the same nonempty finite set have the joint pair property just described: each unordered pair is comparable in exactly two of them, with opposite directions, and incomparable in the third. Then their total number of leaves is at least n+2.

We first show that for n>=2 some vertex deletion reduces the total number of leaves by at least one. Each induced subposet is still a rooted forest order and retains the pair property. In a rooted forest, deleting a vertex never increases the number of leaves:
- deleting a singleton tree's root (which is also a leaf) removes one leaf;
- deleting a leaf of a parent with at least two children removes one leaf and leaves that parent nonminimal;
- deleting a leaf that is its parent's sole child removes one leaf but makes the parent a leaf, hence changes the number by zero;
- deleting an internal vertex does not change leaves, because its children persist and are reattached to its parent (or become tree roots if it had no parent).

These statements concern the induced ancestor order, so reattachment does not alter any surviving comparisons.

Argue by contradiction that no vertex deletion reduces the total. Because each individual forest's leaf count cannot increase on deletion, **every leaf in each forest must have a parent and be that parent's sole child**.

Choose any leaf x in one forest N_r, and let p be its parent there. Its parent's full descendant subtree in N_r consists exactly of {p,x}. By the joint pair property, there is another color s with p<_s x, and a remaining color t in which p,x are incomparable.

For any z distinct from x,p, its unique ancestor relation towards p cannot be in r, because p's r-descendant subtree is {p,x}. If z<_s p, then z<_s p<_s x, so z is an s-descendant of x. If instead z<_t p, then z cannot also be a t-descendant of x: p,x are incomparable in t and their t-subtrees are disjoint. It also cannot be an r-descendant of x because x is an r-leaf. Its unique descendant relation towards x must therefore be in s. The vertex p itself is already an s-descendant of x. Consequently every vertex other than x is an s-descendant of x; in particular x has no proper t-descendants and is a t-leaf.

By our no-decrease assumption, x has a parent q in the t-forest and is its sole child, so q's t-descendant subtree is {q,x}. Since q is among x's s-descendants, the pair x,q is comparable in s and t with opposite directions and incomparable in r. Also q!=p: p was incomparable to x in t.

Now p,q cannot be comparable in r in either direction. If q<_r p, q would belong to p's r-subtree {p,x}, impossible. If p<_r q, transitivity x<_r p<_r q would contradict x,q incomparable in r. By the analogous reasoning using the t-subtree {q,x} and x,p incomparable in t, p,q cannot be comparable in t either. They are then comparable in at most the remaining forest s, contrary to the stipulated exactly-two pair property. This contradiction proves the required deletion.

For a singleton each of the three forests contributes one leaf, so the total is 3=n+2. For n>=2 delete a vertex reducing the total by at least one. The induced three forests satisfy the same hypotheses, and by induction have at least (n-1)+2 leaves. Reinstating the vertex adds back at least one, so the full total is at least n+2. This proves the lemma.

Apply it to the three opposing NW forests to obtain g_0+g_1+g_2>=n+2.

## Direct positive cells

For any role r and h<=g_r, take a role-r chain of length h. Its first root x and last root y have stages r,r+1 increasing. If h>1 their remaining stage r+2 strictly decreases, by the no-unanimous-increase condition; if h=1 the endpoints coincide. Choose the role-(r+1) partner singleton at y and role-(r+2) partner singleton at x. The shared outer thresholds are equality at the appropriate chain endpoints, and the common middle comparison holds because I_(r+2)(y)<=I_(r+2)(x). All three chains are genuinely compatible, including the repeated root with different role copies for h=1.

Thus D^+ includes all three positive axis sticks through (1,1,1), of lengths g_0,g_1,g_2. They meet only in the common base point, so their union has cardinality g_0+g_1+g_2-2. Combining with the leaf lemma proves the theorem.

The proof is unaffected by ties of chain capacity values; it only requires strict stage rankings. It does not assume the full count body is just these sticks.

## Exact finite controls and how they are generated

A violation of all-local-one property is witnessed by a local root x and two distinct role-r-comparable points in its principal upper ideal. They must both differ from x, since x itself is N_r-comparable to every point in that ideal. Hence the property (together with strict order consistency) is characterized by its restrictions to triples and pairs.

The independent checker enumerates all consistent 3-label rank triples and obtains the ten allowed local-one patterns. It incrementally appends the next stage0-largest label into every pair of insertion positions in stages1,2, retaining exactly those whose new pair/triple restrictions are allowed. By heredity this enumerates the entire common strict-order local-one class, not a random sample. Every generated state is also checked directly by the LCS oracle.

Through n=9 there are 7,934 stocks overall, with 199,695 principal-upset chain checks, 249,585 joint pair checks, 66,564 leaf-count deletion checks, and 7,934 direct count-body/axis-stick checks. The class counts for n=1..9 are 1,3,10,32,96,272,736,1920,4864. Every state satisfies the deletion lemma and linear lower bound. These controls illustrate the proof and are unnecessary for its all-n validity; no closed enumeration formula or universal upper linear surplus is claimed here.

Possible extension: for larger local capacities, each opposing order has bounded width on its principal upper ideals, but is not necessarily a forest and subtree disjointness used in the leaf lemma may fail. A direct generalization must handle this failure rather than substitute bounded-width posets into the forest lemma.
