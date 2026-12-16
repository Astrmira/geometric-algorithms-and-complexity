# C6: the exact cofacial-pair count, including off-lattice orders

Let $W_q(k)$ be the maximum number of unordered vertex pairs on a
common face of a convex **three**-polytope with $k$ vertices and faces
of size at most $q$. This is the local term in the
[rich-facet defect](../c6-ridge-defect-facet-budget/), not a solution
of the global four-dimensional transversal question.

**Theorem.** Write $r=q-6$, $R=k-12=mr+b$, $0\le b<r$. For
**every $q\ge25$ and $m\ge10$**,

$$
 W_q(k)=30+7R+\left\lfloor\frac{m(r^2+18)+T(b)}2\right\rfloor,
\qquad
 T(b)=\begin{cases}
 0,3,10,17,28,39 & b=0,1,2,3,4,5\text{ respectively},\\
 b^2+18 & b\ge6.
 \end{cases}
$$

At $q=24$ this is an upper bound and also attained unless
$m\equiv5\pmod{12}$ **and** $5\le b\le8$; we do not decide those
four classes. No optimal starting order is claimed.

The [previous coefficient and equality result](../c6-all-ridge-cap-coefficients/)
attained the linear bound only for $b=0$ and $qm$ even. The new
formula fixes the entire finite correction for $q\ge25$; it can be
quadratic in $q$, not just a rounding error. For example at $q=26$,
$k=222$ we have $m=10,b=10$, so $W=3649$ (the linear bound is
$3694.5$). All attained values have cubic primal witnesses when
$k$ is even, and witnesses with one four-valent primal vertex
and the others cubic when $k$ is odd.

## 1. Move the high threshold, keeping the planar charge

Use the simple 3-connected plane polar graph $H$ with $k$ faces.
For degrees $d_x$, double counting edges and face diagonals gives
$2W=\sum d_x(d_x-2)$ and $\sum(d_x-2)=2(k-2)$.
Let $U$ be the vertices of degree at least **twelve**, $L$ its
complement, $h=|U|$, $l=|L|$, and $c$ the number of components
of $H[L]$. If $h\le2$, then
$W\le11(k-2)+q(q-2)$, below the formula: even discarding the
nonnegative residue term, the unfloored difference is at least
$10(r^2/2+9-4r)-4r-80-(r+6)(r+4)>0$.

For $h\ge3$, put $D_1=3h-6-e(U)$, $D_2=2h-4-c$,
$D_3=e(L)-l+c$, where $e$ counts induced edges. They are
nonnegative by planarity, bipartite planarity after contracting
each low component (at least three distinct high neighbors),
and cycle rank. With $D=D_1+D_2+D_3$ and $s_x=d_x-6$,

$$
 R=\sum_U s_x+D,\qquad
 W=30+7R+\sum_U f(s_x)+B-(5h-10)-3D,\qquad
 f(s)=9+s^2/2,\quad B=\tfrac12\sum_L(d_x-4)(d_x-2).
 \tag{1}
$$

Indeed $\sum_U(d_x-2)-\sum_L(d_x-2)=8h-20-2D$; use the
total sum and expand $W$. This works for either threshold 12 or 7.
Applying the first identity also at 7 gives
$D\ge\sum_{x\in M}s_x$, $M=\{x:7\le d_x\le11\}$.

For a low vertex let $t,w$ be its low and high neighbor counts.
Write $X=\sum_L(w-2)_+$, $Y=\sum_L(t-2)_+$, and $L_i=\#\{x\in L:t=i\}$.
The two contractions in [§3 of the previous proof](../c6-all-ridge-cap-coefficients/)
do not use a degree cap on low vertices. Specifically, $X\le2h-4$
by bipartite planarity. In each low component of size at least three,
contract its nonleaves to one vertex; also contract each isolated
pair. Opposite the high vertices and the nonleaf cores put the leaves
of larger components, contracted pairs and singletons. Each has
three or more distinct neighbors across. With $p$ isolated pairs,
$L_1+L_0-p\le2(h+c-L_0-p)-4$, whence
$Y=L_1+2L_0-2c+2D_3\le2h-4-L_0-p+2D_3$.

For $3\le d=t+w\le11$ and $a=(d-6)_+$, the amended inequality is

$$
 (d-4)(d-2)\le4[(t-2)_++(w-2)_+]-[t=1]-5[t=0]+a(a+2).
$$

The 72 cases are checked below. Summing, the terms before $a(a+2)$
contribute at most $2X+3Y/2-c+D_3-3L_0/2\le5h-10+D_2+4D_3$ to $B$.
Thus for $Z=W-30-7R$,

$$
 Z\le\sum_U f(s_x)+D+\sum_M(s_x+s_x^2/2)
 \le\sum_U f(s_x)+9D/2. \tag{2}
$$

## 2. Concentrate the remainder

Above the baseline $9R/2$ the only bonuses in (2) are
$g(s)=f(s)-9s/2=(s-3)(s-6)/2$ for $6\le s\le r$.
Extend by zero on $[0,6]$. This is nondecreasing and convex, so
packing $R$ into $m$ full parts and one part $b$ maximizes the
bonus (pad by zeros and transfer mass from smaller to larger).
This proves the theorem's upper bound for $b\ge6$.

For $b<6$ the desired improvement over $9b/2$ is at most $5$.
Unless there are $m$ degree-$q$ vertices, the sorted parts
(including $D$ units of size one) are majorized by $m-1$ full
parts, $r-1$, and $b+1$: the top $m$ sum to at most $mr-1$.
This loses at least $g(r)-g(r-1)=r-5$. Hence take exactly $m$
full parts, no other vertices in $U$, and $D=b$.

At $b=0$ we are done. For $1\le b\le5$ use the first inequality in
(2). If $\sum_M s_x<b$, the remainder bonus is at most
$b+(b-1)+(b-1)^2/2\le T(b)/2$. If $\sum_M s_x=b$ in at least
two parts, it is at most $2b+((b-1)^2+1)/2\le T(b)/2$ for
$b=2,3,4,5$. Only **one** intermediate hub $z$ of degree $6+b$
needs more than convexity.

## 3. One small hub has a compulsory local loss

Restore the threshold seven in (1). Now $D=0$: the high graph
is a sphere triangulation, and every triangle contains exactly one
low tree. Indeed the component count equals the face count and two
components in one triangle, each touching all three corners, would
give a $K_{3,3}$ minor after adding an exterior star.

Each such tree contributes at most $5/2$ to $B$. More precisely, if
one corner has $n$ neighbors in the tree, its loss from $5/2$ is
at least $3$ for $n=1$, and at least $2$ for $n=2$.

* With a root touching all three corners, the other vertices form
  at most one path per sector, each nonempty path ending at a tip
  touching both sector corners. This follows from 3-connectivity
  and the three-star obstruction; see the local tree lemma in
  [§2](../c6-all-ridge-cap-coefficients/). Internal path vertices
  have degree at most four. For zero, one, two or three nonempty
  arms, the root has degree three through six, and the contributions
  including tips are at most $-1/2,-1/2,1/2,5/2$. At $n=1$ at
  most one arm is present; at $n=2$ at most two.
* Without a root, leaves have degree three and touch two corners
  each. There are at most three leaves: for a tree of size at
  least three contract its nonleaves to one core. The leaves and
  one exterior star have at least three neighbors each among the
  core and three corners, so bipartite planarity applies.
  With two leaves the contribution is at most $-1$. With three
  leaves the sole branch vertex has degree at most five, giving
  a total at most zero. Here each corner sees at least two leaves:
  if two leaves shared a corner pair, the remaining connected
  tree would touch the third corner. Contract that tree to a core;
  the third corner joined to the exterior star gives a third vertex
  touching the core and the repeated pair, a forbidden $K_{3,3}$ minor.

At the small hub, let $j\ge3$ be its degree in the triangulation.
The deficiencies $(3-n)_+$ over incident triangles sum to at least
$4j-(6+b)\ge6-b$. A deficiency of two costs at least three,
one costs at least two. Therefore the loss from $(5/2)(2h-4)$
is at least $\lceil3(6-b)/2\rceil$, even if some individual losses
are half-integral. Subtract this from $f(b)$ in (1): the remainder
is exactly $T(b)/2$. Integrality of $W$ gives the floor.

## 4. Realizing the bound

Use a triangulated core on $m$ ordinary hubs (target $q$) and,
when $b>0$, one exceptional hub $z$ (target $6+b$).
Insert a root in each face and, for each core edge in that face,
an arm of length one: stack a vertex in the triangle between the
root and that edge. This starts every hub at four times its core
degree. Repeating a stack on the same edge extends an arm, adds
one to each endpoint degree and changes no contribution to $B$.
A load is the number of extensions on an edge, assignable to
either of its two nonempty arms.

For $1\le b\le5$, give $z$ core degree three. Omit all arms in
$\lfloor(6-b)/2\rfloor$ incident triangles, and for odd $b$ omit
one arm at $z$ in a further triangle. This loses exactly three
per empty tripod and two for the single omitted arm. The loads
will meet the adjusted targets. No arms are omitted otherwise.

For odd $R$, preload one extra unit at a designated hub which has
an extended arm. Remove the diagonal between that hub and the first
arm vertex, which goes from degree four to three. This costs
$1/2$ in $B$ and gives the needed floor. The graph remains
3-connected: in the triangulation the endpoints of that diagonal
have three internally disjoint detours of length two, through the
root, the next arm vertex and the other core endpoint. After any
two vertex deletions one can still replace the removed edge if
needed. Even $R$ needs no deletion.

Thus the final graph is simple, planar and 3-connected, hence
polytopal by [Steinitz](https://science-to-touch.com/Articles/jrg/19_RealizationSpaces.pdf#page=148).
Its polar is the primal witness. At threshold seven $D=0$ and (1)
gives exactly the required $k$ and $W$.

### Finite certificates and unbounded extensions

[seeds.jsonl](seeds.jsonl) supplies **224** small cores with loads.
[check.py](check.py) verifies them by construction; no search
solver is needed. The rows cover all $b$ and $m\bmod4$ for base
caps 25 and 26, and all but $(m\bmod4,b)=(1,5\ldots8)$ for cap 24.

Each row is $[t,b,i,\text{flags},c,\text{bottom},\text{top}]$:
$q_0=24+t$, $i=m\bmod4$. Two disjoint end squares with positions
0 through 3 are joined by a strip of four quadrilaterals with
vertical edges at matching positions; bit $j$ is zero for the
diagonal lower $j$ to upper $j+1$, one for the other diagonal
(indices modulo four). Each end record is

    [cap, rotation, z, skipped, extraHub, baseLoads, ordinaryCover, fullCover]

The four disk templates are listed in CAPS; a suffix -j stacks a
new vertex into zero-based face j before rotating the rim. Missing
vertices are coded -1; each skipped arm is a face index and two
edge endpoints. Loads and covers are edge multisets written as
digit pairs. If $c\ne-1$, add one further unit on vertical edge
$c$; this is used only for $t=1$. The verifier constructs the full
spherical triangulation and optional deletion, counts primal pairs
by actual common incidence, and checks the orders and degrees.

* The certified ordinary counts are at most 13, so every $m\ge10$
  in their class needs only additional square rings. Use identical
  strip flags; each new vertex has core degree six. Supply load $t$
  per new vertex by opposite matched edges if there is no vertical
  unit. If there is one, carry it through: on each inserted ring
  let the incoming and outgoing positions alternate between $c$
  and $c+1$, matching the other two vertices. Even numbers of rings
  use only vertical crossings. For odd numbers traverse from the end
  allowing the last crossing from position $c+1$ to $c$ by the strip
  diagonal. Both end demands stay unchanged.
* For $q\ge25$ take $q_0=25$ or 26 of matching parity and write
  $q=q_0+2a$. Reduce $b$ by the least $2u\ge0$ giving
  $b_0=b-2u\le q_0-7$. Then $u\le a$ and $u>0$ implies
  $b_0\ge6$. Use the seed for $b_0$. Each ordinary cover gives
  degree two to every ordinary hub, zero to $z$; each full cover
  gives two everywhere. Add $a-u$ ordinary and $u$ full covers,
  doubling matched edges for covers on inserted rings. The verifier
  checks these cover degrees and arm availability. A full cover
  is never needed when arms are omitted.

### An extra width-three family at cap 24

When $m\equiv0,1\pmod3$ and $5\le b\le8$, take $\lfloor m/3\rfloor$
triangular rings joined by uniform diagonal strips, a bottom apex
$z$, and a top apex only if $m\equiv1$. With no top apex close
the top by one triangle. Interior vertices need no loads. With
a top apex give each spoke load four, otherwise each top rim edge
load four. At the bottom rim $A,B,C$:

* $b=5$: omit one arm along $zA$, preload an extra at $B$, and give
  $AB,BC,CA$ loads $3,2,2$;
* $b=6$: give the rim edges two each;
* $b=7,8$: load $zA,zB$ once each and $AB,BC,CA$ by $1,2,2$.
  At seven the extra at $z$ is removed as above.

This leaves only $m\equiv5\pmod{12}$ among the width-four exceptions.

### Replay

    python3 -B check.py | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS

The infinite upper bound and extensions are analytical. The finite
certificates prove the end conditions; additional expanded fixtures
exercise ring insertion, both kinds of degree increment and parity.
