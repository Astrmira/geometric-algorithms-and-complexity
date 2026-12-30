# Actual projected matrix-output dual rank law: improved symmetric and alternating multiplicity thresholds

2026-12-27. C4. Short independent supplement to verified matrix hyperbolic recourse and tensor symplectic extension. Their earlier private-bank lemma sufficed by making Y->XY^T+B(Y) surjective onto ALL Mat_r(K), yielding h>=2r+3. The actual physical/profile output is only P=im pi, and its dual matrices have additional symmetry. Using their real rank enumerator gives strictly smaller sufficient multiplicity: h>=r+4 for arbitrary symmetric actual dual, h>=r+1 for alternating actual dual. Arbitrary binary-linear perturbations and actual physical backfill retained. No generic favorable bank acquisition, no broader NP result.

## 1. True projected response rank and measured dual rank spectrum

Let K=GF(2^s), Q=2^s. On a verified actual private bank X,Y in Mat_(r,h)(K) the translated local change in P has the representation

    g(X,Y)=pi(XY^T)+A_P(X)+B_P(Y),

where pi:Mat_r(K)->P is a true surjective binary-linear map and A_P,B_P arbitrary binary-linear with actual constant change absorbed into target. This holds under exactly the previous genuine actual bank identity pol_q=pi(XY'^T+X'Y^T) inside the true linear quotient kernel: subtract pi(XY^T) from actual translated q and its zero polar proves true linear difference. Unlike prior proof do NOT lift these corrections and desired target to full matrix space; keep exact projected output P.

Use absolute trace pairing on all entry coordinates. For each binary-linear functional ℓ in P*, identify its UNIQUE dual matrix M=pi* ℓ by

    ℓ(pi(Z))=Tr(sum_ab M_ab Z_ab).

Since pi surjective, pi* injective. Let Delta=im pi* be actual dual coefficient matrix space, computed directly from physical feature polynomials / selected output basis. For fixed X, the binary map Y->pi(XY^T)+B_P(Y) fails onto P iff some nonzero ℓ annihilates its image, equivalently

    M^T X + B_P* ℓ =0,

where adjoint B_P* uses output dual and actual trace pairing on r-by-h matrices. Thus for M≠0 of field rank t, uniform X satisfies this equation with probability <=Q^(-ht), since its h columns independent uniform and M^T image dimension t. No assumption B_P field-linear. Union over ACTUAL dual Delta (not all Mat_r) gives exact upper

    p_fail <= sum_(M in Delta, M!=0) Q^(-h rank_K M)
             = sum_(t>=1) A_t Q^(-ht),                   (1)

where A_t is actual number of rank-t dual matrices. If desired compute A_t by exact finite enumeration for measured small dim Delta, or bound using structure. A verified min nonzero rank t0 and dimension p=dim_GF(2)Delta also gives (2^p−1)Q^(-h t0); no claim favorable minrank generic. Choosing random X then verifying actual projected response rank and Gaussian for desired P target works with success at least one minus (1); do not require larger full-matrix map surjective. Deterministic conditional expectation can enumerate only 2^p dual matrices (each bad event a true binary affine system in X coordinates conditioned on prefix); if its sum <1, coordinate choices achieve zero bad events. Constant success random uses actual field bit coordinates, no cardinality enumeration.

Previous actual affine image lemma now applies directly with local target e: solve true L quotient for v0, desired change inside P, take verified bank and (1) to produce X,Y. Compose local exact image subspaces by Gaussian and verified physical backfill just as before. No changes to genuine pair/multiplicity kernel hypotheses, only required number h reduces.

## 2. Rank counts for symmetric and alternating actual dual spaces

For actual symmetric coefficient matrices M_j=S T_j in center-fixed simple matrix factors, every member of Delta is symmetric (binary combinations of actual coefficients). Count all rank-t symmetric matrices over K. Their radical is a unique (r−t)-dimensional K-subspace. Number of such subspaces

    [r choose t]_Q
      = prod_(i=0)^(t−1)(Q^r−Q^i)/(Q^t−Q^i)
      <=4 Q^(t(r−t)).

Proof by ordered independent t-vectors divided by ordered bases (or use duality for codimension), denominator product >=1/4 as earlier rank-count lemma. For a fixed radical R, a symmetric bilinear form with radical exactly R is the pullback of a NONDEGENERATE symmetric form on quotient dimension t. Bound their count by all symmetric forms there, exactly Q^(t(t+1)/2) free upper triangular entries. Thus

    # symmetric rank t <=4 Q^(rt−t(t−1)/2).

No claim all possible symmetric forms occur in actual dual; this is a valid upper for Delta. In (1), if h>=r+4,

    p_fail <=4 sum_(t>=1) Q^(-(h−r)t−t(t−1)/2)
            <=4 sum_(t>=1) Q^(-4t)
            <=4/15.

This strictly reduces the sufficient multiplicity from 2r+3 for r>1. For r=1 scalar slope lemma already stronger; use best available bound. Random success>=11/15, independent of arbitrary binary-linear perturbations, actual output rank and field size.

If EVERY actual dual matrix alternating (zero diagonal, symmetric char2), rank t is even and t>=2 when nonzero (nondegenerate alternating quotient necessarily direct sum hyperbolic pairs). Same radical count, and at most Q^(t(t−1)/2) alternating forms on quotient. Thus

    # alternating rank t <=4 Q^(rt−t(t+1)/2).

For h>=r+1 and even t>=2, exponent (h−r)t+t(t+1)/2 >= (5/2)t. Writing t=2j,

    p_fail <=4 sum_(j>=1) Q^(-5j) <=4/31.

Hence for this strict measured dual form condition, actual matrix multiplicity h>=r+1 gives success>=27/31. No assertion all actual polar coefficient matrices in symplectic blocks necessarily alternating: when the multiplicity form is alternating, S T_j may be symmetric with nonzero diagonals. We use the alternating bound ONLY if the actual dual matrices are verified alternating. In the strict symplectic-type source having gamma nonalternating, actual g cross-polars indeed yield alternating coefficients; more generally if gamma nonalternating, alternation of actual B_j forces diagonals of S T_j zero via evaluating one row-coordinate on a nonzero self-norm multiplicity vector.

## 3. Consequences for the already genuine source carriers

On previous D4 source orthogonal-type Mat_r(K) factors with symmetric g coordinates, actual dual is symmetric. Last multiplicity pair observed, so h_total>=r+5 leaves >=r+4 free K-hyperbolic pairs. Previous faithful physical source formula holds with this smaller parameter (still h_total>=2), no new rows or changed source semantics. 
On previous symplectic-type D4 source with S alternating, gamma identity nonalternating, actual cross-only coefficient matrices E_ab+E_ba, Delta alternating. Last multiplicity coordinate observed, normzero core on first t−1 rows has alternating rank >=t−3; t>=2r+5 leaves rank >=2(r+1), enough for enhanced threshold. Earlier t>=4r+10 was conservative under full-matrix surjectivity requirement. All actual OR3 compilation counts scale under same formulas, no new replay. This is a real improved structural sufficient condition, not generic small multiplicity requirement.

For completeness if an independently verified conjugate-Hermitian matrix bank is acquired over K=GF(q0²), with pi trace-pairing coefficient matrices Hermitian relative to field conjugation and quadratic map pi(bar X Y^T), same (1) uses uniformly distributed bar X. Rank-t Hermitian forms have K-linear radical, quotient Hermitian form count q0^(t²)=Q^(t²/2) (diagonal in fixed field, offdiagonal pair one free K entry). Thus #rank t <=4 Q^(rt−t²/2) and h>=r+2 yields fail<=4 sum_(t>=1)Q^(-(5/2)t)<=4/31 since Q>=4. This is only a projected-rank lemma IF the actual Hermitian bank and correction hypotheses are verified; no assertion such banks exist on all unitary factors in this supplement.

Scope: exact profile output rank estimates for verified actual private banks, not arbitrary raw source solver, no generic minrank or multiplicity. All original physical chart/output conditions retained; failure of bank or rank enumeration is not original NO.
