# Bicolor bipolar S² depth: a robust counterexample to a proposed shallow-monochrome exclusion principle

The following natural possible completion of a higher-order two-surface C5 argument is false:

  If a simple arrangement of oriented great circles on S² has two colors,
  each color individually admits a common all-positive direction,
  and all intersections of two same-color circles have depth above r,
  then the cumulative Euler characteristic of the full depth sublevel sets
  through r is at most r+1.

We give an explicit counterexample already through depth 2, and it has no monochrome circle vertex up to ANY individually prescribed fixed cutoff R≥2. Moreover the comparison arrangement is the actual owner-pair bisector arrangement of points on two fixed parallel Euclidean planes. It persists in arbitrarily close GP perturbations, including the carefully chosen all-subset-apex perturbations of the preceding package. Thus additional global counting or geometry is necessary; this is not a counterexample to an aggregate b_k bound by itself.

## 1. Affine oriented halfplanes

Take two colors A (nearly vertical) and B (nearly horizontal). Their core good strict halfplanes are

  A: x<−1,      x+y/100>1,
  B: y<−1,      y+x/100>1.

For each color add G=R+1 nearly parallel guards on EACH side of its coordinate, with positive thresholds very close to 3. More explicitly, for j=1,...,G choose s_j=j/(10^6 G²) and thresholds t_j near 3+j/(100G); choose independent tiny rational threshold variations of magnitude at most 1/(10^6 G²) (or smaller) to avoid any three line boundaries concurrent. Add A inequalities x+s_j y<t_j and −x+s_j y<t'_j, and B inequalities y+s_j x<u_j and −y+s_j x<u'_j. All line directions within each color are distinct (negative-coordinate inequalities are multiplied by −1 when writing their boundary lines as x+s y=t or y+s x=t). The threshold variations are small enough that all same-side pairwise intersections remain far away. The four core lines are already simple, so the final guard choices can avoid the finitely many forbidden exact equalities.

Each color has a strict all-good point: A anchor a=(-2,400), B anchor b=(400,-2). All guard slopes are at most 10^-6, so these anchors satisfy both core and all guard inequalities of their respective color with positive margin.

Any point satisfying all but at most R guards must satisfy a guard from each of the four box sides, since there are G=R+1 guards per side. In particular if M=max(|x|,|y|), the four inequalities imply M≤3.02+10^-6M<4. In this box the A core pair is incompatible (x<−1 and x+y/100>1), and the B core pair is incompatible. At depth≤2 at least one A-core and one B-core constraint must therefore be violated. The entire core system is infeasible anywhere, since the A pair together force y>200, contradicting B's y<−1.

Every one of the four corner points (±2,±2) satisfies all guards and exactly one constraint of each core pair. Thus U_0,U_1 are empty, and U_2 has exactly four nonempty disjoint convex components, with the four minimal deletion patterns selecting one A core and one B core. Each region is an intersection of the retained halfplanes; different patterns cannot overlap, because their intersection would satisfy all of one incompatible core pair. The gaps between the regions are strict and positive in the bounding box. These conclusions hold using closed good halfplanes as well, so there is no boundary convention issue for the Euler characteristic: χ(U_0)=χ(U_1)=0 and χ(U_2)=4.

## 2. No shallow same-color vertex, including the opposite projective hemisphere

Any intersection of two A boundary lines lies at |y|>100. To see this, the two A core lines meet at y=200; every A core-guard pair has threshold difference≥1.9 and slope difference≤0.010001, hence |y|>180; opposite-side guard pairs differ in thresholds by nearly 6 while their slopes are tiny; and same-side distinct guards have threshold gap≥1/(100G)−2/(10^6G²), vastly larger than their slope difference. Thus all A intersections lie far in y. At such a point |x|≤3.02+0.01|y| from its A-line equation. Therefore all B guards on one horizontal side are violated, and all on the opposite side are strictly satisfied. The same reasoning interchanging x,y applies to all B-line intersections.

Homogenize an affine strict halfplane ax+by<t to normal vector (-a,-b,t); its good hemisphere consists of directions (x,y,z) with positive dot product. At a forward affine line intersection (z=1), there are at least G>R strictly negative comparisons and at least G>R strictly positive comparisons. Its antipodal great-circle intersection has these counts reversed. Thus every same-color spherical vertex has depth>R in BOTH orientations.

There is also no low-depth region hidden in the opposite affine hemisphere or at infinity. At any forward (x,y), at least G guard inequalities are strictly satisfied: use the coordinate of largest absolute value, and choose the guard side whose normal along that coordinate has the opposite sign. Its left side is at most −M+10^-6M≤0 while its threshold exceeds 2.99. Therefore the antipodal direction has at least G negative signs. At infinity z=0, the same maximum-coordinate argument shows both a full guard side satisfied and a full opposite guard side violated, so both orientations have depth≥G. Hence full spherical U_0,U_1,U_2 coincide with those described in the forward bounded affine chart. The cumulative Euler characteristic through depth2 is 4>3, despite both colors' individual bipolarity and the arbitrary cutoff on monochrome intersections. Genericity gives a simple arrangement: every three homogeneous normals are independent, by avoiding the finitely many affine concurrency conditions and parallel boundaries.

## 3. Actual physical realization on two parallel planes

Place owners a_0=(−2,400,0) and b_0=(400,−2,1), one in each fixed plane z=0 and z=1. Their common center-bisector plane is a graph over projected (x,y), since the coefficient of the sphere-center z in their equality is nonzero.

For a desired affine inequality N·x<t strictly satisfied by its color anchor A in the projected plane, reflect A across the line N·x=t. Set

  P=A + [2(t−N·A)/||N||²] N,

and place this label on the same z-plane as its owner. The strict inequality that P is farther from the projected center than A is exactly the requested oriented inequality, by expanding squared distances. Since both labels are in the same z-plane, the full 3D comparison is identical. Thus every one of the sixteen-or-more desired colored comparisons is realized by an actual rational group point; all labels distinct (each reflection determines its unique bisector, cross-color points lie on distinct planes). The two owners' tied sphere radius is their common physical distance to the center. Every low-depth deletion pattern in the comparison arrangement is therefore an actual physical strict empty-contact pair after deleting its two violated labels.

The original bisector arrangement is simple even though its point groups are coplanar. All determinants specifying this finite oriented arrangement are nonzero and the color-anchor/all robust sign properties have margins. Consequently arbitrarily small generic rational perturbations of the full point stock retain the same arrangement sign structure (projectively, compare the actual projected comparison normals). In particular one may choose the all-subset-apex-star perturbations established earlier, or the alternating inward/outward perturbation if needed, small enough to preserve this finite arrangement. This last statement is an existential application of the earlier arbitrary-small-perturbation lemma, not a claim that every particular random perturbation has the all-subset star property.

## 4. Exact independent spherical and physical replay

The replay constructs rational oriented normals with R=2,3,5 and checks all exact same-color vertex depths from signed 3×3 determinants in both orientations. It enumerates all positive-dependence four-circuits of the homogeneous 3D normal list. These characterize infeasibility of strict spherical hemisphere intersection (Gordan/convex separation: absence of a nonzero nonnegative dependence is equivalent to a common strictly positive functional; in the simple configuration any minimal positive dependence has four normals). Independently exact strict two-dimensional Fourier-Motzkin feasibility is evaluated in both forward and reverse affine charts, and agrees for every deletion set through depth2. No reverse feasible pattern exists. The nerve Euler calculation groups intersections by common deletion set and gives exactly [0,0,4]; in particular all four depth2 regions are disjoint. These are exact rational algebra tests, not numerical rendering.

The three normal arrangements have 16,20,28 comparison lines; actual minimum depth of any monochrome spherical vertex is 4,5,7 respectively (strictly beyond prescribed 2,3,5). Their all-good anchor directions were explicitly tested. In the first two controls the actual physical reflected stocks on the two planes are constructed, and perturbed by independent tiny rational coordinate variations to certify full affine and sphere GP. The original and perturbed actual owner bisector arrangements are independently re-projected and both exhibit the same precise [0,0,4] Euler values and monochrome minimum depths 4,5. The GP determinants number 3060+7315 affine and 8568+26334 sphere; all feasible depth2 sets also receive explicit rational actual tied ball centers and strict physical outsider power checks. The complete literal normal and point arrays and replay are provided.

This defeats a local per-pair topological inference even under the exact two-plane origin and color-specific bipolarity. It leaves completely open the possibility that such pairs have a global subquadratic bound in certain configurations (and the already proved higher-order b4 physical lower families show some stronger aggregate conjectures are false).
