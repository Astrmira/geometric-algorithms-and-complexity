# Exact plane-volume compensation for an arbitrary actual rank block in a positive cyclic motif

## Theorem and scope

Use three stage scores (a,c,d) of an actual planar stock, with a+c+d=0 and no ties in any stage. A role-r chain is strictly increasing in its two incident stages (a,c), (c,d), or (d,a), respectively. Compatible selected chains have nonempty shared cut intervals: the last score of the preceding chain is at most the first score of the following chain. The plane body D_Π is the union of their closed origin-anchored capacity boxes, restricting the three shared cuts to sum zero. Each root-role has an arbitrary nonnegative real weight; the capacity of a selected chain is its total weight. We may take each chain nonempty because the weighted pair/axis projection lemma handles zero added coordinates.

Let R be ANY nonempty finite actual substock, and B,C two additional roots, such that every r in R satisfies

    a(r)<a_B<a_C,   c_B<c_C<c(r),   d_C<d(r)<d_B.

These are precisely the positive cyclic motif rank-block relations: B→C role0, C→R role1, R→B role2. R may have any internal rank type; no module decomposition, prior count bound, or sign uniformity is assumed. Then

    Vol D_Π(R ∪ {B,C}) ≥ Vol D_Π(R) + w0(B)w1(B)w2(B) + w0(C)w1(C)w2(C).

This also holds with arbitrary compact downsets as the two atomic B,C bodies in the compatible-chain face-projection operator. The stronger genuine geometric version allows B,C to be sufficiently small actual clusters of arbitrary cardinalities and arbitrary nonnegative real role weights, replacing their product volumes by their own plane-body volumes, provided that d* = -a_B-c_C is not an R score. Here B,C denote their macro centers; sufficiently small is quantified relative to the fixed finite R and these centers, and need not depend on weights. This latter result does not assert arbitrary thickening across a zero motif median.

Consequently the weighted direct plane-count inequality for R, if established, is preserved after adjoining these cyclic rank blocks. The theorem does not prove the unrestricted direct count for R. By cyclic relabeling it can replace any one of the three motif centers by an arbitrary actual block. It extends the previously proved four-center split-module theorem without imposing any bound on the new block's size or internal complexity.

## 1. Uniform median case

The only crossing positive motifs are (r,B,C); two roots from R cannot form a positive cyclic motif with one outsider, because that outsider's two directed pair types to R are identical. Their median score sums are d(r)-d*, where d*=-a_B-c_C. If these are all nonnegative or all nonpositive, the previously proved uniform-sign rank-block associativity applies (use the corresponding strict pattern subset if some are zero). Combine D_Π(R), K_B,K_C as the three arbitrary compact child downsets in the previously proved positive cyclic ternary plane compensation theorem. This yields the claimed inequality. Strict nonzero uniform signs persist for sufficiently small B,C clusters, by the exact strict-margin composition lemma; that assertion is finite even with R fixed and internally complicated.

The nonuniform case has min_R d<d*<max_R d. The remainder directly proves it, including equality at any internal root, without using uniform-sign associativity.

## 2. Exact split of the actual pair projection

Write own coordinate widths b_x,b_z for K_B and c_x,c_y for K_C. Let B denote the xz-projection of K_B and C the xy-projection of K_C in the formulas below. The use of left and right fiber heights of compact downsets below allows them to be arbitrary shapes.

Define U(t) as the greatest weight of a role1 R chain whose last d≤t; V(t) as the greatest weight of a role2 R chain whose first d≥t. These capacities are independent, because the only compatibility condition of these two chains is their common d cut. They are nondecreasing and nonincreasing, respectively. For t in [min d(R),max d(R)] both eligible chain domains are nonempty, even when the best weight is zero. By the previously proved actual plane pair extension lemma (any compatible pair extends to a plane-admitted third singleton while preserving the pair), the entire yz-projection of D_Π(R) is

    P_R = union_t [0,U(t)]×[0,V(t)].

There is no need to use cuts outside the displayed interval: they can contribute only one axis, already obtainable at an endpoint. All bodies here are finite box unions, or compact downsets for the other two children.

Put u=U(d*), P=P_- the union over t≤d*, P_+ the union over t≥d*. Below y≤u the positive rectangles lie in the rectangle at d*, since V is nonincreasing. Conversely, P lies entirely in y≤u. Thus the full lower part of P_R is P, and its portion y≥u is P_+ restricted to y≥u (the common boundary line is immaterial for measure). Define Q by translating this latter portion by (-u,0). Then Q is a compact downset: each rectangle of P_+ has width at least u and its translated high portion is an anchored rectangle. Let p_z=max z(P)=max z(P_R), and q_y=max y(Q)=max y(P_R)-u. Hence

    area P + area Q = area P_R.

This is an exact area split, not a claim that R itself decomposes into two smaller geometric bodies. In particular internal mixed motif signs, nonconvex fibers, and roots of zero individual role weights are allowed.

## 3. Five available mixed projected bodies

Write x,y,z for capacity variables, not the stage scores. In a chain, 'B,C' means traversal of those centers in this order; R1 and R2 denote optimal eligible role1 and role2 chains inside R at a selected d cut t. All cuts are closed. We verify all five mixed face sums used later.

1. **Negative AB.** Choose role0 B,C; role1 R1; role2 R2,B. The a cut is a_B; c can range from c_C to c(first R1); d=t≤d*. The lower cut sum a_B+c_C+t≤0; the upper is at least a_B+c(first R1)+d(first R1)=a_B-a(first R1)>0. Consequently the global plane body contains P+B+[0,c_x]e_x.
2. **Negative CA.** Choose role0 C; role1 C,R1; role2 R2,B. Now a is in [a_B,a_C], c=c_C, d=t≤d*. The lower sum is again ≤0 and the upper is a_C+c_C+t=t-d_C>0. The body contains P+C+[0,b_z]e_z.
3. **Negative BC with fixed R y capacity.** Choose role0 B,C; role1 C,R1 with weight u attained at d*; role2 B. Shared a=a_B and c=c_C. The admissible d interval [d(last R1),d_B] contains d*. This gives B+C+[0,u]e_y.
4. **Positive AB.** Choose role0 B; role1 C,R1; role2 R2,B. Shared a=a_B,d=t≥d*, c∈[c_B,c_C]. Lower sum t-d_B<0, upper sum ≥0. The body therefore contains P_++B+[0,c_y]e_y.
5. **Positive CA.** Choose role0 B,C; role1 C,R1; role2 R2. Shared c=c_C,d=t≥d*, a∈[a(last R2),a_B]. The lower sum is at most a(last R2)+c_C+d(last R2)=c_C-c(last R2)<0; upper sum ≥0. Thus it contains P_++C+[0,b_x]e_x.

At a center visited in two roles, use its full arbitrary pair projection (not a product of independent widths). At a center visited in just one role use its full axis interval. The inside-R pair contributions range over the complete corresponding rectangles, by downward closure. This proves all containments including zero weights.

For the thick B,C version, use the actual pair projection lemma within each small cluster to lift any pair capacity into two compatible local chains, and any single-axis capacity into one local chain. The shared a cut within B (patterns 1,3,4) and shared c cut within C (patterns 2,3,5) can then be chosen anywhere in the corresponding nonempty local compatibility intervals, all within the cluster's score range. All other a/c cuts are between the indicated outer-chain endpoints; all exterior rank comparisons hold uniformly for sufficiently small clusters. In patterns 1,2,4,5 the d cut is still t in the fixed R interval. If d* is not an R score, choose a positive η smaller than its distance to all R d-scores and to the interval's endpoints. For negative rectangles, cuts in [d*-η,d*] can be replaced by d*-η, preserving their eligible R domains; positive rectangles similarly use d*+η. Thus the formerly nonstrict lower or upper mixed sum has a uniform margin η. The opposite endpoint has a uniform positive margin by the displayed strict cross ranks. In pattern 3 the last eligible R1 d is at most d*-η, whereas the first B-role2 d stays above d*+η' for some η'>0. The shared a/c values deviate from a_B,c_C by at most the cluster score radii, so their negated sum lies inside that d interval for all sufficiently small cluster radii. The finite strict margins ensure every stated mixed body inclusion after thickening, with B,C their child plane projections. No claim is made about this thickening when an R d-score equals d*.

## 4. Disjoint slab allocation

For a compact planar downset F, write F_z(y) for the height of its vertical z fiber at y (and correspondingly F_y(z), B_z(ξ), C_x(η), etc.). Endpoints of fibers and zero width sections can be included or removed without changing volume. Set

    I=b_x+c_x, J=u+q_y+c_y, K=b_z+p_z.

The following five allocations are subsets of the global mixed bodies from Section 3, indexed by their corresponding pattern. All formulas can be read with positive-width open lower boundaries at separating cuts; removing the finitely many boundary planes does not alter any volume.

1. From negative AB take x=c_x+ξ, 0<ξ≤b_x, 0<y≤u, 0≤z≤P_z(y)+B_z(ξ).
2. From negative CA take 0<x≤c_x, z=b_z+ζ, 0<ζ≤p_z, 0≤y≤C_y(x)+P_y(ζ).
3. From positive AB take 0<x≤b_x, y=u+c_y+η, 0<η≤q_y, 0≤z≤Q_z(η)+B_z(x).
4. From positive CA take x=b_x+ξ, 0<ξ≤c_x, z in the Q range, and
       u+C_y(ξ) < y ≤ u+C_y(ξ)+Q_y(z).
5. From negative BC take y=u+η, 0<η≤c_y, 0<z≤b_z, 0≤x≤B_x(z)+C_x(η).

The pointwise mixed containments use precisely the given two fibers and the full singleton-axis displacement. In allocation 4 the positive rectangle contribution has original y=u+Q_y(z), so its shifted interval is contained by downward closure. The volumes, by Fubini, are respectively

    b_x area P + u area B,
    c_x area P + p_z area C,
    b_x area Q + q_y area B,
    c_x area Q,
    c_y area B + b_z area C.

The fourth term intentionally does NOT charge q_z area C. The other terms already suffice for the entire C budget.

Disjointness is explicit. Allocations 1 and 2 lie on opposite sides of x=c_x. Allocation 3 lies at y>u+c_y, while 1 lies at y≤u and 2 at y≤u+c_y. Allocation 4 lies at y>u, so avoids 1, and at x>b_x, so avoids 3. If it could meet 2, then x=b_x+ξ≤c_x and
    y≤C_y(x)+P_y(ζ)≤C_y(ξ)+u,
contrary to its defining strict lower bound. Allocation 5 lies at u<y≤u+c_y and z≤b_z, hence avoids 1,2,3. If it could meet 4, then x=b_x+ξ≤B_x(z)+C_x(η)≤b_x+C_x(η), implying ξ≤C_x(η) and therefore η≤C_y(ξ). This also contradicts the strict y lower bound in allocation 4. Boundary coincidences are measure zero. Empty width ranges allocate nothing, and the same formulas remain valid with zero widths.

Summing gives exactly

    I area P_R + J area B + K area C.

These three budgets dominate the corresponding pieces of the own bodies: D_Π(R) at x≤I, K_B at y≤J, K_C at z≤K. This follows from their actual pair projections and Fubini, not any assumption about equality of own volume and a rectangular envelope.

## 5. Tail accounting

Retain each remaining own tail in its original position:

- D_Π(R) where x>I;
- K_B where y>J;
- K_C where z>K.

All five allocations satisfy x≤I and y≤J, so the first two tails avoid them. Allocations 1,2,5 have z≤K. Allocation 3 has y>c_y and cannot meet K_C. Allocation 4 has y>u+C_y(ξ)≥C_y(x) at x=b_x+ξ whenever x is in C's range, so it cannot meet K_C either. The tails are mutually disjoint: B/C own x≤I, and C own y≤c_y≤J. Everything retained is automatically in the global body by keeping its own plane witness and zero contributions elsewhere.

Adding the five budgets and all tails proves the theorem.

## Reproduction

The independent checker constructs exact integer stage stocks with up to 16 internal R roots at both sides of the same median cut, using either atomic B,C or small actual B,C clusters. Nonnegative integer role weights include zeros and samples with an exact internal zero motif median (atomic version only). It computes the entire actual plane body by enumerating singleton stages and open intervals between exact scores, testing the achievable real sum interval, and using weighted chain dynamic programs. It checks the separate pair-body area partition, each of the five slab cardinality formulas, disjoint allocations and tails, and membership of every allocated lattice cell in the actual global plane body, not a hypothetical macro operator. The integer controls supplement but do not replace the continuous proof above.
