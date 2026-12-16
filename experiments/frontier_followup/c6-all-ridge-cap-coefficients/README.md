# C6: exact cofacial-pair density at every ridge cap

For a convex three-polytope on $k$ vertices let $W$ be the number of
unordered vertex pairs on a common polygonal face. Let $W_q(k)$ maximize
$W$ subject to every face having size at most $q$. This is a **local**
problem in the [four-polytope budget](../c6-ridge-defect-facet-budget/):
the missing-pair charge is $\binom{k}{2}-W$. Equivalently, we maximize
the edge count after turning each face of a simple **3-connected**
plane skeleton into a clique. The 3-connectivity matters; this is not
a density theorem for arbitrary map graphs or biconnected skeletons.

**Theorem.** For every fixed integer $q\ge3$,
$W_q(k)=a_q k+O_q(1)$, where

$$
a_q=\begin{cases}
3 & q=3,4,\\
5 & q=5,\\
3/2+3q/4 & 6\le q\le 11,\\
(q+9)/2-\dfrac{q\bmod 2}{2(q-6)} & 12\le q\le 23,\\
q/2+4+\dfrac9{q-6} & q\ge24.
\end{cases}
$$

There is also a **sharp finite bound** for $q\ge24$ and
$k\ge10(q-6)+12$:

$$
W_q(k)\le a_q(k-12)+30,
\qquad
\text{equality iff } h=\frac{k-12}{q-6}\text{ is an integer and }qh\text{ is even}.
$$

Every equality example has a cubic primal graph; cubicity is **not**
assumed. We characterize the dual graphs below. This determines when
the displayed bound is tight, not the exact finite loss in all other
residue classes.

The cases through eleven follow from [small ridges](../c6-small-ridge-exact-defect/)
and [the phase transition](../c6-ridge-length-phase-transition/).
The [dual threshold bound](../c6-dual-threshold-ridge-saturation/)
settled even caps from 12 through 24. Here a parity charge closes all
intermediate odd caps ($a_{13}=153/14$, improving even the previous
lower bound $87/8$); a leaf contraction removes the noncubic gap in
[the large-cap estimate](../c6-large-ridge-caps-cubic/). The proof
for $q\ge12$ is self-contained. It does not assert simultaneous
attainability on the facets of a four-polytope, nor settle the global
transversal problem in [Dobbins–Lee, Question 1.6](https://arxiv.org/html/2603.16298v1).

## 1. Dual bookkeeping

Let $H$ be the polar graph, simple, planar, 3-connected, with $k$
faces. Write $d_x$ for its degrees and $E=\sum_f(|f|-3)$ for its
face excess. A cofacial primal pair is an edge or a diagonal in a
unique polygon, so counting edges once gives

$$
2W=\sum_x d_x(d_x-2),\qquad \sum_x(d_x-2)=2(k-2),\qquad
\sum_x(6-d_x)=12+2E.
$$

Let $U=\{x:d_x\ge7\}$, $L=V(H)\setminus U$, $h=|U|$, $l=|L|$,
and $c$ the number of components of $H[L]$. Write $e_U,e_L$ for
induced edge counts, $S_X=\sum_{x\in X}(d_x-2)$. For $h\le2$,
$H[L]$ is connected and $S_U-S_L=2(e_U-h-e_L+l)\le0$, so
$W\le(q+6)(k-2)/2$. This suffices throughout, strictly so for the
finite bound since $(a_q-(q+6)/2)(k-12)>5q$ in its stated range.

For $h\ge3$ put

$$
D_1=3h-6-e_U,\quad D_2=2h-4-c,\quad D_3=e_L-l+c,\quad D=D_1+D_2+D_3.
$$

Each is nonnegative. For $D_2$ contract each low component and keep
only its distinct high neighbors. Each component has at least three
by 3-connectivity. The resulting simple planar bipartite graph has
at most $2(h+c)-4$ edges. $D_3$ counts independent low cycles. Thus

$$
\delta=8h-(S_U-S_L)=20+2D,\qquad
k-2=\sum_{x\in U}(d_x-6)+\delta/2. \tag{1}
$$

Let $N$ count the degree-four and degree-five vertices together,
$P=\sum_{x\in U}(d_x-6)(q-d_x)$, and define the loss $J$ by

$$
J=\frac{q+9}{2}(k-2)-W
 =6+E+N+\frac{q-3}4\delta+\frac12 P. \tag{2}
$$

Indeed, subtract the last two terms from $J$ and use (1): the
remaining contribution of a high vertex is $(6-d_x)/2$, and that
of a low vertex is $(6-d_x)(d_x-2)/2$, differing from the former
expression by one exactly at degrees four and five.

## 2. Parity charge for odd caps

Let $m$ count the odd-degree vertices of $U$. We prove

$$
m\le 2(E+N)+5D_1+3D_2+3D_3. \tag{3}
$$

Consider the induced drawing $K=H[U]$. A triangular region means
a complementary disk bounded by a triangle (no other high vertex
inside). All high vertices except at most $5D_1$ have positive
$K$-degree and only triangular sectors. To see this, complete $K$
to a simple plane triangulation on $U$ by adding $D_1$ edges,
ignoring low vertices. This elementary augmentation joins components
across a face, joins consecutive neighbors in different blocks at
a cut vertex, then adds diagonals (two alternating diagonals cannot
both exist outside a facial cycle). At least $2h-4-2D_1$ resulting
triangles use only original edges and hence are triangular regions.
Subtracting their three sectors from $2e_U$ leaves at most $4D_1$
sectors; there were at most $D_1$ isolated vertices since each
has final degree at least two.

At each nonexceptional high vertex, subtract its $K$-degree from
its number of low neighbors. The result has the parity of its
$H$-degree. Equivalently each incident triangular region supplies
its number of low neighbors at that corner **minus one**. It suffices
to bound the number of corners where this correction is odd.

There are at most $D_2$ empty triangular regions: insert an extra
three-neighbor star into every empty region in the bipartite
contraction proving $D_2\ge0$. A nonempty triangular region with
boundary $A,B,C$ contains exactly one low component. Two would
each touch all three corners, and after contraction an extra star
on the other side of the triangle would give $K_{3,3}$. At most
$D_3$ such components contain a cycle. Charge three corners to
each empty or cyclic case.

**Local tree lemma.** Suppose the region contains a nonempty low
tree $T$. Let $E_T$ be the excess of the faces inside the triangle,
$N_T$ the number of vertices of $T$ of degree four or five in $H$.
At most $2(E_T+N_T)$ corners have odd correction.

* For $x\in T$, write $t_x,w_x$ for the numbers of low and high
  neighbors. Each component of $T-x$ meets at least two boundary
  vertices by edges: deleting $x$ and a sole boundary neighbor
  could not separate it. Contract these components and keep only
  their incidences with $\{x,A,B,C\}$. Adding an exterior star at
  $A,B,C$ gives a planar bipartite graph with $t_x+1$ vertices
  of degree at least three opposite four vertices, so $t_x\le3$.
  At most one vertex has $w_x=3$, again by the exterior-star argument.
* If such a root exists, its three spokes divide the disk into
  three sectors. Each component after removing the root is within
  one sector and touches both its boundary hubs. At most one such
  component occurs per sector: two would give two stars at the
  sector's three corners and a third can be added outside it.
  No nonroot vertex can have two children: contracting the two
  descendant subtrees and the root-side component would give
  three vertices adjacent to that vertex and to both sector hubs,
  a $K_{3,3}$. Thus the arms are paths.
* Disk Euler counting gives
  $E_T=2|T|+1-\sum_{x\in T} w_x$, since the tree has $|T|-1$
  edges and the disk boundary has length three. Only $E_T+N_T\le1$
  needs attention. For $E_T=0$ there is one root, all others
  have $w_x=2$. Each nonempty arm has a degree-three tip and its
  other nonroot vertices have degree four. The root has degree
  three plus the number of nonempty arms. With $N_T=0$ there
  is just the root or three unit arms; the corrections are
  respectively $(0,0,0)$ or $(2,2,2)$. With $N_T=1$ there are
  one or two unit arms, or three arms with a single extension.
  In each case exactly two corrections are odd.
* For $E_T=1,N_T=0$, in the absence of a root every $w_x=2$;
  as $t_x\le3$ and $d_x$ is three or six, every $t_x=1$.
  The two vertices of this tree touch all three hubs together,
  yielding one odd correction. With a root, exactly one nonroot
  has $w_x=1$, the others two. This exceptional vertex is internal
  on an arm ($d_x=3,t_x=2$). The root must have degree six;
  relative to three unit arms there is one extra high incidence,
  so exactly one correction is odd.

This proves the lemma and then (3), since the triangular disks have
disjoint interiors. For odd $q$, every even-degree high vertex
contributes at least one to $P$, so $h\le m+P$. Using (1)–(3),

$$
2J\ge 12+\frac{k-2}{q-6}
 +\left(q-3-\frac{1}{q-6}\right)\frac{\delta}{2}-5D.
$$

The last two terms together are positive for $q\ge13$.
This gives the required odd-cap upper coefficient. For even caps
12 through 24, (2) alone suffices.

## 3. A planar leaf bound without a triangulation assumption

Keep $t_x,w_x$ for all low vertices. Put

$$
X=\sum_L(w_x-2)_+,\qquad Y=\sum_L(t_x-2)_+,
\qquad B=\frac12\sum_L(d_x-4)(d_x-2).
$$

The bipartite graph on $U$ and the low vertices with at least three
high neighbors gives $X\le2h-4$. Write $L_i$ for the number of low
vertices with $t_x=i$, and $C_2$ for the number of two-vertex low
components. Then

$$
Y=L_1+2L_0-2c+2D_3,\qquad
Y\le2h-4-L_0-C_2+2D_3. \tag{4}
$$

The identity is the degree sum. For the inequality, in every low
component with at least three vertices, contract all nonleaves to
one vertex (they are nonempty and connected). Keep each leaf
separately, and contract each two-vertex component into one vertex
as well. On one side put the high vertices and the nonleaf cores;
on the other put the leaves of larger components, the contracted
pairs and the singletons. Keep only crossing edges, without
multiplicities. A retained leaf has its core and at least two high
neighbors; each contracted pair or singleton has at least three
high neighbors. Hence

$$
L_1+L_0-C_2\le 2(h+c-L_0-C_2)-4,
$$

which proves (4). This step avoids any cost proportional to $E$.

For $3\le d=t+w\le6$ one has

$$
(d-4)(d-2)\le4[(t-2)_++(w-2)_+]-[t=1]-5[t=0].
$$

This is a 22-case integer inequality; brackets are indicators.
Summation and (4) give

$$
B\le2X+2Y-L_1/2-5L_0/2
 =2X+3Y/2-c+D_3-3L_0/2
 \le 5h-10+D_2+4D_3-3L_0-3C_2/2. \tag{5}
$$

For $q\ge24$ set $A=q/2+4+9/(q-6)$. Substitute
$S_L=S_U-8h+\delta$ into $W=\frac12\sum_U d_x(d_x-2)+2S_L+B$:

$$
W-A(k-2)=\sum_U F(d_x)+B-(A/2-2)\delta,
\quad F(d)=((d+4)/2-A)(d-2)+4A-16.
$$

By convexity, $F(d)\le-5$ for $7\le d\le q$: $F(q)=-5$ and
$F(7)=11.5-A\le-5$. Thus

$$
W\le A(k-12)+30-(A-4)D_1-(A-5)D_2-(A-8)D_3. \tag{6}
$$

**Equality.** All $D_i$ vanish, so $K$ is triangulated, each face
contains one low tree, and (5) is tight. There are no singleton
or pair components and $X=2h-4$, so each tree has one root with
$w_x=3$. The local integer inequality is tight at every low vertex.
At a nonsingleton root this requires $t_x=3$; along its three
arms it requires $w_x=2$ (an internal $w_x=1$ gives strict loss).
Consequently each tree is a tripod with three positive arm lengths.
Every arm vertex touches both ends of its sector's core edge.
The disk is triangulated by the excess formula. Each hub has
degree at least four times its $K$-degree, hence at least eight.
The possible second endpoint $F(7)=-5$ at $q=24$ is excluded:
all hubs have degree $q$. Equation (1) now forces
$k=(q-6)h+12$, and $qh$ is even since the high degree sum is
twice the number of high edges plus three times $2h-4$ roots
plus two per arm vertex. Conversely these filled triangulations
with all hubs of degree $q$ make every bound tight.

## 4. Exact finite constructions for large caps

To fill a triangle, insert its root adjacent to all three corners.
Along each edge $uv$ insert as many vertices as prescribed, each
in the current triangle at $uv$ and joined to its three corners.
This gives precisely the arms above. Unit lengths on every arm
give each hub $x$ degree $4d_K(x)$. An extra unit on any core edge
(in either incident face) raises both endpoint degrees by one.
It therefore suffices to construct a core triangulation with
nonnegative integer loads on its edges summing at vertex $x$ to
$q-4d_K(x)$.

For $h\ge10$ use $n$ rings of width four and two caps of sizes
$(2,2),(2,3),(1,1),(1,2)$ respectively for residues $0,1,2,3$
of $h\bmod4$, so $n=(h-\text{cap sizes})/4\ge2$. Triangulate the
strip between consecutive rings by joining equal positions and
putting the same diagonal in each quadrilateral. Inner ring
vertices have degree six, end ring vertices initially four.

Label an end ring $a,b,c,d$ cyclically. The table gives the cap
triangles and a multiset of edges whose degrees supply $6-d_K$
on that cap and its end ring. Interior rings need nothing.

| Size | Triangles | Multiset |
|---|---|---|
| 1 | abx, bcx, cdx, dax | xa, xb, cd |
| 2 | abx, bcx, cdy, day, xay, xyc | bx, dy, xy |
| 3 | aby, bcz, cdx, dax, axy, byz, czx, xyz | xd, yz twice |

Give each multiset occurrence load four. The remaining demand is
$t=q-24$ at **every** hub.

* For $(2,2)$ use a perfect matching: pair each cap internally
  and take $ab,cd$ in every ring, putting load $t$ on each pair.
* For $(1,1)$ match $cd$ in every ring. Match the bottom cap
  to the first $a$ and cross successively to the next ring by
  alternating the vertical edges at $b,a,b,a,\ldots$. The top
  cap matches the remaining position. Use load $t$ per pair.
* For odd $h$, $t$ is even. Pair the two-vertex cap internally.
  Use load $t/2$ around the triangle of a three-vertex cap, or
  around the cycle $x,a,b,c,d,x$ for the one-vertex cap and
  its end ring. Match every ring not already covered by that
  cycle via $ab,cd$, again with load $t$ per pair.

All demands are met. The final graph is a simple sphere triangulation,
so it is 3-connected and its polar is realized by a convex polytope
by Steinitz. This proves sufficiency in the finite claim.

## 5. Constructions for caps 12 through 23

Use a core with $n$ rings of width six, capped by a single apex
at each end. With position $i$ modulo six and ring $j=0,\ldots,n-1$,
triangulate each strip with triangles

* up: $(i,j),(i+1,j),(i,j+1)$;
* down: $(i+1,j),(i+1,j+1),(i,j+1)$.

Color by orientation and $i+2j\bmod3$. Each interior ring vertex
sees each of the six colors once, by inspecting the three anchor
residues of each orientation. Fill every triangle with a root.
On selected colors add **all three** unit arms; caps are unselected.
For $r=\lfloor(q-12)/2\rfloor$, selecting $r$ colors gives every
interior hub degree $12+2r$. For odd $q$ make a matching of edges
at positions $0$–$1$, $2$–$3$, $4$–$5$ on each interior ring.
For each edge modify its up triangle on the strip above:

* If $r\le3$, select $r$ down colors and add just the arm on
  the matched edge in that up triangle.
* If $r\ge4$, select $r+1$ colors including **all** up colors
  and remove just the arm on the matched edge in that triangle.

Every interior hub now has degree $q$; the two end rings have
degree at most $10+2(r+1)$ in the removal case and $10+2r$
otherwise. Apices have degree twelve. Every modified triangle
has precisely one low vertex of degree four or five, and all
unmodified ones have none. Thus $E=D=0$ exactly
and $P$ is bounded at fixed $q$. With
$h=6n+2$, (1) gives $k=(q-6)h+O_q(1)$, and
$N=(q\bmod2)h/2+O(1)$. Equation (2) attains the asserted
coefficient.

For any fixed cap the constructions have bounded gaps in $k$.
To fill a gap, add a bounded number of primal face stars: place
one graph vertex in a polygon and join it to every boundary
vertex. This preserves planarity, 3-connectivity and the cap,
and changes $W$ by $O_q(1)$ per step. This proves the all-order
bounded-error statements.

## Verification

The argument is analytic. The standard-library checker independently
counts pairs by incidence sets, checks the inequalities, constructs
all compatible $10\le h\le21$ for $24\le q\le80$ (516 equality
cases), and checks three sizes for each cap 12 through 23. Eleven
extra fixtures include the two one-unit nontriangular tree cases,
an empty triangle, a cycle, and a disconnected high graph. On
those small fixtures it tests connectivity after every pair deletion.

    python3 -B check.py | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS
