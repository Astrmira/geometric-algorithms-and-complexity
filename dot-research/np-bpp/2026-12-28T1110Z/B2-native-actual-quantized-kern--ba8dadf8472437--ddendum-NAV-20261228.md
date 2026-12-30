# Quantized kernel-projector refinement: automatic approximate imbalance certificate and strict finite-cell distinction

2026-12-28 NAV. Companion to exact kernel-projector equitable refinement and approximate non-equitable weighted quotient. New mechanical quantized variant guarantees actual measured imbalance norm <=3 eta by stable row-sum bins (identity worst). Strict approximate-coarser control on prior analytic logarithmic-girth four-cell kernel-balanced carrier, no sampled raw. No generic useful cell count or weighted backend.

## 1. Physical imbalance as projector off-block

M=P_K actual rational orthogonal projector onto ker_R A, P=P_H orthogonal cell average for any actual material partition. Group physical rows by exact quotient scope as prior kernel-balanced note, n_R actual group weight, L_R actual material-column imbalance. For h∈K, A P h is constant on each physical row owner R with value -L_R h/n_R (from exact summed homogeneous original rows). Thus

    ||D_n^(-1/2) L h||_2 = ||A P h||_2
      = ||A(I-M) P M h||_2
      <=3 ||(I-M) P M||_op ||h||_2.

Here A M=0, h=Mh, actual cubic ||A||_op<=sqrt(||A||_1 ||A||_infinity)=3. For two real orthogonal projectors P,M, off-block operator norms

    ||(I-M) P M||_op = ||(I-P) M P||_op

are exactly equal. Proof commutator PM-MP is skew-symmetric; relative orthogonal decomposition ran P + ker P has zero diagonal blocks and opposite transpose off-blocks P M(I-P), -(I-P)MP, norm that off-block (square block diag of T^T T, T T^T). Relative to ran M + ker M same argument norm (I-M) P M. Thus if latter approximate M-equitability off-block <=eta, actual imbalance kappa<=3eta. Verify direct rational L PSD as well if desired.

Let s_{v,D}=sum_{j in D} M_{vj}, bar_s_{C,D}=mean over v∈C. Columns of MP for j∈D all equal M 1_D/m_D. Subtract P average on left, entry for v∈C,j∈D is (s_vD-bar_s_CD)/m_D. Exact Frobenius squared:

    ||(I-P) M P||_F²
       = sum_{C,D} (1/m_D) sum_{v∈C} (s_vD-bar_s_CD)^2.

Therefore can bound actual imbalance via rational cell-sum variation, not generic spectral wish. Operator norm <=Frobenius.

## 2. Exact rational quantized partition refinement

Fix rational eta>0. Start any seed material partition (marked actual coherent classes can be retained as distinct colors, as prior). At current k cells, for each current cell D choose positive dyadic width w_D between half and full eta sqrt(m_D/(N k)), via exact squared rational comparisons. All widths have polynomial bit length in N/eta (min target >=eta/N). Choose any rational bin offset o_D (e.g. 0 or centered); compute for each actual coordinate v bin index floor((s_vD-o_D)/w_D) by exact signed rational arithmetic. Split each existing cell by vector of all bin indices (never merge seed cells). Recompute k,m_D,widths after split. If no split stop. Each nonterminal round increases cell count, so <=N; quotient row scope grouping exact physical counts. Unlike exact refinement, not asserting coarsest stable approximate partition because widths depend on current partition.

At stable final partition, any two s_vD within a cell C have difference <w_D; each deviation from own mean <=w_D. Thus displayed Frobenius² <=sum_D N w_D²/m_D<=eta². By §1 exact actual imbalance norm kappa<=3eta on K. One may additionally verify direct rational certificate kappa² P_K - P_K L^T D_n^-1 L P_K >=0; guarantee from construction. No general useful size: repeated splits may reach identity (zero imbalance). Width offset arbitrary does not change proof. To try preserve coarser cells, for each D independently enumerate residues s_vD mod w_D (rational) and representative offsets in gaps/endpoints; each bin partition only changes at these finitely many boundaries. Choose offset minimizing a measured splitting statistic or keeping all current cell members same bin whenever possible. At most O(N) candidates per D, exact comparisons. No general optimal grouping guarantee.

Combine actual weighted U criterion: row proof options and marked-variance lambda, paid owner P as prior. This acquired partition assures measured kappa<=3eta, so unknown exact target existence yields weighted quotient some U/N<=P/N+(8/9)lambda+2 sqrt(2) eta. Chosen marked coherent classes survive refinement; if companion colors opposite and all marked coherent then lambda=P=0, but not generic. Weighted min-U/near backend and actual legal physical trim required; no unknown target p computed. No universal good lambda/cell size.

## 3. Strict actual approximate-coarser control by one split of earlier carrier

Reuse earlier actual loggirth 12-base exact-rank lift width L0 odd, then one anchor twisted cyclic cover but here fix L=3 (one nonbridge twist voltage1 ensures connected, no requirement L>n for this specific one twist). L0→infinity logarithmic-girth quotient via prior rank-safe cyclic theorem; raw N=36 L0, still loggirth. Full real kernel has common anchor a and two private contrast parameters per new sheet, dim7. Every actual material normal equality class has multiplicity >=L0 (base per-type prior repeat, within a new sheet), so for any coordinate v, M_vv <=1/L0: every h∈K constant on that readout class of size≥L0, hence unit-norm h has |h_v|²<=1/L0, and projection leverage equals max. Cauchy PSD then |M_vw|<=1/L0 for all. Actual anchor cells X0 size3L0, X1 size9L0 coherent; merged U,V private bulk each12L0, original four-cell kernel-balanced partition proved earlier, hence M-equitable.

Seed split ONE actual private U material v0 into singleton S and U_rest (five cells, anchors retained). Exact refinement MUST split further. If M e_v0 constant on U_rest and V cells, take actual homogeneous ±1 phase h_1 supported on a private component other than v0's (opposite signs on oriented U/V sides with equal sizes). <M e_v0,h_1>=h_1(v0)=0 implies those two constants equal. In v0's own component there is another U-side material with same full normal as v0 (side size>=L0>1), hence M_{v0,v0} equal its M_{v,v0}, which is U_rest constant. Therefore M e_v0 constant on U and V sides of own component, inner product with its ±1 phase h_0 zero; contradiction <M e_v0,h_0>=h_0(v0)=±1. Thus singleton-column sum distinguishes some seed cell, exact coarsest refinement >5.

Yet for every fixed eta>0 and sufficiently large L0, there exist allowed quantization bin offsets making these FIVE cells stable. Old four-cell sums constant within each old cell, hence within each new subcell. New singleton sum M_vv0 magnitude<=1/L0; singleton width Theta(eta/sqrt N) with k=5 dominates 1/L0 eventually, center bin at0 so no split. New U_rest sum =old U sum minus M_vv0. Within each current cell, cluster centered at its old constant with perturbation <=1/L0. Width for U_rest Theta(eta) (size fraction ~1/3). At most five exact old centers; choose rational bin offset with all centers distance >1/L0 from boundaries (largest gap among at most5 residues gives margin >=w_D/(2*5), exceeds 1/L0). Then no within-cell split. Other new D (X0,X1,V) have same old sums exactly constant within each seed cell, any offsets. Mechanical offset search above finds no-split offset independently for each coordinate (strict feasible margins), so approximate scheme can retain all five. This is an actual strict approximate vs exact refinement distinction, not asserted for fixed arbitrary offset0.

Direct measured stronger norm on same partition: only singleton and U_rest sums vary within new cells, deviations <=2/L0, hence Frobenius² <=4N/L0² +4N/(L0² m_Urest)=O(1/L0), actual kappa=O(1/sqrt L0). Exact zero fails by earlier invariant proof, so genuinely approximate. Mark anchor coherent slot in each row, color singleton and U_rest +, V -, yielding lambda=P=0, actual approximate weighted near bound vanishes O(1/sqrt L0) normalized. No claim unknown exact target acquired (though this toy family known exact YES); weighted quotient has five material labels, actual row owner scope groups verified. This strict control is algebraic consequence of existing fixed carrier and exact-rank lift, not new raw run or universal near quotient existence. Exact refinement may still give small quotient, distinction only fewer cells for quantified tolerance.

No generic small cell count, approximate coherence, or NP/QP/BPP inclusion.
