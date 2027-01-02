# Localized tropical Euler identity, exact three-sided contact conjunction, and arbitrarily colored slot hyperforests

## 1. Exact localization to finitely generated tropical convex regions

Use the actual cut plane with three scores s_0+s_1+s_2=0, chain capacities L_r, their nonnegative critical arc tables M_r, and the cyclic max-plus projective coordinates T_(r+1)−T_r=t_r. For every compatible critical triple t, let B_t denote its closed cut-plane polygon, i.e. the plane intersection of its three stage intervals [lo_r,hi_r]. A slot's mass is the product of the three critical arc masses. For unit stocks every slot has mass one.

Let K be any finitely generated compact max-plus tropical polytope in this projective plane. Then

    volume {u>0 : ∃ cut z∈K with L_r(z)>=u_r for all r}
    = Σ_(compatible t with B_t∩K≠∅) mass(t).

For unit stocks the left side is the number of positive integer degree cells whose threshold locus meets K.

Proof: the earlier theorem showed every positive threshold locus Ω_u is compact and max-plus tropically convex. Each B_t is likewise the intersection of three closed chain wedges, hence max-plus tropically convex and compact. Therefore either Ω_u∩K or B_t∩K is empty or compact tropically convex, and in the latter case contractible by the explicit tropical maximum homotopy. All are finite polyhedral sets: a finitely generated tropical hull is the finite union, over choices of the winning generator in each coordinate, of linear images of ordinary polyhedral coefficient regions; normalizing the common coordinate gives an ordinary finite polyhedral description. Thus Euler characteristic is zero or one, according to emptiness. Evaluate the same Euler integral of L_0 L_1 L_2 over K, once by threshold layer cake and once by the critical arc indicator expansion. For real weights the threshold layer cake is a finite sum over intervals of successive possible chain weights, just as in the unrestricted theorem. This proves the formula. We restrict K to finite-generation/polyhedral scope, not arbitrary non-polyhedral compact tropical convex sets.

Take K=tconv(X) for an actual root subset X. Every cut witnessing three positive chain thresholds for the substock X belongs to its own tropical hull: for each role at least one actual root witnesses the corresponding tropical sector. Its capacities in the full stock S are no smaller. Hence

    Σ_(t : B_t∩tconv(X)≠∅) mass(t) >= Vol D_Π(X).

For the empty subset both sides are zero. We next characterize the intersection test purely by three ordinary root sets of each slot.

## 2. Difference-constraint polytropes and a max-plus contact test

Let B be any nonempty compact cut polygon given by stage intervals and the sum-zero equation, allowing points and segments. In projective coordinates it is given by finite difference constraints

    T_i >= T_j + c_ij

for the six directed adjacent stage bounds (in three coordinates these are all six ordered pairs). In particular it is closed under BOTH coordinatewise max and coordinatewise min after arbitrary common scalar shifts.

Let C_ij be the maximum directed path weight from j to i in this constraint graph, including C_ii=0. Feasibility implies no positive cycle, so these numbers are finite and well-defined. They obey C_ik+C_kj<=C_ij, and characterize exactly the same difference constraints. The max-plus closure

    P_B(X)_i = max_j(C_ij+X_j)

is the coordinatewise least representative in the unnormalized cone B lying above X. Indeed it is >=X from the zero diagonal, obeys all constraints by the triangle inequality, and any feasible Y>=X dominates every term by the difference constraints. Also P_B is idempotent. Each column C_(·j) is feasible, and every feasible vector Y is the tropical maximum of its columns shifted by Y_j. Thus B is itself a finitely generated max-plus tropical polytope. Moreover C_ij=min_(Y∈B)(Y_i−Y_j), because the lower bound is attained at the j-th column.

For any actual point X, say coordinate i is a contact if P_B(X)_i=X_i. At least one coordinate is a contact: if all were strictly raised, subtract a sufficiently small common positive constant from P_B(X), obtaining a still feasible vector >=X and contradicting minimality. Coordinate i is a contact iff there exists Y∈B such that, after a common shift of X, all X_j<=Y_j and X_i=Y_i. One direction takes Y=P_B(X); the other uses minimality and shift equivariance of P_B. This is exactly that X belongs to tropical sector i of some cut in B.

For role r, coordinate i=r+1 is the center of its role wedge. In scores, root x belongs to that sector at cut z when s_r(x)>=z_r and s_(r+1)(x)<=z_(r+1). The minimum of z_r over B_t is A_r=max(lo_r,−hi_(r+1)−hi_(r+2)); the maximum of z_(r+1) is B_(r+1)=min(hi_(r+1),−lo_r−lo_(r+2)). These two extrema can be attained SIMULTANEOUSLY at a cut in B_t: normalize projective coordinate r+1 to zero, take respective cuts attaining the separate extremes, and form their componentwise maximum. The two other coordinates are exactly −z_r and z_(r+1), so both maxima are attained, and B_t is max-plus convex.

Consequently the contact root set in coordinate r+1 of the actual slot is precisely

    R_(t,r) = {x : s_r(x)>=A_r, s_(r+1)(x)<=B_(r+1)}.

These are exactly the previous fixed-role singleton-replacement neighborhoods determined by the canonical rectangle of the other two arcs. This identification explains why they depend only on the other two arcs even though contact is tested inside the full box B_t. Every root has at least one of the three contacts; a root has all three iff its own cut belongs to B_t.

## 3. Self-contained strict tropical separation for finite polytopes

We use the following classical tropical separation fact in three coordinates. A self-contained proof (the mutual-projection argument) is included; it is also the known polytope separation theorem of Jaggi, Katz and Wagner, New Results in Tropical Discrete Geometry, Theorem 1, https://citeseerx.ist.psu.edu/document?doi=b13e3b7ee8c65572452f506c7375f41dc32f5061&repid=rep1&type=pdf (their min-plus convention is obtained from ours by coordinate negation).

For a finitely generated max-plus cone A, its greatest representative below p is

    D_A(p) = max_(generator v) [v + min_i(p_i−v_i)].

It is continuous, stays below p, and touches p in at least one coordinate. Normalize by subtracting coordinate zero. For two nonempty compact tropical polytopes P,Q in projective space, the normalized composition D_P D_Q is a continuous map from an ordinary closed ball containing P into P, hence has a projective fixed point by Brouwer's fixed point theorem. Lift that point to p∈P and put q=D_Q(p); then D_P(q)=p−δ1 for some δ>=0, since both projections are downward. If P,Q are disjoint projectively, δ>0.

Translate all projective coordinates by subtracting p coordinatewise (this preserves tropical convexity and the projection formulas). Now p=0, q_i<=0, max q_i=0 from the first touch, and D_P(q)=−δ1 implies min q_i=−δ from the second touch. Set I={i:q_i=0}, J its nonempty complement. Choose 0<ε<min_(j∈J)(−q_j) and define apex z_i=0 for i∈I, z_j=−ε for j∈J.

For any point b∈Q, scale it below 0 with max b_i=0. By the greatest-below property b<=q, so some zero coordinate lies in I and every j∈J has b_j−z_j<=q_j+ε<0. Thus max_(i∈I)(b_i−z_i)>max_(j∈J)(b_j−z_j). For any point x∈P scale it below q with at least one touching coordinate. The greatest-below property gives x<=−δ1. Any touching coordinate j then satisfies q_j=x_j=−δ, hence j∈J. There x_j−z_j=−δ+ε, while every i∈I has x_i−z_i<=−δ. Thus the reverse strict inequality holds. We have the required strict max-plus halfspace separation, with a partition I,J of the coordinate indices. This proof also handles lower-dimensional polytopes and makes no assumptions on genericity.

## 4. In three coordinates a polytrope meets a tropical hull iff all three contact sets are hit

Let K=tconv(X) for a finite nonempty root family, and B a compact difference-constraint polytrope as above. Then

    B∩K≠∅  iff  for every coordinate i, some root of X contacts i.

Necessity: at Y∈B∩K, for every coordinate i some root (appropriately shifted) is coordinatewise ≤Y with equality at i, from the definition of a tropical max representation. Section 2 gives contact.

For sufficiency suppose disjoint. Apply Section 3 with Q=B and P=K to get disjoint groups I,J, B strictly on the I-max side and K strictly on the J-max side of apex z. There are three coordinate indices, so one group is a singleton.

Case I={i}: Every Y∈B satisfies Y_i−Y_j>z_i−z_j for each j∈J. The minimum on compact B of each such difference is strictly larger than the threshold (or simply the minimum is attained). Every root X∈K has some j∈J with X_i−X_j<z_i−z_j. Thus for every X there is j with X_i<C_ij+X_j, so i is a noncontact coordinate for all roots.

Case J={j}: Every root X∈K satisfies X_i−X_j<z_i−z_j for each i∈I. Every Y∈B has some i∈I with Y_i−Y_j>z_i−z_j. Normalize all feasible Y by setting Y_j=0. If for each i∈I there were a feasible Y^(i) with Y^(i)_i<=z_i−z_j, their coordinatewise minimum would still be in B, with coordinate j zero, and all i∈I at most their thresholds, contradicting B's strict I-max separation. This is where B's MIN-plus convexity is essential. Hence there is one fixed i∈I for which all feasible Y satisfy the reverse strict inequality Y_i−Y_j>z_i−z_j. Compactness makes C_ij strictly above the threshold, and the preceding root inequality again gives a coordinate i noncontact for every root.

Both cases contradict coverage of all three contact coordinates. This proves the criterion. It exploits the three-coordinate setting (one group must be singleton); no assertion is made for unrestricted higher dimensions where both sides may be larger. It also works for every nonempty compact difference-constraint polygon B, not just those from critical arcs.

Combining Sections 2 and 4 gives the EXACT actual slot intersection test

    B_t∩tconv(X)≠∅  iff  X∩R_(t,r)≠∅ for each r=0,1,2.

The roots witnessing the three sets may differ. This implies that a simultaneous cut can be found in B_t, and hence there exists SOME choice of one sector witness root at that cut for each role. It does not say an arbitrary independent selection of the three contact roots works, or that the contact sets have a common root. In particular it does not assert the previously refuted simultaneous coupling of maximal chains.

## 5. Exact all-three substock count inequality and arbitrary role-choice hyperforests

From Sections 1 and 4, for every actual root subset X,

    Σ_(t : for every r, X∩R_(t,r)≠∅) mass(t) >= Vol D_Π(X).

This is a genuinely stronger common three-sided localization than taking the three separate replacement Hall neighborhoods: it counts only their INTERSECTION. The volume lower bound is not assumed for X. It uses no fixed assignment of a root to a slot.

In a hypothetical smallest unit counterexample n roots, V=n−1 slots, every proper X has volume at least |X|. Define f(X)=number of slots satisfying the three-contact conjunction. For any nonempty proper root set Z, a slot fails its conjunction on S\Z precisely if at least one entire R_(t,r) is contained in Z. Thus

    g(Z):=#{t : ∃r, R_(t,r) ⊂ Z}
        = V−f(S\Z) <= |Z|−1.

The same bound holds with equality at Z=S, and g(∅)=0 because all contact sets are nonempty.

Consequently for ANY independent choice of one role c(t) in each slot, the family of root hyperedges R_(t,c(t)) has the strong hyperforest condition

    |∪_(t∈J)R_(t,c(t))| >= |J|+1

for every nonempty slot subfamily J, since each such slot contributes to g of the displayed union. The elementary representative-edge contraction proof in the earlier cover-tree theorem then gives a spanning tree with one pair of roots chosen from each selected hyperedge. The role can be different at every slot; roles are not fixed globally. This statement uses arbitrary pairs inside the selected canonical rectangle; that rectangle is an opposite-order upset but need not have a greatest element or connected F-cover graph, so no unconditional F-cover restriction is made for these arbitrarily colored trees.

A further useful partition form: for any partition of S into k>=2 nonempty root parts, there are at least k−1 slots for which EVERY one of its three contact sets intersects at least two parts. Indeed the total number of slots with at least one role set wholly within one part is at most Σ_parts g(part)<=Σ_parts(|part|−1)=n−k. The remaining n−1−(n−k)=k−1 slots satisfy the assertion. This is a simultaneous three-role crossing constraint for every partition, rather than three separate tree-existence constraints.

It remains to turn these stronger necessary conditions into a geometric contradiction or an unconditional root-count lower bound. No such final claim is made.

## 6. Exact controls

The first standalone checker tests the contact criterion against independent enumeration of actual root triple sector witnesses at a common cut, on 800 stocks, 9,189 actual compatible boxes and 2,110,131 nonempty root subsets. It also tests 7,469 independently chosen feasible stage-interval polygons (from 10,000 additional stocks), with 298,675 nonempty subsets. The root contact masks are computed by exact three-coordinate longest-path closure. No failures.

The second checker separately verifies the contact/canonical rectangle identity for all roots and all three role views, and the common three-sided substock count inequality against independent actual substock cut-cell degree enumeration. 800 stocks, 3,983 roots, 7,539 actual boxes, 140,556 contact rectangle comparisons, 57,092 nonempty subsets, summed substock volume 314,806, and 915,645 actual common localization comparisons; all exact. These tests are finite controls of the geometric bridge, not evidence of a final direct-count closure.
