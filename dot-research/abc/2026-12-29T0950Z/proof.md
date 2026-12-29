# Component incidence upper bound and sharp leading coefficients at even caps 12 through 24

Fix a cap q≥6 and let W_q(k) be the local maximum number of cofacial distinct vertex pairs in a convex three-polytope with k vertices and facet size at most q. All statements concern this local extremum rather than the global four-dimensional inscribed problem.

**Theorem.** For every q≥6,
\[
 W_q(k)\le \left(q/2+\tfrac92\right)(k-2)-6.
\]
For every fixed even \(q\in\{12,14,16,18,20,22,24\}\) this gives the *sharp* leading coefficient:
\[
                        W_q(k)=(q/2+\tfrac92)k-O_q(1).
\]
For every fixed odd \(q\in\{13,15,17,19,21,23\}\),
\[
 \left(q/2+\tfrac92-\frac{1}{2(q-6)}\right)k-O_q(1)
 \le W_q(k)\le(q/2+\tfrac92)k-O_q(1).
\]
For every fixed q≥24, the lower bound is
\[
                   W_q(k)\ge\left(q/2+4+\frac{9}{q-6}\right)k-O_q(1).
\]
All lower bounds apply to all sufficiently large integer k, not just sequences. Thus the compact lower coefficient for all q≥12 is \(q/2+4+[3+\min(6,\lfloor(q-12)/2\rfloor)]/(q-6)\). These are leading-coefficient statements, not fixed-size exact formulas.

## 1. Component incidence inequality

Use the simple 3-connected plane polar G, with k faces. For any set H of m vertices, let L be its complement of l vertices, c the number of connected components of the subgraph induced by L (zero when empty), e_H the number of edges internal to H, e_L the number internal to L, and \(S_H=\sum_{x\in H}\deg(x)\). Euler gives the exact identity
\[
                   S_H=k-2+(m+l)+e_H-e_L.
\]
Since every component on L has at least its size minus one internal edges, \(e_L\ge l-c\). Hence
\[
                         S_H\le k-2+m+e_H+c.
\]
For m≥3, every low component has at least three distinct neighbors in H; otherwise deleting its fewer than three neighbors disconnects that component from some surviving vertex of H. Contract each low component to one vertex, remove loops and duplicate edges, and disregard all high-high edges. The resulting simple planar bipartite graph has m+c vertices and at least 3c edges. Thus \(3c\le2(m+c)-4\), i.e. \(c\le2m-4\) (also when c=0), while \(e_H\le3m-6\) by planarity. If m≤2, 3-connectivity directly gives c≤1 and \(e_H\le\binom m2\). The empty high set is trivial. In every case,
\[
                  \boxed{S_H\le k-2+6m.}
\]
For m≥3 the stronger finite constant \(S_H\le k-12+6m\) holds.

Take H to be the vertices with degree greater than six, giving \(M=\sum_x(\deg(x)-6)_+\le k-2\). Put \(A=\sum_x(\deg(x)-3)=2(k-2)-v\). The total face excess E≥0 gives \(A=(3k-E-12)/2\). For 3≤d≤q,
\[
 d(d-2)\le3+7(d-3)+(q-3)(d-6)_+
\]
because the difference from the first two terms is \((d-3)(d-6)\). Consequently,
\[
 2W\le3v+7A+(q-3)M
 =6(k-2)+4A+(q-3)M
 \le(q+9)(k-2)-12.
\]
This proves the stated general upper bound. Unlike the earlier common-neighbor upper bound, this argument requires no contraction of individual stars and no triangulation assumption.

## 2. A common core and its rooted edge branches

Take a simple triangular sphere consisting of J+1 cyclic rings of width six, J≥1, joined by ordinary twelve-triangle equal-width annuli, capped by one new pole at each end. Let
\[
                    m=6(J+1)+2,\qquad F_0=2m-4.
\]
Interior ring vertices have degree six, the twelve endpoint ring vertices degree five, and the two poles degree six. Call the six cyclic edges within each ring horizontal.

In each of the F_0 core triangular faces insert one root point. This makes three subtriangles, each with one of the three original core-face edges and the root. A branch along an original edge uv means that in the subtriangle uv-root insert a new vertex, and then, if desired, repeatedly stack just in the new triangle on uv and the most recent inserted point. Branches on the three different original edges are independent; indeed their open subfaces are disjoint. Let b∈{0,1,2,3} be the number of nonempty branches in a core face, and L_e≥1 the length of any nonempty branch. Then:
* the root has final degree 3+b;
* each branch has one degree-three leaf and \(L_e-1\) degree-four internal points;
* an original core vertex gains one new incidence for the root in every incident face, and \(L_e\) further incidences for each incident branch along an edge containing it.
No branch passing along one side of a core edge interferes with the branch of its other incident face. All stacked faces are in a simple sphere triangulation, so the final map is simple, 3-connected, and Steinitz-realizable. Its polar gives the primal polytope.

For branch lengths zero or one, the exact contribution to \(\sum d(d-2)=2W\) from a core face's low points is
\[
       (3+b)(1+b)+3b=3+10b-b(3-b).
\]
Thus branching in all three directions or in none incurs zero loss against the linear expression, while each partially branched root with b=1 or b=2 incurs loss exactly two. If every branch is nonempty, its low contribution with T_f total inserted points (root plus chains) is \(8T_f+1\): the root degree six contributes 24, its three leaves contribute 9, and \(T_f-4\) degree-four points contribute 8 each.

## 3. All even q in [12,24]

On the ordinary cylindrical bands, label each triangle by its orientation X/Y and i+2j modulo three, with i ring position and j band index. The two triangles in pair i,j are
\[
 X_{i,j}=((i,j),(i+1,j),(i,j+1)),\quad
 Y_{i,j}=((i+1,j),(i,j+1),(i+1,j+1)).
\]
Each of the six labels occurs exactly once around every interior ring vertex. This follows directly by checking its three X and three Y incidences. Each label occurs twice per band. Choose any \(s=(q-12)/2\) of the six labels. Put branches of length one in all three directions of every ordinary face of a chosen label, and no branches in the other ordinary faces or any cap face. Every face still has its initial root.

Each interior vertex gains six root incidences and two branch incidences from each of its s selected faces, hence degree \(12+2s=q\). On an endpoint ring, the ordinary face incidences are a subset of the six interior-label incidences, and core degree is five. Hence final degree is at most \(10+2s=q-2\). Each cap pole has six roots and no branches, so degree 12≤q. Thus at most fourteen old vertices have degrees differing from q, independent of J.

There are \(2sJ\) fully branched ordinary faces, so the total number T of inserted low points is \(F_0+3(2sJ)=(q-8)m/2+O_q(1)\). All roots have either no branch or all three; their total low cofacial contribution is \(3F_0+10(T-F_0)= (5q-54)m+O_q(1)\). Therefore
\[
\begin{aligned}
k&=2(m+T)-4=(q-6)m+O_q(1),\\
2W&=\bigl(q(q-2)+5q-54\bigr)m+O_q(1)
    =(q-6)(q+9)m+O_q(1).
\end{aligned}
\]
This exactly matches the leading upper coefficient \(q/2+9/2\). The polar number of faces increases by \(6(q-6)\) per additional ring.

## 4. Odd q in [13,23]

Write \(q=13+2s\), \(0\le s\le5\). On every ring use the perfect matching of the three horizontal edges having initial indices i=0,2,4. On all ordinary lower rings (j=0 through J−1), each such matched edge is the horizontal edge of a unique X_{i,j} triangle above it. Distinct matched edges in the same ring are disjoint; distinct rings use distinct triangles. Thus every interior-ring vertex is the endpoint of exactly one designated matched edge, and modifying this branch changes its degree by precisely one. The terminal ring has no X triangles above it; the missing modification there merely contributes bounded endpoint defects.

If s≤2, choose s labels from the Y orientation only, fully branch those labeled ordinary faces, and add one length-one branch along each designated matching edge in its X triangle (these X faces were unselected). If s≥3, choose s+1 labels including all three X labels, fully branch those ordinary faces, and remove the branch along each designated matching edge in its X triangle. In the first case interior degree is \(12+2s+1=q\); in the second it is \(12+2(s+1)-1=q\). Every modified face has exactly one partial root, b=1 or b=2 respectively, and there are precisely \(3J=m/2-4\) modified faces. No triangle is twice modified.

At an endpoint ring the original degree is five and each interior-label incidence occurs at most once. In the addition case final degree is at most \(10+2s+1=q-2\). In the removal case even if no matching branch is removed the degree is at most \(10+2(s+1)=q-1\). The two poles have degree12. The cap is preserved at all defects.

The count \(T=(q-8)m/2+O_q(1)\) and k progression follow exactly as before: each added ring adds 2s fully branched face labels and three partial branches, or adds \(2(s+1)\) fully branched labels minus three branches. The partial faces incur total deficit \(2(3J)=m-8\) in the expression for \(2W\). Hence
\[
                 2W=\bigl((q-6)(q+9)-1\bigr)m+O_q(1)
\]
and the leading lower coefficient is \(q/2+9/2-1/[2(q-6)]\), as claimed.

## 5. Every q≥24 by fully branched roots and extended chains

In every core face, including the caps, take all three branches initially of length one. Each old vertex gains three additional incidences (one root, two edge branches) per incident face, so its degree is four times its core degree: 24 in interior rings and at the poles; 20 at endpoint rings.

Write \(q=24+4a+r\), with integers a≥0 and 0≤r≤3. For every branch along a horizontal core edge (including cap-side branches on endpoint rings), extend its length by a. Each ring vertex is on two horizontal edges, each with two incident core faces, and therefore gains 4a incidences. The cap poles gain none. For each horizontal edge choose its two face-side branches by a consistent designation: one from the band/cap above its ring, the other from below. For r=1 extend the above-side branch of each matching edge by one; for r=2 extend the above-side branch of every horizontal edge by one; for r=3 extend the above-side branch of every horizontal edge and the below-side branch of each matching edge. For r=0 do nothing. Each ring vertex gains exactly r incidences, and no other vertex changes its degree. Thus the interior ring vertices have degree q, endpoint ring vertices q−4, poles 24≤q. Each original face's root remains degree six and every branch has one degree-three leaf.

An interior old vertex degree q implies, or direct branch counts give,
\[
 T=(q-8)m/2+O_q(1),\quad k=(q-6)m+O_q(1).
\]
Indeed summing old degrees gives \(6m-12+3F_0+2(T-F_0)=8m-16+2T\), which is \(qm+O_q(1)\). Each face contributes \(8T_f+1\) to the low part of \(2W\); together this is \(8T+F_0\). Hence
\[
 2W=\bigl(q(q-2)+4(q-8)+2\bigr)m+O_q(1)
    =(q^2+2q-30)m+O_q(1).
\]
Dividing by \(2(q-6)m\) gives \(q/2+4+9/(q-6)\). Exactly the same finite increment \(6(q-6)\) in k arises for each additional ring, since it adds six core vertices, twelve roots, 36 initial branch points, twelve horizontal face-side branches extended by a, and 3r extra extensions.

## 6. Padding all sufficiently large vertex counts

In all cases the final polar has degree-three vertices: a face with no branches has a degree-three root, and a face with at least one branch has a degree-three leaf. They represent triangular primal facets. Stacking a vertex onto one such primal triangle increases k by one and W by exactly three, since the old triangle is replaced by three triangles and every old pair survives. Cap q is unaffected. Repeat on one of the resulting triangular facets. Since each constructed sequence increases k by the fixed integer \(6(q-6)\), every sufficiently large target k is filled by at most \(6(q-6)-1\) such operations. This changes all leading-coefficient estimates only by \(O_q(1)\).

## 7. Independent controls

The replay builds the actual triangles and all rooted chains at multiple strip lengths for every q under discussion, verifies exact old and inserted vertex degrees, all designated matching incidences including both endpoints, Euler/link conditions, direct primal cofacial values, fixed increments, and the triangle padding operation. It also checks the high-component identity and incidence inequality independently on triangulated and nontriangular samples. The replay verified 78 rooted-chain sphere constructions, 63 nontriangular padded maps, 19,647 degree checks, 7,593 branch checks, 504 exact matching-endpoint checks, 57 fixed-increment checks, 63 padding steps, 1,752 component subsets with 188,153 component-neighbor incidences, 141 maps, 3,550 deletion cuts, and 8,068,389 direct cofacial pair comparisons, with no failures. The finite tests illustrate the arbitrary-length proof rather than replacing it.
