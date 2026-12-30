# Full four-letter literal cubic time universality

## Main theorem

A finite adjacent-distinct word on at most four active labels
is an exact whole-axis literal winner word of real cubics at
**every** strictly increasing prescribed list of switch coordinates
if and only if:

* it is order-three Davenport–Schinzel (no ABABA subsequence
  on distinct labels); and
* if the first and last labels agree, it has no ABAB subsequence
  on any pair.

All top switches can be chosen simple, two-label contacts,
with strict outsider gaps, and there are no other top ties.
Rational schedules admit rational coefficients.

This closes the arbitrary-switch-coordinate four-letter question
left open in the current monograph's 04-language.tex. Together
with the already established five-letter fixed literal schedule
obstruction there, it gives five as the minimum alphabet size
for time-dependent literal realizability. It is distinct from
the separately closed fixed-sample-time threshold, and says
nothing about universal realizability on five or more labels.

The proof uses a new exact **pair-merge lifting lemma**. There
are 491 canonical four-letter DS3 words with different tails;
468 admit at least one merge to three labels satisfying the
literal criterion. A single merge suffices, not two. The
remaining 23 words reduce under reversal to 13 representatives;
four length-twelve representatives were already solved, and
the nine shorter ones are explicitly constructed below.

## 1. Necessity and the common-tail quadratic construction

Every strict alternating pair of cubic winners gives a distinct
root between consecutive opposite strict samples, so ABABA
is impossible for a nonzero cubic difference. If one label A
wins both infinite tails, then each difference A−B is positive
on both tails. Such a polynomial has zero cubic leading
coefficient. Hence all cubic leading coefficients are equal,
and subtracting their common cubic makes a quadratic bank.
No quadratic pair can alternate four times strictly, since
that requires three distinct roots. Thus the criterion is
necessary.

Conversely any DS2 word (no ABAB) with equal tails has the
following quadratic construction at arbitrary switch times.
Let the span of each label be the interval from its first
run's left endpoint to its last run's right endpoint. The
spans form a laminar family: a partial overlap with neither
containing the other would give ABAB. The common-tail label
has span the whole line and is root of the containment tree.
Nested spans are strictly contained, since the containing
label appears both before and after the contained span.
The current word label at an interior time is the deepest
span containing it: if a proper descendant contained a
current ancestor-win time, the two labels would alternate
four times.

Give the root polynomial zero. For every nonroot label j
with span (l_j,r_j) and parent label P, use

$$p_j(t)=p_P(t)+K(t-l_j)(r_j-t)+\ell_j(t),$$

where ℓ_j is affine, with endpoint value one exactly when
that endpoint touches a sibling span, and zero otherwise.
Take K sufficiently large common to all finite spans.
Every bump is strictly positive inside its span, and
strictly negative outside except for a small neighborhood
of an endpoint that touches a sibling. The two bumps
meeting at such a shared endpoint have both value one,
and their derivatives there have opposite signs for large
K. Their difference therefore changes sign simply at the
specified endpoint, the intended sibling winning on each
side; the parent is strictly below both there. At an
endpoint adjacent to a parent's own winning interval, its
bump vanishes simply, with all other sibling bumps negative.

These assertions are uniform after choosing disjoint
small endpoint neighborhoods: the leading quadratic bump
term dominates the bounded affine correction elsewhere
on compact intervals, and is negative on sufficiently
large tails. The tiny overlap regions of adjacent sibling
bumps can be chosen disjoint from all proper descendant
spans, which lie strictly inside their containing spans.
For any given time, compare scores along the containment
tree. Each intended ancestor increment is positive, every
off-chain increment is negative except possibly the first
competing sibling in a tiny shared-endpoint overlap, whose
bump is strictly smaller than the desired sibling's.
All its descendants have negative increments. This proves
the indicated deepest label strictly wins every open run,
and exactly the indicated two labels tie at each specified
switch. All contacts are simple; no further top tie occurs.
This supplies the common-tail case for any alphabet and
in particular the quadratic three-label banks needed below.
Rational K and endpoint heights preserve rationality.

We henceforth assume four labels with different tails.
For fewer than four, the existing three-letter arbitrary-
time theorem (the monograph's 04-language.tex) applies.
We use its slightly explicit leading-coefficient property:
for distinct first and last labels, the first can be chosen
with strictly smallest cubic leading coefficient, and the
last with strictly largest. This follows directly from
the three-letter proof's listed constructions with tails
A,C and middle B, setting A=0, B=P, C=P+Q: every listed
case takes P,Q with positive cubic leading coefficients.
When a label is a singleton, first remove the middle label B if
it is a singleton. If only a tail is a singleton and B repeats,
deleting that tail leaves a two-label bank with different tails
(a two-label same-tail DS3 word would be ABA and its middle
label would occur only once). Thus the elementary singleton
insertions always start here from a different-tail two-label
bank. The same leading property is obtained as follows: for an interior
singleton between two remaining tail polynomials, take
their average cubic plus an affine endpoint correction
and a sufficiently large positive quadratic window
K(t-a)(b-t), matching the old scores at its two endpoints.
The leading coefficient is strictly intermediate and the
two simple contacts and strict signs follow by the large
window term, including the tails. If the singleton is a
tail, add a signed K(t-v)(1+(t-v)^2) to the corresponding
old tail polynomial; this gives the new strict extreme
leading coefficient, and adds exactly the designated
new tail at v. The two-label different-tail starting
bank is an odd product at its one or three crossings,
using a positive quadratic factor if there is only one.
Thus the leading-gap property holds also when the middle
or tail singleton has been removed in the three-label
argument.

## 2. Exact pair-merge lifting lemma

Let W have four labels and distinct tails. Choose two
labels a,b and merge them to one group X, leaving the
two other labels as their own groups. Compress consecutive
equal groups to a three-label word V. Suppose V satisfies
the literal criterion above (DS3, and if its tails agree
also DS2). Then W is exact literal time-universal at
arbitrary prescribed switch coordinates, with simple
top contacts and strict outsider gaps.

### 2.1 Baseline and a prescribed splitting polynomial

Fix an arbitrary increasing list of W switch times.
V inherits exactly the subset of these times whose
adjacent W labels belong to different groups. Construct
a three-label literal baseline bank for V at these
coordinates. Lift it to four labels by assigning both
a,b the identical baseline polynomial of X.

Consider the binary a/b projection in W, which has
at most four runs. Choose a polynomial q of degree
at most three with one simple real root between each
successive pair of binary runs. If the transition is
actually adjacent in W, place its root at that exact
prescribed switch. Otherwise place the root in the
strict intervening time gap, between the end of the
last relevant a/b interval and the beginning of the
next. The gap is nonempty because at least one other
label runs there. Choose the overall sign so that q
is positive on every b interval and negative on every
a interval, with strict signs at their endpoints
except at an actual a/b switch. These signs follow
from the ordered simple roots.

We will add a small perturbation R to the lifted bank
with R_b−R_a=q. Write the group perturbation of X
as R_a and add q only on original label b. The remaining
two group perturbations are arbitrary cubics to be
solved. Every required switch equality between
different groups then gives one linear equation for
these group perturbations, with right side the known
contribution of q if b is involved. Within-group
switches already hold exactly by the chosen q roots.

### 2.2 Surjectivity of the three-group switch equations

For a three-label DS3 word there are at most seven
switches. Indeed the endpoint charge gives
L≤3+2·3−1=8. The evaluation switch rows in three
group polynomials of degree at most three, modulo
one common polynomial, are linearly independent
at **every** list of distinct switch times.

To see this, suppose there is a linear relation of
rows. At each group, the signed coefficients of its
incident switch rows have zero moments of powers
0,1,2,3 at their distinct times. The total incidence
count is at most fourteen, hence some group has at
most four incident rows. Its Vandermonde evaluation
matrix has full column rank, forcing all their
coefficients to zero. All remaining rows join the
other two groups, whose DS3 pair has at most three
switches; the same Vandermonde argument forces
these coefficients to zero as well. The quotient
by common polynomials does not alter this: each
original row annihilates common translation, so a
row dependence in the quotient is a dependence
in the full space.

Thus every right side in section 2.1 can be solved.
If the merged word V has equal tails, it is DS2
and has at most four switches (three-label DS2
length≤5); its switch rows are likewise independent
already with degree-at-most-two perturbation
polynomials: some vertex has at most floor(8/3)=2
incidences, and the remaining pair has at most two.
Consequently in the equal-tail case we may first
prescribe the cubic leading coefficients of all
group perturbations arbitrarily, then solve the
remaining quadratic coefficient rows for any
right side.

### 2.3 Choosing the perturbation on the infinite tails

If V has distinct tails, take the three-label
baseline with the strict leading gaps of section 1.
The solved group perturbation is finite. For all
sufficiently small positive scale ε, the distinct
baseline tail groups remain strictly leading-extreme
against every other group after perturbation.
If one such group is split, q has the correct sign
on that group's tail because of its binary projection.
This preserves the desired tail owner, including
when q has degree one or two.

If V has the same tail X, the two distinct original
tails must be exactly a,b, renamed so that a is first
and b last. The a/b projection is then AB or ABAB.
Choose q with positive cubic leading coefficient k:
in the one-root case multiply its signed linear
factor by the positive quadratic 1+t². The
three-label baseline is quadratic by section 1.
Prescribe the group perturbation R_a at X with
leading coefficient zero, and the two outsider
group perturbations with leading coefficient k/2.
Then R_b has leading coefficient k. By section
2.2 the lower coefficients can solve all exact
switch equations. On each sufficiently distant
tail the original intended label beats all
competitors in the perturbation itself, since
the extreme coefficients are strict. The quadratic
baseline also has the appropriate common-tail
group above all other groups. Thus there is no
tail problem for any sufficiently small ε>0.

### 2.4 Exact top word on the whole real axis

Take P_i = baseline_i + ε R_i with positive ε small.
All designated switch equalities hold exactly. At
an original a/b switch within one baseline group
run, the two split labels tie simply because q has
a simple root there; every other group has strict
baseline gap. At an original different-group
switch the baseline difference has a simple root
at precisely that time and the perturbation preserves
it. If one label belongs to the split group, its
nonwinning partner is strictly below it at this
coordinate by the selected sign of q. Every other
outsider has its strict baseline gap.

These comparisons give the intended order uniformly
in small neighborhoods of every switch, because
the relevant derivatives remain nonzero and the
remaining inequalities are strict. Away from these
neighborhoods on a compact interval, finitely many
strict baseline group gaps have positive minima
and persist under small perturbation. Within the
split group the sign of εq exactly selects its
intended label. On both infinite tails use section
2.3. Therefore the specified strict winner word
is exact throughout the line, with no extra top
tie and all switches simple. This proves the lemma.

For rational times, q and baseline may be chosen
rational (hidden roots chosen in rational gaps);
the linear equation solution and sufficiently small
positive rational ε are rational as well.

## 3. Complete finite reduction

Enumerating all canonical four-label DS3 prefixes
and keeping those using all four labels with
different tails gives 491 words. For each, try the
six possible unordered merges and recompress.
Test the three-label criterion by complete pair
projections. The merge-count histogram is

    number of valid merges:  0   1   2   3   4   5   6
    number of words:        23  87 152 131  58  27  13

Every word with at least one merge is settled by
section 2. This includes every word with a singleton;
the 23 zero-merge words all have each label repeated.
The checker re-enumerates the entire valid prefix
tree, so no search-heuristic completeness assumption
is made.

Under reversal and canonical first-appearance
renaming, the 23 zero-merge words have the following
13 representatives. The four length-twelve entries
are already covered by the separate exact
four-label maximal-word theorem; its proof uses two
independent excursions, one nested excursion, and
the coupled-secant case.

    ABACACBDBDCD
    ABACADADBDCD
    ABACADADCBCD
    ABACADADCDBD

The remaining nine representatives are

    ABACACBDBCD
    ABACADACBCD
    ABACADADBCD
    ABACADADBDC
    ABACADADCBD
    ABACADADCDB
    ABCADADBDC
    ABCADADCDB
    ABCBADADBDC

We now realize all of these for arbitrary switch
times. Use the exact strict cubic secant insertion
of the maximal-word theorem (also in section 3 of
the tight-cactus theorem): against A=0 and
P=a(t-r_1)(t-r_2)(t-r_3), a>0, an inserted polynomial
L g with L=(t-l_1)(t-l_2), and g the secant of P/L
at late endpoints u_1,u_2, gives precisely the
early and late excursions when all early roots
precede all three anchor roots, which precede the
late roots. The quotient is strictly increasing
and convex on [r_3,∞), with derivative tending to
a from below. The leading coefficient of the
inserted cubic is strictly between zero and a.

## 4. The nine exceptional shorter words

Let t_1<...<t_{L-1} be their prescribed switch
coordinates. Every construction below uses these
actual coordinates, not chosen sample times.

### 4.1 Shortened coupled-secant word ABACACBDBCD

Put A=0, L=(t-t_1)(t-t_2),
C=P=(t-t_3)(t-t_4)(t-t_5).
Choose a hidden root r strictly between t_9 and t_10
and set Q=(t-t_7)(t-t_8)(t-r).
Let g be the secant of F=P/L at t_6,t_9, and B=Lg.
Set D=B+bQ with
b=(P(t_10)-B(t_10))/Q(t_10)>0:
strict convexity of F gives positivity of its
numerator, and the denominator is positive.

Exactly as in the full coupled-secant word, g(t_5)<0,
its slope is positive, and B is positive only in its
early window before t_5. Thus the early word is
A B A C A. On [t_5,∞), g−F is strictly negative
before t_6, positive in (t_6,t_9), negative after t_9,
and crosses simply at both ends. Therefore C wins
t_5..t_6, then B D B wins over the Q sign intervals
through t_9. After t_9, B<C. The cubic D−C is
negative at t_6, positive at t_7, negative at t_9
(since Q(t_9)<0), and zero at t_10. It has exactly
three distinct simple roots, one in (t_6,t_7), one
in (t_7,t_9), and t_10. The middle one cannot lie
in (t_7,t_8], because there Q≥0 and B>C. After
t_9, D<C until t_10 and D>C thereafter. Hence the
whole word is exactly ABACACBDBCD, every top
switch is simple and outsiders strict.

### 4.2 ABACADACBCD: delayed last anchor root

Set A=0. Choose r strictly between t_7,t_10 and put
D=(t-t_5)(t-t_6)(t-r). Set
C=a(t-t_3)(t-t_4)(t-t_7) where the positive scalar
a makes C(t_10)=D(t_10). On (r,∞), the ratio

$$\frac{D(t)}{(t-t_3)(t-t_4)(t-t_7)}$$

is a product of three strictly increasing positive
factors of shifted-root ratios and tends to one
from below, because the three numerator roots
are individually later than the denominator roots.
It equals a at t_10. Consequently C>D on
(t_7,t_10) (including (t_7,r) where D<0), and
D>C after t_10. Before t_7, C has only its early
positive window (t_3,t_4). This gives the base
A C A D A C D with exactly the indicated switches.
Insert B against max(0,C) by the strict secant
construction in (t_1,t_2) and (t_8,t_9). Both
are places where the A/C maximum is the actual
winner against D: early A and late C between
t_7,t_10. Hence B inserts exactly those two windows
and gives ABACADACBCD. The ratio crossing is
simple by its strictly positive derivative, and
all other top contacts are simple.

### 4.3 Adjacent late windows: ABACADADBCD and ABACADADCBD

Use A=0, D=(t-t_5)(t-t_6)(t-t_7). The other labels
have early disjoint excursions (t_1,t_2),(t_3,t_4).
In the first word B,C should win successively
in the late intervals (t_8,t_9),(t_9,t_10); in the
second exchange B,C. Call the first late winner X,
the second Y. Instead of adjacent late windows,
use the strict secant construction with windows
(t_8,t_9+α) and (t_9−β,t_10), with α,β small positive.

At α=β=0 both polynomials equal D at t_9.
The excess of X over D at t_9 is a smooth
strictly increasing function of small α, with
strictly positive derivative at zero: the secant
slope of the strictly convex quotient from fixed
t_8 to a moving right endpoint increases with
that endpoint, strictly. Likewise the excess of
Y over D at t_9 increases with positive β: its
secant through fixed t_10 has strictly decreasing
slope when its left endpoint moves left, and
evaluation at t_9<t_10 increases. Their strict
positive derivatives imply we can select small
positive α,β so the two excesses coincide.
For instance by the implicit function theorem
β is a positive smooth function of α near zero.

At the limiting common endpoint the first late
excursion crosses D downwards and the second
crosses it upwards, both simply. Thus the
difference X−Y has strictly negative derivative
near t_9 for sufficiently small α,β. Their exact
tie at t_9 divides the tiny overlap correctly,
both strictly above D there. Away from that
overlap the other excursion is strictly below
the appropriate anchor; their outer endpoints
and early excursions are unchanged. This gives
exactly the requested adjacent late windows,
all switches simple and outsiders strict.

### 4.4 A late tail instead of a finite excursion

The following extension of the strict secant
lemma will be used twice. Let D have positive
leading coefficient a and three ordered roots
after the early endpoints l_1,l_2. Put
L=(t-l_1)(t-l_2). For a desired tail entry u
after the last root r_3, choose an affine g with
g(u)=D(u)/L(u) and slope K sufficiently large,
in particular K>a and g(r_3)<0.
On (-∞,r_3] g is strictly negative, so Lg
wins over max(0,D) exactly in the early window.
On [r_3,∞), the strictly convex quotient D/L
has derivative <a<K; therefore g−D/L is
strictly increasing with unique root u.
The inserted polynomial wins exactly on the
tail (u,∞) as well, with strict simple contacts
and leading coefficient larger than D.

For ABACADADBDC and ABACADADCDB, use the anchor
A=0,D=(t-t_5)(t-t_6)(t-t_7). In the first case
B is an ordinary strict secant excursion with
early (t_1,t_2) and late (t_8,t_9), while C uses
the new tail construction with early (t_3,t_4)
and tail entry t_10. The second case exchanges
which label has the late bounded excursion
and which has the final tail. Their windows
are disjoint, so the full-bank winners and
all ties are exactly those required.

### 4.5 Adjacent early windows: ABCADADBDC and ABCADADCDB

Use A=0,D=(t-t_4)(t-t_5)(t-t_6). B and C have
adjacent early intervals (t_1,t_2),(t_2,t_3).
For the first word B is an ordinary late
excursion (t_7,t_8), C has late tail entry t_9;
for the second exchange their late roles.
For each use the appropriate strict secant or
tail formula. Choose the tail slope fixed
sufficiently large so its strict inequalities
hold throughout a small neighborhood of the
early endpoint parameters.

As in section 4.3, extend the first early window
to t_2+α and the second leftwards to t_2−β. At
α=β=0 the two polynomials both equal A=0
at t_2. Their positive excesses there have strictly
positive parameter derivatives: their quadratic
early factors vanish there at zero parameters,
and their affine factors are strictly negative.
The derivative from moving the right or left
root is therefore positive in the respective
parameter (the derivative of the affine factor
has zero contribution at the old root). Smooth
parameter dependence permits small positive
α,β matching the excesses exactly. At zero
parameters the first early window crosses A
downwards, the second upwards, simply. Hence
their difference is strictly decreasing near
t_2 after the small perturbation, with exact tie
there. This gives the adjacent early windows
with strict outsider gaps; all late equalities
remain exactly at the desired fixed times, and
the late windows and tail are disjoint.

### 4.6 ABCBADADBDC: nested early excursion and late tail

Use A=0,D=(t-t_5)(t-t_6)(t-t_7). Insert B by
the ordinary strict secant construction with
early (t_1,t_4), late (t_8,t_9).
Set L_C=(t-t_2)(t-t_3) and C=B+L_C g, where
the affine g passes through
g(t_10)=(D−B)(t_10)/L_C(t_10).
Choose its slope K large enough that g(t_9)<0
and K exceeds the supremum of the derivative of
(D−B)/L_C on [t_9,∞). This supremum is finite:
the rational function has no pole on that
half-axis, its numerator degree is at most
three, denominator degree two, and its
derivative tends to a finite constant.

For all t≤t_9, g<0, so C>B exactly in its
nested interval (t_2,t_3) and nowhere else
there. B is the actual unique winner throughout
that nested interval, and equals C simply
at its endpoints strictly above outsiders.
For t≥t_9, the old winner is D, L_C>0, and
g−(D−B)/L_C is strictly increasing with unique
zero at t_10 by the choice of K. Thus C<D
before t_10, C>D afterwards; this final
switch is simple with strict outsider gaps.
All other switches remain as before. This
is exactly ABCBADADBDC.

All nine constructions and their reversals give
the stated literal words at every schedule.
The overlap choices were allowed to have real
parameters. For rational switch coordinates,
rational coefficients are nonetheless available:
the exact switch equations form a rational
linear subspace, whose rational points are
dense. Every constructed bank has strict
leading extreme gaps, simple top switches and
strict outsider gaps, so all its required signs
are open **within that switch subspace** by
compact-margin, local-derivative and tail
arguments as in section 2.4. A sufficiently
close rational vector in this subspace preserves
the exact word and all specified switch times.

## 5. Independent exact controls

The finite classification and all physical
controls are reproducible in the two supplied
scripts. Both use exact rational polynomial
arithmetic and endpoint-factor removal plus
Sturm root counts to verify strict positivity
of every winner difference on the full open
run, including both infinite tails. They also
directly check every prescribed equality, simple
derivative, and strict outsider at all switches.

* zero-check.py: all 23 no-merge words at twelve
  uneven rational schedules each, 276 physical
  literal banks, 9,144 exact interval comparisons,
  5,544 strict outsider switch comparisons.
  For overlapping windows it bisects the positive
  matching parameters using rational arithmetic
  and projects the nearby proposal onto the exact
  rational switch kernel before literal verification.
* merge-check.py: re-enumerates all 491 canonical
  different-tail words, all six merges and the exact
  histogram. Uses an LP solely to propose rational
  three-label baseline coefficients from their exact
  switch kernel, then validates their literal word,
  strict leading gaps where required, and all
  inequalities exactly. It independently constructs
  the split q, solves the exact rational linear
  perturbation system, and chooses a small rational
  scale by halving before literal Sturm verification.
  The analytic merge theorem does not depend on
  this numerical proposal mechanism or any finite
  cap. The supplied exact results cover the entire mergeable inventory
  at uneven schedules and additionally every word that admits
  an equal-merged-tail option. All 554 physical literal banks
  (including 50 equal-merged-tail merge cases) pass 14,067
  strict interval and 8,270 strict outsider-switch comparisons;
  maximum halving exponent 6. Every baseline proposal in this
  finite run met the positive Bernstein sufficient conditions
  and was then independently verified by exact Sturm counts.

This is a full analytic+small finite classification
theorem. The finite case list is only a reduction;
each case is proved at **every** strictly increasing
switch schedule, not inferred from finite tests.
