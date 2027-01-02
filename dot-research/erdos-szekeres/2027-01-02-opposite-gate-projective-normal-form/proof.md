# Exact projective two-gate coordinate normal form

**Theorem.** The full real GP six-hull opposite-gate order type (not only an angularized or microscale stock) has an exact rational projective normal form in which all interior labels form a strictly increasing chain in *both* finite coordinates. The prescribed determinant signs involving either gate are equivalent to two ordinary total coordinate orders, and the side of the original gate line is the sign of the sum of the two coordinates. The remaining physical constraints are exactly the signed finite triple determinants in this chart. The transformation has an explicit inverse, including the original affine reorientation signs. The six outer-edge interior conditions become two simple separated unbounded cells in the plane with four finite outer anchors. This gives a structural and computational reduction, not an absolute cardinality bound.

This result is valid for arbitrary actual opposite-gate stocks, including incomparable masks and nonhierarchical geometry. It uses homogeneous projective coordinates and standard orientation identities, rather than assuming affine convexity is preserved across the new line at infinity.

## 1. Coordinate transform and inverse

Affine-normalize the two distinct gate points by an orientation-preserving affine map to H0=(0,0) and H3=(1,0). General position ensures every other point p=(x_p,y_p) has y_p nonzero. Define

  s_p=sign(y_p),  u_p=x_p/y_p,  v_p=(1−x_p)/y_p.

Equivalently apply the homogeneous invertible map (X,Y,Z)→(X,Z−X,Y), determinant −1, to each old affine homogeneous triple (x,y,1). The images of H0,H3 are respectively (0,1,0) and (1,0,0); all others are y_p times (u_p,v_p,1). Thus original points on opposite sides of the gate line undergo opposite affine reorientations after projectivization. The transformation loses no information: a finite chart point (u,v) with u+v nonzero corresponds to

  (x,y)=(u/(u+v), 1/(u+v)),

and s=sign(u+v). Arbitrary integer input coordinates can be converted without numerical rounding: if D=H3−H0 and w=p−H0, let L=D·D>0, h=det(D,w)≠0, j=D·w. Then (u,v)=(j/h,(L−j)/h), and the orientation-preserving normalized original coordinates are (j/L,h/L).

## 2. Exact orientation signs

Write chi for the old affine orientation and det for the ordinary affine determinant of finite chart points. For distinct finite labels i,j,k, directly applying the homogeneous determinant identity gives

  chi(H0,H3,i) = s_i,
  chi(H0,i,j) = s_i s_j sign(u_i−u_j),
  chi(H3,i,j) = −s_i s_j sign(v_i−v_j),
  chi(i,j,k) = −s_i s_j s_k sign det((u_i,v_i),(u_j,v_j),(u_k,v_k)).

All formulas use the displayed argument order, with the usual alternation for other orders. Both gate images represent the specified homogeneous signs, not unidentified antipodal points. Consequently an exact real realization of a given labeled sign table with distinguished distinct gates is equivalent to finite chart coordinates having the prescribed s_i(u_i+v_i)>0, prescribed total orders on all finite labels for u and v as extracted from the second and third identities, and prescribed strictly signed finite triple determinants in the fourth identity. The inverse above reconstructs the exact original orientation signs and all points are finite and in general position. In particular the constraints involving one or both gates can be treated as linear order and side inequalities instead of arbitrary nonlinear determinant constraints. This equivalence also covers restrictions deleting some other outer labels while keeping both gates.

## 3. Monotone inner stock and a single side cut

For any increasing or decreasing comparison of two interior labels, the requirement that the pair line strictly separates H0,H3 is exactly that their two gate orientation signs are opposite. By §2 this is equivalent to

  (u_i−u_j)(v_i−v_j)>0.

Thus all distinct inner labels are a strictly increasing chain in both coordinates, with the same u and v total order. This equivalence is actual geometry, not merely an abstract signotope implication. In this common increasing order their u+v sums are strictly increasing. Therefore the negative-side original labels precede all positive-side labels: there is a single cut, possibly empty at either end. In each side block the original forward sign order from H0 (requiring chi(H0,i,j)>0 between every forward pair) is decreasing u. Across side blocks every negative-side label comes before every positive-side label in forward order. This precisely relates the monotone projective order to the original forward order, including stocks crossing the gate line. We do not assume the two orders are globally identical or reverse one another: there may be two nonempty blocks.

## 4. Exact transformed outer-hull interior cells

Suppose H0,...,H5 are strictly convex in counterclockwise order, with distinct other hull vertices H1,H2 on the negative side of line H0H3 and H4,H5 on the positive side (strictness follows from convexity). Use the same chart for these four finite outer points. For an interior candidate p with s_p=s, the four outer-edge halfplane conditions adjacent to the two gates become

  s (u_p−u_H1)>0,  s (u_p−u_H5)>0,
  s (v_p−v_H2)>0,  s (v_p−v_H4)>0.

Indeed chi(H0,H1,p)>0 gives the first inequality, chi(H5,H0,p)>0 the second, chi(H2,H3,p)>0 the third and chi(H3,H4,p)>0 the fourth, by the sign identities. The remaining outer edges H1H2 and H4H5 yield

  −s det(C_H1,C_H2,C_p)>0,   −s det(C_H4,C_H5,C_p)>0,

where C_i=(u_i,v_i). Together with s(u_p+v_p)>0 these are exactly the six original strict outer hull edge tests plus the side condition. Since the old outer hexagon is itself assumed strictly convex, they are sufficient as well as necessary for p to belong to its strict interior. Conversely, in constructing a sign realization via the chart, one must additionally ensure the six original outer labels form that convex cyclic hull; the identities give those hull sign checks as well. We do not claim arbitrary choices of four finite anchors automatically have convex original hull.

Hence the complete inner stock lies in two disjoint convex chart cells: the negative side is southwest of both u and both v thresholds, in the designated two outer-line halfplanes and u+v<0; the positive side is symmetrically northeast with reversed halfplanes and u+v>0. Both cells are intersections of finitely many strict affine halfplanes. This reduces all gate/hull tests except the fixed outer convexity to linear conditions in the new inner chart coordinates. Pair-mask constraints with the other four outer labels and inner triples are still actual finite determinant inequalities. A mixed-side subset's original convexity cannot be read as ordinary convexity in the transformed affine chart without its sign reorientation. In particular these formulas do not by themselves prove the ES7 upper bound or imply a hierarchy decomposition.

## 5. Exact controls

The packet contains 56 actual integer-coordinate GP stocks from the preceding verified 32-point opposite-gate construction and actual proper-deletion realizations of the 5-,6-,7-inner physical obstruction hierarchy, retaining both gates. It uses no abstract nonrealizable full-stock coordinates. Independent standard-library verify.py evaluates the chart coordinates as exact rational numbers, both inverse identities, all finite and gate orientation sign formulas, equality of both inner total orders and side cut, original forward order, and all six transformed halfplane constraints when the six hull labels are retained.

The results are 542 inverse point checks, 5,164 pair/gate determinant sign checks, 9,404 finite triple signs, 542 opposite-gate line sign checks, 1,070 inner pair-order checks, and 1,332 outer cell conditions across 38 full-hull stocks (56 total). The exact coordinate identity proof is independent of the finite tests. Negative numerical attempts to realize other abstract restrictions in this chart are not part of the theorem.

Relevant preceding actual geometry and coordinate sources remain individually frozen: complete quartet compiler 0761e7ebca17723e8b04863ec976e8c15757df71ae8f16b71ae238f92f86cf62 (actual 32), five-inner minor packet 7d03753f762d3cdf568f5e693d4208c37eb02f9cc8a94111fc896513b62a943c, six-inner deaab2119ad61532644bf6c0cc7029356524a36167089127ff4b61e28c7f6282, seven-inner 3d14b60c9a760582f8de5ba8bd1160e9f84df24e98fa3c16a46c18edf145dd47. The new packet is self-contained for the exact formula and actual integer controls.
