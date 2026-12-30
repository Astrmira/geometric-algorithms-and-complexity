# Sharp restricted leading coefficient 1/2 on any two distinct fixed planes/spheres

This strengthens the two-plane theorem to any two fixed surfaces of the following elementary types: affine planes and positive-radius Euclidean sphere surfaces in R³. Let S_1,S_2 be two such surfaces (fixed independently of n), and suppose P has a labeled partition P=P_1∪P_2 with |P_1|=m, |P_2|=l, P_i⊂S_i. Then

  b3(P) ≤ 2ml+38n,  n=m+l≥5.

If S_1 and S_2 are distinct, then for every m,l≥2, there are such stocks with at least 2ml−4 true exact-three ball traces. Thus for the class on any particular two DIFFERENT fixed plane/sphere surfaces, allowing all partitions, the leading coefficient is exactly 1/2. The upper also applies if the surfaces coincide, but the sharp lower is not claimed in that single-surface case. The surfaces need not be disjoint; transverse and tangent intersections, nested and concentric distinct spheres, and planes tangent to or through centers of spheres are all covered.

This is unconditional ordinary geometry. It does not rely on external (P), settle H(16,3), or assert the sharp unrestricted coefficient.

## Upper proof

The two-apex sparse-subgroup perturbation lemma of the preceding package applies verbatim to an originally cospherical group: it is already on an exact sphere, so skip the approximation from a planar set to a huge spherical cap, instead make arbitrarily small independent changes on the sphere to reach affine GP while all vertices remain extreme. The same two hierarchical radial inward moves and tiny final GP perturbation preserve the star triangulations of the full group and every one-label deletion. Thus the same 4g full-pair and 8g union-pair bounds apply to either type of group, independently of the other surface.

Every original strict trace survives a sufficiently tiny simultaneous perturbation of both groups. For the perturbed full GP stock, the previous proof gives m0≥binom(m,2)+binom(l,2)−8n and same-group actual-edge high marking |H|≤4n with no all-low finite core triangle. The unconditional s≤A+6|H| yields s≤24n. The exact established b3 identity then gives b3≤2ml+38n as before.

## Lower: desired intervals and a uniform positive score threshold

For m,l≥2, if two groups are each assigned a linear order, the total number of triples that are a union of two consecutive intervals (including an empty interval) is

  (m−1)l + m(l−1)+(m−2)+(l−2)=2ml−4.

We realize all such triples on the two fixed surfaces with ordinary balls. The following elementary arc selection will be used repeatedly.

Take angles θ_i with t_i=tan(θ_i/2) strictly increasing in [ε,1.5ε], where ε>0 can be arbitrarily small. The corresponding circle coordinates s_i=2t_i/(1+t_i²), c_i=(1−t_i²)/(1+t_i²) are positive for sufficiently small ε. For any nonempty consecutive index interval from i to j, choose h=(s_i+s_j)/(c_i+c_j). Then h=tan((θ_i+θ_j)/2), and the score f_k=h s_k+c_k is a positive multiple of cos(θ_k−(θ_i+θ_j)/2). Every desired label has strictly higher score than each undesired label (endpoints of the interval tie, but there is a strict gap to the outside). Choose threshold u strictly between the smallest included and largest excluded scores. If all labels are included choose 1<u<min f_k. For an empty interval choose h=s_1/c_1 and u>max f_k, arbitrarily close to it.

In fact every score satisfies f_k>1: because tanθ_min≥2ε and t_max<1.5ε, the chosen h≥tanθ_min>t_k, and f_k−1=2t_k(h−t_k)/(1+t_k²)>0. Thus all these thresholds may be chosen u>1, and u tends uniformly to 1 as ε→0, with h→0. Uniformity here can also be seen directly from these explicit formulas (choose mid-thresholds, and for the empty interval add ε²). This positive side of 1 is important for tangency. With rational ε, t_i and thresholds all these circle data and h,u are rational.

For two distinct planes, choose a pair of orthogonal skew straight lines, one in each plane: if parallel choose arbitrary perpendicular directions in the parallel planes; if intersecting, take a line parallel to the intersection line but off the other plane in the first, and a line perpendicular to that direction in the second. The lines then cannot meet. After rigid motion they are (x,0,0) and (0,y,d) for d>0. The two independent interval length equations of the preceding two-plane proof work with d in place of 1, so the desired 2ml−4 triples all occur.

## Lower: two spheres

Choose coordinates with the first center O_A=(0,0,0), radius a>0, and second center O_B=(0,0,D), radius b>0. The signs of D and choice of polar directions will be specified in cases. Put first arc A_i=(a s_i,0,a c_i). On the second sphere use either B_j=(0,b s'_j,D−b c'_j) (facing arcs) or B_j=(0,b s'_j,D+b c'_j) (same-side arcs). All sample labels are distinct, even if the spheres meet, because A has x>0,y=0 while B has x=0,y>0.

### Facing case, neither contains the other in its closed ball

Here choose D>0 with D>|a−b|. Let desired intervals have scores h_A,sin/cos threshold u and h_B threshold v as above. Take ball center

  C=(z h_A, (D−z) h_B, z), 
  z=[D²+b²−a²−2Dbv]/[2(D−au−bv)].

When D≠a+b, the denominator is nonzero near u=v=1. At u=v=1, z=(D+a−b)/2 is strictly between 0 and D by D>|a−b|. Thus taking the arcs small enough ensures 0<z<D for every selected interval pair. This handles disjoint and transversely intersecting spheres.

When D=a+b (external tangency) the same formula simplifies to

  z=D b(v−1)/[a(u−1)+b(v−1)],

strictly between 0,D because u,v>1. This covers tangent spheres without a limiting argument.

Set R²=||C||²+a²−2azu, which is also ||C−O_B||²+b²−2b(D−z)v by the equation defining z. The actual squared distance minus R² equals

  2az (u−h_A s_i−c_i)                     at A_i,
  2b(D−z) (v−h_B s'_j−c'_j)              at B_j.

The multiplying factors are strictly positive, giving exactly the desired intervals with strict power margins. At least one desired point exists (three total), so R²>0.

### Nested, internally tangent, or concentric distinct spheres

Relabel so a≥b and a≥b+d where d is center distance. Since the spheres are distinct, either d>0 or a>b. Orient the z axis away from the second center, making D=−d≤0, and use the same-side (north) arcs on both. For interval scores choose ball center

  C=(z h_A, (z−D) h_B, z),
  z=[D²+b²−a²+2Dbv]/[2(D−au+bv)].

At u=v=1 the denominator is nonzero: D−a+b=−d−a+b<0 by the assumed distinct nested spheres. The limiting z=(D+a+b)/2≥b>0 when a≥b+d. Also z−D>0. Taking arcs small enough preserves both inequalities. Define R²=||C||²+a²−2azu; by the z equation this equals ||C−O_B||²+b²−2b(z−D)v. The two powers are 2az times the first score deficit and 2b(z−D) times the second. Both multiplying factors are positive, giving all intended interval pairs as before. In particular no exceptional proof gap occurs at internal tangency, and D=0 with a>b works directly. Identical spheres are excluded from the lower claim.

## Lower: one plane and one sphere

Put the plane at z=0, and sphere center O_B=(0,0,D), D≥0, radius b>0. The plane group A_i=(x_i,0,0) has distinct increasing x_i in [ε,1.5ε]. For any nonempty interval, choose x its endpoint midpoint and t_A strictly between the largest included squared distance (x_i−x)² and smallest excluded squared distance. For an all-label interval choose t_A equal to that largest squared distance plus ε²/8. For the empty interval choose x=ε,t_A=−ε². All cases have x²>t_A, since any in- or out-of-interval distances at this x are at most (ε/2)² for nonempty intervals, and x≥ε. More explicitly a nonempty not-all interval admits a midpoint threshold at most ε²/4, and the all-label threshold at most 3ε²/8. In all cases x→0 and t_A→0 as ε→0.

Use the sphere's south arc B_j=(0,b s'_j,D−b c'_j), with desired interval score h_B and v>1 as above. Take

  z=[x²+D²+b²−2bDv−t_A]/[2(D−bv)],
  C=(x,(D−z)h_B,z),  R²=t_A+[(D−z)h_B]²+z².

For D≠b, the denominator remains nonzero as ε→0 and z→(D−b)/2<D. This holds for a disjoint plane/sphere, transverse intersection, and D=0 (plane through center). For D=b (tangent plane) the expression gives

  z=b−(x²−t_A)/[2b(v−1)] < b=D,

and the denominator is nonzero because v>1. Thus in every case the radius formula agrees with ||C−O_B||²+b²−2b(D−z)v by the defining z equation, and D−z>0. The actual powers are

  (x_i−x)²−t_A                           at A_i,
  2b(D−z) (v−h_B s'_j−c'_j)              at B_j.

These are negative exactly on the intended intervals and positive elsewhere. At least one negative power ensures R²>0. The two groups are distinct because their x/y coordinates use different axes and are strictly positive in their own axis.

Thus every desired combined three-label interval occurs for arbitrary fixed distinct surfaces, in all the listed geometric configurations. The entire construction has rational ball centers and R² whenever the normalized sphere radii/distances are rational. The proof allows arbitrary real surfaces; its rigid coordinate normalizations do not change ordinary Euclidean ball traces.

## Scope

The upper applies to any original finite point sets on the two surfaces; the lower constructs specialized one-dimensional arcs/lines. It proves the leading constant 1/2 for each fixed pair of distinct plane/sphere surfaces (balanced m,l) independently. This is not a statement about all pairs of smooth convex surfaces such as non-spherical ellipsoids. The perturbation in the upper is a carefully selected approximation retaining all original traces, not a bound for arbitrary nearby perturbed stocks. Unrestricted GP C5 leading and finite H16 remain separate problems.

## Exact lower controls

Fifteen independent literal rational stocks cover disjoint nearly tangent and unequal spheres, equal/unequal external tangency, transverse intersection including near-coincident equal spheres and near-internal-tangent external case, internal tangency, strict nesting, concentric distinct radii, disjoint/tangent/crossing/central planes against spheres, and a near-tangent exterior plane. The replay directly chooses positive rational score thresholds, computes every rational physical center and R², and checks every actual squared power inequality at every point. Counts: {"stocks":15,"n":171,"centers":908,"checks":10412}. All stocks realize exactly the specified 2ml−4 requested intervals (this is a count of requested witnessed triples, not a claim that no additional triples exist). No numerical approximations are used, including all tangent configurations. Full inputs and actual exact centers are provided. The two-plane and upper simultaneous star replay is in the preceding two-plane package; the upper extension to a cospherical group uses the exact same star proof starting from its existing sphere.
