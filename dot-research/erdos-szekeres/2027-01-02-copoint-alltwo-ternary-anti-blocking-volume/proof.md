# A genuine all-three-role prime: exact anti-blocking superadditivity for the all-two triangle

**Status: proved for arbitrary integer downsets and continuous compact anti-blocking convex bodies at a specific three-color macro, the all-two ternary primitive c(i,j)=j.** This is a true three-color extension of the preceding arbitrary-arity two-color theorem. The all-one primitive c(i,j)=i and all larger three-color macros are not covered by this proof.

## 1. Actual geometric scope and abstract operation

The parent has three macro roots indexed by i=0,1,2. Its directed external class for i observing j is exactly j whenever i≠j. Such an actual pair-generic tropical triangle exists: take (a,b,0) at old labels A=(45,171,0), B=(138,166,0), C=(14,134,0). Relabel old B→0, A→1, C→2. The maximum difference class for each ordered pair is its destination label. Every macro pair has a different omitted role, so this is not a two-color macro. The three roots each see exactly two different outward classes, hence the descriptive name all-two.

At each macro root attach an arbitrary finite coordinatewise downward integer set D_i⊂Z_{≥0}³. Define its positive count |D_i^+| as the number of triples with all coordinates strictly positive. Assume each nonempty D_i contains the origin. For the continuous statement instead use compact anti-blocking convex bodies K_i in the nonnegative octant and ordinary three-dimensional volume. The common parent operation is
  U=⋃_{S⊂{0,1,2}} Σ_{i∈S} [K_i∩face_{S minus {i}}],
or the identical formula with D_i for integer sets. Here face_B sets coordinates in B to zero. Indeed c(i,j)=j. As previously proved, this is exactly the feasible role-count operation for actual tropical substitution; no additional geometric assumption on the children is needed for our set inequality.

We prove
  |U^+| ≥ Σ_i |D_i^+|,     Vol_3(U) ≥ Σ_i Vol_3(K_i).
This preserves the actual count invariant (not merely the pure/pair/triple capacity relaxation). In particular any hierarchy using arbitrary two-color macros and all-two ternary primes satisfies the positive-count bound |D_X^+|≥|X| and consequently |X|≤binom(G_X(∅),3).

## 2. Own-axis slabs and rectangular fiber completion

We prove the integer version first. Write a_i=max_{z∈D_i} z_i for the extent of child i along its own axis. If one child has a_i=0 it has no positive count and can be discarded: the new parent's union is contained in the old one. The remaining at most two children belong to the already-proved two-color operation. Empty children are treated identically. Thus suppose all a_i>0.

For each own-axis coordinate t∈{0,...,a_i} and j≠i, define f_ij(t)=max{z_j:z∈D_i,z_i=t}; the projection interpretation and the downset property are equivalent to imposing z_i≥t. This exists even when the maximum is zero because the own axis reaches a_i. Replace D_i by the rectangular-fiber completion R_i given by
  0≤z_i≤a_i, 0≤z_j≤f_ij(z_i) for both j≠i.
It is a finite downset containing D_i. Crucially, for every r≠i, its face setting coordinate r=0 is exactly the original corresponding face: the one remaining coordinate is bounded by the exact original projection f_ij, and the original downset realizes all those pairs. Neither the own-axis extent nor any face used by a macro subset of size at least two changes. Thus the only possible newly created parent triples come from the enlarged single-child sets. If U_R denotes the completed parent,
  |U_R^+|−|U_D^+| ≤ Σ_i(|R_i^+|−|D_i^+|).
It suffices to prove the inequality for R_i: filling rectangular fibers can only lower surplus. Below we write D_i for the completed children.

Partition the positive orthant by slabs S_i={x_i≤a_i}. Each D_i lies inside its own slab S_i. A point in none of the slabs contributes no original child multiplicity. In the exactly-one-slab region, at most one child contains it, and that child is already included in U. We may therefore leave all these contributions untouched. The exactly-two-slab regions (three disjoint ones) and the core box B with all three slabs are the rest of the required accounting. The box B is entirely included in U: select all three macro children, each allowed only its own axis, so their Minkowski sum contains B. Its positive lattice cardinality is b=a_0 a_1 a_2.

## 3. Exactly two slabs: surplus paid by pair gluing

Fix distinct i,j, let k be the remaining role. In the exactly-two-slab region S_i∩S_j minus S_k, fix x_i=t_i∈{1,...,a_i}, x_j=t_j∈{1,...,a_j} and let x_k vary above a_k. Put
  p=f_ik(t_i), q=f_jk(t_j).
Selecting the two macro children i,j, the face operation allows child i to contribute (x_i=t_i,x_j=0,x_k≤p), and child j (x_i=0,x_j=t_j,x_k≤q). The downset property permits every integer height between 0 and p+q. Thus the parent contributes at least (p+q−a_k)_+ points in this exact column outside the core.

The original child-i contribution in this column is at most (p−a_k)_+, with equality if t_j≤f_ij(t_i) (for the completion). Similarly child j contributes at most (q−a_k)_+. Child k is absent outside its slab. Consequently, even after charging both original child contributions in this region, the attained surplus in this column is at least
  (p+q−a_k)_+ − (p−a_k)_+ − (q−a_k)_+
  = (min(p,a_k)+min(q,a_k)−a_k)_+.
The displayed identity follows directly by comparing each p,q with a_k. This repayment estimate never counts a point of any other exactly-two-slab region or the core.

For bookkeeping set z_ij(t_i)=min(f_ij(t_i),a_j)/a_j∈[0,1]. Let T_0,T_1,T_2 be independent uniform integers in their own respective positive ranges. Divide all lattice counts by b. The total normalized original multiplicity in the core is
   Σ_i E[z_ij(T_i) z_ik(T_i)]
where {i,j,k}={0,1,2}, because its completed child cross-section is the product of the two clipped integer widths. The normalized core union provides one. And the normalized extra repayment from the exactly-two-slab region for i,j is at least
   E[(z_ik(T_i)+z_jk(T_j)−1)_+].
Thus a single pointwise elementary inequality completes the entire proof. No probabilistic independence is used to compare the left products; independence only represents separate rectangular-column sums.

## 4. Six-variable hinge inequality

For arbitrary six numbers z_ij∈[0,1], i≠j, one has
  Σ_i z_ij z_ik ≤ 1 + Σ_k (z_ik+z_jk−1)_+ ,
where each sum uses the complementary indices j,k or i,j respectively. To prove this, maximize the left sum minus the three hinge terms over the compact cube of six variables. Group the two variables with common target k into one column. Holding other columns fixed, the product sum is affine in these two variables jointly, because each belongs to a different source i or j. The other hinge terms are fixed. Split their unit square along the line z_ik+z_jk=1. On each of the two closed triangles the objective is affine, so some vertex attains at least the current value. All vertices are binary. Starting from a global maximizer and repeating for each target column, obtain a binary global maximizer.

In the binary case the left side counts sources whose two outgoing entries are both one; call this number m. The hinge sum counts targets with two incoming ones. If m≤1 the inequality is immediate. If m=2, those two sources share their third target, so at least one hinge equals one. If m=3, all entries are one and all three hinges equal one. Thus m≤1+hinge sum in every binary case, proving the continuous six-variable inequality.

Apply this inequality pointwise at (T_0,T_1,T_2) and take expectations. The normalized total original core multiplicity is at most one plus the three normalized repayments. The exactly-one-slab regions were already accounted for, the three exactly-two-slab regions are disjoint, and the core is fully included; adding all counts establishes |U^+|≥Σ|D_i^+|.

## 5. Continuous exact volume version

For compact anti-blocking convex bodies repeat the argument with real a_i>0 and continuous cross-sections f_ij(t). If an own extent vanishes its volume is zero; discard it and use the already-proved at-most-two-child continuous theorem. The functions f_ij are measurable (in fact concave on the own coordinate extent). The rectangular-fiber completion keeps both used zero-coordinate faces exactly and is compact; it is also convex under these concavity assumptions, although the comparison proof only needs measurability. Its new parent points again lie in the union of newly added single-child points, so the same surplus monotonicity follows from measure subadditivity.

Lebesgue-null coordinate planes and slab boundaries have no effect on volume. Integrate exactly over the three slab categories. The column heights in §3 are now lengths, with the same identities. Divide by a_0 a_1 a_2 and take independent uniforms T_i∈[0,a_i], replacing finite sums by Fubini integrals. The pointwise hinge theorem is already continuous, so establishes the required volume inequality for all compact anti-blocking convex inputs. This argument is not a numerical approximation or a limit of only finitely many samples.

## 6. Exact controls and novelty boundary

Run node check.js and compare control.json. The implementation independently evaluates the complete face-union operation, counts all lattice points directly for small sets, and uses a rectangular-breakpoint exact volume sum for arbitrary finite unions of boxes. It tests all ordered triples of distinct downsets drawn from the full 0/1 three-coordinate box and from the positive 1/2 three-coordinate box with downward closure, including the zero ideal. This yields 14,859 exhaustive input triples. In addition are 1,500 random integer downset triples, and 1,000 random rational-polyrectilinear triples (integer endpoints interpreted as rational mesh coordinates, volume rescales by the common cubed denominator). The latter are even nonconvex; they serve as finite exact volume controls, not as an additional claim about every nonconvex continuous body.

All 17,359 comparisons pass, including 2,904 equalities, 5,333 zero-own-extent controls, 11,026 exact rectangular-completion surplus checks, 66,156 precise face-equality checks, 320,929 disjoint-column repayment checks, and 11,026 complete core/slab accounting inequalities. The hinge itself has all 64 binary cases checked, plus 100,000 bounded rational cases by denominator-cleared integer arithmetic. The exact volume calculations use values below the safe integer limit of JavaScript (largest child volume 201,217,358,160; finite parent coordinate extent at most 18,000 in these controls). The analytical proof above covers every finite integer size and continuous compact convex body independently of these controls.

The other genuine three-color triangle has c(i,j)=i after relabeling (all-one). Its participating faces are different, so this slab argument does not establish it. More general true three-color macros and the unrestricted ES sharp bound remain open. The result proved here is the full arbitrary-child actual-count/volume closure of the all-two ternary macro, not merely a finite-type classification or scalar-capacity estimate.
