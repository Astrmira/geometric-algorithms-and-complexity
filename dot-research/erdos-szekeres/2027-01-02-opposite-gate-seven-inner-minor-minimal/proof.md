# Second exact determinant-circuit split: a fully deletion-minimal 13-label opposite-gate obstruction

**Theorem.** There exists an acyclic uniform rank-three abstract order type on thirteen labels, having exactly six hull vertices and seven interior vertices, with the forward interior order separated by opposite gates H0,H3, and containing no abstract convex seven, that is nonrealizable but every proper restriction of which is physically realizable. Explicit integer coordinates certify all thirteen single-label deletions, each with twelve points. Its nonstretchability certificate is not a new unconstrained final-polynomial search: it retains every unit row of the previous twelve-label 31-row certificate through a second label split, and adds exactly two unit ratio-transfer inequalities, giving 33 rows, all unit multiplicities (66 determinant factors on each side).

This closes the next finite depth of the local-to-global obstruction hierarchy. Combined with earlier results, a 29→31→33 unit-row circuit chain certifies the five-, six-, and seven-interior split-linked nonrealizable abstract stocks. The fully minor-minimal examples at six and seven interior labels are explicitly linked by that second split. The old five-interior ancestor used in the first split is entry 0 of the earlier five-inner bank, not the separate proven fully minimal entry 9. All earlier frozen results remain unchanged. No arbitrarily long hierarchy is asserted for the fixed avoiding-seven class, which has a finite size bound; minimality at deeper levels still requires proof.

## 1. Data and exact abstract geometry

The three candidates in warm-outer-found.json have complete lexicographic lists of signs on the C(13,3)=286 sorted triples, with labels 0,...,5 the hull and 6,...,12 the interior. Entry 1 is the fully deletion-minimal example of the theorem. Entry 0 is a comparison example with every single-label deletion except label 1 actually realized; the latter has a separate exact nonrealizability certificate. Entry 2 has every single-label deletion except label 1 actually realized; no conclusion about the omitted deletion is asserted for that entry. All three are in particular inclusion-minimal with respect to deleting interior labels while retaining the six hull labels.

For each whole sign table the standard-library checker verifies all 13*C(12,4)=6,435 rank-three Grassmann–Plücker sign packets, all C(13,4)=715 acyclicity four-circuit signs, the exact directed hull edges (0,1),(1,2),(2,3),(3,4),(4,5),(5,0), and signs chi(0,a,b)=+1, chi(3,a,b)=−1 for every 6<=a<b<=12. In every one of the C(13,7)=1,716 seven-subsets an interior label is in an abstract triangle of three others, so the rank-three circuit criterion excludes an abstract convex seven. These are genuine abstract AOT properties, not assertions of coordinates for the nonrealizable full stock.

Each table also has a stored packed complete Boolean model of the earlier full192-guard seven-inner necessary formula, 19,503 clauses and 5,177 variables. Every clause is directly checked, the determinants agree with the full semantic chord/mask/inner signs, and every four-interior subset directly avoids every one of the 192 previous guard cubes. This supplementary Boolean linkage is independent of the physical theorem and does not claim a free n27 result.

## 2. Exact second compositional circuit lift

Use the already proved general integer ratio-transfer transshipment criterion (manifest 1c3b7bea7844c421c799b57b6661531334769dfea13e88bade1fed5a503f2277). The parent sign table is extension-signs.json (twelve labels), and its 31 entirely unit-weight strict comparisons are in lift-circuit-result.json. This parent is the fully minor-minimal six-interior example proven by manifest deaab2119ad61532644bf6c0cc7029356524a36167089127ff4b61e28c7f6282.

The new split replaces old label v=8 by A=8 and B=9, shifts every later label by one, and leaves every old retained-label triple sign unchanged. Each child certificate assigns every one of the parent’s 31 rows to its single unchanged or allowed endpoint-substituted strict comparison without multiplicity scaling. The checker verifies that the exact projection of each new row is the corresponding old row, that each old row occurs once, and both parent and child term signs force the chosen larger product strictly to exceed the smaller product. For each five-label GP row this follows because the unique minority-sign absolute term is the sum of the other two strictly positive terms.

The remaining A-layer imbalance is exactly

  D_(0,5) = −1;  D_(3,5) = +1;
  D_(4,12) = −1; D_(7,12) = +1.

The B-layer imbalance is opposite. The two new strict ratio comparisons are directed edges

  (0,5) → (3,5),  (4,12) → (7,12),

where each means R_e>R_f for R_e=|[e,A]/[e,B]|. Both are genuine strict GP comparisons with each side containing one determinant from each A/B layer and projecting to identical parent determinant products. The exact integer exponent flow cancels the above residual, all other layers already balanced. Thus the 33 actual new GP rows multiply into a positive determinant product strictly greater than itself, proving nonrealizability. The checker directly verifies the 31-row parent certificate, every inherited row, the two ratio transfers, complete A/B balance, and total child equality of 66 determinant factors on each side. This constructive second lift demonstrates that the mechanism can iterate on an actually fully minimal extension, not merely produce unrelated abstract final polynomials. The general criterion does not itself guarantee future minimality or avoiding-seven scope.

## 3. Actual proper deletion coordinates

Entry 1 explicitly realizes every deletion d=0,...,12 using twelve integer planar points listed in the surviving original label order. The checker tests all C(12,3)=220 determinant signs for each of these thirteen true stocks (2,860 strictly signed integer tests). Their minimum signed actual determinant values are

  0:89040; 1:186885; 2:62000; 3:35200; 4:50229; 5:2298;
  6:368000; 7:184649; 8:57000; 9:38580; 10:46493;
  11:108000; 12:221420.

All are strictly positive. Every proper subset of the thirteen-label stock is contained in some such deletion restriction and hence realizable by restricting its actual coordinate witness. Together with §2 this proves inclusion-minimal nonrealizability.

Entry 0 realizes exactly the listed twelve deletions, all except label 1. In targeted2-outer-check.json a separate exact certificate for the remaining outer deletion proves it itself nonrealizable (128 strict GP rows, 89,272 determinant factors each side). This restriction is not the six-hull gate class; the proof is simply the general exact strict product criterion, with its sign table checked to equal the correct deletion restriction. Thus entry 0 is genuinely not globally deletion-minimal; its seven-inner deletion-minimality remains exact. Entry 2 has the twelve explicitly realized deletions; failed numerical searches or lack of a product certificate for label 1 do not establish either outcome. Its scope is limited accordingly.

Across the three cases the independent replay checks 37 true twelve-point deletion stocks and 8,140 strictly positive signed integer determinants. No shared geometric hull coordinates across deletion stocks are required.

## 4. Discovery and reproduction

The earlier general circuit-lift theorem suggested the targeted search. Rather than sampling unrestricted GP tables, fix all retained signs of the certified parent, and for each old strict row enforce exactly the endpoint minority-term condition. It is expressible by Boolean parity: each of the two comparisons of minority sign against the other signs is a product parity of at most four determinant signs; their conjunction gives row validity. Each parent row must be valid at A or B, and each endpoint alone must fail at least one parent row (necessary for a fully deletion-minimal extension, since if all old rows were valid on that endpoint its deletion type would already have the inherited nonrealizability certificate). An exact rational allocation LP with old-row masses and transfer edges proposes the lifted circuit. Here 33 all-unit rows were recovered, with only two transfer edges.

Actual deletion geometry was searched separately. One outer deletion of the ultimately fully minimal case was not found by repeated random numerical starts. We reused the other already realized deletion stocks, removed the desired outer point, initialized the formerly omitted point by halfplane LP, then jointly warm-started the strict orientation inequalities. That gave the integer deletion stock with minimum signed determinant 186885. A numerical failure alone was never used as an inference; the frozen exact integer checks are the proof.

Run `python verify13.py` using standard-library Python in this directory. It checks the parent/child exact split structure, both strict product certificates, all abstract axioms/hull/gate/no-seven conditions, all Boolean model clauses and guards, all 37 actual deletion stocks, and the explicit nonrealizable outer restriction. The optional targeted_lift7_exactparity.py and warm_outer.py retain discovery provenance and refer to other scratch inputs; they are not required by the independent proof. The previous 192-quartet theorem and compiler (manifests 129a10255b8280ea5f5221b187c01872af8e3d7c88c2aeb9836137fd32c682e0 and 0761e7ebca17723e8b04863ec976e8c15757df71ae8f16b71ae238f92f86cf62) are needed only for the Boolean linkage, not the exact geometric nonrealizability and proper-deletion assertions.
