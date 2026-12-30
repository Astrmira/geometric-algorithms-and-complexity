# Every order-3 Davenport–Schinzel word on at most five letters is a strict sampled cubic word

**Finite exact theorem (weak/sample realization, not literal whole-axis word).** Let W be a finite word on at most five distinct labels, with no equal adjacent labels and no alternating subsequence ABABA on any distinct pair. There exist real polynomials p_A of degree at most three and strictly increasing real sample times t_1<...<t_|W| such that p_{W_i}(t_i)>p_A(t_i) for every A≠W_i. The times and coefficients may all be rational. The converse holds for any number of letters, since four strict alternating differences force four distinct roots of a nonzero cubic.

The theorem allows additional envelope intervals between the sample times and on both tails. It is the weak realization problem of Aviran and Onn, *Momentopes, the Complexity of Vector Partitioning, and Davenport–Schinzel Sequences*, Discrete & Computational Geometry 27 (2002), 409–417, DOI 10.1007/s00454-001-0069-0, with moment-curve dimension d=4, restricted to five labels. It is NOT the stronger question of prescribing every sample time or realizing the literal full envelope word. In particular, our previously proved literal whole-axis obstruction ABCDBDAEACED is a subsequence of a realized length-17 word, so that obstruction does not disprove weak realization.

## 1. Finite reduction and completeness

Rename labels canonically in order of first appearance. If there are fewer than five labels, append one unused label at a time to obtain a valid DS3 word on exactly five labels. New labels appear once and therefore cannot create a forbidden alternation.

Call a five-label DS3 word insertion-maximal if no insertion of an existing label in any gap, including either end, preserves the DS3 conditions and the adjacent-distinct property. Every five-label DS3 word extends to an insertion-maximal one: each valid insertion increases length, and the length is bounded. Indeed, each adjacent transition is associated with an unordered label pair and induces a distinct transition in that pair's binary projection. Each pair projection has at most three transitions, giving the elementary bound |W|≤1+3 binom(5,2)=31. The canonical first-appearance relabeling after insertions preserves validity and realizability. If all insertion-maximal words have strict sampled cubic realizations, discard the unrequested sample times (and any unused polynomials) to obtain one for the initial word.

The complete enumeration is executable in check.py. Starting from A, append any already-used letter, or the one canonical next unused letter. Reject the child if its last two symbols agree or any binary projection has more than four runs. All prefixes of a DS3 word are DS3, so this depth-first tree contains every canonical valid word, uniquely. Record words using five labels. Test every gap and every one of the five labels by the full same DS3 predicate to identify insertion-maximal words. No search heuristic or numerical decision is used for completeness.

There are 17,421 canonical valid words on exactly five letters and 167 insertion-maximal ones. The insertion-maximal counts by length 13,14,15,16,17 are respectively 8,37,72,49,1. No larger or smaller maximal word occurs in the complete tree.

## 2. Exact witness certificate

The three files witness-1.json, witness-2.json, witness-3.json hold one bank for every maximal word. In every file D=10^9. A witness consists of integer sample numerators T_i and five integer four-coefficient vectors C_A. The polynomial and time are

p_A(t)=(C_{A,0}+C_{A,1}t+C_{A,2}t^2+C_{A,3}t^3)/D,   t_i=T_i/D.

The exact integer numerator of p_A(t_i) over common denominator D^4 is

((C_{A,3} T_i + C_{A,2} D)T_i+C_{A,1}D^2)T_i+C_{A,0}D^3.

The checker re-enumerates the entire DS3 tree from scratch, checks that the witness keys are precisely the maximal set (with no duplicates), checks strict increasing grid times and four coefficient integers per label, then checks every required winning inequality by this integer numerator. All 2,503 sample rows and 10,012 comparisons are strictly correct. Minimum integer gap = 1469681000000000000000000000000000 (>0); hence the minimum actual gap is this number divided by 10^36. The witness search used floating linear programming only to propose candidates; the theorem is entirely finite exact replay and does not depend on the search solver, numerical tolerance, or its termination.

Run: python3 check.py witness-1.json witness-2.json witness-3.json
Uses only Python standard library. Positive witnesses suffice because every legal word extends to one of these; no unknown geometric feasibility test remains for ≤5 symbols.

## 3. Scope

This closes the weak/sample DS3 realization question on ≤5 labels. It does not classify exact whole-axis words, establish the weak problem for ≥6 labels, or improve the general marked equal-width bound. Arbitrary extra sample winners are allowed; they need not occur on the literal envelope at the omitted sample times. A lower-envelope formulation follows by negating all polynomials. If actual degree exactly three is desired, add one common cubic with leading coefficient avoiding the finitely many cancellations.

The all-5 enumeration and all concrete strict rational witness signs have been independently rechecked in Python from the saved certificates after candidate discovery.