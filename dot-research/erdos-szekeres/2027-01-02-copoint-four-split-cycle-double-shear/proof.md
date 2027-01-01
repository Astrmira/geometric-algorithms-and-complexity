# The split-cycle four-root prime: two-shear dominating injection for arbitrary true count bodies

**Status: proved for the actual four-root three-color prime 001101121220.** Its one-way module structure does not permit a naive binary-volume proof: the earlier exact 2,734-root counterexample in this same class defeated every possible adaptive binary partition. Here we prove the full joint arbitrary-downset inequality directly, and in the stronger coordinatewise-dominating injection form. The continuous version is an explicit measurable measure-preserving injection on positive-measure interiors. Two-way prime labels not covered by this particular class or the previous center-cycle theorem remain separate.

## 1. Exact macro class and base three-child injection

Label the four children U,B,V,A (indices 0,1,2,3 respectively). Their directed class matrix is
    —  1  2  2
    0  —  2  2
    0  1  —  1
    0  0  2  — .
The submacro (U,B,V) is all-two, with own roles 0,1,2 respectively. The extra A sees both U and B in role0, V in role2; both U and B see A in role2, V sees A in role1. This exact matrix occurs at actual normalized integer tropical coordinates
  U=(7,4,0), B=(6,5,0), V=(2,0,0), A=(3,3,0).
It is the canonical four-root type 001101121220 of the complete finite classification. The earlier adaptive binary counterexample used another equivalent labeled representative; we use these explicit coordinates to remove any labeling ambiguity.

Place arbitrary finite nonnegative integer downsets D_U,D_B,D_V,D_A at the four children, each containing zero (replace any empty one by the origin without changing the parent's positive feasible set). The continuous version uses compact anti-blocking convex bodies. Write F_{L,r←s}(t)=max{x_r:x∈D_L,x_s=t} for a child L and r≠s. If t exceeds that child's s-axis extent, interpret this maximum as zero for numerical formulas, with the understanding that such out-of-range values do not provide a witness. For t within the extent the maximum is attained, and its face point at coordinates s=t,r=F, third coordinate zero is feasible by downward closure. These functions are nonincreasing and measurable in the real setting.

Use the all-two cyclic fiber injection for (U,B,V) alone, already independently proved:
- U keeps coordinates 0,1 and if x_1 is within B's own extent, increases coordinate 2 by F_{B,2←1}(x_1); otherwise it stays fixed.
- B keeps coordinates 1,2 and increases 0 by F_{V,0←2}(x_2) if x_2 is within V's own extent; otherwise fixed.
- V keeps coordinates 2,0 and increases 1 by F_{U,1←0}(x_0) if x_0 is within U's own extent; otherwise fixed.
These images are mutually disjoint, coordinatewise dominating, and contained in the exact four-child parent since the corresponding submacro face choices are allowed without A.

We construct a fourth image for all of D_A^+, avoiding all three previous images. There is no contraction of A into any full subparent count region.

## 2. Piecewise double shear for the fourth child

Take a positive input (a,b,c)∈D_A. Let V-on mean c≤max_{x∈D_V}x_2. Define
  d = F_{V,0←2}(c) if V-on, else 0;
  q_0 = a+d;
  u = F_{U,1←0}(q_0), with out-of-range value zero;
  v = F_{B,1←0}(a), with out-of-range value zero;
  e = max(u,v);
  φ_A(a,b,c) = (q_0,b+e,c).
Thus coordinate 0 first receives a fiber shift depending on 2; coordinate 1 then receives a shift depending on the unchanged coordinate 2 and the original and new coordinate 0. The map dominates its input and is injective with explicit inverse on its image: recover c, then d, then a=q_0−d, then u,v,e, then b=q_1−e.

**Actual parent membership.** The following complete cases give feasible selected child face sums producing φ_A exactly. The zero coordinates specified are precisely sufficient for all external restrictions.

If e=0, select A alone with its original point when V-on is false. When V-on is true select A,V: A contributes (a,b,0) because it sees V in role2; V contributes (d,0,c) because it sees A in role1. The result is (q_0,b,c).

If e>0 and v≥u, then v=e is attained at a within B's extent. When V-on is false select A,B: A contributes (0,b,c), B contributes (a,e,0). When V-on is true select A,B,V: A sees B in role0 and V in role2 so contributes (0,b,0); B sees both A and V in role2 so contributes (a,e,0); V sees both A and B in role1 so contributes (d,0,c). In each case the sum is (q_0,b+e,c) and all listed vectors belong to their child downsets.

If e>0 and u>v, then u=e is attained at q_0 within U's extent. When V-on is false select A,U: A contributes (0,b,c), U contributes (q_0,e,0) (then q_0=a). When V-on is true select A,U,V: A is forbidden roles0,2 and contributes (0,b,0); U sees both A,V in role2 and contributes (q_0,e,0); V sees U in role0 and A in role1, so contributes (0,0,c), feasible since V-on. The sum is again exactly φ_A. In this case the increased q_0 is supplied entirely by U, not by V, which is the important joint reallocation.

These cases include ties between the maxima (choose B), zero values and zero extents. No positive numerical maximum is used without its actual feasible witness.

## 3. Disjointness from each of the three base images

Suppose an A-image q collides with an image from V. V's base map preserves coordinates 0 and 2. If V-on is false, q_2=c exceeds V's own extent and cannot coincide. If V-on is true, a V-image at coordinate2=c has coordinate0≤F_{V,0←2}(c)=d. But q_0=a+d>d by positivity of a. So there is no such collision.

Suppose it collides with an image from U. U's base map preserves coordinates0,1. If q_0 lies above U's extent there is no collision. Otherwise its coordinate1 is at most F_{U,1←0}(q_0)=u. The A-image's coordinate1 is b+e>u, contradiction.

Finally suppose it collides with an image from B. B's base map preserves coordinates1,2. Its shift in coordinate0 is **exactly** the same function d of coordinate2=c as in the A-map, including the branch when c exceeds V's own extent. Therefore the original B-point at a collision must have coordinate0=q_0−d=a, and original coordinate1=q_1. Feasibility in D_B forces q_1≤F_{B,1←0}(a)=v (and entails that the required coordinate slice is not out-of-range). But q_1=b+e>v. This excludes the remaining collision.

The four tagged input images are hence mutually disjoint. All are in the parent actual feasible count set and every map dominates its input. This proves the full arbitrary-child positive-count superadditivity and all nonnegative coordinatewise monotone weighted inequalities for this irreducible four-root class. It proves a much stronger joint theorem than any ordinary binary sum of subparent volumes, which was shown false in this class.

For continuous compact anti-blocking convex children, each base map is a fiber translation as in the all-two theorem. The A-map is a composition of two measurable fiber translations: first along 0 with shift d(c), then along 1 with shift e(a,c) expressed after recovering a=q_0−d(c). Each preserves measure by Fubini and is invertible on its image; their composition preserves it. The same actual feasibility and disjointness proofs apply on the strictly positive interiors, with null coordinate-plane boundaries ignored. Degenerate lower-dimensional child bodies have zero volume and the statements are still valid. Thus the tagged mass is monotonically injected into the full continuous parent.

## 4. Independent exact controls

Run node check.js and compare control.json. The checker directly verifies the actual integer tropical class matrix above, independently forms the full four-child face-union region from the arbitrary input downsets, enumerates all tagged positive lattice points, applies the base and extra maps, and checks exact parent membership, coordinatewise domination, and distinctness. Every extra-map output is additionally checked using the explicit selected-child summands and every forbidden zero coordinate. There are 5,000 random integer downset families, 1,476 degenerate families, 2,877,759 tagged positive points (2,162,756 base, 715,003 extra), and precisely 715,003 explicit extra-child face-sum witness checks. The extra cases include 111,719 e=0, 112,391 via U, 490,893 via B, 592,152 V-on and 122,851 V-off. All 5,000 nonseparable monotone weight tests (sum-coordinate cubed) also pass. These controls verify the maps; the analytical proof gives every finite or continuous input independently.

The remaining three all-three-role four-root two-way prime types and arbitrary larger macros still require their own proof. This result is not an unrestricted Erdős–Szekeres closure.
