# A whole rank-four direction type admits a safe five at every positive radial scale

## Statement and scope

Take the sixteen explicit integer physical sites of the main branch's "Sixteen sites with seven holes" appendix. Let \(K=10^7\) and take their inverse stereographic unit directions in \(\mathbb R^4\):
\[
 u_i=\frac{(2KP_{i1},2KP_{i2},2KP_{i3},\|P_i\|^2-K^2)}
 {\|P_i\|^2+K^2}\quad (0\le i<16).
\]
These sixteen directions have nonzero determinants on every four-label subset. **For any sixteen direction vectors \(v_i\) with this same ordered linear rank-four sign type (all signs of sorted four-direction determinants agree), and any positive radial parameters \(t_i\), the sixteen labels \(t_iv_i\in\mathbb R^4\) admit a five-subset containing no exact strict affine halfspace triple.** The statement also holds after common affine translation of the stock, global orientation reversal, and simultaneous relabeling. Positive ray scales are completely unrestricted, and the new directions need not lie on the sphere.

In particular every inscribed sixteen-point stock in this direction type, in every defined stereographic projection, has a safe five for ordinary exact three-ball traces. One may first change the metric of any centered or shifted ellipsoid along these rays, move the points radially by arbitrary positive lengths, or apply any nonsingular linear transformation; the direction type or its common orientation reversal is unchanged. It is not necessary to remain near the original physical positions. This is an entire linear direction type, not a bounded perturbation of the affine cap sign table or a restricted finite radial sample. It does not assert the same for any unrelated linear direction type, so free H16 remains open.

A separate checked branch includes the designated seventeenth north-pole direction as an additional direction column and requires it strictly outside each requested triple. It gives an independent weaker exclusion for that particular seventeen-direction type; the stronger sixteen-direction branch above does not require a designated pole or allow its sign table to constrain the result.

## Direction circuits and exact radial cap feasibility

Write the points on positive rays as \(y_i=v_i/s_i\), \(s_i>0\). The sign of an affine score \(a\cdot y_i+\beta\) is exactly the sign of \(a\cdot v_i+\beta s_i\). For arbitrary fixed directions of rank \(d\), a desired strict affine cap sign vector \(\sigma_i\in\{-1,1\}\) with prescribed constant coefficient \(\beta\) is feasible if and only if
\[
 \beta\sum_i\lambda_i s_i>0
\]
for every nonzero real dependence \(\sum_i\lambda_i v_i=0\) whose coordinates satisfy \(\sigma_i\lambda_i\ge0\). Necessity follows by multiplying the strict scores by the absolute dependence weights and summing; the linear term is zero. For sufficiency, apply the strict linear alternative to \(\sigma_i a\cdot v_i> -\beta\sigma_i s_i\). If infeasible, separating the affine image of these inequalities from the open positive orthant yields a nonzero nonnegative multiplier with zero weighted row sum and nonnegative weighted right side. Multiplying its components by \(\sigma_i\) gives precisely the stated obstructing dependence.

It suffices to test extreme rays of the kernel in the chosen coordinate orthant: this cone is pointed and every nonzero vector is a nonnegative combination of its extreme rays. An extreme ray has minimally dependent nonzero support, since otherwise an independent kernel direction supported there could move the vector a small distance in both directions within the same orthant. Thus in rank-four linear general position the relevant rays are exactly circuits of five direction columns. If no matching circuit exists, there is no obstruction, including for a score through the origin \(\beta=0\).

For an increasing five-index set \(J=(i_0,\ldots,i_4)\), use circuit coefficients
\[
 \lambda_{i_j}=(-1)^j\det(v_{J\setminus i_j}).
\]
Their signs depend only on the direction chirotope; all are nonzero. Define the circuit's wall scalar \(w_J=\sum_{i\in J}\lambda_i s_i\). The homogeneous five-row determinant of the rows \((v_i,s_i)\) is exactly this scalar by expansion in the last column. Thus for fixed directions each such wall is *linear* in all positive reciprocals \(s_i\). For centered ellipsoid positions one additionally needs \(s_i^2=v_i^TBv_i\) with \(B\succ0\); the exclusion below deliberately does not impose this, nor even the linear compatibility of different wall scalars.

For a candidate triple \(T\), let \(A_J\) be the positive side of the circuit. It matches this triple's sign vector on \(J\) in its given orientation exactly if \(T\cap J=A_J\), and in reversed orientation exactly if \(T\cap J=J\setminus A_J\). For a genuine strict cap with \(\beta\ne0\), every matching circuit requires
\[
 \operatorname{sgn}(\beta)\,\operatorname{sgn}(w_J)=
 \begin{cases}+1 & T\cap J=A_J,\\-1&T\cap J=J\setminus A_J.\end{cases}
\]
In particular a matching zero wall makes that cap impossible regardless of nonzero constant sign. A strict cap with \(\beta=0\) cannot have a matching circuit at all; in the Boolean encoding below either of its two constant-sign bits can be chosen with no implications. If a circuit has all positive coefficients, positivity of all \(s_i\) forces its wall positive, and analogously for all negative coefficients.

## Geometry-relaxing contradiction

For each of the \(\binom{16}{5}=4368\) direction circuits introduce a bit for the sign of its wall scalar (arbitrary sign allowed if the scalar is actually zero). Introduce two Boolean bits for each of the \(\binom{16}{3}=560\) triples, indicating that it is an actual cap of the indicated constant sign (the zero-constant case can be assigned either bit as explained). There are 5,488 bits. Use only:
1. for each of the 4,368 five-label subsets, a disjunction of the twenty possible triple/constant-sign bits in that subset, encoding a hypothetical absence of any safe five;
2. for every matching direction circuit, the binary implication from a chosen triple/constant-sign bit to the required strict wall sign;
3. the unit clause for every homogeneous all-positive or all-negative kernel circuit.

For the seventeen-direction branch the same construction uses 6,188 wall bits, the same 1,120 triple bits on labels 0 through 15, and never selects label 16 (the pole). The total input clause counts were 261,076 for the stronger sixteen-direction branch and 326,979 for the seventeen-direction branch. No other identities between wall bits, no determinants' magnitudes, no Euclidean sphere geometry, no positive-definite condition, and no wall-hyperplane feasibility are assumed. In particular arbitrary abstract sign patterns that are not simultaneously realizable in any positive reciprocal vector can be retained. Every true counterexample would nonetheless satisfy these clauses by the necessary circuit implications above: pick a real affine score witness for each genuine strict triple; if its constant is zero its matching set is empty. Assign actual nonzero wall signs and arbitrary signs to zero walls. All implications for chosen triples are valid and every five has a chosen triple by assumption.

The accompanying two finite clause cores and reverse unit propagation traces contradict these necessary constraints. The mathematical verifier computes the entire four-determinant direction sign table from the displayed genuine sphere rows (the first four integer entries of their positive homogeneous representations suffice), builds each literal circuit side, and decodes every core clause. It checks covering clauses against actual five-subsets; unit clauses against all-same-sign circuits; and binary implications against the exact five-direction circuit's intersection and constant-sign parity. No completeness of a solver, unknown constraint type, realized wall assignment, or search heuristic is assumed. It then checks all LRAT inferences by reverse unit propagation: assign the negation of the proposed clause, check every used active antecedent is unit or conflicting, require a conflict before inserting the new clause, check deletion references, and verify a final empty clause. No external SAT checker is needed.

For the principal sixteen-direction branch the independent replay checks 1,820 nonzero four-direction determinants, 4,368 circuit sides, 2,199 core clauses (112 covers, 22 positive-homogeneous wall units, 2,065 direction-circuit implications), 162 RUP additions, 8,794 used hints and 24,633 literal inspections. For the separate seventeen-direction branch, the corresponding counts are 2,380 determinants, 6,188 circuits, 1,768 core clauses (90 covers, 20 homogeneous wall units, 1,658 implications), 102 RUP additions, 5,359 hints and 14,376 literal inspections. The clauses depend on the circuit supports and sign sides alone, not on their actual coefficient sizes; hence the proof applies to every genuine direction realization of this linear type. The independent ordinary cap table at both original branches has 208 distinct triples and seven safe fives. There are 233 true triple/constant-sign modes (some triples admit both signs), not 233 distinct traces.

## Quantitative directional-neighborhood corollary and direct radial controls

For the specified unit directions, let \(m\) be the minimum absolute determinant of four direction rows. It is the strictly positive rational number checked in the replay. Since these rows have norm one, \(m\le1\). Perturb each direction vector by Euclidean norm less than \(m/64\), without requiring that the new vectors are unit. For any four rows, multilinearity and Hadamard bound the determinant change by at most
\[
 4(m/64)(1+m/64)^3 < 32(m/64)<m .
\]
Thus every four-determinant sign is unchanged, regardless of how all sixteen directions are moved within these strict radius bounds. Arbitrary positive radial rescaling **after** these perturbations is allowed by the theorem. This is a direction-level robust guarantee, rather than a requirement that the final physical points be close to the original stock. The exact rational \(m\) and radius are recorded separately in the replay.

Three independent actual nonuniform radial stock controls are also checked with the full affine score cone method: their true unsigned three-cap catalogues have respectively 104, 112 and 121 distinct triples, and 1,341, 1,107 and 954 safe fives. The direct strict-trace enumeration uses both orientations of each rank-four cofactor ray in the closed signed score cone; because the full affine rows span it is pointed, and strict simultaneous feasibility is precisely when some compatible rays together give every label a strict score. Their sum then witnesses strictness. This independent power enumeration does not assume the Boolean exclusion. The controls illustrate that the actual cap catalogue can change drastically under the allowed radial transformations even though safe five is guaranteed.

## Replay

Restore \(\texttt{cert.json.gz}\) next to \(\texttt{verify.py}\) and run \(\texttt{python3 verify.py}\) with assertions enabled. The independent checker uses standard-library integer permutation determinant expansion, rational minimum-margin computation, exact direct strict cap banks, semantic clause decoding, and Boolean RUP replay. No SAT solver, catalogue or previous packet is needed. The result concerns this explicit 16-direction chirotope type and its direction-level neighborhood; unrestricted H16 remains 11 or 12.
