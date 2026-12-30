# Seven centrally symmetric pairs already force a safe five, and six do not

## Theorem

For any fourteen distinct labels \(\{\pm u_1,\ldots,\pm u_7\}\subset\mathbb R^4\) there are five labels containing no exact strict affine halfspace triple. Consequently **every sixteen-label stock in \(\mathbb R^4\) containing fourteen centrally symmetric labels has an unsigned safe five, regardless of the other two labels**. Select the five from the fourteen-label substock; any exact triple trace on the larger stock would restrict to that same exact triple on the fourteen. Neither equal column lengths nor full rank nor genericity is required. A translated center is harmless.

This strengthens the earlier eight-pair result. For an inscribed antipodal stock on \(S^3\), every defined stereographic projection inherits the ordinary three-point ball omission. Seven pairs is the sharp universal pair threshold for safe five (in this exact centrally symmetric affine-cap class, and also in its inscribed-stereographic ordinary-ball class): an explicit true **six-pair twelve-label** rational inscribed stock and a rational projection pole have no safe five. The six-pair result is about twelve labels, not about arbitrary extensions to sixteen; it does not solve unrestricted H16.

## Generic reduction and sign types

Perturb the seven directions while preserving their antipodes, if necessary, so that every four direction columns are independent. This loses no counterexample: finitely many strict witnessing scores for all five-subsets persist under sufficiently small paired perturbation, and all four-minor zero loci are proper algebraic conditions.

We use exactly the elementary rank-four sign-type reduction described here. For every common two-index tuple \(A\) and four other distinct indices \(a,b,c,d\), the three signed products
\[
 \Delta(Aab)\Delta(Acd),\quad -\Delta(Aac)\Delta(Abd),\quad
 \Delta(Aad)\Delta(Abc)
\]
sum to zero, by the two-dimensional determinant identity in the quotient by the common two-column span. Thus their signs are not all equal. Starting from a positive four-column basis, extend by enumerating all signs of the four-minors containing the new direction and retain precisely the sign assignments satisfying these necessary conditions. Previous equivalent prefixes can be relabeled, their columns sign switched, and their common determinant orientation reversed, and those operations extend to the new column. All these operations preserve the antipodal cap problem.

For an \(n\)-direction sign table \(\chi\), \(n\ge5\), set \(B=(0,1,2,3)\), \(o=\chi(B)\), \(t_0=1\), \(t_j=o\chi(1,2,3,j)\) for \(j\ge4\), and \(t_i=o t_4\chi((B\setminus i)\cup\{4\})\) for \(i=1,2,3\). All minors in these equations are sorted. A sign switch on column \(i\) of sign \(t_i\), and common sign \(o\prod_{i\in B}t_i\), normalize these basis and replacement minors to positive signs. Permutations act alternately on determinants. Explicitly enumerating permutations and renormalizing partitions all surviving normalized candidates into covered sign classes. Independent packed truth-table enumeration verifies the three levels (raw extensions, normalized candidates, representative classes): \((16,1,1),(120,60,1),(908,454,11)\) for \(n=5,6,7\). Every true seven-column geometry has an equivalent prefix in this list; overcounting unrealizable sign tables is permitted. This is a standalone coverage proof, not an appeal to an external oriented-matroid catalogue.

## Necessary cap and determinant-weight constraints

A strict triple cap cannot contain an opposite pair: a positive score on both makes the affine constant positive, so at least one of each of all seven pairs is positive. Any strict cap of three distinct group labels with signs \(s_i\) has an entirely excluded pair, so the constant term is negative. Normalize it to minus one, giving \(c\cdot (s_i u_i)>1\) for selected directions and \(|c\cdot u_j|<1\) for outside groups.

For each five-direction circuit \(K=(i_0<\cdots<i_4)\), coefficients
\[
 \lambda_{i_j}=(-1)^j\det U_{K\setminus i_j}
\]
give \(U\lambda=0\). If the selected signs of a candidate triple agree with those nonzero coefficients on its intersection (up to common reversal), the triple cannot be a true cap when selected coefficient absolute mass is at least the outside coefficient absolute mass. Indeed the dot product of the relation with the normalized score vector would be strictly positive.

Write \(H(K,E)\) for the Boolean event that the absolute coefficients of the two labels of \(E\subset K\) sum to strictly more than half the circuit's total mass. Two disjoint pairs cannot both be heavy. If a true cap triple matches the circuit signs on its intersection:
- for a three-label intersection, the complementary two-label pair must be heavy;
- for a two-label intersection, the intersecting pair must not be heavy.

Zero circuit coefficients off \(K\) cause no condition; equality at half is excluded by the strict cap inequality itself. The complete necessary clauses, for a fixed representative of the seven-direction sign classes, use 490 variables: 210 heavy bits on 21 circuits (ten per circuit) and 280 signed triple variables (eight sign choices on each of 35 group triples). Under a hypothetical absence of any safe five, all \(\binom{14}{5}=2002\) five-subsets must contain a true triple; add these positive covering clauses. Add each disjoint-heavy incompatibility and each applicable signed-kernel implication, now with the fixed representative's determinant signs. These relax actual geometry by allowing independent weight tables in distinct circuits.

Ten of eleven classes become contradictory with these clauses alone. In the remaining class (the third, sign mask 544742527 in the recorded increasing four-subset order), the relaxation is genuinely satisfiable. The verifier reconstructs its supplied abstract cap set with the least required heavy assignment and checks each local clause. It is not claimed as a true geometric counterexample.

The useful strengthening is that all circuit weights are shared determinant values \(w_I=|\Delta(I)|>0\) indexed by the same 35 four-subsets. For a fixed heavy bit \(H(K,E)\), define the integer row
\[
 a(K,E)\cdot w=\sum_{i\in E}w_{K\setminus i}-\sum_{i\in K\setminus E}w_{K\setminus i}.
\]
If the bit is true this row is strictly positive; otherwise it is nonpositive. By common positive scaling we may require every positive weight to be at least one and every true-heavy row to be at least one. This is possible for every actual finite configuration because the claimed positive rows and the weights are finitely many strictly positive numbers. Thus the necessary linear inequalities are:
\[
 w_I\ge1,\quad a(K,E)w\ge1\text{ if true},\quad -a(K,E)w\ge0\text{ if false}.
\]

The supplied three additional clauses are exact linear dual contradictions of six specified heavy-bit choices each. Every certificate is a nonnegative integer combination of these rows whose left-hand coefficient vector is identically zero and whose right-hand side is strictly positive. The independent verifier reconstructs every row from its literal (or a weight-positivity index), checks its coefficient sums are exactly zero, and checks right side respectively 6, 6, and 3. Negating the assigned heavy-bit literals gives the corresponding necessary blocking clause. All three are valid without any norm or equal-length assumption. Only one is needed in the final contradiction core for the third class. No algebraic determinant magnitude relations or approximate LP result is assumed.

## Finite proof and independent replay

The complete data includes all eleven contradiction cores and LRAT traces. The independent standard-library verifier first reconstructs the eleven sign classes by the packed exact sign-extension and permutation/gauge coverage, without trusting the original search or a catalogue. For each branch, it reconstructs all allowed cover, disjoint-heavy and kernel clauses directly from the geometric meanings, and the three common-weight clauses from the exact dual certificates. Every core clause is checked for membership among those necessary constraints. It then verifies every inference as reverse unit propagation (RUP): temporarily assume the negation of the proposed clause, check that each used active antecedent is unit or conflicting, derive conflict before accepting the new clause, and check that an empty clause is ultimately derived. It checks deletion references as well. There is no third-party solver or LP dependency in the replay.

All eleven cores and traces pass: 11,358 core clauses (1,453 cover, 1,960 disjoint-heavy, 7,944 signed-kernel and one exact common-weight clause), 1,570 RUP additions, 52,967 used hints and 162,050 literal inspections. The exact duals have 7, 7 and 6 positive terms, respectively. Hence all true generic counterexamples are impossible, and the initial perturbation argument handles nongeneric stocks.

## Sharp actual six-pair witness, including ordinary balls

The attached input specifies twelve distinct integer labels on a common radius sphere in \(\mathbb R^4\), in six exact antipodal pairs and general linear position. Its unsigned catalogue has 94 true triple traces. Each of its 792 five-subsets contains one of these triples (no safe five). The verifier independently cross-checks all 220 possible triples by exact signed-kernel circuit enumeration (six five-direction circuits) and by a separate direct affine halfspace power enumeration. The latter enumerates both cofactor orientations of every rank-four subset of the affine rows. For any proposed trace, the sum of its weakly admissible extreme-ray coefficients can make every label strictly signed if and only if every label receives a strict compatible sign on some such ray; the underlying cone is pointed as the full rows span. The bitwise union test therefore gives all strict traces, including degeneracy, not merely weak ones.

For the north pole the actual ordinary-ball catalogue has 87 triples and five safe fives, so that one pole does not certify sharpness for ordinary balls. The additional specified **rational alternate pole** does: its 88 true ordinary-ball triples cover all 792 five-subsets. This has two independent exact controls. First enumerate the thirteen affine score rows (twelve labels plus the excluded alternate pole) to require a minus score at the pole. Second apply the rational Householder reflection mapping the alternate unit pole \(q/d\) to north. In homogeneous integer form, use \(v=q-de_4\) and
\[
 X=(v\cdot v)x-2v(v\cdot x)
\]
for every original sphere point \(x\); all new points have common radius \(D'=D(v\cdot v)\), with original radius \(D\). The pole is mapped exactly to north, as checked by the verifier. Its stereographic points have rational coordinates \(X_{1:3}/(D'-X_4)\). Enumerate ordinary ball scores using rows
\[
 ((D'-X_4)X_1,(D'-X_4)X_2,(D'-X_4)X_3,-\|X_{1:3}\|^2,(D'-X_4)^2),
\]
and an additional excluded row \((0,0,0,-1,0)\) forcing a strictly positive quadratic coefficient. These equations multiply the true physical score rows by a positive squared denominator. The verified two catalogues agree exactly, and all 792 five-subsets have an actual triple. This is a genuine twelve-point ordinary-ball example from six inscribed antipodal pairs. It is not a statement about extending that stock by arbitrary extra points.

## Running the self-contained data

Restore \(\texttt{cert.json.gz}\) next to \(\texttt{verify.py}\); run \(\texttt{python3 verify.py}\) with assertions enabled. The program uses only the Python standard library. It rechecks the complete sign-class coverage, the earlier abstract relaxation control, three exact common-weight duals, all core clauses and RUP proofs, the literal six-pair stock and both physical ordinary-ball catalogues. No previous packet, external catalogue, SAT solver, numerical LP, or network access is needed. See the exact checked output in \(\texttt{replay.txt}\).
