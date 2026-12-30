# Sharp common-inflection cubic envelope and a variable-shift reuse obstruction

## 1. Exact whole-axis run maximum

Let \(m\ge1\). Consider a bank of m real polynomials of degree at most three for which, after a common affine change of the time coordinate and subtraction of one common polynomial, all have the form
\[
p_i(t)=a_i t^3+c_i t+d_i.
\]
Equivalently, all nontrivial differences have no quadratic coefficient in a common time coordinate. The strict upper envelope on the full real line has at most \(3m-2\) runs, and this is attained by rational banks for each m. A run here is even allowed to mean a maximal interval with a unique strict winner, counting splits at isolated top ties. In the generic case this is the usual compressed strict winner word. This is a new restricted cubic coefficient family; general cubics can have superlinear envelopes.

### 1.1 Separation between the two half axes

First assume distinct generic polynomials with simple switches and a unique strict winner at zero. Each pair difference has at most two sign-changing roots on the positive half-axis and also at most two on the negative half-axis. Indeed three distinct positive roots, or three distinct negative roots, cannot have zero sum in a cubic lacking its quadratic term. In degree below three the difference is affine at most. Thus the compressed winner word on either open half-axis is a Davenport–Schinzel word of order two (no \(ABAB\)).

Say label B is *nested* on a half-axis when there are three strict sample times with winner pattern ABA for some A≠B, all on that half-axis. In the positive case the pair difference \(p_A-p_B\) has two positive sign-changing roots and a third negative root (their sum is zero). Its value is positive after the two positive roots, hence its leading coefficient is positive. Its constant coefficient is also positive, by the product of its three roots. Consequently
\[
 a_A>a_B,\quad d_A>d_B.
\]
On the negative half-axis an enclosing label C likewise satisfies
\[
 a_C<a_B,\quad d_C>d_B:
\]
the signs are positive before the two negative roots, and the third root is positive.

A single label B cannot be nested on both halves. Suppose otherwise, and take strict B-win times \(s>0,-r<0\) in the respective nested appearances. Put
\(\alpha=a_A-a_B>0,\ D=d_A-d_B>0,\ u=c_B-c_A\).
The two comparisons \(p_B(s)>p_A(s),p_B(-r)>p_A(-r)\) give
\[
 u>\alpha s^2+D/s,\qquad
 u<\alpha r^2-D/r.
\]
Thus \(r^2>s^2\). On the other hand put
\(\gamma=a_B-a_C>0,E=d_C-d_B>0,v=c_C-c_B\).
Comparing B to C at the same two times gives
\[
 v<\gamma s^2-E/s,\qquad
 v>\gamma r^2+E/r,
\]
so \(s^2>r^2\), a contradiction. This uses actual strict win comparisons, not simply the signs at prescribed switches.

### 1.2 Counting laminar gaps

For an order-two word on m' used labels, the spans from a label's first through its last occurrence form a laminar family: proper crossing spans give ABAB or BABA. A gap between consecutive occurrences of label A is nonempty. Any label B appearing in that gap has all its occurrences there, since an occurrence outside the gap gives an alternating four-term pattern. Choose a maximal label span inside the gap. It is an immediate child of the span of A in the laminar forest. Different gaps select distinct such children, since each child has one parent and occurs in exactly one gap of that parent. Hence the number of repeat occurrences beyond first occurrences is at most the number of nonroot (nested) labels on that half-axis.

Let m_+,m_- count the used labels on the two halves. By Section 1.1 each label can be nested on at most one half, and the unique largest-intercept label is never nested on either half (an enclosing label would have still larger intercept). Thus the total of the two half-word lengths is at most \(m_++m_-+(m-1)\le3m-1\). The unique winner at zero appears on both adjacent half tails, composing a single interval across zero, not two. The whole-axis count is therefore at most \(3m-2\).

### 1.3 Literal strict intervals and nongeneric ties

The same upper bound applies even if an isolated top tangency splits one label into two consecutive strict-winner intervals. First combine identical polynomials into one representative; a label with any identical copy never wins strictly in the original bank. Combining duplicates can only add strict intervals between samples of original strict runs, not join two original strict intervals that were separated by a nontrivial top tie of distinct polynomials.

For the resulting distinct bank choose one strict sample in each of its finitely many strict intervals. Between consecutive samples with the same label A, either some other polynomial is strictly above A somewhere, or A is weakly maximal throughout and ties some distinct label B at an intervening point t0. In the latter case \(q=p_A-p_B\) has a local minimum zero at t0. Since it is a nonzero polynomial with no quadratic coefficient, this implies \(t_0\ne0\) and \(q''(t_0)=6(a_A-a_B)t_0>0\): an even-multiplicity zero of degree at most three has precise multiplicity two, and cannot occur at zero in this family. Perturb the whole bank by
\[
 p_i(t)\longmapsto p_i(t)-\eta a_i t
\]
for sufficiently small positive \(\eta\). At every such tie this makes \(p_A-p_B<0\), while preserving every prior strict sample and every chosen intervening point with another polynomial strictly above A by finite continuity. A further sufficiently small generic perturbation inside the depressed family preserves these inequalities while removing exceptional roots, triple contacts, and intercept ties. At the chosen intervening points the winner now differs from A. Thus the compressed generic word has at least as many runs as the original literal count. Applying the already proved bound concludes this case. All perturbations stay in the same common-inflection family.

### 1.4 Sharp rational construction

Take A(t)=0, \(r_i=4i\) for i=1,...,m-1, and put
\[
 B_i(t)=-\delta_i(t-r_i)^2(t+2r_i)+1/4.
\]
These all have zero quadratic term. Choose positive integers \(\delta_i\ge1\) recursively large enough that \(B_i(-s_i)>\max(0,B_j(-s_i):j<i)\), where \(s_i=2r_i+1\). This is possible because \(B_i(-s_i)=\delta_i(s_i+r_i)^2+1/4\). Every later B_j has negative value at that same time, since \(s_i<2r_j\). The negative samples \(-s_{m-1},\ldots,-s_1,0\) therefore have strict winners \(B_{m-1},\ldots,B_1,A\).

On the nonnegative half-axis, outside \((r_i-1/4,r_i+1/4)\) one has \((t-r_i)^2(t+2r_i)\ge r_i/8\ge1/2\), and so \(B_i<0\). At \(r_i\), B_i=1/4, all other B_j are negative, and A=0. The separated positive centers and any points between their small windows produce strict sample word \(AB_1AB_2A\cdots B_{m-1}A\) with \(2m-1\) runs. Combining with the negative samples gives \(3m-2\) strict runs. The upper theorem proves exactness on the entire axis, including absence of any hidden additional strict intervals.

## 2. Consequence for shared finite-difference correction with arbitrary owner shifts

A natural attempt to reuse donor polynomials in many shifted run intervals is to give each owner p_i its own positive shift \(h_i>0\) but require
\[
p_i(t)-p_i(t-h_i)=A t^2+B t+C_i
\]
with the nonconstant coefficients A,B shared (the differing constants C_i can be absorbed into offsets). This is more flexible than common time translation or affine-difference owner banks.

Write \(p_i=a_i t^3+b_i t^2+c_i t+d_i\). If A=0, since \(h_i>0\), the cubic coefficient \(a_i\) is zero in every owner. These are just quadratics and have at most \(2m-1\) strict winner runs (including isolated-tie resolution by tiny coefficient perturbation). If A≠0, the exact coefficient identities
\[
 3a_i h_i=A,\qquad 2b_i h_i-3a_i h_i^2=B
\]
imply \(b_i=A/2+(3B/(2A))a_i\). Subtract the common quadratic \((A/2)t^2\) and change time by \(t=x-B/(2A)\). All owners are depressed cubics in x, so the sharp upper bound is \(3m-2\). This does not require the shifts to be bounded or equal.

The latter bound is sharp even under this shared-difference condition. Add the same polynomial \(-t^3-t^2/2\) to every polynomial of Section 1.4, including the base owner A. All leading coefficients \(a_i\) are now strictly negative and all quadratic coefficients are \(-1/2\). With \(h_i=-1/(3a_i)>0\), the finite differences are exactly \(-t^2+C_i\), as checked directly. Adding the common polynomial preserves every winner.

If n arbitrary cubic donors are inserted, the already proved independent donor-hole law (c7-cubic-donor-two-hole-law/proof.md) bounds the surviving strict owner intervals by \(3m-2+2n\), or \(2m-1+2n\) in the A=0 case. This is a methodology obstruction for one shared correction fiber, not a universal solution of equal-width pairing. The common-inflection theorem itself is independent of that older donor lemma.

For a bank consisting entirely of m owners in one such fiber, any equal-width marked pairs with disjoint closed spans have at most \(\lfloor(3m-3)/2\rfloor\) members (or \(m-1\) in the quadratic case). Indeed neither infinite tail run is markable, and in a generic envelope no adjacent old runs can both be marked: the earlier shifted endpoint d strictly exceeds its old exit, which equals the next old entry. Hence at least one unmarked old run is between marked old runs. The same bound holds with ties or duplicates: combine identical polynomials as above. In each positive gap between old marked intervals, and on each far tail, select a strict sample after combining duplicates. Such samples exist away from finitely many real roots of distinct-pair differences. They belong to unmarked strict intervals separate from the marked intervals; the latter remain strict because a marked label has no identical copy. If an isolated tie splits two same-label intervals, Section 1.3's perturbation preserves their distinction. Thus a generic perturbed old bank has at least \(2M+1\) runs for M original marks, and the sharp old run bound applies. No equal-width condition beyond disjointness and forward overlap is necessary in this count; nor does it assert that the upper mark count is attained.

## 3. Independent exact controls

The accompanying check.py constructs sharp rational banks with m=2,3,5,8,12,20 and all strictly positive sample witnesses. It factors every nonzero pair difference over Q, isolates the distinct real roots by exact rational intervals, refining until different algebraic root intervals are disjoint, and evaluates the entire bank at one exact rational point in every complementary interval. Pair-factor incidence detects isolated top tangencies in addition to genuine winner changes. The resulting complete whole-axis word length is exactly \(3m-2\) in all six banks. The shifted common-correction identity is independently evaluated at four rational times per owner.

Three genuine tangency banks (m=4,8,12) use zero instead of 1/4 above, creating m-1 isolated positive top ties. An exact common perturbation \(-2^{-32} a_i t\) removes every isolated tie and verifies the raw run count only increases to the sharp bound. Nine random rational depressed banks test the same exact root and winner procedure. The proof does not depend on finite tests.
