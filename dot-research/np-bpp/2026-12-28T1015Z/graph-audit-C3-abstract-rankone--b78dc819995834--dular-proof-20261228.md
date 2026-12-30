# Rank-one subspace selection under a shared-rank budget: exact dense-flat formula and sharp additive bound

Pure finite-field linear algebra. This complements C3's fixed/shared-Z derivative bank and prior Graph incremental overlap formula. We study measured, explicit labeled subspace families only; no assertion that a favorable bank exists, and in particular no primal-direction independence assertion for selected overlapping directions.

## 1. Intrinsic cost and exact dense-flat optimization

Let E be the span of m given nonzero binary vectors a_i (one-dimensional subspaces U_i = <a_i>, indexed even when equal), D = dim E. A selected index set I incurs shared dimension

c(I) = dim Z_*(I), where Z_*(I)=sum_{i in I}(U_i ∩ sum_{j in I minus i} U_j).

By the intrinsic quotient-directness identity (C3), Z_*(I) is the minimum subspace one must quotient by to make the surviving image subspaces independent as a direct sum. For rank one, the intersection in each summand is either zero or U_i itself. Thus Z_*(I) is precisely the span of the non-coloop elements of the selected vector matroid: a selected line is included exactly when its vector lies in the span of the other selected vectors. This criterion includes parallel labeled elements.

A flat F of the whole bank is a set F = {i : a_i in span(a_j: j in F)}. Write r(F) for its rank, d(F) = |F| - r(F). For any integer shared-rank budget r >= 0, define C_r = max{|I| : c(I)<=r}. Then

C_r = D + max_{F a flat, r(F)<=r} d(F).

Proof (lower bound). Choose any such flat F and retain every element indexed by F. Add a set J of outside elements whose images form a basis of E/span(F). The size is |F| + D - r(F). Any linear dependence on F union J must have zero coefficients on J by quotient independence. Consequently every potentially non-coloop element of F union J lies in F, so c(F union J) <= r(F) <= r. This uses only directness modulo span(F), not equality of the intrinsic cost to r(F).

Proof (upper bound). Given feasible I, let Z=Z_*(I). Since Z is spanned by actual selected vectors, the flat F={i:a_i in Z} satisfies span(F)=Z and r(F)<=r. The images of the selected outside elements are independent modulo Z; this is immediate because an outside element is a coloop among I and any dependence modulo Z would express some one of these outside vectors as a combination of other selected vectors, using the fact that Z is spanned by selected vectors lying in Z. Hence |I|<=|F|+D-r(F). Taking maxima yields the formula. The proof also establishes existence of an optimizer with global span E, and any feasible I can be extended to global span by adding independent vectors, without changing Z_*(I).

Equivalently the maximum nullity can be taken over arbitrary subsets of rank at most r, as taking the flat closure does not increase rank and cannot decrease cardinality.

## 2. Sharp additive bound, small budgets, and weighted counterpart

Assume distinct nonzero vectors over GF(2) (one line per index). With r' = min(r,D),

0 <= C_r-D <= 2^{r'}-1-r'.

Indeed a t-dimensional binary subspace has at most 2^t-1 nonzero vectors, so |F|-t<=2^t-1-t, nondecreasing in t>=0. The bound is sharp: take a complete nonzero vector dictionary in an r'-dimensional subspace and extend it by D-r' additional independent vectors outside. Its maximum allowed size is exactly D+2^{r'}-1-r'. In particular C_0=C_1=D; for r=2 and D>=2, C_2=D+1 exactly when three distinct bank vectors satisfy a+b+c=0, and otherwise C_2=D. Detecting the extra unit can be done by dictionary lookup of pair sums. For duplicate vectors the distinct-line additive bound does not apply; multiplicities are retained by the exact flat formula.

For nonnegative weights w_i on labeled vectors, the exact weighted optimum is

max_{F flat, r(F)<=r} [sum_{i in F}w_i + MWB(E/span(F))],

where MWB is the maximum weight basis among the quotient images of outside labeled elements. The lower-bound construction above applies to each F. For the upper bound use the same intrinsic Z and F as before; selected outside elements are independent and can be extended to a quotient basis without reducing weight. A maximum weight basis is ordinary vector-matroid greedy. This equality does not require solving the dense-flat optimization in polynomial time when r varies. One can enumerate spanning sets of at most r bank vectors to generate all eligible flats; that standard measured enumeration is already related to C3's earlier unknown-Z proof and is not the contribution here.

Zero subspaces, if present in a purely abstract bank, may simply be included with nonnegative weight and no shared cost; their count or weight is added separately. This is not a statement that arbitrary physical primal candidates with zero quotient derivative can be included simultaneously: C3's derivative application separately requires primal independence and handles actual stabilizer directions.

## 3. Monotonicity does not imply submodularity or supermodularity

For arbitrary subspaces U_i, I subset J implies each old summand U_i ∩ sum_{k in I minus i}U_k is contained in its new summand, hence Z_*(I) subset Z_*(J) and c(I)<=c(J). This monotonicity is exact.

Neither diminishing nor increasing marginal returns hold, even for distinct rank-one binary vectors:

Non-submodularity. Let a,b independent and e=a+b. For A={a}, B={a,b}, the marginal c(A+e)-c(A)=0 because two distinct binary lines are independent. But c(B+e)-c(B)=2 because the three lines make a rank-two circuit, and all are non-coloops. Thus marginal increases from 0 to 2.

Non-supermodularity. Let a,b,c independent. Take A={a,b}, B={a,b,c,a+c,b+c}, and e=a+b (not in B). All five elements of B are non-coloops: a,c,a+c and b,c,b+c are circuits, so Z_*(B)=<a,b,c>. Adding e to B cannot increase this already full three-dimensional shared space. In contrast adding e to A increases c from 0 to 2. Thus the marginal decreases from 2 to 0. No duplicate directions are involved.

These examples exclude directly invoking a submodular or supermodular optimization theorem for the intrinsic shared rank c. They do not exclude other optimization methods or an algorithm on a separately verified structured family.

## 4. Scope

The exact formula is a structural reformulation for rank-one measured subspace selection and makes the allowed excess over ordinary rank quantitatively explicit. It is distinct from the previously established fixed-Z quotient-direct selection and unknown-Z enumeration (C3), which also handles rank two via linear matroid parity. No generic favorable shared rank, no universal FPT selection, no general complexity conclusion, and no primal-direction independence after allowing shared overlap are claimed. All statements concern finite explicit vector dictionaries.
