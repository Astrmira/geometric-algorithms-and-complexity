# Graphic deletion exactly minimizes exceptional support mass over chart coordinate bases

2026-12-28 C7. Short corollary to previous weighted actual normal bank near-graphic primal-dual acquisition and signed quadratic objective approximation. No new matroid recognition theorem. Key clarification: measured graphic deletion objective is EXACTLY optimum high-support exception mass over all invertible GF2 chart coordinate changes, not merely sufficient.

Keep verified actual odd affine chart x_i=a_i+ell_i·z, original physical material counts. Group identical restricted normals, cancel opposite-offset balanced contributions to exact constants, drop zero normals/zero residual weights from objective bank as before; remaining L consists of distinct nonzero actual normal vectors with positive integer residual weights w_ell=|n0−n1|. Coordinate changes mean invertible linear transformation of full normal vector space (dual chart parameter transformation), so actual chart and original target coverage entirely unchanged; no row constraints or material IDs dropped.

Define

    OPT_del = min sum_{ell∈F} w_ell
              such that vector matroid of L\F is graphic;

    OPT_exc = min over invertible normal-coordinate bases
              sum_{ell∈L having support>=3 in this basis} w_ell.

Then OPT_del = OPT_exc.

Direction 1: fix ANY coordinate basis. Every remaining normal of support1 or2 is literally an incidence column of a simple graph after deleting the row of a common root: take one coordinate vertex per basis coordinate plus root vertex0. A singleton support {j} represents edge 0−j, and pair {j,k} represents j−k. Nonzero distinct labels give distinct edges; some coordinate vertices isolated, graph may disconnected. Restoring the root incidence row as xor of other rows leaves binary dependency kernel unchanged; unused/disconnected component row dependencies harmless. Thus this representation's vector matroid is exactly graphic, including disconnected graph. Deleting high-support labels therefore feasible for OPT_del with precisely their residual weight. Hence OPT_del<=OPT_exc.

Direction 2: take an optimal graphic retained restriction L\F (exists even if empty). Verified graph representation on these actual labels gives binary incidence matrix, delete one root row PER connected component to get full-row-rank r graphical representation gamma, support<=2 per column, preserving dependence space. Actual retained normal columns rank r and same binary dependency kernel as gamma; verify by exact Gaussian. Their span V maps bijectively via

    T(Σ alpha_ell ell) = Σ alpha_ell gamma_ell,

well-defined because actual retained label dependency kernels equal. Choose a basis of complement to V in full original normal coordinate space and send it to fresh independent coordinates, extending T to invertible map of dimension d. Dual change of chart parameters then sends all retained actual normals to supported<=2 graphical columns (zeros extra coords). Opposite offsets and residual weights unchanged, actual chart still same original odd word set. Exceptional labels F may also happen to acquire support<=2, but no more than their weight can remain high-support. Thus OPT_exc<=w(F)=OPT_del. Empty retained bank case any basis and inequality immediate.

Consequently previous weighted primal-dual graphic deletion algorithm yields genuine measured approximation of best possible quadratic-exception objective mass over ALL coordinate bases: if its output removed weight H and obstruction size bound s_max, constructed basis high-support residual mass H_net<=H<=s_max OPT_exc, with exact dual lower <=OPT_exc. This lower can certify a limit of trying to drop only high-support objective terms with any invertible basis under this chart, NOT original exact infeasibility or a lower bound on all solvers (one may handle high-degree terms directly, restrict chart target-safely differently, or use other backends). No generic small OPT_exc, s_max, or favorable resulting quadratic coefficient topology/density implied. Graphic recognition/construction standard earlier cited, not newly proved. No new raw.
