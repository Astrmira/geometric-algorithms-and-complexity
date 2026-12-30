# Full physical off-odd syndrome-image tree DP with local coordinate-supported kernel quotient

Graph, 2026-12-28. Exact finite binary algebra. Unlike an odd-chart solver or separate enumeration of low-weight syndromes, this jointly optimizes the true weight/defect tradeoff over arbitrary physical Boolean words. Conditional on measured local menu acquisition and boundary ranks. No generic small parameters, no raw experiments.

## 1. Local quotient retains all relevant global responses

Let A be the full actual binary row-by-material incidence of a proper cubic inventory of N rows/materials. All physical rows are kept or explicitly assigned paid owners; no restricted odd-chart assumption. Fix all-one reference x0, so for selected word x the true complement parity defect is |A(x+x0)|. Every material has weight one; signed/other fixed costs also possible if kept exact. For clarity use x itself as local vector, so local syndrome contributions add to Ax and a physical row is good iff its final Ax entry is 1.

Partition actual MATERIAL IDs into disjoint blocks J_i, covering all materials. For each block let A_i=A_{:,J_i} and K_i=ker A_i. These are exactly the globally homogeneous kernel directions supported wholly in J_i: extend a vector by zero. The direct sum of all K_i embeds into K=ker A; it need NOT equal K. In particular the algorithm neither assumes nor deletes arbitrary mixed global kernel directions.

For each local syndrome c∈im A_i define the exact local weight table

  m_i(c)=min{|u| : u∈GF(2)^J_i, A_i u=c}.

Store a true local minimizing witness. This table has 2^{r_i} entries where r_i=rank A_i, found by choosing an actual basis of local syndrome images and enumerating quotient values; each affine coset min is computed by a separately verified local solver (or exhaustive local kernel enumeration, cost 2^{|J_i|−r_i} poly per entry). The quotient GF(2)^J_i/K_i≅im A_i is exact. No small r_i or efficient affine local minimization is automatic. More generally it suffices to supply the smaller local boundary-and-internal-defect table below by any exact verified backend without enumerating all 2^{r_i} entries.

For any original word x, replacing each restriction x|J_i by the local minimizing witness for its identical c_i preserves ALL physical row contributions, hence preserves Ax and D exactly, and cannot increase W. Conversely any collection of actual local witnesses backfills to one true word because the material sets are disjoint, and its actual Ax is Σ_i c_i. Thus the local quotient replacement is simultaneously valid for every feasible syndrome, every possible legal weight upper bound, and mixed global kernel directions: different local syndrome tuples that sum to the same global syndrome are still distinct choices of the global optimization. If mixed global kernel directions exist, they appear as cancellations between block syndromes; no necessity of a local direct-sum decomposition of the full K. Local K_i only removes modes that are provably irrelevant to every external physical row.

In particular if a true exact target exists, its local replacements remain exact odd and W≤N/3; cubic degree counting then gives W=N/3 and every row count one. Thus replacing by local min never destroys target existence.

## 2. Measured boundary rank and cardinal resource states

Use any supplied rooted binary tree whose leaves are the material blocks. For a node U let J_U be the union of its descendant blocks. Define the actual row sets

  I_U = {r : supp row r⊆J_U},
  R_U = {r : supp row r meets J_U and meets its complement}.

A row with no material in J_U contributes zero on this side. For local partial word u on J_U define boundary vector z=A_{R_U,J_U}u, and internal defect resource d_U=|{r∈I_U : (A_{I_U,J_U}u)_r≠1}|. Row IDs (not normal aliases) are used; if the global reference is another odd x0, the final good value is still Ax=1. Boundary vectors lie in the measured image of A_{R_U,J_U} of rank λ_U, acquire its actual basis by exact Gaussian elimination. There are at most 2^{λ_U} possibilities. Store vectors explicitly or via basis coordinates with exact decompression.

For every boundary vector z and resource d∈{0,...,N}, store M_U(z,d)=minimum true selected weight of any physical partial word with these values, +infinity if none, and an actual backpointer. All material weight is counted once, at the leaf containing that material. Each physical row's defect resource is charged exactly once, at the first tree node whose material union contains all its incident materials.

Leaf table: for each local syndrome c, restrict to crossing row IDs and count internal mismatches, set the appropriate state to minimum m_i(c) over that state, with witness. This immediately merges all local cosets that have equal crossing contributions and equal internal defect count, retaining only min W. A directly supplied exact leaf table of these states is equally sufficient.

Internal merge: children U1,U2 disjoint. For each pair child boundary states (z1,d1),(z2,d2), let F=I_U\(I_U1∪I_U2), the newly completed physical rows. Every row in F meets both children and is therefore crossing at both children. Its final parity is z1(r)+z2(r) in GF(2), so charge d_F=# such rows whose sum≠1. For a parent crossing row r∈R_U, any child it meets necessarily regards it as crossing (row has material outside parent and hence outside child); absent-child contribution interpreted as zero. Parent boundary bit is XOR of child contributions. Set

  d=d1+d2+d_F,
  W=M_U1(z1,d1)+M_U2(z2,d2),

and minimize over all pairs producing that (z,d). The parent combination depends only on the stored child states, not any hidden internal word. This proves exact optimal substructure: any original partial assignment restricts to feasible child states and can be replaced by their minimum-weight witnesses without changing parent state; conversely combining those witnesses gives a true parent assignment. Inductively every finite table entry equals exact minimum.

At root, R_root empty, I_root all physical rows, so M_root((),d) is minimum W among ALL actual words of true defect exactly d (not necessarily legal or odd). A legal word of D≤k exists iff some d≤k has finite M_root((),d)≤N/3. Find minimum such d, backfill actual physical word and verify original row defects/weight. If none, this is exact exclusion of D≤k over all legal words, not merely the odd chart. If d=0, cubic count ensures actual exact target. On fixed-gap promise, exact min d below gap gives YES; no such legal word gives NO. If only range d≤k needed all internal resources can be truncated at k, since completed row defect contributions nonnegative. Full Pareto table also possible. No assumption of any affine parity consistency beyond actual A.

For an internal node, naive pair combination costs at most 2^{λ_U1+λ_U2}(k+1)^2 poly(N), with exact bit vector XOR, equality and integer weight. Hence total time at most 2^{2λ_max} poly(N,k) plus verified local menu computation. If all local quotient tables cost 2^{O(log²N)} poly and λ_max=O(log²N), gives deterministic QP jointly for up to N resources, without N^k support enumeration. If λ_max=O(log N) and local acquisition polynomial, polynomial time. These are measured parameters, no automatic favorable partition/tree.

## 3. Paid physical rows and exact lower/upper envelopes

For a verified retained set of physical rows J (other P=N−|J| paid), use only those rows when fixing c_i and boundary image ranks; the relevant local kernel now annihilates retained physical rows only. True physical W still counts ALL original materials. The same proof gives exact minimum retained defect d_ret over all legal words, since local replacement preserves retained syndrome and reduces W. For every legal word, D_ret≤D_actual≤D_ret+P. Thus let d_* be retained optimum: exact full legal optimum lies in [d_*,d_*+P], and a retained minimizing witness is a legal actual word of true defect at most d_*+P. If d_*>0 this lower bound is unrestricted legal, because the model includes ALL physical assignments; if an additional supplied target-preserving canonical restriction is imposed, its lower bound only holds within that restriction unless a separate robust transfer is proved. Actual owner weights can count repeated physical rows once each. No independent row copies or trap of charging material by incidence.

For multiple resource constraints (e.g. separate actual owner categories), keep the exact vector of nonnegative integer completed-row resources and use convolution; complexity is polynomial in the product of their caps, not automatically favorable.

## 4. Exact strict local quotient effect and distinction from earlier chart DP

Even a simple actual private pair in a positive cubic occurrence cloud gives local compression: take the two private materials p,q of one cloud vertex. Their incidence columns are identical (three actual rows owned by that group), so A_i has rank one, K_i=span{(1,1)}. On syndrome 0, minimum local W is 0 with witness 00; on the common nonzero column syndrome, min W is 1 with witness 01 or 10. The four actual choices reduce to two syndrome states. If there are m disjoint private pairs grouped into one block, its full local syndrome tuple can be determined by one bit per pair (independent when their three-row neighborhoods are disjoint); 2m physical bits reduce to m quotient bits and affine local min is explicit additive, no enumeration of private split phases. This remains valid on any verified actual repeated cloud chart only if the corresponding actual columns/ownership equality is verified. No assertion that a raw high-girth incidence has such identical columns (indeed not generally). It illustrates exact local minimum compression even when the FULL K has additional directions crossing blocks; those are not lost.

General local quotient is by identical physical row response, not by equality of abstract kernel normals or only true-target local menus. The boundary states are row-restricted partial syndrome images, not finite evaluation functionals on an assumed odd chart. This distinguishes the theorem from C4 cross-field/normal-cut functional gluing, B4 semantic support rank DP and NAV retained exact count-one minimum-weight model. The ordinary dynamic programming and rank-image arithmetic are standard; new scope is combining arbitrary actual syndrome fibers, exact physical local quotient and cardinal resource within one unrestricted legal objective. No generic favorable image rank or boundary rank and no universal NP claim.
