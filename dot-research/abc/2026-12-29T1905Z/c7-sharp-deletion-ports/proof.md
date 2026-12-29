# C7: arbitrary corner-port insertion, and sharp maximum individual deletion loss

## Constant-lift lemma

Consider a strict whole-real-axis cubic upper envelope of a finite old bank, and another cubic X lying strictly below the old roof except at finitely many contact points. Assume all contacts are either:
* a corner port at a simple old maximum switch D→E, where X=D=E and D'<X'<E'; or
* a smooth port in a uniquely winning old C run, where X=C, X'=C', and (X−C)''<0.

Assume the cubic leading coefficient of X is strictly between those of the two old eventual winners. If there are c corner ports and s smooth ports, then replacing X by X+ε, for all sufficiently small ε>0, produces a strict whole-axis bank with exactly c+2s additional runs. At each corner D E is replaced locally by D X E, and each smooth run C is split locally into C X C. The old word elsewhere is unchanged. This follows directly by local sign and derivative arguments: at each corner the two differences have strictly opposite derivative signs and cross once on opposite sides after the positive lift; at each smooth port strict concavity and the lifted positive center give exactly two simple roots; all third labels are separated by old strictness. The compact-away-from-ports gap and strict cubic tail ordering exclude any other differences reaching the maximum.

Every smooth port must be the first or last contact. Indeed if X contacts the roof at u<w<v and C uniquely wins at w, the difference X−C is nonnegative at u,v, negative immediately on either side of w, and has an even root at w. There is thus an additional root on each side, for total multiplicity ≥4, impossible for a nonzero cubic. Hence s≤2. This holds even without the derivative assumptions in the lemma, provided contacts are isolated and X lies strictly below the roof elsewhere.

In particular 2+1+1+2 is a gain-six four-port insertion. It does not require the triple-order contacts used in the 3+1+2 or 3+3 mechanisms. Several exact abstract extremal-chain transitions use this slot pattern; no claim is made that all such transitions can be realized from any chosen old bank.

## Theorem (sharp single-label deletion loss)

For every integer N≥3, the maximum deletion loss among a strict whole-axis cubic bank using N active labels, over the choice of one deleted label X, is exactly N+2. Deletion loss is original run count minus the run count in the word obtained by deleting every X and compressing consecutive equal symbols. It is not defined by recomputing the envelope after physically removing the polynomial; the latter could reveal previously invisible runs.

Upper bound in every order-three Davenport–Schinzel word: let m be the number of X occurrences. The m−1 gaps between successive X's are nonempty. Their sets of other labels are pairwise disjoint, since any label A appearing in two different gaps gives the prohibited subsequence X A X A X. Thus m≤N. Upon deleting X, duplicate old labels merge only if they bracket a single X in the original word, because no original adjacent labels agree and X's are not adjacent. Such an equal-bracket X can be only the first or last X occurrence: an interior occurrence bracketed by A, together with the earlier and later X, yields X A X A X. There are at most two merges. Hence d_X≤m+2≤N+2.

Sharp whole-axis cubic construction: set r=N−3≥0. Define the r+2 old labels
\[
 A(t)=(1-t)t^2,\qquad B_j(t)=(t-j)(j+1-t)\quad(1\le j\le r),\qquad
 C(t)=(t-r-1)(t-r-2)^2.
\]
Use X(t)=ε, with any real 0<ε<1/8. Before this lift the zero polynomial is hidden, touching the old roof exactly at 0,1,2,...,r+1,r+2. A is strictly positive on t<1 except at t=0. Each B_j is strictly positive exactly on j<t<j+1. C is strictly positive on t>r+1 except at t=r+2. Thus positive supports of distinct old labels are disjoint. The old envelope word is A B_1 ... B_r C, with simple two-label maximum switches at 1,...,r+1: here the vanishing left old label has negative derivative and the right label positive derivative. At 0 and r+2 the old maxima are unique, and touching the zero polynomial is quadratic. For r=0 the only old switch is A→C at t=1 and all these assertions still hold.

The raised X is positive and above every nonpositive old label. Each B_j has maximum 1/4>ε and two simple threshold crossings, hence contributes exactly one winner run. On t<0, A decreases from +∞ to zero and crosses ε simply once. On 0<t<1, A increases to its unique maximum 4/27 at 2/3 and then decreases to zero, crossing ε simply exactly twice. C is the reflection of A under t↦r+2−t, so contributes two runs symmetrically. No two old functions can tie at positive height. Therefore the new exact strict word is
\[
 A\,X\,A\,X\,B_1\,X\,B_2\,X\,\cdots\,B_r\,X\,C\,X\,C
\]
(with the empty B list omitted when r=0). It has 2r+7=2N+1 runs; X appears r+3=N times. Removing X and compressing yields precisely the r+2=N−1 old runs, so deletion loss is N+2.

This construction achieves the abstract individual deletion upper bound exactly with rational coefficients, e.g. ε=1/100. It also confirms that an argument seeking a uniformly bounded deletion loss for every individual label cannot be valid in the actual cubic geometry. It does not rule out a uniform bound on the minimum or average deletion loss, nor establish or refute the global C7 linear envelope conjecture.

## Controls

The independent replay checks whole-axis words by full exact root isolation for small banks; for larger banks exact threshold polynomial Sturm variations on disjoint positive intervals and exact winner comparisons at all displayed probe points certify the word, including strict switch simplicity. It independently exhausts all canonical order-three words on at most four labels to obtain the same individual maximum (N=1,2 are separate exceptions). It also checks the 2+1+1+2 port theorem on an explicit five-old-label bank with two smooth and two corner contacts (the old adjacent switches at the extreme ends have lifted positive roof values, so they are not contacts).
