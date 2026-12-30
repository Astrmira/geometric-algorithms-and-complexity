# C7: local discrete norm evenness forces bounded-period leading data and linear envelopes for every set of constants

This is a discrete, all-old-constants result. It does not assume
that the leading coefficient stock lies on one polynomial or
algebraic curve of bounded degree. A very small local norm
symmetry hypothesis forces it to split into a bounded number
of special translate families.

## 1. Theorem

Let the distinct leading cubic coefficients form an arithmetic
progression, and write the cubics after subtracting a common
cubic and positive rescaling as

\[
p_i(x)=i x^3+B_i x^2+C_i x+D_i,\qquad 0\le i<N.
\]

The \(D_i\)'s are completely arbitrary real constants.
For a comparison of labels \(i,j\), denote its monic
centered root norm by

\[
\nu_{ij}=
\frac23\left(\frac{B_j-B_i}{j-i}\right)^2
-2\frac{C_j-C_i}{j-i}.
\]

Suppose for every valid centered index and radius
\(h=1,2,3,4\) the two symmetric colors have equal
centered norms:

\[
\boxed{\nu_{i,i-h}=\nu_{i,i+h}}.
\]

Then the entire real-axis strict upper envelope
has \(O(N)\) runs, with an absolute constant
independent of all coefficients. In particular
the original C7 marked-pair count is \(O(N)\)
for **all** old constants and offsets under
this hypothesis.

More precisely the leading stock splits into
at most eight arithmetic residue classes, each
with quadratic \(B\) and cubic \(C\) in the
leading index and satisfying the special
translated-quartic relation of the preceding
leading-curve theorem (or both affine).
The second-difference sequence of \(B_i\)
is periodic with period at most six or
eight, as specified below.

Only the symmetric norm comparisons at
distances one through four are required.
Neither arbitrary-distance norm symmetry
nor generic old constants is assumed.

## 2. Convert symmetric norm equalities to block variances

Set

\[
x_i=B_{i+1}-B_i,\qquad y_i=C_{i+1}-C_i
\quad(0\le i\le N-2),
\]
\[
d_i=x_{i+1}-x_i\quad(0\le i\le N-3).
\]

Equality of the two displayed norms at
distance \(h\) is equivalent to

\[
C_{i+h}-2C_i+C_{i-h}
=\frac{(B_{i+h}-B_i)^2-(B_i-B_{i-h})^2}{3h}.
\]

At \(h=1\) this gives
\(y_i-y_{i-1}=(x_i^2-x_{i-1}^2)/3\).
Consequently there is one constant \(\gamma\)
with

\[
y_i=x_i^2/3+\gamma
\]

throughout the finite stock.
Substitution into every other centered
norm equality shows that it is equivalent
to equality of the following block variance
quantities for the forward and backward
length-\(h\) blocks of the \(x\)'s:

\[
h\sum x_j^2-(\sum x_j)^2
=\sum_{r<s}(x_r-x_s)^2.
\]

The identity on the right is elementary.
The \(\gamma\) terms canceled because both
blocks have length \(h\).
Thus the problem reduces to equalities
of small consecutive block variances of
one arbitrary real sequence.

## 3. Exact finite periodicity of the second differences

For \(h=2\), the block variance is a
single squared difference. At every
valid center \(2\le i\le N-3\),

\[
d_i^2=d_{i-2}^2 .
\]

Thus the magnitudes of the even
\(d\)'s and odd \(d\)'s are respectively
fixed real numbers \(a,b\ge0\).

For \(h=3\), the forward block's
successive differences are \(d_i,d_{i+1}\);
its variance is
\[
d_i^2+d_{i+1}^2+(d_i+d_{i+1})^2
=2(d_i^2+d_{i+1}^2+d_i d_{i+1}).
\]
The backward block starts at \(i-3\).
The parity magnitude identity cancels
the first two squares in the variance
comparison, leaving
\[
d_i d_{i+1}=d_{i-3}d_{i-2},
\qquad 3\le i\le N-4 .
\]

### Both parity magnitudes nonzero

Let \(e_i=\operatorname{sign}d_i\).
The signs of \(d_i d_{i+1}\), i.e.
\(e_i e_{i+1}\), have period three on
their entire finite index range
\(0,\ldots,N-4\).
For every \(j\) with \(j+6\le N-3\),

\[
e_{j+6}/e_j
=\prod_{\ell=j}^{j+5}(e_\ell e_{\ell+1})
=1,
\]

because this is the square of a product
of three consecutive signs in that
period-three product sequence.
Their magnitudes have period two.
Therefore \(d_{j+6}=d_j\) for every
such valid \(j\). This is exact
periodicity with period six on the
finite second-difference range; no
assumption about nonexistent endpoints
is involved.

One can additionally reduce this
period to two on long chains using
\(h=4\), though the theorem only
needs the six-period bound.
Write \(p_i=d_i d_{i+1}\), of period
three, and consider a valid radius-four
center. Its forward variance is
\(3d_i^2+4d_{i+1}^2+3d_{i+2}^2
+4p_i+4p_{i+1}+2d_i d_{i+2}\).
The backward variance uses \(i-4\).
After magnitude and product-period
substitution their equality reads

\[
(p_{i+1}-p_{i+2})
\left(2+\frac{p_i}{d_{i+1}^2}\right)=0 .
\]

For centers \(i\) and \(i+3\) the
products \(p\) agree but the parity
magnitudes in the denominator exchange.
The second factor cannot vanish for
both (it would require both
\(a=2b\) and \(b=2a\)).
When \(N\ge14\), the valid radius-four
center range \(4,\ldots,N-5\)
contains six consecutive indices,
hence such a pair of centers for
each residue modulo three.
All three \(p\) products are then
equal. Therefore \(d\) has period
two in this case. For shorter chains
the period-six bound already proved
suffices.

### Exactly one parity magnitude nonzero

Let \(r=0\) or \(1\) be the nonzero
parity, and write
\(q_k=d_{r+2k}\) on its valid finite
range. Every \(|q_k|\) is the same
positive number. The other parity
is exactly zero.

Use only radius-four centers
\(i\) of the nonzero parity.
The forward four \(x\)-values,
after removing a common additive
constant, are

\[
0,\ A,\ A,\ A+B,\qquad A=d_i,\ B=d_{i+2}.
\]

Their block variance is
\(3A^2+3B^2+2AB\).
The backward block has the same
form with \(d_{i-4},d_{i-2}\).
The magnitude terms cancel, so

\[
d_i d_{i+2}=d_{i-4}d_{i-2}.
\]

In subsequence notation this is
\(q_k q_{k+1}=q_{k-2}q_{k-1}\)
for every \(k\ge2\) with \(q_{k+1}\)
in range. These are exactly valid
radius-four centers: \(i=r+2k\)
then satisfies \(i\ge4\) and
\(i+2\le N-3\), equivalently
\(i\le N-5\). There is no missing
endpoint case in the recurrence.

Hence the signs of consecutive
products in the nonzero subsequence
have period two on their finite
range. For any valid \(q_{k+4}\),
the product of four consecutive
product signs is the square of
two signs, so
\(\operatorname{sign}q_{k+4}
=\operatorname{sign}q_k\).
Magnitudes agree, giving exact
period four in the nonzero
subsequence and period eight
in the whole \(d\) sequence,
including its zero parity.

### Both magnitudes zero, and short chains

If both \(a,b\) vanish, the \(d\)'s
are all zero, the \(x\)'s are
constant, and \(y=x^2/3+\gamma\)
is also constant. Thus both
\(B_i,C_i\) are affine.

For \(N<10\) the theorem follows
directly from the at most three
roots per distinct cubic difference:
at most \(1+3\binom N2=O(N)\)
strict-run pieces with an absolute
constant on these bounded sizes.
For \(N\ge10\) the second-difference
range has at least eight entries.
The proved finite period-six or
period-eight relation means that
the whole actual range is precisely
the prefix of repetition of its
first six or eight entries,
respectively. It can therefore be
extended periodically to larger
indices without changing any
actual datum. We use this extension
only to identify the actual residue
polynomials; we do not assume or
need further variance equalities
outside the given finite stock.

## 4. Integrate the periodic second differences

Let \(p\in\{6,8\}\) be the chosen
period (or \(p=1\) for the affine
case). Extend \(d_i\) periodically
as above, and extend \(x_i,B_i\)
by their recurrence and \(C_i\)
by \(y_i=x_i^2/3+\gamma\).
The extended sequences equal all
original values in their finite
ranges.

Put \(\delta=p^{-1}\sum_{r=0}^{p-1}d_r\).
Summing \(d_i\) gives

\[
x_i=\delta i+u_{i\bmod p}
\]

with periodic \(u\).
Let \(\bar u\) be its mean and
\(r_i=u_i-\bar u\) its mean-zero
periodic residual.
A further sum gives

\[
B_i=\frac{\delta}{2}i^2+
(\bar u-\delta/2)i+b_{i\bmod p}
\]

for suitable residue constants
\(b_{i\bmod p}\).
In particular the quadratic and
linear coefficients of these
residue polynomials are common:
\(u_B=\delta/2,\ v_B=\bar u-\delta/2\).

The identity for the other
difference sequence gives

\[
C_i=C_0+\frac{\delta^2}3\sum_{j<i}j^2+
\frac{2\delta}3\sum_{j<i}j u_j+
\frac13\sum_{j<i}u_j^2+\gamma i.
\]

On any fixed residue of \(i\) modulo \(p\),
\(\sum_{j<i}j r_j\) is affine in \(i\).
Indeed write \(i=pq+r\). A complete
period block \(j=pk+\ell\) contributes
\(\sum_{\ell=0}^{p-1}\ell r_\ell\)
independently of \(k\), since
\(\sum_\ell r_\ell=0\).
The final partial block contributes
\(pq\sum_{\ell<r}r_\ell+
\sum_{\ell<r}\ell r_\ell\), affine in \(q\).
Likewise \(\sum_{j<i}u_j^2\) is affine
on every residue.

It follows that on each residue \(C_i\)
is cubic in \(i\), with cubic coefficient
\(\delta^2/9\) and quadratic coefficient
\(-\delta^2/6+\delta\bar u/3\).
These are precisely

\[
\frac{4u_B^2}{9},\qquad
\frac{2u_B v_B}{3},
\]

respectively. Its linear and constant
coefficients may depend on the residue.

Thus every residue class is a leading
family

\[
B(i)=u_B i^2+v_B i+w_r,\quad
C(i)=\tfrac{4u_B^2}{9}i^3+
\tfrac{2u_Bv_B}{3}i^2+m_r i+n_r,
\]

which is the previous globally-even
quartic translate family (or the
affine case \(u_B=0\)).
The arbitrary residue choices of the
linear coefficient \(m_r\) correspond
to the freely permitted \(\gamma\) in
that theorem.

## 5. Envelope count for all constants

For a nonzero \(u_B\), the previous exact
translate identity expresses the cubics of
a fixed residue class as horizontal
translates of one fixed quartic, plus
arbitrary label constants and a common
polynomial within that residue.
The fixed polynomial translate lemma gives
\(O(n_r)\) strict upper-envelope length on
its \(n_r\) labels, uniformly in all
coefficients. For \(u_B=0\) both leading
functions are affine in \(i\) on that
residue and the envelope is also \(O(n_r)\).

Overlay the strict winner-piece endpoints
of the at most \(p\le8\) residue
envelopes. There are \(O(N)\) open
overlay intervals. On each, the full
envelope is the maximum of at most
eight fixed cubic candidates. Their
pair differences have at most three
roots each, so this introduces only
an absolute constant number of further
pieces per interval (counting isolated
tie splits if needed).
Consequently the entire global word
is \(O(N)\) for all \(D_i\).
Every mark uses an old strict run,
so the mark count has the same linear
upper order regardless of its offsets.

An arbitrary arithmetic progression
of distinct real leading values reduces
to \(A_i=i\) by subtracting a common
cubic and positive rescaling of all
scores (reorder the labels if needed).
The normalized comparison norm and
all strict runs are unchanged by
that operation. This gives the stated
arithmetic-leading theorem.

## 6. Exact native controls

The checker enumerates 4,225 finite
second-difference stocks of length
ten (12 cubic labels), with every
choice of parity magnitudes from
0, 1, 2 and all sign patterns of the
nonzero entries. It checks the
block-variance identities for each
valid radius.
193 stocks pass radii two and three;
49 pass all needed radii through
four; 144 of the former fail radius
four. This includes the zero-parity
case where radius three alone gives
no product-sign restriction.

For every accepted stock, it checks
the exact finite predicted period,
integrates \(x,B,C\), directly
rechecks all 1,372 original
centered-norm equalities, extends
the period and verifies 2,265
residue coefficient identities.
There are 16 both-nonzero-parity
stocks (period-six bound, with
actual shorter periods in these
controls), 32 one-zero-parity stocks
(period-eight bound), and the allzero
stock. Period-eight patterns really
occur, including the nonzero parity
subsequence \(1,1,-1,-1\) repeated;
there are 16 accepted minimal
period-eight patterns under the
long-cycle replay. Ordinary
nonconstant period-two and
period-four patterns also occur.

A second control takes explicit
nontrivial signed periodic patterns,
including both nonzero parity
magnitudes and the genuine
period-eight zero-parity patterns,
at longer stock sizes with
arbitrary independently chosen
rational vertical constants.
It verifies the original norm
condition directly and computes
the entire literal cubic word
by exact disjoint rational pair
root intervals and rational
winner samples. It records the
full \(B_i,C_i,D_i\) tables,
global words and all residue
winner-run lengths. This confirms
the natural structured families
are physical cubic envelopes,
not only variance sequences.

The proof is independent of the
finite enumeration and the
periodic test examples.
