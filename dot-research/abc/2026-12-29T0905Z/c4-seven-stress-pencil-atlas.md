# Radical-axis obstruction for nested cyclic triangles: one entire class-29 stress regime disappears

This is a genuine geometry obstruction beyond the force-cone incidence screen. It excludes the uniform six-loaded-face stress regime of type 29 and its mirror 28, leaving just the three cyclic mixed regimes. Across all 31 atlas classes the surviving nondegenerate-minimizer incidence assignments drop from 101 to 99. It is not a numerical global bound or a complete exclusion of class 29.

## A universal nested-pencil lemma

Let A_0,A_1,A_2 be a strictly convex triangle, and O,a_0,a_1,a_2 all strictly inside the triangle, with no zero orientation in the following signs. Suppose the three oriented quantities

    det(a_i−O, A_i−O), i=0,1,2,

have the same strict sign. Then the three lines A_i a_i cannot be concurrent or all parallel.

Proof: If they concur at T, write a_i=A_i+lambda_i(T−A_i), lambda_i nonzero. For a shared outer edge A_iA_j, both a_i and a_j lie strictly on the interior side. Taking determinants against its direction shows lambda_i and lambda_j have the same sign, because both multiply the same nonzero oriented displacement of T relative to that edge. Thus the three lambda_i have one sign. With origin O,

    det(a_i,A_i)=lambda_i det(T,A_i).

Consequently all det(T,A_i) would have the same strict sign. However O lies inside the outer triangle, so some positive weights have sum w_i A_i=0. Their positive linear combination gives sum w_i det(T,A_i)=0, contradiction. If all lines parallel, instead write a_i=A_i+lambda_i v for a fixed nonzero direction v. The same shared-edge sign argument forces all lambda_i to have one sign and the same positive combination gives the contradiction with det(v,A_i). No assumption about how close a_i is to A_i, the position of T, or the order of the points along the lines is needed.

## Radical axes meet (or share projective infinity)

Three distinct empty circumellipses in the same metric become ordinary circles under one affine normalization. Their power differences are affine linear, and the sum of the three cyclic differences is identically zero. Thus the three radical axes are concurrent or all parallel (if the normals are dependent; coincident axes are also covered by the common-line case). When each pair shares two distinct sites, its radical axis is exactly the affine line joining those two sites. If the three shared pairs are disjoint, no two such lines can coincide in strict general position. The nested-pencil lemma therefore rules out any such trio of active same-metric faces with the indicated cyclic orientation pattern of the six shared sites about the seventh.

## Application to the hard remaining type 29

Use its atlas representative labels: outer vertices A=0,B=4,C=6, inner vertices a=1,b=3,c=5 and O=2. All four interior sites are strictly inside the outer triangle and the orientations det(a−O,A−O), det(b−O,B−O), det(c−O,C−O) have the same strict sign. This is an exact oriented-triple check.

The signed/cone atlas previously gives four candidate owner regimes of this type, each requiring all six empty convex quadrilaterals as loaded faces, three per metric. The uniform regime (mask 1 in the canonical replay coloring) puts the three annular faces

    {0,1,3,4}, {3,4,5,6}, {0,1,5,6}

in one metric. Their pairwise shared edges are {3,4}, {5,6}, {0,1} respectively. Thus their radical axes are precisely the lines B b, C c, A a. These must form a pencil, contradicting the nested-pencil lemma. So this uniform regime and its mirrored counterpart (type 28, mask 3) cannot occur at a nondegenerate extremal stress-support configuration, irrespective of the value of g>1. The other three regimes remain undecided, and their six-face equations may be used in further physical geometry analysis.

## Complete finite update and replay

Apply the nested-pencil lemma to every triple of same-metric loaded faces in each of the already certified 101 incidence candidates from `c4-seven-stress-signed-cone-atlas.md`. If their pairwise shared pairs each have size two and are disjoint, the six shared vertices have eight possible outer/inner endpoint assignments. Check each assignment by the exact orientation signs: the three designated inner sites and the seventh site must be strictly inside the three designated outer sites' triangle, and the three orientations about the seventh site must have one strict sign. A successful obstruction makes that incidence assignment impossible.

The exact replay finds exactly two newly excluded candidates (the uniform regime of 29 and its mirror 28); all other previously open candidates still pass this additional necessary test. Totals now:

    99 remaining incidence candidates across the 31 oriented classes,
    34 with five loaded faces, 57 with six, 8 with seven.

The earlier eight classes having no possible nondegenerate stress core are unchanged. Every surviving type-29 or type-28 candidate has six loaded faces (three mixed owner patterns). These are not certificates of physical realizability.

Run `node c4-seven-stress-pencil-atlas-replay.js` for full incidence regeneration with this last condition. Independently, `python3 c4-seven-stress-pencil-atlas-audit.py` directly checks all 101 prior candidates against the triple-pencil obstruction and prints the two exact eliminated face masks and the outer-inner/seventh point witnesses. Both use only integer orientation arithmetic and the prior validated atlas representative data, with no numerical tangent or metric solving. The result is relevant only to possible nondegenerate minimizing stress configurations; it does not exclude all realizations of the uniform order-coloring in a nonextremal setting or all collision possibilities.
