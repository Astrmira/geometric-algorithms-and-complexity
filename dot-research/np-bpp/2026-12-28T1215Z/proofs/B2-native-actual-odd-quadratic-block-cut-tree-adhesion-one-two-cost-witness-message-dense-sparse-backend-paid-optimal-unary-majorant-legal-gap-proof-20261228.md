# Zero-cross-pay hybrid on articulation/adhesion-two blocks, with optimal unary message majorant

2026-12-28 C7. Alternative to weighted GH paid or global-conditioned hierarchy: a verified tree of actual quadratic-coordinate blocks with separators size<=2 admits exact witness-message recursion of approximate local backends, no cross edge removed and no exponential in number of separators. Articulation block-cut tree acquired mechanically; verified adhesion-two decomposition (e.g. SPQR-style) can pass binary messages, or pay optimal unary envelope defect. Credit standard block-cut/SPQR/tree DP; actual signed dense approximation and odd physical weight transfer as earlier. No generic favorable atom density/width.

## 1. Actual objective and verified block tree

Keep verified full/necessary affine GF2 odd chart, actual physical selected weight W. Previous normal grouping, constants, and nonnegative high-support objective residual exception mass H_net give retained quadratic W_low with W_low<=W<=W_low+H_net pointwise. Write W_low as common constant plus sum of actual unary and pair residual terms on chart coordinate variables; every original physical row remains in verified odd chart, no row constraints dropped. Pair costs binary signed after grouping; actual weights counted once. No extra constraints on chart parameters, all bit assignments in chosen chart allowed. This latter property matters: every assignment to any shared separator phase extends to some parameter assignment, regardless of its objective quality. We are optimizing soft actual weight, not hard local count-one menus with infinite response patterns.

Given a tree of bags B (possibly large), verify:
* every relevant coordinate occurs in at least one bag; every actual retained unary/pair term assigned to EXACTLY ONE owner bag containing its coordinate(s), constants once globally;
* for each coordinate, its bags form a connected subtree (running intersection);
* adjacent bag intersections S have size<=2 (adhesion bound);
* tree/forest verified, disconnected objective coordinate components separate (can connect roots by empty separators).

Unlike ordinary bounded-treewidth DP, bags may huge, with small intersections. Need each local bag objective admit a measured exact sparse or signed dense additive backend after messages below. No generic atom tractability. Actual physical readouts may cross bags through dropped high-support terms, but global parameter vector always coherent and odd; those dropped terms bounded H_net pointwise. Original pair owners not duplicated.

## 2. Exact witness-cost messages and additive error induction

Root each bag tree. For bag B with parent separator S0=B∩parent, and children C with separators S_C, define true subtree min retained objective conditioned on fixed binary assignment s0 of S0, denoted f_B(s0), excluding common global constant. Each separator has <=2 bits, all assignments can extend because soft objective no hard constraints. Running intersection ensures different child subtrees overlap each other only on coordinates already in B; every coordinate shared between subtree and outside belongs to parent separator. Thus exact recursion

    f_B(s0)= min_{z_B matching s0}
                  [ own_B(z_B) + sum_child C f_C(z_B|S_C) ].       (1)

We compute a message table m_B(s0) of actual ATTAINED cost with full witness/backpointer, not an unverified lower approximation. Leaf solve each of <=4 parent assignments directly by admitted local backend. For internal B, after all child tables known, solve parent local objective

    G_B(z_B)= own_B(z_B) + sum_C m_C(z_B|S_C)

conditioned on s0, with additive local solve error e_B>=0 (same certified absolute bound for each parent assignment). Choose actual attaining z_B, concatenate matching child stored witnesses for each relevant separator assignment (coherent by running intersection), and set m_B(s0)=ACTUAL summed original owned terms of reconstructed subtree (which equals G_B(z_B) in this unmajorized case). Save backpointers; no need materialize all huge assignments repeatedly.

Proof of exact additive error: inductively child tables satisfy

    f_C(s)<=m_C(s)<=f_C(s)+E_C   for each actual separator state,

with E_C uniform bound. Lower follows from actual witness. For true optimizer z*_B of (1), G_B(z*_B)<=f_B(s0)+sum E_C; approximate local optimizer hence yields actual m_B(s0)<=f_B(s0)+sum E_C+e_B. Lower again actual witness. Thus E_B=e_B+sum E_C; root empty separator output actual coherent global parameter vector with total retained error <=sum_all bags e_B, no factor for four table entries or tree depth. This is not choosing inconsistent independent best response labels; each returned actual parent state has its own conditioned child witness.

Because all original retained terms assigned once, actual global weight under reconstruction equals constant plus root costs for retained objective. The messages themselves are VIRTUAL response cost functions used for optimization, not extra physical objective terms counted a second time in final cost; final witness evaluates original owner costs. Original W error <=H_net+sum e_B by previous pointwise inequality.

## 3. Mechanical articulation block-cut and general adhesion-two backend

For actual quadratic coordinate graph Q, ordinary biconnected block/cut-vertex forest can be acquired mechanically (standard DFS/Tarjan). Use bags of vertices of biconnected blocks (bridges as two-vertex blocks, isolated vertices singleton) plus singleton articulation bags linked to each incident block. Every original graph edge belongs to exactly one block, each original coordinate unary assigned once (articulation unary to its singleton bag or one selected block). Running intersection holds, neighboring adhesion EXACTLY that one shared articulation bit. This is verified tree of bags, no supplied cluster partition, no cross-edge payment. It can have many articulation vertices without exponential global conditioning count: only two states per separator, processed bottom-up. Each incoming child message is arbitrary unary cost (two numbers), so parent local quadratic matrix on its original pair edges UNCHANGED by messages. Parent separator bit fixed removes variables/converts incident pair terms to more unary/constant; remaining quadratic coefficients subset. Thus any previously certified fixed-width exact local backend or weighted dense derivative approximation with prescribed absolute error e_B for the ORIGINAL block pair graph keeps guarantee/time after incoming messages and each parent condition. Unary coefficients may change arbitrarily but these backends account for them exactly, variance only quadratic. Singleton articulation nodes trivial exact.

Hence if every actual biconnected block individually has measured favorable width or weighted density parameter, this exact block assignment algorithm with local approximation gives deterministic polynomial/QP near-gap solver with ZERO cross-pair payment, even when global objective graph not favorable. Choose e_B=0 for exact solves, or eta times its original internal residual pair mass for dense admits; block pair owners disjoint, sum e_B<=eta N. No generic favorable biconnected block guarantee.

More generally for ANY verified tree of bags with adhesion<=2 (e.g. standard SPQR-style triconnected decomposition when actual returned bags/edge owners satisfy verification), a two-variable child message with four actual finite costs is exactly represented as degree<=2:

    m(s,t)=m00+(m10−m00)s+(m01−m00)t
                     +(m11−m10−m01+m00) s*t.

For adhesion0 constant, adhesion1 affine unary. Thus parent objective after summing child messages remains arbitrary signed quadratic. The added pair coefficient on separator may be absent from original local graph or large (child subtree effects); MUST recompute actual UPDATED local quadratic support/weight matrix, width, active count and Frobenius/density sampling parameter, not assume original graph remains favorable. Standard SPQR backend structural decomposition credited; regardless of source, verify bag tree/running intersection, separator sizes and unique actual term ownership explicitly. No arbitrary claim all triconnected blocks small/dense. Barring optional majorants below, use exact four-value polynomial, no cross-term pay.

For each admitted updated local quadratic objective, verify sufficient backend for a common prescribed absolute e_B bound. Fixing separator to each of its at most4 patterns only removes variables/pair coefficients and changes unary/constants, so cannot increase quadratic active count/Frobenius or width from the already updated unconditioned matrix; same absolute error tolerance (not rescaling by smaller internal mass). If a required local backend fails its cap, no unconditional whole-tree guarantee. Error budget sum e_B can be chosen using actual original owner term masses (or other fixed allocation); updated message coefficients may require more runtime, independently measured. Some bags with zero original mass still carry messages, their solve needs actual check.

## 4. Optional optimal unary MAJORANT of a two-bit message, measured pay

If child adhesion-two message introduces an undesirable binary interaction into parent, it can be conservatively replaced by a unary affine MAJORANT with provably minimum possible uniform extra cost. Let actual attained witness table m00,m01,m10,m11 and

    Delta = m00+m11−m01−m10.

An affine function in two bits has zero mixed difference. If Delta>=0, add Delta/2 to both OFF-diagonal entries m01,m10, leave diagonals unchanged. If Delta<0, add −Delta/2 to both DIAGONAL entries m00,m11, leave offdiagonals unchanged. Result tilde m has mixed difference0, hence exactly constant+unary+unary, and

    m(s,t) <= tilde m(s,t) <= m(s,t)+|Delta|/2   for all four states.

Optimality among affine majorants: any such table error e_ij=tilde m_ij−m_ij lies in [0,t] for uniform bound t and must satisfy e00+e11−e01−e10=−Delta. Absolute difference of those sums at most2t, so t>=|Delta|/2, achieved above. Exact halves rational, no numerical rounding. These are the ACTUAL already computed approximate child witness costs m (including their inherited approximation quality, NOT an unknown exact value function); compute the actual Delta from them.

Keep original child witness table unchanged; tilde m used ONLY as conservative objective surrogate at immediate parent. Then parent objective tilde G_B=own+sum of exact messages or chosen majorants is >=actual witness combination G_B and <=G_B+sum_child pay_C (pay=|Delta_C|/2 only for majorized messages). True optimum restricted state z* gives tilde G_B(z*)<=f_B+sum E_C+sum pay_C. Solve surrogate within e_B; selected actual subtree cost =G_B at attaining assignment <=tilde G_B there, hence store ORIGINAL actual witness cost, not surrogate inflated cost, in outgoing m_B. Error bound now

    E_B=e_B+sum_C(E_C+pay_C).

At root total extra error <=sum local solve errors+sum paid immediate majorant defects. Every pay charged ONCE at the parent use of that child message, not once per table entry/ancestor; already incurred child approximation carried through E_C, do not count again separately. Later outgoing message computed from actual owner witnesses so no fictitious added energy. Parent original quadratic coefficients unaffected by child messages made unary; if all such binary messages majorized, only own pair graph relevant as in articulation case. One may retain some exact quadratic messages and pay others, recomputing updated matrix and total measured cost. No generic small Delta guarantee.

## 5. True physical solver scope

Optimize all root bags with empty separator, reconstruct global coherent chart phases using matching actual witnesses. Every original physical row remains odd; true full selected W<=min_chart W + H_net + sum_B e_B + sum_majorized pay. On actual exact YES, min_chart W=N/3; prior odd trim yields actual legal

    D<=3( H_net + sum_B e_B + sum_majorized pay ).

Always verify original actual W and row defects. If total bound <epsilon N/3 and all local backends within polynomial/QP measured cap, deterministic exact-YES vs legal fixedgap promise solver. Outside promise only verified near unless exact; if cap/error unfavorable, no NO claim just no efficient certificate. No cross pair owner term dropped; optional interface majorant is explicit bounded objective approximation, not independent inconsistent boundary phases. Complexity at most4 actual local backend solves per bag, all actual matching messages coherent. Exact all blocks and no H_net/pay gives exact minimum odd weight and exact target decision.

This strengthens GH paid/conditioned global-branch pipeline in the presence of mechanically identifiable block-cut or verified adhesion-two decompositions; no exponential in number of articulation/separator coordinates. Not a universal small atom width/density or standard decomposition recognition innovation. No new stock or NP claim. Independent audit requested.
