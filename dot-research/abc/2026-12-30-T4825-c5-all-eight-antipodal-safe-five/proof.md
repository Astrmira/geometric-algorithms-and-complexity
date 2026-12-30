# Every centrally symmetric sixteen-point stock in R4 admits an unsigned safe five

## Theorem and boundary

Let \(Y=\{\pm u_i:1\le i\le8\}\subset\mathbb R^4\) have sixteen distinct labels. There exist five labels containing no triple that is the exact set of positive labels of an affine score, with all other labels strictly negative. Thus a transversal of the exact three-point affine halfspace traces has size at most eleven. No assumption of inscribedness, generic position, equal lengths, or full rank is needed in the conclusion.

In particular, for any such stock on a sphere centered at the symmetry center, every defined stereographic projection of its sixteen labels into \(\mathbb R^3\) has a safe five for exact ordinary ball traces. A ball trace pulls back to an affine cap on that sphere, by the inverse projection formula with positive denominator away from the pole. Closed finite ball traces may be made strict by slightly enlarging the radius, preserving all excluded labels. The same conclusion applies to arbitrary translations of the symmetric stock, since affine scores are translation invariant. This is a genuine arbitrary centrally symmetric class, but does not prove the unrestricted sixteen-point sphere/ball problem.

## Geometric constraints

It suffices to consider the open linear general-position case in which every four of the eight direction columns are independent. If a degenerate counterexample contained a strict cap triple in every five-subset, choose one witnessing affine score for each of the finitely many five-subsets. All those strict inequalities survive some sufficiently small perturbation in the eight independent directions while keeping their antipodes paired. Such perturbations can achieve linear general position: each forbidden four-determinant vanishing is a proper algebraic condition. Distinctness also persists.

A strict cap of size three cannot contain an antipodal pair. In fact an affine positive-side score on both \(u_i,-u_i\) would have strictly positive constant term, forcing at least one positive label from each of all eight pairs. For three distinct selected groups \(T\subset[8]\) and signs \(s_i\in\{-1,1\}\), the signed-kernel obstruction is that no strict cap of those three labels exists if
\[
 \lambda\ne0,\quad \sum_i\lambda_i u_i=0,\quad
 s_i\lambda_i\ge0\ (i\in T),\quad
 \sum_{i\in T}|\lambda_i|\ge\sum_{i\notin T}|\lambda_i|.
\]
To see the necessity of avoiding this obstruction, the entirely unselected antipodal pairs force the affine constant term of a strict cap score to be negative. Normalize it to minus one. The selected scores then satisfy \(c\cdot(s_i u_i)>1\), the unselected full pairs satisfy \(|c\cdot u_j|<1\), and taking the scalar product of the asserted dependence with \(c\) contradicts the final inequality. The opposite selected labels are automatically excluded. This implication alone suffices for the finite proof.

Let \(K=(i_0<\cdots<i_4)\) be any five of the eight direction indices. Its dependence coefficients are, up to common scaling,
\[
 \lambda_{i_j}=(-1)^j\det U_{K\setminus i_j},
\]
where all are nonzero in the generic case, and coefficients off \(K\) vanish. Call a pair \(E\subset K\) heavy when \(2\sum_{i\in E}|\lambda_i|>\sum_{i\in K}|\lambda_i|\). Two disjoint heavy pairs are impossible (their sums would exceed the total). If a true cap triple has its selected signs matching this circuit on its intersection with \(K\), after either common sign choice, then:
- if the intersection has size three, the complementary pair of \(K\) must be heavy;
- if it has size two, this intersecting pair must not be heavy.

Both assertions follow directly by avoiding the signed-kernel obstruction above; the first is strict even if some actual pair weights tie at exactly half. We make no other restriction on weights. In particular independent heavy-pair graphs for different circuits need not be consistent with a global set of positive determinants in the finite relaxation.

## Reduction to eleven prefix sign types

For a sorted four-index set \(I\), let \(\chi(I)=\operatorname{sgn}\det U_I\). A permutation of indices acts with the alternating permutation sign. Independent reversal \(u_i\mapsto-u_i\) just exchanges labels in an antipodal pair, so does not change the desired property; it multiplies signs of minors containing \(i\) by minus one. Common reversal of every determinant sign can be implemented by ambient reflection, also preserving the cap property.

Here is an explicit normalizing gauge (for at least five directions). Write \(B=(0,1,2,3)\), \(o=\chi(B)\), choose \(t_0=1\), and choose
\[
 t_j=o\chi(1,2,3,j)\ (j\ge4),\qquad
 t_i=o t_4 \chi(B\setminus i\ \cup\{4\})\ (i=1,2,3).
\]
All sets in these equations are in increasing order. Applying the column switches and common orientation \(g=o\prod_{i\in B}t_i\) gives the new sign \(g\chi(I)\prod_{i\in I}t_i\). Direct substitution gives positive sign on \(B\), all \((1,2,3,j)\), and all three \((B\setminus i)\cup\{4\}\). For each normalized sign table we use explicitly evaluated permutations followed by the same gauge to cover equivalent tables. No assumption about real realizability of every enumerated table is required.

For necessity of the enumerated sign conditions, on any common two-index set \(A\) and four distinct additional indices \(a,b,c,d\), the three determinant products
\[
 \Delta(Aab)\Delta(Acd),\quad
 -\Delta(Aac)\Delta(Abd),\quad
 \Delta(Aad)\Delta(Abc)
\]
sum to zero, using the alternating order shown. This is the elementary two-dimensional determinant identity after quotienting by the span of the common two independent columns. All products are nonzero in general position. In particular their three signs cannot be all positive or all negative. We use only these necessary sign conditions, not any claim of completeness as a geometric realizability characterization.

Starting from the single positive four-direction basis, extend one direction at a time by assigning independent signs to **all** new four-minors containing the new direction, and discard precisely assignments violating one of the above sign conditions. To cover every possible true sign table it suffices inductively to extend the chosen representatives of the previous level: any actual prefix is equivalent to one of those representatives, and its permutation/switches/common orientation extend to the newly added direction without restriction. Normalize every surviving extension. The verifier has an independently implemented packed truth-table enumeration, with one bit position for every assignment of signs of the new minors, and applies each three-term sign exclusion pointwise on this packed bank. The largest bank has \(2^{20}\) bits (only 20 new four-minors when extending six to seven). It does not use SAT or trust a catalogue. It then independently checks the recorded permutation-and-gauge orbits of the normalized candidates, checks disjointness, and checks their union covers every surviving normalized extension.

The exact independently reproduced counts are:

| Directions | Surviving raw extensions of earlier representatives | Normalized extension tables | Covered sign classes |
|---:|---:|---:|---:|
| 5 | 16 | 1 | 1 |
| 6 | 120 | 60 | 1 |
| 7 | 908 | 454 | 11 |

Thus every possible genuine eight-direction table, by permuting and switching its first seven labels and changing global orientation, has prefix among these eleven explicit tables. The last direction can additionally be switched to give \(\chi(1,2,3,7)>0\), without changing the first-seven determinants. Importantly, the final contradiction cores do not even need the three-term sign conditions involving the eighth direction: its new minor signs can be relaxed to arbitrary bits after the chosen prefix and gauge.

## Finite necessary-condition contradiction

Assume every 5-label subset contains an actual strict cap triple. Consider the Boolean variables:
- one determinant-sign bit for each of the 70 four-subsets of the eight directions;
- one heavy-pair bit for each of the ten pairs of each of the 56 five-direction circuits, 560 bits;
- one actual cap-triple bit for each of the eight sign choices on each of the 56 triples of distinct groups, 448 bits.

There are 1,078 variables. Every actual counterexample satisfies the following clauses:
1. for each of the 4,368 five-subsets of the sixteen signed labels, the disjunction of its distinct-group cap-triple bits must hold;
2. for each circuit and two disjoint pairs, their heavy bits cannot both hold (840 clauses);
3. for each selected triple and each circuit meeting its groups in two or three labels, and each orientation in which signs match, the cap bit implies the appropriate heavy or nonheavy conclusion proved above. The implication is expanded as a clause using the two or three individual four-minor signs as its condition (35,840 clauses);
4. the five gauge units on the basis and \((1,2,3,j)\), \(4\le j\le7\), and the 35 corresponding determinant-sign units identifying the chosen representative prefix.

This uses no metric or order assumptions on other minors, and allows many abstract assignments outside geometry. A SAT search also included 6,720 three-term Grassmann--Pluecker sign clauses, but **none of them appears in any final contradiction core**. The independent verifier checks that zero such clauses are used, so the eighth-direction sign constraints are not necessary for the proof.

The data includes eleven explicit unsatisfiable cores and reverse unit propagation (LRAT) proof traces. The independent verifier reconstructs every allowed constraint directly from the above meanings, not from the original solver's full CNF, validates membership of each core clause or its correct prefix unit, and ensures there are no additional constraint types, no missing sign conditions, no unjustified unit clauses. Each LRAT inference is checked by assuming the negation of the new clause and verifying every used active antecedent is unit or conflicting, deriving a conflict before accepting that clause; deletion references must exist and each proof ends in an empty clause. These are plain RUP proofs, no SAT solver, external proof checker or theory oracle is required.

All eleven finite branches contradict the counterexample assumption. The independent replay verifies a total of 11,226 core clauses (1,299 cover, 1,634 disjoint-heavy, 7,908 signed-kernel, 44 gauge and 341 prefix units; zero eight-direction Pluecker clauses), 1,532 RUP additions, 69,450 used hints and 225,273 literal inspections. By the exhaustive prefix reduction this excludes every possible true generic eight-direction configuration. The opening strict-witness perturbation argument then excludes all nongeneric counterexamples as well.

## Open-neighborhood corollary for generic symmetric bases

There is also a robust nonsymmetric-neighborhood consequence, with an explicit genericity condition rather than an unconditional claim at all symmetric bases. Suppose a symmetric stock has every four directions independent, and in every five-direction circuit no subset of the five absolute coefficients has exactly half their total.

For a triple containing an antipodal pair, any nonzero weak affine score making the selected labels nonnegative and all others nonpositive would have constant term zero: the selected antipodal pair requires nonnegative constant term, the wholly outside pairs require nonpositive constant term. At least six whole outside pairs remain, whose directions span four dimensions, forcing linear coefficient zero as well. For a triple with three distinct groups the five whole outside pairs likewise force the constant term strictly negative for a nonzero weak score.

We use the exact converse of the signed-kernel implication here. The strict affine cap system after normalization is \(s_i u_i\cdot c>1\) on the selected groups and \(\pm u_j\cdot c>-1\) on each outside group. The strict linear alternative (separate the affine image of the inequalities from the open positive orthant) gives a nonnegative multiplier with zero row sum and nonnegative weighted right side exactly if the system has no strict solution. For each outside pair combine the two multipliers to their difference; the selected mass then bounds the outside absolute mass, giving the signed-kernel obstruction. The nonzero multiplier must have positive selected mass. Fix a coordinate orthant containing that kernel vector. The intersection with the kernel is a pointed polyhedral cone on which the majority difference is linear. Some extreme ray has nonnegative majority; its support is minimally dependent (otherwise two-sided perturbations in its support contradict extremality), hence is a single five-direction circuit. By the genericity assumption that majority is strict. It then contradicts even weak cap inequalities, since the weighted selected mass strictly exceeds the weighted outside mass.

Consequently every absent strict triple at this generic symmetric base is also absent weakly. For a sufficiently small *arbitrary nonsymmetric* perturbation, it remains absent: otherwise take a sequence of strict witnessing affine coefficients normalized to unit norm, take a limit, and obtain a nonzero weak score at the base. There are finitely many absent triples, so the safe five already guaranteed at the symmetric base persists throughout a neighborhood without requiring pair symmetry in that neighborhood.

The extra circuit no-half condition is open and generic, including for direction choices on a sphere: each potential mass equality, once signs are fixed, is a signed sum of the five four-minors. Holding four independent columns on the sphere fixed, the term excluding the variable fifth column is a nonzero constant, whereas all other terms are linear in that fifth column. Such an affine expression cannot vanish identically on the sphere. The finite union of these zero loci and four-minor degeneracies has empty interior. We do not assert the nonsymmetric-neighborhood corollary at all nongeneric or exactly tied symmetric bases.

## Replay

Restore `cert.json.gz` next to `verify.py`, then run `python3 verify.py` with assertions enabled. It performs independent packed sign extension coverage, permutation/gauge operations, geometric constraint reconstruction, and all eleven LRAT checks from scratch. It needs Python's standard library alone. The checked output is `replay.txt`. The lossless archive also records the exact gzip hash. The proof does not rely on the earlier fixed-mother 24-cell results or on the finite five-stock examples from the signed-kernel criterion.
