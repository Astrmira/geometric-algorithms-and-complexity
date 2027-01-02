# Physical transfer of the cyclic-motif downset compensation to actual plane-cut bodies

This note establishes the geometric compatibility layer separately from the abstract downset volume theorem.

## Macro order and sign

Let A,B,C be three actual centers with strictly ordered stage scores a,c,d summing to zero and normalized positive cyclic motif order: a(A)<a(B)<a(C), c(B)<c(C)<c(A), d(C)<d(A)<d(B). Define the median cut sum

  T=a(B)+c(C)+d(A).

The common roles' length-two macro chains are role0 B->C, role1 C->A, role2 A->B. Each pair of these chains can coexist with an appropriate singleton in the remaining role. For the plane constraint, the allowed singleton among the two relevant choices depends on the sign of T.

For T<0, the following three macro triples have STRICT lower-negative and upper-positive cut sums:
- AB mixed pattern: (B,C) in role0, (A) in role1, (A,B) in role2. Its cut-sum interval is [T, a(B)+c(A)+d(A)] = [T,a(B)-a(A)].
- BC mixed pattern: (B,C) in role0, (C,A) in role1, (B) in role2. Interval [T,a(B)+c(C)+d(B)] = [T,c(C)-c(B)].
- CA mixed pattern: (C) in role0, (C,A) in role1, (A,B) in role2. Interval [T,a(C)+c(C)+d(A)] = [T,d(A)-d(C)].

For T>0 the following patterns have strict lower-negative and upper-positive sums:
- AB: (B) in role0, (C,A) in role1, (A,B) in role2. Interval [a(B)+c(B)+d(A),T] = [d(A)-d(B),T].
- CA: (B,C) in role0, (C,A) in role1, (A) in role2. Interval [a(A)+c(C)+d(A),T] = [c(C)-c(A),T].
- BC: (B,C) in role0, (C) in role1, (A,B) in role2. Interval [a(B)+c(C)+d(C),T] = [a(B)-a(C),T].

Every interval is obtained by summing the three shared-stage bounds between last of preceding and first of following macro chains. In each pattern two shared cuts are equalities at one macro center; the third spans a strict inter-center interval. The sign comparisons use the indicated center's exact zero-sum identity.

## Atomic weighted three-root case

Give the centers arbitrary nonnegative real role widths. The plane body contains their three own anchored boxes (use one root in all three roles, cutting at its actual score). For each of the three patterns of the appropriate sign, it contains its mixed box, since the displayed interval contains zero. These mixed boxes are exactly the two orientations of the abstract slab theorem. Hence the plane volume is at least the sum of own products, with the explicit strict extra monomial from the abstract box specialization when positive widths permit it.

At T=0 all three length-two macro chains may occur together, with the single common median cut exactly on the plane. Its box is [0,I] x [0,J] x [0,K] of the abstract proof, and together with the exterior own tails gives both nonnegative surplus monomials. All boundary cuts here are inclusive. This proves the weighted plane-count conjecture for the naked positive cyclic three-root motif, including zero widths.

## Thick cluster transfer theorem (T nonzero)

Replace each center by a nonempty finite actual cluster, with each root's three scores sufficiently close to its center scores. Assume all combined stage ranks are strict. The centers and cluster scores use the same three actual linear stage functions summing to zero, so every individual cluster is itself a legitimate actual stock. Let K_A,K_B,K_C be their actual PLANE degree bodies, not their unrestricted bodies. Each is a finite union of compact origin-anchored boxes and a coordinatewise downset. No individual plane-count conjecture is assumed.

**Claim.** If T is strictly negative or positive and the clusters are sufficiently small, the global actual plane body contains the union H in the corresponding orientation of the abstract slab theorem, with K_i as above. Consequently

   Vol D_plane(global) >= sum_i Vol D_plane(cluster i).

In particular if the three children already satisfy the plane-count lower bound for their own product demands, the union also satisfies it. This is an inductive gluing theorem, not an assumption that arbitrary children satisfy the conjecture.

### Actual meaning of projections and Minkowski sums

The projection P_A=pi_yz K_A guarantees the following: any nonnegative width pair (y,z) in it can be realized or dominated by compatible local role-1 and role-2 chains of cluster A, because a point of K_A comes from a local actual plane cut and its independent role chain capacities. Drop the unused role. Similarly P_B=pi_xz K_B supplies compatible local roles2->0, P_C=pi_xy K_C local roles0->1. A single coordinate axis maximum is realized by some actual local chain in that role, as the finite body is compact.

Nonempty chains can always be chosen to fill designated visits. If one desired local pair weight is zero, a suitable singleton in that role can be placed at the appropriate endpoint of the other chain (if the existing chosen chain is first in cyclic order take its last root as following singleton; if second take its first root as preceding singleton), preserving the shared cut. It may have positive weight, which only dominates the requested zero. If both requested weights are zero, take the same root as both singletons. For a zero single-axis demand likewise choose any root. This handles Minkowski representations at projection boundaries and any zero-weight child.

For example, at negative sign the AB body P_A+P_B+[0,c_x] e_x contributes from A the local 1,2 pair; from B the local 2,0 pair; from C a single role0 chain. Concatenating within each role in the macro order gives role0 B,C; role1 A; role2 A,B, the negative AB pattern. The other two negative and the three positive patterns match the stated Minkowski sets exactly in the same manner. The local projection witnesses are entirely within children; they do not require independent unrelated chains to be compatible. Each child's two simultaneous roles are witnessed by an actual local compatible pair from one point of its plane body.

### Global cuts and robust sign

Choose the maximum stage-coordinate perturbation epsilon sufficiently small compared to every strictly positive gap between the centers' scores in each stage. Then all inter-cluster score orders preserve the macro order, so role chain concatenations across different centers are valid. For a shared cut between different centers, the strict macro interval order survives. When the shared cut runs between two visits to the same center (macro equality), the actual local pair compatibility from that child guarantees the two endpoint values are correctly ordered; no perturbative assuming-equality trick is used.

The resulting global triple has a nonempty closed cut box. Its lower sum and upper sum differ from the corresponding displayed macro sums by at most 3 epsilon, since each involves three actual endpoints attached to the same macro centers as in the chosen pattern. Take epsilon also less than one-third of the minimum absolute strictly negative/positive sum margin over the three permitted patterns. All their cut boxes then still cross the actual zero-sum plane strictly. The global witness therefore has an actual plane cut and its degree box dominates the chosen point from the corresponding Minkowski sum.

The original own K_i are contained in the global plane body because each local actual plane cut remains a plane cut when the other clusters are added, and chain capacities cannot decrease. Thus the whole H is contained. The abstract volume inequality proves the claimed transfer.

### Scope of the degenerate median case

At T=0 the naked centers' mixed intervals may have a zero endpoint. Without further control on within-cluster perturbations, the strict-margin argument above does NOT automatically lift them. If the macro centers can be chosen, they can be perturbed arbitrarily slightly to T nonzero while preserving the strict motif, and then the robust theorem applies to sufficiently smaller children. For arbitrarily given exact centers with T=0, we make no general thick-cluster claim. Additional exact sign constraints on actual endpoints could permit a transfer, but they need separate verification.

## Controls

The shared checker `check.js` first tests the pure abstract theorem on 3,000 independent triples of finite integer downsets (unions of anchored boxes) for both signs. It computes the mixed Minkowski downsets from projection-maximal points, checks each disjoint slab quota and tail disjointness, and compares exact total union counts to the sum of children's counts. It then checks 320 actual thick-cluster banks with arbitrary positive integer role weights inside each child, using far-separated explicit positive/negative motif centers. Each child and combined plane body is independently computed by exhaustive exact plane-cut patterns. It verifies inclusion of every predicted Minkowski and own degree cell in the actual global plane body. These are controls of the two separate proofs, not substitutes for local pair compatibility or strict macro sum margins.
