# C6: sharp square-root coloring order for separated line 2+2 pair graphs

This refines the previous collinear-cluster packet. Its all-pair
clique was built using triangle-plus-exterior faces. Here we isolate
the genuine two-local/two-exterior tetrahedron facets, prove their
smaller natural coloring scale, and attain that scale with explicit
real inscribed four-dimensional stocks of comparable local and
exterior cardinalities.

The statement concerns the **local pair graph of crossing 2+2
facets**, not the full four-polytope's facet independence number.

## 1. Upper bound

Fix distinct ordered real line parameters \(s_1<\cdots<s_n\). The
local bank is

\[
p_i(\varepsilon)=\varepsilon s_i e_x+
 \varepsilon^2 b_i+o(\varepsilon^2).
\]

Write \(b_{i,\perp}\) for the transverse \((y,z)\) coordinates.
Additional local guards are allowed, since they can only remove
supports on the designated line bank. The exterior labels converge
to a fixed finite inventory of nonzero positions \(w_j^0\); no
exterior derivative is required. Define

\[
Q_j=\left(\frac{w_j^0}{\|w_j^0\|^2}\right)_\perp.
\]

Assume their convex hull is a nondegenerate planar polygon of
\(g\) edges. Consider true crossing 2+2 tetrahedra with two line
labels and two exterior labels with **different** projected
\(Q_j\). Pairs of exterior labels with identical projected \(Q_j\)
are outside the scope.

For each outward unit edge normal \(v\in S^1\), write

\[
h(v)=\max_j v\cdot Q_j,\qquad
H_i(v)=v\cdot b_{i,\perp}-h(v)s_i^2.
\]

Let \(r\) be the maximum number of the planar labels
\((s_i,H_i(v))\) simultaneously on an upper supporting line
(with positive height coefficient), over these edge normals.
The generic case is \(r=2\).

**Theorem.** At all sufficiently small scales the local pair graph
of the indicated 2+2 facets is properly colorable with

\[
\left\lceil2\sqrt{2g\lfloor r^2/4\rfloor}\right\rceil
\]

colors, in particular \(\lceil2\sqrt{2g}\rceil\) if \(r=2\).

### Proof: support limits

Write an actual mixed supporting score as
\(V\cdot x+\kappa\|x\|^2\), normalized by \(\|V\|=1\).
The exterior/local equality bounds \(\kappa\) uniformly because
the limiting exterior positions are nonzero. Equality of two
distinct line labels, divided by \(\varepsilon\), gives
\(V_x=O(\varepsilon)\): the first coefficient is their nonzero
parameter difference, and every remaining term is \(O(\varepsilon)\).
Along a subsequence take \(V_\perp\to v\in S^1\),
\(V_x/\varepsilon\to\xi\) and \(\kappa\to\kappa_0\).

The exterior inequalities and equality for its contact witnesses
in the limit are \(v\cdot Q_j+\kappa_0\le0\), with equality for
every selected exterior contact. Hence \(\kappa_0=-h(v)\).
Two distinct projected contacts lie together on a proper edge
of the exterior polygon, so \(v\) is one of its \(g\) outward
edge normals. Dividing the local scores by \(\varepsilon^2\)
now shows the two local contacts co-maximize

\[
\xi s_i+v\cdot b_{i,\perp}-h(v)s_i^2
=\xi s_i+H_i(v).
\]

They lie on an upper supporting line of that fixed planar stock.
The finite pair and normal inventories make this uniform at all
sufficiently small scales, by contradiction-subsequence.
No stabilization of actual facets is assumed.

### Proof: span of a chain

The upper hull for a fixed \(v\) is a chain in increasing
\(s_i\). Its edge-face intervals are interior-disjoint, and
each edge-face contains at most \(r\) labels. In any induced
substock of \(q\) selected labels, define a pair's span as the
difference of its two ranks in the selected line order.

For one edge normal, at any gap in the selected order at most
\(\lfloor r^2/4\rfloor\) such pairs can straddle that gap:
if \(a\) of an upper edge-face's selected labels are before
the gap and \(b\) after, their pair number is \(ab\) with
\(a+b\le r\). Two different upper edge-face intervals cannot
both straddle the same gap via selected endpoints, since their
interiors are disjoint. This also covers an entirely collinear
upper stock with only one interval.

Thus the sum of pair spans for that normal is at most
\(\lfloor r^2/4\rfloor(q-1)\). Across all \(g\) normals, and
deleting duplicate pairs, the total induced graph span is at
most \(g\lfloor r^2/4\rfloor(q-1)\).

A graph with \(M>0\) distinct edges on \(q\) ordered labels
has at most \(q\) edges of any given positive integer span.
Ordering its spans increasingly, the \(j\)-th is at least \(j/q\).
Their sum is at least \(M(M+1)/(2q)>M^2/(2q)\). It follows that

\[
M<q\sqrt{2g\lfloor r^2/4\rfloor}.
\]

This holds on every induced substock. Its average degree is
strictly less than twice the square root, giving the asserted
greedy degeneracy coloring. In the generic case each edge
normal contributes just one ordered upper chain of total
span at most \(q-1\).

## 2. Real matching-order construction

Fix \(k\ge3\), and let \(a_i=16^i\) for \(0\le i<k\),
\(A=a_{k-1}\). For every unordered pair \(a<b\) form targets

\[
m_{ab}=2(a+b),\qquad h_{ab}=a^2+4ab+b^2.
\]

There are \(d=\binom{k}{2}\) targets with distinct increasing
\(m\)'s when ordered first by the larger \(b\), then by \(a\).
They form a strictly convex graph. Within a group \(b\), a
secant between \(a<a'\) has slope

\[
2b+(a+a')/2\in(2b,2b+b/16].
\]

These slopes strictly increase. Across successive groups
\(b,B=16b\), use \(2b\le m\le(17/8)b\) and
\(b^2\le h\le(321/256)b^2\).
The intergroup slope is bounded below by

\[
\frac{B^2-(321/256)b^2}{(17/8)B}>2b+b/16
\]

and above by

\[
\frac{(321/256)B^2}{2B-(17/8)b}
=\frac{321}{478}B<2B.
\]

Hence all successive slopes strictly increase (the first
group has one target, the later groups at least two).

Take the secant lines through successive targets, add
at the first target a line of smaller positive slope,
and at the last one a line of larger slope. Express
the resulting \(d+1\) affine lines as
\(l_j(m)=\alpha_jm+\beta_j\), in increasing slope order.
Their maximum interpolates the targets; at target \(r\)
only the two adjacent lines \(r,r+1\) attain its value,
by strict convexity of the interpolant.

Define rational inverted exterior vectors and actual
exterior positions

\[
Q_j=(0,\alpha_j,-\beta_j),\qquad
w_j=Q_j/\|Q_j\|^2 .
\]

Every line is uniquely maximal on a nonempty interval,
so every transverse projection of \(Q_j\) is an extreme
vertex of its nondegenerate planar convex hull; \(g=d+1\).
Every target's two adjacent exterior vertices have
common supporting line of positive level \(h\) under
the normal \((m,-1)\).

### Replicate the same relative pair in many local blocks

For \(t\) blocks \(B=0,\ldots,t-1\), put
\(D=16A^2,\ T_B=BD,\ s_{B,i}=T_B+a_i\), and define

\[
p_{B,i}=(\varepsilon s_{B,i},
         \varepsilon^2 a_i^3,\varepsilon^2 a_i^4).
\]

These \(tk\) distinct first-order parameters are on a line.
Add two guards \((0,-\varepsilon,0),(0,0,\varepsilon)\)
if a full-dimensional angular reference hull is desired.
The exterior positions are fixed nonzero, so for each
fixed finite \(k,t\) separation is arbitrarily strong as
\(\varepsilon\to0\).

For a relative pair \(a<b\) and its target \(m,h\), let

\[
\xi=2ab(a+b),\qquad X_B=\xi+2h T_B .
\]

At the chosen block \(B\), the leading score
\(X_B s+m a_i^3-a_i^4-h s^2\), after removal of the
common constant \(hT_B^2+\xi T_B\), is

\[
\xi a_i+m a_i^3-a_i^4-h a_i^2
=a^2b^2-(a_i-a)^2(a_i-b)^2 .
\]

Exactly the selected two labels tie, with strict deficits
for every other label in that block.

For another block \(B'\), put \(\Delta=T_{B'}-T_B\) and
\(x=\Delta+a_i\). Its score after removing the same constant
is \(\xi x-hx^2+m a_i^3-a_i^4\).
We have \(h\ge b^2\ge1\), \(\xi/h\le4A\), \(m\le4A\),
and \(|x|\ge16A^2-A\ge15A^2\ge8A\). Thus
\(|\xi x|\le hx^2/2\), so this score is at most
\(-hx^2/2+4A^4<0\), below the selected positive level
\(a^2b^2\).
Consequently the same external edge normal supplies the
same strict local pair in every block, at its respective
slope \(X_B\).

We can further perturb each transverse second coefficient
\((a_i^3,a_i^4)\) by a sufficiently small fixed rational
vector, keeping the finitely many strict pair edges at
the design normals (adjust \(X_B\) to the pair equality).
Avoid every three-label collinearity of the planar lift
at all finitely many exterior polygon normals. Each such
determinant is a nonzero affine polynomial in those
adjustable transverse coefficients, since the line
parameters are distinct and \(v\ne0\). Finite avoidance
inside the strict open neighborhood gives the generic
\(r=2\) case. The control explicitly makes these
perturbations.

### Exact physical tetrahedra

Choose a designated local pair in block \(B\) and the
two adjacent exterior labels \(w_r,w_{r+1}\) of its
target. Use the actual score

\[
S(x,y,z)=\varepsilon X x+M y-z+
 K(x^2+y^2+z^2)
\]

with unknowns \(X,M,K\). Impose its equality at the four
labels, by three linear equations.

For the two exterior equations, at the limit the local
score tends to zero; dividing by the respective nonzero
exterior squared norms, these equations become

\[
M\alpha_r+\beta_r+K=0,\qquad
M\alpha_{r+1}+\beta_{r+1}+K=0.
\]

Their limiting system in \(M,K\) is nonsingular because
the neighboring exterior slopes differ, with solution
\(M=m,\ K=-h\). Divide the local/local equation by
\(\varepsilon^2\); its coefficient of \(X\) tends to
\(a-b\ne0\), so the complete limiting system is
nonsingular. Its solution for \(X\) is \(X_B\) (or the
small corrected value after generic transverse
perturbation). Thus exact actual solutions converge
to the prescribed leading values.

All other line labels have the strict leading deficit
already proved; the angular guards have strict negative
scores of order \(\varepsilon\) because \(M>0\) and
the \(z\)-coefficient is negative. Every other exterior
has a strict limiting deficit by the exactly-two maximum
of the interpolating lines. Therefore the exact contact
equations expose exactly the four designated positions
at sufficiently small scales. Since \(K<0\), this is an
actual empty-interior sphere support; inverse
stereographic lifting gives a true inscribed support.

The projected positions are affinely independent:
the two local positions have difference with first-order
direction \(e_x\); the two exterior vectors in the
transverse plane are linearly independent, since the
two distinct inverted vectors lie on one supporting
line of positive level and cannot be proportional.
Radial inversion preserves that independence. The
three contact difference determinant thus has a
nonzero first-order coefficient. Their inverse
stereographic positions are affinely independent
as well: independent projected affine rows imply
independent homogeneous lifted rows
\((1,p,\|p\|^2)\), and inverse stereographic
homogeneous rows are an invertible linear
transformation followed by positive row scaling.
Consequently these contacts are actual simplex facets.

For fixed \(k,t\) all finitely many designated
tetrahedra coexist at one sufficiently small scale.
Further arbitrarily small generic rational displacements
preserve the nonsingular contact equations and strict
inequalities, and may be chosen \(o(\varepsilon^2)\)
to preserve the fixed second-order data. Avoiding
all five-label homogeneous determinant zeros makes
the whole inscribed hull simplicial if desired;
each determinant is a nonzero polynomial on the
independently variable projected positions, and
finite rational avoidance inside the strict
neighborhood is possible.

### Attained order and limitation

The genuine local 2+2 pair graph contains \(t\) disjoint
copies of \(K_k\), one per block. Its chromatic number
is at least \(k\), while \(g=\binom{k}{2}+1\) exterior
labels and the generic \(r=2\) upper bound give
the matching \(\Theta(\sqrt g)\) order.
Taking \(t=k\) makes the line and exterior
cardinalities comparable (\(k^2\) vs.
\(\binom{k}{2}+1\)), with
\(k\binom{k}{2}\) designated true 2+2 facets.
The local-pair graph independence number is at
most \(k\) on \(k^2\) line labels.

The same order is combinatorially sharp for
unions of ordered chains, since each chain
could supply one fixed internal pair in every
disjoint block. The construction above makes
that observation a true geometric statement,
not an abstract union of matchings.

This interaction is nevertheless **one-sided**.
Each exterior polygon edge serves one relative
pair repeated across local blocks. Selecting
only the local bank avoids the designated
mixed facets, and selecting an exterior
cycle-independent subset also avoids them
regardless of local choice. The local graph's
small independence number is not a small
independence number of the complete
four-polytope. That remaining two-sided
compatibility issue is essential to C6.

## 3. Exact native control

The source constructs rational stocks
\(k=t=3,4,5,6\), checking all target
secants, exactly-two exterior maxima, all
projected exterior polygon edges, and all
leading upper chains. It chooses explicit
fixed perturbations of the transverse
second coefficients (integer numerators,
denominator 100003) with no upper triple
tie at any edge normal, accepting only if
every designated block pair is in its
specified chain.

The actual supports are solved by exact
three-by-three rational contact equations.
All outsider score inequalities are checked
strictly and a separate nonzero integer
homogeneous inverse-stereographic facet
cofactor is computed for every designated
tetrahedron. The stocks also use explicit
independent rational order-\(\varepsilon^3\)
displacements.

The four controls verify 173 designated
real simplex 2+2 facets, 6,803 strict
outsider comparisons, and 38 leading
exterior edge normals in total. The largest
denominator exponent for \(\varepsilon\)
is 144. For the first two stocks the full
actual hull is also independently enumerated:
76 facets at \(k=3\), 189 at \(k=4\), all
simplicial. Every actual two-line/two-exterior
facet of these complete hulls is checked
against the complete fixed exterior-normal
upper-chain catalog; their local pair
graphs have 11 and 27 distinct pairs.

The compact result records all rational
second-order perturbations and inverted
exterior coordinates, the integer
order-\(\varepsilon^3\) perturbations,
every tetrahedron label set, every stock's
chain count and span, and SHA-256 digests
of the complete actual rational position,
contact-support and independent integer
facet-cofactor tables. The deterministic
native checker reproduces these exact
fractions without rounding. The theorem
does not depend on the finite replay.
