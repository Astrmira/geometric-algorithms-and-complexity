# Native balanced anchor forest fractional rounding: weighted anchor ambiguity and Berge-girth straddle charge

2026-12-28 NAV. Companion to direct native positive cubic global-anchor graphic parity, universal integer branch-size balancing/shallow core solver, and prior real/fractional projection methods. New actual highgirth rounding mechanism from ANY supplied or acquired real fractional exact solution, with measured weighted ambiguity of anchor partner coordinates only (no all-coordinate fractional ambiguity penalty on free phase trees). Exact propagation/clamp/row counts and actual girth bound. Does not guarantee a nearly integral anchor LP point on YES, no arbitrary QP/BPP claim. No raw sampling.

## 1. Actual balanced forest and weighted rounded anchor residual

Use actual proper square cubic positive incidence matrix A on N physical materials/rows, native count-one equations Ax=1 and legal W<=N/3 (assume N divisible3; otherwise exact NO obvious). Let actual raw incidence Berge girth g>=2 (half shortest alternating row/material cycle length). Construct global synthetic anchor H spin+ pairing forest by maximum graphic matroid parity on actual rows (physical proof mother). Each selected row owner r has chosen anchor partner a_r, two other actual distinct materials b_r,c_r, and its two actual option edges H--a_r, b_r--c_r. All options independent forest. Thus each root edge H--a_r distinct; k selected owners/roots. Remove H, obtaining k actual anchored branches (size s_{A_r} for root a_r) and free trees. Every selected pair edge b_r--c_r belongs to precisely one material tree, owner r. Balance with ALL owners unfixed (previous exact integer potential swap algorithm); no fixed branching restrictions in this stated girth charge. Its local-optimum conditions previously proved:
- anchored pair edge in tree B oriented from root to child, descendant size t_e<=s_{A_r} of its own root branch;
- if pair edge in a free tree, BOTH split side sizes <=s_{A_r} (either orientation could improve potential, otherwise trivial).
Thus for ANY choice of root in each free tree, its child subtree for pair edge e also <=s_{A_r}. Moreover for all free component sizes s, total sum_free s(s-1)<=2N. This is exact physical size property of balanced forest, not random expansion.

Let p in [0,1]^N with A p=1, an actual real LP solution (uniform 1/3 always feasible but may have large ambiguity). No requirement p satisfy old pairing option zero pins. Each selected physical row r obeys true equation

    p_{b_r}+p_{c_r}=1-p_{a_r}.

Round every actual root anchor-partner coordinate independently to nearest bit a'_r in {0,1}, ties deterministic. Distinct actual a_r (forest), delta_r=|a'_r-p_{a_r}|=min(p_{a_r},1-p_{a_r}). Measured weighted anchor ambiguity

    S = sum_selected r s_{A_r} delta_r.

For a fixed rounded anchor set, propagate through all pair trees the REAL equations z_b+z_c=1-a'_r. In each anchored branch root set z_{a_r}=a'_r (known). In each free tree choose any root material o, retain symbolic real parameter t_o, propagate all z_m(t_o) from z_o=t_o. Forest unique paths, exact. Anchored branch values integer constants (may lie outside [0,1]); free tree values affine functions +/-t_o+integer constant. Any selected tuple equation z_{a_r}+z_{b_r}+z_{c_r}=1 holds because root a_r assigned its bit, and pair equation imposed. No Boolean validity assumed yet.

Evaluate free t_o=p_o (actual p at that root). Let z_bar be the resulting numeric real vector. In an anchored tree root error delta_r; free root error0. Along pair edge owned by r, comparing true p equation gives absolute child error <= absolute parent error + delta_r (alternating sign irrelevant). Sum over all descendants: root contribution s_A delta_r, pair-edge contribution t_e delta_r for its actual descendant subtree size t_e. Every selected owner has exactly ONE pair edge, and its subtree bound <=s_{A_r} in either anchored/free case, so

    ||z_bar-p||_1 <= sum_roots s_A delta_r + sum_pair_edges t_e delta_owner <= 2 S.

This is exact actual physical propagation charge, no future phase choice assumed. No free-root ambiguity term needed because roots still fractional parameters.

## 2. Clamp and actual per-component phase objective

For an anchored material define true Boolean output x_m=clamp(z_m,0,1), since z integer. For free tree root choose Boolean T_o with P(T_o=1)=p_o (for proof only, deterministic optimizer below). Set each actual material in its tree x_m=clamp(z_m(T_o),0,1). Values integer before clamp, hence actual bits. Free z affine slope +/-1 with integer offset; its image for t in [0,1] is an interval with consecutive integer endpoints. Clamp function affine on that interval (constant0, constant1, or identity; breakpoints0,1 can only be endpoints). Thus

    E x_m = clamp(z_m(p_o),0,1),
    |E x_m-p_m| <= |z_bar_m-p_m|

for every free material, and same deterministic inequality for anchored. Per-free-tree random bits may be independent, but row objective below does not need their independence. Sum mean-distance <=2S.

Because forest maximum, every residual original row's four slots INCLUDING H occupy <=2 forest components (native anchor lemma). Hence all its nonanchored actual materials belong to at most one free tree, and its integer count c_r after clamping depends on at most one Boolean T_o (or constant). Every selected row also depends on at most one free tree: its anchor partner fixed, other two joined by pair edge. Thus any row count has two integer endpoint values c_r(0),c_r(1) in {0,1,2,3}, or constant.

Call an endpoint pair STRICT STRADDLE of desired count1 if one endpoint <1 (hence0) and other >1 (2 or3). For any such unary random count c and its mean, elementary inequality

    P(c !=1) <= |E c-1| + [strict straddle].

Proof: if both endpoints equal 1 nothing; if only one equals1, bad probability times |bad endpoint−1|<=? Precisely |E c−1| = P(bad)|bad−1| >=P(bad); if neither equals1 and on same side, |E c−1|>=1=P(bad); if strict straddle just charge1. Constant rows included.

No selected row is strict straddle: when rounded anchor partner a'_r=0, propagated pair sum z_b+z_c=1 for every phase and clamp(u)+clamp(1-u)=1 exactly for all real u, so row count1. When a'_r=1, pair sum zero, clamped pair nonnegative so total row count>=1 for every phase, cannot straddle. At most residual rows straddle. Let B_str count such actual residual row IDs. Since p exact and actual column degree3,

    sum_all_rows |E c_r-1| <= sum_rows sum_{m in r}|E x_m-p_m|
                           =3 sum_m|E x_m-p_m| <=6 S.

Thus expected actual count-one violations U=q0+q2+q3 <=6 S+B_str. Obtain deterministic actual word x with no worse U: all actual row costs [c_r!=1] are constant or depend on ONE free phase; evaluate each row truth table after propagation/clamp, sum fixed costs and per-tree phase costs, choose smaller for each free tree independently. This minimizes actual U in the rounded/clamped family, hence <= displayed expected U. No theorem of independent private split or target backfill necessary, direct actual raw material bits. Can also optimize legal W,D via prior additive DP where useful; here simple min U then trim.

## 3. Actual Berge girth bounds residual straddles

A residual row with <=1 material from any free tree cannot strict straddle: its other actual materials fixed by anchored trees, and its one variable output bit changes count by at most1 between phase endpoints. Since residual uses at most one free tree, strict straddle has at least TWO distinct actual materials u,v of that SAME free tree. Unique forest path between u,v consists of ordinary pair edges (no H). Each pair edge owned by ONE DISTINCT selected physical row whose actual two materials are endpoints. Path simple on actual material vertices, and edge owners all distinct since a selected owner contributes one ordinary pair edge. The residual row r is unselected, hence its actual row ID not among those path owners. Replace path edges by their length2 material--physical row--material incidence paths, and close through actual residual row r and u,v. This is a simple alternating incidence cycle (material vertices and row IDs separately distinct), Berge length path edge count+1. Extra chord incidences (a third material of some row) cannot remove this cycle; may only create shorter ones. In a free tree of s materials path length<=s-1, so g<=s. Thus each straddle row contains at least two actual materials belonging to free trees of size>=g.

By balancing sum_free s(s-1)<=2N, number of actual large-free-tree material IDs <=2N/(g-1). Count their actual incidences (degree3); every straddle row consumes at least TWO such incidences, so

    B_str <= (3/2) sum_{free,size>=g} s <=3 N/(g-1).

No assumption a free tree's residual row cycle was part of selected forest; it is actual physical incidence cycle via residual row, exactly why highgirth helps. No density assumption on free roots, fractional coordinates or target.

Combining §§1–3 deterministic Boolean output has actual U<=6S+3N/(g-1). If W>N/3, remove t=W-N/3 selected physical materials, degree count t=(q2+2q3-q0)/3 and parity D increase<=3t; hence D_after<=q0+q2+3t=2(q2+q3)<=2U. If already legal, D<=U. Actual legal result after checking all rows and weight obeys

    D_legal <= 12 S + 6 N/(g-1).

This is a direct native highgirth rounding theorem with measured WEIGHTED ANCHOR ambiguity only; completely fractional free-root values allowed. For g=Theta(log N), girth additive term o(N). If S/N sufficiently below given positive gap epsilon (with explicit above bound), deterministic polynomial construction gives actual near legal witness below promise gap, thus promised YES. No general finding of such p or low S; uniform p=1/3 alone need not helpful. It is not a proof of arbitrary fractional LP integrality, no generic low anchor rank/ambiguity or QP. No target supplied, actual graph and p only. Exact-rank/source parsers not required.

Optional measured extension, without claiming any new modulus: for p in [0,1] with actual real residual R0=||A p-1||_1 not zero, selected edge owner row r has residual rho_r=p_a+p_b+p_c-1. Propagation absolute error per pair edge adds |rho_r|, so its total extra term <=sum_selected s_{A_r}|rho_r| by same subtree bound. Global mean count residual sum adds R0. All selected propagated rows still exact real due rounded anchors, clamp/straddle proof unchanged. Legal D <= 12 S +6 sum_selected s_{A_r}|rho_r| +2 R0 +6N/(g-1). Weighted errors measured, not automatically small by unweighted R0. This also maps actual fiber fractions on a verified base but no generic lift/proximity claim.

Scope: actual balance plus highgirth removes potential loss from fractional free phase trees (only large-tree residual straddles). Not implied by ordinary L1 rounding of all p, which would charge every free fractional material. No assertion on fixed-owner branch-girth combination (full free size estimate here requires all owners available for balancing), arbitrary raw NP solver, or NP inclusion. No new raw run.
