# GF3 affine A1/A2 reflection groups, chamber rank pins, and exact orbit weights

Scope: extension of the independently audited actual GF3 affine rank-one reflection chamber. Noncommuting overlapping reflections form a rigid finite product of A1/A2 classes even in characteristic three, without invariant-complement averaging. Lex chamber pins give an exact existence-preserving affine rank reduction and one-pass orbit counting. Fixed abstract controls only, no raw data or generic small residual assumption. Independent C3 and B4 conceptual FULL PASS.

## 1. Reflection-group support theorem in characteristic three

Use the verified actual affine chart y=a+K phi over GF3 with actual Ay=1 and independent phase columns. Let Q be the full space of affine functions on this phase chart. Actual material readouts plus unit 1 span Q. An acquired rank-one reflection R(phi)=phi−2v f(phi), with f nonconstant affine, l_f(v)=1, preserves each actual row's affine readout multiset. Its pullback R* on affine functions acts

    R* g = g−2 l_g(v) f.

It fixes unit and sends f to −f. A moved row has one unique distinct swapped pair and a fixed third function: the prior synthesis proved that an actual row cannot have all three functions in one coset modulo span(f) (their sum would be a multiple of f rather than 1). For fixed f the reflection is unique if it exists, since every actual material normal evaluation n_i(v) is prescribed by the exact row coset fixed/swap conditions and the normals span the phase dual. Directions differing by nonzero scalar represent the same reflection.

Suppose two DISTINCT acquired reflections R_f,R_g share a moved row. They cannot have the same swapped pair there, as that would give f,g proportional and uniqueness. Therefore on that row they are distinct transpositions of three distinct affine readouts y_1,y_2,y_3. Their directions f,g are independent affine functions: two different pair differences proportional would put all three functions in one coset modulo that nonconstant direction, impossible by row sum1. More explicitly in characteristic three for differences sharing y_1, (y_1−y_2)+(y_1−y_3)=-1, so their independent span includes unit. Let U=span(f,g), the two-dimensional row difference space.

Write T=R_f*R_g*. It acts on this row by a three-cycle, so T³ fixes U. On the quotient Q/U each reflection is identity, hence so is T. Therefore

    T³=I+N,   image N contained in U,   N|U=0,   N²=0.

Crucially, characteristic-three nilpotent cancellation is still valid here: T permutes the affine readout multiset of EVERY actual row. On a three-slot multiset each permutation has order dividing six, so T^6 fixes all actual readouts, and fixes unit. They span Q, hence T^6=I on Q. But (I+N)^2=I+2N, and 2 is invertible in GF3. Thus N=0, T³=I exactly. This argument also simplifies the earlier real proof; it avoids an invalid appeal to characteristic-zero absence of nontrivial finite unipotents in characteristic three.

A row moved by exactly one of the two reflections would see T as a transposition and T³ as that same transposition, contradiction. Hence the moved-row supports of overlapping DISTINCT reflections are equal. Their actions on every common moved row must be different transpositions, again by the same-pair uniqueness.

Conjugation R_f R_g R_f is another rank-one affine reflection: under affine conjugation the direction and vector transform naturally, the normalization l(v)=1 is unchanged, and the preserved row multiset property is closed under compositions. On a common moved row it is the third transposition, distinct from both. Its support is the same, by the overlap result. For a fixed moved row there are only three possible swapped pairs, and no two distinct reflections can have the same pair. Thus any equal-support class consists either of one reflection (A1) or exactly three (A2). The subgroup generated in an A2 class has two involutions with product order3, and its restriction to any moved row is the full S3. The standard six-element presentation can be verified by alternating reduction of words in two involutions and their product of order3, so the restriction is faithful and this subgroup is exactly S3. A1 is order2.

Distinct support classes are disjoint. A reflection in one class fixes every affine readout of a row moved by another class, hence fixes the latter's direction f, proportional to a swapped pair difference. From R_g* f=f−2 l_f(v_g) g=f follows l_f(v_g)=0, and symmetrically l_g(v_f)=0. Consequently rank-one affine formulas commute across classes. The product of class subgroups is direct: restriction to any moved row ignores all other classes and is faithful for its own class, so a globally identity product has every class element identity. The full generated reflection group is exactly a direct product of A1/Z2 and A2/S3 factors. There is no asserted generic coverage of all actual rows or a restriction on group size absent this structure.

The complete reflection acquisition is from the preceding GF3 chamber proof; this structural decomposition is mechanical by actual moved-row support hashing. No exponential group enumeration needed.

## 2. Lex chamber implies independent actual affine pins of rank at least a+2b

Let a=#A1 classes, b=#A2 classes. As previously shown, fixed actual-ID lex maximality of a true target in the verified affine chart simultaneously implies all acquired reflection chamber conditions f in {0,c_R}. For each swapped pair in a row, one of its two selected-role orientations is excluded; if the third role selected both swapped values zero. Thus the forbidden selected role's actual material bit is zero at the chamber target. One can add these as AFFINE equations on original actual material coordinates rather than merely remove row modes. This preserves existence, not all true targets.

Every A2 moved row sees all three transpositions, excluding at least one member of each pair of distinct role choices. Hence at most one local mode survives. If no mode survives, no exact target. Otherwise the surviving chosen role sets all three actual row bits, giving affine pins.

These pins have a quantitative joint rank lower bound, even though the S3 representation over GF3 may not admit the real invariant-complement averaging construction.

For an A1 class choose any moved row and its chamber-deleted role material i. That actual normal n_i evaluates nonzero on the reflection vector v_f because it is one of the swapped partners (the swap formula gives +/-c/2!=0). It evaluates zero on every reflection vector from other classes, since those fix the actual readouts in this row.

For an A2 class choose a representative moved row and name its three distinct readouts y_1,y_2,y_3. Normalize two reflection directions f=y_1−y_2 and g=y_1−y_3 (rescaling v inversely preserves reflection). Their exact swap equations give the following matrix of homogeneous normal evaluations:

    [ n_1(v_f)   n_1(v_g) ]   [  1/2  1/2 ]
    [ n_2(v_f)   n_2(v_g) ] = [ -1/2   0  ].

Its determinant is 1/4!=0 in GF3. Thus the first two readout normals are independent and the reflection vectors v_f,v_g themselves are independent. All these readouts evaluate zero on reflection vectors from other support classes, because all other classes fix this actual row. Pin y_1,y_2 to the unique chamber-selected row role values. Combining one equation from each A1 and two from each A2, their evaluations on the chosen class reflection vectors give a block-diagonal matrix with nonsingular blocks. Hence the affine pin equations have rank at least a+2b on the current chart, independent of other pins collected.

If consistent, the chamber-affine chart therefore has dimension at most

    d_res <= d−a−2b.

A true YES survives by the lex chamber. Enumerate its residual 3^d_res phase points and check every original actual material bit and row if needed, giving deterministic 3^{d-a-2b} times polynomial exact decision on this measured chart/structure. In particular measured residual O(log N) gives polynomial, O(log² N) QP. Unlike the previous real invariant-space theorem, no linear complement of an A2 action is assumed; over GF3 the representation can be nonsemisimple and averaging by group order is invalid. The rank proof uses actual affine readout pins only.

One can iterate: apply every acquired chamber bit pin, rechart, recompute any target-necessary affine closure relative to this existence-preserving scope, reacquire reflection banks. Each nontrivial reflection supplies at least one genuinely nonconstant swapped readout (a constant affine function cannot be changed by pullback), hence a strict rank drop upon pinning a forbidden role. At most d strict rounds. No generic favorable terminal dimension or eventual full row coverage. Counting all ORIGINAL targets requires separate orbit handling below and must not silently treat later canonical pins as all-target-safe.

## 3. Exact one-pass orbit weights

A1 reflection fixes an actual target phase precisely when f(phi)=0; otherwise moves a readout, since its v is nonzero and actual normals span. Its orbit has size 1 or 2.

In an A2 class, choose a representative moved row with three distinct functions. Every true target selects one role. On this row S3 acts transitively on roles. The swap of the TWO unselected roles has pair difference f(phi)=0 and therefore fixes the entire phase, not merely the row. The stabilizer thus contains the order-two subgroup exchanging those unselected roles, and cannot be larger because it must fix the selected role. Its orbit size is exactly three. For any two different target orbit points in this class there is a reflection sending one to the other: choose the transposition of their selected roles in the representative row; there is only one orbit point with each role by the orbit-size argument.

Distinct support classes also have disjoint MOVED actual MATERIAL ID sets. If an actual material readout is moved by one reflection, every owner row containing that readout must be moved (otherwise its function would be fixed there). Therefore a material moved by two classes would force overlapping moved-row supports. The direct product of class actions consequently has independent bit-block support on actual words, and its stabilizers factor. A global target orbit has size

    3^b · 2^{a_active},

where a_active is the number of A1 classes whose f value is nonzero on that target. This activity is constant within the orbit (A1 reflection changes f sign, other classes fix that direction).

The simultaneous chamber constraints select EXACTLY one lexicographic maximum per such orbit. Existence: the lex-max member of each finite orbit satisfies every acquired reflection comparison. Conversely, a chamber-satisfying target cannot improve lexicographically under any individual reflection (the condition was derived from its earliest moved material; when f=0 it is fixed, otherwise the allowed f forces that bit to be1). In A1 this is the local orbit maximum. In A2 every other orbit point reachable by one appropriate transposition, hence it is likewise the local orbit maximum. Disjoint moved material sets imply choosing each class's local lex maximum simultaneously gives the global orbit lex maximum (any different class choice fails at that class's first differing material; take earliest among all changed classes). Uniqueness follows from finiteness and total lex order.

Thus if the one-pass canonical chart contains exactly the chamber representatives and is exhaustively enumerated, sum the displayed orbit weight over all verified canonical targets to count every original true target exactly. One may include additional target-necessary cuts within the canonical scope, but not other existence-only symmetry deletions without tracking their orbits. The affine bit pins implementing chamber here are exactly equivalent on true targets to all acquired reflection inequalities: each required f sign is read from any one swapped row pair, and its forbidden selected role being zero is precisely that constraint. Adding the A2 uniquely surviving role pins does not further restrict the chamber. Thus one-pass residual affine enumeration with actual exact verification retains exactly those orbit representatives. For iterative new-chart symmetry rounds the weights can vary across new orbits; do not multiply naively or claim full counting without additional accounting. Main algorithm is exact existence.

## 4. Fixed exact Latin9 cross-field synergy and prior bipartite control

The earlier GF3 reflection acquisition on the initial Latin9 row/column/slope-one triple chart found no useful reflection, despite three exact targets and GF3 phase dimension3. Here an exact degree-two Booleanity affine cancellation FIRST changes that chart:

In its Gaussian coordinate order the nine material f_i=y_i²−y_i homogeneous coefficient bank has rank6. Carrying affine coefficients through the exact homogeneous kernel gives vectors [0,1,2,0], [0,2,1,0], [0,0,0,0] (constant first, then three phase coords). Their affine rank is one. Impose the carried cut target-safely; new phase dimension2. On the resulting chart the nine actual readouts, in material order, are

    u, v, w, v, w, u, w, u, v,
    u=phi_1, v=phi_2, w=1+2phi_1+2phi_2.

Every original row has exactly the affine function multiset {u,v,w}. All three pair swaps are valid rank-one affine reflections (their normalizations verified by the synthesis). They form one A2 class moving all nine actual rows. Its unique lex-max corner sets the first material's u=1 and v=w=0. Rank-two chamber pins give residual dimension0; one exact canonical word, orbit weight3, recovering all three true targets. Initial reflection-negative chart versus Booleanity-closed reflection-positive chart is a strict measured interaction of two closure methods, not an empirical universal claim.

The earlier connected cubic bipartite12 chart has dimension5, four disjoint A1 private swaps, 17 exact targets. Four independent chamber pins reduce dimension to1 and leave the two verified canonical words (all private pairs inactive or all active). Weights 1 and 2^4=16 recover 17. These fixed abstract controls use exact rational/GF3 arithmetic and actual rows, shortgirth only. No raw data accessed or claimed highgirth reduction.

Independent C3 and B4 conceptual FULL PASS of T^6 cancellation, A1/A2 support decomposition, block-diagonal chamber pin rank and one-pass orbit weights. Parent approved freeze. This is another exact measured symmetry route, not a generic small residual rank theorem.