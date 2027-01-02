# Dominating layer transport for monotone role widths on an opposing forest

## Statement

Use the weak consistent strict three-order model, cyclic compatible role chains, and the opposing forest N_1 from the unit one-forest theorem. Assume all upper ideals in N_1 are chains. Let w_0,w_1,w_2 be arbitrary nonnegative real role widths. The additional assumption is that w_1 is nondecreasing from ancestor toward descendant: if x is a descendant of y in N_1, then w_1(x)>=w_1(y). The degree body is the finite union of boxes anchored at zero, with each side the total weight of the corresponding role chain in a compatible triple.

**Theorem.** Vol D >= sum_x w_0(x) w_1(x) w_2(x).

More precisely, let active set P_t={x:w_1(x)>=t} for t>0, with its induced three orders and widths (w_0,1,w_2). Let its body be D_t. At every fixed positive outer degree pair (i,k), the full weighted middle-axis height H(i,k) dominates the integral of the active-body heights h_t(i,k). Consequently

  Vol D >= integral_0^infinity Vol D_t dt
        >= sum_x w_0(x)w_1(x)w_2(x).

The first inequality is a geometric layer transport, not the generally false claim that a maximum commutes with integration. The monotonicity assumption on w_1 is essential in this proof. The other two width arrays are completely unrestricted.

The second inequality uses the preceding weighted exact box substitution with middle width identically one, which proved the one-forest count for arbitrary nonnegative real widths in the other two coordinates. It follows by independent rational axis scalings and finite-box volume continuity from integral fibre replacement.

## Weighted induced leaves

Recall a=I_0,c=I_1,d=I_2. In N_1 increasing d gives a preorder, increasing c reverses ancestor directions but puts distinct disjoint subtrees in the same left-to-right order. Denote the subtree leaf interval by [ell(x),r(x)].

For nodes p,q, write B(p,q)={x:c_x>=c_p,d_x<=d_q}. It is ancestor closed. Its induced leaves under N_1 are p,q and the original leaves strictly between their subtree leaf intervals if r(p)<ell(q). Otherwise it is a chain or empty, consisting of common ancestors of p,q (including the shallower endpoint when comparable). These statements were proved by subtree classification in the unit one-forest theorem.

For any ancestor-closed set B, its maximum weighted antichain width with respect to w_1 equals the sum of w_1 over the induced leaves of B: choose those leaves, and for any other antichain choose distinct induced descendant leaves (the subtrees are disjoint), whose weights are at least the respective antichain weights. This uses the assumed monotonicity. In particular the maximum weighted role-1 chain width in B is this sum.

The active stock P_t is descendant closed; restricting N_1 to it preserves the forest property. The induced leaves of B intersect P_t are exactly the induced leaves of B that lie in P_t. In fact any active internal node in B has a descendant induced leaf of B, which is active by monotonicity. Conversely an active induced leaf cannot acquire a descendant by restriction. Thus the weighted width of B is exactly the integral over t>0 of these active induced leaf counts. This remains valid for zero weights.

## Canonical extrema at each outer degree pair

Use full-stock weighted outer chain capacities: A(p) is the largest role-0 chain weight ending at p and B(q) (the capacity, not the preceding rectangle) the largest role-2 chain weight starting at q. Outer chains ending at p and starting at q lie wholly in the corresponding opposing subtrees, by comparability in N_1 and the direction of their shared increasing ranks.

If either family of nodes with A(p)>=i or B(q)>=k is empty, every height in question is zero. Otherwise define

  r_i=min{r(p):A(p)>=i},
  ell_k=max{ell(q):B(q)>=k}.

Choose a node p attaining r_i, deepest among the qualifying ties, and q attaining ell_k, deepest among the qualifying ties. This is well-defined: roots sharing a last leaf form one ancestor chain, as do those sharing a first leaf. Here deepest means descendant of all other ties.

### Positive-gap case r_i<ell_k

The chosen subtrees are disjoint, p left of q. Outer chains of weights at least (i,k) ending at p and starting at q are automatically compatible in the shared a cut: all a ranks in the left subtree strictly exceed all a ranks in the right subtree. The full weighted middle width in B(p,q) is therefore achievable at the fixed outer degrees. Write its induced leaf set as

  F={p,q} union {original leaves u:r_i < index(u) < ell_k}.

We prove that for each t>0, h_t(i,k)<=|F intersect P_t|. Take any compatible active-stock outer chains of these degrees, with role-0 last endpoint p' and role-2 first endpoint q'. Their endpoints qualify in the full-stock capacity families (any active chain is also a full chain). Write r'=r(p')>=r_i and ell'=ell(q')<=ell_k.

If r'<ell', their possible active middle width is exactly the number of active leaves in the corresponding rectangle B(p',q'), by the forest antichain rule. Its induced leaf set is {p',q'} plus original leaves strictly between r',ell'. There is an injective map into F that sends each active leaf to an active leaf or equally active root:
- p' maps to p if r'=r_i, since p is the deepest qualifying tie and is thus descendant of p'; otherwise map p' to the original leaf of index r', which is a descendant of p' and strictly interior to the gap r_i<ell_k.
- q' maps to q if ell'=ell_k, since q is deepest; otherwise map q' to the original leaf of index ell', which is a descendant of q' and strictly interior.
- Every strictly intervening original leaf maps to itself.
All these targets are distinct because r'<ell' and the interior leaves lie strictly between; endpoints tied with the canonical boundary map to p/q, not interior leaves. Monotonicity makes the images active if their sources are active.

If r'>=ell', the corresponding rectangle is a chain or empty, so its active width is at most one. Suppose it has an active node z. By the nonseparated rectangle classification, z is an ancestor of both p',q', allowing equality. Hence its leaf interval [ell(z),r(z)] satisfies ell(z)<=ell(q')<=ell_k and r(z)>=r(p')>=r_i; the two closed leaf intervals intersect. If the intersection contains an index strictly between r_i and ell_k, the original leaf there is descendant of z and active. Otherwise the intersection consists only of one or both endpoints. If it contains r_i and r(z)>r_i, p shares leaf r_i with z but ends there strictly before r(z), so p is a descendant of z and is active. If it contains r_i and r(z)=r_i, then r(p')=r_i (sandwiched between r_i and r(z)); p' is a qualifying tie and p is descendant of p', thus also of z. The mirrored argument holds at ell_k: if ell(z)<ell_k then q must be a descendant of z; if ell(z)=ell_k then ell(q')=ell_k and q is descendant of q', hence of z. In every case F has an active member. This includes adjacent leaf indices, where there is no interior index and the intersection can consist of both endpoints.

Thus all possible active witnesses have middle width at most |F intersect P_t|, for every t, with the SAME canonical pair p,q. Integrate, using finiteness:

  integral h_t(i,k) dt <= sum_{x in F} w_1(x) <= H(i,k).

### No-gap case r_i>=ell_k

No qualifying endpoints can have separated subtree intervals in the correct direction. Every active witness rectangle therefore has width at most one. The height h_t(i,k) is either zero or one; it is nonincreasing in t since active stocks are decreasing and their nonmiddle weights and induced order relations stay unchanged. If h_t=1, the witness middle singleton itself has full weight at least t, and the same compatible outer chains are available in the full weighted stock. Consequently H(i,k)>=t for every t with h_t=1. This bounds its integral by H, even when the positive threshold set has no endpoint included.

## Fubini and conclusion

All box widths are finite. The heights are nonnegative bounded measurable functions, and for the active stocks only finitely many levels change. Integrating the pointwise domination over i,k>0, Fubini gives

  Vol D >= integral Vol D_t dt.

Each induced active N_1 remains a forest with middle weight one, so the weighted box-substitution base gives Vol D_t >= sum_{x in P_t} w_0(x)w_2(x). Integrate again, using integral 1_{w_1(x)>=t} dt=w_1(x). This gives the claimed product sum.

There is no actual additivity/realization assumption; this therefore holds for every actual triangular macro with these rank and weight hypotheses. It does not prove arbitrary nonmonotone weights. The monotone hypothesis specifically lets a single canonical rectangle simultaneously dominate every layer, even though the maximizing active outer chains may change with the layer. For genuinely arbitrary weights the equality of weighted width with the sum of induced leaf weights can fail (a heavy ancestor may dominate several descendants), so applying this proof without monotonicity would be incorrect.

## Independent controls

Run `node check.js`. It generates 3,000 weak consistent random ordered forests with n=1..13 and integer role-0/2 widths, choosing nonnegative integer middle widths monotone down each ancestor chain. It computes the original full weighted chain-cut tables and each active layer's tables independently. For every positive outer degree pair, it compares the actual full weighted H to the exact sum of active heights. In the positive-gap case it also recomputes the canonical interval and per-layer active leaf set, explicitly checking domination against the separately computed optimum; the no-gap case checks every active height is at most one. The final exact volumes compare full weighted volume, sum of layer volumes and sum of products. The proof establishes the real-valued result beyond these integral controls.
