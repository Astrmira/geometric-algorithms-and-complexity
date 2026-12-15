# The sharp everywhere-prescribed envelope length in odd degree

**C7.** This is a consequence of the [switch matroid and three-letter
interpolation](../cubic-switch-matroid/README.md) with a new construction
for arbitrary alphabet size and odd degree. In particular, it separates
two quantifiers even in degree three.

Use exactly $n\ge2$ distinct active labels, taking the successive strict
winners on the whole real axis. Isolated ties contribute no symbol and
consecutive duplicates are suppressed. A word is *universal in time*
if **every** strictly increasing real list of its switch abscissae can be
realized, with the coefficients allowed to depend on the list.

**Theorem.** For each odd $d\ge3$, the maximum number of runs of a
time-universal word of polynomials of degree at most $d$ is exactly
$$
                         (d+1)(n-1).
$$
The same maximum holds if one requires only a nonempty open set of
admissible lists. The lower bound uses strictly ordered tails, simple
switches and no other ties for the maximum. It has full-row-rank switch
Jacobian at **every** admissible list in the construction, not only at
generic times. Rational times of at most $B$ bits give rational
coefficients of $O_d(B+1)$ bits each.

Thus for cubics the answer is $4n-4$, in contrast with the
[superlinear length](../../../notes/38jp_depth_two_pairs_and_real_envelopes.md)
when the switch times are chosen freely by the construction. We do not
give a classification of which arbitrary words are realizable or universal.

## 1. A parameter bound

Normalize by subtracting one common polynomial and dividing by the
absolute value of one nonzero coefficient. There are at most
$(d+1)(n-1)-1$ remaining real parameters, and each switch is algebraic
over them as a root of a nonzero difference. Any open set of schedules
contains one with algebraically independent coordinates. So the number
of switches cannot exceed $(d+1)(n-1)-1$. This includes realizations
with extra ties or nonsimple switches.

## 2. Two anchors and arbitrarily interleaved excursions

Write $k=(d-1)/2$. Start with the two alternating winners $A,C$ with
$d$ switches, starting with $A$ and ending with $C$. In the **first**
run insert $k$ singleton excursions of each extra label, always separated
and flanked by $A$, in any order. In the **last** run insert one
singleton excursion of each extra label, separated and flanked by $C$,
in a possibly unrelated order. These are prescriptions of the word, not
an insertion into an existing polynomial family. For example for cubics
on four labels a word of maximum length is
$$
              A\,B\,A\,D\,A\,C\,A\,C\,D\,C\,B\,C .
$$
The number of switches is $d+(n-2)(2k+2)=(d+1)(n-1)-1$.
Even up to renaming there are at least $(k(n-2))!/(k!)^{n-2}$
such words, by fixing the right order and permuting the left multiset.

Now assign arbitrary strictly increasing times. Take $p_A=0$ and
$p_C=F=\prod_{j=1}^d(x-t_j)$, where the $t_j$ are the $d$ central
switches. For an extra label $B$, let $l_1<\cdots<l_{d-1}<t_1$ be
the endpoints of its $k$ left windows and $t_d<u<v$ the endpoints
of its right window. Define
$$
 L(x)=\prod_{j=1}^{d-1}(x-l_j),\qquad
 g(x)=\text{the affine interpolant of }F/L\text{ at }u,v,\qquad
 p_B(x)=L(x)g(x).
$$
Each label is handled independently. The issue is to show that the
interpolant produces **only** these excursions, even under extreme
clustering of the times.

## 3. Strict convexity on the right, correct sign everywhere else

For $x\ge t_d$ write
$$
 f(x)=F(x)/L(x)=(x-t_d)H(x),\qquad
 H=\prod_{j=1}^{d-1}h_j,\qquad h_j=1-\frac{t_j-l_j}{x-l_j}.
$$
All $h_j$ are positive and increasing. In differentiating $f$ twice
the terms involving a single differentiated factor have positive
coefficient
$$
 2h'_j+(x-t_d)h''_j=
 \frac{2(t_j-l_j)(t_d-l_j)}{(x-l_j)^3}>0.
$$
The remaining mixed terms are nonnegative. Thus $f$ is strictly convex,
and strictly increasing, on this half-line. Its derivative tends to
one, so the secant slope lies strictly between zero and one.

In particular $g(t_d)<f(t_d)=0$, hence $g<0$ on the entire left of
$t_d$. For $x<t_1$ we have $F<0$, and $p_B>0$ exactly inside the
designated left windows, with simple zeros at their endpoints.
On $[t_1,t_d]$ we have $L>0$, so $p_B<0\le\max(0,F)$. On the right
of $t_d$ we have $L>0$, $F>0$ and $p_B-F=L(g-f)$. Strict convexity
makes this difference positive precisely in $(u,v)$, with simple
zeros at $u,v$ and strictly negative elsewhere on that half-line.

As all designated windows are disjoint, no two extra labels ever
compete at the maximum. Every intended switch is simple and has only
two winners. The leading coefficients of the extra labels are the
secant slopes, strictly between those of $A,C$. This proves the
claimed stability. The rational bit assertion follows directly from
a bounded number (depending only on $d$) of rational operations per
coefficient. A common polynomial may be added to make all degrees
exactly $d$.

## 4. No exceptional rank drops

The switch equalities alone, after fixing $p_A=0$, force $p_C$ to be
a scalar multiple of $F$. Once that scalar is fixed, each $p_B$ is
uniquely determined by its $d-1$ left zeros and its two prescribed
values at $u,v$. These are $d+1$ distinct interpolation nodes. Hence
the full kernel consists exactly of common translations and one
scalar parameter, so the row rank equals the switch count at every
strict time list. The simple-root Jacobian differs by invertible row
scalings. The normalized realization is actually unique.

**Boundary of the claim.** In degree one a line has only one winning
interval and any ordered list of $n-1$ breaks works using increasing
slopes. The proof above uses odd degree and at least two nonconstant
factors in $H$. Even degree is not covered: tail behaviour is different.
For even $d$, distinct end labels force equality of their leading
coefficients, costing another parameter; that observation alone does
not bound the same-tail case more sharply.

Run `python -B check.py | diff -u CHECK.txt -` for exact rational checks,
including clustered inputs. The finite controls supplement the proof;
no formal verification or literature priority is asserted.
