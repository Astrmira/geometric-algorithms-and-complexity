# Three-excess raw word deletion: full sole-boundary geometric Hall closure

This is the final raw-matching supplement to the independent geometric sole-row-boundary count theorem and the one-/two-excess boundary-router theorems. No count bound alone is treated as a matching theorem.

## Main statements

Let p,q≥3 with max(p,q)≥4. Let X be any distinct binary input words with p H and q V symbols. Let U be the three output grades p−2,p−1,p H of length L=p+q−2. An admissible output is a literal two-deletion subsequence of its input. Primary deletion removes the first and last symbols. If |X|≤|U| and at most THREE middle outputs are doubled under primary deletion, then X admits a raw two-deletion matching into U for p,q≥4. In the one-small-rank case min(p,q)=3, assume additionally a genuinely missing middle output when three doubles occur. This is an abstract combinatorial theorem within those scopes.

In particular, for an ordinary real general-position stock with both original outgoing-rank budgets p,q and no convex p+q-gon, if every row-boundary rank type is occupied except one and all column-boundary types are occupied, then the original raw two-deletion matching exists. The transpose assertion holds as well. This follows from the geometric count theorem (at most three doubles, and number of missing middle types at least doubles minus one) combined with this theorem and the previous two-excess result. If p=2, there are at most two doubles because the shared row hole admits only as many support cuts as its distinct strict width drops. If q=2 or q=3, there are at most one or two cuts respectively. If p=q=3, similarly at most two. The small-rank two-excess theorem uses the genuine missing middle provided by the geometric count theorem. Thus every sole-row-boundary case is covered, including the three-double boundary residue. This is NOT the unrestricted ETV or ES conjecture.

## I. Directed boundary routing and structural lemmas

Recall boundary row vertices r have p H and q−2 V, primary V r V. Column vertices s have p−2 H and q V, primary H s H. Arcs represent legal two-deletion outputs from the corresponding primary input. A core row is HmH and a core column is VmV, with the same inner m containing p−2 H and q−2 V. Companion core vertices have directed arcs in both directions.

The following prior results are used exactly as proved in the one-/two-excess packets:
* Full boundary graph is strongly connected for p,q≥2; after one vertex is removed it remains strongly connected if p,q≥3.
* For a single forbidden column with V endpoints, the reduced column operation graph remains strongly connected on the other columns. Its operations move any H to either end, or move two distinct Vs to opposite ends; the latter is realized by the two-arc transit through the unique core row H(s minus those two Vs)H.
* Every middle output has at least two distinct boundary parents when p,q≥3.

Here are three elementary supplementary facts.

Core vertices alone form a strongly connected directed subgraph. Indeed, from HmH, delete one chosen H in m and one of the two outer Hs from its primary V HmH V. This reaches the core column V m' V with m' obtained by moving that chosen H in m to the front or the back (retain the appropriate other outer H). Then take its companion core row. To move a V in m, use the exchanged-letter operation starting in the core column; the companion arcs allow changing grade as needed. Since moving individual symbols of either kind to the back one at a time can make any prescribed ordering of this fixed multiset, all core vertices are mutually reachable.

Suppose a noncore row r has e≥1 outer Vs in total (the leading and trailing V runs; either may be empty). Remove these e Vs and insert them all into any one of the p−1 gaps between consecutive Hs of the remaining word, producing a core row. Move the inserted Vs back to their originally required endpoints one at a time. These p−1 possible directed paths are vertex-disjoint except at r: before reaching r, their remaining positive extra internal V count lies in different gaps. Thus any set of fewer than p−1 forbidden vertices misses at least one whole such path, provided r itself is allowed. Exchange the letters for the corresponding q−1 core routes to a noncore column.

The two input words of any double middle w are H w V and V w H. Their union of raw row outputs contains at least two distinct rows: keep the trailing V of the first word and delete two other Vs, obtaining a row starting H, ending V; keep the leading V of the second and delete two other Vs, obtaining a row starting V, ending H. This is possible because q≥3. Similarly their union contains at least two distinct columns, since p≥3. We need only this union, not that either individual input has both witnesses.

## II. Two forbidden end-type vertices in one reduced grade

Assume p,q≥4. Consider column words with a=p−2≥2 H and q≥4 V. On columns use the reduced operation graph from §I. Delete any set F of at most two columns, all with both endpoints V. Then the remaining reduced graph is strongly connected. The exchanged statement also holds for rows.

Proof. Hub columns have a single V run, of the form H^i V^q H^(a−i); they avoid F and are mutually connected by moving endpoint Hs. Every other allowed column reaches a hub by moving internal Hs to endpoints, never producing a V-ended column after the first such move. It remains to show reverse reach to a hub from every allowed column.

Reverse operations move an endpoint H anywhere, or, when both endpoints are V, remove the two endpoint Vs and insert two Vs anywhere. As in the one-forbidden lemma, use V runs.

### A. At least three V runs

If H endpoints exist, move them into the H gaps between existing V runs until both V endpoints are exposed. These moves need not change the run sizes. Only the final exposure can reach F. With at least four V runs, there are at least three distinct internal H gaps for the last H, so at most two are forbidden. With exactly three runs, there are two internal gaps; use either unless both choices are forbidden.

In that exceptional case both forbidden words have the same three V-run sizes (l,m,r), and differ only by placement of the final H in one of the two internal gaps. There is an original separator H in each gap, and the last H is still outside, so both gaps after removing this final outside H remain nonempty. Since q≥4, some V run has size at least two. If l≥2, instead put the final H after the first V of the first run. The result has four runs
V H V^(l−1) H^u V^m H^v V^r, u,v≥1,
so is not forbidden. Reverse-remove both endpoint Vs and insert both into the run of size l−1. The result is H V^(l+1) H^u V^m H^v V^(r−1). If r=1 it has only two runs, and the two-run arguments below apply. Otherwise it has three runs with different sizes (l+1,m,r−1), so its final H exposure cannot hit either forbidden word. This has the same outer-run total as before, and the next ordinary round gives strict decrease. If r≥2 instead, use the reflected construction. If l=r=1 and only the middle run has size≥2, split that middle run by the last H; the resulting four-run word is not forbidden. Remove both singleton endpoint Vs and insert both into either of the two inner new V runs. There are only two V runs now.

For an exposed allowed word with at least three runs, choose one interior V run. Remove the two endpoint Vs. There are three distinct choices of where to insert them: both into the chosen interior run; one there and one into the left outer run (restore it at the left end if it vanished); or one there and one into the right outer run (restore analogously). Every choice strictly decreases the lexicographic pair (number of V runs, sum of the sizes of first and last V runs). No new run is created apart from possibly restoring one just removed. If no run is lost, the outer total decreases by two or one; if one is lost, the first coordinate decreases. These three resulting words are distinct, so choose one not in F.

Repeat. Each ordinary round strictly decreases the lexicographic pair. In the exceptional exposure detour the pair either decreases already or remains equal with changed outer sizes, in which case exposure is possible and an ordinary decreasing round follows. Thus the process reaches at most two runs in finitely many steps, never visiting F.

### B. Two V runs, endpoints exposed

Such words are V^i H^a V^(q−i) with 1≤i≤q−1. Reverse two-V moves can change i by +1 or −1, stopping at the hub when i=0 or q. If there is a path to either end along this integer line avoiding F, use it. Otherwise there are two forbidden splits, one on each side of i; thus both forbidden words have exactly two V runs and i,q−i≥2.

Split the H block (possible since a≥2): remove both endpoint Vs, then put one V into a gap strictly inside the H block and the other back into one of the outer V runs. All three new runs are nonempty (both old outer runs initially had size≥2). None of the resulting three-run words can be in F. Keeping these two nonempty H separator blocks fixed, transfer Vs from an outer run of size≥2 into the middle one: remove the two endpoint Vs, reinsert one into the middle, one into the opposite outer run. The chosen run shrinks by one, the opposite run retains its size, and the middle grows. Continue until both outer runs have size one; then remove both and insert both in the middle. A single V-run hub is reached, and every intermediate word had three V runs, avoiding F.

### C. Two V runs, an H endpoint remains

Move endpoint Hs into the unique separating H block. If the final exposure is not forbidden, Part B applies. If it would give the forbidden split V^i H^a V^(q−i), there is still exactly one H outside the two V runs and a nonempty internal H separator, hence a≥2.

If both forbidden words (or the only forbidden word) are two-run exposed splits, place this final H strictly inside either V run of size≥2, obtaining an allowed three-run exposed word. Now use the same transfer-to-middle argument from Part B, reducing each outer run down to size one before removing both. This works also when one of the outer runs begins with size one. All three-run intermediate words avoid F.

If the other forbidden word has a different number of runs, use two possible exposures instead. When both original runs have length≥2, split the first after its first V, or split the last before its final V. These are two distinct three-run words, so at least one differs from the other forbidden word. Remove both endpoint Vs and insert both into the newly made adjacent interior run. The selected exterior singleton is removed, giving either a hub or a two-run word with split shifted by one after moving the remaining endpoint H into the separator. This different split avoids both forbidden words and Part B applies.

If one original run has size one, the other has size≥3 because q≥4. Split that longer run so its exterior part has size one or two, two distinct three-run choices. Choose the one avoiding the other forbidden word. Remove both endpoint Vs and reinsert both into the newly formed inner part of the long run. The original singleton outer run disappears, and if the chosen exterior part had size one the result is a hub. Otherwise the new exposed two-run split is different from the original: for example V H^(a−1) V^(j−s) H V^s, where j=q−1 and s=1 or 2, yields H^(a−1) V^(j−s+2) H V^(s−1); if s=2 its exposed split is j rather than 1. The reflected case is identical. The path thus avoids both forbidden words.

Finally a single run is already a hub. All reverse paths are legitimate and the proof of the two-forbidden reduced graph lemma is complete.

## III. At most two deleted boundary vertices, p,q≥4

Let Z be a set of at most two boundary vertices. We show that any boundary-closed set R outside Z which includes all legal boundary outputs outside Z of at least one double contains EVERY boundary vertex outside Z. Boundary-closed means that for each v∈R all boundary out-neighbors belong to R∪Z. With fewer than two deleted vertices the one-excess or robust-one result already does this.

### Both deletions in the row grade

All columns survive. The only blocked two-V transits in the reduced column router are those whose target is the companion of a deleted core row. Exclude these at most two V-ended column targets temporarily. By §II all the remaining columns are mutually reachable. Each excluded column, when used as a starting vertex, reaches a nonexcluded column by moving an H to an endpoint.

A double has a column neighbor, hence R reaches this mutual component. Recover each excluded column VmV as follows. Insert two Hs into m to form a row r admitting VmV as a raw output. At least three distinct such rows exist, by placing both Hs before all Vs in m, between its first and second Vs, or after all Vs; there are at least two Vs in m. Choose r outside the at most two deleted rows. If r is core, its companion is not excluded and reaches it directly. If r is noncore, use the at least p−1≥3 disjoint core-to-r routes of §I to avoid both deleted rows. Any surviving starting core has an unexcluded companion. Thus r is reachable and then VmV is reachable.

All columns are now reached. Every surviving core row is reached from its companion. Every noncore row outside Z is reached by the same disjoint-route argument. The column-only deletion case is symmetric.

### One deletion in each grade

If both removed vertices are noncore, the entire strongly connected core graph from §I is intact. Every boundary row reaches some core column directly by deleting two Hs from V r V (retain both added Vs); every column reaches a core row analogously. The double's boundary outputs give a surviving route into the core. From there every noncore survivor is accessible by the p−1 or q−1 disjoint routes (there is only one removed vertex of that grade).

If exactly one deleted vertex is core, operate on its grade, say the row grade. The other deleted vertex is noncore, so no two-H transit through a core column is blocked. The reduced row router with the one forbidden core row is strongly connected by the previous robust-one lemma. The union of the double's row outputs contains at least two rows, so reaches this graph. All surviving rows are now reached. Every surviving core column is reached from its companion row unless that companion is the removed core row. In this exception choose another row by inserting two Hs into the inner word (at least two choices because the inner word contains a V). This row reaches the desired core column and is not removed. Every remaining noncore column is reachable from its disjoint core routes while avoiding the single removed column.

If BOTH removed vertices are core, say HmH and VnV, use the reduced column router with the temporarily forbidden V-ended columns VmV and VnV (possibly identical). By §II all other columns are mutually reachable. The actual deleted column is VnV. If VmV is distinct, it reaches a nonexcluded column by moving an H to an endpoint, so the double's at least two distinct column neighbors guarantee reach to the mutual component. To recover VmV when it survives, choose a row r admitting it obtained by inserting two Hs into m, avoiding both HmH and HnH; at least three choices as above. A core r has a nonexcluded companion. For noncore r one of its at least three disjoint core routes starts at neither of these two excluded core rows, and avoids the actual deleted row. So VmV too is reached. Every surviving core row Hm'H is reached from some surviving column obtained by inserting two Vs into m'; at least two choices because m' contains an H, at most one deleted column. Finally all noncore rows are reached from their disjoint core paths while avoiding the single removed row.

This proves the required all-boundary closure for p,q≥4 even though the full boundary graph after two deletions need not be strongly connected (a surviving sink could be unreachable in the reverse direction).

## IV. The small-rank p=3, q≥4 case

Write b=q−2≥2. Rows have the gap description
V^(g0) H V^(g1) H V^(g2) H V^(g3), sum g_i=b.
Core rows r_a have (g0,g1,g2,g3)=(0,a,b−a,0), 0≤a≤b.
Columns c_i are V^i H V^(q−i), 0≤i≤q. The core columns have 1≤i≤q−1, and the companion of r_a is c_(a+1).

The following actual arcs are immediate from the literal deletions:
* From c_i one reaches r_a exactly for any a∈[max(0,i−2),min(i,b)] by removing two Vs from H c_i H. Equivalently the possible column predecessors of r_a are c_a,c_(a+1),c_(a+2), three distinct columns.
* From any r_a one can reach all interior columns c_i, 1≤i≤q−1, if no noncore row is deleted. Move i−1 of its b internal Vs to the front of the row, then retain the first H by deleting the other two from the primary word. Since every intermediate after the first move is noncore, core-row deletions do not block this route.
* Any column can move its single H to either end, obtaining both c_0 and c_q.
* The two inputs of any double admit c_0 and c_q (retain the newly added outer H of H w V or V w H) and at least one interior c_i. Indeed a retained original H in w has some number t∈[0,q−1] of Vs before it, giving columns c_t and c_(t+1) from the two inputs, at least one interior.

### Reachability of rows from their accessible cores

Let e=g0+g3. Suppose at most two rows are deleted and every surviving core row is accessible.

If the two deleted rows are not both consecutive core rows, all e=1 rows outside the deletion set are accessible: each has two distinct core predecessors, obtained by moving its sole external V into either internal gap. Only two consecutive core deletions can remove both. In that exception there are at most two inaccessible e=1 rows, with the SAME pair (g1,g2), and the only difference is whether the outer V is at the left or right end.

Induct on e≥2. A row with both endpoints V has four distinct predecessors at e−1 by moving one of the endpoint Vs into either of the two internal gaps. If the inductive assertion is that all nondeleted rows at e−1 are accessible, at least two predecessors survive. A row with only one nonempty external end has two such predecessors. If both are deleted then the two deletions lie at level e−1, and the row obtained by transferring one external V to its other empty end is a surviving row with both endpoints V (e≥2); it is accessible by the four-predecessor argument and one transfer reaches the desired row. Thus no inaccessibility propagates when at most one core is deleted or both deleted cores are nonconsecutive.

For the exceptional consecutive-core case both deletions are core, so no e≥1 row is deleted. At e=2 the predecessors include two different internal gap pairs (insert into gap1 versus gap2). The only inaccessible e=1 rows share a single pair, so at least one predecessor is accessible. Higher levels then follow by the ordinary induction. We have proved that at most two rows outside the deletion set can be inaccessible, and only in this explicitly described exception.

### Both deletions are rows

If at most one is core, the reduced column router excluding its at most one forbidden companion is strongly connected by the prior one-forbidden lemma. The double's column c_0 or c_q reaches this component (neither is a forbidden companion). Hence all surviving core rows are accessible via their companions. Apply the row reachability result just proved: every surviving row is accessible. The temporarily excluded companion VmV, if any, is reachable from a surviving row obtained by inserting two Hs into m; since m contains b≥2 Vs, at least three choices exist and at most two removed rows. Thus every column is accessible too.

If both deleted rows are core, the double reaches an undeleted core. If at least one of r_0,r_b survives, use respectively c_0 or c_q. If both are deleted, every interior c_i reaches an undeleted core: for i=1 and i=q−1 its two allowed core predecessors include a nonendpoint because b≥2, and for 2≤i≤q−2 the displayed interval has three cores, at least one survives. The double has an interior neighbor. From an accessible core reach every interior column by the second displayed arc construction, then both extreme columns. All remaining core rows are reached from their companions. The row reachability result yields every surviving row except at most the two exceptional noncore rows.

### Both deletions are columns

All rows survive, and the double has a row output. From any row move all internal Vs outward, then transfer Vs between ends to reach any row with all Hs consecutive. Such a row V^i HHH V^(b−i) has column output c_(i+1). Thus all interior columns outside the deletion set are reached; at least one exists since q−1≥3. Each surviving extreme column is reached by moving the single H to its opposite endpoint. Each core row has three distinct column predecessors, at least one not deleted. Hence all core rows are accessible, and all noncore rows follow by outward V moves.

### One deletion in each grade

If both are noncore or exactly one is core, the corresponding proof of §III uses only the one-forbidden lemma, intact core graph, at least two core paths, and the double's two same-grade neighbors. Those arguments apply unchanged for p=3, q≥4.

If both are core, the double reaches both extreme columns c_0,c_q because neither was deleted. At most one of the endpoint core rows r_0,r_b is deleted, so at least one surviving core is accessible from these columns. From it reach every surviving interior column by the second displayed arc construction (only a core row was deleted), and both extremes are already reached. The three-predecessor rule reaches every surviving core row and the outward moves reach all other rows as above (only one row deletion).

Thus for p=3,q≥4, from the double's boundary outputs the closed set always contains all boundary vertices outside Z with at most two exceptional noncore rows. Exchange letters for q=3,p≥4.

## V. Sufficiently many middle parents

When p,q≥4, every middle has at least three distinct boundary parents. If one or both of its endpoints are V, insert the extra V to obtain both V endpoints (internally if both already V). Insert the extra H just after any of the first three Vs and before the last (there are q≥4 Vs in the resulting input). These choices are interior insertions, and produce three distinct inputs whose primary row outputs differ (each added H lies in a different V gap). If both endpoints are H, exchange the letters. This proves the claim.

For p=3,q≥4 every middle has at least FIVE distinct boundary parents. If the endpoints are mixed, say V,H, add one V at the end and insert an H in any gap of the q−2 internal Vs between the outer endpoints. This gives q−1 distinct row outputs. Adding an H at the beginning instead and inserting one V internally either before or after the sole remaining internal H gives two distinct column outputs. Total at least q+1≥5. If both endpoints are H, the middle is H V^(q−1) H, and can be extended by internal insertion of one H and one V to give all q+1 column parent positions of the sole internal H.

If both endpoints are V, take the internal word u, containing two H and q−3≥1 V. We may insert both extra symbols internally, so any row obtained by inserting one H then one V into u is a parent. The two three-H base words Hu and uH are distinct since u contains V. Encode them by their four-gap vectors of V counts between and outside the three Hs. These vectors differ. Each base gives four distinct parents by incrementing any one V gap (adding the extra V). The two resulting sets intersect in at most one vector: if x+e_i=y+e_j, with x≠y, the nonzero difference y−x=e_i−e_j determines the distinct pair (i,j) uniquely. Thus at least seven distinct parents exist. All cases provide the asserted five.

## VI. Hall conclusion

For any subfamily Y⊆X, write R for its primary image, N for its full raw neighborhood, and Z=N minus R. The number k=|Y|−|R| counts double outputs represented twice in Y. If Y violates Hall, |Z|≤k−1. By hypothesis k≤3. The prior one-/two-excess theorem disposes of k≤2 because |Y|≤|U|. Hence k=3 and |Z|≤2.

Each boundary vertex of R has its unique primary input in Y, so its boundary out-neighbors belong to R∪Z. A double represented twice in Y has all raw neighbors in R∪Z. If Z has fewer than two boundary vertices, the robust-one boundary theorem forces every boundary outside Z into R (one double gives at least one surviving boundary output). Since every middle has at least three parents, each middle outside Z also belongs to N, hence to R.

If Z consists of two boundary vertices, apply §III when p,q≥4: all boundary vertices outside Z are forced into R. By §V every middle has at least three distinct parents, one in R, so every middle is in R. If p=3 or q=3 with the other at least 4, apply §IV: at most two more boundary survivors may fail accessibility, but each middle has at least five distinct boundary parents. Removing the two Z vertices and excluding the possible two additional inaccessible rows leaves at least one boundary parent in R, so again every middle belongs to R.

We therefore have all middle outputs in R∪Z in all cases. For p,q≥4 (and fewer than two boundary cuts) we also have all boundaries in R∪Z. For complete abstract Hall with p=3 and two exceptional inaccessible rows, the argument so far forces all middle outputs into R, but the count |R|+3≤|U| could still hold by these exceptional missing rows. Thus the abstract three-excess theorem is established unconditionally by this packet for p,q≥4, and for p=3,q≥4 (or transpose) provided that whenever there are three doubles there is at least one genuinely missing middle output in the whole input family. In that scoped small-rank case, if Z is two boundary vertices the genuine missing middle contradicts all middles lying in R; if Z has fewer than two boundary vertices, there is no exceptional inaccessible boundary and the all-output contradiction follows.

In the all-output cases, |Y|=|R|+3>|R|+|Z|=|U|, impossible. In the geometric sole-boundary setting the count theorem guarantees at least TWO genuinely missing middle outputs when d=3. Hence the small-rank condition just stated is automatic. Combining with the prior d≤2 theorem gives full exact raw deletion matching in the entire sole-boundary geometric class. The extra small-rank missing-middle condition is genuinely needed for pure abstract matching, as the following counterexample shows.

## VII. Exact abstract negative at p=3,q=6

Here L=7 and |U|=63. Let Z consist of the adjacent core rows HHVVVVH and HVHVVVH. Let F consist of their two inaccessible e=1 rows VHHVVVH and HHVVVHV. Set R=U minus (Z union F). For each r∈R, take the lexicographically first primary input whose two-deletion deck avoids F. Such an input exists for every r, as verified by literal deletion. For each of the three middle words VHVVHVV, VVHVHVV, VVHVVHV, take both primary inputs: both decks avoid F. This is an explicit finite construction, not a search for geometry. It has |R|+3=62 distinct inputs, all middle outputs occupied primarily, and neighborhood exactly U minus F of size 61. Hence it violates raw Hall despite having at most three doubles and |X|≤|U|. It is an abstract word counterexample, not a geometric ETV counterexample. The geometric sole-boundary hypothesis excludes precisely this no-missing-middle obstruction.

The native controls independently build each graph by actual literal two-deletion operations, test all relevant finite two-cut reachability properties, and check small Hall-deficit fixed-point closures. These controls are not the proof of the asymptotic structural assertions.
