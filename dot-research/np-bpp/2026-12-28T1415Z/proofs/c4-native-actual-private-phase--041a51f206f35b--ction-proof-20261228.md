# Character-translated private phase banks and dominant-product affine ties, exact and paid near contraction

C4. Distinct from prior C3 conditional private Fourier messages/dominance and C4 signed exchangeability: actual affine ties can reduce dimension even with different coefficient magnitudes or translated conditional fields, and with measured nonzero pairwise interactions. Fully mechanical pair or independent-bank scan on any verified basis; repeated ties preserve the actual odd chart as a restricted affine chart. No generic number of qualifying pairs or inexpensive contraction sequence. No new actual stock, raw or tuning.

## 1. Disjoint selected phase bank, exact character/scale hash and affine tie

On actual verified odd affine chart in phase basis, coalesce true physical W=C+sum_v c_v chi_v as preceding proof, c in signed character physical weight units, absent0. Split phase coordinates into outside x and selected y_i. Require mechanically from ACTUAL NONZERO NET coefficient support that every normal intersects selected coordinates in at most one bit. (A sufficient acquisition is any independent set of the support cooccurrence graph on fixed basis coordinates; e.g. greedy maximal independent set, no optimum claim.) Then identically for ALL phases,
    W(x,y)=A(x)+sum_i (-1)^y_i F_i(x),
where each F_i is actual signed Fourier bank of terms having unique selected coordinate i, after removing that coordinate's character. Nothing assumed about outside dependence. For fixed x the selected bits independently minimize, value A(x)−sum_i |F_i(x)|.

If F_i=0 identically it may be fixed arbitrarily for optimization. For remaining fields, suppose a group has
    F_i(x)=a_i chi_(u_i)(x) P(x)
for a common nonzero actual Fourier function P, rational a_i≠0 and outside normal u_i. Set epsilon_i=1 iff a_i<0. All contributions become |a_i| (-1)^(y_i+u_i dot x+epsilon_i) P(x). For fixed outside x all are simultaneously minimized by one common gauged sign (if P=0 all choices optimal). Thus enforce affine ties
    y_i+u_i dot x+epsilon_i = y_j+u_j dot x+epsilon_j
to any group representative j. This leaves one phase per group instead of all its original phases and preserves global minimum of TRUE W. Different groups disjoint and no selected-selected objective cooccurrence, so choose ties simultaneously; dimension drop equals number removed selected coordinates. This is generally NOT a symmetry of the objective: scalars |a_i| differ, sign or character shifts differ. It is exact existence/optimization-preserving recourse, NOT necessary pins and NOT all-target count preservation.

Complete polynomial hash recognition of scalar-character equivalence among measured finite nonzero field banks. For every anchor u in support of F_i, coefficient a=c_u≠0, form canonical candidate list of all pairs (v+u,c_v/a) sorted by normal representation, with normalized exact rational coefficient values. This is Fourier bank of chi_u F_i/a, including anchor coefficient1 at 0. Take lexicographically minimum candidate, storing chosen anchor u_i and its original a_i. Two fields have same key iff they differ by a nonzero rational scalar and an outside character shift: if keys equal, reconstructed P gives displayed equality. Conversely proportional-character translated supports biject their anchors and yield the SAME sets of normalized candidate banks, hence same minimum. No lossy hash reliance; compare full exact keys. Polynomial total work in sum of squared field support sizes and bit precision, no enumeration of all outside phase assignments. This detects every such equivalence for the selected independent bank but does not claim an optimal global split or tie sequence.

## 2. Stronger dominant PRODUCT sign compatibility for an actual pair

On any current verified affine chart choose any two distinct remaining basis phase coordinates i,j and outside x; exact coalesced W has unique decomposition
    W=A(x)+s_i F(x)+s_j L(x)+s_i s_j G(x),
where s_i=(-1)^y_i, s_j=(-1)^y_j. F,L,G are actual signed Fourier banks partitioned by support pattern 10,01,11 in these coordinates; outside normals obtained by removing the two coordinates. If no active normal contains both, G=0. We allow a measured nonzero G below.

For any outside character shift t and sign sigma=±1, define q(x)=sigma chi_t(x). Restriction s_j=q(x)s_i is the ACTUAL affine relation y_j=y_i+t dot x+epsilon, epsilon=0 for sigma=1 and1 otherwise. For fixed x, minimum subject to tie is
    m_plus=A+qG−|F+qL|.
Minimum on opposite relation s_j=−q s_i is
    m_minus=A−qG−|F−qL|.
Unrestricted local minimum min(m_plus,m_minus). If q F L>=0 pointwise, two unary fields have compatible preferred signs after gauge, and |F+qL|>=|F−qL| (true if either vanishes as well). Hence, if additionally qG<=0, m_plus<=m_minus: exact optimum-preserving affine tie. In particular when G=0, only product nonnegativity needed, broader than proportional fields. For arbitrary F,L compute product H=F L as exact Fourier group convolution
    H_v=sum_{a+b=v} F_a L_b.
Potential support at most |supp F| |supp L| and polynomial arithmetic. If H=0 identically, product sign nonnegative for any q. Otherwise if some coefficient H_t satisfies
    |H_t|>=sum_{v≠t}|H_v|,
then choose sigma=sign(H_t); multiplying by q makes constant coefficient |H_t| and other absolute sum as on RHS, so qH>=0 for EVERY outside phase. Mechanically detect any such dominant coefficient; no outside assignment enumeration. If interacting G, verify sigma G_t+sum_{v≠t}|G_v|<=0 from its actual bank to certify qG<=0, or use paid variant. Product sign test can accept many fields not scalar-character proportional (e.g. one outside bit x, F=2+chi_x, L=3−chi_x are not proportional under either shift, product 5+chi_x>=0; q=1 tie works even with G=−1). This example is a pure algebra sanity, not a new physical source.

## 3. Certified paid tie loss and cumulative actual near objective

For any chosen t,sigma (not necessarily exact dominant), compute rational nonnegative
    delta = max(0, sum_{v≠t}|H_v| − sigma H_t),
    gamma = max(0, sigma G_t + sum_{v≠t}|G_v|).
Absent H_t/G_t interpreted0. Then uniformly q F L>=−delta and qG<=gamma by coefficient triangle inequalities. Units: delta is squared physical W units, gamma physical W units. If qFL>=0, absolute-value difference |F−qL|−|F+qL|<=0; otherwise it equals 2 min(|F|,|L|), which is <=2 sqrt(|FL|)<=2 sqrt(delta). This is the exact elementary identity for opposite signs (when one zero it gives0). Hence conditional loss of the tied minimum compared to unrestricted minimum is
    m_plus−min(m_plus,m_minus)
       = max(0,2qG+|F−qL|−|F+qL|)
       <=2gamma+2 sqrt(delta).
True pointwise bound, not expected cost. Choose rational rho>=sqrt(delta) and charge loss ell=2gamma+2rho. For ordinary physical half-integer signed coefficients, H has quarter-integer coefficients, so delta∈(1/4)Z_nonnegative, and exact rho=ceil_sqrt(4delta)/2 suffices (integer square-root verified by squaring, zero exact). Can use finer rational ceiling if budget desired, with polynomial bits. For more general rational bank clear denominators or choose dyadic rational upper verified by square comparison. No irrational numeric optimization assumed. If delta=gamma=0 charge0 and exact tie. For exact noncooccurring fields, dominant product test is special case. Candidate q scan t in support of H or G and t=0, sigma both; sufficient measured proposals, not complete sign-compatibility characterization. Can also use translated-scale hash for exact zero-cost proposals. More expensive verified pointwise sign proof can replace coefficient bound if available.

To apply tie, SUBSTITUTE y_j=y_i+t dot x+epsilon into actual coefficient dictionary and affine physical readouts. Each old character maps to ONE new character with affine sign factor; coalesce equal projected normals exactly, include zeros in constant. No objective term approximation needed; support count cannot increase and physical coefficient denominators remain half-unit; absolute total coefficient mass does not increase under coalescing (constant separated), bit lengths bounded from physical N. Remaining independent coordinate phases stay free; eliminated phase represented exactly. Physical word reconstruction uses the affine substitutions, so all original odd constraints remain valid. Every repeated tie reduces dimension by exactly1 because it solves one free coordinate using others. No conflicting fixes among surviving free coordinates.

For every current chart, the true minimum after a certified tie increases by at most ell (choose any actual current optimum, hold its outside fixed and minimize tied pair). Consequently a sequence of such certified ties with recomputation of actual signed bank at each step preserves
    OPT_current <= OPT_initial + sum_steps ell_step,
and exact zero-cost ties preserve optimum. All charts nested; ties are existence-safe when charge0 and otherwise measured near-optimum-safe, never claim they hold for every exact target. For an initial chart containing a true exact YES, OPT_initial=N/3. If final reduced chart optimized exactly (or with separately approved bound), then W−N/3 <=sum ell. Odd identity 3W=N+2Q3 and arbitrary deletion to legal weight floor(N/3) give physical row parity residual
    D <= 3(W−floor(N/3))
      <= 3 sum ell + (N mod3)
on exact YES. Verify actual original weight/residual after backfill. This is intended legal weight-capped odd-word trim, not a claimed packing. Actual row gap NO rejects every sufficiently verified legal near witness as usual promise; if not enough budget/rank reduction stop UNKNOWN, no blanket exact/gap NO. No solver lower bound.

Mechanical iteration: fixed verified basis, at every stage scan all remaining coordinate pairs, form actual F,L,G by normal support patterns, apply exact translated/hash or dominant product criterion, or certified nonnegative charges within selected total budget. Choose first exact or any fixed measured lowest charge pair; dimension decreases at most initial d times. Polynomial arithmetic and work in input per iteration (pair fields ≤original support, convolution ≤support squared, coefficients bits polynomial). This algorithm mechanically acquires the ties, no hidden split or target supplied. Can restrict to G=0 for simpler structural path; interacting formula is valid independently. It does NOT prove a useful pair exists at every large unresolved node, nor that greedy charge choice finds hidden good sequence. If terminal dimension O(log N)/O(log²N), exact enumeration gives P/QP respectively under measured near budget; otherwise this is only preprocessing.

## 4. Pure algebra checks only

Standalone replay `../replay/c4-synthetic-fourier-private-pair-affine-tie-dominant-product-sign-interaction-paid-loss-rational-replay-20261228.js` tests all 9 possible integer coefficient banks per F,L,G on one outside bit, 729 triples, both shifts and signs each =2916 ties, 5832 conditional phase checks. Exact convolution and pointwise product/interaction bounds, direct enumeration of four sign assignments, restricted minimum formula and rational-ceiling charge, including all 784 zero-charge cases, agree. Separately F=2+chi,L=3−chi,G=−1 returns exact0; F=1,L=chi_1+chi_2+chi_(1+2),G=0, shift1 returns delta1, gamma0, bound2 on all four outside states. No physical source or new actual census claimed, proof algebraic.
