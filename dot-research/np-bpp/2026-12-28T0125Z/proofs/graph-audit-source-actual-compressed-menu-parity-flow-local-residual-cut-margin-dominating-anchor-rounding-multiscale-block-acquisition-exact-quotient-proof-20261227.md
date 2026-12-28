# Local residual margin dominance and multiscale exact quotient acquisition

The preceding robust quotient used uniform directed mincut threshold m_O, the total number of ordinary arcs, to make all cuts splitting a robust block automatically safe. Here a LOCAL certificate suffices to round every cut to a union of acquired blocks without decreasing the required loss margin. It can acquire arbitrarily many small reservoir blocks even when the old uniform threshold yields only singletons. This is a supplied graphic parity-flow query, not arbitrary native recognition.

## 1. Actual arcwise margins and local certificate

Keep an actual integral unconstrained feasible baseline F0, actual integer capacities U_e, doubled arcs requiring even count, and full ordinary affine parity chart B_O p=d mod2. Remove zero arcs. For each original directed arc e=(u,v), let R_e^+=U_e-F0_e, R_e^-=F0_e be its actual two residual capacities. The exact scaled-flow cut condition is M_X(p)=c(X)−L_X(p)>=0. It is a sum of actual arcwise values:

- if u in X,v outside, ordinary contributes R_e^+−[p_e xor (U_e mod2)], doubled R_e^+;
- if v in X,u outside, ordinary contributes R_e^-−p_e, doubled R_e^-;
- if not crossing, contributes zero.

For any p, the ordinary contribution lies in [-1,U_e], doubled contribution in [0,U_e]; hence between ANY two cuts its decrease is at most w_e=U_e+1 for ordinary, U_e for doubled. One may instead use the exact smaller maximum-minus-minimum over its three crossing states and two bit values (or over a verified restricted bit menu); this conservative range is sufficient and has polynomial bit length.

For a candidate partition into vertex blocks B, let m_B be its actual count of internal ordinary arcs and W_B=sum w_e over all actual external arc IDs with exactly one endpoint in B. Count parallel arcs separately. Let R[B] be the induced actual directed residual network retaining only original arcs with both endpoints in B. Require for each nonsingleton B:

    every nontrivial proper directed cut Y of R[B] has
    c_B(Y) >= m_B + W_B.                                    (1)

This is an exact mechanical local sufficient certificate. Check both directions of every mincut between a fixed vertex anchor u_B and each other vertex in R[B]; any proper cut separates the anchor from some vertex in one direction, so these O(|B|) mincuts suffice. Singleton requirement vacuous. All capacities binary; no numerical expansion.

## 2. Exact anchor rounding inequality

Take ANY original cut X and ANY actual p (the margin identity does not require feasibility of the scaled flow). Define X' the union of whole blocks whose fixed anchor lies in X. Every nonsplit block has identical membership in X and X'; every split block has all internal arc contributions zero in X'. The internal contribution of a split block B to M_X is its actual c_B(X intersect B) minus its internal ordinary cut loss. The latter is at most m_B by counting actual ordinary IDs. By (1) its internal contribution is at least W_B. Contributions internal to nonsplit blocks vanish in both cuts.

For external arcs, those incident to no split block keep their endpoints' memberships and margin unchanged. Every affected external arc can lose at most its true range bound w_e when comparing its contribution at X to that at X'. Charge this potential loss to the sum W_B over split blocks. If both endpoints' blocks split, double counting is harmless because all w_e>=0. Thus

    M_X(p) − M_X'(p)
      >= Σ_{split B} W_B − Σ_{affected external e} w_e
      >= 0.

This is one simultaneous or equivalently sequential anchor rounding accounting; no claim each cut splitting a local block is universally safe independently of the quotient. Rather all cuts follow from margins at unions of whole blocks, whenever the partition has the verified (1). This exact dominance replaces the earlier global-threshold split-cut sufficient condition throughout the quotient proofs.

## 3. Exact quotient and other backends

If each candidate block's induced ordinary graph is connected (singletons pass), exact full parity feasibility iff quotient parity-flow feasibility after contracting blocks, retaining original interblock arcs and summed d. Necessity restricts actual counts. For sufficiency take any quotient feasible word, extend its external ordinary parity bits to all internal ordinary edges by GF2 tree elimination (each block's residual parity RHS total even from quotient conservation), then its union-of-blocks cut margins pass by quotient scaled feasibility. Anchor dominance yields all original cut margins; solve true full scaled integral bounded flow and verify actual decoded counts. Artificial vertices/arcs not needed in this case. The quotient need not be easy without additional verified structural hypotheses.

If induced ordinary components are disconnected, use the previously proved finer-component augmented quotient with artificial even internal transport trees. Quotient necessity and parity extension per ordinary component unchanged, and only unions of whole coarser blocks were needed for actual cut passing, so dominance applies verbatim. Artificial arcs are not returned as original counts. Alternatively use the full ordinary GF2 parity chart and all coarse bond loss inequalities from the earlier forest/biconnected restrictive-rank backend; dominance again substitutes for split-cut safety. No ordinary connectivity assumption then required.

If any certificate (1) fails, that candidate partition is unavailable; failure alone gives no NO. One can always use singleton identity partition, but no generic reduction in its size or quotient complexity is implied.

## 4. Polynomial multiscale partition candidates

For actual unconstrained F0, compute all pairwise directed residual mincut values lambda(u,v), and mutual similarities s(u,v)=min(lambda(u,v),lambda(v,u)). For any positive threshold L, the relation s(u,v)>=L (plus reflexivity) is an equivalence relation by the separating-cut transitivity proof. As L varies, only O(n²) distinct partitions occur; enumerate thresholds from the observed finite positive distinct similarities, as well as a value larger than every similarity for singletons. A threshold lower than the smallest positive similarity yields the same nonzero-support partition as that threshold. One can also try the trivial whole partition separately. For each partition, verify (1) by the induced residual root mincuts, and all additional ordinary/quotient hypotheses required for whichever exact backend is chosen. These are deterministic polynomial acquisition candidates, no hidden target partition assumed. The algorithm need not find every locally good partition in this family (some good partitions may not be threshold partitions), and no universal useful scale is guaranteed. Supplied alternative partitions can simply be checked by the same criterion.

## 5. Strict growing actual graph control

Take k>=5 blocks, each four vertices with all K_4 ordinary edges in arbitrary orientation, ordinary cap1. Between successive blocks one ordinary cap1 bridge arc joins chosen vertices, directions arbitrary. For each block add a directed Hamiltonian doubled cycle with capacity22 on each arc, distinct IDs even if parallel to an ordinary arc. Set F0 ordinary internal counts0, cycle doubled counts11, connector ordinary counts1; prescribed d is its actual divergence. Internal doubled cycle circulation gives zero divergence, so the explicit true parity solution is same ordinary counts and all doubled counts0.

Total ordinary arc count m_O=6k+k−1. At every vertex the outward residual capacity of its singleton cut is at most22 (two directions from doubled cycle neighbors) +3 (ordinary internal) +2 (possible external bridges)=27. For k>=5, m_O>=34>27. Therefore the old uniform mutual-mincut threshold m_O gives only singleton blocks; no pair can meet it. But using threshold L=10, all four vertices of each specified block are mutually robust: any internal proper cut crosses at least two edges of the undirected Hamiltonian cycle and both residual directions on each cycle edge have capacity11, giving outward capacity at least22. Distinct blocks are separated by a fundamental chain cut with outward residual at most1, so threshold10 yields exactly the intended blocks. A threshold taken from observed mutual mincut values yields the same partition, since pair similarities inside blocks are >=22 and outside <=1.

Each acquired block satisfies m_B=6 and W_B<=2(1+1)=4, so (1) holds from internal mincut>=22. Its induced ordinary graph is connected and quotient path. The earlier exact tree bundle solver now solves the quotient and original with binary capacities. Original homogeneous ordinary parity cycle rank is 3k and all K4 blocks lack isolated neutral cycle classes; full Walsh profile enumeration retains that rank. The old global robust threshold cannot contract these blocks, whereas local dominance plus multiscale acquisition does. All ordinary capacities1, so no full interior ordinary spanning forest either. This is a strict scope/parameter control, not a runtime separation from all other direct algorithms or a full native B2 instance.

Mothers: graph-audit-source-actual-compressed-menu-parity-flow-mechanical-directed-robust-mincut-block-exact-quotient-ordinary-GF2-backfill-tree-bundle-binary-capacity-query-proof-20261227.md; graph-audit-source-actual-compressed-menu-parity-flow-robust-block-fragmented-ordinary-components-artificial-even-transport-tree-exact-quotient-backfill-addendum-20261227.md; graph-audit-source-actual-compressed-menu-parity-flow-robust-block-biconnected-bond-enumeration-cyclomatic-local-rank-restrictive-Walsh-exact-query-proof-20261227.md
