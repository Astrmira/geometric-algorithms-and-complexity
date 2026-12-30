# C6: dense separated 2+2 pair blocks with a genuinely straight exterior line

The preceding sharp square-root-order 2+2 construction used
an arbitrary convex exterior inverted polygon built from
secants of quartic target points. This addendum proves a
stronger support-realization statement: the exterior stock
can be confined to a **single actual line in projected
three-space**, arbitrarily close to a common macro point.
This leaves it free for further sufficiently small
perturbations. It still does not solve two-sided
compatibility or global C6 independence.

## 1. Statement

For every fixed \(k\ge3\), \(t\ge1\), there are
\(tk\) local line-bank labels in a small cluster,
two optional angular guards, and \(k(k-1)\) exterior labels
lying on one exact straight line, such that every
within-block pair of \(k\) local labels is contained in
a true strict **2-local/2-exterior simplex facet** with
two designated adjacent exterior-line labels.
The designated \(t\binom k2\) facets all coexist.

The exterior line labels are of the form
\(w_j=(0,\eta t_j,1)\), where the distinct positive
rational \(t_j\)'s are fixed for the chosen \(k\).
The parameter \(\eta>0\) can be arbitrarily small,
so the exterior stock is itself an arbitrarily small
collinear cluster about \((0,0,1)\).
For each such sufficiently small fixed \(\eta\),
the local-cluster parameter \(\varepsilon>0\)
may then be arbitrarily small. All exterior positions
are uniformly bounded away from the local cluster
center. This is the stated order of limits.

For \(t=k\), the local and exterior cardinalities are
comparable and the local 2+2 pair graph contains
\(k\) disjoint copies of \(K_k\).
Its exterior inverted projections lie on a circle and
are all distinct extreme polygon vertices; the local
second coefficients can be further chosen generically
so that every leading upper chain has no triple tie.
Thus this again attains the square-root-order local
pair chromatic bound of the prior theorem, now with
real collinear exterior positions.

## 2. Positive parabolic exterior targets from quartic contacts

Let \(a_i=16^i,\ 0\le i<k\), and \(A=a_{k-1}\).
For each selected pair \(a<b\), seek a quartic

\[
P(s)=-(s-a)^2(s-b)(s-u)
=-s^4+m s^3-h s^2+\xi s-a^2bu
\]

with \(b<u<2b\), whose coefficient point lies just
below the parabola \(h=m^2/4\).
Write \(u=b+\Delta\). Direct multiplication gives

\[
m=2a+b+u,\quad h=a^2+2a(b+u)+bu,\quad
\xi=a^2(b+u)+2ab u .
\]

In particular

\[
h-m^2/4=2ab+a\Delta-\Delta^2/4.
\]

Choose a positive rational \(R\) slightly greater
than \(\sqrt{C}\), where \(C=4a(a+2b)\), and set

\[
\gamma=(R-C/R)/2,\qquad
\Delta=2a+(R+C/R)/2.
\]

Then \(\gamma>0\),
\((\Delta-2a)^2-\gamma^2=C\), and hence exactly

\[
h=m^2/4-\gamma^2/4,\qquad
t^-=(m-\gamma)/2,\quad t^+=(m+\gamma)/2,
\qquad t^-t^+=h,\quad t^-+t^+=m.
\]

The interval \([t^-,t^+]\) may be made arbitrarily
short by choosing rational \(R\downarrow\sqrt C\).
Its limiting midpoint is
\((4a+2b+\sqrt{4a^2+8ab})/2\).
For fixed \(b\) these midpoints strictly increase with
\(a\); different larger-endpoint groups are disjoint,
since \(a\le b/16\) makes the numerator \(<3b\),
while the next larger group has parameter \(16b\).
Thus choose all finitely many rational \(R\)'s sufficiently
near their roots so the closed intervals \([t^-,t^+]\)
are positive, distinct and pairwise disjoint.
Also \(b<u<2b\) holds: in the limit
\(\Delta/b \le 1/8+\sqrt{33/64}<1\), and persists
under the small rational changes.
Consequently \((b,u)\) contains no other stock parameter.
The polynomial \(P\) vanishes exactly at the designated
stock parameters \(a,b\), and is strictly negative at
every other stock parameter.

Let \((t_j)\) be the increasing concatenation of the
two endpoints from each disjoint interval. There are
exactly \(2\binom k2=k(k-1)\) of them, and each selected
pair's two endpoints are adjacent. On the parabola
of support scores \(mt-t^2\), precisely those two
endpoints attain \(h\), since

\[
mt-t^2-h=-(t-t^-)(t-t^+)
\]

is negative at each of the other exterior parameters.

## 3. Replace the abstract parabola by inversion of a real line

For sufficiently small fixed \(\eta>0\) take actual
exterior labels

\[
w(t)=(0,\eta t,1).
\]

Their inverted transverse projections are

\[
Q(t)=\left(\frac{\eta t}{1+\eta^2t^2},
            \frac{1}{1+\eta^2t^2}\right),
\]

which lie on the circle of center \((0,1/2)\)
and radius \(1/2\). Distinct positive parameters
give distinct circle points, each an extreme polygon
vertex. For a selected interval \((t^-,t^+)\) with
sum \(m\) and product \(h\), put

\[
M_\eta=\frac{\eta m}{1-\eta^2h},\qquad
H_\eta=\frac{1}{1-\eta^2h}.
\]

Choose \(\eta\) so all denominators are positive.
Direct calculation gives the exact identity

\[
M_\eta Q_y(t)+Q_z(t)-H_\eta
=\frac{\eta^2(mt-t^2-h)}
{(1-\eta^2h)(1+\eta^2t^2)} .
\]

Thus the two chosen exterior line labels, and only
those two, attain the exterior maximum at transverse
normal \((M_\eta,1)\), exactly as for the parabola.
This is not an approximate transfer of the exterior
maximizer ordering.

## 4. Local clique blocks and strict support

As before put \(D=16A^2,\ T_B=BD,\ s_{B,i}=T_B+a_i\),
for \(B=0,\ldots,t-1\).
Define local stock

\[
p_{B,i}=(\varepsilon s_{B,i},
          \varepsilon^2\eta a_i^3,
          \varepsilon^2(s_{B,i}^2-\eta^2 a_i^4)).
\]

The optional guards are \((0,-\varepsilon,0)\)
and \((0,0,-\varepsilon)\), so the fixed angular
reference convex hull is then full-dimensional.

For the chosen exterior normal \((M_\eta,1)\)
and curvature \(-H_\eta\), the leading height of a
local line label, divided by \(\eta^2\), is exactly

\[
\frac{m a_i^3-h s_{B,i}^2}{1-\eta^2h}-a_i^4.
\]

As \(\eta\to0\) this tends to
\(m a_i^3-hs_{B,i}^2-a_i^4\).
In block \(B\), add the linear horizontal score
\((\xi+2hT_B)s_{B,i}\). Removing the common constant
\(hT_B^2+\xi T_B\) leaves

\[
\xi a_i+m a_i^3-h a_i^2-a_i^4
=a^2bu+P(a_i).
\]

Exactly \(a,b\) tie; every other label in that
block has the strict quartic deficit.

For another block write \(\Delta'=T_{B'}-T_B\)
and \(x=\Delta'+a_i\). Its corresponding score
after removal of the common constant is
\(\xi x-hx^2+m a_i^3-a_i^4\).
Since \(u<2b\), \(m<4A\), \(h\ge b^2\ge1\), and
\(\xi/h\le 3a^2/b+4a<5A\).
Since \(|x|\ge16A^2-A\ge15A^2\ge10A\),
the score is at most
\(-hx^2/2+4A^4<0\), below the selected positive
level \(a^2bu\).

As \(\eta\) becomes sufficiently small (for fixed
\(k,t\)), the scaled second-order heights converge
to these scores. Adjust the line slope to the exact
two-local-label equality for the actual fixed
\(\eta\). All strict upper-edge deficits persist for
the finitely many designated block pairs.
If desired, now independently perturb the fixed
transverse second coefficients by arbitrarily small
rational vectors, preserving those strict upper
edges and adjusting their line slopes.
At all the finitely many exterior circle-polygon
edge normals avoid three-label collinearity of
the planar upper stocks; this is finite avoidance
of nonzero affine determinants in the adjustable
transverse coefficients because the \(s_{B,i}\)
are distinct and the transverse normal nonzero.
Thus the generic \(r=2\) condition can simultaneously
be imposed. This perturbation does not move any
actual exterior point off its line.

## 5. Exact physical 2+2 tetrahedra, not just support limits

With \(\eta\) fixed sufficiently small, for one
designated local pair and its two exterior witnesses
take the actual score

\[
S(x,y,z)=\varepsilon X x+M y+z+
 K(x^2+y^2+z^2).
\]

Impose the three linear contact equalities at the
four designated actual labels in \(X,M,K\).
In the limit \(\varepsilon\to0\), dividing the
two exterior equations by their nonzero exterior
squared norms gives

\[
M Q_y(t^-)+Q_z(t^-)+K=0,\quad
M Q_y(t^+)+Q_z(t^+)+K=0 .
\]

Their matrix in \(M,K\) is nonsingular: the two
\(Q_y\)'s are different because \(t^-\ne t^+\)
and \(1-\eta^2 t^-t^+>0\).
The solution is \(M_\eta,-H_\eta\).
Divide the local/local equation by \(\varepsilon^2\);
its \(X\)-coefficient tends to the nonzero line
difference \(a-b\), and its limit determines
exactly the corrected local slope just prescribed.
The full limiting three-equation system is
therefore nonsingular.

The resulting exact actual solutions converge
to those prescribed limits. The other local
line labels have strict second-order deficits;
the two angular guards have strict first-order
deficits because \(M_\eta>0\) and the normal
\(z\)-coefficient is positive. All other exterior
labels have strict limiting deficits by Section 3.
Thus the exact contact equalities expose precisely
these four labels for all sufficiently small
\(\varepsilon\). Since \(K<0\), this is an actual
empty-interior sphere.

The four projected contact positions are
affinely independent. The local difference has
leading direction \(e_x\), whereas the two
distinct \(w(t^\pm)=(0,\eta t^\pm,1)\) are
linearly independent in the transverse plane.
Hence the determinant of the three affine
contact difference directions has a nonzero
first-order coefficient. Their inverse
stereographic positions are affinely independent
as well, by the same homogeneous-row argument
as in the previous packet. Consequently each
support is a true simplex facet of the complete
inscribed four-hull, even if some other facets
are nonsimplex because of the deliberately
collinear exterior stock.

All facets coexist since the designated list
is finite for fixed \(k,t\). Their nonsingular
contact systems and strict outsider inequalities
also persist under sufficiently small subsequent
perturbations of the entire actual stock,
including perturbing exterior positions off
the line if a later construction requires it.
This gives ordinary open stability, not a
claim that arbitrary-size replacements of
exterior labels preserve the facets.

The exterior order is still just one fixed
curve order. Its adjacent pairs label the
local pair targets. Consequently the same
one-sided limitation remains: one can choose
the local stock without the exterior labels,
or an exterior stock avoiding all designated
adjacent pairs, without completing any
designated mixed facet. A global C6 construction
would need further compatible constraints;
this packet does not infer such a construction.

## 6. Independent exact native control

The checker computes rational root brackets
for \(R\) by integer square roots, verifies the
exact pair sum/product equations and the
strictly disjoint exterior parameter intervals.
All exterior labels are exactly
\((0,\eta t_j,1)\), which is also explicitly
checked. It independently enumerates the
transverse inverted exterior polygon, verifies
all exactly-two target maxima, and computes
the complete leading upper chains at all
its edge normals, with explicit small
rational second-height perturbations
preserving the designated pairs and
avoiding all upper triple ties.

The four tested stocks \(k=t=3,4,5,6\)
verify 173 true designated 2+2 simplex
facets via exact three-equation rational
physical supports, 8,651 strict outsider
comparisons, and independent nonzero
integer homogeneous inverse-stereographic
facet cofactors. There are 68 exterior
polygon edge normals across these controls.
For the first two stocks the complete
actual hulls are also enumerated (310
total facets); every actual simplex
2-line/2-exterior facet is independently
checked against the complete leading
chain catalog. The largest local scale
denominator power is 240.

The compact report records all exact
exterior line parameters, both scales,
the fixed rational second-coefficient
perturbations, every designated four-label
facet, full hull summaries for the two
smaller stocks and SHA-256 digests of
the complete rational coordinates,
actual three-equation supporting score
coefficients, and independent integer
facet cofactors. The source regenerates
all fraction tables exactly.
