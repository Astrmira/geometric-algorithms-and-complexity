# C5: universal 59-edge floor

Let $G$ be the graph of full exact two-site bounded open-ball traces of any sixteen distinct sites in Euclidean three-space. If a smallest strong net for balls containing at least three of them has size twelve, then **$|E(G)|\ge59$**. No general position assumption is needed. This is an edge requirement, not proof of existence or nonexistence of a sixteen-site extremizer.

This closes the outstanding four-clique-free case. The companion 62-edge clique-containing packet already rules out 62 edges when $H=\bar G$ contains a four-clique. The previous universal 58-edge theorem reduces the remaining issue to $|E(H)|=62$. Use the induced twelve-site cap 36, the common-neighbor matching and codegree-five rules, and the forced-completion union. We additionally enforce **triangle injectivity** from the completion-piercing proof: two distinct saturated nonedges of $G$ cannot have the same completing triangle, including degeneracies. This is monotone as a rejection rule on induced charts: witnessed completions remain witnessed, and a valid completion set cannot exceed three.

## 1. Two disjoint diamonds are necessary

A diamond is a $K_4$ minus one edge. In a diamond-free graph any greedily densest four-block has at most four internal edges and an eight-edge join to any later four-block. The earlier low-join classification gave a full join between two four-edge blocks as $K_{4,4}$ and forbids two such incident joins (codegree six). A diamond-free sixteen-site graph with 62 edges would require internal sum at least 14 across four blocks. If all four blocks have four edges, at least four of the six joins are full; if just three have four, at least two of the three joins among those three are full. Both force incident full joins. The other profile is $(4,4,3,3)$ with all joins full: its first two blocks form $K_{4,4}$, and all eight outside points have four neighbors into it. An outside point having at least three such neighbors must put them all on the same side, since a mixed set makes a diamond. Two points both attaching four into that same part give codegree six to every pair on it. At most two outside points can therefore attach four, contradiction. So $H$ contains a diamond.

We improve the previous **diamond-free induced twelve-site cap from 33 to 32**. To test the only outstanding edge count 33, the replay enumerates all ordered types of greedy four-blocks of four sites. One-direction degree caps apply into earlier blocks, with the reverse cap only when the two blocks have equal edge count and are then both densest in the relevant residual. The internal types comprising four, three, two or one edge are all included; three four-blocks with one zero-edge block could total at most $4+4+24=32$. The last two blocks' join is quotiented by their internal automorphisms; both earlier joins remain labeled. Every assembled chart is tested for diamond-freeness and the geometric conditions above. All **41,820** assembled charts are impossible.

For any diamond $A$ in the putative four-clique-free graph at 62 edges, its exterior has at least $62-5-24=33$ H-edges. Thus its exterior cannot be diamond-free, and $H$ contains two **vertex-disjoint** diamonds.

## 2. No exterior roster can support the remaining edges

Take two disjoint diamonds; write $e$ for their join size. Every exterior vertex sees at most two vertices of either diamond, since any diamond is a globally densest four-set in a four-clique-free graph. Each diamond has at least $62-5-36=21$ individual exterior edges, since the complement of that diamond is a twelve-set. It follows $5\le e\le8$.

Let $R$ be the eight sites outside both diamonds, and let $d_A,d_B$ be the two deficits from sixteen attachments into $R$. Then $0\le d_A,d_B\le e-5$. These budgets admit **all** possibilities: zero, one or two neighbors per diamond, not just the maximally double-attached profiles. The required number of edges inside $R$ is exactly
\[
 62-\bigl(10+e+(16-d_A)+(16-d_B)\bigr)=20-e+d_A+d_B.
\]

For each 4-by-4 join mask between the two diamonds, quotient by the independent internal automorphism groups. The possible attachment types for each exterior site consist of the two independently chosen subsets of its diamond neighbors. Enumerate nondecreasing eight-vertex type rosters with budget-compliant deficits, temporarily taking $R$ to be independent. This only relaxes the inherited common-neighbor/W5 restrictions, the prohibition of a four-clique, the forced-completion rules, and triangle injectivity. Once the eight vertices are assigned, test every individually proposed $R$ edge against these monotone inherited restrictions. Any actual valid graph can use only individually compatible edges, even if some would conflict jointly. The counts demonstrate that this upper bound on the residual edges already fails; no stronger assumption about simultaneous compatibility is needed.

| Diamond join | Join orbits | Full exterior rosters | Largest individually compatible edge count | Minimum required |
|---:|---:|---:|---:|---:|
| 5 | 130 | 323 | 9 | 15 |
| 6 | 84 | 30 | 10 | 14 |
| 7 | 15 | 0 | — | 13 |
| 8 | 1 | 0 | — | 12 |

This excludes every four-clique-free 62-edge complement. Together with the companion clique-containing result it proves the lower edge requirement.

## Replay

Compile both df33.cpp and dd62.cpp with C++17 (-O3 recommended) and run them. See CHECK.txt. Read alongside the four-clique-containing 59 proof and preceding 36-edge induced cap. All ball-geometry inputs are stated explicitly; no physical coordinates are fit or sampled here.
