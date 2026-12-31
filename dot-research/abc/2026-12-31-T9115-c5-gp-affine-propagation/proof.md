# Exact affine-hull propagation of Grassmann–Plücker signs

A general deterministic necessary-condition algebraic closure for uniform oriented matroid sign constraints, with exact local completeness. It is stronger than simple pairwise parity/absolute-sign unit propagation but is not a realizability algorithm or a free H(16,3) solution. This packet does not claim the underlying affine-hull method novel in constraint programming.

## 1. GP signs as a disjunction of two affine Boolean forms

For any rank r≥2 real vector configuration with nonzero r-minors, write each ordered minor sign as a bit in GF(2), absorbing ordering parity into constants. Fix an ordered common (r−2)-set S and four additional labels a,b,c,d. The exact three-term alternating Plücker identity is
```
χ(S,a,b)χ(S,c,d) − χ(S,a,c)χ(S,b,d) + χ(S,a,d)χ(S,b,c) = 0
```
when χ here denotes the real determinants rather than just signs. This is the two-dimensional determinant identity after contraction of the common independent columns. All three products are nonzero. The three signed product signs p1,p2,p3 cannot all be equal. Writing signs as bits, this is exactly
```
(p1 xor p2 = 1) OR (p1 xor p3 = 1).
```
Each p_i is an affine GF(2) form involving two determinant sign variables. Denote the two comparison forms by f,g; each is an affine four-variable XOR (after possible cancellation).

Any known relative determinant signs, known Radon partition cofactor signs, and known supporting-hyperplane determinant-side relations are affine linear equations. Let A be their current affine solution subspace in the full sign-variable space. One GP relation excludes the simultaneous zero fibre of f,g.

## 2. Exact local affine abstraction theorem

For any nonempty affine GF(2) subspace A and affine forms f,g on A, let R={x∈A : f(x)=1 or g(x)=1}. The affine hull of R is computed exactly by Gaussian reduction of f and g against the current affine equations, using:
- If either form is constantly 1, nothing changes.
- If one is constantly 0, require the other to equal 1 (including contradiction when both are constantly zero).
- If the two reduced forms coincide, require this single form to equal 1.
- If the two forms differ by the constant 1, the disjunction is tautological.
- Otherwise, nothing changes.

Proof: the affine map L:A→GF(2)^2, x↦(f(x),g(x)), has an affine image of dimension 0, 1, or 2. In dimensions 0 and 1 the listed constant/equality/opposition cases exhaust the possibilities; remove the image point 00 if present and take the inverse image of the remaining affine hull. If the image has dimension 2, L is onto; removing the zero fibre retains exactly three noncollinear quotient points, which span GF(2)^2 affinely. Since each retained fibre is a full translate of ker L, their affine hull is all A. This proves the rules compute precisely aff(R), not merely some partial sound linear consequences. The empty affine hull is represented by inconsistency.

The general expression f,g need not be disjoint, nonzero, or homogeneous: using affine reduction automatically accommodates every known dependence and sign convention. Implementing this uses only exact XOR Gaussian elimination.

## 3. Greatest affine common fixed point

For each GP relation i define F_i(A)=aff(A∩R_i), with F_i(empty)=empty. This operator is monotone under inclusion, reductive and idempotent. Starting from any affine A_0 imposed by true necessary equations, repeatedly apply every relation until stable (any fair order). Every strict nonempty step decreases affine dimension by at least one, so there are at most m+1 strict steps for m determinant sign variables. The final A_* is the greatest common fixed affine subspace below A_0: any common fixed subspace B⊆A_0 stays contained at every step by monotonicity, hence in A_*. Accordingly the result is independent of fair update order, and can be computed in polynomial time in the number of sign variables and relation instances using bitset XOR elimination and repeated relation sweeps. This gives a rigorously defined affine relaxation of GP sign consistency across all ranks, rather than ad hoc pairwise parity propagation.

It is not the exact affine hull of simultaneous global solutions: on GF(2)^2 take four such two-form disjunctions, one excluding each individual point. Every single relation leaves three noncollinear points, so every local affine hull is the full plane; their global intersection is empty. Universal OM feasibility and especially realization remain much stronger.

Strictness relative to pairwise parity: on six orientation-adjusted sign variables x0,...,x5 set x0=x2 and x1=x3. The first two product signs coincide. The one GP constraint forces x0+x1+x4+x5=1. Originally there are 16 assignments, afterward 8, and the exact complete pairwise-equality/difference table is unchanged (only the two original equalities). Thus the new information is a genuinely four-variable XOR and cannot be encoded by a mere disjoint-set parity structure. If no absolute sign is selected, ordinary coordinate unit propagation gives nothing on this example. Strictness is an algebraic relaxation statement; not all arbitrary input sign systems come from physical stocks.

## 4. Application to physical six-set partition filtering

In actual C5 rank-five signs on 16 labels, there are C(16,5)=4368 determinant variables and C(16,3) C(13,4)=400400 GP instances. A true Q facet forces all exterior signed determinants to share sign after insertion-order parity. A known local Radon partition forces all six deletion-basis signs relative to the first, so both facts enter affine equations directly. Compress known pairwise parity components; reduce every GP disjunction in the remaining affine space. For each determinant variable recover its affine expression in free coordinates. Two expressions with identical vector coefficient imply a new exact relative sign, independently of any absolute orientation.

More strongly, a candidate Radon six-set partition specifies five relative sign equations. Substitute all six determinant variables' affine expressions. The five linear-form coefficient vectors have at most five rows; their exact nullspace relations yield the compatibility test on the prescribed five-bit RHS. Reject a candidate iff at least one such nullspace parity is violated. This uses the joint five-equation consistency, not only individual pair relations. No surviving candidate is assumed to be an actual orientation or physical realization. A prototype on selected genuine raw five-low orbits separately runs; this analytic packet does not count additional H16 exclusions.

## 5. Exhaustive independent local affine-hull control

The six-variable GP product signs are x0+x1, x2+x3, x4+x5, with ordering/alternating signs absorbed into the sign coordinates. The verification code enumerates every one of the 2,825 linear subspaces of GF(2)^6 by exact span extension, then all 26,387 distinct affine cosets. For each coset it determines the true satisfying points of this GP disjunction and independently builds their affine hull by point differences. It compares this exact hull both to direct image-based rules and to an independent Gaussian reduction implementation generated from all affine equations holding on the coset. All 26,387 comparisons match.

Cosets by affine dimension 0..6: 64,2016,10416,11160,2604,126,1. Rule categories: force A 1837, force B 2144, force equal 1837, unchanged open 15974, tautology/satisfied 4595. Exact deterministic canonical digest d49db677aa7855b1412f18b9af7d21463542b1e9009e3723bf4f98088d416fd3. The strict pairwise example and global-incompleteness example above are checked by explicit full assignment enumeration. The verification exits 0 and uses no external solver, numerical arithmetic or geometry simulation.
