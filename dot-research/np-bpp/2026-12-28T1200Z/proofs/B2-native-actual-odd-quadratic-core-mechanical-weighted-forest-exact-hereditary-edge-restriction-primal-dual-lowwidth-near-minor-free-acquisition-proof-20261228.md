# Mechanical sparse acquisition on the actual quadratic objective graph

2026-12-28 C7. Compact complement to actual near-graphic normal acquisition and sparse/hybrid odd-chart quadratic objective solver. Exact forest retention and measured weighted edge-restriction hitting for fixed treewidth or fixed excluded minor. Standard maximum spanning forest, graph recognition and bounded-obstruction primal-dual credited. No generic small obstruction, near-sparse cost, or favorable chart theorem.

## 1. Exact best forest objective payment

Use previous verified actual odd chart, high-support residual objective exception mass H_net, and actual retained low-support signed quadratic objective written as constants/unaries plus nonnegative binary parity/complement terms w_e f_e(z_u,z_v) on actual coefficient graph Q. One edge per distinct residual pair support; w_e>0 actual net residual count, sum w_e<=N. Removing a pair term cost at most w_e on every actual assignment; never drops physical rows/parity equations.

If target retained graph forest (treewidth<=1), choose MAXIMUM-weight spanning forest of Q with actual weights w_e. Standard descending Kruskal on graphic matroid exactly maximizes total kept weight among forests. Thus deletes MINIMUM possible total residual objective weight P_forest to reach forest. Isolated variables/unary costs kept. Solve exact signed pair/unary forest objective by tree DP (root child min for either Boolean phase), backfill true global odd chart, full selected weight <=OPT_chart+H_net+P_forest. On exact YES actual legal trim D<=3(H_net+P_forest), previous proof. If measured mass below epsilon N/3, polynomial promise solver; if not no generic bound. This is exact objective-payment acquisition, not claiming min paid graph-Hamilton/row repair or exact native objective when positive payment.

## 2. Measured hereditary edge-restriction acquisition for wider sparse core

Let property P be hereditary under EDGE deletion, with exact polynomial recognizer for the fixed chosen property, e.g. treewidth<=w for fixed w (Bodlaender, *A Linear-Time Algorithm for Finding Tree-Decompositions of Small Treewidth*, SIAM J Comput 1996, DOI https://doi.org/10.1137/S0097539793251219 ; returns decomposition if yes), or H-minor-free for fixed H (classical fixed minor testing from Robertson–Seymour Graph Minors XIII JCTB 1995, DOI https://doi.org/10.1006/jctb.1995.1006). These are recognizers for the ACTUAL quadratic OBJECTIVE graph, not tests of binary normal matroid graphicness. Use exact relevant known backend with verified output decomposition/minor class; no implementation/recognizer novelty.

Given current retained subgraph R failing P, greedily remove edges while exact tests still fail; end with actual inclusion-minimal edge subgraph S failing P. No contractions or only hitting retained edges of a contracted minor; every actual edge in this subgraph is from original Q with known residual weight. One pass suffices by hereditary property (once deletion yields P, later further edge deletion remains P). Every edge-deletion set F* making original Q satisfy P MUST meet S, otherwise S survives as subgraph of graph in P (all vertices retained, possible isolated harmless for properties here). Thus actual edge-deletion problem admits same weighted obstruction-hitting proof as previous graphic normal restriction deletion, distinct property domain.

Maintain residual weights c_e initially actual w_e, removed zero set F. While R fails P, choose certified obstruction S, subtract delta=min_{e∈S} c_e>0 from all edges of S, record dual coefficient lambda_S=delta, remove all newly zero edges. At most |E(Q)| rounds, polynomial recognition/shrink calls, exact nonnegative integer weights. Every edge's accumulated dual load <=w_e, each removed edge tight and not used in later restrictions. Any solution F* hits every certified S. Hence

    Ldual=sum_S lambda_S <= OPT_{edge deletion to P},
    P_paid=sum_{e∈F} w_e = sum_S lambda_S |F∩S|
           <= s_max * Ldual <= s_max * OPT,

where s_max measured max actual obstruction edge count. This is ordinary bounded-set primal-dual, not generic constant approximation. Minimal obstructions may be arbitrarily large edge subdivisions, despite small forbidden minors; even forest obstruction long cycle, so exploit exact max spanning forest there. If exact number of deleted edges cap k desired, branch on one edge of current certified S at each failing step, recurse depth k; actual explored branching measured s_max^O(k). Fully failed branches only certify cap insufficient for graph deletion property, not original exact NO. No cap failure bare NO.

For P=treewidth<=w, acquired graph has verified width decomposition; exact sparse objective solve and true physical legal trim bound D<=3(H_net+P_paid) on YES. If PAID mass below fixedgap trigger, polynomial promise solver for fixed w/H_net etc. If optimum deletion small but s_max large, algorithm may pay too much; use actual measured payment, no guarantee.

For P=fixed H-minor-free, first acquire edge-deleted graphic support graph via this procedure paying P_core. Then standard fixed-H-minor-free edge partition theorem removes a lowest-weight of t parts, further cost<=N/t, retained width O_H(t), exact objective DP. Total physical trim bound on YES

    D<=3(H_net+P_core+N/t).

This can handle measured near-minor-free objective graph even if initial graph not excluded-minor, as long as actual acquired masses suffice. No original row deleted, global verified chart remains odd. If graph property not attained under chosen cap/test uncertain, do not infer native infeasible. Exact standard recognizers needed, no arbitrary treewidth/minor recognition innovation.

No generic small edge obstruction or favorable near-graphic chart, no new raw inventory/NP claim. Mechanical measured sparse graph acquisition only.
