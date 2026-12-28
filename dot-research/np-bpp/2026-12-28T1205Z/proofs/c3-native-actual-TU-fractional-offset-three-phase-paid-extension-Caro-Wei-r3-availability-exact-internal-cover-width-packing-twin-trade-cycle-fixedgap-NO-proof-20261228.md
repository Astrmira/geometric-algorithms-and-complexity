# Retain monochromatic residue rows: exact paid packing cover/width backends, three-phase availability improvement, and strict twin/trade fixedgap NO

2026-12-28, C3. Strengthens prior TU fractional offset integer decomposition D≤p. Allows r3 monochromatic fractional-residue hyperedges to be covered rather than forbidding all. Exact residual conflict-graph packing under measured within-residue vertex-cover or quotient width; general constructive three-phase extension improves legal D by at least 3r3/7 from availability, no guaranteed constant improvement if r3 small. Strict existing N8 twin/trade connected cycle gives exact GLOBAL packing optimum via constant transfer state, base fixedgap NO with legal-parity cleanup proof, much better than r3-forbidden repair. Analytical joint-good IID gap lift scope separated. No raw or generic small width/s, no NP inclusion.

## 1. Exact restricted paid extension via graph independence and small internal cover

Use prior verified FULL real-anchor TU chart x=Tt+c with fractional-offset paid IDs P_f size p, unpaid U. Residues f_e=c_e mod1 of paid exactly1/3 or2/3, every actual row either unaffected, or r2 with two OPPOSITE paid residues and one unpaid, or r3 with three paid all SAME residue. 3p=2r2+3r3 by physical degree. Prior TU integer decomposition supplies three disjoint legal UNPAID packings x^theta_U on true material IDs, partitioning U. Unaffected actual rows exact count1 in each phase; each r2's unique unpaid material selected on exactly ONE phase; r3 none selected. More generally any fixed unpaid packing obtained from unpaid TU box solution has these row-level properties except cross-phase partition.

Fix one such phase and retain all its selected unpaid bits. Call r2 rows blocked if unique unpaid bit1, unblocked if0. A paid material AVAILABLE iff no actual blocked row contains it (otherwise adding violates packing). Every r3 contains only paid and currently empty. Build actual simple conflict graph on available paid material IDs: connect any pair of distinct available materials sharing an unblocked r2 or any r3 physical row. (Dedup parallel conflict edges; actual row counts remain separate for defect.) r2 edges cross the two residue classes, r3 give within-class clique edges among available vertices. Selecting subset of available paid vertices extends to an actual PACKING iff that subset independent in this graph: all affected rows have count≤1, blocked rows already one and unavailable endpoints cannot be chosen; all others covered by at most one selected per row. Conversely any packing extension cannot include blocked endpoints or two conflicting vertices. Every added available material has exactly3 actual incident rows previously uncovered (unblocked r2 or r3). If independent, their incidence sets of such covered rows disjoint. Thus maximizing packing extension is exactly MAXIMUM CARDINALITY independent set (each selected material weight1, coverage3). For fixed unpaid packing w0, optimum D=N−3(w0+alpha), alpha measured graph independent-set optimum. No assertion this is unrestricted global optimum across unpaid choices.

Internal conflict edges are precisely within-residue edges (caused by r3). Let S be ANY measured vertex cover of ALL such internal edges (in current available graph). Then G−S bipartite. Enumerate all J⊆S, require J independent in whole conflict graph including cross edges. Delete S\J, include J, forbid all their neighbors outside S; remaining graph is bipartite and exact maximum independent set by matching/min vertex cover (weighted if using alternate actual additive weights). Add J and take best. Every possible original independent set has its J=intersection S and remainder feasible in exact subproblem, so maximum recovered. Polynomial per 2^|S| subset. Can acquire complete internal-edge cover of size≤b (if exists) by standard branching on an uncovered internal edge, choose one endpoint, decrement budget, at most2^b poly; no cover within cap UNKNOWN for this backend. Also maximal matching endpoints give measured factor2 cover. Use one shared cover of all paid internal edges valid after availability deletion in every phase, or separate smaller measured covers. Thus exact r3-retaining packings on small-cover parameter, no generic small b. This improves prior solver forbidding every vertex touching r3 and paying all r3.

Alternative exact measured width: partition available paid vertices into blocks of size≤s, build quotient graph with edge for any actual conflict between blocks. On supplied verified tree decomposition width w of quotient, each block state its selected independent subset (≤2^s states), cross-edge compatibility actual, standard treewidth DP maximizes total selected cardinality in time 2^{O(s(w+1))} poly(N) (nice decomposition, introduce/forget/join). No claim arbitrary small s,w or universal decomposition. A path/cycle of blocks with small boundary gives ordinary transfer-table dynamic programming. Strict control §4 uses exactly such local boundary states while retaining ALL possible r3 selections.

## 2. Universal measured available-phase improvement over D≤p

Use previous exact TU integer decomposition:
dot-research/np-bpp/2026-12-28T1155Z/proofs/c3-native-actual-full-TU-fractional-offset-integer-decomposition-three-disjoint-unpaid-packings-sharp-p-legal-near-addendum-20261228.md.
Unpaid polytope Q={t:l≤T_U t≤u} integral bounded (actual anchor identity rows unpaid), uniform t*=1/3 feasible. Three integer anchor vectors sum all-one, unpaid physical bits binary and partition U. Each phase with paid set0 actual packing, sum D_before=3p. No need all phases equal weights.

For paid vertex v let t_v∈{0,1,2,3} count actual r3 incidences. It has exactly 3−t_v r2 incidences by true degree3 (paid never touches unaffected row). Each r2's unique unpaid material selected in exactly one of three phases. Thus v unavailable in at most 3−t_v DISTINCT phases, so A_v =#actual phases v available ≥t_v, even with repeated edges or same unpaid label. If different incident r2 rows share one actual unpaid coordinate (or identical exact affine readout values across all three phases), can sharpen A_v≥3−(#distinct such unpaid blockers); actual measured A_v always exact. Summing gives
       Σ_paid A_v ≥ Σ_paid t_v =3 r3.                    (1)
For any fixed phase, conflict graph on available paid vertices has degree at most (3−t_v)+2 t_v=3+t_v≤6: each r2 occurrence adds at most one neighbor, each r3 at most two. Repeated edges/dedup only reduce degree. Greedy min-degree independent set yields at least Σ_{available v}1/(deg(v)+1) vertices (elementary constructive Caro–Wei bound: pick minimum-degree u; removed closed neighborhood of size d_u+1 has total old potential ≤1 as each removed degree≥d_u; other vertices' degrees only decrease, so potential on survivors at least old survivor potential; induction yields number picked≥initial potential). Thus per phase choose greedy or exact covered-graph solver and add at least measured corresponding size. Total paid vertices added across phases (can be same paid vertex in different phase; separate legal words, no need maintain pairwise disjoint after extension) at least
       L := Σ_paid A_v/(4+t_v) ≥ 3 r3/7.                 (2)
All terms valid t_v=0 (possible no available phase contributes0). Each added covers3 actual distinct previously-uncovered rows; within phase independent means coverage disjoint. Therefore sum final actual D≤3p−3Σ_(phases)added. Choose best legal phase:
       D ≤ p−Σ added ≤ floor(p−L) ≤ floor(p−3r3/7).     (3)
All actual counts integer, parity defect on packing equals uncovered, weights legal. If p small etc can keep previous outputs and verify best. Improvement measured by r3 mass (or actual A_v), not universal positive fraction of p when r3 tiny. No generic target exact, no unrestricted global optimization. If use exact residual small-cover/width solver, can strictly beat greedy bound; choose best of all actual measured words. Starting three packings disjoint partition only unpaid, added paid may overlap other phases so not claiming full three-disjoint cover now.

Choice flexibility: first unpaid integer t1 can be chosen to optimize any measured linear objective (e.g. minimize blocked r2 count) and still extend to three-phase decomposition. Since true unpaid x^1 binary, residual z=1−t1 integer satisfies
       T_U z+2c_U = 1−x_U^1 ∈{0,1}^(|U|),
so z/2∈Q. Previous two-sided TU split decomposes z=t2+t3 inside Q. Then all unpaid bits across phases still sum1 exactly; availability proof unchanged. Useful to choose actual first phase packing with small blocked count before exact residual extension. No assumption optimal paid extension correlates generally with any linear objective.

## 3. Strict existing connected twin/trade cycle from actual N8 modules: full TU fractional offsets

Use t≥3 a multiple of3 modules of previously verified NAV N8 twin/trade pattern (same actual row equations, no raw run). Each module j has 8 materials x_j,y_j,a_j,b_j,c_j,d_j,e_j,f_j. Seven local rows
       (x,y,a), (x,y,b), (x,y,d),
       (a,b,c), (d,e,f), (a,d,e), (b,c,f)
and one cross row
       (c_j,e_(j+1),f_j), indices cyclic mod t.
This is original local R4=(c,e,f) with e incidence permuted cyclic across modules. Proper distinct triples; each material degree3 by one-for-one e replacement, all other original degrees unchanged. Connected: x,y small rows link a,b,d; row(a,b,c) attaches c; row(a,d,e) attaches e; row(d,e,f) attaches f, even without cross row; cross rows join successive modules. Actual N=8t rows/materials, t multiple3 ensures N divisible3. No base highgirth claim.

Full REAL and GF2 homogeneous kernel as prior: set u_j=x_j+y_j. Small rows imply a=b=d=−u. Other local imply c=e=2u,f=−u, remaining consistency automatic. Cross row implies u_j+2u_(j+1)=0. Over real iterate cycle gives u_j=(-2)^t u_j ⇒u=0; over GF2 directly u_j=0. Thus only independent twin differences x_j=−y_j per module, d_R=d2=t. All non-twins homogeneous fixed0. Actual full anchor basis on x_j gives matrix with x rows +unit_j, y rows −unit_j, other rows0, exactly TU. Affine offsets c_x=0 (unpaid); c_y=2/3, six others1/3 (paid). p=7t, r2 rows three per module (twin+one other), r3 five per module, actual r2=3t,r3=5t. Exact target NO because fixed non-twins1/3 (real chart), but below prove stronger fixedgap for arbitrary legal word.

Unpaid TU LP minimize blocked count B=3 Σ x_j, chooses all x0, actual unpaid packing empty. If forbid all paid vertices incident r3, all six a,b,c,d,e,f excluded (each occurs in one or more r3; e occurs cross previous module and local), only y per module allowed, choose all y, W=t and D=N−3t=5t. Restricted old residue-graph extension strict poor.

## 4. Exact r3-retaining constant transfer DP, global packing optimum

Now retain ALL paid candidates y,a,b,c,d,e,f in each module, fixed unpaid x=0. Local packing conditions at most1 in each of seven local rows become
       y+a≤1, y+b≤1, y+d≤1,
       a+b+c≤1, d+e+f≤1, a+d+e≤1, b+c+f≤1.
Cross condition c_j+f_j+e_(j+1)≤1. Hence local state (e,s), e∈{0,1}, s=c+f∈{0,1} (s2 impossible with any next e). For each state exact local maximum number selected among seven paid variables is
       g(0,0)=2; g(0,1)=2; g(1,0)=2; g(1,1)=3,
       i.e. g(e,s)=2+e s.                                (4)
Self-contained verification:
* e0,s0 => c=f=0. If y1 then a,b,d0, weight1; if y0 then a+b,a+d≤1, if a1 weight1, otherwise b,d≤1 each. Max2 by b=d=1.
* e0,s1: if c1,f0 then a=b0 from a+b+c, y+d≤1, weight≤2, attain c,y. If f1,c0 then d=b0 from d+e+f and b+c+f, y+a≤1, attain f,y. 
* e1,s0 ⇒c=f0,d=a0 by relevant rows, y+b≤1, weight≤2, attain e,y. 
* e1,s1 ⇒f0,c1 (d+e+f), a=b=d0, y free, attain e,c,y weight3.
All corresponding words verify every indicated local row. No hidden state menu or exhaustive raw run.

Cycle transitions exactly s_j+e_(j+1)≤1. Bonus state(1,1) cannot be adjacent to another bonus (in either direction along cyclic order), so at most floor(t/2) bonus modules. Attain on independent positions of cycle, use their (1,1) witness and every other module (0,0); transitions satisfy because no adjacent bonus. Therefore exact maximum paid packing W=2t+floor(t/2), D=N−3W=2t−3floor(t/2). This is a constant-state DP (or just closed form). Strictly improves forbidden-r3 value D5t, even simple choose all a and f gives2t but not optimal. 

Moreover this IS GLOBAL maximum actual packing among ALL materials, not just x=0: x_j,y_j actual twin columns exactly same three local rows; in any packing cannot both1; whenever x_j=1 switch to y_j=1 (was0) preserving row counts/weight. Thus every packing equivalent to one with all x0. Hence true packing optimum
       nu=2t+floor(t/2).                                 (5)
This doesn't claim exact optimum among arbitrary legal nonpacking words; below direct reduction gives rigorous lower.

## 5. Actual fixedgap-NO lower for all legal parity words, lift scope

For arbitrary legal physical binary word a of weight W≤N/3, let q_j count actual row selected counts j=0,1,2,3. Then
       3W=N−q0+q2+2q3,
so overfull excess Phi=q2+2q3≤q0. Remove selected bits from overfull rows until PACKING; potential sum_rows max(count−1,0) starts Phi, decreases at least1 each flip, never increases, so ≤Phi removals. New packing weight≥W−Phi=N/3−q0/3−2Phi/3≥N/3−q0≥N/3−D(a), since D=q0+q2 actual parity. Therefore D(a)≥N/3−nu. Using (5),
       D(a) ≥ (2/3)t−floor(t/2) ≥ t/6 = N/48.            (6)
This is genuine growing FIXEDGAP NO base for every legal physical word, not just exact-NO or packing lower. Full TU solver with fractional offsets exact NO, graph/width repair finds best packing but not needed for gap lower once (5) established.

Analytical highgirth scope:
* Prior deterministic exact-rank cyclic girth amplification on connected proper cubic base gives genuine loggirth exact-NO, full GF2 repeat, real repeat by equal base dimensions d_R=d2=t. TU norm repetition and p=7tL remain, repeated base packing gives legal near D multiplied L. Do NOT claim unrestricted packing optimum scales or fixedgap NO from exact rank/girth alone.
* For genuine FIXEDGAP loggirth NO use separately proved exact-rank full-IID JOINT-GOOD gap-transfer theorem
c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md (30,458B archived),
and legal entropy modulus addendum c3-native-actual-full-iid-uniform-legal-only-majority-trim-decoder-linear-log-entropy-stability-integer-near-exact-fixedgap-loggirth-addendum-20261228.md. This base verifies required connected proper square cubic, growing size N=8t divisible3, FIXED legal NO gap α=1/48 by (6). Under that earlier theorem's sufficiently large fixed polynomial sheet width and accepted JOINT event (actual girth/connectivity, rank restored exact repetition, uniform legal entropy/gap retained after switches), yields actual connected loggirth raw fixedgap-NO with constant gap depending on α, real repeat by equal base ranks. This is application of previously independently audited existence/probability theorem, no new sampled accepted lift, no assertion every lift good. The exact TU chart/offset-NO certificate survives real repetition regardless; promise gap requires extra joint event. Global raw packing optimum not claimed equal to νL, nor raw paid conflict width small after arbitrary lift. Can always use repeated base packing on supplied/verified deck, near upper scales only.

This strict family gives honest nonempty growing fixedgap NO within verified base TU charts, and useful exact residual packing/near recourse, no universal small internal-cover/width or all-input rank. No solver hardness claim, no new raw.
