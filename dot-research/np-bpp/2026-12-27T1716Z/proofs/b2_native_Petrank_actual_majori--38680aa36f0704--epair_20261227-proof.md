# Actual majority strong-closure TU repair: compatible modulator loses at most 11p variables after cascade, exact monotone half-activation backfill

2026-12-27 B4, with C3 independent sharpening/audit and NAV independent GF2 audit. This is a target-free nonlocal actual source repair using the complete selector-all active-bank cycle criterion. It extends earlier actual AND/OR marking/closure ideas (credit C7) by using TU fractional-box integrality to handle all old2/3 clauses without a short-girth or pair-collision assumption. Measured compatibility acquisition is the separate fundamental-tree conflict cover/singular quotient proof. No universal small modulator or progress after arbitrary recenter.

## 1. Actual incumbent, strong region, and compatible modulator

Let the actual proper source have a Boolean incumbent w for which EVERY actual truth variable has at most TWO FALSE literal occurrences (actual occurrences, not clauses normalized by sign). In particular this holds for majority assignment of balanced exact-five (two occurrences of minority sign false, three true); check mechanically for the current incumbent. This assumption may fail after later repairs, so no universal iterative claim without rechecking.

Classify each actual clause by old count of true literals under w. An old1 row has a unique actual true-owner variable v and two distinct oldfalse head variables a,b. All are distinct (proper clause). Choose any set H of actual currently bad (old0) physical clause IDs to repair. Starting from all three variables of every H row, grow U by adding BOTH oldfalse heads of every old1 row whose owner is in U, until closure. This is a deterministic finite forward closure, polynomial in actual occurrences. More generally any given U containing these H variables and strongly closed under BOTH heads suffices.

Acquire any actual S subset U for which G_(U\S) is verified cycle-compatible by our complete actual B_X TU criterion. Write p=|S|. For example, the immediately preceding proof constructs a polynomial such set via fundamental non-tree cycle groups, mandatory pins + weighted vertex cover relative to that sufficient family, optionally exact re-add; or low-rank singular quotient. We need the actual observed set and exact verification only. No hidden target, no hypothesized small p.

Now starting at Y=U\S, repeatedly remove an owner v if it has some old1 row with NEITHER oldfalse head still in Y. Keep all other variables until fixed point. This greatest weakly-closed subset X is well-defined (monotone deletion): it satisfies every old1 owner in X has at least one false head in X for each owned row. Every weakly-closed subset of U\S survives the process by induction, so X is greatest. Compatibility hereditary under removing actual truth variables, hence B_X TU. Let T=(U\S)\X be additional removed variables, t=|T|. We prove t<=10p by a graph count and also a fully self-contained algebraic bound t<=37p. Both only require the above actual majority/compatibility and strong closure.

## 2. Actual death-witness graph, degrees, and exact missing incidence budget

If t=0 no cascade to bound. Otherwise order additional removals in their actual sequential processing order (break simultaneous batches into any actual order; both absent heads already absent before eligibility). For each removed truth v choose ONE actual death row, an old1 row owned by v whose two false heads were already absent. Its heads belong to original U by strong closure, and hence lie in S or earlier T removals. Distinct removed owners choose distinct actual clauses because each old1 row has a unique owner. No count per fake edge or multiple ownership.

Form witness graph J on the t actual T truth vertices and these t distinct death-row vertices. Retain each death row's owner incidence and exactly its false-head incidences whose head in T (omit heads in S). This is a subgraph of the original active incidence on U\S, so it inherits compatibility of all actual simple cycles. Its underlying graph is SIMPLE bipartite, proper distinct variables within each row. At each row vertex degree 1,2,3. At each truth vertex degree =1 (its own death row) plus at most two occurrences as oldfalse head in the chosen other rows, since current w has at most two such occurrences in the ENTIRE actual source. Thus max degree3; all vertices have degree>=1 here.

Let q_S be the number of omitted false-head incidences into actual S across these chosen distinct rows. Each S variable has at most two such actual false occurrences, so q_S<=2p (no double count of owner versus head; S never owner here). The graph has exactly e=3t-q_S edges and V=2t vertices. Its actual degree deficit from cubic is therefore

    Delta = sum_(vertices v)(3-deg_J(v)) = 6t-2e = 2 q_S <=4p.

No generic expansion/girth assumption used.

## 3. Strong graph bound via classical primary minimally-2connected degree theorem

Every compatible incidence graph is chordless: if a simple cycle has a chord edge, its endpoints lie in opposite bipartition parts. The chord plus the two paths on the cycle form an odd theta (all three paths odd length), impossible by the earlier exact GF2 cycle-orthogonality criterion. This applies to the witness subgraph J as well.

We need the following structural count: any finite simple bipartite CHORDLESS graph of maximum degree3, with total actual degree deficit Delta=sum(3-deg), has V<=5 Delta. Here is the full proof with its one classical primary input. James G. Oxley, “On Connectivity in Matroids and Graphs,” Transactions AMS 265(1), May 1981, §2 Corollary 2.12, accessible primary author PDF https://www.math.lsu.edu/~oxley/cmg_81.pdf, states that a minimally 2-connected graph with at least four edges has at least |E|-|V|+2 pairwise nonadjacent degree-two vertices. We use just the cardinality conclusion (the primary text checked directly). It also follows from earlier Dirac/Plummer results cited there.

Decompose into nontrivial cyclic 2-connected blocks and bridges. In a simple bipartite graph each cyclic block has at least four edges. A chordless 2-connected block is minimally 2-connected: if deletion of an actual edge uv left it 2-connected, two internally disjoint u-v paths in the deletion graph form a cycle for which uv was a chord, contradiction. Thus the primary degree theorem applies. In a block let h be number of INTERNAL degree3 vertices and l internal degree2 vertices (all block degrees 2 or3). Then |E|-|V|=h/2, so l>=h/2+2, or block vertices h+l<=3l-4. Also l>=3: if h>0 integrality of l>=h/2+2, and if h=0 it is a simple bipartite cycle of length>=4.

In a subcubic graph distinct cyclic 2-connected blocks are vertex-disjoint (sharing an articulation would require at least two incident edges from each, degree>=4). All other edges are bridges. Contract each cyclic block to one node, producing a forest; branches may be long and disconnected graphs allowed. Let b be number of cyclic blocks, l the total of their internal degree-two counts. Let A be total number of bridge attachments to cyclic blocks, counted with multiplicity in this forest. Each attachment is at a distinct internal degree-two vertex of that block (internal degree3 cannot attach; max global degree3 permits at most one attachment per internal low vertex). Thus

    Delta_B = l-A

is exactly the total global degree deficit within cyclic blocks. Let t_i be numbers of NONblock vertices of actual degree i=0,1,2,3. Their degrees are unchanged in the contracted forest. An isolated nonblock vertex contributes its own component; a block can also be an isolated node. The forest degree identity across components c_f says

    A = 2b+2t_0+t_1-t_3-2c_f <= 2b+t_1-t_3

since c_f>=t_0. Also l>=3b (blockwise above), and l=Delta_B+A, hence b<=Delta_B+t_1-t_3.

By the blockwise vertex bound and total actual nonblock count,

    V <= 3l-4b + t_0+t_1+t_2+t_3
      = 3Delta_B+3A-4b + t_0+t_1+t_2+t_3
      <= 3Delta_B+2b+4t_1+t_2+t_0-2t_3
      <= 5Delta_B+6t_1+t_2+t_0-4t_3
      <= 5(Delta_B+2t_1+t_2+3t_0) = 5 Delta.

The same identities handle pure forest components and isolated vertices (b=0 for them). No hidden requirement bridge paths length one or graph connected. This is the sharpened count due to C3 independent audit of our preceding weaker constant.

Apply it to J: 2t=V<=5Delta=10 q_S<=20p. Hence

    additional removals t<=10p, total removed |S|+t<=11p.

This uses no target assignment or source girth. The true chordless property comes from actual checked cycle compatibility, not assumption of a small separator.

## 4. Self-contained alternative GF2 matrix proof (weaker constant, no primary graph theorem needed)

The complete compatibility criterion also gives an independent purely linear algebra cascade proof, audited by NAV. Let M be the t-by-t unsigned binary incidence of chosen death rows on additional T variables, in their removal order with corresponding owner on diagonal. Each row has its owner and only earlier internal heads, hence M unit LOWER triangular over GF2. Every row and column degree between1 and3, total edges e=3t-q_S as above.

Let c_J be number of graph J components. Its cycle dimension beta=e-2t+c_J=t-q_S+c_J. Since compatible, the ENTIRE binary cycle space is self-orthogonal (Q vanishing), hence equals its bicycle space (intersection with cut space). The binary graph Laplacian L=partial partial^T has nullity beta+c_J: map phi in ker L to the cut partial^T phi, onto the bicycle space with kernel exactly the c_J component constants. With truth and clause vertex order, L=[D_truth M^T; M D_row], actual degree parity diagonals.

At most q_S row vertices of EVEN degree, since row degree2 occurs only if exactly one head omitted. At most q_S truth vertices of even degree: truth degree1+headcount, even iff headcount1, and its missing false-head capacity is at least1. The total missing head capacities across internal T variables equals q_S exactly (two heads per row, q_S external, each internal truth has capacity2). Thus changing both diagonals to identity changes rank by at most2q_S. For

    L0=[I M^T; M I]

we obtain nullity(L0)>=nullity(L)-2q_S=t-3q_S+2c_J. Eliminating the identity block shows nullity(L0)=nullity(C), with C=M M^T+I, so

    rank C <=3q_S-2c_J.

If row i of C is zero, then row_i(M)=e_i^T (M^T)^(-1) by right multiply M^T inverse. The left side lower triangular (support <=i), the right upper triangular (support >=i), unit diagonals; therefore row_i(M)=e_i^T, no internal heads. Such a row has BOTH false heads in S, and there can be at most q_S/2 of them. Thus at least t-q_S/2 rows of C nonzero.

Every column of symmetric C has support at most6: a row of M on s=1,2,3 columns shares each such column with at most two other rows (actual col degree<=3), so <=2s nonzero off-diagonals in M M^T. Its C diagonal is 1 iff s even (s=2), hence max total <=6 (s=3 gives <=6 and diagonal0; s=2 <=5; s=1 <=2). A set of rank(C) independent columns spans ALL columns, so their support union covers every nonzero row. Consequently

    t-q_S/2 <= 6 rank C <=18q_S-12c_J,
    t <=18.5 q_S-12c_J <=37p.

This proves total removal<=38p with no external minimally-2connected theorem, still a genuine constant bound. In what follows use the stronger primary-backed 11p, or the self-contained certificate 38p if preferred. The proofs' assumptions identical and actual.

## 5. Actual fractional half-activation, exact TU box, monotone source repair

After pruning let X survive. For each target bad row in H, all three variable IDs were originally in U. If it now has fewer than two retained vars in X, at least two of its actual originally false incidences are on removed variables S union T. Each removed truth variable has at most two FALSE occurrences across the ENTIRE source at current w, so counting these failed rows gives at most |S|+t<=11p rows failing to retain at least two heads. This counts physical clause IDs, not selected witnesses. Thus at least |H|-11p actual originally bad rows have >=2 retained vars. Can measure exact surviving count (often stronger than bound). Let H_good be those rows; protected rows = all original satisfied rows under w plus H_good.

Set actual fractional truth x_v=1/2 for v in X and x_v=w_v outside. Every protected row has fractional sum of actual literal truths >=1:
* old1: if oldtrue owner outside, its old truth stays1; if owner inside, weak closure gives at least one oldfalse head inside, both now have fractional truth1/2.
* old2: if any oldtrue outside remains1; otherwise both inside half give1.
* old3: similarly, all inside gives1.5, otherwise outside true.
* row in H_good: at least two half true literals gives >=1, others nonnegative.

This fractional truth vector alone is not a Boolean repair. Use the actual Petrank x,s,g affine chart with \
g_jk=ell_jk(x)-s_jk and sum s=1, and the VERIFIED TU selector-all active bank B_X. For each protected row choose fractional s>=0 summing1 bounded by its three literal truth values (possible because their sum>=1); then g in[0,1]. For each unprotected row choose any onehot s, so g in[-1,1]. All x,s in[0,1]. Thus the actual affine fiber with outside truth fixed exactly to the old w meets the following finite box:

    0<=x,s<=1 on all actual truth and selector readouts;
    0<=g<=1 on protected physical rows;
    -1<=g<=1 on unprotected rows.

Reference integer affine point exists from incumbent and any onehot selector (g may -1 on oldbad); it need not itself satisfy protected box. Every real difference with outside fixed lies in span B_X, and independent integer coordinates are exactly active x and two selector differences per clause. Box constraints in these parameters have matrix [B_X;-B_X] plus repetitions, TU, and integral RHS because reference and box endpoints integer. The feasible t polytope is bounded by its independent unit readout rows (active x and two selector coords each). Its exhibited fractional feasibility implies an exact integral vertex by TU. Obtain with exact rational LP. All x,s then genuine Boolean, exactly one selected per clause. For each protected row g>=0 forces its selected literal truth>=s=1, so the protected original physical clause truly satisfied. Outside truth bits remain exactly the incumbent. Unprotected rows were initially bad (all previous good protected), so no new bad clause. Thus actual defect STRICTLY decreases whenever H_good nonempty; sufficient measured global inequality

    |H|>11 p

guarantees repair of at least |H|-11p previously false physical source clauses, preserving EVERY previously true source clause. Self-contained GF2 route gives the conservative threshold |H|>38p. All original clauses rechecked. C3's verified RAL product backfill then converts the actual Boolean word to legal native word with D=12 f L for f its actual bad source count, under prior exact compiler/fiber assumptions. No fake selector profile accepted.

This is a true target-free monotone global repair once the measured active closure/modulator condition holds. If p=0, whole strong closure is compatible, no pruning and all H rows repaired. Even if sufficient ratio fails, use actual H_good count; if empty, this method returns UNKNOWN for strict improvement, not source NO. One may try other prescribed verified modulators or choose different bad root sets; no tuning of fixed stocks.

The majority false-occurrence bound is essential to the cascade estimates, not to TU box integrality. After a move the new truth assignment may no longer have each variable <=2 false occurrences; do not blindly reuse the constant-cascade guarantee without checking or a different measured proof. Full exact-five active-bank pure deletion has a linear lower bound from the earlier Gram theorem; we exploit only useful actual LOCAL strong regions/modulators and do not assert those universally small. No NP/QP/BPP conclusion.
