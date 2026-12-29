# Eventual cap-nine cofacial extremum: coloring-cover exclusions and a three-increment mesh

In the local problem of Chapter 13, let W₉(k) be the largest number of unordered vertex pairs contained together in some facet of a convex three-polytope with k vertices and polygonal facet sizes at most nine.

**Theorem.** For every integer k≥1482,
\[
       W_9(k)=\frac{33k-108-D_{k\bmod4}}4,\qquad
                   (D_0,D_1,D_2,D_3)=(0,17,30,27).
\]
This is stronger than minimizing the elementary arithmetic loss alone: the putative optima 18 and 23 in residues two and three cannot occur, and the next arithmetic candidate 26 in residue two is impossible as well. Their exclusion uses the branched-cover four-coloring and quadrilateral-disk argument established independently in the companion cap-six proof. A single explicit degree-three/nine equality sphere, built from a mirrored width-five tube around a width-six tube, has three independent closed interface pumps of sizes 40,100,288; this gives all sufficiently large equality sizes, and elementary local operations fill the other residues. The global four-dimensional inscribed independence problem and the smallest cutoff remain open here.

## Arithmetic loss and the additional coloring obstruction

In the simple 3-connected plane polar let E be the sum over faces of their size minus three, let k be the face count, and let n_d count degree-d vertices. The monograph's double counts give
\[
 4W=33k-108-D,\qquad
 D=7E+10(n_4+n_8)+16(n_5+n_7)+18n_6 .
\]
Eliminating n₉ using curvature and Euler gives
\[
 12 n_3=3k+36+7E-2(5n_4+4n_5+3n_6+2n_7+n_8),
 \qquad E\equiv k\pmod2 .
\]
The complete table of nonnegative integer loss candidates up to and including each proposed optimum follows. It is obtained by enumerating the fixed small box D≤30 (for residue three D≤27). All unlisted intermediate counts are zero.
\[
\begin{array}{c|r|l}
k\bmod4&D&\text{candidate } E,\ \text{other nonzero counts}\\\hline
0&0&E=0\\
1&17&E=1,n_4=1\\\hline
2&18&E=0,n_6=1\\
2&26&E=0,n_7=n_8=1\\
2&26&E=0,n_4=n_5=1\\
2&30&E=0,n_8=3\\
2&30&E=0,n_4=3\\
2&30&E=2,n_5=1\\\hline
3&23&E=1,n_7=1\\
3&27&E=1,n_8=2
\end{array}
\]
The exact replay enumerates this box independently, not merely the minimizing entries. In residue two, all three candidates strictly below 30 are impossible:

* E=0,n₆=1: every degree of the sphere triangulation is divisible by three (only degrees 3,6,9). Forced propagation of the tetrahedral four-coloring (across a triangle's edge, put the missing fourth color on the opposite vertex) gives a global coloring because the degree at each vertex is divisible by three. For each vertex color, the missing-face colors different from it occur equally in the incident triangles. Thus all four missing-face counts coincide, forcing the face count divisible by four. This contradicts residue two.
* E=0,n₇=n₈=1 or E=0,n₄=n₅=1: exactly two sphere vertices have degrees not divisible by three. The cyclic triple cover of the sphere branched at the two exceptional vertices is a sphere with every lifted degree divisible by three. The same coloring count gives 4|3k, again a contradiction.

In residue three the unique candidate strictly below 27 is E=1,n₇=1. There is exactly one quadrilateral face and exactly one exceptional degree-seven vertex; all other degrees are 3 or 9, hence divisible by three. If that vertex lies on the quadrilateral, add the diagonal through it, producing a sphere triangulation with exactly two exceptional modulo-three vertices, now adjacent. This is impossible by the cyclic fiber coloring argument in the cap-six proof: the two branch lifts must have the same unique color fixed by the nontrivial deck 3-cycle. This argument uses cellular triangulations and remains valid if an exterior diagonal creates parallel edges in the added triangular cellulation. Hence the exceptional vertex is off the quadrilateral. Remove the open quadrilateral to obtain a triangular disk, take its cyclic triple branched cover at the single interior exceptional vertex, and apply the cap-six disk counting lemma. That proof needs only the divisibility of every boundary degree by three and therefore applies verbatim to degrees 3 or 9, not just 3 or 6. Its 12-cycle boundary has the three colors in a 3-periodic sequence, four occurrences of each. The face count missing the absent fourth color is four less than each of the other three, which are equal. Thus the total number of triangular faces in the disk cover is divisible by four. It is 3(k−1), so k≡1 mod4, a contradiction. This proves the improved universal loss table. The coloring and disk-cover proofs, including their deck action, are in the cap-six package; they are not a genericity or convex-position assumption.

## Explicit equality seed and three closed pumps

We use exactly the ordinary annulus indexing and bit masks of the cap-seven/eight proofs: for consecutive rings of common width m, the faces indexed 2i and 2i+1 are (a_i,a_{i+1},b_i) and (a_{i+1},b_i,b_{i+1}), respectively. A set bit selects the face for later stacking. A cap's face i consists of the pole with ring edge i,i+1. All ring indices are cyclic.

Take a left block of four rings of width five, a cap pole, an annular block of four rings of width six in the middle, and a **mirror copy of the left block** leading from the rightmost cap toward the other end of the middle block. These pieces are on distinct vertices except for their explicitly glued boundary rings. The left cap mask is 15 and the three width-five band masks are (981,534,249). Its transition annulus from width five to six uses A-advance word mask 301 (bit one advances the width-five ring, zero the width-six ring) over 11 steps, exactly as described in cap eight. The selected-face mask of this transition is 1094. Its left-side cross-degree vector is (3,2,1,2,3), and its right-side cross-degree vector is (2,3,2,1,2,1).

The two ordinary middle-ring bands and the third one, in order, have masks
\[
                         (2040,3075,510).
\]
Glue the right mirror's width-six transition ring to the final middle ring by the index correspondence i↦−i mod6, and use the same transition and selected masks as at the left. In particular there is no identification of any other vertices of the left and right pieces. The resulting capped cylinder is a simple sphere triangulation: ordinary annuli and both mixed annuli are monotone strips with distinct cross-edge states, gluing along disjoint cyclic boundaries; both poles cap their respective boundaries. Reversal of the ring indexing for one cap is a cyclic boundary homeomorphism, so does not change plane realizability or the distinctness of edges.

Stack every selected original face, inserting its own degree-three vertex and joining its three corners. A direct finite incidence calculation gives degree nine at **every core vertex**, including both poles and every transition-ring corner, and degree three for each inserted vertex. The complete masks are in seed.json and their independent graph construction is in replay.mjs. The unpumped core has 66 vertices; the chosen faces number 70, giving 136 polar vertices and 268 triangular faces. It realizes equality.

Here is the reusable local invariant. An ordinary ring has core degree six, so at every such vertex it needs exactly three selected-face incidences. For an ordinary band mask σ write A(σ),B(σ) for its incidence vectors on the left and right rings. A state c=3−B(previous) accepts precisely masks with A(σ)=c and B(σ)≤3 coordinatewise; its outgoing state is 3−B(σ). Encode c as Σc_i4^i. The finite base data give the following exact states and closed loops:
\[
\begin{array}{c|r|l}
\text{location (zero-based ring index one)}&\text{state}&\text{cycle masks}\\\hline
\text{left width five}&105&(45,978)\\
\text{same left width five}&105&(558,432,807,108,969)\\
\text{middle width six}&1035&(3075,510,3840,2175,960,3615,240,3975,60,4065,15,2040)
\end{array}
\]
Every transition in each list is legal at the previous state and its final state equals its original state; the complete calculation is replayed by adding each triangle corner incidence, not by a geometric numerical tolerance. Both indicated original rings and their next bands are ordinary, so the cycles can be inserted before the original next band, adding fresh rings. The exit state agrees with the original continuation and all other original vertex degrees are unaffected. Each newly added ordinary core vertex obtains exactly three selected incidences and ends at degree nine; each stacked vertex has degree three; all planes/maps retain the same simple triangulation property. Both left loops can be concatenated in arbitrary nonnegative numbers on that very same interface, while the middle loop is independent. Although the right piece was used to design the mirror base, it does not need to be pumped when the left one is pumped, since the boundary states remain exactly unchanged.

A width-m loop of l bands adds ml new ordinary rings' vertices. Three required selected incidences per new vertex and three vertices per selected triangle, with identical entry and exit states, imply exactly ml new selected faces. Thus the three loops add respectively 40,100,288 triangular faces in the polar, which is the new primal vertex count. Arbitrary repetitions give equality spheres with
\[
                         k=268+40a+100b+288c,\quad a,b,c\ge0 .
\]

## Fully explicit coverage of equality sizes

Divide increments by four to obtain the numerical semigroup generated by 10,25,72. The following representatives modulo ten all lie in this semigroup:
\[
\begin{array}{c|rrrrrrrrrr}
r&0&1&2&3&4&5&6&7&8&9\\\hline
s_r&0&241&72&313&144&25&216&97&288&169
\end{array}
\]
They are the least representatives: for 25b+72c modulo ten one may reduce b modulo two (2·25 is a positive multiple of ten) and c modulo five (5·72 is a positive multiple of ten), so the ten listed choices exhaust all minimal possibilities. The largest representative is 313; hence every integer t≥304 is representable by its s_r plus a nonnegative multiple of ten (the largest missing integer in any residue is s_r−10 ≤303). This establishes conductor 304. In particular every multiple of four k≥268+4·304=1484 has an equality construction. The independent replay checks these residue representatives and arbitrary larger examples; universality follows from the displayed semigroup argument.

## Other residue constructions

Starting from any one of our equality spheres, all non-degree-three vertices are degree nine, and the inserted degree-three vertices have precisely three distinct degree-nine neighbors. Every selected original face had three degree-nine original vertices.

* For a primal vertex count reduced by two, remove any inserted degree-three vertex in the polar and fill its star by the original triangle on its neighbors. The graph remains a simple sphere triangulation, all three neighbors decrease from degree nine to eight, and there is no other anomaly. This gives E=0,n₈=3, loss 30 at residue two.

* For a primal vertex count reduced by one, delete any old edge of a selected original face in the polar. Its two endpoints are both degree nine; one of its opposite neighbors is the inserted vertex, which has only the three original corners as neighbors, and is not adjacent to the opposite neighbor in the other old face's descendant triangle. The edge deletion merges two triangles to a quadrilateral and preserves 3-connectivity by the nonadjacent-opposite-neighbors rerouting proof in cap six/seven. The endpoints both become degree eight, hence E=1,n₈=2, loss 27 at residue three.

* For a primal vertex count increased by one, work in the original cubic primal graph dual to the equality triangulation. It has triangular faces adjacent only to nonagons (no adjacent degree-three vertices in the dual). Subdivide a shared triangle/nonagon edge and join the subdividing vertex to the second following vertex on the resulting decagon. The triangle becomes a quadrilateral, and the decagon splits into a triangle and a nonagon. Planarity and 3-connectivity follow by the subdivision-and-join proof in cap six/seven. This realizes the polar parameters E=1,n₄=1, loss 17 in residue one.

For k≥1482 use the equality size k+2, k+1, k, or k−1, according to whether k is congruent to 2,3,0,1 modulo four. In each case that equality size is a multiple of four at least 1484. The operations attain the improved arithmetic loss lower bound. This proves the theorem with no claim about earlier sizes or the global four-dimensional problem.

The companion independent replay explicitly reconstructs the mirrored core, checks each interface mask and all three closed pumps, checks every actual degree and cell-map property, verifies the direct cofacial counts and all three neighboring operations, and proves the numerical semigroup conductor by residue representatives. The coloring-cover obstructions are analytic and refer to the exact cap-six proof, not a finite observed absence of profiles.