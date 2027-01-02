# Exact chord-only free-label encoding: 754,488 clauses at 27 inner labels

This is a further projection-equivalent compression of the already half-size block SAT formula (manifest ab0dff29535ec0197e0933943f7ac38b4f613697cf7a66003a72334319163f52), using the new exact geometric theory of outer chord types (manifest 6f15cce65fc35873ef5382dbf822ae5979185fff6c403e9f9086fb0369866441). We replace the 26 one-hot signed ray-type variables per point by nine true nonadjacent chord-side bits, use the exact two-chord mask permission and one-way chord crossing rule in place of the finite pair compatibility table, and replace the large guarded triangle-mask table by four coordinate threshold bits and monotonicity. All projected geometric signs and original boundary bits have exactly the same joint feasible assignments for every n, under existential auxiliaries. The prior type variable value is recovered uniquely from a point's nine chord bits. The current n27 formula has 21,202 variables and 754,488 clauses, versus the original 37,825 and 2,458,970. Every real opposite-gate avoiding stock is still included, and every satisfying assignment still defines the genuine abstract uniform acyclic rank-three avoiding order type from the previous theorem (manifest 8d70a450b959a02ead829d34dffdd2086a05e725e71955b7ac66b17ae749fd9f). No stretchability or free n27 SAT/UNSAT result is asserted here.

## 1. A point's chord bits exactly replace its ray type

For H0,...,H5 counterclockwise use the nine variable nonadjacent chord signs in lex order:

  (0,2),(0,3),(0,4),(1,3),(1,4),(1,5),(2,4),(2,5),(3,5).

All adjacent cyclic hull-edge signs are fixed positive in their cyclic orientation (so (0,5) in lex order is negative). For any point p the alternating chord sign C_p(a,b)=chi(H_a,H_b,p) is now directly a positive-bit literal or its negation, or an adjacent constant. Require each fixed pivot a's cyclic H-ray signs C_p(a,a+1),...,C_p(a,a+5) to be a positive prefix then a negative suffix: encode each later-positive=>earlier-positive implication. Constant folding and duplicate removal give twelve binary constraints. By the general one-center theorem these signs admit EXACTLY the universal ray types, and each type is identified uniquely by its chord table. (The generator may emit some duplicate binary row clauses, which are harmless.) Hence the old 26 one-hot type selection can be removed completely. The independent exhaustive check of all 512 nine-bit strings confirms exact equality to the old 26-type set as full sign tables.

## 2. Two chord inequalities and sign-change clauses encode the exact two-center relation

For an oriented forward pair i<j with mask (a,b) and right H arc from H_(a+1) to H_b, the new theorem shows its individual ray type at each endpoint u permits this mask exactly when

    C_u(a,(b+1) mod 6)<0  AND  C_u(a+1,b)>0.

These are precisely two chord literals (sometimes one is an adjacent true constant; all sides in the seven masks have length>=2). For each endpoint add these implications guarded by the pair mask. This replaces the old individual type-mask permission table.

Encode the pair mask by its original one-hot indicator variables together with four threshold bits:

    A1=[a>=1], A2=[a>=2], B4=[b>=4], B5=[b>=5].

The seven masks have distinct threshold codes. The clause requiring at least one mask and each mask implying its four correct bits suffice for one-hotness: two different selected masks would require contradictory values of one bit. Thus the old O(7^2) pairwise exclusions are unnecessary and removed. No threshold assignment lacking a valid selected mask satisfies these implications and the at-least-one mask clause.

The Boolean right-H memberships (for this forward pair) are consequently the following simple literals in those four bits and constants:

   R0=false, R1=not A1, R2=not A2, R3=true, R4=B4, R5=B5.

For every variable chord (H_c,H_d) with c<d let x=C_i(c,d)>0 and y=C_j(c,d)>0 be the two positive sign bits. The general pair theorem says exactly:

    if x=0,y=1 then R_c=false,R_d=true;
    if x=1,y=0 then R_c=true,R_d=false.

Equal signs impose no additional condition; fixed adjacent chord signs always agree. Encode these two implications by four clauses of width at most three, namely (x or not y or not R_c), (x or not y or R_d), (not x or y or R_c), (not x or y or not R_d). This is the precise physical chord sign monotonicity along the oriented pair. It is sufficient for the local pair, not merely necessary, together with the two individual mask permissions: the new theorem identifies it with nested normalized two-list shuffles and explicitly realizes every such pair on a common rational outer circle. In particular for the six-vertex seven-mask table it yields exactly the same 712 tuples. The generator asserts this equality against the legacy finite table; the independent check separately compares all 4,732 type-pair/mask rows and 182 individual type-mask rows. Nothing is inferred about simultaneous realization of more than two centers from that local sufficiency. For equivalence of global SAT formulas we need only identity of the two local predicates, which is exact.

## 3. Mask-coordinate order bits replace the guarded triangle table

For any increasing triple i<j<k let s be its cup/cap sign. The old triangle table requires coordinatewise comparability of the two consecutive forward masks, the third (ik) coordinatewise between them, sign determined by the consecutive pair mask order when distinct, and the forced cup/cap sign for monochromatic mixed masks. Equivalently the three masks in order (ij,ik,jk) must be coordinatewise nondecreasing if s is cup and nonincreasing if s is cap, with the same forced mixed monochromatic sign. To see both directions, if the old two consecutive masks coincide then the middle one coincides by betweenness; otherwise their coordinatewise strict order fixes the sign and hence chooses the monotonic direction. Conversely either monotonic direction makes the consecutive masks comparable and the middle between, and if the consecutive masks differ the allowed sign is necessarily the required one. The case all three masks equal retains exactly the old forced-sign rule for mixed masks and free sign for balanced masks.

Coordinatewise comparisons of a,b are exactly bitwise comparisons of the four threshold bits (using the known legal seven codes). For each of the four bit positions impose the two direction-conditional monotonic steps along (ij,ik,jk). With bit values u,m,w, the four clauses are (not s or not u or m), (not s or not m or w), (s or not w or m), (s or not m or u), with s=true denoting cup. Then keep the four mixed-monochromatic sign guards from the original table (one per mixed mask, guarded by consecutive pair mask indicators). These twenty short clauses per triple are rigorously equivalent to the whole original table. This saves hundreds of thousands of clauses across the free n27 formula. The exact checker compares all 7^3*2=686 mask/sign assignments; all 136 allowed packets match before even imposing any local type compatibility.

The unchanged four-inner signotope requirement (at most one sign switch on its ordered list of four triple signs) can be encoded by forbidding every alternating length-three subsequence instead of each failing four-bit pattern: more than one switch iff some three-subsequence alternates. This gives the same eight forbidden constraints, now width3 even when the skipped entry is not fixed. The checker compares all 16 binary four-packets exactly. These are equivalences, not a replacement of the earlier full abstract acyclic rank3 proof.

## 4. Remaining constraints and equivalence

Leave untouched the previous half-size formula's static mixed-long-axis ranks, balanced transfers, original boundary bits, six exact single-switch arc constraints and inner opposing-chain flags. The old type selection yields exactly one set of nine chord bits and vice versa; old mask selections yield exactly the corresponding four bit codes, unique by the implications and at least-one clause. The local constraints above are all equivalent under these translations. All other clauses depend only on the old selected masks/inner signs and their additional rank/path variables, so they have identical satisfiability for projected signs and original boundary values. This establishes exact projection equivalence to the preceding half-size model, and transitively the original uncompressed model. For a SAT certificate, reconstruct every actual ray type by lookup of nine signs and recover the full original sign table; the analyze.py decoder does just this. For an UNSAT proof, the stronger geometric necessity carries over unchanged via the equivalence. There is no claim a SAT answer supplies physical coordinates or that an UNSAT proof has been found.

## 5. Deterministic generation and exact fixed-stock test

The final free n27 input stages are:

  pair types/chord bits: 4,105 variables, 28,054 clauses;
  triangle threshold and signotope: 7,030 variables, 226,954 clauses;
  compressed block schedule: 10,486 variables, 464,878 clauses;
  six switch arcs: 19,798 variables, 557,226 clauses;
  inner chains: 21,202 variables, 754,488 clauses.

Compared with 2,458,970 original clauses this is 1,704,482 fewer (over two-thirds). Auxiliary threshold and chord bits are not original path labels, and the new formula remains fully free forward-labelled. Representation size is not itself a complexity or solving-time theorem. We record the exact regenerated CNF SHA rather than require storing large temporary DIMACS files.

The same actual 26-inner GP positive control from the original encoding is retained. We fix the 325 exact actual pair masks, 2600 exact inner triple signs, and 234 exact chord signs according to the physical points. Direct exact geometry verifies 32 total points, 4960 GP triples and true maximum convexity6. The final formula for this fixed control has 19,642 variables and 654,835 clauses. CaDiCaL195 returns SAT with zero conflicts and zero decisions, and its complete Boolean assignment is preserved. Independent standard-library verification evaluates every regenerated clause against that model.

Run `python check.py && python verify_fixed.py`; the first checks local exact domain/table/triangle equivalences (no solver needed), the second checks all manifest hashes, true geometry, both deterministic CNFs and every fixed-positive clause. `--existing` reuses already generated CNFs when available. `solve.py` is optional future solving code, and `analyze.py` interprets a satisfying assignment as an abstract chirotope, not a realization. The manifest contains neither a claimed free n27 solution nor any claim that its solver currently terminated. All proofs of formula equivalence are independent of the finite positive test.
