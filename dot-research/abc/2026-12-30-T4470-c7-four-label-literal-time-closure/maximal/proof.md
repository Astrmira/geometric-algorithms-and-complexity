# Four-label arbitrary-sample-time cubic universality: exact obstruction threshold five

## Theorems

1. Every insertion-maximal order-three Davenport–Schinzel word on
   at most four letters is an exact literal whole-axis cubic upper
   envelope at **every** prescribed strictly increasing list of
   switch coordinates. Every top switch is simple and there are
   no other top ties. Rational schedules admit rational coefficients.
2. Every DS3 word on at most four letters, at **arbitrary prescribed
   increasing sample times**, is a strict sampled winner word of
   real cubics. Extra hidden switches are allowed. Thus the
   minimal alphabet size for a fixed-prescribed-sample-time
   obstruction is **exactly five**, using the existing five-label
   integer moment certificate of
   ABCADACEBECDE at times (0,1,2,3,5,7,8,9,10,13,14,15,17).

The second theorem is not a claim that every nonmaximal four-label
word satisfying the literal same-tail criterion admits every
prescribed **switch** schedule. That stronger question remains
separate. Nor does this establish free-time weak universality for
arbitrarily large alphabets. This closes the four-label pointwise
threshold with arbitrary (not only equally spaced) times.

The analytically new case is the final self-reversal maximum word
ABACACBDBDCD; its proof uses a ratio-of-secants monotonicity.

## 1. Reduction to the five length-twelve maximal words

The endpoint-charge theorem says that every single-insertion-maximal
DS3 word W satisfies L=E+2n−1, where E is the number of edges
in its actual transition graph. For n≤3 its connected graph is
a cactus, and the preceding arbitrary-time tight-cactus theorem
gives the desired realization. For n=4, if E≤4, its connected
graph is a tree or unicyclic graph, hence a cactus. E≥6 would
require L≥13, which is impossible by the finite complete DS3
inventory on four letters (replayed below).

For completeness, the executable exhaustive enumeration of all
canonical four-letter DS3 words gives 525 words using exactly
four labels. Enumerate prefixes, appending any existing or next
canonical new label, always rejecting equality of adjacent
labels and pair projections with five runs. All DS3 prefixes
are valid and the finite endpoint bound ensures termination.
For every valid word delete any one occurrence of a repeated
label whose deletion leaves unequal adjacent labels; canonically
rename. These deletion parents are exactly the words with a
legal single insertion of an existing label. The complement
has 17 maximal words, distributed at lengths 10,11,12 as
4,8,5 respectively. The five length-twelve words are

    ABACACBDBDCD
    ABACADADBDCD
    ABACADADCBCD
    ABACADADCDBD
    ABCBADADBDCD

All five have E=5. The last is the canonical reversal of the
third. Two are the standard independent-excursion construction.
The remaining nested-excursion and coupled-secant cases are
proved below for completely arbitrary switch time coordinates.

Throughout, let τ_1<...<τ_11 denote the proposed switch schedule.
Affine changes or rationality of times are not assumed in the
analytic constructions.

## 2. A reusable strict cubic secant insertion

Suppose p(t)=a(t−r_1)(t−r_2)(t−r_3) has a>0 and
l_1<l_2<r_1<r_2<r_3<u_1<u_2. Let
L=(t−l_1)(t−l_2), and let g be the affine secant of p/L
through u_1,u_2. Then b=Lg beats max(0,p) precisely in
(l_1,l_2) and (u_1,u_2), ties it only at the four endpoints,
and all four contacts are simple.

Indeed p/L on [r_3,∞) equals
a(t−r_3)h_1 h_2 with h_i=(t−r_i)/(t−l_i), i=1,2.
These h_i are positive and increasing there, and

$$2h_i'+(t-r_3)h_i''=
2(r_i-l_i)(r_3-l_i)/(t-l_i)^3>0.$$

Expanding the second derivative gives positive terms and the
nonnegative mixed term. Thus the quotient is strictly convex,
strictly increasing, with its derivative tending to a.
The secant slope is strictly between zero and a, and strict
convexity extrapolated to r_3 gives g(r_3)<0.
Consequently g<0 for t≤r_3, where Lg is positive exactly in
the early window. For t≥r_3, L>0 and the strict convex
secant inequality gives precisely the late window.
Both early roots are simple, and the secant slope lies
strictly between the endpoint derivatives of the quotient at
the late roots, proving simplicity.

This is the d=3 specialization of the prior odd-degree
time-universal construction, stated here to permit repeated
nested use.

## 3. Independent and nested excursions

For ABACADADBDCD and ABACADADCDBD, take A=0 and
D=(t−τ_5)(t−τ_6)(t−τ_7). Insert B by the lemma in the
early interval (τ_1,τ_2) and C in (τ_3,τ_4). Their late
windows are respectively (τ_8,τ_9),(τ_10,τ_11), or the
reverse assignment for the second word. All four chosen
windows are disjoint; each inserted polynomial is strictly
below max(A,D) outside its corresponding windows and beats
it strictly inside. Therefore all literal runs and ties are
exactly specified.

For the third word ABACADADCBCD use the same A,D. First
insert C in (τ_3,τ_4) and (τ_8,τ_11). Its cubic has roots
τ_3,τ_4,ρ, positive leading coefficient, and τ_7<ρ<τ_8:
the secant is strictly negative at τ_7 and strictly positive
at τ_8. Now insert B against max(0,C), using the lemma with
early window (τ_1,τ_2), late window (τ_9,τ_10), and the
three roots of C in between. In its first window D<0,
and in its late window C>D because this window is nested
strictly inside the late C excursion. Thus B beats the
complete existing bank exactly in its two desired windows;
elsewhere B is below max(0,C) and cannot introduce any
additional top tie. This realizes the third word. Time
reversal and canonical relabeling realize ABCBADADBDCD as
well. All formulas retain rationality when the switch
coordinates are rational.

## 4. The coupled-secant word ABACACBDBDCD

Rename the switch coordinates, in increasing order,

    l_1,l_2,p_1,p_2,p_3,c,q_1,q_2,r,x,y.

Set

$$L=(t-l_1)(t-l_2),\quad
P=(t-p_1)(t-p_2)(t-p_3),\quad
Q=(t-q_1)(t-q_2)(t-r).$$

We seek A=0, C=P, B=Lg and D=B+bQ where g is affine
and b>0. Put F=P/L, H=Q/L. Let g_F,g_H be their
respective affine secants at x,y. At the two late desired
D/C ties, set g=g_F−b g_H. At c, the desired B/C tie
fixes the remaining scalar uniquely by g(c)=F(c).

The quotient lemma shows F strictly convex and increasing
on [p_3,∞) and H strictly convex and increasing on [r,∞).
In particular g_H has positive slope and g_H(r)<H(r)=0.
Then g_H(c)<0 because c<r.

The critical strict inequality is

$$g(r)>F(r).$$

It will imply all remaining comparisons. We now prove it
without any genericity, perturbation, or numerical test.

### 4.1 Threshold at the final B-D crossing

Introduce the comparison scalar b_0 defined by
g_0=g_F−b_0 g_H and g_0(r)=F(r). Strict convexity of F
gives g_F(r)<F(r) because r<x, and g_H(r)<0, so b_0>0.

The cubic

$$D_0-C=L g_0+b_0Q-P$$

vanishes at r,x,y, hence equals K(t−r)(t−x)(t−y)
for some (as yet unknown sign) K, including the possibility
K=0.

At each of the two early roots s=l_1,l_2 of L, divide
this identity by (s−r)(s−x)(s−y), obtaining exactly

$$b_0 U(s)-K=V(s),$$

where

$$U(s)=\frac{(s-q_1)(s-q_2)}{(s-x)(s-y)},\qquad
V(s)=\frac{P(s)}{(s-r)(s-x)(s-y)}.$$

Both are positive at the two s points. We will show that

$$K/b_0>U(p_1)>U(c).$$

The second inequality is immediate: on s<q_1, each
positive factor (q_i−s)/(x_i−s) in U(s), with
x_1=x and x_2=y, is strictly decreasing in s, and
p_1<c<q_1.

### 4.2 Ratio monotonicity on the early side

Put T=p_1−s≥0. Define the positive constants

    p=p_2−p_1, q=p_3−p_1,
    a=q_1−p_1, b'=q_2−p_1, c'=r−p_1,
    d=x−p_1, e=y−p_1.

Their order includes 0<p<q<a<b'<c'<d<e.
In this variable, for s≤p_1,

$$U=\frac{(T+a)(T+b')}{(T+d)(T+e)},\qquad
V=\frac{T(T+p)(T+q)}{(T+c')(T+d)(T+e)}.$$

Let U_*=U(p_1)=ab'/(de), and write
M=de−ab'>0 and N=de(a+b')−ab'(d+e).
For T>0, direct subtraction yields

$$
\frac{V}{U-U_*}
=\frac{de}{M}\,
 \frac{T+p}{T+c'}\,
 \frac{T+q}{T+N/M}.
$$

Here N/M>a because
N−aM=b'(d−a)(e−a)>0. Each of the two last positive
factors is strictly increasing in T, since c'>p and
N/M>a>q. Thus V/(U−U_*) is strictly increasing in T.
Moreover U is itself strictly increasing in T.

Now l_1<l_2<p_1 means T_1>T_2>0. Set U_i=U(l_i),
V_i=V(l_i). We obtain

$$\frac{V_1}{U_1-U_*}>\frac{V_2}{U_2-U_*},\qquad
b_0=\frac{V_1-V_2}{U_1-U_2}>\frac{V_2}{U_2-U_*}.$$

Substituting b_0U_2−K=V_2 gives
K/b_0=U_2−V_2/b_0>U_*=U(p_1), as claimed.
In particular K is strictly positive.

### 4.3 Comparing the threshold at c

At c<q_1<r, the exact identity for D_0−C now gives

$$
B_0-C=(c-r)\Big[
K(c-x)(c-y)-b_0(c-q_1)(c-q_2)
\Big]<0,
$$

because K/b_0>U(c) and c−r<0.
Since L(c)>0 this means g_0(c)<F(c).
But g_F(c)−b g_H(c) is strictly increasing in b, as
g_H(c)<0. The actual solution g(c)=F(c) therefore has
b>b_0>0. Its value at r likewise strictly increases with
b because g_H(r)<0, proving the critical inequality
g(r)>F(r). The required scalar is uniquely defined and
rational for rational switch coordinates.

### 4.4 All exact interval signs and simple top switches

On [p_3,∞), g−F is strictly concave. It is zero at c,
positive at r, negative at x (where it equals −bH(x)).
It follows that g−F is strictly negative on [p_3,c),
strictly positive on (c,r], and has a positive derivative
at c. In particular g(p_3)<F(p_3)=0, while
g(c)=F(c)>0, so the affine g has positive slope and
g<0 on (−∞,p_3].

For t≤p_3, B=Lg is positive only in (l_1,l_2),
negative elsewhere apart from its two simple roots.
C=P has its standard three-root sign pattern, and
D=B+bQ<B because t<q_1. This realizes exactly
A B A C A through p_3, with strict outsider gaps.

For p_3<t<c, C>0=A and B<C, D<B, so C wins.
For c<t<q_1, B>C>0, D<B, so B wins.
For q_1<t<q_2, D>B>C>0, so D wins.
For q_2<t<r, B>C>0 and D<B, so B wins.
At q_1,q_2,r the B/D differences are simple and
the other two polynomials strictly lower.

For t>r, D>B. The cubic D−C vanishes at x,y; at c
it equals bQ(c)<0 and at r it equals B−C>0. There
is therefore a third distinct real root in (c,r),
and all three roots are simple. In fact at q_1,
D=C+(B−C)>C, so the third root lies before q_1.
Its sign after r is positive on (r,x), negative
on (x,y), and positive on (y,∞). C=P is positive
throughout here. Thus the final sequence is D C D,
with no other top tie and simple B/C switch at c
by the concavity derivative. The earlier A/B and A/C
switches are simple from their explicit roots; every
designated switch has strict outsider gaps by the
same comparisons.

Combining the intervals yields exactly
ABACACBDBDCD at the eleven prescribed times.

## 5. Strict sample universality and the sharp threshold

Given an arbitrary DS3 word U on at most four labels,
append a new unused label only if needed to make four
labels, then repeatedly perform legal single insertions
of existing labels until maximal. This terminates by
the finite endpoint bound and preserves U as a
subsequence. Let the maximal word be W and fix an
embedding of U into W.

For any arbitrary increasing prescribed sample times
of U, choose a strictly increasing schedule of switches
of W so that each embedded occurrence of U has its
prescribed time in the strict interior of its matching
run. Between two consecutive specified samples there
is an open nonempty interval into which all intervening
switches (a finite number) can be placed; both tails
are unconstrained. The theorem just proved realizes W
at these switch times. Hence all desired samples are
strict, whether or not additional switches occur.
Discard any appended labels; strict winners at the
specified times remain winners. If repeated equal
consecutive samples are desired, compress their label
blocks first and place the chosen winning interval
around every sample of its block by the same procedure.

The existing exact five-label obstruction in
2026-12-30-T2535-c7-prescribed-sample-time-ds3-cubic-obstruction
is a genuine DS3 word at fixed nonuniform sample times
with a nonnegative integer moment-balance contradiction,
even allowing hidden switches. Therefore the minimal
alphabet size for failure of strict **arbitrary-time
sampled** realization is exactly five. This differs
from the minimal obstruction at equally spaced samples
(six), and from the nonmaximal literal-switch problem.

## 6. Independent exact replay

Run python3 check.py. All 525 canonical four-label DS3
words are enumerated independently; deletion-parent
set subtraction gives the full 17 maximal words.
Each of the analytic constructions is then tested at
32 prescribed rational schedules, including alternating
large/small gaps and independently chosen gaps spanning
six orders of magnitude. Shorter maximal words are
constructed via their actual graph blocks and exact
cactus equations, not assumed automatically feasible
because of their small size.

The native verification uses exact rational polynomial
arithmetic and strict positivity throughout every open
winner interval, including both infinite tails, checked
with endpoint factor removal and Sturm root counts.
It additionally checks every exact designated top tie,
nonzero difference derivative and strict outsider gaps.
The coupled construction directly verifies the derived
positive ratio inequality K/b_0>U(p_1)>U(c), the b>b_0
inequality, and the critical cubic sign.

All 544 physical literal banks pass 18,048 strict
interval comparisons and 10,944 strict outsider
switch comparisons. A separately implemented exact
kernel search for the five length-twelve words, before
the analytic derivation, also found each of 5,000
highly uneven rational schedules feasible (1,000 for
each word). That supplementary finite test is
reproducible in kernel-search.py, but neither theorem
rests on numerical search or finite extrapolation.
