# Sharp physical precision in the parabolic chart, including data alone

Use the full binary table of [note 48](../../../notes/48_short_integer_ball_grid.md)
at depth k with the [parabolic grid](../c2-sharp-radix/README.md)
$$
 c_{st}=(A_s,T_t/\lambda,-T_t^2/(2\lambda)),\qquad
 R_{st}^2=\|c_{st}\|^2-A_s^2,\quad D\le T_t\le2D.
$$
The chart is fixed as written, with arbitrary $D,\lambda>0$ and
arbitrary row positions. Precision is the maximum bit length of
an integer or of a reduced rational numerator or denominator,
not a sum. The following multiplier times
$k^2/3+\Theta(k\log_2 k)$ is the optimum:

| Required scalars | integer | rational |
|---|---:|---:|
| row coordinates only (unrestricted real queries in chart) | 2 | 1 |
| row and centre coordinates | 2 | 1 |
| row and centre coordinates and squared radii | 4 | 4/3 |
| row and centre coordinates and radii themselves | not addressed | 1 |

When all horizontal blocks of the same height have equal diameter
the same multipliers apply to
$k^2/3+(2/3+o(1))k\log_2 k$. All upper bounds use this subclass.
In particular the table in note 48 can be encoded by integer data,
centres and squared radii with maximum $(4/3+o(1))k^2$ bits, or by
rational data, centres and **radii** with maximum $(1/3+o(1))k^2$
bits. Sharpness concerns this chart only, not arbitrary 3D balls.

## From horizontal growth to absolute height

Write $L_i$ for the minimum horizontal diameter at height i. Then
$J=\log_2(L_k/L_8)$ satisfies
$$
 J\ge k^2/3+(k/3)\log_2 k-O(k).
$$
Indeed in [TAIL](../c2-sharp-radix/TAIL.md) start at $i=9$
rather than 6. For equal widths the lower coefficient strengthens
to $2/3-o(1)$ by [RADIX](../c2-sharp-radix/RADIX.md): make the
small-budget assumption there on J rather than the full log aspect,
and start both the vertical-deficit sum and the low/high charging
at 9. Only logarithmic increments from 9 onward are then used;
a constant number of omitted endpoint targets costs $O(k)$.

Let $Q=\max(D,D^2)/\lambda$. For the interior row of the
[aspect proof](../c2-sharp-radix/README.md) at i=6, its coordinates
$(a,y,z)$ satisfy $z>0$, $y/z\in[D,2D]$ and
$L_8^2\ge zD^2/(2\lambda)$. If every positive data coordinate is
at least h, this gives $L_8^2\ge hQ/4$: use z for $D\ge1$ and y
otherwise. At the root all horizontal columns must hit a common
row at some fixed T. If the data have magnitude at most M then
$$
 (L_k/2)^2\le 2yT/\lambda-zT^2/\lambda-y^2-z^2
 \le 8MQ .
$$
Also the row is inside balls of radius at most $3Q$, so $L_k\le6Q$.
Consequently $2^{2J}\le O(\min(M,Q)/h)$, independently of any
precision bound on centres. For B-bit data take $M=2^B$ and
$h=1$ or $2^{-B}$ respectively. This proves the first two lines.
If squared radii also have B bits, every radius is at least $Q/2$,
so $Q\le 2^{1+B/2}$. Substitution gives the third line.
The last lower bound follows from the first.

## A rounded-scale construction

We give implementation details so reducing the rational fractions
does not leave a hidden quadratic cost. Use the gap recurrence in
[RADIX](../c2-sharp-radix/RADIX.md), with $C=65536k$.
Thus $L_0=0$, $L_{i+1}=2L_i+G_i$. Start $G_i$ at
$16C\max(1,L_i)$; divide by C at positive multiples of three,
multiply by $4^{i+1}$ at $i\equiv2\pmod3$, and also multiply by k
at $i=k-1$ if k is divisible by three. The horizontal digits
have weights $L_i+G_i$, least significant first. With
$n=2^k$, $M=2kn$, $H=1024M^2$, take
$$
 P=\operatorname{bitlength}(4096MkCn^2L_k),\quad
 R=2^P=1/\lambda.
$$
Here M is a new grid parameter. As in RADIX, $P=k^2/3+
(2/3)k\log_2 k+O(k)$.

Use $D=1$ and either the original vertical values
$T^0=1+\sum_{j=0}^{k-1}t_j(k+j)2^j/M$, or the Pythagorean variant
$$
 v=(6+T^0)/4,\qquad T=v-1/v,\qquad
 \sqrt{1+T^2/4}=(v+1/v)/2.
$$
Both are in [1,2]; the second map has derivative between 1/4
and 1/2 with respect to $T^0$. At height i let $U=2^i,V=n/U$.
For a vertical block of V entries let $\tau$ be its midpoint and b
its half-span, $\delta=V/(8M)$. Then $2b\le1/U$,
the nearest outsider gap is at least $2\delta$, and for $i<k$,
$b\ge 1/(32U)$ by the highest varying digit. These follow also
for the original values: the elementary gap flipping digit j after
trailing ones is $(2^{j+1}+k-2)/M\ge2^j/M$.
Set $m=\lfloor H\sqrt{\tau^2-(b+\delta)^2}\rfloor/H$;
$3/5<m\le2$, with squared rounding error at most
$4/H\le\delta^2/4$ relative to the radicand.

Use rows $(a,\theta^2\tau/R,\theta^2/R)$ as follows:

* For i=0 or i not divisible by three put
  $Y=CU^2\max(1,L_i)$ (multiply by k at the root).
  Round Y down to a multiple of
  $2^{\max(0,\operatorname{bitlength}(Y)-\operatorname{bitlength}(H)-1)}$
  to obtain $\theta$. This loses at most $Y/H$ since Y is an integer.
  Shift a from a block endpoint outward by $m\theta$, toward
  its sibling at i=0 or $i\equiv2$, away at $i\equiv1$; either
  side at the root.
* At positive multiples of three take a at the midpoint of the
  internal gap $G_{i-1}$. Round $G_{i-1}/(2m)$ **up** with the
  same step formula using $G_{i-1}$ in place of Y.
  This changes the target by at most $G_{i-1}/H+1$ and
  $G_{i-1}/4\le\theta\le G_{i-1}$.

The score divided by $\theta^2$ is
$$
 \tau^2-(T-\tau)^2-((A-a)/\theta)^2-
 (\theta/R)^2(1+\tau^2).
$$
For an inside label the normalized distance differs from m by at
most $2/(CU^2)+8/H$ (replace C by Ck at the root), directly by
$L_i/\theta$ in the outward case, or by
$(L_{i-1}+2+2G_{i-1}/H)/\theta$ in the split case.
The square error is therefore at most
$10/(CU^2)+40/H$ with the same root convention. The residual
is at most $5/(4096M)^2$. These errors plus $4/H$ are less than
$2b\delta+\delta^2$, using $2b\delta\ge1/(256kU^2)$
below the root, and $\delta^2=1/(256k^2U^2)$ at the root.
Thus the vertical decision is strict. For an outside horizontal
label in the outward case the gap on the shift side is at least
$16\theta$ if present (use the next higher gap when shifting away
from a sibling), and on the other side at least $16\theta/U^2$.
In the split case the outer gap is at least $16L_i$.
Thus the outside normalized square exceeds $m^2+1/U^2$, sufficient
since $\tau^2-m^2<1/U^2$.

## Encoding

For the original grid, multiplying all positions and radii by
$4HM^2R$ clears the position denominators. Every resulting position
has $2P+O(k)$ bits or fewer, and squared radii at most $4P+O(k)$.

For either grid, $\theta$ is an integer with only $O(k)$
significant bits after removing powers of two. Indeed the unrounded
quantity in each branch is within constant factors of the step
argument and the ratio to the step is $O(H)$. Thus
$\theta^2/R$ has numerator and denominator at most $2^{P+O(k)}$:
write $\theta=2^j l$ with $l$ of $O(k)$ bits and $0\le j\le P$.
Multiplication by $\tau$ costs $O(k)$ additional bits. The horizontal
position has magnitude $O(R)$ with denominator dividing $2H$.
Centres and, on the Pythagorean grid, radii $RT(v+1/v)/2$ have the
same bound. This proves the rational position and radius claims.

Finally for rational **squared** radius storage take the original grid
and uniformly shrink positions and radii by $2^{p-P}$ with
$p=\lfloor 2P/3\rfloor$. The chart persists with rescaled horizontal
coordinates and inverse lambda. Positions now cost at most
$2P-p+O(k)$ bits (multiply their old denominators by at most
$2^{P-p}$), and squared radii at most $2p+O(k)$ by the explicit
formula. This proves the last required upper bound.

Run python3 -B verify.py with Python 3.10+. CHECK.txt gives exact
integer sign comparisons after clearing local denominators on both
grids through depth six, then P and leading storage budgets before
$O(k)$ overhead at larger depths. Common scaling changes every power
by a positive square, so the same checks apply to rescaled versions.
