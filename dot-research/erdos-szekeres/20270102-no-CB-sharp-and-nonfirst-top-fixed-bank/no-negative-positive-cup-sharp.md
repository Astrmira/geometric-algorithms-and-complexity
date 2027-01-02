# Complete sharp sector theorem when there is no C-B cup anywhere

This closes the actual unimodal-y geometry, including the B-B-only obstruction exhibited in bb-only-convex-witness-refutation.md. It is a full theorem for every b>=2 and every K=b+2+s, s>=0, not just a near-saturation or anchor family. In positive slack it even proves the desired size bound from the cap limit alone.

## Statement and decomposition

Use the actual a=2,b,d<=1 sector with strict GP, distinct projections and ordinary cap size at most K=b+2+s. Add the assumption that no ordinary two-edge cup has first edge C and final edge B. Since every actual C-B sign change is a cup, this means there is no ordered triple with such a sign change.

The entire y sequence must consist of an initially increasing prefix A followed by a decreasing tail Z1,...,Z_t. Indeed choose the first adjacent C edge if there is one. Its second endpoint has no later B successor (which would give the forbidden C-B triple); hence all later points are strictly lower. Applying this again to successive tail points makes the entire remaining tail strictly C-decreasing. If no such descent exists t=0. The prefix A is all B; the edge from its last point p to the first tail label is C if the tail is nonempty.

If additionally the true convex maximum is at most K, then

    |P|<=F_b(K)=M+b s,  M=binomial(b+2,2).

We prove more: for s>=1, the cap limit and sector conditions alone already force this bound. For s=0, the only possible cap-only excess is exactly one point with a saturated left B-prefix and a single C-tail point, and it has an actual B-B lower convex (K+1)-gon.

## 1. Incoming-rank truncation at the last increasing-prefix point

If A is a singleton, the entire stock is a Ccap (when t>0), so |P|<=K<=F_b(K). Assume A has at least two labels. Put r equal to the maximal ordinary incoming cap length in edges of its last label p within A. Since all A edges are B, 1<=r<=b.

Any maximal cap to p can append the entire Ctail by actual cap turns. Hence

    r+t<=K-1=b+1+s.

Use the exact ordinary incoming ideals I_A(a) in [2]x[b] for all labels of the B-only stock A. These exist because its ordinary cup bound is two and cap bound b. They are injective.

For any label a in A before p, its incoming second-column height cannot be >=r. Otherwise one prescribed actual last edge could support an incoming cup2 and an incoming cap of length at least r. The next edge a->p is B; its joining turn must be cap (otherwise extend the actual incoming cup2 to a forbidden four-point cup). Append it to that incoming cap, giving a cap of length at least r+1 ending p, contradiction.

Thus among all incoming types with second height k>=r there is at most one occupied, the possible type of p itself. The total number of such types in the full rectangle is

    sum_{k=r}^b (b-k+1)=binomial(b-r+2,2).

Counting the missing types gives the unrestricted cap-only upper

    |A| <= M - binomial(b-r+2,2)+1.

It holds for every actual B-prefix with the stated terminal cap rank, with no near-saturation assumption.

## 2. Tail length count

If t>=s+2, write u=t-s>=2. The actual cap inequality gives r<=b+1-u, so the missing-type term satisfies

    binomial(b-r+2,2)-1 >= binomial(u+1,2)-1 >= u.

Therefore

    |P|=|A|+t <= M-u+t=M+s <= M+b s.

If t<=s+1 and s>=1, simply |A|<=M gives
    
    |P|<=M+s+1<=M+b s

because b>=2.

If s=0 and t>=2 the first branch already applies. If s=0,t=0, ordinary B-only cup/cap bound gives |P|<=M. If s=0,t=1 and |A|<M, again |P|<=M.

The only remaining cap-only overage is therefore s=0,t=1, |A|=M. Then |P|=M+1 and A is an actually saturated B-only ordinary cup/cap stock. It remains to show it has a genuine convex K+1, regardless of its particular coordinates or terminal point satisfying the sector assumptions.

## 3. The saturated one-tail overage always has a B-B convex witness

Work in the full saturated B-prefix A. Both its outgoing and incoming exact ordinary ideals run bijectively through the rectangle [2]x[b]. By complementary incoming/outgoing rank disjointness and summing the exact sizes at saturation,

    I_A(x)=complement(rotation(O_A(x)))

for every label x. As all edges in A are B these are actual Bcap/Bcup ranks.

Write U for the label of outgoing ideal (b,0). It has actual full Bcap b, is non-wide within A, and incoming ideal I_A(U)=(b,0). In the full P its non-wide status persists: the only new label is the last tail Z, and a hypothetical Bcup2 from U using Z would prepend a last predecessor of the old full Bcap of b edges into U (a cap turn into the first B edge would exceed b, hence it is cup), creating a forbidden four-point cup. More simply U has original incoming ordinary cap cardinality b+1, so the earlier general sector lemma already excludes wide status. Its full Bcap b implies no C outgoing in P, in particular U->Z is B and y(Z)>y(U).

Let A1 be the A label of outgoing type (b,1). Its exact incoming ideal is I_A(A1)=(b-1,0). Nested outgoing types force A1 before U. The singleton exact incoming type difference I_A(U) minus I_A(A1) is the cell (1,b). Incoming last-edge rank separation consequently shows that A1->U supports an actual incoming Bcap of b edges (whose last edge is this exact edge). The triangle A1,U,Z cannot be cap, because both edges are B and appending U->Z to this precise full Bcap would give b+1 Bcap edges. Thus it is a strict B-B cup.

Independently the saturated outgoing ideal lattice supplies a genuine b-edge Bcap from A1 to the last label of A. Use the exact sequence of labels with outgoing types

    (b,1),(b-1,1),...,(1,1),(0,0).

All are present. Every single first-column reduction before the final step has exact first-edge cup rank one by its singleton difference. The final double-cell step can have either cup rank one or two. The nondecreasing ranks force every actual joining turn cap: an edge with cup rank one already forces its next turn cap. All these edges are B since in A. There are exactly b edges. Its final label (0,0) is the x-last p of A, and it is above the terminal Z (first descending edge). Appending that C-edge gives a genuine K-cap from A1 to Z.

U is distinct from its listed vertices. As proved, A1,U,Z is a strict B-B cup with the same endpoints. Add U as the lower vertex to obtain convex K+1, a contradiction to the required true convex bound K.

This finishes the only exceptional overage possibility. It also explains the exact cap-only counterexample from bb-only-convex-witness-refutation.md: a full B-prefix plus one terminal C label may indeed exceed F by one, but its forbidden convex witness is necessarily B-B here.

## Scope

The extra hypothesis is the total absence of C-B cups, not merely absence of C-B convex witnesses of a given size. Nothing here asserts that a general one-edge lower hull has this unimodal y sequence. All rank comparisons use actual common-edge witnesses, and all extremal exclusions use an explicitly constructed true upper cap and the strict lower cup. No external ETV refinement or computation is used.
