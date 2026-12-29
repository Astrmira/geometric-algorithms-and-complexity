# A4 — Sharp K=2 gap at a finite number of planar radial levels

Fix one source at the origin in the Euclidean plane and distinct
nonzero actual site vectors \(P\). A candidate \(u\in P\) covers
target \(t\in P\) exactly when
\(\|u-t\|<\|t\|\); all sites have both roles, all costs are one,
and the LP is the usual nonnegative fractional cover.
Write \(K\) for the integer minimum, \(W\) for the fractional
minimum, and \(L\) for the number of distinct values of
\(\|p\|\), \(p\in P\).

**Theorem.** In the class with at most \(L\ge1\) radial levels
and integer optimum \(K=2\), the exact worst-case gap is
\[
                  \boxed{\sup K/W=2-\frac1L}.
\]
The bound is achieved by finite rational shared-site examples
with exactly \(L\) different radii and \(4L\) sites. Their
radial aspect ratios can be arbitrarily close to one (for
\(L=1\) they are exactly one). For any prescribed rational
aspect bound \(1+\eta>1\) one can choose such rational examples
with coordinate bit length \(O(\log(L+1)+\log(2+1/\eta))\).
This quantitatively separates the equal-radius case \(L=1\)
(\(K=2\) has no gap) from the thin-annulus examples with
unboundedly many allowable radii. Current main
`15-geometry.tex` has the thin-annulus unrestricted radial
gap approaching two; it does not give the fixed-number-of-
radial-level sharp interpolation established here.

## 1. Upper bound by a shared layer and interval Helly

Write \(\delta=W-1\ge0\), and take an optimal fractional cover
\(x\). For any actual target row, its total missed \(x\)-weight
is at most \(\delta\). For a radial level \(r\) let the weight
of its candidates be \(W_r\).

Suppose \(W_r>2\delta\) for some level. Then **every pair of
actual target rows** has a common positive-weight candidate on
this level: together their missed mass there is at most
\(2\delta<W_r\). In particular, any two actual sites at radius
\(r\) have a common candidate at radius \(r\) strictly closer
to each than the source. On one common circle this means each
of the two angular distances from the candidate is \(<\pi/3\);
the shorter angular distance between the two sites is
strictly less than \(2\pi/3\).

A finite set of directions on a circle with all pairwise shorter
distances \(<2\pi/3\) is contained in one angular arc of length
strictly less than \(2\pi/3\). For completeness, if it were
not contained in any open semicircle, the planar origin would
be in the convex hull of the unit directions. By Carathéodory,
some two or three directions would already have this property.
Two would be antipodal, impossible. Three would have cyclic
gaps each at most \(\pi\); the pair distance bound forces each
gap \(<2\pi/3\), impossible since their sum is \(2\pi\).
Thus the directions fit inside an open semicircle. In that
unrolling the angular extreme pair has ordinary difference
equal to its shorter circular distance, hence the claimed
strictly shorter containing arc \(J\).

At any target vector of radius \(R>0\) and angle \(\phi\),
the radius-\(r\) candidates are covered on the angular arc
\[
        |\theta-\phi|_{\rm circ}<\arccos(r/(2R))
\]
if \(r<2R\), and none if \(r\ge2R\). This follows immediately
from \(2u\cdot t>\|u\|^2\). Every nonempty such arc has length
strictly less than \(\pi\). Its intersection with \(J\) is
connected in the linear angular order on \(J\): two disjoint
intersection components would require the two arcs together
to cover the whole circle, whereas their total lengths are
less than \(2\pi\). Therefore each target row, restricted to
the positive support on this radius level, consists of a
nonempty **linear interval** of that finite ordered support.
All pairs of these intervals have a common support label by
the preceding weight inequality. The finite linear interval
Helly property gives a single support label in every interval
(the largest left endpoint does not pass the smallest right
endpoint). That candidate covers all actual targets, contrary
to \(K\ge2\).

We have proved, for every radial level of positive support,
\[
                         W_r\le2(W-1).                        \tag{1}
\]
If \(W=1\) the same conclusion follows directly by noting all
positive candidates are then universal; so no \(K\ge2\)
exception. Sum (1) over at most \(L\) levels:
\[
                      W\le2L(W-1),
       \qquad W\ge\frac{2L}{2L-1}.                            \tag{2}
\]
For \(K=2\) this gives the stated upper gap. In fact \(L\)
in (2) may be replaced by the number of radial levels carrying
positive mass in the particular fractional optimum. The
argument uses the actual layer's own target rows; replacing
shared roles by unrelated target normals would invalidate
the step forcing the short containing arc.

## 2. A smooth real family in exactly L layers

Set
\[
       A(s)=\arccos(e^s/2),\qquad A(0)=\pi/3,
\]
defined for \(e^s<2\). Direct differentiation yields
\[
       A'(s)=-\frac{e^s}{\sqrt{4-e^{2s}}},\qquad
       A''(s)=-\frac{4e^s}{(4-e^{2s})^{3/2}}<0.               \tag{3}
\]
Choose \(0<\varepsilon\le1/100\) small enough for the desired
thin annulus. For \(L\ge2\) choose distinct symmetric,
equally spaced log-radii
\[
       x_i=-\varepsilon+\frac{2\varepsilon(i-1)}{L-1},
          \quad i=1,\ldots,L.
\]
For \(L=1\), simply take \(x_1=0\). The actual radii are
\(r_i=e^{x_i}\), and the set of log-radii is invariant under
negation. Set a small positive angle function
\[
      a(x)=\frac1{10}+\frac{A(2x)-A(0)}2 .                    \tag{4}
\]
On our compact interval, \(|A'|<1\), so
\(0.09\le a(x)\le0.11\) radians. Also every cross-radius
coverage half-angle \(A(x_i-x_j)\) differs from \(\pi/3\)
by at most \(0.02\).

For each radius \(e^{x_i}\), create two positive-support
candidates at polar angles \(+a(x_i)\) and \(-a(x_i)\).
Let these \(2L\) sites be the set \(S\). All cover all other
sites of \(S\): their maximum angular separation is at most
\(0.22\), strictly below every applicable half-angle.

Now fix a target log-radius \(y=x_j\). A support candidate
of log-radius \(x\) and angle \(\theta\) covers target angles
in the open interval \((\theta-A(x-y),\theta+A(x-y))\) near
angle zero. The lower endpoint for the plus support is
\[
                    b_y(x)=a(x)-A(x-y).
\]
From (3)–(4),
\[
           b_y'(x)=A'(2x)-A'(x-y).
\]
Since \(A'\) is strictly decreasing, this derivative is
positive for \(x<-y\), zero at \(x=-y\), and negative for
\(x>-y\). Hence the **unique maximum** among the plus
support lower endpoints is attained at the sampled
\(x=-y\). Each minus support of the same log-radius has
lower endpoint \(b_y(x)-2a(x)\), so all are strictly below
their plus counterparts. The unique maximum of all \(2L\)
lower endpoints is thus the plus support at log-radius \(-y\).

Choose the left witness angle \(w_y\) strictly between this
largest lower endpoint and the second largest of all \(2L\)
endpoints. Every support's upper endpoint is positive,
above \(0.9\); \(w_y<0\). It follows that a target at radius
\(e^y\) and angle \(w_y\) is strictly covered by exactly all
supports except the plus support of log-radius \(-y\).
The missed one's inequality is also strict in the failing
direction. Reflecting gives a target at radius \(e^y\) and
angle \(-w_y\), covered by all supports except the corresponding
minus support. Call the \(2L\) added witness sites \(T\).
They are actual sites and hence candidates as well.

Both witnesses on each given level are strictly outside each
other's cover arc. To see this with ample slack, all lower
endpoints lie between \(-0.11-(\pi/3+0.02)\) and
\(0.11-(\pi/3-0.02)\), hence the negative witness angle
has magnitude between \(0.91\) and \(1.18\) radians.
The mirrored shorter angular separation is therefore between
\(1.82\) and \(2.36<\pi\) radians, strictly more than
\(\pi/3\), the same-radius threshold. The two witnesses at a
given radius are distinct from the two supports, and different
levels are distinct by radius. Thus \(P=S\cup T\) has exactly
\(4L\) sites on exactly \(L\) distinct radii.

## 3. Exact weighted certificates and integer optimum

Each support target is covered by all \(2L\) support candidates.
Each witness target is covered by \(2L-1\) of them, missing
its single specified support. Since negation permutes the
sampled log-radii, these \(2L\) missed support labels are all
different: there is exactly one witness per support label.

Assign primal weight \(1/(2L-1)\) to each support, zero to
witness candidates. Every target row has weight at least one,
and the cost is \(2L/(2L-1)\).

Assign dual weight \(1/(2L-1)\) to each witness target, zero
to support targets. A support candidate covers exactly
\(2L-1\) witnesses, so its dual sum is one. A witness candidate
fails to cover its distinct mirrored same-radius witness,
so covers at most \(2L-1\) of all witness targets; its dual
sum is also at most one. Thus this dual is feasible and of
the same cost \(2L/(2L-1)\). Weak duality proves exact
fractional optimum.

Any two distinct support candidates cover every support and
every witness (each row misses at most one support).
No single support covers all witnesses (each support has its
unique missed witness), and no witness is universal because
of its mirrored same-level failure. Thus integer optimum
is precisely two. Combining with (2) proves the exact gap.

This construction uses true shared sites, not separate-role
constraints. In particular the witness columns were included in
the dual feasibility proof, and the support rows were included
in primal feasibility.

## 4. Rational exact realization and quantitative scale

All required signs in the preceding argument are strict, in
both the success and specified failure directions. Each radius
can therefore be approximated by a positive rational and every
unit direction by a rational stereographic unit vector, using
the same rational radius for the four sites of its level.
Continuity preserves all required signs, with exactly \(L\)
distinct radius values. Taking sufficiently small
\(\varepsilon\) gives any desired aspect bound \(1+\eta>1\).

A quantitative polynomial-height version is useful. On
\(|s|\le0.04\), the expressions (3) satisfy
\[
                   |A'|<1,\qquad -A''>1/3 .
\]
For example \(0.9<e^s<1.1\) there, so the derivative bound
follows from \(e^s/\sqrt{4-e^{2s}}\le1.1/\sqrt{4-1.1^2}<1\),
and \(-A''>4(0.9)/4^{3/2}>1/3\).
For \(L\ge2\), put \(\Delta=2\varepsilon/(L-1)\).
By the mean value theorem, if \(x<-y\),
\(b_y'(x)\ge(-y-x)/3\), and if \(x>-y\),
\(b_y'(x)\le-(x+y)/3\). Integrating to the maximum gives
\[
             b_y(-y)-b_y(x)\ge (x+y)^2/6 .
\]
Every sampled nonmaximal plus competitor is therefore below
the maximum by at least \(\Delta^2/6\); every minus
competitor is also below it by at least this much (or by
\(2a(x)\ge0.18\)). Choosing every witness exactly halfway
between the two largest endpoints gives angular margin at
least \(\Delta^2/12\) for the tight exclusions and inclusions.
All other required margins are bounded below by absolute
positive constants as in §2. The \(L=1\) case has an absolute
margin using \(a(0)=0.1\).

Choose \(\varepsilon\) in a range comparable to
\(\min(\eta,1)/100\) (or smaller by a fixed constant);
\(e^{2\varepsilon}<1+\eta\) with ample slack. For rational
coordinates approximate each \(r_i=e^{x_i}\) and each tangent
parameter \(t=\tan(\theta/2)\) by a rational of one common
denominator \(D\), within \(1/D\).
Use exact rational unit vectors
\(((1-t^2)/(1+t^2),2t/(1+t^2))\). Because \(2\arctan t\)
has derivative at most two, angular errors are at most
\(2/D\). Since all radii remain near one, their log errors
are at most \(2/D\); thus a support-witness angular
comparison's difference from its threshold \(A(x-y)\)
changes by at most \(8/D\) (use \(|A'|<1\)).
Choose \(D\) at least \(1000/\Delta^2\) rounded up, and
also large enough for the aspect-ratio slack and distinct
radii (these latter scales are no larger in order). The
strict required angular margins are preserved. The numerators
remain \(O(D)\) before multiplying the radii and rational
unit-vector entries; resulting rational coordinate bit
length is \(O(\log D)=O(\log(L+1)+\log(2+1/\eta))\).
For \(L=1\) a fixed rational radius and constant denominator
suffice. This is an existence/height statement; a practical
implementation can propose approximate angles and radii and
certify the true distance comparisons exactly, as in the
standalone replay.

## 5. Independent exact controls

The replay constructs rational stock banks from the real
angle/radius prescription, using common rational radii for
the four sites of each level. It checks actual squared norms,
radial aspect and every pair's strict Euclidean progress by
BigInt after denominator handling, then tests the complete
shared-site primal/dual certificate and all one-/two-candidate
cover assertions. For small banks it also enumerates all
candidate subsets to obtain the independent integer optimum.
The finite controls are only checks of physical realizability;
the sharp upper bound and quantitative margin proof above are
analytic.

### Exact replay results

The standalone checker uses a purely rational construction,
not floating trigonometric proposals. To keep the exact radii
small it chooses distinct positive rational radii close to one
and their reciprocal partners (and radius one for odd \(L\)),
so their log radii are symmetric, which is all the unique-peak
proof needs. The additive constant in (4) uses a fixed rational
base rotation close to the stated angle. Support directions
are built from algebraic half-angle square roots
\(\cos(A(2x)/2)=\sqrt{(2+r^2)/4}\) and
\(\sin(A(2x)/2)=\sqrt{(2-r^2)/4}\), enclosed to a chosen
rational denominator by exact integer square roots, and then
made exactly unit by a rational stereographic tangent. Witness
endpoints are likewise computed from the exact support angles
and \(\cos A(x-y)=r_i/(2r_j)\), using certified square roots
for their sine. Their rational tangent order is checked
explicitly; each witness takes the midpoint of the two
largest tangents and is again an exact rational unit direction.
Every required progress sign is finally tested independently
on the resulting actual radii and rational directions by
the cleared exact dot inequality, not by these endpoint
approximations.

The replay covers 46 banks, \(L=1,2,3,4,5,8,16,32,64\) at
five radial thickness scales \(10^{-2},10^{-4},10^{-8},
10^{-12},10^{-20}\), and one \(L=128\) bank at the thinnest
scale. There are 3,212 exact sites, 803 reciprocal/log-symmetric
radial-level checks, 3,212 squared radius/unit checks,
89,324 certified square-root enclosures and 803 unique
witness-endpoint order checks. Every one of 701,744 actual
ordered-site comparisons is evaluated exactly, including
175,436 strict support-to-support cover checks,
1,606 actual witness single-miss rows and their strict missed
signs, and 1,606 strict mirrored-witness failures.
All 3,212 actual primal row and dual column certificate sums
are valid, every one of 86,915 support-pair covers is checked,
and 3,212 candidates are individually nonuniversal. Twenty
small stocks use direct exhaustive integer-cover enumeration
(349,500 subsets), always obtaining optimum two.

In the largest bank there are exactly 128 different radii,
512 sites, aspect ratio \((1+10^{-20})^2\), LP value
\(256/255\), integer value 2, and exact gap \(255/128\).
The smallest computed strict tangent-endpoint difference in
that bank is positive at about \(5.93\cdot10^{-45}\), certified
by the exact endpoint and independent cover tests. Representative
full coordinates are retained in the split data files;
all larger coordinates are reconstructed deterministically
from the listed integer parameters and checked by the replay.
