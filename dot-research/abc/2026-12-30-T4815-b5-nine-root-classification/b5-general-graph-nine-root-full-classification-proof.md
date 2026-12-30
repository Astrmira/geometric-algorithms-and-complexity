# Exact marked-rim feasibility through nine old roots
## Scope and statement
Use the original circular signed matching-pair disk model: marked old roots in fixed cyclic order, old words consisting of required selected literals, all old words individually feasible, matching pair opposite literals and physical comparator edges giving two-literal clauses. There are no direct old-old comparison wires. There is no bound on the paid inventory for the feasibility question.

For **n <= 9** old roots, H is realizable if and only if all three necessary local tests below pass (the claim is finite, not a conjectured all-size characterization).

1. For any alternating roots a,c,b,d with a-b and c-d demanded, at least one of {a-d,c-b} and {a-c,b-d} is entirely demanded.
2. For any five cyclic roots u,x,v,y,z, it is forbidden to have demands uv,xy,xz and both uy,vz absent.
3. For six cyclic roots A1,B1,A2,B2,A3,B3, the induced stock cannot have three mutually compatible As, all nine cross A-B demands, and all three B-B demands. Either parity may play A.

Necessity is all-size, proved respectively by true signed route intersection, the five-root pentagon obstruction, and alternating independent triple obstruction. The third is stated in the weaker six-root induced form actually used by this replay, not the stronger later lemma with only one B-B demand. These tests do not assert that every crossing of arbitrary chosen straight demanded chords must itself be physically occupied by a single hidden pair.

Sufficiency for n<=8 is the previous complete finite certificate. This note is its n=9 extension, with the complete strict branch partition below. The adjacent-neighborhood twin gate lemma is an additional analytic exact feasibility reduction; its proof, source files, and earlier certificate are attached by manifest.

## Complete enumeration
For n=9 there are 36 possible demanded pairs and 2^36 = 68,719,476,736 labelled masks. Use the 36 Boolean variables in decreasing number-of-crossings order with deterministic tie. The replay partitions all assignments into 2^7 =128 mutually exclusive exhaustive fixed-prefix chunks. It assigns two exact words of 24 and 12 bits (no 32-bit truncation of a 36-bit mask). At each four-root crossing with demand edges E1,E2 and two required completion pairs P,Q, the condition is

  E1 & E2 implies (both P) OR (both Q).

If a zero already kills E1 or E2, impose nothing. If both are true and one completion pair contains a fixed zero, force the other pair true; if both pairs contain zeros, reject. If just one crossing edge is true and neither completion pair is possible, force the other crossing edge false. Each deletion/forcing is a logical consequence of the displayed test; all other unresolved bits receive both branches. Thus the leaves are exactly the masks passing test 1; no heuristic rejection occurs. The 128 disjoint prefixes collectively cover every mask. All 18 dihedral transforms preserve the tests and model; one minimum numeric representative is processed per orbit, weighted by the exact number of different transforms (not invariably 18). Orbit transformation LUTs act independently on three 12-bit chunks.

For tests 2 and 3, precompute the required-one masks indexed by the two or three required-zero edges. Iterate the exact absent pairs/triples. Generate every cyclic shift and reversal of every sorted 5-subset, and both alternating parities of every sorted 6-subset. Reject an orbit only when a pattern is actually found.

For a remaining mask:
- If each connected crossing component of its abstract straight demand chords has incident root count <=8, glue the realizations of H induced on each such root set, using the earlier crossing-component regular-neighborhood lemma. These induced stocks inherit all three local tests; the n<=8 certificate realizes them. All target demands belong to at least one module, and a module has no extra demands beyond H.
- If two consecutive old roots have identical external neighborhoods, delete one. The induced 8-root stock inherits all tests, and its realization lifts by the adjacent-twin gate construction (compatible and conflicting twins both covered).
- If it is complete multipartite with a feasible marked order, use the prior analytic exact feasibility theorem: any two-color order, or for >=3 colors, noninterlacing colors and <=2 circular runs each. The code independently verifies these hypotheses.
- Otherwise search signed splits of actual straight demand-chord crossings, along each of the distinct 18 dihedral relabellings. The stock uses integer parabola points with x_i=2^i+i^2, y_i=x_i^2. Every proper crossing parameter and its order on a chord is computed by BigInt determinants. Equality between consecutive crossing parameters is asserted absent, so this is a genuine generic crossing arrangement. Outside the residual category no signed-split realizability is needed.

For each successful concrete split, build one matched pair per crossing, with one pole for each of the two adjacent sign groups, and one independent pair for an uncrossed chord. Consecutive matching poles along a crossing chord are linked by the comparator supporting its directed implication, and chord endpoints attach via true old-word contact edges. A crossing's permitted sign split uses one of the actual complete pairing edge sets checked by test 1. The signed splits never require a crossing of physical wires: the two adjacent sign blocks at a two-chord crossing give a noncrossing local matched-pair replacement. Every old contact follows its original geometric fan. The replay constructs these split physical rotations, adds a subdivided fixed rim, checks distinct incidences and reciprocal darts, face permutation, Euler sphere characteristic 2, and the entire prescribed exterior rim face.

For each resulting signed system, the literal graph has an explicit implication path for every demand chord and its reversed mate path. Every literal is reachable from some old endpoint of some chord, since each paid pair lies on a demanded chord. Therefore if the hidden 2CNF had contradictory SCC, an old word would force both mates. The exact closure for each old word is checked for no such contradiction, which establishes hidden-bank satisfiability and individual feasibility. For two individually feasible old words, their conjunction is infeasible exactly when one word's literal closure reaches the mate of a literal required by the other (the usual 2CNF unit-propagation argument). Compare these exact pair relations to H. No overgraph is accepted. The partial search only omits unassigned comparison/word literals and rejects already proven contradictions or already forced extra conflicts; these constraints persist under any completion. At a complete candidate the independent exact closure and physical rotation checks still run. A candidate-search cap cannot certify exclusion. An orbit may be called positive only after a verified actual split; all unresolved orbits are reported separately, never counted impossible.

## Full native counts
All 128 prefixes completed (and a second full native replay agreed with the final counts and construction hash). Total local-test-1 masks =36,904,842, in 2,058,471 dihedral orbits. Test 2 or 3 excludes 10,446,129. Exact feasible count =26,458,713, partitioned as:

- 25,250,960 from smaller crossing-component realizations;
- 1,102,267 from adjacent-twin deletion/lifting;
- 21 from known feasible multipartite instances;
- 105,465 from verified actual signed splits, 5,937 dihedral representative rotations.

For the residual stock: 54,184 partial search nodes, 9,332 contradiction/extra-conflict prunes, 1,679,084 rotation darts, 214,738 paid pairs across positive representatives, **zero unresolved masks and zero unresolved budget exits**. The 73,809,816 DPLL nodes and 1,877,219 unit-propagation passes cover all 128 prefixes. The count identity is checked exactly:
36,904,842 = 10,446,129 + 25,250,960 + 1,102,267 + 21 + 105,465 + 0.
The deterministic construction-record SHA256 is 9a2266ec7d2e3da193deae0298febe5844bad39b4e659e083e41e2dd5797229c.

The code's full-assignment row enumeration is an optional small-K crosscheck. No residual n=9 positive fit K<=11 (rows=0 in this run), so the exact logical positive verification here uses closure, not full truth tables; the earlier n<=6 full-row checks and independent physical rotations remain retained. The search stops at the first positive and does not purport to minimize price. The printed caps field counts caps only among unresolved orbits; no claim is made concerning capped failed relabellings of otherwise positively witnessed orbits.

## Reproduction and limitations
Run the standalone Node.js source, using no external package (strict assertions and native SHA256 only). It prints 128 cumulative chunk records and a final summary. Earlier chunks' local counts need not equal accumulated orbit-weighted class counts because the global canonical orbit representative can occur in a different prefix. The final count identity closes exactly.

This is a complete finite n=9 result, extending n<=8. It is not an arbitrary-n theorem, not an optimal price classification, and not a claim that every realizable H admits generic straight-chord signed splits. Smaller components, adjacent twins, and special multipartite realizations are explicitly allowed. Targeted n>=10 random controls are kept separately and must not be treated as exhaustive. The natural all-size forbidden-pattern sufficiency and general optimal price remain open.
