# Robust boundary routing and the exact two-excess raw Hall theorem

This supplements the preceding one-excess boundary-router theorem and the separately proved sole-boundary geometric count theorem. Here the input family is any set of distinct words with p H and q V, p,q≥2. The output universe consists of the three grades p−2,p−1,p H of length L=p+q−2. The primary output deletes the first and last letters, and admissible outputs are all literal two-deletion subsequences. A double is an occupied middle output with both distinct primary preimages present.

## Results

1. For p,q≥3, the boundary router is strongly connected even after deleting any single vertex. Every middle output has at least TWO distinct boundary parents.
2. Consequently if p,q≥3, any word family with at most two primary doubles and total cardinality at most the size of the output universe has a full raw two-deletion injection. No geometry is needed.
3. If p=2 and q≥3 (or symmetrically q=2 and p≥3), the same conclusion holds with two doubles provided at least one middle output is genuinely unoccupied in the whole input family's primary image. The extra condition is necessary in general: the verifier gives an actual abstract 22-word family at p=2,q=6 with 22 possible outputs but only 21 neighbors.
4. In particular all geometric sole-row-boundary-vacancy cases with at most two doubles admit the original raw Hall injection. Indeed the prior geometric count theorem forces a genuine missing middle when there are two doubles. The q=2 situation can have at most one double by the prior same-cut theorem.

These are not a solution for three doubles or for arbitrary ordinary ETV.

## 1. Robust boundary connectivity

Recall that row vertices t have p H, q−2 V, with primary input VtV. Column vertices s have p−2 H, q V, with primary input HsH. The directed boundary arcs are all legal deletions from the corresponding primary input. We use the following operations:
* Inside the row grade, move any V to the front or back. Inside the column grade, move any H to the front or back.
* On a column word s, move any two Vs to opposite ends by the two-edge path s→H(s minus these Vs)H→V(s minus these Vs)V. The intermediate row has H at both ends. Dually for rows.

Call a row with both ends H a core row; every such word is uniquely HmH, where m has p−2 H and q−2 V. Its companion column is VmV, and these two vertices have directed arcs in both directions.

Assume p,q≥3. By symmetry it suffices to delete one row vertex z. First suppose z is core, so z=HmH, and put c0=VmV. All the displayed column operations are still available except the two-V operations with TARGET c0, because the intermediary in such a two-edge path is determined by its target and equals z precisely for this target.

### Lemma: on all columns except c0, the displayed operations alone give strong connectivity.

A column has a=p−2≥1 Hs and q≥3 Vs. A hub column has all its Vs in a single contiguous block, so it is H^i V^q H^(a−i). Hub columns are connected in both directions by moving a single end H to the other end. None is c0, which has V at both ends and at least one H inside.

Every column aside from c0 can reach the hub family by moving all internal Hs to the ends. Once an H is moved to an endpoint, at least one endpoint is H throughout these moves, so this route avoids c0.

In the reverse graph of the displayed operations we may move an endpoint H anywhere, or, when both endpoints are V, remove the two endpoint Vs and insert two Vs anywhere. To prove that every column is reachable FROM the hub family without using c0, construct a reverse route to some hub.

A run here means a maximal nonempty contiguous V block. If there are at least three runs, expose both V endpoints by moving the endpoint Hs into existing H gaps between distinct runs. No run length changes. The only step that could land at c0 is the final exposure; there are at least two different internal H gaps into which to move the final H, so choose one avoiding c0.

Now remove the two endpoint Vs and consider two different insertions. In the first, insert both Vs into one chosen interior V run. In the second, insert one into that interior run and one into the left outer run (restore that run at the left end if it had size one and was removed). Both choices strictly reduce the lexicographic pair (number of V runs, sum of sizes of first and last V runs), when compared with the exposed word. Indeed neither can create a new run; if the outer runs survive, their total decreases by two or one, respectively. If one disappears, the number of runs decreases, except when it is restored, in which case the opposite outer run lost one or disappeared. These two distinct choices allow avoiding c0. Continue these finite lexicographically decreasing rounds until at most two runs remain.

For two runs with both V endpoints exposed, the word is V^i H^a V^(q−i). Reverse two-V moves change i by either +1 or −1 until reaching 0 or q, a hub. If c0 is one of these nontrivial splits, move toward the end away from its split. Otherwise either direction is valid.

For two runs with an H endpoint, move the endpoint Hs into the single separating H block until either the exposed split is not c0, or only the last exposure would land at c0=V^i H^a V^(q−i). In the latter situation the currently unexposed word has exactly one H outside the two V runs, hence a≥2. Since q≥3, at least one run has size ≥2. If the first has size i≥2, place the final endpoint H just after its first V instead of exposing the forbidden split, yielding
V H V^(i−1) H^(a−1) V^(q−i).
This has three runs, so differs from c0. Reverse-remove the two endpoint Vs and put both in the middle run, obtaining
H V^(i+1) H^(a−1) V^(q−i−1).
If q−i=1 this is already a hub. Otherwise move the leading H into the separating block to expose the different split i+1, then proceed as above away from c0. If only the second original run has size ≥2, reflect this construction. Thus every reverse route can avoid c0. This completes the lemma.

### Recover the deleted transit and all rows.

Every column other than c0 is now mutually reachable. The column c0 reaches some other column by moving an H to an endpoint (a≥1). To reach c0, choose a row r obtained by inserting two Hs into m, different from z=HmH. Such a choice exists because m has q−2≥1 Vs, and placing both Hs at the front versus both at the back gives distinct rows. Its primary V r V reaches c0 by deleting the newly inserted Hs.

If r is core, its companion column differs from c0 and reaches it immediately. Otherwise, remove all endpoint Vs of r and reinsert them into one chosen gap between consecutive Hs, producing a core row r'=Hm'H. There are at least two such gaps because p≥3. Using two different gaps produces distinct core rows, so choose r'≠z. Its companion column differs from c0. From r' move those reinserted Vs back to their original ends one at a time; after the first move, the row is not core, so it cannot equal z. This route reaches r and then c0.

All rows except z also become reachable by precisely this construction: a core row from its companion column, and a noncore row from one of its two core predecessors distinct from z. Every row reaches a column directly by deleting two Hs from its primary input. Strong connectivity therefore holds when z is core.

If z is not core, none of the two-V column moves is lost, and all columns remain strongly connected by the simple one-excess router argument (or the run argument without a forbidden target). To reach a noncore row r≠z from the core, again use the two distinct choices of interior gap for reinserting all its endpoint Vs. The routes moving those Vs back to the ends are disjoint except at r: before reaching r the first route has a strictly positive excess of internal Vs in its chosen gap over r, while the second has excess only in a different gap. Both start at reachable core rows. At most one meets z. Core rows are all directly reachable from their companions. This proves robust connectivity in the noncore case as well.

### Two boundary parents for each middle.

A middle output w has p−1≥2 H and q−1≥2 V. If exactly one endpoint is V, add one V at the opposite end; insert the additional H either immediately inside the original V endpoint or beyond the other original V, giving distinct words with V endpoints. Their primary row outputs are distinct. If both endpoints are V, insert the additional V internally first, then place the additional H on either side of this new internal V. Again this produces two distinct row parents. If both endpoints are H, exchange the letters. This proves the claimed robust parent property.

## 2. Exact Hall argument

For a subfamily Y of inputs let R be its represented primary outputs, N its full two-deletion neighborhood, and Z=N minus R. The number k=|Y|−|R| is the number of doubled primary outputs represented twice in Y. If Y violated Hall, |Z|<k. In particular k∈{1,2}. If k=1, the one-excess theorem already applies to Y, since |Y|≤|U|. It remains k=2, so |Z|≤1.

Every boundary vertex in R has its unique primary input in Y. Hence all its outgoing boundary arcs have endpoints in R or Z. A doubled output's inputs admit a row and a column output, which are distinct; at least one lies outside Z and hence in R. Robust connectivity of B minus its at most one deleted vertex therefore forces every boundary vertex outside Z into R.

If any middle output h lies outside R∪Z, one of its two distinct boundary parents lies outside Z. Its primary input belongs to Y, so h belongs to N, a contradiction. Thus R∪Z=U. But then |Y|=|R|+2>|R|+|Z|=|U|, contrary to the cardinality hypothesis on the whole input family. This proves Result 2.

## 3. One small rank and a genuine missing middle

Assume p=2,q≥3. Put b=q−2≥1. There is a unique column c=V^L. Row vertices have form V^i H V^j H V^k with i+j+k=b. Their fixed-j level is a bidirected path: move endpoint Vs from one end to the other. Between adjacent levels, a V can be moved outward from the internal gap, decreasing j by one. Every row reaches c in one arc, and c reaches the unique core row r0=HV^bH in one arc.

After deleting a row vertex z≠r0, this boundary graph is still strongly connected. For clarity, view each row as (i,k), i+k≤b. From (0,0), each other target (i,k) has two internally disjoint paths using increments of i or k and transfers at a fixed total. For i,k>0, first increase i then k, or first increase k then i. For i>0,k=0, either increase i directly or increase k to i and then transfer all these Vs to i. The case i=0 is symmetric. Thus from c and r0 one can reach any remaining row while avoiding z. Every row reaches c. A deleted middle output does not affect the boundary graph.

Suppose a Hall violation Y with k=2 and |Z|≤1 as above. If Z contains neither c nor r0, the preceding connectivity argument forces all boundary outside Z into R. If c∈Z or r0∈Z, we still have a row in R outside Z. Indeed when c is deleted, every input has a legal row output. When r0 is deleted, the two inputs of a double cannot both have H at both endpoints; at least one has an external V outside its pair of Hs. Keeping one such V while deleting two others is possible since q≥3, and gives a noncore row in R. In either exceptional case the row can descend to level j=0, whose whole bidirected path is intact (r0 lies at j=b≥1). Thus all rows at level j=0 lie in R.

In all cases with Z a boundary vertex, at least every row at j=0 except possibly one lies in R. The primary input of the level-zero row V^i HH V^(b−i) has middle outputs with the H preceded by i or i+1 Vs. For i=0,...,b these cover all middle outputs. If a level-zero row itself is deleted, its two covered offsets are also covered by its neighbors, except possibly the extreme offset when i=0 or i=b. In this last extreme case, the column c is present in R, whose primary H V^L H admits both extreme middle outputs. Hence every middle output belongs to R∪Z. This also holds in the exceptional cases because all level-zero rows survive there.

But by hypothesis the whole input family has at least one genuinely missing middle output. If Z is a boundary singleton, that missing middle lies outside R∪Z, contradiction. If Z is a middle singleton or empty, full boundary connectivity forces all boundary into R, and every middle has at least one boundary parent by the one-excess theorem. Thus R∪Z=U, contradicting |Y|≤|U| because k=2. This proves Result 3.

The verifier's abstract p=2,q=6 negative family has all output words except core row HVVVVH in its full neighborhood, with 22 distinct inputs and only 21 outputs. Its primary image omits that row and the unique column, but no middle output. Therefore it does not satisfy the additional missing-middle hypothesis and does not contradict the geometric sole-boundary result.

## 4. Scope

The argument after one deleted boundary vertex is a genuine residual Hall argument, not a repetition of the one-excess primary-path augmentation. The sole-boundary count theorem now transfers to raw Hall for zero, one, or two doubles. Three doubles can only occur with appropriate higher rank and three distinct cuts; this case remains open here. The fixed-cardinality ordinary ETV, the unrestricted sector and full ES all remain open.

The native verifier uses literal two-deletion graphs for the connectivity and parent tests, and explicitly checks all potential missing-output/cut witnesses in small grids by pruning incompatible primary preimages to a fixed point. It includes the concrete small-rank abstract negative family, exactly 22 inputs with 21 neighbors. None of the finite controls substitutes for the preceding proof.
