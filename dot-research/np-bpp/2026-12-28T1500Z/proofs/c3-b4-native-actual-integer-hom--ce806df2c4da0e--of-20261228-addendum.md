# The 27-adic row-norm bridge between real circles and the ternary common-S law

## Scope

This is a concise algebraic connection between the C3 real equal-row-norm circle formulation, B4's actual GF(3) common-S quadratic minority-consensus closure, and the earlier exact integer/primitive-lattice projection methods. It reuses, not duplicates, their saturation and optimization backends. The new equivalence is the precise first nontrivial 3-adic level of the real row squared norms, together with its compatible actual target-containing affine integer image. No raw input or hidden target was used. The two fixed analytic controls are small proper cubic stocks; no generic dimension shrink/solver is claimed.

The actual A is the positive proper cubic incidence, and an exact binary word x has A x=1. Its integer homogeneous encoding is z=3x-1, so A z=0 and z≡-1 on every actual coordinate modulo 3. The real circle normal vector is h_x=z/2. We work with integer vectors, not merely lifts of arbitrary ternary vectors whose exact integer row equations have not been checked.

## 1. Exact 27-adic row norm identity and local equivalence

Let z be ANY integer vector with A z=0 and z_v≡-1 mod3 for all actual material IDs v. Put y=(z+1)/3 entrywise; it is integer and A y=1 over the integers, since every row has three materials. Define the real integer squared row norm and ternary row scalar

    M_r(z)=sum_{v in r} z_v^2,
    S_r(y)=sum_{v in r} y_v^2 mod3.

Expanding z=3y-1 and using the actual integer row sum y=1 gives

    M_r(z) = -3 + 9 sum_{v in r} y_v^2.                      (1)

In particular all row norms are automatically congruent to 6 modulo9, with no Boolean information yet. Equality of row norms modulo27 is EXACTLY equality of the ternary S_r values. The prescribed target value M_r≡6 mod27 corresponds to S_r=1, while mere pairwise equal norms modulo27 allows the componentwise common shifts below. This is why the first informative level is the third power of 3, not modulo3 or modulo9.

Locally, for shared material v and owner r with other two material entries i,j define w_(rv)(z)=z_i-z_j. By the homogeneous row sum,

    2 M_r(z)=3 z_v^2+w_(rv)(z)^2.                            (2)

Moreover w_(rv)(z)=3(y_i-y_j). Comparing two owners of the same actual material in (2), and noting 2 is a unit modulo27, shows

    M_r(z)=M_s(z) mod27
    iff (y_i-y_j)^2=(y_(i')-y_(j'))^2 mod3.

This is exactly the equality of the zero-difference minority indicators, since squares in GF(3) are 0 and 1. Thus the local real absolute-difference consensus constraint underlying the circle is the same quadratic identity at this precise 3-adic level (with the mod3 congruence and integer row equations already enforced). One must divide the factor nine in (1)/(2) before applying the field constraint; simply reducing the real normalized h_x coordinates modulo3 loses the target, since they are constant there.

To show physical decoding explicitly, reduce y modulo3. On each actual row its sum is 1, so its triple is (m,m,m+1), up to permutation, with unique minority. This is the earlier B4/C3 ternary local onehot law. Its S_r equals 2m^2+(m+1)^2=1-m in GF(3). If the S_r values are common on each connected material cooccurrence component (equivalently norm congruence propagates along owner pairs), the row's m is a componentwide constant. Then

    x_v = y_v + (S_component-1)  mod3

is a genuine binary bit, taking values 0 and 1, and every original actual row has exactly one 1. Interpret the residues as integers and verify A x=1, W=N/3. If the incidence is disconnected one may choose this shift separately on each component; no common global sign/shift is needed. Conversely a true binary x gives integer z with M_r=6 exactly, hence the norm congruence. Thus real equal-row-norm search on the special integer homogeneous coset implies an exact target, but exact equality over R is stronger than necessary: modulo27 already suffices via the ternary decoder. This is a mod-27 certificate, not a claim that any arbitrary modular q solution can be lifted as an integer vector.

## 2. Exact primitive integer image and compatible ternary chart restriction

Let K be any rational homogeneous subspace of ker_R A verified to contain every true target ray z=3x-1 (for example after the earlier real sign-line/star saturation). Put Lambda=K intersect Z^N. This is a saturated integer lattice: if an integer vector v satisfies a nonzero integer multiple k v in Lambda, then v itself is in the rational linear subspace K and hence in Lambda. Its rank d is dim_R K. Compute an integer lattice basis B for Lambda by the existing exact Smith/Hermite integer kernel method, clearing rational denominators of the actual homogeneous equations. The integer kernel lattice, not merely a rational basis rounded into integers, is required.

Solve the linear congruences B c≡-1 mod3. If no solution exists, there can be no true exact target. If one exists choose an integer representative c0 of a solution and set z0=B c0, y0=(z0+1)/3, which are integers and satisfy the actual exact row equations. Every other z in Lambda with the required residue is precisely of the form z0+3 lambda with lambda in Lambda, since z-z0 is divisible by three entrywise and lies in the rational subspace. Conversely every such z has the same residue and lies in Lambda. The corresponding integer y values are exactly y0+Lambda.

Reduce this family modulo3. The ternary affine image is

    Y3 = y0 + (Lambda mod3) = y0 + span_GF3(B mod3).          (3)

It retains every true binary target, since its z belongs to the prescribed target-containing lattice and y=x for the true z. It is an exact projection of the integer-liftable chart, not an assertion that all modular solutions of A y=1 have an integer lift. Because Lambda is saturated, its quotient in Z^N is torsion-free and free, so an integer basis of Lambda extends to a unimodular basis of Z^N. Equivalently Lambda intersect 3Z^N=3Lambda. Therefore B mod3 has rank exactly d. Thus (3) has affine dimension d_R of the measured real subspace, and is a subset of the actual GF(3) affine system. It can be intersected with any other verified target-containing ternary affine chart (e.g. the B4 common-S cancellation constraints) by Gaussian elimination, preserving all true targets; inconsistency rejects the exact YES case.

The exact problem on this image is now to find a ternary y satisfying the common S quadratics in each connected component (or the prescribed S=1 quadratics, which every true target itself satisfies). On finding such a y in (3), one can lift its coefficient residues back to integers by the formula y0+B t if an integer witness is desired, and the minority-consensus decoder above produces a true actual binary exact word regardless of the amplitudes of that integer representative. Conversely a true target provides such a y. This is an exact reformulation and a potentially useful cross-field rank restriction, not a generic solver for those quadratic equations. The decoded x need not be the same integer y; it is checked physically. The extra selected material scaling restrictions of the real chart do not have to be preserved under an arbitrary global ternary shift of y: the decoded x is exact and hence its true z belongs to every target-containing real chart by the initial premise.

If the actual ternary chart has larger dimension than the real one, this image can strictly shrink it. If dimensions are equal, dimension comparison ALONE does not establish any additional shrink, nor does it prove equality of the two affine spaces without exact image comparison. In the parent's separate finite actual N2115 diagnostic the real dimension was 172 and the stabilized common-S GF3 chart dimension was also 172; the local real sign-line plateau had no rank drop. These equal measured dimensions give no rank-size advantage by themselves. This author did not inspect or compare the actual image matrices, and does not assert an intersection effect not verified. The primitive-lattice theorem itself has no universal bound forcing d to be polylogarithmic.

## 3. Fixed exact controls

On the fixed nine-material Latin stock with rows (a_i,b_j,c_(i+j mod3)), the actual real affine equations force the coordinates constant within each of the three parts: subtract the equations for two different i, then vary j around the cyclic group, to see the differences in each part must be constant and sum to zero over the group, hence zero over R. The remaining real constraint is a+b+c=1. Thus its integer affine solutions are exactly the part-constant integral triples with sum1, giving a ternary image of dimension two, containing nine profiles. The full GF(3) affine system, by independent enumeration on all 3^9 ternary vectors, has 27 solutions (dimension three). Exactly nine are common-S and all nine belong to the integer-liftable part-constant ternary image. This is a strict actual small-stock demonstration of image rank 3 to 2, not just a rank inequality. The exact replay checks the common-S decoder of all nine.

On the previously declared forced-one proper N21 base (three payload rows (a_t,a_(3+t),b_t), private equality groups), choose any true exact x with the a-group private pair of one designated group (p,q)=(1,0). Both private variables occur in exactly that group's three rows. Keeping all other coordinates fixed, replace that pair in the integer y by (2,-1). Every integer row sum remains 1. The corresponding z=3y-1 has squared row norms 6 on the unaffected rows and 42 in that group. Both are 6 modulo9, but have residues 6 and 15 modulo27; common S fails. Instead replace the pair by (4,-3). Every integer row sum still remains 1; now its affected row norm is 222 and the unaffected norm 6. They are genuinely unequal over R, but both have residue 6 modulo27. Common S holds and the actual binary decoder returns an exact word (here y mod3 is the original x). Thus mod9 is automatic and inadequate, and mod27 can certify an exact target without an exact equal-real-norm vector at the measured integer representative. The finite replay checks all row equations, norms, congruences, and decoders with integer arithmetic. No new raw family or universal solver is inferred from these controls.

This bridge explains how the real row-circle and odd-prime quadratic local laws are not unrelated tricks: at integer residue -1 in the real homogeneous material lattice, their row squared norm condition has a precise first nontrivial 3-adic meaning at modulus 27. Its acquisition remains conditional on the target-safe lattice chart and on solving the resulting ternary quadratic constraints. The universal promised gap algorithm remains open.
