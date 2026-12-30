# Sparse weighted quadratic odd-chart core: paid objective cut, low width, and hybrid backend

2026-12-28 C7. Alternative to dense signed quadratic approximation after previous actual normal-bank graphic-deletion basis alignment. Direct objective-level edge payment on measured quadratic coordinate graph, no complete local original-factor menu acquisition needed. Standard weighted treewidth DP, fixed-minor edge decomposition, and branching credited. Actual original row parity chart retained throughout; no generic small width/exception acquisition.

## 1. Exact actual reduced objective as nonnegative residual terms

Keep previous verified actual affine odd chart x_i=a_i+ell_i·z on original physical material IDs, all true exact targets survive. Group equal restricted normals and opposite offsets, keep exact constants. Drop only nonnegative residual weights of selected high-support normal labels, measured H_net. Retained W_low is constant plus nonnegative individual unary and pairwise residual terms:

    W_low(z)=C + sum_j unary_j(z_j)
                    + sum_{e={i,j}} w_e f_e(z_i,z_j),

where f_e is binary indicator of XOR or complement (selected actual count from net normal group), w_e>0 measured residual multiplicity. Distinct pair supports grouped; signed quadratic expansion may have negative coefficients, but edge-payment reasoning uses these TRUE NONNEGATIVE residual terms, not deleting arbitrary signed polynomial coefficients. Sum_e w_e<=N. Previous exact inequality on ALL chart vectors

    W_low(z)<=W_full(z)<=W_low(z)+H_net.

Constants and all actual original rows/material IDs remain; objective omissions do not modify actual chart or physical parity. Nonactive unary-only variables optimize independently as before. Construct measured simple QUADRATIC SUPPORT GRAPH Q on chart coordinate vertices (edge where retained residual pair weight>0). This is not original physical row incidence or prior material normal-class primal, and may arise from verified near-graphic bank alignment.

## 2. Weighted objective edge deletion and exact sparse DP

Choose ANY set F of quadratic edges such that retained Q−F has verified treewidth w. Drop these pair residual terms ONLY from objective, total measured weight

    P = sum_{e∈F} w_e.

Keep every unary residual and constant. Then W_keep<=W_low<=W_keep+P for every chart assignment (nonnegative binary edge costs). Solve exact min W_keep by standard binary graphical cost DP on a verified width-w decomposition: each bag stores phases of its contained coordinate vertices, check/count every retained pair cost once at a bag containing its endpoints, every unary cost once (nice decomposition intro-edge or designated owner bag), joins add disjoint assigned costs and maintain bag assignment. Exact rational/integer cost if multiplicities actual, witness of minimizing full z. Isolated vertices optimize unary terms; no material or coordinate omitted beyond objective terms. Time 2^O(w+1) poly(actual graph/input bit length). No local exact-one response table acquisition needed.

Minimizing W_keep and inequalities give

    W_full(output) <= min_chart W_full + H_net + P.

On true exact YES, min_chart W=N/3 (odd count relation, target preserved). Hence output true global ODD, with 3W=N+2Q3. Delete W−N/3 actual selected positions; legal defect D<=2Q3=3(W−N/3) <=3(H_net+P) on YES. Check all original physical row counts and final legal W; no original row parity neglected before trim. Outside promise, output verified legal near candidate (or exact if counts1). If measured error bound <epsilon N but final D>=epsilon N, exact YES impossible by guaranteed solver result, so promise NO; if final D<epsilon N, promised fixedgap NO excluded.

If measured quadratic support graph Q is H-minor-free for fixed H, standard constructive fixed-minor edge partition theorem (previous primary Demaine–Hajiaghayi–Kawarabayashi FOCS2005 Thm3.1) partitions edges into t parts each deletion leaves treewidth O_H(t). Choose minimum actual residual edge-weight part, P<=N/t. For fixed epsilon,H, H_net/N sufficiently small (e.g. <=epsilon/6 with strict slack in t), choose t>6/epsilon constant, solve retained width polynomial. This is direct deterministic sparse fixedgap promise solver even when weighted density/Frobenius sampling parameter huge and local original-factor readout ranks large. No assumption original raw graph or all normal-bank realizations minor-free. If Q consists of independent blocks, same DP factorizes.

Unlike previous actual factor-incidence hard-menu edge deletion, here paying actual selected-material objective mass rather than row-influence count; final global chart automatically odd and cost comparison yields factor3 physical D bound. Need no complete local factor responses, but verified global odd chart and favorable quadratic support graph/exception weight essential.

## 3. Measured Boolean coordinate branching instead of edge payment

If supplied actual coordinate vertex set U so Q−U verified width w, enumerate 2^|U| branches assigning those chart bits. Every incident pair term becomes unary in residual endpoint or constant, all unary/constant offsets updated exactly. For each branch solve residual width DP without dropping ANY retained quadratic term; choose minimum W_low across branches. All original true exact targets' parameter assignments included in some branch (not arbitrary existence-only pins). Then full W<=min_chart W+H_net and on YES legal D<=3H_net. Runtime 2^O(|U|+w+1) poly(input). Thus small measured coordinate modulator plus small exceptional mass yields promise solver without edge term payment; H_net=0 gives exact minimum odd weight, decides exact feasibility by W=N/3. No generic small modulator acquisition, and arbitrary exact full graph treewidth may be large. For measured weighted heavy interaction set, one can choose actual vertex cover there to branch those edges into unaries (standard weighted/parameterized graph cover backends, actual verified cover), then analyze remaining light graph's treewidth or dense variance parameter. No claim covering heavy interactions alone ensures tractability.

## 4. Hybrid block decomposition, direct measurable acquisition

Partition actual chart coordinate vertices into disjoint blocks C, drop pair residual terms crossing blocks (mass P_cross). Keep all unary and all internal pair terms; constants counted once. Remaining objective separates into independent quadratic objectives per block. In each block choose ANY verified backend:
* exact binary width or branch+width DP (error E_C=0);
* previous deterministic weighted signed dense sampling/penalty LP/conditional expectation with specified additive error E_C>0 (same proof replace global eta*N by E_C in sample size, using block's active variables and actual signed quadratic derivative weights).
Each backend returns actual bit assignment. Concatenate them into ONE original chart parameter vector z, not independent physical-material values. Every actual original row parity still odd even if high-support readouts cross blocks; those only paid objective H_net, never inconsistent actual copies. Comparing to restriction of true optimum chart vector in each block:

    W_full(output) <= min_chart W_full + H_net + P_cross + sum_C E_C.

Thus true YES legal D<=3(H_net+P_cross+sum E_C). Measured runtime sum of block backend costs (plus original polynomial preprocessing/physical checks), not exponential in whole global graph dimension if blocks small/favorable separately. This can cover heterogeneous dense and sparse components when global density test or global width bound fails.

One elementary mechanical block family: choose residual pair-weight threshold tau, remove all edges of weight<=tau for purpose of discovering connected coordinate components; put each component one block. Re-admit ALL original internal edges within blocks (even those below threshold), pay only actual cross-block residual mass, no gratuitous full low-weight edge deletion. Sweep distinct actual weight thresholds, measure cross mass and each block's exact verified width/dense variance trigger (use supplied/constructed width certificates). Choose favorable certified tradeoff if found; no generic guarantee any threshold works. Components can also come from other independently verified partitions/graph algorithms. Branch/cross-block objective state handling remains ordinary exact actual quadratic, not original row-owner factor menus.

No general small high-support mass, no guarantee near-graphic deletion leaves minor-free/low-width/dense graph, no generic sparse graph solver. Standard objective-level decomposition and density rounding combined with actual odd chart legal verifier; no new stock or NP claim.
