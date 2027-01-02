# Exact quadratic row characterization of uniform rank-three single-element extensions

This strengthens the previously frozen necessary rank-two row-prefix formula (manifest 88b4c35bc881d085746bad7a10fc4605a0b547282be866171e99e811e0a01673). The row constraints are in fact sufficient for **all the uniform rank-three signed GP identities**, including those with the new point as pivot. Acyclicity is a separate condition, enforced by one clause per new four-circuit. The old unsatisfiable formula without those acyclicity clauses remains a valid even weaker necessary relaxation and needs no change.

## 1. Exact row consistency at each old pivot

Let χ be the fixed old uniform rank-three chirotope on n labels. Choose arbitrary Boolean signs χ(i,j,x) for a new label x, giving a uniform alternating sign table on n+1 labels. At every old pivot p, the old sign pairs χ_p(i,j)=χ(p,i,j) form its rank-two contraction. Choose an old reference u≠p. Reorient each other old ray j by s_j=χ(p,u,j), which puts it in the positive open half-circle relative to u. They have a strict angular order determined by s_a s_b χ(p,a,b)>0. For the new ray set L=χ(p,u,x), and denote l_j=χ(p,j,x). The row-prefix requirement is that the sequence of signs s_j L l_j in the old order be a positive prefix followed by a negative suffix.

This requirement is equivalent to extending the **entire rank-two contraction at p**, not merely some of its triangles: realize the reference ray at angle 0 and the reoriented old rays by arbitrary strictly increasing angles in (0,π) in their given order. Choose a new angle in the gap determined by the prefix (including the gaps before all old rays and after all old rays in the open semicircle). Reverse all earlier reorientations, including that of the new ray. Every old and new pair sign in the contraction is now represented by genuine planar ray determinants. Hence every rank-two GP relation for **all** its quadruples holds, in particular every one containing any three old rays and the new ray. These are precisely all rank-three three-term GP identities with old pivot p involving x. Conversely any valid rank-two extension has this prefix property. Each adjacent old pair requires exactly the two three-literal clauses from the preceding row-prefix theorem; all old pivots together require 2n(n−3) clauses.

We thus have all GP relations with old pivot, including every relation on a five-set containing x and pivot in its other four labels. The following local redundancy lemma supplies the apparently missing relations with x itself as pivot.

## 2. Five-label GP redundancy by rank-two duality

**Lemma.** Let χ be any uniform alternating rank-three sign table on a set K of five labels, not assumed to be acyclic or even a chirotope. Fix x∈K. If the three-term GP sign relation holds with every pivot p∈K\{x}, then it also holds with pivot x.

Choose a fixed orientation of the five-element order and define a rank-two alternating sign table ψ by complementary signs:

    ψ(i,j) = ε(i,j,k,l,m) χ(k,l,m),

where (k,l,m) is the complement of {i,j} in any order, and ε is the sign of the permutation (i,j,k,l,m) in the chosen global orientation. Changing the complement order reverses both factors consistently, so ψ is well-defined and alternating.

For a pivot p and the other labels a,b,c,d, the rank-three GP signs are

    χ(p,a,b)χ(p,c,d),
    -χ(p,a,c)χ(p,b,d),
    χ(p,a,d)χ(p,b,c).

They are exactly the rank-two GP signs

    ψ(a,b)ψ(c,d),
    -ψ(a,c)ψ(b,d),
    ψ(a,d)ψ(b,c)

on its complementary four-set. To check the parity explicitly, use (p,a,b,c,d) as the temporary orientation of the five-set. The ψ factors in the first product have both parity +, the two middle-product factors both parity −, and the last-product factors both parity +; in each product the parity factors cancel. The minus in the middle GP term is consequently preserved. Changing the global orientation multiplies every ψ sign by the same common sign and has no effect on the products.

The assumed four old-pivot relations therefore say precisely that the rank-two GP sign law holds for every four-subset of K containing x (the pivot is the missing label). In ψ, reorient each other label i by ψ(x,i), leaving x unchanged, so the new ψ'(x,i)=+ for all four i. For every triple i,j,k among those four labels the GP signs on x,i,j,k reduce to

    ψ'(j,k), -ψ'(i,k), ψ'(i,j).

If the tournament of pair comparisons on the four labels had a directed three-cycle, choose its cyclic order i,j,k; these three displayed signs would all be positive (equivalently all negative in the reverse orientation), contradicting the given GP law. Thus the tournament is transitive, giving a strict total order. Realize x by angle 0 and those four rays in the resulting order at strictly increasing angles between 0 and π. This realizes every ψ' pair sign. The actual two-dimensional determinant GP relation for the quadruple excluding x consequently holds in this representation. Reversing reorientations multiplies all three terms by the same product of reorientation signs, preserving the relation. Complementary duality then gives exactly the omitted rank-three GP identity with pivot x. □

Apply the lemma independently to each five-set formed by x and four old labels. This exhausts every rank-three three-term GP relation that could involve x with x as pivot. All other GP relations are inherited or supplied by §1. Hence the quadratic row-prefix constraints are equivalent to the entire uniform rank-three alternating chirotope GP sign system for the extension. We use the usual uniform rank-three chirotope sign-axiom convention of the preceding project (alternating nonzero triple signs and these three-term signed GP identities).

## 3. Acyclicity kept separate, and the exact six-hull no-seven SAT encoding

Uniform GP does **not** assert acyclicity. For each sorted old triple a<b<c, the new four-circuit abc,x has alternating signs

    χ(b,c,x), -χ(a,c,x), χ(a,b,x), -χ(a,b,c).

Its first three must not all equal the fixed last sign s=−χ(a,b,c). Thus add the single clause

    (-s χ(b,c,x) OR s χ(a,c,x) OR -s χ(a,b,x)).

All old-only four-circuits are already acyclic. In a uniform rank-three table this is exactly the remaining acyclicity condition (there can be no positive lower-cardinality circuit). Therefore the old row constraints plus these binom(n,3) circuit clauses are equivalent to a complete **uniform acyclic rank-three abstract extension**, not merely a necessary relaxation.

For the opposite-gate six-hull class, add the exact hull support and gate separation signs and the prior exact four-point nonconvexity auxiliary definitions (8 binom(n,3) clauses). For every old convex six, add one clause requiring that some triple of it together with x is nonconvex. This is necessary and sufficient for no new convex seven, by the oriented triangle-containment characterization of convexity in a uniform acyclic rank-three table and convexity heredity. Thus the full Boolean formula consisting of quadratic row-prefix constraints, one acyclicity clause per old triple, the exact convex-four and convex-seven clauses, and genuine hull/gate signs is now an **exact complete single-element extension SAT encoding** in this abstract class. It need not give a Euclidean realizable point extension (physical realization remains a separate condition).

The exact size is binom(n,2)+binom(n,3) variables, 2n(n−3) row clauses, 9 binom(n,3) acyclicity and four-point definitions, one clause per old convex six, and the linear genuine hull/gate clauses. The old direct-axiom formulation had a separate O(n^4) five-set family of GP checks; none are needed in the compact exact encoding. This is a general structural theorem, not a universal ES(7) cardinality bound.

## 4. Independent full finite controls

Run the included standard-library verify.py. It exhaustively tests all 2^10=1,024 uniform alternating five-label sign tables, checks all 15,360 dual-product-term identities exactly, and verifies every choice of omitted pivot. For a fixed designated new x, 384 tables satisfy all four old-pivot GP laws and none violates the omitted law. Among those with acyclic old restriction there are 336, and 264 are also acyclic on all five labels. These counts explicitly show the distinction between uniform GP and acyclicity.

Separately, seven deterministic general-position integer old stocks on 4, 5 and 6 labels are tested. For each, enumerate every assignment of its new pair signs. The direct full GP predicate (all five-subsets with the new label, all pivots) equals the independent adjacent-row prefix predicate on every one of 100,480 assignments in total. The separate acyclic circuit controls agree with the full extension characterization. This finite control is independent of the general duality proof and uses no SAT solver or floating-point arithmetic.
