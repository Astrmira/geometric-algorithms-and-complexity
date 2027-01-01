# Incoming color-poset height layers: exact endpoint-capacity bound, sharp layer realizations, and a depth-only quadratic obstruction

**Status: proved for every actual GP triangular-hull all-three-copoint stock, independent of any hierarchical decomposition.** Gives a second explicit parameter-dependent cardinality inequality by class-poset layers, sometimes stronger than the earlier rank-grid argument. Its worst unconditional cubic coefficient is again 1/3, not the desired 1/6. Each layer inequality is attained in an infinite actual two-parameter family, which also disproves a tempting stronger dependence on clique slack alone.

## 1. Exact height layers and antichain roles

Normalize pair-generic tropical coordinates as (a,b,0), c=a−b. The three directed maximum-coordinate classes are strict posets; actual triangular-hull GP stocks with exactly three copoints at every interior root give this exact model by log barycentric coordinates. All finite pair-generic tropical stocks admit actual rational GP representations preserving these class systems.

Fix role 0. Its directed class-poset relation is x→y of class0 iff a_x<a_y and c_x<c_y. Its incoming height h(x) is the largest number of points in a directed class0 chain ending at x, including x. A direct edge raises height strictly, so every level A_t={x:h(x)=t} consists of mutually incomparable pairs in this poset. Any such pair must have omitted class0, since neither direction has class0. Thus A_t is exactly a role0 clique (ordered by a increasing and c decreasing), of size k_t≤w_0=G({1,2}).

We use G_i=G({i}), the inflated clique capacity when role i is externally forbidden, and g=G(∅). Pure role widths w_i=G({0,1,2} minus {i}). Every nonempty stock has all these widths at least one. Earlier results give G_i≤g−1,w_i≤g−2.

## 2. Two endpoint inequalities for every height layer

Let A_t be any nonempty level of size k. Take its smallest-a root x. By definition there is a directed class0 chain Y of exactly t roots ending at x. Every root of Y has a≤a_x=min_(u∈A_t) a_u. Hence any pure role2 clique from Y is compatible with the entire role0 clique on A_t, by the exact cross-role criterion a_role2≤a_role0. Shared copies at a common root pose no issue. We conclude
    w_2(Y)≤G_1(P)−k.
Also w_1(Y)≤w_1(P), and G_0(Y)≤G_0(P), by inclusion. Every pair of Y has directed class0 in one direction and another class in the reciprocal direction, so no pair has omitted class0. The two-role reverse-end rank code from the preceding exact theorem is therefore injective on Y itself (no same-role0 fiber of size greater than one). Its positive rank pair (d,i) satisfies d≤w_2(Y), i≤w_1(Y), d+i≤G_0(Y). Counting all possible pairs gives
    t ≤ S_1(k)
      := Σ_(d=1..min(w_2,G_1−k)) [ min(w_1,G_0−d) ]_+.
Here and below an empty sum is zero and [q]_+=max(0,q).

Independently take the smallest-c root in A_t and its class0 predecessor chain Z of length t. Every root of Z has c at most the minimum c in A_t, so all pure role1 copies of Z are compatible with the entire role0 clique on A_t. The corresponding width constraint is w_1(Z)≤G_2−k. The same pair-code count gives
    t ≤ S_2(k)
      := Σ_(i=1..min(w_1,G_2−k)) [ min(w_2,G_0−i) ]_+.
Both bounds hold for the same actual A_t; their witness predecessor chains need not be the same. This is a height-layer argument, not a statement about a separate hypothetical forward-rank compressed grid.

## 3. Exact global cardinality consequence

Both S_1 and S_2 are nonincreasing in k. For any k≥1, every height t with k_t≥k obeys t≤min(S_1(k),S_2(k)). Heights are positive integers and all k_t≤w_0. Counting the integer levels and exchanging the finite sums proves
    N_inner = Σ_t k_t = Σ_(k=1..w_0) #{t:k_t≥k}
       ≤ Σ_(k=1..w_0) min(S_1(k), S_2(k)).
The same bound holds for every pivot role after permuting the three coordinate labels. Take the minimum over them and, separately, over the earlier two-pair rank compression bound and the sharp two-role parameter product. These are independent bounds; this proof does not claim a pointwise comparison for every capacity table.

For the universal estimate use w_i≤g−2,G_i≤g−1. Then for k=1,...,g−2,
    S_1(k),S_2(k) ≤ Σ_(d=1..g−1−k)(g−1−d).
Summing in k and reversing the triangular sum gives exactly
    N_inner ≤ Σ_(q=1..g−2) q²
            = (g−2)(g−1)(2g−3)/6.
This recovers the earlier general leading coefficient 1/3 by a genuinely different argument and sometimes improves the explicit capacity-dependent bound. It does not yield the unresolved sharp coefficient 1/6.

## 4. Exact attaining family for the layer inequality

Take integers k≥2 and s≥0. Construct k macro children placed in increasing order along a true omitted0 chain, with earlier children seeing later in class1, later seeing earlier in class2. For example use scaled normalized macro vectors (j,2j,0) on which the stated pair maxima and minima hold, then insert sufficiently small local tropical vectors to preserve all cross-child comparisons exactly.

In child j=1,...,k, put
    u_j=k−j+s+1,   v_j=j+s.
Use a layered permutation with u_j consecutive blocks in increasing b order, each of v_j roots, a decreasing within each block, a increasing between blocks, and inter-block a gaps chosen large enough that c also increases between blocks. This is a true pair-generic tropical stock and a *total directed class0 chain*: in increasing a, every pair has class0 in the forward direction because both a,c increase. Within a block the omitted type is role2, between blocks role1. Pure role1 and role2 widths are u_j and v_j, respectively. The pure role0 width is one. Its two-role capacity G_0 equals u_j+v_j: choose all v_j role2 copies from an initial appropriate block, then one role1 copy from each block starting at the last-in-b element of that block, or use the evident width-sum upper and this matching clique. Its total inflated capacity is u_j+v_j+1 by the role0 width and strict decrement. Thus the full child has u_jv_j roots and capacity k+2s+2.

Prune each child to exactly
    t=(s+1)(k+s)
roots, retaining any subset of that size. This is possible since u_jv_j≥(s+1)(k+s), with equality in the first and last children (which are left unpruned). Every retained child remains a directed class0 total chain. Across different macro children no pair is comparable in the class0 poset (omitted0), so the entire stock is a disjoint union of k such directed chains. Consequently every incoming height t'=1,...,t has exactly k roots.

For completeness the entire inflated capacity table, in external-bitmask order 0,...,7, is
    [k+2s+2, k+2s+1, k+s+1, k+s, k+s+1, k+s, k, 0].
Here is a direct check. Pure role0 copies can be chosen one per child; pure roles1 or2 cannot span two children because the inter-child pair forbids those directions respectively. Their maxima are k+s, attained by a full endpoint child. For G_1 (roles0,2 allowed), a clique hitting first occupied child j and last l>j can take at most v_j+1 copies in its first child (class1 already excluded) and one role0 copy in every other occupied child, since each has an earlier child blocking role2. Its size is at most v_j+1+l−j=l+s+1≤k+s+1. A singleton child has same upper. Equality in the last full child follows from strict decrement on its pure role2 width. The symmetric argument gives G_2=k+s+1. For G_0 (roles1,2 allowed), when more than one child is occupied, only role2 can survive in the first j and only role1 in the last l, intermediate children have both blocked; hence at most v_j+u_l≤k+2s for j<l. One full endpoint child gives G_0=k+2s+1. For the full g, first/last occupied j<l give at most v_j+1 and u_l+1 respectively, intermediate children at most one each (only role0). The total is at most
    v_j+1+u_l+1+(l−j−1)=k+2s+2.
A single child is also bounded by k+2s+2. Taking first and last endpoint's appropriate optimal capacities and one role0 copy in all intermediate children realizes equality. All cross-compatibilities follow from the uniform macro pair classes. This proves every table entry even after pruning.

Now at any layer of width k, the two bounds in §2 each equal
    S_1(k)=S_2(k)= (s+1)(k+s)=t
because G_1−k=G_2−k=s+1 and G_0=(s+1)+(k+s), so the relevant rank rectangle fits its triangle completely. In particular the deepest level t attains the layer inequality exactly. The number of roots is kt. Every stock is actual by integer tropical substitution and the exponential-barycentric GP bridge. This proves that the two endpoint inequalities are jointly sharp on this capacity family; it does not assert that summing the layercake bound is sharp on every stock.

## 5. A natural stronger depth-only conjecture is false, even asymptotically

A tempting strengthening would be that a layer of width k has height t≤binom(g−k+1,2) (or approximately (g−k)²/2), which upon summing width versus height could give the desired leading coefficient. The exact family in §4 disproves this. Already k=10,s=1 gives g=14, layer width10 and height22, while binom(5,2)=10. In general k=10h,s=h gives g−k=2h+2, t=11h(h+1), whereas binom(g−k+1,2)=binom(2h+3,2)~2h². The gap factor tends to 11/2. Thus a universal bound quadratic only in slack with that constant is false even at growing scale in a simple actual lex architecture. With s=0, t=k and g−k=2 is constant, so even allowing any fixed polynomial of slack alone fails to control layer height. This is a genuine obstruction to a layerwise proof mechanism, not a counterexample to the overall conjectured N_inner≤binom(g,3).

## 6. Standalone exact controls

Run node check.js. It verifies the endpoint inequalities on 1,472 pair-generic random stocks of up to 32 roots and 19 structured physical tropical banks, including k=10,s=1. The exact capacity-table and layer verification uses 62,892 endpoint comparisons, 20,148 layercake bounds and 4,473 cardinality checks across all pivots. In 2,132 pivots the new explicit table bound is strictly smaller than the earlier two-pair compression expression, while in 856 the old expression is smaller; hence keep both. The structured families also have all 76,296 within-child and cross-child exact sector comparisons checked and every capacity entry verified. The analytic constructions and inequalities are independent of this finite replay.
