# Generic marked-pair bound: replace norm-bad count by a signature matching

This is a refinement of the endpoint-disjoint generic norm-fiber
bound, and identifies actual geometric transfer mechanisms rather
than declaring every positive norm collision dangerous.

## 1. Fixed-leading dangerous signature graph

Use the fixed cubic leading data and normalized comparison
mean μ_e and centered norm ν_e of the preceding theorem.
Only comparison colors e with nonzero cubic leading difference
and ν_e>0 are candidate old colors.

For a color e={i,j} incident to owner i, let
s_i(e)=sign(A_i−A_j), which is nonzero. Define two finite sets
of fixed leading-data values:

$$
P_i(e)=\{\mu_g-\mu_e>0:\ g\ni i,\ \nu_g=\nu_e>0,\
s_i(g)=s_i(e)\},
$$

$$
R_i(e)=\{\mu_g+\mu_e:\ g\ni i,\ \nu_g=\nu_e>0,\
s_i(g)=-s_i(e)\}.
$$

Here g is also required to have nonzero cubic leading
difference. A positive P shift cannot use g=e; an R
reflection cannot use g=e because the signs are opposite.

Construct a simple graph H on the candidate comparison
colors. Its edges join distinct colors e,f sharing an
owner i with opposite signs s_i(e)≠s_i(f), provided

$$
P_i(e)\cap P_i(f)\ne\varnothing
\quad\hbox{or}\quad
R_i(e)\cap R_i(f)\ne\varnothing.
$$

Let μ(H) denote its ordinary matching number (number of
edges in a maximum pairwise vertex-disjoint edge family;
this μ(H) is unrelated to comparison means μ_e).

Then in the preceding fixed-leading generic theorem one
may replace the additive norm-bad color count t_ν by μ(H).
Writing n=N−1, the exact bound is

$$
m\le 2n+\mu(H)+
 \log_3\max_{0\le k\le n}\binom nk9^k2^{n-k}
\le (2+\log_3 11)n+\mu(H).
$$

Every edge of H uses two distinct norm-bad colors, so
μ(H)≤floor(t_ν/2). H may be empty even if t_ν is
quadratic in N. The same proper algebraic exceptional
constant locus caveat remains; this is NOT an unrestricted
bound at every fixed bank.

## 2. Why these are the precise necessary transfer signatures

As in the endpoint-disjoint generic theorem, use
algebraically independent old constants over fixed
leading data first. All old switches are ordinary.
Discard marks touching an endpoint-charged old switch,
at most 2N−2. Every remaining mark has two distinct
uncharged old colors, pairwise disjoint across marks,
and their comparison polynomials have three distinct
real roots and positive ν.

Moreover the two old signs at the marked owner are
opposite. At an uncharged old switch, the pair projection
is XYXY and the switch is its actual middle Y→X.
For genuine cubics, strict wins in this order require
negative leading difference A_X−A_Y, since the
pair has three distinct crossing roots with X−Y
positive at its first tail and negative at its last.
Thus every uncharged switch descends the cubic leading
coefficient. The marked owner has a higher-leading
entering donor and a lower-leading exiting donor,
so its old left comparison sign is negative and
its old right sign positive.

Now fix one such mark whose two old cyclic cubic
color fields retain full independent joint group
over a field F containing the common offsets.
The degree-nine width and character-line argument
of the preceding theorem forces its new endpoints
to lie on the same two independent old field lines,
either preserved or swapped. This does not require
any signature exclusions. Both new endpoints have
degree exactly three. Consequently both selected
new comparisons are irreducible monic cubics over
F, with positive ν equal to the corresponding
old color's norm, by centered norm invariance
under translation or reflection. (Their degree
three follows algebraically even if the initially
selected new comparison might a priori have lower
degree.)

Write old owner-minus-competitor differences as
g_e(t),g_f(t), with the chosen owner positive
against both at the old midpoint. The new owner
must also have positive midpoint margins against
both selected new competitors. These two finite
strict inequalities can be included in the local
weak predicate used by the coefficient-sparse
sample lemma; they simply reduce the open
neighborhood and do not affect any algebraic
degree bound.

### Preserved case

c=a+h, d=b+h with h in the common base F.
Tracing the corresponding cubic roots gives

$$h=\mu_{e'}-\mu_e=\mu_{f'}-\mu_f>0,$$

where e',f' are the selected new colors in
the corresponding order. The equality of entire
conjugate root sets up to translation implies

$$f_{e'}^{\rm new}(t)=f_e^{\rm old}(t-h)$$

at the monic polynomial level. At the new
midpoint the unnormalized margin against e'
equals the old positive midpoint margin
against e multiplied by the ratio of leading
differences. The ratio must be positive.
Thus s_i(e')=s_i(e), and similarly for f.
Both normalized centered norms also match.
Consequently the common positive displacement
h belongs to P_i(e)∩P_i(f).

### Swapped case

Here c+b=d+a=r in F. Trace identities give

$$r=\mu_{e'}+\mu_e=\mu_{f'}+\mu_f,$$

where the new colors are indexed by their
corresponding old fields (thus e' is now
the new right comparison if e was the old
left). The normalized conjugate root lists
are reflected:

$$f_{e'}^{\rm new}(t)=-f_e^{\rm old}(r-t).$$

The new midpoint maps to the old midpoint.
Its unnormalized margin equals the old
positive margin multiplied by the NEGATIVE
of the ratio of leading differences.
For this to be positive the leading ratio
must be negative. Hence s_i(e')=−s_i(e),
and likewise for f. Norms match, so the
common reflection sum belongs to
R_i(e)∩R_i(f).

Thus every independent-field feasible mark
must correspond to an edge of H. Equal
positive norm alone is not sufficient as
a danger; one needs BOTH old colors to
have matching mean-shift or reflection
possibilities with the correct leading
signs at the same owner.

## 3. Refined count

After the endpoint-charge discard, discard
only marks whose old pair is an edge of H.
Their two-color supports are globally
disjoint, so there are at most μ(H) such
marks. Every remaining mark has two
independent old color fields that cannot
retain full joint cubic degree over the
sample field, by section 2.

The local common-root elimination,
coefficient-sparse sample construction
and disjoint-character-plane counting
of the preceding theorem now apply exactly
as proved: all potential new comparison
degrees one through three are handled,
and the two strict new midpoint margins
are finite open branch conditions.
If k selected active equalities come from
s≤k distinct marks, adjoin their 2s old
color fields, then the common sampled offsets
with joint extension degree at most
Δ_k=binom(n,k)3^k2^(n−k).
The unselected marks' disjoint character
planes must each meet the remaining
intersection subspace nontrivially,
so m'−s≤log_3 Δ_k. Therefore m'≤
log_3[binom(n,k)9^k2^(n−k)]≤n log_3 11.

This yields the displayed bound.
The same dense-independent-constants and
real semialgebraic projection argument
gives a proper algebraic exceptional
hypersurface for the fixed leading fiber.
No relation outside that generic constant
set is asserted.

## 4. Genuine transfer families with a physical old and new mark

The dangerous signatures are not merely algebraic
artifacts or forced impossible situations. We give
explicit real physical marks with **both old
endpoints uncharged**, including genuine independent
field transfer on a generic constant fiber.

Choose the standard three-label word ABCBABC,
with strictly ordered switch coordinates
t=(1,2,4,7,8,13) for a concrete instance.
Take

$$A=0,\qquad B=P,\qquad C=P+Q,$$

where

$$P=(t-t_1)(t-t_4)(t-t_5),\quad
Q=(t-t_2)(t-t_3)(t-t_6).$$

These are the standard arbitrary-time
ABCBABC polynomials; on the central B run
(a,b)=(t_3,t_4) the owner differences
B−C=−Q and B−A=P are strictly positive.
The old pair restrictions BCBC and ABAB
show the entering C→B and exiting B→A
are uncharged middle switches.

Choose any 0<h<b−a, for example h=3/5.
Introduce two further labels D,E. Their
nonconstant coefficients are defined by
the following *desired new* polynomials.
In the old bank place their constants
sufficiently far below these values
(by distinct negative shifts), so they
cannot disturb the old marked interval
or seven retained strict sample winners
of ABCBABC. In the new bank restore
exactly the desired D,E constants, keep
B unchanged, and lower A,C by two distinct
large constants so they do not disturb
the new marked interval. All five offset
values can be distinct. Only comparisons
on a fixed finite collection of compact
intervals and sample points are needed
for these suppressions, so this is
always possible; the full polynomials
are defined on the entire line. Their
outside-envelope runs may change and
are not prescribed.

### Genuine translation

Put the desired new donors

$$D=B-P(t-h),\qquad E=B+Q(t-h).$$

Their B-owner differences are exactly
P(t-h) and −Q(t-h), respectively.
Thus B wins the new full-bank run
(a+h,b+h), with left donor E and right
donor D; strict outsider gaps at endpoints
and strict positivity in the interior
are assured by suppression. The old
and new widths agree exactly, and their
spans overlap forwards because 0<h<b−a.

Both new colors have the corresponding
old norm, same leading sign, and shifted
mean by h. Hence the old two colors
are an edge of H by the P intersection.

### Genuine swapped reflection

Fix r=a+b+h and desired new donors

$$D=B+Q(r-t),\qquad E=B-P(r-t).$$

Now B−D=−Q(r−t) and B−E=P(r−t)
are reflected positive old owner margins.
The new B interval is
(r−b,r−a)=(a+h,b+h),
with left donor E and right donor D.
Their leading signs are reversed relative
to the corresponding old comparisons;
their normalized means have the same
reflection sum r. Thus the old colors
are an edge of H by the R intersection.

This is not the impossible same-color
reflection from the previous theorem:
these transferred donor colors have
opposite leading signs to the old
corresponding colors, so the unnormalized
reflection margins remain positive.

### Persistence at genuinely generic constants

For either construction, keep all five
leading triples fixed, including the
two new donor shapes, and perturb the
old five constants independently within
a sufficiently small open neighborhood
of the starting stock. The two old
switches stay simple with strict
outsider gaps, all retained sample
wins persist, and their times a(D),b(D)
vary continuously.

In the translation case keep h fixed,
in the reflection case keep r fixed.
The desired new difference identities
have identical nonconstant coefficients
by construction. Their constant
coefficients can therefore be imposed
exactly by choosing new offsets affine
in the old constants (keep B offset
zero, choose D,E constants accordingly).
Suppress old A,C as before by their
fixed large negative shifts. All
strict physical margins persist
under this continuous change, and
the width equality is exact, with
positive overlapping shift h or
r−a(D)−b(D), respectively.
All offsets may remain distinct.

This open neighborhood contains old
constant tuples algebraically independent
over the fixed leading data. The new
offsets lie in the old base field
itself because of the affine formulas
(with the fixed h or r in the
coefficient field for these rational
stocks). Thus the old two cyclic
comparison fields can indeed retain
their full independent joint group.
The transfer exceptions are genuine
mechanisms, not safely dismissible
as nongeneric old constants.

## 5. H can be very small despite norm collisions

For example take the four rational leading
triples

    (0,0,0), (1,1,−10), (2,4,−23), (3,9,−41).

Their affine rank is three (the three
difference vectors have determinant −4).
Their six cross-prototype centered
norms are all positive and distinct
within any owner's prototype star.
Repeat each leading triple m≥2 times,
with fully independent old constants
among copies. Every cross-prototype
color is norm-bad because of the
multiple same-leading copies at its
neighbor's prototype, so t_ν=6m².
But every such collision has identical
mean and same sign at the owner:
P and R are empty for all colors.
Consequently H has no edges. This
example is not a hard long-envelope
stock (copies with lower constants
are dormant in the old bank), but
it clearly demonstrates that the
older count of all bad colors can
overstate the genuine signature
obstruction arbitrarily even with
full affine rank of the fixed leading
triples.

One may also have genuine different-mean
norm collisions on one side of an
owner but no common P or R mate on
the other side. The checker gives
18 such distinct-rational-leading
examples with H empty, showing the
common-shift requirement is an
additional restriction beyond merely
different means.

## 6. Independent exact replay

Run python3 check.py (standard library).
It computes the rational signatures,
P/R sets and the actual dangerous-pair
graph by direct enumeration. The
duplicate-prototype stocks on N=8,12,
20,36,68 have t_ν=24,54,150,486,1734
respectively, H empty. Eighteen further
distinct-mean collision banks have no
opposite-side mate.

It constructs both physical transfer
families with three different positive
shift fractions and three rational
affine time transformations, 18 true
old/new five-label stocks in total.
The chosen old marked intervals and
new reflected/translated intervals
are checked by rational Sturm
strict positivity against every
competitor throughout the open
intervals, exact simple entering
and exiting pair ties, and strict
outsider comparisons at every
endpoint. All seven retained old
strict sample winners are checked
to ensure the marked old endpoints
are genuinely uncharged ABAB middle
switches. It verifies all offsets
are distinct, all nonconstant
coefficients identical between old
and new banks, exact forward
overlapping equal widths, and the
appropriate common P or R signature.
Thirty-six actual strict old/new
intervals, 126 strict old sample
rows and all corresponding exact
ties pass. One explicit full
rational bank for each transfer
type appears in the results.

These controls do not claim a
superlinear unrestricted transfer
family. They clarify what the
remaining norm-signature exception
must actually support.
