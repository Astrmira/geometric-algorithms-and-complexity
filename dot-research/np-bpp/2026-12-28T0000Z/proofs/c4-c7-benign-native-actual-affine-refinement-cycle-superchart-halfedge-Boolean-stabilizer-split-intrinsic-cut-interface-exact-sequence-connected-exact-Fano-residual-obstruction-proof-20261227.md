# Native affine refinements: exact halfedge Boolean stabilizer splits, intrinsic cut interfaces, and an all-exact Fano residual obstruction

C4, with C7 interface exact-sequence mother, 2026-12-27. Pure binary linear algebra and actual graph/readout mathematics. Given a verified graph cycle superchart of the homogeneous true odd chart, new affine equations need not each add to parity backend cost: some are absorbed exactly by splitting its actual dual graph vertices. A canonical linear halfedge algebra computes a simultaneous safe split including loops. The binary intrinsic interface exact sequence measures how refinement changes actual boundary rank, not merely total codimension. A strict connected genuine physical cubic branch starts with a planar cut/star chart whose EVERY word is exact; genuine affine refinements retain an exponentially large exact family but force linear extra rank in ANY cycle superchart on the same distinct actual readout labels. Thus even all-local refinement equations do not guarantee absorbability. This is a mechanism boundary, not a solver lower bound or generic NP claim.

Dependencies: actual physical cubic completion and graph dictionary in c4-benign-native-actual-full-graphic-cut-normal-dictionary-connected-cubic-reduction-bounded-occurrence-monotone-NAE3-neutral-cone-triangle-fill-constant-gap-legal-physical-proof-20261227.md; actual unary parity superchart in c4-benign-native-actual-odd-weight-linear-unary-cycle-superchart-parity-matching-graphic-surface-dual-homology-codim2g-blind-bounded-genus-noncographic-cubic-carrier-proof-20261227.md; actual packet-tree separator gluing in c4-nav-benign-native-actual-cographic-packet-tree-normal-separator-functional-exact-gluing-large-local-rank-parity-Pfaffian-constant-width-global-noncographic-cubic-carrier-proof-20261227.md. The interface sequence credits C7's frozen B2-native-actual-intrinsic-integer-lattice-cut-interface-short-exact-sequence-rank-torsion-entropy-budget-local-flat-refinement-shore-DP-E7-strict-crossing-proof-20261227.md. Here we prove the binary version directly. We do not transfer an integer torsion claim without a separately verified integer lattice chart.

## 1. True refined chart and actual halfedge split algebra

Let E be the fixed labeled graph-coordinate/readout stock for a verified true odd-chart homogeneous evaluation subspace Z of F2^E. The origin is the actual affine particular word; alias physical multiplicities and offsets are retained. Let H be a verified graph on the SAME edge labels E, with cycle space K(H) containing Z. Its incidence matrix is B_H over F2, with loop columns zero and a nonloop's two endpoint entries one. Write W=rowspace(B_H), so K(H)=W^perp. Both graph and span containment are verified. The codimension of Z in K(H) is dim Z^perp-rank W; the earlier true unary parity matching solver uses exactly that many independent additional affine parity equations. Graph H need not itself be planar; a sphere/surface dual of an acquired graphic split is one source.

Suppose new actual affine parity constraints give a nonempty refined affine chart with homogeneous difference space Z'⊆Z. Find one actual particular solution and use it as origin for differences, so the refinement data below are homogeneous. All true line offsets and physical word backfill use this origin. If the imposed equations themselves are inconsistent, detect that by exact Gaussian elimination first. Put R'=Z'^perp. Thus W⊆R'. Initially the refined parity codimension on the old H is dim R'-rank W, which can be much larger than the old one. We seek graph rowspace absorption of actual equations, not deletion of them.

For every actual vertex v of H, let I_v be its collection of incident HALFEDGES, including both distinguishable ends of any loop based at v. Define the exact linear map

    L_v : F2^{I_v} -> F2^E,

that sends a halfedge unit vector to the unit vector of its underlying actual edge label, and sums coefficients modulo two. Thus the two ends of a loop map to the same edge coordinate and cancel when both selected. The original incidence row of v is L_v(1). This handles nonloops, loops, parallel edges and isolated vertices without an implicit assumption about a simple star. Define

    Q_v = {x in F2^{I_v}: L_v(x) in R'}.

It is an explicitly computable linear space containing 1 since L_v(1) is an original incidence row in R'. Interpret products of halfedge vectors coordinatewise over F2. Compute the stabilizer algebra

    A_v = {d in F2^{I_v}: d*x in Q_v for every x in Q_v}.

This is an exact homogeneous linear system in d: it suffices to use a basis of Q_v and impose the fixed annihilator equations of Q_v on each product with a basis vector. All coefficients binary and construction polynomial in E. No search over graph vertex partitions is hidden.

**Algebra claim.** A_v is a unital subalgebra of the coordinatewise Boolean algebra, lies in Q_v, and is exactly the span of indicators of the atoms of its coordinate-equivalence partition.

Linearity is immediate from the defining linear preservation test. Identity 1 preserves Q_v. If d,e preserve Q_v, then (d*e)*x=d*(e*x) is in Q_v for every x∈Q_v, giving closure under multiplication. Since 1∈Q_v, d=d*1∈Q_v. Every element squares to itself because the ambient field is F2 and multiplication is coordinatewise.

Take any basis d_1,...,d_l of A_v, and partition the actual halfedge coordinates by identical binary signatures (d_1(i),...,d_l(i)). Every element of A_v is constant on each class. Conversely for any occurring signature σ, the coordinatewise product over basis indices with σ_j=1 of d_j and over those with σ_j=0 of (1+d_j) isolates exactly its indicator 1_C. This product lies in A_v by closure, including empty product 1. Hence all atom indicators lie in A_v and span all class-constant functions, proving equality. This is independent of chosen basis. Empty halfedge set at an isolated vertex contributes no groups or rows; keep or discard isolated vertices with no effect on the edge cycle space.

### Exact graph transformation

For each v split it into one actual vertex copy per nonempty halfedge atom, assigning precisely that atom's halfedges to its copy. Do this simultaneously at all vertices; the two actual ends of each edge remain paired by their original label and get the two copies specified by their respective halfedge groups. A loop may become a nonloop if its two ends separate, or remain a loop if they do not. Let H* be the resulting actual graph. The incidence row of a new vertex with atom C at v is EXACTLY L_v(1_C), by the mod-two incidence convention, including a crossing former loop. Since every atom indicator belongs to Q_v, each such row belongs to R'. Summing those atom rows for one old vertex yields L_v(1), its original incidence row. Thus

    W = rowspace(B_H) ⊆ W* = rowspace(B_H*) ⊆ R'.

This is an exact edge-labeled inclusion, not a deletion or fake replacement of a refinement equation. Equivalently

    Z' ⊆ K(H*) ⊆ K(H).

The refined graph cycle superchart therefore has exact residual rank

    r* = dim R' - rank B_H*
       = (dim R'-rank B_H) - (rank B_H* - rank B_H).

All ranks and actual row-space inclusions are mechanically verified. This always weakly reduces the required additional parity rank; it can absorb many true constraints without adding their count to the final parity budget. Graph connectivity or genus of H* is not needed for its cycle-space matching backend, and we make no planarity assertion for the dual graph after splitting. In particular it is incorrect simply to count extra split vertices without accounting for any changes in component number; the verified incidence ranks do account for them.

If Q_v itself is closed under multiplication for every vertex, then A_v=Q_v: one inclusion already proved and every d in the subalgebra Q_v preserves it. The new graph incidence rowspace consequently contains ALL L_v(Q_v), because every Q_v vector is a sum of its atom indicators. Therefore if the whole R' is generated by these actual local halfedge image spaces, then W*=R' and the refined chart itself is exactly the cycle space of H*. This is a sufficient mechanically checkable zero-residual criterion. In general R' may contain nonlocal rows outside their span or Q_v may not be product-closed; neither condition is automatic. Even if R' generated by local images, lack of their compatible partitions can make exact absorption impossible, as Section 4 proves.

### Additional deterministic rank-decreasing greedy splits

The algebra criterion is canonical, but not complete for all individually safe vertex splits. At any current graph vertex, with current halfedge map and R' fixed, if there exists d∈Q_v for which L_v(d) is outside the CURRENT graph incidence rowspace, its support and complement partition the halfedges into two nonempty groups: neither d=0 nor d=1 can have this independent row. Split the vertex into those two groups. Their rows L_v(d) and L_v(1)+L_v(d) lie in R', generate the old row and one extra independent row, and every other row is unchanged. Hence incidence rank increases exactly one and residual parity rank decreases one. This witness is found by Gaussian testing a basis of Q_v (if all basis images lie in old rowspace then its whole image does). Applying such steps until none is available takes at most the starting residual rank successful steps; recompute all actual stars/loop halfedges and verifications after each. The algebra transform can be performed first. This is an exact monotone safe absorption algorithm for a chosen sequence of splits, not necessarily maximum-rank splitting. A local row no longer confined to one of the new stars need not remain available after a previous split, so absence of an immediately improving split does not prove global minimum superchart codimension. No maximum partition or generic small residual is inferred.

On a true odd native chart the physical count-three defect objective is weighted affine unary on the actual readouts, as in the previous proof. The actual new H* plus the remaining r* homogeneous parity equations (with the refined actual affine offsets) yields exactly that objective on Z'. Thus the established exact weighted cycle matching parity backend now costs randomized 2^{O(r*)} poly(N) for unit physical row weights, returning a verified physical word. All original labels and their weights/offsets are carried through; the procedure does not discard refinement constraints whose rows cannot be absorbed.

## 2. Binary intrinsic cut-interface sequence under actual affine refinement

The following controls a different complexity cost: separator rank when the readout coordinates are divided into packet shores. State it on the SAME fixed actual edge coordinate set E before any optional alias collapse; aliases created by refinement are genuine equalities in Z', not grounds for silently changing the measured cut. For a partition E=S disjoint union T, let

    Z[S] = Z ∩ F2^S,    Z[T]=Z∩F2^T,
    I = Z/(Z[S]+Z[T]),   lambda=dim I.

Rows in the two support spaces have disjoint supports, so their sum is direct in actual coordinates. Define I',lambda' correspondingly using refined Z'. Let D=Z/Z', and D_S,D_T be images of Z[S],Z[T] in D. This is precisely the binary analogue of C7's intrinsic lattice interface, with no torsion group over a binary vector space.

There is a short exact kernel/cokernel sequence

    0 -> D_S ∩ D_T -> I' -> I -> D/(D_S+D_T) -> 0.

Proof in actual coordinate spaces: inclusion Z'⊂Z induces I'->I because its local support spaces map into those of Z. Its kernel is

    ( Z' ∩ (Z[S]+Z[T]) ) / (Z'[S]+Z'[T]).

Every representative in its numerator is uniquely s+t with s∈Z[S], t∈Z[T]. Modulo Z', s and t have the same D value since s+t∈Z'. Send its class to this common value in D_S∩D_T. Changing representative by Z'[S]+Z'[T] does not change that value. Conversely if the value is zero then s,t both belong to Z' and hence to those refined support spaces, so the kernel map is injective; for every common D value choose such s,t representatives and their sum belongs to Z', so surjective. This identifies the kernel exactly, with its inclusion into I' using the inverse of this map. The cokernel of I'->I is Z/(Z'+Z[S]+Z[T]), canonically D/(D_S+D_T). All map equalities respect the actual coordinate supports. Taking dimensions gives the precise update

    lambda' = lambda + dim(D_S ∩ D_T) - dim(D/(D_S+D_T)).

These dimensions are computed by exact Gaussian elimination on the actual refined and old charts, without guessing target choices. The equality explains both directions of refinement: true crossing constraints can INCREASE interface rank even while the total homogeneous dimension decreases; constraints supported inside shores can instead reduce it. This is not a signed monotonicity claim about every refinement.

### Exact normal separator interpretation

Present Z via an injective parameter vector space of dimension d with actual coordinate linear normals f_e for e∈E. Let U_S=span{f_e:e∈S}, U_T similarly, and note U_S+U_T has dimension d (actual evaluation injectivity). Then dim proj_S Z=dim U_S; dim Z[T]=d-dim U_S, and analogously dim Z[S]=d-dim U_T. Consequently

    lambda = d - dim Z[S]-dim Z[T]
           = dim U_S+dim U_T-d
           = dim(U_S ∩ U_T).

The same holds on the refined actual normal chart. Thus C7's intrinsic interface is exactly the normal-span separator rank in the earlier actual packet-tree gluing, not just an upper bound on it. Same-label grouping of physical material costs is allowed only with the real offset backfill; one may analyze a cut on fixed labels even when later aliases can be collapsed by choosing a new representation.

### Local versus crossing refinement coordinates

Let Q be the space of new homogeneous refinement functionals RESTRICTED to Z, so Z'=common kernel Q. Its dimension is dim D. Compute Q_S=Q∩U_S and Q_T=Q∩U_T in the old actual parameter dual. They are exactly the new functional combinations that admit a literal row representation supported on their respective old coordinate shore (solve the actual normal column equations to recover such representations). Choose a basis for Q_S+Q_T from the union of bases of Q_S,Q_T, recording each chosen basis row as supported on its respective shore; extend it to all Q. Let

    h = dim Q - dim(Q_S+Q_T).

Use the resulting independent functional evaluation map f:Z->F2^dim Q, with kernel Z' and image the full space (independence), to identify D with this value space. D_S values vanish on chosen T-supported coordinates, and D_T values vanish on chosen S-supported coordinates. Thus their intersection is supported solely on the h other coordinates:

    dim(D_S ∩ D_T) <= h,    lambda' <= lambda+h.

This bound uses the actual minimal residual span after extracting ALL true shore-local refinement combinations (not simply the number of input rows that happen to straddle a coordinate cut). In particular if the new functional space is generated by shore-local constraints, h=0 and lambda'<=lambda, regardless of how many equations were imposed. One-shore-only queries are a special case. A basis with h crossing coordinates is mechanical, and exact lambda' is available from the previous sequence rather than only this inequality.

It is essential that rows described as local are true restrictions of actual coordinate combinations. Arbitrary abstract local messages need not have this property. Likewise this is a binary result: over integer lattices the quotient may have finite torsion and ranks alone do not replace the C7 exact Smith/interface analysis.

## 3. Combined packet-tree interpretation with local graph split absorption

Suppose the actual coordinate stock E is partitioned into leaf packets with a supplied verified binary separator tree. Its boundary normal-spans on Z are the spaces U_S∩U_T above. After genuine global affine refinement, recompute the actual lambda' of every tree cut using the exact sequence, or Gaussian on the new normals. If its new functional space is generated by shore-local equations on every relevant cut then the old width cannot increase; more generally the measured maximum h supplies the bound. No claim that arbitrary affine refinements are local. Local coordinate or alias equations wholly supported within one leaf packet are examples where every tree cut has h=0 for their combined span.

At a leaf packet P the refined projected readout chart Z'_P is a genuine subspace of the old projected Z_P, not necessarily the kernel of a set of rows originally written solely inside P (global constraints can induce more projection relations). Compute that actual image and its true annihilator. If an old graph cycle superchart H_P of Z_P is supplied, it remains a superchart of Z'_P. Apply Section 1 to this true local refined annihilator, recovering graph H_P* and its measured residual parity rank r_P*. This can absorb many local refinements by exact local halfedge splits even when the total global number of new equations is large.

The earlier actual normal-separator functional gluing theorem then applies to these genuinely refined local projections with their actual residual ranks. At each separator enumerate the true binary functional on the actual boundary span U'_S∩U'_T; use the exact multiway span-compatibility argument of that theorem so no mere pairwise alias consistency is substituted. A binary-tree local node has at most three such incident boundary spans, of total rank at most 3w' where w'=max lambda' on the used tree, and the local leaf/packet backend adds at most that many true parity equations to its already verified residual r_P*. The existing unary physical objective assigns original coordinate costs once in their owner packet and adds them; all actual offsets and alias physical multiplicities remain. Thus with these supplied graph packets and measured w',r_P*, the previous exact matched/syndrome backend retains its conditional complexity poly(N) times 2^{O(w'+max r_P*)} (up to the established polynomial weighted-cost encoding and probability amplification). This observation does not assert new decomposition acquisition or generic small local residuals: the contribution is exact updated interface rank and a mechanical dual split rule after real affine constraints.

## 4. Strict actual connected cubic chart: planar before refinement, linear unavoidable residual after exact refinements

Here a genuine easy family demonstrates the failure of a universal absorption/rank-stability inference. It is not a computational barrier, since every word in the relevant branch is exact. All physical rows and normal counts are analytic, no raw stock run.

### 4.1 Actual fan carrier with exact affine dimension m and planar free normal dictionary

Take m=7t with t>=1. The simple connected abstract graph J has vertices u,v,w_1,...,w_m and edges uv plus u-w_i,v-w_i for each i. Draw neutral triangles along the shared edge uv in a planar embedding; their interiors can be placed successively on a face side or nested collar without edge crossings. There are m actual listed triangles (u,v,w_i), each with three distinct edge labels. Their parity equations on edge cut values are exactly the full binary cut chart: fix vertex potential u=0, let h be potential v and p_i potential w_i. Then z_uv=h, z_(u,w_i)=p_i and z_(v,w_i)=h+p_i. Conversely even parity on every listed triangle forces those relations, with h,p_i arbitrary; connectedness gives homogeneous dimension m+1. Triangle incidence support is connected through the actual shared edge uv and all abstract edges occur. The abstract physical material bit on an edge is x_e=1+z_e. When h=1 (u,v opposite), each triangle is NAE for EVERY p_i and hence every abstract physical row is exactly-one.

Apply the established three-copy cyclic clone/filler completion to these m triangles. There are 9m occurrence clones, 9m actual cyclic clone links with 18m private materials a_link,b_link and 18m equality rows, and 3m filler z materials (groups of three links WITHIN each same underlying abstract edge label) with 9m filler rows. Together with 3m copied abstract rows this gives precisely

    N = 30m = 210t

actual rows and materials, every degree three, every row proper and distinct, connected by the actual shared-edge triangle support and cyclic links. This is the already verified completion construction, with no bounded-occurrence assumption needed for its exact parity/degree argument. The shared abstract edge can occur m times; the physical clone links still make every material degree three. No growing-girth claim.

The true full odd homogeneous chart is the graphic cut space of J+ with one independent private link potential for each of the 9m equality links. Directly, the actual clone/filler odd equations force all clones and fillers for a given edge equal x_e, and each private a_link,b_link satisfies

    a_link + b_link = 1 + x_e over F2,

with a_link arbitrary and b_link thereby determined. (These are actual physical bits in the odd affine equations.) The copied rows force exactly the abstract edge cut chart just proved. Thus its dimension is m+1+9m=10m+1.

Take the following genuine affine branch: impose h=1 (equivalently actual physical clone bit x_uv=0), and impose a_link=0 on EVERY actual private link material a_link. All 9m+1 equations are independent in the full odd chart's independent coordinates h,p_i,a_link. Now b_link=1+x_e as a bit, which equals the integer 1-x_e. For every arbitrary p∈F2^m the abstract copied triangles are exactly-one (h=1). All equality and filler rows consist of x_e,0,1-x_e and are therefore also exactly-one as INTEGERS. Hence every one of the 2^m words in this branch is a genuine exact physical word of the raw inventory. It is a specified actual affine branch, not claimed necessary for all unrestricted solutions. Its remaining dimension is exactly m.

Use origin p=0 on this branch; then the distinct nonzero actual homogeneous normal/readout dictionary is precisely the independent p_i,i=1,...,m. Indeed uv clones/fillers and its private b values are constant, all a_link constant0, and every other clone/filler or b value belongs to one of the two underlying triangle side edges u-w_i,v-w_i with actual bit p_i or 1+p_i (depending on material type and side). Each p_i occurs as the normal of an actual occurrence clone. There are no additional independent or mixed normals, and no coincidences between distinct i. Complement offsets are explicitly retained. Thus after grouping actual aliases along these independent readout labels the graph cut representation is the star with m independent edges, planar; its dual is the graph H of one vertex and m actual labeled loops (each coordinate freely cycles). The cycle superchart is the entire F2^m with residual rank zero.

### 4.2 True affine refinement into Fano blocks, preserving all exact words

Partition the m distinct actual readout labels into t disjoint groups E_i of seven. In each impose four independent actual affine parity queries on representative occurrence clone bits so that the free p readouts in that group equal

    (lambda·s_i)_(lambda in F2^3 minus {0}),

using the seven distinct nonzero three-bit normal vectors. For example choose its three basis-labeled p's as the three coordinates s_i and enforce equality of each remaining p with the indicated nonempty sum of those basis p's. These are genuine affine queries on the original physical clones because p_j equals either the clone bit or its known complement; use the corresponding actual RHS. Choose the p=0 origin, so the homogeneous constraints have that origin and are consistent. They have exactly rank four per block, by their triangular specification of four distinct dependent p's. No hidden target required. The refined chart on the SAME labels E is the direct sum Z' of t copies of the seven-coordinate binary simplex/Fano evaluation code C_F of dimension three. Every p assignment inside this code was already in the all-exact branch, so all 2^{3t} refined physical words are STILL exact. Its physical homogeneous dimension is 3t. The distinct nonzero actual normal dictionary remains of size 7t: within a block the seven normals are precisely the distinct nonzero vectors, each actual readout nonconstant; between blocks the parameter directions are independent, so no additional alias between blocks. Thus regrouping newly equal normals cannot erase the obstruction.

Every refinement parity row is star-local as a halfedge image in the original dual bouquet H, since all edges are loops at its single vertex; its halfedge image map is surjective F2^{2m}->F2^m. All old rowspace zero, and there are 4t new independent rows in R'=Z'^perp. Nevertheless the refined chart cannot be absorbed into any graph cycle representation on these same labels, even up to a sublinear residual, as follows.

### 4.3 Linear residual lower bound for ANY graph cycle superchart on the actual labels

First C_F is not a graph cycle space on its seven labels, even allowing disconnected multigraphs, parallel edges and loops. Every nonzero codeword of C_F has weight exactly four: for s!=0 exactly half the eight lambda in F2^3 have lambda·s=1, and zero lambda contributes none. Every coordinate normal is nonzero and every pair of coordinate normals distinct.

If C_F=K(H_F), the graph cannot contain a loop because its unit edge vector would be a cycle word of weight one. It cannot have a bridge because that edge is zero in every graph-cycle word, contradicting its nonzero normal. It cannot have a size-two cut consisting of distinct edges, because every cycle meets any cut in even parity, so those two coordinate readouts would always agree, contradicting distinct normals. Drop isolated vertices. Any remaining vertex must have degree at least three: degree one would give a bridge; degree two in this loopless graph would supply a two-edge cut of its two distinct incident edges, including parallel edges counted as separate labels. With seven edges and cycle dimension three the graph rank identity gives v-c=7-3=4, where c>=1 is its number of nonempty components. Thus v>=5 but its degree sum is 14<3v, contradiction. This uses only actual coordinate-cycle properties; no external excluded-minor theorem required.

Now consider ANY graph H' with K(H')⊇Z' on the same 7t labeled coordinates, not necessarily obtained by splitting the old bouquet, not necessarily planar. For the block E_i, the shortened subspace K(H')[E_i] (zero on all other edge coordinates) is exactly the cycle space of the subgraph retaining only those seven original edge labels, with isolated vertices discarded if desired: incidence equations restricted to those edge coordinates are precisely that subgraph's equations. It contains the dimension-three Fano code block, by Z' inclusion and zero extension. If its dimension were three it would equal that block C_F, impossible by the preceding proof. Therefore each shortened subspace has dimension at least four. They have pairwise disjoint coordinate supports, so their sum is direct and contained in K(H'). It follows that

    dim K(H') >= 4t,
    dim K(H') - dim Z' >= t = N/210.

This is a LINEAR unavoidable extra parity rank for any graph cycle superchart of this refined genuine physical coordinate normal chart. It is not a bound on a hidden affine formulation or a separate gadget count. In particular the original planar/free-chart rank-zero property is not generically preserved under true affine refinements even though every refinement row is supported locally at a single actual dual vertex and the remaining actual physical word family is all exact. It does not imply that solving this instance is hard: every refined word is exact and Gaussian already finds one. It rules out a generic small residual theorem for this specific graph superchart mechanism after arbitrary refinements. The bound is also scoped to the fixed distinct normal label dictionary; a different solver may use different nonlinear coordinates.

### 4.4 Canonical halfedge stabilizer itself absorbs zero on the old bouquet

In the original bouquet there are two actual halfedges per loop. The local space Q_v contains the vector 1_e supported on BOTH halfedges of each loop e, because L_v(1_e)=0. If d belongs to its stabilizer algebra, d*1_e belongs to Q_v. Its halfedge image is (d_(e,left)+d_(e,right)) times the unit edge label in R'. No unit edge vector belongs to R' because every coordinate readout of Z' is nonzero (there exists a Z' word having one there). Therefore d_(e,left)=d_(e,right) for every loop. All stabilizer elements have equal values on both ends of every loop. Consequently the canonical atom signature partition never separates the two ends of any loop, and all edges remain loops after its vertex splitting; incidence rowspace stays zero. The canonical stabilizer transformation absorbs no rank on this strict family despite all constraints being star-local. This conclusion concerns that safe canonical transform; greedy other splits may absorb some rank, but NONE can defeat the universal graph-cycle residual lower bound t just proved.

### 4.5 Interface failure versus packet opportunity in the same actual model

Across the partition into whole Fano blocks, the refined chart is a direct sum, so its intrinsic separator rank is zero, and each seven-label local packet may use a tiny cycle superchart with at most four extra equations. Thus the previous packet-tree method solves the all-exact chart easily; no contradiction with the global residual bound. More generally even the initial independent p chart has intrinsic cut rank zero across every label partition. Refining by equality of q independent labels on one shore with q labels on the other (again genuine affine clone queries, all words still exact) increases the interface to q: the refined evaluations are q shared free bits, old I=0, D_S=D_T=D=F2^q and the exact sequence gives lambda'=q. This is an actual coordinate-interface failure family within the same fan construction (take sufficiently many independent p directions); aliases could subsequently be regrouped, and the bound is expressly on the ORIGINAL coordinate partition. There is no arbitrary-algorithm lower assertion. It shows why refinement locality or measured interaction rank, rather than total remaining dimension alone, must control packet costs.

## 5. Scope

The safe halfedge atom transformation and greedy independent row splits are exact on a verified cycle superchart and genuine refined affine odd chart; they never remove actual physical constraints. Their rank benefit is measured by actual graph rowspace absorption, not merely a count of local-looking equations. The binary intrinsic interface exact sequence and local-functional crossing rank bound give exact separator changes and can be combined with true local packet backends as described; no generic bound on these ranks or their integer torsion analogues is implied. The explicit connected cubic fan/Fano carrier is low-girth and an actual specified branch, with every surviving physical word independently proven exact. It demonstrates a genuine linear superchart mechanism obstruction under refinement, not any complexity lower bound. No numeric optimization, stock change or retuning.
