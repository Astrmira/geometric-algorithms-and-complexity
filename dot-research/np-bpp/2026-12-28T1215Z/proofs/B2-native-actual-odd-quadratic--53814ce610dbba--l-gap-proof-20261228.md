# Logarithmic-adhesion actual block messages via optimal quadratic/unary majorants

2026-12-28 C7. Generalizes previous exact adhesion-one/two actual witness message recursion and two-bit unary majorant. Higher-arity true cost tables may be nonlinear; compute best uniform upper approximating degree<=2 (or degree<=1) polynomial by exact LP, pay only measured error, preserving compatibility with signed quadratic dense/sparse block backends. Structural bound by actual owned subtree terminal cuts. Standard finite-table polynomial approximation, Walsh expansion and mincut credited; no generic small majorant error or arbitrary tree decomposition.

## 1. Verified actual quadratic block tree and higher-arity child tables

Keep actual verified global odd affine chart, complete original selected weight W, retained quadratic W_low after nonnegative high-support objective exceptions H_net: W_low<=W<=W_low+H_net for all chart vectors. Actual retained objective terms (constant, unary, pair residual) each assigned to exactly one bag containing coordinates on supplied or mechanically verified block tree. Each coordinate's bags connected (running intersection); original pair graph covered, unique actual term owners. Every adjacent bag intersection size<=k, now k may logarithmic/polylog rather than2. Bags themselves can be large. No hard feasibility constraints inside soft quadratic objective domain, all binary chart assignments allowed; every separator pattern extends some assignment (actual odd parity automatic). This ensures finite response costs, not arbitrary infinity-containing relation tables.

For rooted bag B and parent separator S0, true subtree minimum f_B(s0). Children C have interface subsets S_C⊆B. Same exact recursion as previous:

    f_B(s0)=min_{z_B matching s0} [ own_B(z_B)+sum_C f_C(z_B|S_C) ].

Compute each child's table m_C over ALL 2^{|S_C|} parent assignments of ACTUAL ATTAINED retained original subtree costs, with stored actual child assignment backpointers. Inductive bound f_C<=m_C<=f_C+E_C uniform across patterns. Exact arbitrary m_C can have degree up to |S_C|, so cannot automatically add as quadratic. Instead acquire an upper majorant as follows.

## 2. Exact optimal uniform degree-r majorant on actual table

For actual finite table m(s), s∈{0,1}^l, l<=k, choose r=1 or2. A multilinear real polynomial of degree<=r

    g(s)=sum_{J⊆[l], |J|<=r} a_J prod_{j∈J} s_j

has O(l^r) coefficients. Compute EXACT rational LP

    minimize t >=0,
    m(s) <= g(s) <= m(s)+t    for EVERY 2^l binary pattern s.

All constraints explicit (table acquired exactly already, not inferred unseen patterns). Feasible constant g=max_s m, t=max m−min m, so bounded optimum attained; degree-r polynomial values on cube determine its coefficients uniquely via finite differences, with bounded values and t<=range giving bounded coefficients, if needed. LP rational exact polynomial in 2^l and coefficient/table bit lengths. Store optimum polynomial and measured uniform upper error t (or a verified feasible majorant if using another backend). This is optimal uniform majorant charge for that ACTUAL already approximate witness table, not unknown f.

An equivalent standard symmetric approximation observation: optimum t=2 times best symmetric sup-norm degree-r approximation error, since shift a symmetric approximant up by its error yields a majorant of width2error, and shift a majorant down by t/2 yields symmetric error<=t/2. Optional exact computable alternative Walsh tail: expand m=Σ_J mhat_J χ_J on binary cube, χ_J=prod_{j∈J}(1−2s_j), coefficients via Walsh averages (fast transform O(l2^l)). Truncate to |J|<=r, polynomial p, tail T=sum_|J|>r |mhat_J| gives |m−p|<=T; g=p+T is valid upper majorant with t<=2T. LP optimal no worse. For l=2,r=1 this matches prior |mixed difference|/2 bound. Not claiming generic small tail/pay.

Degree r=1 adds only constants/unary terms to parent, preserves its original pair coefficient matrix and pair graph. Degree r=2 may add arbitrary signed pair coefficients on separator pairs, so RECOMPUTE actual parent's updated quadratic graph, widths, active-variable count and signed Frobenius derivative sampling parameter. No automatic favorable density. Keeping exact table when already degree<=2 has t=0 (l<=2 special, prior theorem).

Bit control: m entries are costs of actual original retained term witnesses (never outgoing surrogate cost), sums of given integer actual residual/unary costs, bounded by original objective mass up to common fixed constant. If using exact rational weights, common input denominator product gives polynomial bits. Thus table entries have originally bounded arithmetic independent of recursion depth. Exact LP majorant coefficients polynomial bits in explicit 2^l table/constraint data; parent sums of rational coefficients across polynomial many children still polynomial bits (common denominator product bit lengths additive). No iterative coefficient blowup through recursively majorizing surrogate values: always reset outgoing m to actual attained original cost below.

## 3. Parent optimization and reconstruction; error/pay once

For each fixed parent separator assignment s0, use surrogate quadratic objective

    Gtilde_B(z_B)=own_B(z_B)+sum_child C g_C(z_B|S_C).

Run admitted actual signed quadratic exact sparse/dense additive backend with uniform absolute solve error e_B for each parent phase, reconstruct attaining local chart bits. Degree<=2 from each g_C, parent separator fixed removes variables/converts incident terms to unary, cannot increase the already updated quadratic matrix support/row squared-norms, so previously certified backend for same absolute e_B remains applicable. Dense derivative sampling supports signed rational coefficients by clearing a common denominator and scaling absolute error, same variance ratio; unary/constants exact. If updated matrix no longer within allowed backend cap, no generic completion. Number local solves <=2^k per bag.

For returned local z_B concatenate matching child ACTUAL stored witnesses chosen by their exact separator values. Running intersection ensures consistent global actual chart bit per coordinate; term owners unique, no cross-term missing. Compute m_B(s0) as ACTUAL retained subtree cost

    own_B(z_B)+sum_C m_C(z_B|S_C),

not surrogate g value. This is attainable (hence >=f_B). Comparison: for true optimal local z*_B conditioned on s0, child actual table error E_C and majorant t_C give

    Gtilde_B(z*_B) <= f_B(s0) + sum_C(E_C+t_C).

Returned approximate optimizer has surrogate <=that plus e_B, and its actual stored cost no greater than surrogate because g_C>=m_C. Hence

    f_B(s0) <= m_B(s0) <= f_B(s0)+ e_B + sum_C(E_C+t_C).

Store uniform E_B=e_B+sum(E_C+t_C). Every local backend error and every immediate child-majorant pay appears exactly ONCE in root accumulated bound, not 2^k times for table size or repeatedly paid at ancestors. Actual message cost used for next majorant, no inherited fictitious surrogate objective. Pay t_C computed on child already approximate ACTUAL table, inherited E_C separately counted in comparison; both legitimate.

At root empty separator, reconstruct actual global chart vector. All original physical rows odd by verified chart; objective full W<=min_chart W + H_net + sum_B e_B + sum_child pays t_C. On exact YES, W optimum=N/3; monotone odd trim gives true legal

    D <=3( H_net+sum e_B+sum t_C ).

Check actual final rows/material weight. For k=O(log N) explicit tables and LPs polynomial, at most2^k admitted local solves per bag; if dense/sparse backend times QP and table/witness data polynomial, QP overall (polylog k yields QP table sizes similarly). If measured total error <epsilon N/3, deterministic exact-YES vs legal fixedgap NO promise as previous. No universal small k/pay/updated atom parameter, no NO from cap failure. Unlike branching on all separators globally, exponential only individual adhesion size.

## 4. Structural sufficient bound via actual owned subtree terminal cuts

Given a child subtree with boundary S and original OWNED nonnegative pair residual terms w_e f_e and unary/constants. Suppose choose actual owned-subtree edge deletion F of weight lambda such that each remaining connected component meets at most r separator bits (r=1 or2). These are actual objective edges, not parent or virtual message edges. Dropping them gives lower retained response f0(s) that sums independent component response functions, each depends on at most r separator coordinates. Hence f0 is exact multilinear polynomial of degree<=r (every Boolean function on <=r bits has such representation); no claim one can solve it cheaply solely from component separation, this is existence/error bound. Nonnegative residual terms removed give for every separator pattern

    f0(s) <= f(s) <= f0(s)+lambda.

With computed ACTUAL witness table f<=m<=f+E, we have f0<=m<=f0+lambda+E. Therefore polynomial g=f0+lambda+E is a degree-r majorant of m with uniform pay<=lambda+E, and exact LP optimum t no larger. This is only structural upper estimate; algorithm can compute optimum t from actual m without knowing f0/E exactly beyond inherited bound. If substitute this upper estimate, may conservatively include inherited E in pay as well, but summing ACTUAL measured pay once and child error once as §3 avoids fictitious charge. No exact equality or generic small lambda.

Such sufficient cuts can be measured mechanically: for unary target r=1, for each boundary terminal compute mincut separating it from all other terminals merged to a sink, remove UNION of these actual owned cut edges. Any remaining component cannot meet two terminals, exact union weight lambda measured (<=sum cut capacities). For r=2, group terminals into specified singles/pairs, take isolating cut separating each group from all other groups (multi-source/sink exact mincut), remove union, leaving each component terminals within one group, thus <=2. Can compare alternative groupings where cheap; no guarantee low cut cost. Standard mincut, true owned nonnegative residual weights. Earlier l=2 unary mincut bound |mixed(m)|/2<=lambda+E recovered.

This extends mechanically identifiable small-adhesion hybrid decompositions with measured low-order interface cost, even when exact higher-degree messages would invalidate a dense quadratic backend. No universal low interactions, no arbitrary tree-atom solver, no new stock or NP claim.
