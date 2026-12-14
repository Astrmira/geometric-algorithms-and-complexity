# Rotating the parabolic chart changes the sharp integer precision

Allow the [parabolic chart](../c2-sharp-height/README.md) of the full
depth-k binary table to undergo an arbitrary common Euclidean isometry
before measuring integer coordinates. No restriction on the row points
except the signs and the chosen precision. Then the optimal maximum
integer bit length is

* $(5/3)(k^2/3+\Theta(k\log_2 k))$ for **data alone** or **data
  and centres jointly**;
* twice that if the squared radii also count.

With equal horizontal diameters per level replace the parenthesis by
$k^2/3+(2/3+o(1))k\log_2 k$. Unlike the old factor 2 in a fixed
chart, the factor $5/3$ comes from a lattice determinant and is
attainable by a cubic unit. Thus without restricting the query chart
at all, maximum integer **position** cost at most
$(5/9+o(1))k^2$ is possible. The lower bounds are only for the rotated
chart; no claim that the general square-over-log gap has closed.

## A finite dimensional witness, independent of chart

A complete depth-12 subtable, even restricted to heights 0,6,12,
cannot have coplanar row points. These three levels have 3n rows in
all for $n=2^{12}$. Every grid cell selects one row of each level.
If coplanar, restrict every ball to the plane, obtaining a disk.
Each selected triple spans at least two exact disk pairs on the
restricted data: after clearing outsider ties, move a centre with
the triple strictly closer than the others to each selected point
along a segment. The changing nearest site gives a path of Voronoi
adjacencies within the triple: in the portion where an outside site
might compete with one of the three, the destination site still beats
every outsider by affine interpolation. For precision, we may first
perturb the finite row set generically preserving all triple signs,
and perturb the chosen paths slightly to avoid Voronoi vertices.
Every adjacency is a strict pair by slightly increasing the tied
empty radius. These edges form a planar Delaunay graph (join sites
through the interiors of their adjacent convex Voronoi regions).
Each pair of rows can account for at most $\sqrt n$ cells by the
product widths. Thus $2n^2\le(9n-6)\sqrt n$, impossible.

## Lower bound: the entire witness fits in a thin tube

Use chart coordinates (undo the isometry) and the notation of the
[aspect argument](../c2-sharp-radix/README.md). Set
$Q=D^2/(\lambda\sqrt{1+D^2})$, $L=L_{20}$, and $J=\log_2(L_{k-4}/L)$.
By [the same truncated summation](../c2-sharp-height/README.md),
$J\ge k^2/3+(k/3)\log_2 k-O(k)$, or the sharp secondary lower
coefficient $2/3-o(1)$ for equal widths. Indeed starting the step-three
sum at 21 rather than 9 and stopping a constant number of steps
earlier does not change these bounds. Every height-$(k-4)$ horizontal block paired with an interior vertical
block has $K<4K_0$ in the notation below. Thus $G(T)\le16Q^2$
at a matched T and $L_{k-4}\le8Q$, which gives $L\le8Q$.

Take a minimizing height-20 horizontal node and an interior height-18
grandchild I, leaving one horizontal outsider on each side inside
the minimizer. In the vertical tree take an interior depth-6 block
J' with enlarged width $\le 6D/64$ including its two immediate
outsiders. Inside $I\times J'$ retain subblocks at heights 6,12,18;
they realize exactly the finite witness by choosing one query label
per finest subblock in each direction.

For each of these rows $(a,y,z)$, at every matched vertical label
the interval in A must avoid both horizontal outsiders. Hence a lies
in the minimizing horizontal span and $G(T)\le L^2$ there. The
vertical vertex $\tau=y/z$ is between the adjacent vertical outsiders
and $z>0$. For clarity the saturation exclusion still holds **uniformly
on this subtable**. For $k\ge28$ take 256 vertical representatives
in the matched block from distinct depth-28 descendants. As in the
aspect proof there is an interior representative with product of
neighbor gaps at most $P'/100$, where $P'$ is the product of its two
distances to the extremes. Interpolation gives
$L^2>K P'$ for $K=z/\lambda$. A row at height 28 selecting that
vertical descendant has horizontal squared-distance spread
$<4K_0P'/100$, $K_0=D^2/(\lambda^2(1+D^2))$, since both neighboring
representatives miss. Its horizontal block contains at least three
disjoint height-20 nodes, so this spread is at least $L^2$.
Thus $K<K_0/4$, implying $G(T)\ge KD^2/2$ at matches.

It follows that $z\le2\lambda L^2/D^2$ and $0<y\le2Dz$.
Thus $z\le2L^2/Q$ and $y\le4L^2/Q$. By the finite witness some
four of these points have nonzero difference determinant. It is
unchanged in absolute value by the isometry and at least one by
integrality. Expansion along the tube gives
$$
 1\le O(L^5/Q^2),\qquad Q\ge L_{k-4}/8=2^J L/8.
$$
Consequently $L\gtrsim2^{2J/3}$,
$Q,L_{k-4}\gtrsim2^{5J/3}$. All radii are at least $Q/2$. The
**data diameter** itself is at least $L_{k-4}$: use two height-$(k-4)$
blocks separated in A-order by an intervening such block, with the
same vertical match. The centre a of the first interval lies to the
left of that intervening block and the other to the right. This
proves all lower bounds including arbitrary translations.

## Upper bound: anisotropic lattice rounding

Use the original (not Pythagorean) grid of the
[rounded construction](../c2-sharp-height/README.md). Write $R=2^P$,
$M=2k2^k$. Its data are $(a,y,z)$ with
$y=\theta^2\tau/R,z=\theta^2/R$, and $1\le\theta\le R/(4096M)$.
Take the unimodular integer matrix
$$
 F(x,y,z)=(z,x+z,y).
$$
Its characteristic polynomial $X^3-X-1$ has one real root $r>1$
and two conjugates of modulus $r^{-1/2}$. Thus for the columns
$b_i$ of $F^j$, $s=|b_1|\asymp r^j$, all lengths are $O(s)$,
and all projections perpendicular to $b_1$ have length
$O(s^{-1/2})$. Indeed diagonalize over the complex numbers, noting
that the first basis vector has nonzero dominant component (else
its nonzero integral iterates would tend to zero), and subtract
constant multiples of the first column to cancel the leading terms.
Take the first j with $s^3\ge R^2$, so $s\asymp R^{2/3}$.

Write $A=J_0M^2 b_1$, $S=|A|$ with sufficiently large absolute
integer $J_0$. Take integer perpendicular vectors
$d=b_1\times e_1$, $w=b_1\times d$ of lengths $O(s),O(s^2)$;
$d\ne0$ for large j by convergence in direction. Scale d up to
the first positive multiple U by an integer divisible by M with
$|U|>SR$, and likewise w to V by an integer divisible by $2M^2$
with $|V|>SR$. Then $|U|,|V|\le 2SR$ for large k since $s^2=o(sR)$.
Use queries
$$
 A_s A+T U-(T^2/2)V,\qquad
 \rho^2=T^2|U|^2+(T^4/4)|V|^2.
$$
All coordinates and squared radii are integers, since $MT$ is
integral. In the orthonormal frame of A,U,V these have precisely
the required form: horizontal coordinate $S A_s$, vertical labels
$T'=T|V|/|U|$ and $\lambda'=|V|/|U|^2$.

Before rounding take the point
$$
 p=a A+\frac{S^2R y}{|U|^2}U+\frac{S^2R z}{|V|^2}V .
$$
Its coordinates are rational. Dividing the inside-positive power by
$S^2\theta^2$ gives exactly the previous normalized expression
except that the residual $(y^2+z^2)/\theta^2$ has each square
multiplied by a factor between $1/4$ and 1. So the same proof,
which bounded the absolute residual, still applies. Explicitly on
inside horizontal labels the remaining margin exceeds
$1/(512M^2)$ by the error sums there ($\delta\ge1/(8M)$).
Outside, even omitting the residual, the horizontal normalized
square exceeds $m^2+1/2^{2i}$ and
$\tau^2-m^2\le (9/(16\cdot2^i))^2+4/H$, also plenty.

Round p to the lattice by rounding its coefficients in the basis
$b_1,b_2,b_3$ to nearest integers. The error in length is $O(s)$
and transversely $O(s^{-1/2})$. Therefore the errors divided by S
are at most $\eta=2^{-24}/M^2$ and $\eta/R$, respectively, by
increasing $J_0$. The vertical contribution to normalized power
changes by at most $40\eta$: the two vertical query components in
units S are bounded by $4R$, the data components by $2R$, and
$\theta\ge1$. Horizontally a normalized distance at most three
changes its square by at most $7\eta$; if higher it remains above
$3-\eta$, which still forces a miss since the ideal vertical term
is at most four. Thus all signs survive. Distinct table rows have
different tests, so the points stay distinct. Position magnitudes
are $O(SR)$, yielding $(5/3)P+O(k)$ bits, and at most twice that
for squared radii, as claimed.

Run python3 -B rot.py with Python 3.10+. The exact implementation
checks the length and perpendicular bounds directly, doubling the
constant when needed. CHECK.txt reports exhaustive integer signs
through depth six, then k, P and maximum absolute component bit
length of U,V for larger lattice frames. This tests the **rotated
integer balls** with the final lattice points, not signs of the
unrounded proxy.
