# A concrete 27-label near-central swap excluded by rank conditions alone

**Scope.** The physical setting is the six-vertex hull with two opposite three-edge gates, as in gates.md. Its actual gate scan injects inner points into the 54 monotone paths from (0,3) to (4,7) within the gap band 1≤Y−X≤5. This packet excludes just the following particular 27-label subset, together with its valid geometric symmetry images if desired. It is **not** a universal 27-label exclusion and does not solve the original bound 26.

Let W be the lexicographically enumerated four-column labels z=(z₁,z₂,z₃,z₄) of the band walks. There are 26 central labels whose first and last steps are the same; those are the paths in the actual lower construction. Let M be that complete central set. The excluded subset is

    (M \ {label 2}) ∪ {label 0,label 1},

where label 0=(0,0,1,2), label 1=(0,0,1,3), label 2=(0,0,1,4). In zero-based label-bitmask notation its mask is 2643994195741091. The earlier arbitrary-label local propagation, monotone local gate/time path support, disjoint chord sign checks, angular-DAG propagation and canonical-causality consistency all left these domains nonempty. That is only relaxation survival, not evidence of a true physical stock. The exact checked contradiction here is much stronger: it uses only elementary rank-cell data and same-end chain exclusions.

## Necessary rank-only constraints

For any pair of distinct occupied labels x,y, the actual forward orientation of the chord is one of the two possible orientations. For x→y the actual after-event coordinate inequalities imply there is an integer rank cell (i,j) with

    1≤i,j≤4,      z_y,i < j ≤ z_x,i.

Indeed i=X_x+1 and j=Y_y−2 at the event; the source path at X_x=i−1 must already have at least j vertical steps, and the target must have passed horizontal step i before its (j−1)-st vertical step. This formula intentionally ignores the gate edge indices, actual time bounds, arc restrictions, and all additional geometry, so it is a necessary relaxation. Enumerate every such rank cell for both orientations as the options for that pair.

The actual forward directions all have a common positive projection, so the three forward orientations of any triple are transitive (never a cycle). For two consecutive forward edges x→y→z, if the actual triple is a left turn, the corresponding i-rank strictly increases. In the gate scan the first event is earlier than the second, so the first after-event X_y≥i_first and the second source X_y≥that; i_second=X_y+1>i_first. If it is a right turn the event order reverses; applying the same argument to the updated Y coordinate gives strictly decreasing j-rank along the path. These are exactly the rank conditions of rankgrid.md. No realizability or converse is assumed.

Introduce one Boolean per pair option, constrained exactly one; one directed-choice sign per pair, linked to chosen option orientation; and one alternating sign per triple. For each x<y<z in the *label index order*, and each possible orientation sign, the code independently enumerates all three pair-option combinations, rejects a directed triangle cycle and any violated consecutive rank comparison. It encodes the resulting relation by support clauses: for each selected first/second option and triple sign, the third selected option must be among those precisely enumerated to be compatible (empty support gives a forbidding clause). A real assignment satisfies every clause.

The only longer-path condition is the same-end obstruction: in a real projection-ordered stock, a left-turn forward chain and a right-turn forward chain of respectively 3 and 4 edges with the same endpoints form a convex seven-gon. All strict left chain interior vertices are strictly below the chord between endpoints, all strict right chain interior vertices strictly above, so they are disjoint. Their union in convex boundary order has exactly the sum of edge counts. Hence both chains cannot exist when χ≤6.

For each color d and length m∈{3,4}, define possible edges at chain step t by requiring the edge have *some* rank option in the interval [t,4−m+t] for the relevant forward-increasing rank (i or 5−j). This is legitimate because every actual m-edge chain of that color has integer ranks strictly increasing in 1..4, whose t-th rank must lie in that interval. It is not a requirement to assign the chosen pair option within that interval separately; the global rank comparisons already hold. We enumeratively build possible path-prefix states (first vertex, penultimate, last, length) along forward candidate orientations. States are dropped if they lack a possible continuation to a same-end pair that also admits an opposite-color 7−m candidate chain; this only weakens the Boolean propagation and cannot eliminate a true opposite pair. Working backward from those potential endpoints ensures every state on any such actual path survives. For the surviving states introduce flags: a forward first edge is the base, and flagged prefix plus consecutive forward edge and matching actual turn implies flag of extended path. Every final flag implies the (color,m,start,end) flag. Opposite-color same-end flags with lengths 3 and 4 are forbidden.

For an actual geometric assignment all pair/triple signs are legitimate and all flags may be assigned the truth of their corresponding actual paths within the retained possible states. Every propagation clause then holds, as do the same-end exclusions. Consequently the entire necessary rank-only Boolean formula is satisfiable for any real occupation of this label set. An independent UNSAT proof is sufficient to exclude it, regardless of whether satisfiable rank assignments would be realizable.

## Exact finite certificate

The reference builder is standard-library Python only. It generates exactly 13,189 variables and 137,541 clauses, deterministic DIMACS SHA-256

    87ff1c1a92fbffff815d0832d16fa49b6791c1d06117e3122464acc548ee1f08.

It needs no C++ gate-table generator, canonical label constraint, arc-chain DP, four-point signotope, or Grassmann-Pluecker clauses. Those stronger conditions were tested separately during discovery but are not used here.

The reference proof generator CaDiCaL 3.0.0 from Python-SAT 1.9.dev28 produced the actual UNSAT trace. The independent C++ checker (already used for the global upper's separate outer proof route) checked every added clause by reverse unit propagation, using watched literals:
- 2,698,237 raw bytes;
- SHA-256 3abe731f799bf6f0e83e3a3fe94a4a147489c27b636225af22dec2ad23d3642d;
- 104,349 total records;
- 41,016 RUP additions, 63,333 deletions, 0 RAT;
- final empty clause, exit zero.

The compressed zlib/base64 stream has 682,788 bytes, unchanged SHA-256 e135bd3a8b223e1fdad9d9c93ce46ced1e46de0973af6b81cfd01f200c0b6696. The identical stream is retained in 15 numbered text chunks; replay.py concatenates them and checks the unchanged hash. Run python replay.py for the complete independent regeneration and proof verification. This proof certifies this single concrete 27-label swap, not other swaps and not all 27-element label stocks.

