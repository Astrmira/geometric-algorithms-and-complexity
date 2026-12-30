# C1: full circular traces, strict Delaunay paths, and exact lower two-face transfer

These exact statements distinguish proper circular-arc traces from balls entirely containing their carrier circle. They require that all stock hits of the original ball lie on the actual circle. They make no general strong-net claim.

## 1. Strict subordinate two-contact sphere

For two distinct points p,q strictly inside an open ball B(c,R), let M be their perpendicular bisector plane. If c lies on M use center c; otherwise let q_f be the farther endpoint, opposite c across M, and intersect [c,q_f] with M at c'. Put R'=||c'-q_f||=||c'-q_other||. Then ||c-c'||+R'=||c-q_f||<R, so the closed subordinate ball D(c',R') lies strictly inside B and has p,q on its sphere. This was established in the local support-face note.

## 2. Proper geometric arcs give a strict Delaunay path

Let B have full trace A=B∩P⊆C, C a genuine Euclidean circle and |A|>=3. Restricting a sphere's power to C gives an affine function in the carrier plane (the squared distance to the circle center is constant). Thus B∩C is either the whole circle or a proper connected open circular arc (possibly all except one point).

Suppose the intersection is proper. Order the actual hit labels along this arc, and take successive p,q. Section 1 gives a closed subordinate sphere D strictly inside B with p,q on its boundary. Its power restricted to C cannot vanish identically: otherwise all of C would lie on D's closed sphere, hence in B, contradiction. Thus its restriction has exactly two circle roots p,q; one intervening open circular arc is strictly inside D and the other is strictly outside. Since D lies inside B and B∩C is proper, its positive arc must be the portion between p and q within the original ordered arc (the other intervening arc contains a point outside B). This portion has no other stock labels by succession. All other circle labels are strictly outside D. All off-circle stock labels are also strictly outside D, since the closed D is strictly inside B and B's full trace is on C. Therefore p,q are the exact two contacts of an otherwise strictly empty sphere, hence a strict Delaunay edge in R^3. These successive pairs form a strict Delaunay path.

No nonconsecutive pair in the cyclic order of the entire carrier stock can be a strict two-contact Delaunay edge: both intervening arcs would contain other circle stock labels, so any sphere through the pair has at least one other label inside it or, if the restricted power vanishes identically, on its boundary. Thus the path above uses cyclically adjacent carrier labels. If the actual trace includes every carrier label but the geometric arc is proper, we do not assert that its endpoints also form a strict edge.

## 3. Complete geometric circles: exact lower exposed two-face

Assume B strictly contains the entire geometric circle C, not just all its stock labels. By convexity and compact strict containment, its open planar section disk B∩H strictly contains the closed filled disk of C, of center a and radius r. Let c_H and R_H be the center and radius of B∩H. Then ||a-c_H||+r<R_H. Put t=r/R_H and y=(a-t c_H)/(1-t), which lies strictly within B∩H. The homothetic ball with center c'=tc+(1-t)y and radius R'=tR has its closed ball strictly inside B (||c'-c||<(1-t)R) and planar section exactly the disk bounded by C.

Every stock label on C contacts this sphere, and all stock labels off C are strictly outside it by the full trace condition. Apply the paraboloid lift L(x)=(x,||x||^2) into R^4. The affine functional F(L(x))=2c'·x-||x||^2+R'^2-||c'||^2 is zero exactly on the contacts and strictly negative on all others. Thus conv(L(A)) is a sphere-supported lower exposed face of conv(L(P)). Its affine dimension is exactly two: ≥3 distinct circle points span H and the fourth lifted coordinate is affine in x on C.

Conversely a sphere-supported lower exposed face of affine dimension two in the lifted polytope projects injectively and affinely onto a planar stock set of dimension two, as the supporting hyperplane has nonzero height coefficient. All equality labels lie on the supporting sphere, so the plane-sphere intersection is a genuine circle C. Every other stock label has strict negative sphere power. Enlarge the squared radius slightly: the new open ball has the same exact full trace and strictly contains the entire geometric circle C. Hence complete-geometric-circle full traces coincide precisely with the label sets of these lower exposed two-faces (allowing the improper face in a degenerate lower-dimensional hull). This is an exact transfer to rich polygonal two-face transversals, not a proof of linear nets for them.

## 4. Complete circles also give a strict Delaunay cycle

For consecutive stock labels p,q in cyclic order, start with the strictly subordinate sphere D above. Perturb its center by εv, where v lies in H perpendicular to q-p, maintaining equal-distance squared radius ||p-c'-εv||^2. Its power on C is now 2ε v·(x-p), since the original subordinate sphere had zero power everywhere on C. Choose the direction sign so the power is positive on the empty intervening open arc between p,q and negative on the other. The roots p,q are the only circle contacts and all other circle labels are strictly excluded. For sufficiently small positive ε the new closed sphere remains strictly inside B by continuity of center and radius and the previous strict containment. Thus all off-circle labels are also strictly excluded. This is a strict two-contact empty sphere, so the full cyclic succession cycle consists of strict Delaunay edges. Nonconsecutive pairs cannot be strict edges by Section 2.

For closed original queries, increase squared radius sufficiently little to get an open ball with exactly the same finite trace because all former closed nonhits have strict negative power. Apply the open representative result. If the closed original ball already contains the whole geometric circle, the enlargement strictly contains it.

## 5. Rich two-face count and limits

Each genuine exposed circle two-face with k_F vertices has k_F(k_F-3)/2 polygon diagonals. None is an edge of the full lifted polytope: an edge joining two vertices of a face must be an edge of that face. A diagonal pair belongs to at most one such distinct two-face, because two faces intersect in a face of each and a proper face cannot contain a nonconsecutive polygon pair. Thus

  Σ_F k_F(k_F-3)<=N(N-1).

For k>=4 this bounds the number of such k-rich faces by O(N^2/k^2). This count alone does not give linear strong nets; no sparse global Delaunay graph in 3D is asserted.

## 6. Exact controls

Companion replay uses rational circles in several rational orthonormal frames and large/tiny scales, true proper-arc and complete-circle original balls, strict two-contact spheres, exact cyclic order, strict containment and original/lifted power comparisons. It also checks representative nonadjacent-contact center banks. General statements follow from the proof, not the finite controls.
