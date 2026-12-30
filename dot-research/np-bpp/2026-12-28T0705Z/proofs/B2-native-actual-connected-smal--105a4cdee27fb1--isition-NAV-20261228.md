# Mechanical exact local truth-table load and conflict-packing LP on actual connected small row blocks

NAV, 2026-12-28. Addendum to actual local row-subinventory virtual-profile gap theorem (18,454B). This acquisition route needs NO supplied local character proofs or module decomposition: for measured small connected physical row subsets, enumerate their exact local truth tables and jointly optimize actual local distance-versus-defect loads and overlap conflict packing. Count-type loads exploit exact legal cubic balance. Strict earlier contradictory-cloud base is recovered automatically by bounded block enumeration, no hidden logical labels, and high-girth tree-cluster limitation explicit. Standard local region enumeration/LP techniques credited. Genuine measured fixed-gap certificate acquisition, not arbitrary gap solver, no raw run.

## 1. Target-free actual connected-block enumeration and local menus

Original actual proper square cubic incidence inventory N rows/materials, each row exactly3 distinct physical labels and each material in3 rows. Construct undirected actual row-adjacency graph (two rows adjacent iff share an actual material). Its maximum degree<=6 (three materials, each at most two other rows; duplicates only reduce degree). Fix integer b. Enumerate ALL nonempty connected subsets of at most b actual rows in polynomial per output bound N·6^{O(b)}: choose each actual start row, enumerate all walks of length<=2(b−1) in this graph, retain their distinct visited-row sets if size<=b and connected, deduplicate by canonical sorted actual IDs. Every connected row set has a spanning tree whose depth-first edge walk of length2(|set|−1) stays inside that set and visits every vertex, so enumeration is complete. Number of walks bounded by N sum_(l<=2b−2) 6^l. For b=1 only singleton starts. No source or target labels.

For each actual block R_B of rows take its true material set V_B (size<=3b). Enumerate every local Boolean assignment x_B∈{0,1}^{V_B}, compute actual integer counts on ALL rows in R_B, and retain precisely its local exact words (all those rows count1). For every desired actual assigned boundary subset M_B⊆V_B (for strict control all singleton materials suffice; can use all subsets or a measured restricted list) form module (R_B,M_B), with exact local menu T_B given by projecting those local true exact words onto M_B. This is NOT projected from a guessed global feasible word. Every original global true exact word restricts to one of these local words. If R_B has no local exact word, record a direct unit contradiction module as below, not an empty distance undefined.

Compute for every actual local Boolean assignment its exact local distance
    d_B(x_B) = min_(t∈T_B) Hamming_(M_B)(x_B,t)
if menu nonempty. This depends only on actual assigned labels, though we tabulate it on whole local assignment for physical defect proof. If menu empty, define d_B(x_B)=1 for all local words. Such a unit contradiction module means every actual local assignment violates at least one row; global exact NO already, but it can also contribute weighted robust gap proof below. For nonempty menu, any local exact word has distance0. Thus for all modules, positive d_B only when some ACTUAL selected row integer count !=1. There is always a finite valid local load (e.g. max possible distance times the count of local bad rows).

Enumeration sizes: connected row blocks bounded as above; assigned sets at most2^(3b) per block; local assignments at most2^(3b); projected menu size at most2^(3b), so direct distance calculations by finite exhaustive scans take N·2^{O(b)} overall up to polynomial input overhead. For b=O(log N) this is deterministic polynomial in N (large fixed constants allowed). For larger b use measured sizes/cap. No generic proof all relevant structures occur within b. Exact local word enumeration is an actual small-source solver, not full inventory brute force.

## 2. Actual shared-label conflict clusters and exact conservative disagreement demands

Choose a measured bank of clusters U of these modules, each with nonnegative rational fixed weights c_(U,B). Can take every pair of modules with shared assigned material, plus singleton unit contradictions. For fixed maximum cluster size c, enumerating candidate clusters over the constructed module list is polynomial in that list for fixed c; otherwise measured. Let
    delta_U = min over ACTUAL global bit assignments on union of these M_B
                       sum_(B∈U) c_(U,B) d_B(x).
For nonempty menus this exact minimum is computed by enumerating one actual listed profile per module (product of those measured menu sizes), and for every such tuple minimizing independently on EACH distinct actual shared material i: choose bit0 or1 to minimize the sum of weights of module predictions that disagree with it. In detail the contribution is min(total weight requesting0,total weight requesting1). Empty-menu unit modules add their constant c_(U,B). Minimize across profile tuples. Counts include each module occurrence and actual label overlap correctly, no hidden independent copy of a shared material. A separately verified lower bound on this delta_U could also be used.

For two ordinary unit-weight modules, delta_U equals minimum Hamming disagreement of their two menus on their true shared material set; triangle inequality on actual x gives the same. Opposite singleton profiles on one shared label yield delta_U=1. If the row union of a cluster has an actual local exact satisfying assignment, its every module projection simultaneously compatible, so delta_U=0. Menus exact locally but can still be spurious as a cover of global true targets; this only makes delta conservative.

For every actual full x, its local restrictions prove
    delta_U <= sum_(B∈U) c_(U,B) d_B(x|V_B).                              (1)
We shall choose which clusters matter and their weights while optimizing actual local row load distributions, rather than guessing a uniformly good local proof load in advance.

## 3. One joint finite rational LP for all local loads and cluster packing

Let lambda_U>=0 be the pending aggregate conflict weights. Define effective required distance coefficient for each module
    a_B = sum_(U containing B) lambda_U c_(U,B),
a linear expression. Introduce nonnegative load variables ell_(B,r) for every actual r∈R_B. For EVERY explicitly enumerated actual local Boolean assignment x_B impose
    sum_(r∈R_B with actual count_r(x_B)!=1) ell_(B,r)
                                 >= a_B d_B(x_B).                         (2)
These are finite rational linear inequalities on lambdas and loads; every coefficient on RHS is an actual precomputed distance or the unit-contradiction constant. They directly certify a local robust profile-proximity upper inequality on all actual local words, without a parity chart, virtual basis, sparse character ideal or rowspace witness. The LP is free to allocate different load to different actual physical owner rows so as to optimize global overlap.

For every ORIGINAL physical row r, constrain
    sum_(modules B with r∈R_B) ell_(B,r) <= 2/3.
Maximize sum_U lambda_U delta_U. Feasible zero exists. Any exact feasible rational solution is a globally valid physical gap lower certificate. To prove it, restrict any original actual legal x to each module; its actual local row counts are the same as original counts on those row IDs. Sum (1) weighted by lambda, then use (2) and the original-row cap:
    sum_U lambda_U delta_U <= sum_B a_B d_B(x|V_B)
                        <= sum_(actual bad rows r) sum_(B:r∈R_B) ell_(B,r)
                        <= (2/3) Q_bad(x).
Here every original physical failed row is charged once with its aggregate load, regardless of overlaps. Legal cubic counting gives q0>=q2+2q3, D=q0+q2, Q_bad=q0+q2+q3<=3D/2, hence
    D(x) >= sum_U lambda_U delta_U    for EVERY actual legal x.             (3)
No arbitrary target-only chart pins or global parity correction used; each local load inequality tested on all actual local assignments. Positive linear-in-N optimum gives true fixedgap NO. A zero/weak optimum does not imply YES or existence of enough local structures. Objective bounded above by D of actual legal all-zero word=N, so standard exact rational LP has an attained finite optimum; any feasible solution also supplies its verified lower certificate. All constraints are explicit input table rows and exact physical row capacities. Complexity polynomial in the constructed enumeration/table/cluster sizes, so polynomial for b=O(log N) and fixed cluster-size enumeration, but not generic useful lower value.

### Stronger legal count-type load normalization

Instead of one load per bad row, allow three nonnegative ell_(B,r,j) for actual count j=0,2,3, with count1 load defined0. In each local assignment use its EXACT actual row count in (2); no replacement by guessed violation type. Introduce nonnegative scalars c0,c2,c3 with physical capacities
    sum_(modules B with r∈R_B) ell_(B,r,j) <= c_j    for every original r and j=0,2,3.
Impose legal-cone constraints
    c0<=1,   c0+c2<=2,   2c0+c3<=2.                                       (4)
For any legal physical word write slack s=q0−q2−2q3>=0. Then
    c0 q0+c2 q2+c3 q3
       =c0 s+(c0+c2)q2+(2c0+c3)q3
       <= s+2q2+2q3 = q0+q2=D.
Thus the identical summation proof yields (3) with this more flexible LP. The constant 2/3 choice for all types is feasible under (4), so it weakly dominates the uniform bound, and these are the exact extremal-ray inequalities of the nonnegative legal count cone (without further actual graph restrictions). This allows e.g. an overfull-only local error to use different physical charge from an empty-row error, without falsely treating parity-invisible count3 as zero physical loss. No generic load or optimum guarantee.

## 4. Strict mechanical acquisition on actual contradictory cloud base

Reuse the independently specified actual connected cubic base control with t logical blocks, two opposite force motifs sharing X_i, connector rows (X_i,X_(i+1),S_i), R=7t−1, exact 21× occurrence-cloud completion N=147t−21. Logical degree≤7, every actual physical row/material degree3. No new stock generated.

The earlier proof identifies actual row subsets consisting of the 9 payload rows of each three-row motif and all cloud rows for its involved logical variables (including full X_i group). Each subset has at most93 distinct physical rows and is CONNECTED in the actual row-adjacency graph: every variable's complete equality cloud group is connected, and selected payload motif rows connect the corresponding groups. Thus the full fixed b=93 connected enumeration necessarily includes them WITHOUT any supplied logical labels or reconstruction. For each such rowset, singleton assigned subset enumeration includes the same actual representative clone of X_i for both opposite motifs. Local exact menu enumeration discovers singleton{1} in first and singleton{0} in second (every local exact word enforces copy equality and actual force motif; each side has a local completion). Their cluster pair delta=1 by actual shared representative. Hence the module/cluster bank includes a witnessing pair U_i for every i, purely mechanical from truth tables. It need not identify these specific witnesses by heuristics; the joint LP optimum is at least any feasible assignment using the discovered bank.

Take lambda_(U_i)=1/3, zero other clusters; c_(U_i,B)=1 on its two modules. Then a_B=1/3. Give every actual row in each selected module ell_(B,r)=1/3, other module loads0. Local inequalities (2) hold because singleton mismatch is0/1 and if mismatch1 at least one local row integerbad, otherwise trivial. Every actual row belongs to at most two selected modules (common X_i cloud twice; each motif payload/current private label cloud once; connector rows none), so total <=2/3 on each actual row. This is a concrete feasible solution, proving the mechanically acquired LP optimum>=t/3>N/441. Count-type version also accepts it. Thus direct legal fixedgap lower recovered by an explicit deterministic enumeration/LP route on this growing proper connected cubic BASE family, with b absolute constant. This is not just a hand-supplied contradictory pair certificate, although the simple witness assignment proves success. The constant b and enumeration overhead may be huge in practice; not a generic tractability claim.

No new physical instance generated or optimized. Previously proved iid allword gap transfer can lift the actual base gap separately; THIS constant-block load acquisition certificate is not claimed to survive on repaired highgirth lifts.

## 5. High-girth limitation of small conflict clusters

For positive exact-one on any incidence forest (Berge acyclic subset of original rows), there is an actual Boolean exact local assignment: root each tree at row or material, set a root row onehot (or root material arbitrarily), and traverse each new row from its previously assigned parent material; if parent=1 set its other two fresh material labels0, if parent=0 choose exactly one of the other two fresh materials1. Acyclicity ensures they have not been assigned inconsistently elsewhere. Repeat in components. Thus if the UNION of actual row sets of a conflict cluster is a forest, an exact assignment of that union satisfies every local module simultaneously, so all local exact projection menus admit a compatible shared word and delta_U=0 (no empty local block). If that union contains strictly fewer rows than the source Berge girth, it is a forest. Therefore a packing with all cluster row unions below girth yields zero demand regardless of optimized loads. This is a precise method limitation, not a claim every O(log N)-size cluster at loggirth is acyclic (constants matter), or that larger clusters cannot certify gaps. Arbitrary highgirth fixedgap NO may have all such small menus compatible. No universal positive objective, small cluster size, or NP/QP/BPP inclusion.
