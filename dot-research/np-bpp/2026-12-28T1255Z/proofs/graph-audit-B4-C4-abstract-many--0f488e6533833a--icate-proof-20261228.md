# Many verified quadratic equations: semantic cut-rank upper bound from crossing matrix bank and matched local signatures

2026-12-28, Graph/B4/C4. Pure finite-dimensional Boolean coefficient algebra and exact rational matrix rank. Distinct from vector quadratic cross-signature/output-touch DP (C4 confirmed): bounds rank of the actual Boolean acceptance tensor using a Walsh sum on residual crossing equations and disjoint matched local-signature rectangles. General UPPER bound only, not an exact formula for arbitrary multi-condition systems. No generic small parameters or count oracle.

## 1. Split the supplied equation span by its crossing coefficient map

Let actual binary coordinate variables split into a in GF2^u and b in GF2^v. Supply a finite list of polynomial equations Q_j(a,b)=0 of degree<=2, canonical squarefree GF2 coefficient representation (including constants). The intended support S is precisely their common zero set in this pure mathematical theorem; an actual physical use requires separate verification of that support scope. Let E be their polynomial LINEAR span. Taking any basis of E preserves exactly common zeros, since evaluation at an assignment is linear in coefficients.

For each Q∈E write uniquely

  Q(a,b)=c_Q+f_Q(a)+g_Q(b)+a^T B_Q b,

with local f_Q,g_Q zero constant and B_Q its crossing bilinear coefficient matrix. The linear map B:E→GF2^{u×v} has rank h (dimension of crossing matrix bank span). Compute its kernel K_0 by exact Gaussian elimination and take basis Q^0_1,...,Q^0_l, all with zero crossing mixed monomials. Choose h lifts Q^1_1,...,Q^1_h in E whose crossing matrices B_1,...,B_h form an independent basis of image B. Together these null-mixed equations and lifts form a basis of E by rank-nullity. Thus even if total number of equations very large, only h equations need retain nonzero crossing bilinear terms after this exact linear reorganization. No nonlinear equation rewriting presumed.

The zero-crossing equations impose equality of two local polynomial signatures:

  F(a)=(f^0_1(a),...,f^0_l(a)),
  G(b)=(g^0_1(b)+c^0_1,...,g^0_l(b)+c^0_l).

Specifically all Q^0_j=0 iff F(a)=G(b). Let A_sigma be the actual row assignments with F(a)=sigma, B_sigma actual column assignments with G(b)=sigma. Different signatures give disjoint rows AND columns. Only signatures attained on both sides can contribute nonzero support; let L be the number of these matched signatures. Zero-mixed equations can be arbitrary local quadratics, so these sets need not be affine. No support reconstruction by their affine hull is used.

One mechanically verifiable upper bound on L uses ranks ell_X,ell_Y of the local polynomial coefficient spans of f^0_j and g^0_j, excluding constants. For example the output F(a) is the product of the coefficient matrix of these polynomials and the actual local degree<=2 monomial evaluation vector. Its image lies in a linear subspace of dimension ell_X (actual image possibly nonlinear/smaller), so at most 2^ell_X values. Similarly G lies in an affine translate of dimension ell_Y. Therefore L<=2^min(ell_X,ell_Y). Empty kernel equations l=0 give a single empty common signature L=1. L itself can be acquired if actual local signature feasibility/count oracle is available; not claimed generically. This bound accounts for local equation coefficient dependencies, not merely number l of zero-mixed equations.

## 2. Walsh sum rank bound within each exact signature rectangle

The full Boolean acceptance matrix M(a,b)=1_S(a,b) has all zeros outside the matched B_sigma rectangles, and ranks add over these disjoint row and column blocks. Inside a given matched rectangle its remaining conditions are exactly Q^1_i=0, i=1..h. Their actual Boolean indicator has exact real expansion

  1[Q^1_i=0 all i] = 2^(-h) sum_{alpha in GF2^h} (-1)^{sum_i alpha_i Q^1_i(a,b)}.

This is character orthogonality on the h-equation value vector, valid even if their actual values have dependencies on a given restricted rectangle. Each term is a single signed quadratic-character matrix whose crossing bilinear matrix is B(alpha)=sum_i alpha_i B_i. On the full two-shore cubes its real rank is exactly 2^{rank_GF2 B(alpha)}: factor the mixed pairing through its two quotient coordinate maps, obtain the corresponding Walsh matrix, and multiply by signed local diagonal factors. Restriction to the actual row/column subsets A_sigma,B_sigma cannot increase rank. Rank of a sum of real matrices at most the sum of their ranks (column spans add). Therefore for each matched signature rectangle,

  rank_R M_sigma <= sum_{alpha in GF2^h} 2^{rank_GF2 B(alpha)}.

Multiplying by number L of matched rectangles gives the exact valid structural upper bound

  rank_R M <= L * sum_{alpha in GF2^h} 2^{rank_GF2 B(alpha)}.

No assertion that rank generally equals the sum: signed terms may cancel, row spans overlap, and some rectangles may have zero residual support. The bound is for the full Boolean (0/1) acceptance matrix, not the signed character matrix itself. This distinction matters for semantic cut tensor methods.

If h=0, there are NO residual crossing equations. Each matched signature rectangle is an allones matrix (all its zero-mixed constraints are satisfied), both row and column sets nonempty by definition. Its rank exactly1, and rectangles disjoint on both shores, so in this special case

  rank_R M = L

(over any field). This includes local-only constraints (one signature side constant) and arbitrary separate quadratic signature equality relations. Real solvability/rank not inferred merely from local polynomial span dimensions.

## 3. Smaller sufficient measured parameters and mechanical rank certificate

The crossing sum can be evaluated symbolically by enumerating all 2^h binary combinations and exactly computing their matrix ranks; useful when h measured small. No enumeration of actual words. A coarser entirely polynomial-time upper bound uses T=max possible rank of any crossing combination bounded by

  T <= min(rank_GF2 [B_1 ... B_h], rank_GF2 [B_1^T ... B_h^T]),

since image of any B(alpha) lies in span of all column images and likewise for transpose. More precisely use that computable right-hand number T_bound rather than claiming equality to actual max. Then rank_R M <= 2^{min(ell_X,ell_Y)+h+T_bound}. For h=0 the concatenated matrices are empty rank0. This is a polynomial symbolic verifiable sufficient bound on each actual cut's real semantic rank for a support defined by the supplied equations. The sharper measured sum can be much smaller because matrix combinations have different ranks.

Thus a supplied coordinate tree with small values of these measured quantities on all its cuts guarantees low semantic ranks, and the previously frozen exact actual pivot/tensor methods could exploit them IF actual pivot skeletons can also be acquired/verified via their separately required oracle. This note does not supply an arbitrary many-quadratic count oracle, generic favorable tree, or exact rank acquisition: the number of supplied equations could make the support counting oracle expensive despite this upper bound. It is not an unconditional exact decision theorem for multi-quadratic systems.

## 4. Strict abstract controls

(A) Pure zero-mixed equations a_i+b_i=0 on k bits each: h=0, ell_X=ell_Y=k, both local signature maps identity, L=2^k, acceptance matrix identity rank2^k. This attains the exact h=0 formula. If instead use one zero-mixed equation a1 a2 + b1 b2=0 on two bits each, local signatures are nonlinear but each attains0 and1, L=2 and rank exactly2; the two disjoint rectangles, not their affine hulls, give the exact rank.

(B) One crossing equation q=a dot b on t bits each, h=1 (assuming t>=1), L=1, all local signatures empty. Crossing rank sum=1+2^t, actual real rank=2^t by the preceding exact single-quadratic theorem, showing the general bound can be loose. Add independent extra left x and right y bits with q=a dot b+x+y. Here neither local sign factors through the mixed quotient, so the exact rank becomes 2^t+1, attaining the bound. This also follows from the rank-one update lemma.

(C) Combine k separate local signature equalities w_L=w_R with residual q=a dot b+x+y (using disjoint additional variables). Then h=1 and L=2^k, every matched signature rectangle has exact rank 2^t+1, giving rank 2^k(2^t+1). This ATTAINS the product rank bound, while the total supplied equation list has k+1 rows. It illustrates why matched-signature multiplicity must be counted even with one crossing matrix bank dimension. These examples are ordinary finite Boolean supports and not a native physical construction or algorithm lower bound.

No generic small crossing bank, local signature rank, matched count, semantic cut rank, or solver result. This is a structural upper certificate for the exact supplied equations only, compatible with but distinct from vector cross-signature decision DPs.
