# One-forest EX379 routing and one-role fractional decomposition corollaries

## Operational exact corollary

Use the established exact cell-wire construction and operational equivalence from the separate EX379 packet. Fix nonnegative integer middle and final role widths u_x,v_x on a consistent three-order stock. Suppose the middle opposing order N_1 is a rooted forest, and u is nondecreasing toward descendants. (In particular this includes all u=v=1 in every unit one-forest stock.) The preceding monotone-layer theorem proves for EVERY nonnegative real role-0 price vector w:

  V(w,u,v)>=sum_x w_x u_x v_x.

The direct chain-cover support-function equivalence now gives an actual feasible rational fractional chain cover for demands d_x=u_xv_x by the true pair-cell admissible role-0 chain families. This is stronger than an inequality for w identically one. Clear one common denominator M of the rational cover. For every integer alphabet Q>=2, choose the indicated direct-sum branch in each of the M independent copies of each cell tensor. Since branch selection is a local restriction on the common direct-sum index, this supplies at least M d_x independent copies of the Q-valued root wire at x, for all x simultaneously. Contract surplus endpoints to fixed dual basis covectors. Thus the target tensor I(Q)^M is an exact local restriction of the true cell-bank tensor T(Q)^M for all Q; M is independent of Q and there is no catalyst.

Under the stipulated OpenAI paper *Euclidean geometry in the asymptotic spectrum of tensors*, November 24, 2026, Theorem 1.1 and local restriction monotonicity, for arbitrary positive auxiliary Euclidean root-wire prices w_x, this means

  H(T(Q)^M) >= H(I(Q)^M)
              = M log_2 Q sum_x w_x u_x v_x.

The finite branch selector surcharge divided by M log Q vanishes uniformly at each fixed auxiliary placement. This recovers the exact weighted count inequality through the specified EX379 spectral route, now with a feasible protocol in the proved structural class. The supplied theorem is used exactly as stipulated, not reproved. Source:
https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026

This does not give an integral single-copy chain cover, and does not construct a general protocol outside one-forest monotone-width stocks.

## One-role fractional decomposition bound

For arbitrary unit weak consistent stocks, fix any role r and its previously established local conflict circle graph G_r. Its vertices are roots; an edge is a role-r comparable pair lying jointly in the local opposing rectangle of at least one root of the original stock. Every independent vertex set S has the one-local-role condition q_r=1 within its induced stock. Indeed an induced local rectangle violating that condition would contain a role-r comparable pair of distinct S roots and hence an edge of the original conflict graph; its predecessor root remains in S, so certainly existed in the full stock.

The just-proved one-forest theorem applies to S alone and yields |S|<=|D(S)|<=|D(P)|, since taking a subset cannot create new degree triples. For a fractional coloring with weights lambda_S on independent sets that cover every root to weight at least one, sum to obtain

  n <= sum_S lambda_S |S|
    <= chi_f(G_r)|D(P)|

at the fractional chromatic optimum. Minimize over the three roles. This factor improves the earlier product of three ordinary color numbers from three jointly local-one forests; it needs only ONE role's color factor, and uses its fractional optimum. The prior local conflict construction proves G_r is a circle graph of clique number k_r=max_x q_r(x). Thus, by the Davies circle-graph chromatic bound O(k_r log(2+k_r)), one obtains

  n <= O(min_r k_r log(2+k_r)) |D(P)|,

with exact factor one when any k_r=1. Reference: J. Davies, *Improved bounds for colouring circle graphs*, arXiv:2107.03585, https://arxiv.org/abs/2107.03585 (used through the earlier conflict-graph packet). No claim of a better-than-logarithmic fractional graph coloring theorem is needed. Circle-graph coloring alone is not an exact unrestricted direct-count proof; the one-forest theorem is a genuine standalone direct result.

The same fractional argument works for any weak forest splitting cover, using independent sets replaced by induced one-forest subsets, and may improve the factor further.

## A new optional conjecture

The natural full-weight forest extension removes the monotone-u condition: for every single opposing forest and arbitrary nonnegative real widths, does Vol D>=sum_x w_0(x)w_1(x)w_2(x) hold? This is distinct from the unit theorem (already proved) and would extend the explicit EX379 protocol to every integer demand profile in that class. The proof of the monotone layer theorem cannot simply be asserted here: both its pointwise height domination and even total active-layer volume domination can fail without monotonicity. A heavier ancestor can represent one active width while numerous lower-weight descendants represent another, so optimum antichains can switch. A successful proof would have to pay this cross-layer conflict using genuine outer-axis capacities rather than silently exchanging max and integral.

The finite exploratory script retained as `check-weighted-exploratory.js` tests 12,000 random ordered forest stocks, allowing arbitrary high variation and zeros in all the integer width arrays, and found no violation (minimum slack zero). This is explicitly ONLY finite evidence for the arbitrary-weight conjecture, not its proof.
