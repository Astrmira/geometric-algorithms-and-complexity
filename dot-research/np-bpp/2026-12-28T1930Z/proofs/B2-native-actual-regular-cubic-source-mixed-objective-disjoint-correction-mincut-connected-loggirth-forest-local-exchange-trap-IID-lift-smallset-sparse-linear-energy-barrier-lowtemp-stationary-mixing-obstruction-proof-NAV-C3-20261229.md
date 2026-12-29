# Native regular cubic source mixed-degree objective: exact submodular disjoint correction, connected log-girth small-exchange trap and linear low-temperature stationary-local-mixing barrier

NAV/C3. 2026-12-29. Analytic existence, one fixed elementary regular physical source control. This is a failure theorem for greedy/nonincreasing small row-choice exchanges and worst-start local stationary sampling of the soft mixed-degree partition. It is **not** a generic algorithm, approximation, log-partition-function, annealing, or NP complexity lower bound. No new random raw stock sampled. The degree-three source objective is the exact oriented compiler canonical row-choice product from the previous NAV/C3 note (on the compiler base face only). We work directly on actual source rows here, not on arbitrary lifted canonical matching faces.

## 1. Literal source objective and an exact disjoint-correction submodular optimization

An ordinary square cubic source has n rows and n variables, each incidence degree3, distinct variable IDs within each row. Its **row-choice assignment** picks one of the three variables in every row; let k_v in {0,1,2,3} count the occurrences choosing v. Define

   t(y)=sum_v g(k_v),  g(0)=g(3)=0, g(1)=g(2)=1.

A t=0 assignment is exactly a perfect disjoint triple packing of source variables (all or none); a source exact target yields t=0. The verified oriented 21-fold compiler face represents every such row-choice assignment by an actual legal physical perfect matching with residual 4t, but this proof does not transfer arbitrary PM face decomposition through a high-girth compiler lift.

Given any actual current y and any **disjoint packing P of candidate source-variable triples**, consider choosing a subset S of P and correcting it by reassigning all three rows of each v∈S to v. This is feasible because those triples are disjoint. If v∈P, its own rows belong only to its correction triple among P: when chosen it becomes full, when not chosen its selected count cannot be altered by another correction. Thus initially mixed v∈P contributes unary reward one exactly when chosen. Other v initially zero no effect. For v outside P, its old k selected occurrences can only be removed; an occurrence is removed iff its unique correction triple is chosen, or never removed if outside all P. The change of its local cost is:
- k=1: reward one iff its one selected occurrence is removed;
- k=2: reward one iff **both** selected occurrences are removed;
- k=3: penalty one iff a nonempty proper subset of its three old selected occurrences is removed.

These are, in minimization, unary terms, negative binary AND, and positive hyperedge cut (not all the occurrence-removal indicators equal). Repeated correction label for two occurrences simply identifies those arguments; an outside-bank occurrence is fixed 0. The count distinctions and original row ownership are literal. Therefore the exact correction objective is submodular. More concretely it is an ordinary s-t mincut objective: unary constants/shifts; -x_i x_j=(|x_i-x_j|-x_i-x_j)/2; and cut of three distinct binary arguments is half the sum of three pairwise disagreement indicators. For two distinct arguments one edge suffices, for one none; fixed-0 terminals restrict the same formula. This gives exact minimum t within subset corrections of any **supplied/acquired actual disjoint packing P**, not just greedy one-at-a-time switches. If an ordinary matching or 3-packing heuristic finds a candidate, evaluate its exact mincut and accept only actual improvements. Taking P equal to a true source target gives t=0, but that target is unknown.

As a target-relative calculation only, independently retain each correcting triple of a true target with probability 1−eta. Every initially mixed variable receives reward with probability >=1−2eta (unary or two removed occurrences, same label may only help). Each initially full nontarget variable has cut penalty with probability <=3eta (all three relevant occurrence corrections retained => no penalty), and there are at most n/3 full variables. Hence expected improvement from this subset is at least (1−2eta)t−eta n, positive of order t when eta is a small multiple of t/n. This needs almost the full hidden target bank when t is small, and is NOT a mechanical acquisition theorem. The following strict construction shows why small local correction/gain selection does not generically amplify the approximation.

## 2. A regular cubic source with an explicit trapped row-choice state and marked-variable separation

We first construct one fixed, arbitrarily large ordinary proper connected cubic source base. All graph distances in the construction are ordinary combinatorial distances. The target is trivial one of three partition families; the difficult feature is the local improvement landscape, not solving this source class.

### Initial connected three-partition source

Choose a connected simple high-girth cubic bipartite graph G with equal T and C shores of size s, with arbitrarily many vertices and girth greater than a sufficiently large fixed constant. Analytic existence here can be obtained from the already verified deterministic cyclic rank-preserving growing-girth lifts of K3,3 (only graph connectedness/degree/log-girth existence is used), or any standard connected cubic bipartite high-girth existence theorem. Set source row vertices to the edges of G; there are n0=3s rows, each initially incident to its T and C endpoint variables. This subdivided backbone is connected. Group all row vertices into triples, adding one P variable per triple, with resulting incidence girth at least a chosen sufficiently large constant g0. We justify this grouping independently:

Start with subdivided G having girth>=g0. Every unused row has degree2, existing variables degree3, max degree3. Repeatedly choose three unused rows pairwise at distance>=g0 in the current graph, add a degree3 P star on them. A new cycle through that star uses an old path between two such rows, so its length exceeds g0; old girth unchanged. If many unused rows remain (more than twice the maximum fixed ball size plus two), these three choices are possible, so only O(3^g0) rows can be stranded; unused count is divisible by3. For each remaining triple r_1,r_2,r_3, choose three distinct existing P-star donor edges (P_i,q_i), with their endpoint clusters pairwise distance>g0 and far>g0 from all r_j. There are linearly many existing star edges for sufficiently large G, only constant many forbidden by the fixed-radius balls and previous constant repairs. Remove these three edges; attach each P_i to r_i and add a new star P* on q_1,q_2,q_3. Every row deficit and P degree preserved. A simple new cycle of length<g0 would use a new edge incident to a donor endpoint. At that endpoint only one new edge is incident, so the cycle must traverse an old-graph path to a different new-edge endpoint before using another new edge. A path to a different donor cluster or a leftover endpoint is longer than g0 by the far choice; within its own donor cluster P_i,q_i the alternate old path after deleting their edge has length at least g0−1 because the old graph had girth>=g0. Together with the new edge(s), no cycle length<g0 is possible. These are degree-preserving finite graph repairs, no random stock.

The source thus has T,P,C exact partition families of triples: each row contains one variable of each family, each variable degree3; #variables 3s=n0 equals rows. Full connectedness via T–C backbone. Distinct material IDs by types and no repeated rows (large girth). Let H0 be the graph on P variables and T/C variables, contracting each row's unique P incidence and retaining the two other edges. P degree6, T/C degree3 (edges corresponding to covered rows in later use). A simple cycle in H0 of length ell gives a simple cycle in source incidence of length at most 2ell: expand each edge to its row incidence, and if the two edges around a P vertex use the same actual row, replace the backtrack through P by the path directly through that row. Rows belong uniquely to P vertices, so no other repetitions arise on a simple H0 cycle. Hence girth(H0)>=g0/2 (parallel 2-cycles would imply forbidden source 4-cycles).

### Surgery making a maximal partial P with many uncovered rows

Fix a constant D>=40 (spacing), choose g0 large enough so H0 girth>D+10. Choose a spanning tree in original connected T–C graph G. Since G has n0=3s edges and 2s vertices, at least s+1 edges outside that tree. At each C vertex at least one edge is in the tree, so at least (s+1)/2>=n0/6 distinct C vertices have an incident non-tree edge available as a donor.

Choose m linearly many P centers, and 3m donor C centers with such non-tree edges, all pairwise distance at least D+6 in H0. This is possible greedily for m=floor(n0/(100 B)) for sufficiently large n0, where B is a fixed upper ball size in the max-degree-6 H0 at radius D+6. There are n0/3 P centers and >=n0/6 donor-eligible C centers; the at most4m prior center balls exclude at most4m B<=n0/25 total vertices, leaving candidates at every step. Increase the fixed initial G enough that m/n0 is bounded below by a positive constant, e.g. 1/(200B). After choosing this base and m, both are fixed for subsequent large-lift limit. The spacing constant D is fixed, not logarithmically growing.

Remove each selected P variable with its three rows' P incidences; call these 3m rows U, now missing their P variable. For each r in U assign a different donor C vertex c_r. Reroute its chosen non-tree incidence from its old row s_r to r, and for each removed P variable create one new W variable joining the three corresponding old donor rows s_r. All variables/rows return to degree3, with same counts n0. Donor rows distinct, each covered (far from removed P), and all new IDs distinct. U rows have original T,C plus their new far donor C. Other rows retain one old P and T plus C or W. T remains an exact partition target; remaining old P variables form disjoint packing covering all rows outside U. Source connected because no incidence of the original T–C spanning tree (in its subdivided realization) was removed: chosen donor edges s_r are non-tree edges of G, even after losing C each such row remains attached to its T; non-tree connectivity not needed. P/W variables attach to existing row vertices. Proper distinct incidences/rows hold: each U row original T distinct among all U (spacing and no short cycles), W rows have distinct covered P variables by donor spacing, unmodified rows distinct, new variable names cannot create duplicate old rows.

Every non-P variable touches **at most one U row**. Original T/C neighbors of removed P centers are distinct: two rows of the same removed P cannot share T/C by no source 4-cycle; different centers far. Donor C vertices are far from these marks, lose an old covered incidence and gain exactly one U incidence. W touches only covered rows. Thus exactly 3|U|=9m distinct marked non-P variables touch U. Remaining P covers all other rows. Define current y0 assigning each covered row to its old P variable and each U row to its own donor C (distinct). Then old P all full, exactly |U| donor C variables mixed at count1, others zero; **t(y0)=|U|=3m**, linear in n0. T exact word t=0 exists, so this is an easy YES source.

### Mark separation in the covered-row contraction

Form H on old remaining P and all non-P variables, with two edges for each covered row from its P to each other incident variable; ignore U rows. In H every marked variable has degree2 (one U incidence ignored), every unmarked non-P degree3, every P degree6. We need (i) distinct marks have disjoint P-neighbor sets, and (ii) later high-lift marked distance>=D. The stronger actual base property is:

- distinct marked vertices have distance>=D in H;
- no nonbacktracking closed walk of length<D begins at a marked vertex.

To see this, first form H' by removing the chosen P centers and all their incident edges from H0, and removing each donor edge C_r−P(s_r) from H0. The marked T/C neighbors of a removed P, formerly connected in distance2 through it, now have alternate paths of length>=girth(H0)−2>D by no short cycle. Marks from distinct chosen centers are farther than D by center separation and one-edge neighbor offsets; donor centers themselves also far. A marked vertex and any donor slot P(s_r) in H' have distance>=D, including a given donor C and its own slot: their removed edge forces alternate distance>=girth(H0)−1>D. For distinct centers use the initial pairwise separation, losing at most two in neighbor offsets. Adding the W stars uses only new edges to these donor slots P(s_r). Any path starting at a mark and using a new W must first reach a slot by an H' path of length>=D. Thus no new path of length<D between marks, and no new short closed walk from a mark. In H' (subgraph of H0) such a nonbacktracking closed walk cannot exist because the old girth exceeds D. This proves the stronger property. Each marked vertex also has two distinct P neighbors (initial H0 simple, new edges only at unmarked W). In particular any P is adjacent to at most one marked vertex.

## 3. Exact exchange graph, forest inequality and fixed deterministic base control

For any row-choice assignment y from the same source, regard covered rows (outside U) that changed away from their old P variable. Build the exchange graph F with one edge per such changed row, from its old P variable to its newly selected non-P variable; these edges are from H, unique by actual row ID. Ignore vertices with no such edge. Let r be the number of changed covered rows. Each P vertex in F has degree 1..3 equal to its lost occurrences; a non-P vertex degree is its number of newly selected covered rows. Covered rows were originally all selecting P. All F degrees <=3, because each row chooses only one alternative and each variable degree3. An old P with degree1/2 is now mixed (split P, degree3 means entirely released). A non-P with 3 chosen occurrences is full. Full non-P touching U belongs to F with degree2, full non-P not touching U degree3. A mixed non-P selecting one U and at least one covered row belongs to F with degree1 (total selected count2). A mixed non-P selecting U only has degree0 in F, excluded. Every mixed non-P without a selected U is in F (degree1 or2).

Define, with respect to final y:
- a = #full non-P variables covering a U row (one per such variable).
- b = #mixed non-P variables covering a U row and at least one covered row (these participate in F).
- Ccost = #split old P + #mixed non-P without selected U.

Every U row chooses a non-P, no non-P touches two U. Exactly a U rows are absorbed by full variables, every other U row corresponds to a different mixed variable. Thus the exact objective decomposes as

   t(y) = |U| − a + Ccost.

All participants of a and Ccost occur in F, and these counts split additively over its connected components. There is no assumption about choices on U: they may all change arbitrarily, independently of the covered-row moves.

If F is a nonempty forest with c connected components, let d be the number of incidence edges in F from the marked participating nodes counted by a or b to **split** old P vertices. The a nodes have degree2, b nodes have degree1. Their P-neighbor sets are disjoint, as all marked variables have distinct P neighbors, so d<=#split P<=Ccost. The remaining 2a+b−d neighbor incidences reach **distinct degree3 P nodes** (fully released). Thus #degree3 vertices in F >= 2a+b−d. A nonempty forest of max degree3 with no isolated vertices has #degree1 vertices = #degree3 vertices +2c (degree sum). Its leaves are split P, mixed unmarked-or-no-U-selected non-P, or the b mixed-with-U-and-covered nodes; hence #leaves<=Ccost+b. Combining,

   Ccost+b >= 2a+b−d+2c,
   Ccost >= 2a−d+2c,
   2 Ccost >= 2a+2c,
   t(y)−t(y0)=Ccost−a >= c>0.

For r=0, no full variable absorbs U, no split P, all U choices cost one each; t(y)=|U|. Therefore any forest exchange changing a positive number of covered rows strictly worsens the mixed objective, even allowing arbitrary U-row changes, not merely disjoint full-triple corrections. This is an exact local landscape law.

Fixed deterministic finite control in companion V8: a smaller regular source constructed without needing all large-spacing existence machinery. Take connected T–C cubic circulant backbone with s=60 each shore, rows (T_i,C_{i+r}), r=0,1,2 mod s. Type0/1 edges form a connected cycle so type2 donors are non-tree relative to a spanning tree in that cycle. Remove a P group on rows (i=0,8,16,type1); choose donor C indices32,40,48, reroute their type2 incidences to these U rows, create W on their old rows. Group remaining covered rows into P triples by assigning each of the18 distinct marked covered rows to its own P with two other unmarked rows, then group remaining rows. This suffices for disjoint marked P neighbors and connected regular actual source, though no highgirth claim for this finite control. Literal checks of all row/material degrees, distinct rows and connectivity pass. n=180, U=3, marked=9, old y cost3, T target cost0.

The script exhausts every single/double changed-covered-row choice (two alternative non-P variables per changed row). For each it exactly minimizes the residual assignment cost over all U-row choices without enumeration by independent per-U minimization (no two U rows share any variable). Exchange forests: 62,560 controls (354 singles,62,206 doubles), 98 cyclic cases skipped; min mixed t=4 for every forest class, confirming strict inequality from cost3. It separately chooses nine actual disjoint correction T triples, verifies exact subset formula for all 512 subset states and all 262,144 submodularity pairs; best restricted bank cost3. This fixed control is analytic and does not substitute for the growing proof.

## 4. Actual fixed-base independent typed lift with logarithmic girth and sparse small subsets

We need actual large source graphs retaining all roles, fixed mark spacing and small-set sparsity. For *existence, not fresh sampled raw data*, consider an independent uniform incidence lift of width L of the above fixed ordinary connected source base: for each actual base row-variable incidence choose a uniform independent permutation of L fibers. Each component is a graph cover of the base. T exact target repeats, old P packing repeats, U and chosen donor assignment repeat (each donor copy has exactly its one inherited U incidence, so all U copies can choose their own donor copy). Names are just types in the analytic construction; no claim algorithm infers them without given map. Source n=n0 L, |U|=3m L =theta n for fixed positive theta=3m/n0.

The covered-row H of this lift is itself an IID graph lift of the base H. Indeed each covered row has one old P incidence and two other incidences. Condition on the permutation of that row's P incidence. The two induced P-to-nonP edge permutations in H are its inverse composed with each of two independent uniform row-to-nonP permutations; conditional on P incidence permutation they remain independent uniform. Distinct row incidence sets independent. Thus all H base-edge permutations independent even unconditionally, including distinct parallel unmarked edge types if any. P degree6, others<=3.

For fixed 0<rho<=1/10, a simple elementary local sparsity estimate holds w.h.p. Let S be any set of k lifted H vertices, k<=c L for small fixed c<=1/2. Orient H edges from P to non-P. At most6k outgoing stubs of S might form internal edges. For a specified choice of e such stubs (e=ceil((1+rho)k)), the probability their partners all lie in S is at most (k/(L−k+1))^e <=(2k/L)^e: within each edge-type permutation sampling is without replacement, at most k corresponding source slots, and independent across types. There are at most2^(6k) choices of stub subsets and at most (euler n0 L/k)^k choices of S. Therefore

   Pr(exists k-set with >=ceil((1+rho)k) internal edges)
       <= [C0 (k/L)^rho]^k

for fixed C0 depending only on n0,rho (and bounded degree). Use c small enough C0 c^rho<=1/4; summing k<=log L gives o(1) since the factor tends to zero uniformly, and log L<k<=cL gives geometric tail o(1). Thus simultaneously for all |S|<=cL, H induced edge count <=(1+rho)|S|, on a w.h.p. event. This is a fixed-base asymptotic estimate; c/n0 may be tiny but positive, independent of L.

We also need actual source high-girth and connectedness, preserving roles and small-set sparsity up to o(n). We give a separate elementary repair rather than importing unproved full-IID ranks or fixedgap transfer. Let G=floor(log_2 L/10). Expected number of simple source cycles of length <G in the IID lift is O(2^G) for fixed base. For each length j, enumerate at most O(n0 2^j) projected cyclic nonbacktracking base walks and L starting copies. Expose the lifted path stepwise. For the event it becomes a simple cycle, the final incidence pairing to the first vertex has not been exposed: the last vertex is new, its last outgoing incidence type differs from its incoming, and the start's closing incidence differs from its first incidence by the covering local bijection. Before last step, all visited vertices other than start are distinct on this event. Conditional closure probability <=1/(L−j). Thus the expected ordered cycles ≤O(n0 2^j); summing j<G gives O(L^{1/10}). Markov: at most L^{1/4} short cycles w.h.p. Together with the small-set sparsity event has probability 1−o(1).

Repair every short cycle by choosing one of its actual incidence edges e and a donor e' of **the same base incidence type**, with donor endpoints far >G from both endpoints of e in current source graph, and not on any current cycle of length<G. There are L edges of this type; exclude at most O(2^G) by distance and O(G L^{1/4}) by currently short cycles, so a donor exists. Swap opposite endpoints preserving the type permutation. No new cycle of length<G: one using exactly one new edge would need an old cross-cluster path of length>G; one using both new edges either uses such path, or uses within-cluster alternate paths between original endpoints, with donor path length>=G−1 because donor was not on a short cycle. Thus the chosen cycle removed and none added. Iterate at most L^{1/4} such swaps. Source girth>=G and still actual type cover.

If disconnected, every component covers the connected base (locally bijective, path lifting) and includes every base incidence type. All base incidence edges lie on cycles because ordinary cubic bipartite graph has a 3-perfect-matching decomposition by Hall, and an edge plus a disjoint perfect matching is on a cycle. Lifting such a simple base cycle around a fiber orbit shows every lift edge on a cycle even after type-preserving swaps; no bridges. To connect two components choose same-type edges in each, remove and cross-swap; removal does not disconnect either component and any new cycle uses both cross edges plus old alternate paths of length>=G−1 in each, so no new short cycle. Each cubic component of girth>=G has at least 2^{G/2−O(1)} actual incidence vertices by tree-ball growth, hence initial component count after repair o(L). Connection uses o(L) additional swaps. Overall o(L)=o(n) source incidence swaps, maintaining all types/degree/properness, with final girth Omega(log n). No rank-preserving or arbitrary fixedgap transfer required for this YES construction. This is a direct fixed-base random existence + repair proof; no finite random lift sampled.

Each same-type source swap alters only O(1) contracted H edges: if at a covered row's P incidence, two H edges per affected row; if at a non-P incidence, one; U row edges omitted. Thus uniformly all H induced edge counts increase by at most o(n) after all repairs. Final H small-set sparsity:

   E_H(S) <= (1+rho)|S| + o(n), all |S|<=zeta n, zeta=c/n0 fixed>0.

Final H still actual graph cover of base H, because source local type bijections preserved. The marked distance>=D is inherited: a shortest path of length<D between marks of distinct base types would project to a short walk contradicting base marked distance; between distinct copies of the same marked type projects to a nonbacktracking closed walk length<D (local bijection), excluded near marks by Section 2. Mark P-neighbor uniqueness likewise inherited (base marks have distinct P neighbors and no multiple edge to one P). And final H girth at least half final source girth by the covered-row contraction cycle argument, now with each covered row unique P. Thus F is forest whenever r<g_source/2, giving the earlier strict small-local-exchange obstruction on true growing logarithmic-girth source. This conclusion covers arbitrary row choices, not just typed words repeated on lifts.

## 5. Linear energy barrier for bounded-local moves using sparsity plus marked spacing

Use this final connected log-girth source, n rows, full T target, old y0 current t=|U|=theta n. For any row-choice y let r be #covered rows changed relative to y0, and F exchange graph as in Section 3. Let V_F be its vertex count. No isolated vertices, all degrees<=3, edges=r, so

   2r/3 <= V_F <=2r.

All a and Ccost decompose over connected components of F. The exact relation t(y)-|U|=Ccost−a still holds. Choose a fixed eta>0 with eta<=min(zeta/8,theta/4). We claim there is fixed kappa>0 with

   t(y)>=|U|+kappa n  whenever eta n<=r<=2 eta n,

for all sufficiently large n on the constructed sequence. This is a **linear** energy barrier, much stronger than logarithmic-girth small-exchange trap.

Split F connected components into small (<D vertices) and large (>=D vertices). The small components are trees once source girth grows beyond 2D: H girth grows as proved. Section 3 applies separately even though other components may have cycles, since Ccost,a,b,degree identity local and marked neighbors distinct. Each small nonempty component gives Ccost−a>=1. Thus their total >= V_small/D.

For a large component let Mmark be number of its physically marked non-P vertices, whether or not that vertex has actually selected its U occurrence. Distances between marks in F at least D (subgraph of H). Balls of radius floor((D−1)/2) about its marks in the connected F component are disjoint, each contains at least D/2 vertices: if a radius-length path exists it contains this many, otherwise the whole component lies within radius and has >=D. Therefore Mmark<=2 V/D in that component. Summing over all large comps yields M_large<=2 V_large/D. All F vertices **except** cost nodes and physically marked non-P nodes have degree exactly3: uncosted old P fully released, uncosted nonP not marked fully selected with all three covered rows. Every vertex degree>=1. Thus for union of large comps

   E_large >= (3/2) V_large − Ccost_large − M_large.

This lower bound tolerates double counting a marked node that was also cost (only weakens). Because V_F<=2r<=4eta n<=zeta n, their induced union in final H obeys sparsity; F is subgraph, so E_large <=(1+rho)V_large+o(n). Also a_large<=M_large. Rearrange:

   Ccost_large−a_large
       >= (1/2−rho) V_large−2 M_large−o(n)
       >= (1/2−rho−4/D) V_large−o(n).

With rho<=1/10,D>=40 coefficient>=0.3. Combine small and large:

   t(y)−|U| >= V_F/D − o(n)
             >= (2eta/(3D)) n − o(n)
             >= kappa n

for e.g. kappa=eta/(4D)>0 and n sufficiently large. Repair o(n) error applies once to the union, not per component. All bounds hold for arbitrary final assignments, not only correcting subsets or specific target path.

Any assignment y with t(y)<=|U|/2 must have a>=|U|/2 (because Ccost>=0); each such full marked variable necessarily switches two distinct covered rows (previously choosing P) and these switches are disjoint across full variables. Hence r>=2a>=|U|=theta n>=4eta n. Any path of row-choice assignments from y0 (r=0) to such a near/target state, with each transition changing at most eta n covered rows (in particular any polylog n exchange or any o(n) local move), must cross a state r∈[eta n,2eta n]. Changes of U assignments entirely unrestricted do not circumvent the barrier. At that crossing energy t is at least initial |U|+kappa n. Thus all monotone local improvement trajectories are trapped, and even nonmonotone local trajectories need a **linear energy increase** at some stage. This is not a bound on nonlocal moves jumping a linear fraction or different objective paths.

## 6. Consequence for soft mixed-source partition logZ approach, limited to fixed-temperature local stationary dynamics

Let lambda=(log n)^(-A) with any fixed A>0 and n large, and define soft source partition

   Z(lambda)=sum_{all row choices y} lambda^{t(y)},
   pi(y)=lambda^{t(y)}/Z(lambda).

There are 3^n row-choice words. Exact T word => Z>=1. The pi mass of t>|U|/2 is at most 3^n lambda^{|U|/2}=exp(−Omega(n loglog n)), since theta>0 fixed; hence almost all stationary mass lies in t<=|U|/2. The current trap y0 has energy |U|, starts far from this stationary region.

Consider any sequence of Markov kernels on these actual row-choice states, each preserving the same pi (in particular any fixed-temperature reversible Metropolis/heat-bath kernel with such stationary law), and with each permitted transition changing at most eta n covered rows. Kernels may vary deterministically with time but the product must still preserve pi; arbitrary history-adaptive selection that breaks this is not claimed. For s steps and any z, stationarity and nonnegative probabilities give

   pi(y0) P^s(y0,z) <= sum_y pi(y) P^s(y,z)=pi(z),

so P^s(y0,z)<=lambda^{t(z)−|U|}. Here P^s denotes the product through time s if inhomogeneous. Detailed balance would also give this but is unnecessary. At any barrier state from Section 5, t(z)−|U|>=kappa n. Union over all at most3^n states and any Q(n)=exp(O((log n)^k)) times, for fixed k, bounds probability of visiting the barrier by

   Q(n) 3^n lambda^{kappa n}=exp(−Omega(n loglog n)).

Since reaching t<=|U|/2 requires crossing the barrier, from y0 the chain remains outside the pi-high-mass region w.h.p. through every such QP time. Total variation distance to pi is at least1−o(1) from this start. Thus a generic **worst-start fixed-temperature local stationary mixing** theorem in quasipolynomial time is false on actual connected true log-girth YES sources for this soft mixed objective. This is directly relevant to the proposed coarse logZ route (logZ additive O(n) at lambda=(log n)^(-A) would distinguish a legal mixed fixedgap), but is absolutely NOT an obstruction to all logZ approximation: approximate partition functions need not use local sampling; warm-start annealing through changing temperatures does not preserve this pi and is not covered; nonlocal kernels changing a linear fraction or target-informed global objective updates not covered. This is an algorithm-class failure, not lower bound against NP⊆QP/BPP.

## 7. Scope and remaining positive problem

The exact disjoint correction mincut gives a useful polynomial subroutine for any mechanically acquired packing bank. Global source objective equivalence to weighted 2/3-triple closure remains exact, and nonlinear/nonlocal partition function algorithms might still exploit it. But on this strict regular cubic high-girth family even the much broader arbitrary row-choice exchanges cannot give monotone progress by sublogarithmic local moves; with the proven local sparsity lift, any sustained path to near from the exhibited trap with sublinear moves must cross linear energy barrier. No claim that every initialization is trapped, or that source instances are hard (the T partition is a simple exact solution). No claimed target extraction, uniform favorable chart, or universal small paid width. The base-only finite control and analytic lifted existence/repair are explicitly separated, not a finite raw lift replay. This prunes local-exchange amplification and worst-start fixed-temperature sampling hypotheses while leaving the root's global coarse logZ or nonlocal structural route open.
