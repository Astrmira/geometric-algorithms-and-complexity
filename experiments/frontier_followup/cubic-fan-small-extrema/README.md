# A cubic fan with 5n−8 whole-axis runs; exact small alphabets

**C7.** Baseline main 5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15
and research 18a5e05618b3402153a061342248f69a5f02b56030ad1f3ed8868ddf127d8d00.
In the [four-letter catalog](../cubic-four-letter-catalog/README.md) the
longest full cubic envelopes on four labels have 12 runs. Here is an
analytic family that attains the exact abstract order-three
Davenport–Schinzel maximum on **five, six, and seven** labels.

**Theorem.** For every \(n\ge3\), there are \(n\) polynomials of
degree at most three whose strict upper envelope on the whole real
line has \(5n-8\) runs. They may have rational coefficients of
\(O(n\log(n+1))\) bits per numerator and denominator, simple
switches with only two maximizers, and strict cubic leading-term
dominance on both tails. For \(n=5,6,7\), canonical exhaustive
enumeration certifies an upper bound of \(17,22,27\) runs
respectively, even for abstract order-three Davenport–Schinzel
sequences. In all three cases the longest abstract word is unique
up to renaming and is the word built here. Hence these are the
exact whole-axis cubic maxima as well.

With \(m=n-2\), name the labels \(A,B_1,\ldots,B_m,Z\). The word is
\[
 \underbrace{A\,B_1\,A\,B_2\,A\,\cdots\,B_m\,A}_{2m+1}
 \quad
 \underbrace{B_m\,B_{m-1}\,\cdots\,B_1\,Z\,B_1\,Z\,B_2\,Z\,\cdots\,B_m\,Z}_{3m+1}.
\]
In particular the five-letter word is **ABACADADCBEBECEDE**.
Its length exceeds the maximum \(4n-4\) for a word that works at
**every** prescribed schedule; see the
[universal-time theorem](../odd-universal-envelopes/README.md).
Our switch locations are chosen by the construction. This is not
a new asymptotic extremal order or a general DS3 word
classification. The earlier [superlinear lower
bound](../../../notes/38jp_depth_two_pairs_and_real_envelopes.md)
does not follow here.

## 1. Three right-hand roots per label and the reverse sweep

Set \(b_i=2i+4,\ c_i=b_i+1\). Take \(a_1=4\), and prescribe
\(2<t_m<\cdots<t_2<3\); for example \(t_i=2+(m-i+1)/(m+1)\).
Define
\[
 q_i(x)=(1-x/a_i)(1-x/b_i)(1-x/c_i),\quad q_Z(x)=0,\quad
 H_i(x)=(1-x/b_i)(1-x/c_i).
\]
For \(i\ge2\) choose \(a_i\) by \(q_i(t_i)=q_{i-1}(t_i)\).
Explicitly, for \(\sigma_i=H_{i-1}(t_i)/H_i(t_i)\in(0,1)\),
\[
   \frac1{a_i}=\frac{\sigma_i}{a_{i-1}}+\frac{1-\sigma_i}{t_i}.
\]
Inductively \(t_i<a_i<a_{i-1}\), so all \(a_i\) lie in \((2,4]\).
For \(m=1\) no recurrence is needed.

An adjacent difference \(q_i-q_{i-1}\) has zeros at 0, \(t_i\),
and some \(u_i\in(c_{i-1},b_i)\), where the signs at the two
stated endpoints are strictly negative and positive respectively.
These zeros are distinct and simple and exhaust the cubic.
Its leading coefficient is positive. Its sign is positive on
\((0,t_i)\), negative on \((t_i,u_i)\), and positive on
\((u_i,\infty)\). This also gives
\(q'_1(0)<q'_2(0)<\cdots<q'_m(0)<0\).
For \(1\le x<a_1\), the consecutive differences order the labels
up to a unique peak: first \(B_m\), then one label down at each of
\(t_m,\ldots,t_2\), ending at \(B_1\). The active value is positive:
for \(i\ge2\) its last win is at \(t_i<a_i\), and \(B_1\) wins up to
\(a_1\). After \(a_1\) each \(q_i\) is positive exactly in its
separate \((b_i,c_i)\), and otherwise negative except at its roots.
This yields the right-hand fan when compared with \(Z\).

## 2. Separate left-hand excursions without spoiling the sweep

Let \(F(x)=x^2(x-1)\), \(s_i=q'_i(0)/2\), and choose a fixed small
positive rational \(\rho\) so \((s_i-2\rho,s_i+2\rho)\) are negative
and disjoint. Use
\[
 h_i=\rho^2-s_i^2,\qquad p_A=0,\quad p_Z=F-\varepsilon,\quad
 p_i=F+\varepsilon(q_i-1)+\varepsilon^2h_i.
\]
The leading coefficient of each \(p_i\) is positive for small
\(\varepsilon>0\), and strictly below that of \(p_Z\).
At \(x=\varepsilon u\), \(p_i(\varepsilon u)/\varepsilon^2
=\rho^2-(u-s_i)^2+O(\varepsilon)\) on fixed bounded intervals.
Each \(p_i\) has two simple left roots close to
\(\varepsilon(s_i\pm\rho)\) and a simple right root close to 1,
by sign bracketing. These exhaust the degree. Its left positive
interval is disjoint from all other such intervals, and \(p_Z<0\)
for \(x\le1\). This proves the left word.

On the right,
\[
 (p_i-p_Z)/\varepsilon=q_i+\varepsilon h_i,\qquad
 (p_i-p_{i-1})/\varepsilon=q_i-q_{i-1}+\varepsilon(h_i-h_{i-1}).
\]
Both differences preserve their three roots in disjoint small
neighborhoods of the limiting roots. Keep the strict order
conditions used above: \(t_i<a_i<a_{i-1}\), decreasing \(t_i\),
and separated excursion intervals. Around 1, \(B_m\) dominates
\(Z\) and all other \(B_i\) by the signs of adjacent differences.
It overtakes \(A\) at its simple right zero. Beyond a fixed small
neighborhood of 1, \(Z>0\) and removes \(A\). The right-hand
sign proof then applies with the nearby switch times. There
are simple changes and no unrequested maximum ties.

The base parameters have \(O(\log(n+1))\) bits. The affine
recursion for \(1/a_i\) uses \(O(n)\) rational factors of this
height; clearing denominators in its product-and-sum expansion
gives \(O(n\log(n+1))\) bits. The \(q_i\), offsets and bracket
widths are then computed by a bounded number of operations per
candidate width, followed by minima. Each bracket test in
**check.py** is the sign of a fixed-degree polynomial in \(\varepsilon\)
whose coefficients have this bit height. Its first nonzero term
dominates for an appropriately small dyadic
\(\varepsilon=2^{-O(n\log(n+1))}\). This gives the rational height
claim. The checker uses exact sign bracketing through 80 labels
and gives an explicit five-label instance at \(\varepsilon=2^{-13}\).

## 3. Equal spacing cannot realize this fan for any n≥5

By affine change of variable, use switches at \(1,2,\ldots,5m+1\).
Fix \(p_A=0\), set \(D=3m+1\), and write \(R(x)=p_Z(x+D)\).
Each \(p_i\) has its two prescribed zeros at \(2i-1,2i\), and
equals \(p_Z\) at \(2i-1+D,2i+D\). Thus it is uniquely determined
by \(R\), with the following explicit interpolation formula,
where \(y=t-D\):
\[
 \begin{split}
 S_i(t)&=D(D^2-1)p_i(t)\\
 &=(t-2i+1)(t-2i)\left[
  (2i-y)(D+1)R(2i-1)+(y-2i+1)(D-1)R(2i)\right].
 \end{split}
\]
Use four additional switch equalities:
\[
 \begin{array}{ll}
 S_1(D)-D(D^2-1)R(0)=0, & (D+1)R(2m-1)-(D-2)R(2m)=0,\\
 S_2(D-1)-S_1(D-1)=0, & S_3(D-2)-S_2(D-2)=0 .
 \end{array}
\]
The first is the first tie with \(Z\); the second is the
extra zero of \(p_m\) at \(2m+1\) in simplified form. The last two
are the last two reverse sweeps and exist for \(m\ge3\).
In the four coefficients of \(R\) in ascending powers, the
determinant is
\[
19440m(m-1)(m-2)
 (540m^4-55089m^3+206748m^2-218260m+61568).
\]
The identity is checked by 13 exact evaluations since every
entry has degree at most three in \(m\), and the determinant
has degree at most 12. The quartic has no zero modulo 17
(check all 17 residues), so the determinant is nonzero for every
integer \(m\ge3\). Consequently \(R=0\) and all \(p_i=0\).
Thus the displayed fan word does not admit an equally spaced
schedule for any \(n\ge5\), even with isolated ties. Indeed the
failure holds in an open neighborhood of the equally spaced
schedule by full column rank of its switch-evaluation matrix.
## 4. Exact abstract maxima and dependent schedules

The upper bound at small alphabets is an exhaustive finite
argument. Normalize labels in order of first appearance. The
standalone code **exhaust.cpp** starts empty, appending any
existing nonneighbor or the next unused label. It stores the
projected run count and last label for every pair. Appending
changes only those pair records, and a count reaching five is
exactly the forbidden order-three alternation. It terminates:
all internal gaps between successive copies of any one symbol
use disjoint sets of other symbols (else there is an \(ABABA\)),
so that symbol appears at most \(n\) times. Every canonical
admissible word is reached exactly once. For \(n=5,6,7\) this
visits 17,978, 880,641 and 59,509,312 prefixes, respectively,
giving the stated unique extremal words.

The distinguished construction is coefficient-stable. The
switch graph has two \(A,B_i\) edges and two \(Z,B_i\) edges per
\(i\), plus one more \(A,B_m\) and one more \(Z,B_1\). The
reverse sweep contributes one edge for each consecutive inner
pair. For \(m\ge2\), the \(4m+2\) anchor switches together with
any one reverse switch form a sparse basis of size
\(4m+3=4(n-1)-1\) in the
[generic switch matroid](../cubic-switch-matroid/README.md).
For a vertex subset with both anchors and \(k\) inner vertices
the basis contains at most \(4k+3\) edges. With one anchor
it contains at most \(2k+2\) (at most 3 for \(k=1\)); without
anchors it contains at most one. These are the requisite
subset bounds. The fan therefore has generic switch-schedule
dimension \(4n-5\) and codimension \(n-4\) in its space of
ordered lists, for \(n\ge4\). The normalized generating
coefficients are generically recoverable from those basis
times by linear algebra. Each omitted reverse edge is a
distinct pair with no basis root, so the generic labelled
algebraic completion degree is \(3^{n-4}\) by the
switch-matroid theorem; other real algebraic completions need
not respect the winner inequalities.

**Reproduction:** run **python -B check.py** and diff against
**CHECK.txt**. Compile **exhaust.cpp** with **c++ -O3** and run
it with input 5, 6, and 7 to reproduce the exact prefix counts,
unique extremal words and maxima. These are independently
reproducible exact checks, not formal verification or a
literature-priority claim. For the distinct model of
partially defined segments see
[Wiernik–Sharir](https://doi.org/10.1007/BF02187894).

