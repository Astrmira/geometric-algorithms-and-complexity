# C7: fixed-degree leading coefficient curves yield generic linear equal-width mark bounds

The earlier fixed-leading-fiber generic bound charged positive
centered-norm collisions, which may number quadratically.
Here we bound the actual independent-field transfer graph on
a broad fixed-degree family without charging collisions.
One maximally symmetric leading family is linearly bounded for
all old constants by a general translate-envelope lemma.

## 1. Leading curve theorem

Take distinct real leading values \(a_i\), \(1\le i\le N\), and

\[
p_i(x)=a_i x^3+B(a_i)x^2+C(a_i)x+D_i
\]

with fixed real polynomials \(B,C\). Use the original C7
marks: an old strict run \((a,b)\) and a new strict run
\((c,d)\) of the same owner after label-dependent constants, with
\(a<c<b<d,\ b-a=d-c\), and disjoint closed marked spans.

For an owner leading value \(\alpha\) and donor \(\alpha+h\),
define the centered-norm polynomial

\[
G_\alpha(h)=\frac23
 \left(\frac{B(\alpha+h)-B(\alpha)}h\right)^2
 -2\frac{C(\alpha+h)-C(\alpha)}h.
\]

The divided differences continue polynomially at zero.
This is the squared centered root sum \(\nu\) of the monic
comparison cubic: with normalized coefficients
\(b_e=\Delta B/\Delta A,\ c_e=\Delta C/\Delta A\), its mean is
\(\mu_e=-b_e/3\), norm \(2b_e^2/3-2c_e\).
Set \(D=\max\{2(\deg B-1)_+,(\deg C-1)_+\}\), with
zero or constant polynomial contributing zero. The total
degree of \(G\) in \((\alpha,h)\) is at most \(D\).

If \(G_\alpha(h)\) is not identically even in \(h\) as
a polynomial in both variables, let \(e\) be the number of
selected owners where it is even. A nonzero odd coefficient
polynomial in \(\alpha\) has degree at most \(D-1\);
hence \(e\le D-1\).

**Theorem.** Outside a proper algebraic exceptional
set of old constant tuples in this fixed leading fiber,
arbitrary real offsets and arbitrary individual forward
displacements admit at most

\[
\left(2+\log_3 11+\frac e2+\frac{27}{4}(D-1)\right)(N-1)
\]

marks. This is linear in \(N\) for fixed degrees, without
any positive-norm collision charge.

If the even identity holds everywhere, then \(\deg B\le2\)
and \(C'=(B')^2/3+\gamma\) for a constant \(\gamma\).
In that case the entire upper envelope length is
\(O(N)\) for **all** constants \(D_i\).

Section 7 extends the result to fixed bounded-degree rational
leading curves. This is not the unrestricted C7 conjecture.

## 2. Keep the independent-field transfers, rather than discarding collisions

Assume first that the old \(D_i\)'s are algebraically
independent over the fixed leading field \(K_0\).
The old comparison switches are simple and no triple top
ties occur. The literal word is DS3. Discard marks with a
charged first-in or last-out old endpoint. At most
\(2N-2\) marks are lost, since their spans are disjoint
and a charged event cannot be reused.

Every uncharged actual switch must be the middle boundary
of its four-run pair projection: the arriving label appears
earlier and the departing label later, giving the alternating
four-run subsequence with the switch in its middle.
DS3 prevents more alternations, so this color has no other
uncharged switch. Its comparison necessarily has genuine
degree three and three distinct real roots, hence \(\nu>0\).
Thus the surviving marks have two distinct old colors each,
and these two-color sets are globally disjoint.

Discard the marks of the \(e\) even-norm owners. Each such
owner can own at most \((N-1)/2\) uncharged marks, by the
two distinct old colors per mark in its owner star.
This costs at most \(e(N-1)/2\).
No other norm collision is discarded.

We use two already audited technical lemmas from the
fixed-leading-fiber proof T2175 (dot archive folder
2026-12-30-T2175-c7-fixed-leading-fiber-generic-constant-marked-pair-bound)
and the endpoint-disjoint norm-fiber refinement. We spell
out the needed consequences.

First, the old cubic splitting fields of genuine comparisons
with \(\nu\ne0\) are jointly independent cyclic degree-three
fields after adjoining the discriminant square roots, the
fixed derivative square roots and a primitive cube root of
unity to the common base \(L^*\). The independent-constant
proof uses irreducibility in the nonconstant linear
constant-coordinate variable and the private simple
discriminant ramification divisor of every old color.
This lemma requires no uniqueness of the positive norms.

Second, choose one comparison tying each new endpoint of
an actual mark. It cannot be identically zero, since the
owner is strict inside, nor nonzero constant at its zero.
Thus it has degree one through three. For the common
displacement \(h=c-a=d-b\), the prior local branch
elimination lemma imposes equalities in relative offsets
of degree at most three, with coefficients in \(L^*\)
and the two old color fields of this mark. It covers
different new degrees and multiple/coincident roots by
following the actual local common-root branch. Restrict
to a small neighborhood preserving \(0<h<b-a\) and the
strict new midpoint margin against all labels. Those
finitely many strict conditions suffice below.

The previous coefficient-sparse sample lemma, applied
inside a closed rational ball in that neighborhood,
gives at most \(k\le n=N-1\) selected active equalities
and a replacement offset sample of joint coordinate
degree at most
\(\Delta_k=\binom nk3^k2^{n-k}\)
over their joint coefficient field. This lemma uses one
generic algebraic Lagrange parameter family, the
multihomogeneous Bézout bound, and primitive-element
residue specialization; not a limit of unrelated
bounded-degree algebraic samples.

Let \(s\le k\) marks supply the selected rows. Adjoin
their two old fields each to \(L^*\), giving \(F_0\).
These fields have disjoint color supports. Adjoin the
sampled common offsets to get \(F\), so
\([F:F_0]\le\Delta_k\).
For the unselected marks, the old fields remain a
jointly independent cyclic composite over \(F_0\).
Its intersection with \(F\) corresponds to a subspace
of the elementary abelian character space of dimension
at most \(\log_3\Delta_k\).
For every unselected mark whose two old fields fail
to retain their independent full cyclic degrees over
\(F\), this subspace has a nonzero intersection with
that mark's two-dimensional coordinate plane.
The planes of different marks have disjoint supports,
so these nonzero vectors are independent.

Consequently at most
\[
s+\log_3\Delta_k\le
\log_3[\binom nk9^k2^{n-k}]\le n\log_3 11
\]
marks are selected or fail field independence.
We now analyze, rather than reject, all other marks.

## 3. Independent marks give signed transfer edges

For an independent mark the width \(b-a\) has degree
nine over \(F\). Its nine conjugate differences are
distinct: equality would put a nonzero difference of
roots from one cyclic cubic field in the intersection
with the other field; its trace is zero, so it
cannot be a nonzero element of the base.
The new endpoint comparisons have degree at most
three and \(d-c=b-a\). Their composite must therefore
be the old degree-nine composite, and each endpoint
has degree three.

The composite has group \(C_3^2\). Its degree-three
subfields correspond to one-dimensional character
lines. The old width has nonzero components on both
original field lines, so the two new endpoints must
belong to those same two fields, in either order.
In the preserved order, \(c-a=d-b\in F\), so
the corresponding root lists are translated.
In the swapped order, \(c+b=d+a\in F\), so the
root lists are reflected. The actual shift or
reflection parameter is, respectively, a difference
or sum of normalized means, belonging to \(K_0\).
The corresponding centered norms are equal.

For each old color with owner \(i\), old donor \(j\),
and new corresponding donor \(l\), compare the
constant terms of the translated or reflected
monic identities. Writing \(X_i=D_i+d_i\) for
the sampled new constants, one obtains

\[
\frac{X_i-X_l}{a_i-a_l}
=\sigma\,\frac{D_i-D_j}{a_i-a_j}+c_e,\qquad
c_e\in K_0,
\]

with \(\sigma=+1\) in translation and \(-1\)
in reflection. Equivalently

\[
X_i-X_l=\lambda_e(D_i-D_j)+c'_e,\qquad
\lambda_e=\sigma\frac{a_i-a_l}{a_i-a_j}>0 .
\]

Positivity follows from the strict old and new
midpoint margins, since the corresponding new
owner-minus-donor margin equals \(\lambda_e\)
times the old one at the translated/reflected
midpoint. The old and new donors must differ:
same-color translation has zero shift by equality
of means, and same-color reflection has negative
\(\lambda_e\). The owner differs from both donors.

New transfer colors cannot repeat across different
old colors. Subtracting the two normalized incidence
equations would give a nontrivial affine relation
in the independent old \(D_i\)'s, since two different
old colors' normalized incidence vectors have
different supports even up to sign.

Each independent mark therefore supplies two transfer
edges with globally distinct old and new colors.

## 4. Ratio multiplicity and block count

For owner leading value \(\alpha=a_i\), let
\(h=a_j-a_i\) be the old donor difference.
For a transfer with ratio \(\lambda>0\) and sign
\(\sigma\), its new difference is \(\sigma\lambda h\).
Norm preservation requires

\[
G_\alpha(h)=G_\alpha(\sigma\lambda h).
\]

At any retained owner its norm polynomial is
nonconstant and non-even. For fixed \(\lambda,\sigma\)
this equation is a nonzero polynomial of degree
at most \(D\), except the trivial \(\lambda=1,\sigma=+1\)
case (same donor, forbidden). For \(\lambda\ne1\),
its leading nonconstant term changes magnitude
under the scaling. For \(\lambda=1,\sigma=-1\)
non-evenness makes the difference nonzero.
The difference always vanishes at zero, so there
are at most \(D-1\) distinct nonzero old donor
parameters for either sign.
There are at most \(2(D-1)\) transfer edges at
one owner with a given ratio.

Let \(I\) denote the independent marks. Randomly
partition the label set into black (probability
\(1/3\)) and white (\(2/3\)), keeping an
**individual transfer edge** only if its owner
is black and both its old and new donor white.
Every one of \(2I\) edges survives with probability
\(4/27\). Hence some partition retains at least
\(8I/27\) edges. We need not retain whole marks.

The retained new-edge graph is simple bipartite.
Orient its edges from owner to new donor.
On any simple cycle, sum the displayed constant
equations along the traversal. The left differences
in \(X\) telescope. Independence of the \(D_i\)'s
forces every coefficient on the right to vanish.
At a black owner on the cycle only the two
incident edges contribute its coordinate, since all
old donors are white. Their coefficients have
opposite traversal signs, hence their positive
ratios are equal.

Within any biconnected block, two edges incident
to the same owner lie on a common cycle (remove
that owner and connect the other endpoints
inside the connected remaining block). Thus that
owner's ratio is identical on all its block
edges. Bridge blocks have degree one.
The owner degree in any block is consequently
at most \(2(D-1)\) (if \(D=1\), no transfers can
occur in the first place).

The number of owners of a nontrivial block is
at most its vertex count minus one, since the
block has a white vertex. Summing this over
blocks gives at most \(N-1\) by the block-cut
forest. The retained graph has at most
\(2(D-1)(N-1)\) edges. Therefore

\[
I\le (27/4)(D-1)(N-1).
\]

Add endpoint, exceptional-owner, and dependent-field
disposals from Section 2 to get the stated bound.

For fixed real leading data the finitely generated
field \(K_0\) is countable, so algebraically independent
old constant tuples are dense. Existence of a marked
family exceeding the bound with arbitrary offsets is
a semialgebraic condition on the old constants, by
real quantifier elimination of the endpoints, strict
winner intervals and disjoint equal-width spans.
It omits dense independent tuples and has empty
interior; a sign-cell decomposition puts it in a
proper algebraic hypersurface or makes it empty.
This is generic-fiber transfer, not a statement
about the remaining exceptional old constants.

## 5. A genuinely quadratic-collision fiber

Let \(B(a)=a^2,\ C(a)=2a^3/5\), and leading values
\(a=1,\ldots,N\). Then
\(\nu_{ij}=2(-i^2-j^2+4ij)/15\), and a distinct
equal-norm partner necessarily is \(j'=4i-j\).
There are quadratically many bad colors in the
earlier norm-collision sense: take integer owners
\(i\in[N/5,N/4]\) and donors
\(j\in[5i/4,3i/2]\). Both \(j,j'\) belong to the
stock, are distinct from each other and the owner,
and have the same positive norm. The \(\Omega(N^2)\)
resulting unordered colors are distinct, since \(i\)
is the smaller endpoint. No owner has even \(G_i\).

Here independent translations are impossible:
both old donors must change to their distinct
partners, since retaining a comparison gives zero
shift. But \(\mu_{ij}=-(i+j)/3\), so changing to
its partner gives mean shift \((2j-4i)/3\), different
for the two distinct old donors of a mark.
All independent marks therefore use reflections.
Their ratio is
\(\lambda=-(i-(4i-j))/(i-j)=(j-3i)/(j-i)\),
injective in distinct old donors for \(i>0\).
Each owner in a retained block has degree at most
one. The same partition and block count gives
\(I\le27(N-1)/8\).
With no exceptional owners the generic constant
bound is now
\[
M_{\rm pair}\le(2+\log_3 11+27/8)(N-1)<7.559(N-1).
\]
Thus quadratic norm-collision counts need not
prevent a genuinely linear generic theorem.

## 6. Global even identity, and the all-constant case

Suppose the two-variable \(G_\alpha(h)\) is even
identically. Its coefficient of \(h\) is
\((2/3)B'B''-C''\). Hence
\(C'=(B')^2/3+\gamma\).
Put \(f=B'\) and express the secant quotient as
the integral average of the derivative.
The norm identity becomes
\[
G_\alpha(h)
=-\tfrac23\operatorname{Var}_{u\in[0,1]}
 f(\alpha+uh)-2\gamma.
\]
Expanding \(f(\alpha+uh)=f+f'uh+
f''u^2h^2/2+\cdots\), the variance's coefficient
of \(h^3\) is
\(f'f''\operatorname{Cov}(u,u^2)=f'f''/12\).
Evenness forces \(B''B'''=0\) identically.
Thus \(B\) has degree at most two, \(C\) at
most three.

If \(B\) is affine, \(C\) is affine too.
The envelope is the maximum of affine functions
in one scalar cubic \(H(x)\), plus a common
polynomial. Each line wins on an interval of
that scalar, and the cubic is monotone on at
most three intervals. This gives \(O(N)\) runs
for all \(D_i\).

Otherwise write
\[
B(a)=u a^2+v a+w,\quad u\ne0,\qquad
C(a)=\tfrac{4u^2}{9}a^3+\tfrac{2uv}{3}a^2+
(v^2/3+\gamma)a+n_0.
\]
Put \(k=2u/3,\ \beta=v/3\), and
\(\Phi(z)=z^4/(4k)+\gamma z^2/(2k)\).
Expanding \(\Phi(x+\beta+ka)-\Phi(x+\beta)\)
gives cubic coefficient \(a\), quadratic
coefficient \(ua^2+va\), and linear coefficient
\(4u^2a^3/9+2uva^2/3+(v^2/3+\gamma)a\).
Thus \(p_i(x)\) is a horizontal translate of
the fixed quartic \(\Phi\), plus a label-specific
constant and a common polynomial. The following
more general lemma applies.

### Translates of a fixed polynomial have linear envelope length

**Lemma.** For any fixed real polynomial \(F\) of
degree \(d\) and arbitrary horizontal translates
and vertical offsets, the whole-axis strict upper
envelope word of \(N\) functions \(F(x+s_i)+D_i\)
has \(O_d(N)\) length.

For \(d\le1\) this is immediate. For \(d\ge2\)
collapse equal shifts to the largest vertical
offset (keeping one representative when tied);
this preserves every originally strict winner
and gives the stated upper bound also with ties.
Distinct translates' pair differences are nonzero
polynomials of degree at most \(d-1\).

Partition the input axis of \(F\) at the distinct
real roots of \(F''\), into \(b\le d-1\)
open convexity/concavity bands \((l,u)\).
Within one band the \(i\)-th label is eligible
on time domain \((l-s_i,u-s_i)\).
On any common eligible domain, the derivative
of the pair difference is
\(F'(x+s_i)-F'(x+s_j)\), of fixed strict sign
since \(F'\) is monotone on the band.
Thus two eligible labels can cross at most
once on their overlap.

On a tail band all eligible intervals are
prefixes or all suffixes. Their restricted
winner word is DS2: an alternating four-run
pattern ABAB would have both labels eligible
in its first three occurrences for prefixes, or
last three for suffixes, requiring two crossings.
Common full domains give the same conclusion.
A DS2 word has length at most \(2N-1\).

For a finite band of length \(L=u-l\), partition
actual time into bins of length \(L\).
Each label meets at most two open bins in
positive length. Inside each bin its eligibility
domain is either the whole bin, a prefix, or a
suffix, since an interval of length \(L\) cannot
have both endpoints strictly inside an equally
long bin. Divide its participating labels into
these three categories.
Each category's restricted winner word is DS2.

If \(n_{\rm bin}\) labels participate, their category
words have total length at most \(2n_{\rm bin}\).
The active union in each category is a prefix,
suffix or whole bin, so its winner and availability
changes give at most its word length interior
breakpoints. Overlay the three categories:
at most \(2n_{\rm bin}+1\) open intervals result.
On each there are at most three fixed eligible
candidates, and each pair crosses at most once,
so at most four pieces of the band envelope.
For \(n_{\rm bin}\ge1\) this bounds its pieces
in a bin by \(12n_{\rm bin}\).
Sum over bins, using participation at most two
per label: at most \(24N\) band pieces.

Collect the endpoints of all restricted band
pieces, and every label band entry/exit endpoint
(to account for boundary-only isolated ties).
There are at most \(50bN\) endpoints even allowing
overcounting. Within each of the resulting open
overlay intervals there is at most one fixed
candidate per eligible band. Any other strict
winner would have to be its own band's strict
winner. An interior isolated tie inside one
band cannot evade the restricted breakpoints:
pair differences there are strictly monotone
on common eligible domains, and label
availability boundaries were included.
The global maximum on each overlay interval is
therefore among at most \(b\) fixed translates.
Their pair differences have degree at most
\(d-1\), giving at most \((d-1)\binom b2\)
pair roots there, even counting roots causing
a split by an isolated tie. Hence the whole
strict winner length is bounded by
\[
(1+50bN)(1+(d-1)\tbinom b2)=O_d(N).
\]
This proves the lemma without generic vertical
offsets and completes the even leading-family case.

## 7. Rational leading curves

The preceding ratio argument also applies to any
fixed bounded-degree rational \(B=P_B/Q_B,\ C=P_C/Q_C\)
with numerator and denominator degrees at most
\(d\ge1\), avoiding poles at all selected \(a_i\).
The divided difference of \(B\) has polynomial
numerator
\([P_B(\alpha+h)Q_B(\alpha)-P_B(\alpha)Q_B(\alpha+h)]/h\)
and denominator \(Q_B(\alpha+h)Q_B(\alpha)\).
Its total degrees are at most \(2d-1,2d\), and
\(h\)-degrees at most \(d-1,d\), respectively.
Combining the squared \(B\) and linear \(C\)
terms writes \(G=U/V\) with total degrees
at most \(6d\), \(h\)-degrees at most \(3d\),
and \(V(\alpha,0)\ne0\) at valid owners.

The even-identity numerator
\(U(\alpha,h)V(\alpha,-h)-U(\alpha,-h)V(\alpha,h)\)
is odd in \(h\) and has total degree at most \(12d\).
If nonzero, one odd coefficient bounds the
number of exceptional owners by \(12d-1\).
At any other owner, \(G_\alpha\) is analytic
at zero, nonconstant and not even.
It cannot be invariant under multiplication
of \(h\) by \(\sigma\lambda\) of magnitude
different from one (its first nonconstant
Taylor coefficient would change), nor under
\(-h\). The trivial \(+h\) case is again a
forbidden same-donor transfer.
Clearing denominators, the norm-preservation
equation has a nonzero numerator of
\(h\)-degree at most \(6d\) with a root at zero.
At most \(6d-1\) nonzero donor differences
are possible per sign at a fixed ratio.
The same edge partition, block and sample
arguments give the generic constant bound
\[
\left(2+\log_3 11+\frac{12d-1}{2}
+\frac{27}{4}(6d-1)\right)(N-1).
\]

If the rational even identity holds globally,
its Taylor series over the rational function
field in \(\alpha\) has the same first and
third odd coefficients as above, since it is
regular at \(h=0\) there. They force
\(C'=(B')^2/3+\gamma\), \(B''B'''=0\).
The rational function field is an integral
domain. A rational function with identically
vanishing third derivative is a polynomial
of degree at most two, by integrating constant
derivatives (or observing any pole would
persist in a derivative).
Thus this is exactly the previously handled
polynomial translate family, and no further
global rational even case remains.

## 8. Exact native controls

The Python checker computes the norm polynomials
for 80 random bounded-degree polynomial
leading fibers and 1,360 owner values in exact
rational algebra, including the precisely
identified even-exceptional owners.
It checks 1,255 ratio multiplicity groups and
1,282 positive-norm transfer candidates.
Forty constructed globally even fibers verify
the variance formula and classification;
39 nonaffine ones verify the exact quartic
translate coefficient identities.

For the quadratic-collision example at
\(N=32,64,128,256\), it verifies respectively
185, 779, 3,193, 12,919 bad colors and exact
injectivity of the positive reflection ratios
(58, 250, 1,036, 4,216 candidates).

The second part generates 12 arbitrary-shift
and offset banks of translated polynomials
of degrees 4, 5 and 6, including both signs
of the quartic leading coefficient.
All pair roots are isolated exactly in
disjoint rational intervals, all band and
bin endpoints included, and every winner
tested at exact rational samples.
Across 1,250 complementary sample cells,
218 nonempty bin categories and 308 category
runs, the checker verifies each category's
DS2 property, the at-most-two-bin participation
count, the band length bounds and the
literal whole-axis winners. The full rational
profile/shift/offset banks are recorded.

These finite controls verify the new algebraic
and translate mechanisms; the theorem is the
independent argument above.
