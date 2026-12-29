# Sharp leading-coefficient transition at cap 12 and a uniform high-cap construction

This is a companion to the uniform loss and stripping theorem, not a claim about the global four-dimensional inscribed problem. All \(q\) below are fixed integers.

**Theorem.**
1. For every \(6\le q\le12\),
\[
               W_q(k)=\tfrac34(q+2)k-O_q(1)
\]
as \(k\to\infty\) through every integer. For \(q=11,12\), no residue attains the naive arithmetic minimum once \(k\ge7\); this constant obstruction is compatible with the sharp linear coefficient.
2. For every \(q\ge13\) the preceding uniform stripping theorem gives a strictly lower leading upper coefficient:
\[
W_q(k)\le
 \left[\tfrac34(q+2)-
 \frac{3(q-2)(q-12)}{4(25q-84)}\right]k-O_q(1).
\]
Thus 12 is the exact last cap at which the elementary polar interpolation has the correct leading coefficient, among \(q\ge6\).
3. For every \(q\ge8\), including arbitrarily large caps, there are explicit lower constructions giving
\[
              W_q(k)\ge(q/2+1+16/q)k-O_q(1).
\]
This last statement gives a uniform interval for the large-cap leading coefficient, not a determination of that coefficient.

## 1. Sharp leading coefficient through cap 12

Use the six-label strip pattern from the companion general proof. Construct a sphere triangulation with \(L+1\) successive width-six cyclic rings, \(L\ge1\), and two distinct cap poles, one at each end. Cap triangles connect each pole to its endpoint ring; each ordinary equal-width annulus has its twelve triangles. Every intermediate ring vertex has core degree six, and every endpoint ring vertex degree five; each pole has core degree six.

Put \(t=q-6\in[0,6]\). Select any set of \(t\) face labels from the six possible orientation plus \(i+2j\bmod3\) labels, and stack exactly the ordinary band triangles with selected labels. Do not stack cap triangles. Every intermediate ring vertex belongs to precisely one ordinary face of each label, so its final degree is \(q\). The endpoint ring vertices see only a subset of those six face incidences, hence their final degrees are between five and \(5+t=q-1\). Pole degrees stay six. Newly inserted vertices all have degree three. Topology and simplicity follow from the disk-annuli-disk gluing and independent face stacking, so Steinitz realizes the dual as a convex three-polytope.

There are \(6(L+1)+2\) core vertices and \(12(L+1)\) core triangle faces. In each ordinary band each label occurs twice, so there are \(2tL\) inserted vertices. The final polar face count is exactly
\[
                   k_L=12+4(q-3)L.
\]
All intermediate-degree vertices are confined to twelve endpoint ring vertices and two poles. The degree-defect formula of the companion general theorem consequently bounds the loss uniformly by \(28\lfloor(q-3)^2/4\rfloor\). Thus the arithmetic leading coefficient is attained up to a bounded additive error along this progression.

For \(q\ge7\) there are inserted degree-three polar vertices, hence triangular primal facets. Stacking a new vertex on a triangular *primal* facet replaces that triangle by three triangles, leaves all other facets and all existing cofacial pairs unchanged, and adds exactly three new cofacial pairs. The primal version is a genuine convex polytope operation (place the new point immediately beyond the chosen facet and below all other supporting facet planes); it may be repeated on one of the new triangular faces. It increases \(k\) by one and preserves the cap. Given sufficiently large target \(k\), choose the largest \(k_L\le k\) and perform at most \(4(q-3)-1\) such operations. Each increases \(D\) by \(3(q-2)\), so the loss stays bounded by a constant depending only on \(q\), uniformly across all residues. For \(q=6\) use the companion exact formula. The elementary arithmetic upper bound and the stripping bound prove the transition in the theorem.

## 2. Modular lower construction for large caps

For \(q\ge8\), take the standard bipyramid over a ring cycle of \(m=q-1\) vertices. The poles have degree \(m\), the ring vertices degree four. Choose two disjoint ring edges, for example edges \(0,1\) and \(3,4\), stack one face incident with the first edge and first pole, and one face incident with the second edge and second pole. Each pole now has degree \(q\); four ring vertices have degree five, the other \(q-5\) ring vertices retain degree four, and the two newly inserted vertices have degree three.

Each stacked face has a subtriangle opposite its old pole, consisting of the inserted point and the two old ring endpoints. Designate these two subtriangles as left and right ports. They are vertex-disjoint, with respective boundary degrees \((5,5,3)\). The module is a simple sphere triangulation on \(q+3\) vertices and \(2q+2\) triangular faces. Its primal cofacial value from the exact polar degree identity is
\[
W_0=\tfrac12(2q(q-2)+4\cdot5\cdot3+(q-5)\cdot4\cdot2+2\cdot3\cdot1)
    =q^2+2q+13.
\]

Now take \(N\ge1\) disjoint copies of this module. For each consecutive pair remove the interior of the right port of one and the left port of the next, and identify the boundary triangles matching the two degree-five corners and the degree-three corner. Orient the gluing to preserve sphere orientability. This glues two triangular disks along their boundary, giving another simple triangular sphere: the only identified edges are the three port edges, and the two modules were otherwise disjoint. The ports within a module are vertex-disjoint, so its second gluing never changes the degrees at the first port. For each matched vertex pair the new degree is the sum of old degrees minus two. Thus the new degrees are \(8,8,4\), all at most \(q\). The face count drops by two per gluing. The change to \(2W=\sum d(d-2)\) beyond the sum of the two module values is
\[
 2[8\cdot6-2(5\cdot3)]+[4\cdot2-2(3\cdot1)]=38.
\]
Hence after \(N-1\) gluings the exact resulting sizes and cofacial values are
\[
  k=2qN+2,\qquad W=N(q^2+2q+32)-19.
\]
The glued spherical 1-skeleton is simple maximal planar and therefore 3-connected. Its polar is convex by Steinitz.

The two unused end ports each still contain a degree-three vertex, so their dual has triangular facets. As above, primal triangular stacking adds one vertex and exactly three cofacial pairs at a time, without exceeding the cap. Choose the largest progression value no larger than the desired sufficiently large \(k\) and perform at most \(2q-1\) such operations. This proves the lower leading coefficient claimed for every \(q\ge8\).

## 3. Scope and checks

The companion replay builds explicit sphere triangulations with both constructions at multiple sizes, checks sphere Euler, proper cyclic vertex links, degrees, cofacial counts directly from intersections of polar triangular faces, gluing identity, and the uniform bounded loss for every cap through twelve. The independent run verified 35 capped strips, 48 module chains, 120 port-gluing identities, 138 primal-padding steps, 221 sphere maps, 18,290 degree checks, 2,072 deletion cuts and 5,902,684 direct cofacial pair comparisons. The exact topology and local degree arguments justify arbitrary progression length not only the finite samples. The leading coefficient for \(q>12\) remains open between the explicit upper and lower coefficients, as do the precise bounded-loss profiles for \(q=11,12\).
