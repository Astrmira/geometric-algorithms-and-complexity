# Automatic exact kernel-balanced quotient by rational kernel-projector equitable refinement

2026-12-28 NAV. Companion to prior nonequitable kernel-balanced weighted quotient/approximate imbalance PSD and equitable/material color refinement. New exact mechanical partition acquisition: no supplied balanced material partition, no graph automorphism/deck, only actual orthogonal projector and chosen coherent seed colors. Computes coarsest kernel-balanced refinement of seeds, with rank-increment implementation. Identity worst; no universal small partition or weighted backend. No new raw.

## 1. Exact invariance equivalence

Actual proper square cubic native A on N physical labels/rows. K=ker_R A, exact rational orthogonal projector M=P_K (B(B^TB)^-1B^T via rational kernel basis). For any actual material partition, H subspace of vectors constant on each cell, P_H physical orthogonal cell-average projector (block J_C/m_C). Group physical rows by actual material-cell scope a_RC or any refinement. Define actual imbalance L_{R,v} as previous non-equitable note: counts b_{vR}-n_R a_RC/m_C. For homogeneous h∈K, summing original row homogeneous equations over R yields

    L_R h = -n_R sum_C a_RC (P_H h)_C.

Hence L K=0 iff A P_H h=0 for every h∈K, i.e. P_H K⊂K. Since P_H orthogonal symmetric and K invariant, K^orth also invariant (for k∈K,w orthogonal, <P_H w,k>=<w,P_H k>=0), equivalent to P_H commuting with M. Conversely commuting implies invariance directly. By symmetry of the two projected subspaces, commuting equivalent to M H⊂H (same argument, exchange projectors). Thus exact equivalence:

    kernel-balanced L P_K=0
    <=> P_H K⊂K
    <=> P_H M=M P_H
    <=> M H⊂H.

H spanned by actual cell indicator vectors 1_D. Matrix M 1_D coordinate at v equals exact rational sum s_{v,D}=sum_{j∈D} M_{vj}. Therefore M H⊂H iff these sums constant among all v in each current cell C, for every D. This is ordinary equitable partition condition on the weighted dense signed kernel projector matrix, NOT incidence/material neighbor-count equitability of original graph. All exact rational, no spectral rounding needed.

## 2. Mechanical coarsest refinement of any initial material seeds

Given ANY initial actual material partition, repeatedly split each cell C by exact vector (s_{v,D}) over all current cells D, keeping previous cell label. Stop when no split. At most N-1 strict partition splits (simultaneous rounds <=N), each exact polynomial rational summation/comparison of entries M (polynomial bit length from Gaussian). Final partition satisfies condition above, hence automatically kernel-balanced. Group actual rows by resulting exact slot multiplicities, obtain weighted row/material model with true physical repeated W,U,D and exact averaged row equations for every raw exact target.

This is coarsest kernel-balanced refinement of chosen seed partition: if any stable/equitable partition Q refines current cells, each current D union of Q cells; equality of M sums to each Q cell for v,w in same Q cell implies equality to all current D (sum those vectors). Thus each split preserves refinement by that Q. Induct from seed, final stable partition is refined by every stable refinement of seed, exact coarsest. No need search over actual deck or labels; may be much coarser than original incidence equitable refinement, but no guarantee.

Seed coherence: actual coordinate-normal vector of each material computed from full K. Mark distinct chosen normal equality classes by own colors; all other labels can be arbitrary neutral/unmarked partition. Choose marked classes hitting every actual row (all classes trivial, heuristic set cover fewer; no generic small cover). Within marked seed color equality of actual K readouts verified, hence every descendant material cell coherent. Every actual row touches a marked material, so its final quotient scope has coherent cell. Check actual rowwise property anyway. If all final material sizes odd, previous weighted odd majority theorem gives exact YES descent, raw NO normalized epsilon descends via repeated physical legal backfill. If even sizes, actual potential tie graph and bipartite certificate; or measured cut for near only. If tie/bad-size issue, split any problematic even material cell into singleton + remainder (both odd at split), rerun M-equitable refinement; preserves earlier coherent marks and increases total cells. After at most N splits identity (trivial safe) if needed. Thus safe exact reduction exists mechanically trivial/worst; no guarantee nontrivial size, odd/tie condition initially or useful backend.

More generally use any chosen actual seed partition, verify coherence/no-positive-triple sufficient property on resulting partition; seed coherence cover not necessary if final happens to satisfy. No hidden target.

## 3. Rank-increment equivalent refinement on normal aggregates

Canonical actual normal v_i=M e_i in K. For each cell D, aggregate v_D=sum_{j∈D}v_j=M 1_D. Dot product <v_i,v_D>=sum_{j∈D}M_{ij} because M symmetric idempotent. Thus comparing all cell sums equivalent to comparing inner products against any basis of aggregate span U=span{v_D : D current cell}. Mechanically compute rational basis; no square roots needed. Split by current cell and tuple of inner products with basis (equivalently weighted orthogonal projection onto U, since U subset K). After refinement, each old aggregate is sum of new subcell aggregates, so old U contained in new U'. If dimensions equal U'=U, then new partition already stable: every new aggregate lies U, and every new cell has constant inner products against U by split. If not, increase rank and repeat. At most d=dim K rank increases, plus final split, same exact coarsest refinement as §2 (basis tuples equivalent full sums). Seed color always retained, previous projection distinctions retained because U nondecreasing. Even if d=0 U0 and no split, actual exact target impossible because uniform1/3 only, but partition algebra valid.

This gives a measured small-rank/projection-dictionary perspective: final cells determined by initial seed labels and actual projected normal tuple in final U; number of distinct tuples is what matters. No general bound on U, tuple count or cell count. A row hitting marked normal span can seed useful classes, not asserted automatically cheap.

## 4. Strict distinction on previous actual nonequitable four-cell carrier

Prior frozen 12-base highgirth one-twist carrier with merged private U/V bulk groups gives explicitly verified non-equitable actual partition: within U/V, number of incident R0 diagonal rows varies0 for small component vertices,1 for big. But true homogeneous cell averages satisfy common anchor a and mean_U+mean_V=-a, so L P_K=0 exactly. Hence by §1 that four-cell partition is M-equitable. Starting from these blind acquired cells, this projector refinement leaves it unchanged (already stable), whereas ordinary physical incidence equitable refinement must split at least those mixed neighbor-count cells if keeping row owner categories (different a_R due distinct anchor cells). This is actual strict kernel-balanced vs incidence-equitable distinction, no new sample. Companion prior proof verifies odd/even tie threshold exact weighted quotient and physical backfill. No claim arbitrary seed choice automatically finds these particular four cells; earlier actual private-graph grouping supplied the seed.

Exact weighted quotient normalized legal D and promised YES/NO transfer apply once odd/coherence/tie certificates pass, not from commutation alone (averages can have all-three-positive if no coherent slot). Weighted model may have unequal cardinalities/repeated labels and need measured backend. No universal small quotient, rank or NP inclusion.
