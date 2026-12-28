# Nonlinear quadratic virtual readout certificates: exact Gauss Gram identities and degree-two characteristic bridge

Graph, 2026-12-28. Abstract constructive nonlinear proof extension on the FULL actual Boolean material cube. Credit earlier B4 Veronese quadratic feature support, positive indicator certificates, and C3/B4 exact quadratic Gauss calculations. Distinct here: verify full-cube positive identities of nonlinear virtual readout atoms by a rational Gram matrix of quadratic characters, without expanding dense actual-bit polynomials or assuming low affine rank of those atoms. Gives a mechanical measured degree-two failure-tester acquisition and prefix conversion. It has no universal structural small-bank or positive lower guarantee.

## 1. Actual full-cube objective and verified nonlinear readouts

Let x∈{0,1}^N be every possible original physical word, independent variables, not a restricted odd chart or a selected target set. A quadratic readout q(x) is a supplied exact GF2 squarefree polynomial of degree at most two in these actual material IDs; affine and constant readouts are allowed. Define its character χ_q(x)=(-1)^{q(x)}. A local nonlinear virtual atom on a verified list q_1,...,q_k and profile b∈GF2^k is the true Boolean indicator

    I_{q,b}(x)=1[(q_1(x),...,q_k(x))=b].

No independence of q_j, no surjectivity of their joint profile, and no hidden phase assumption is needed. It is pointwise nonnegative for every actual word. The Fourier-in-profile identity is exact:

    I_{q,b}(x)=2^{-k} Σ_{a∈GF2^k} (-1)^{a·b} χ_{Σ a_j q_j}(x).       (1)

This is just the character expansion of one profile indicator evaluated at its actual readouts. The XOR sum of quadratic polynomials is still quadratic, regardless of how many actual material bits their supports involve. Some terms can coincide or cancel; deduplicate literal squarefree coefficient arrays (and optionally use χ_{q+1}=−χ_q).

Take any explicit rational objective F(x) already expressed as a finite linear combination of such characters. In particular the actual count-one failure objective Q_fail is a sum of the five mutually exclusive forbidden-pattern indicators per original proper row; each is an ordinary indicator of three actual linear bit readouts, with at most eight linear Walsh terms from (1). This is an O(N)-term explicit objective with actual physical multiplicities. A linear weighted defect or weight expression is also such an objective. The desired certificate is

    F(x)=β+Σ_{a in selected atoms} λ_a I_a(x),   λ_a≥0       (2)

for EVERY actual Boolean assignment. If F=Q_fail then β is a genuine allword count-one lower, and legal D≥2β/3 by cubic degree counting (or the separately verified sharper integer conversion). No source decoder or assumption x is odd is used.

## 2. Exact rational Gauss Gram identity verification

Collect every distinct quadratic character occurring after the explicit expansions of the objective and selected atoms, including the constant character, into a list Q_1,...,Q_M. These are known exact quadratic coefficients on actual variable IDs, not learned approximate function values. Form

    G_{ij}=2^{-N} Σ_{x∈{0,1}^N} χ_{Q_i}(x) χ_{Q_j}(x)
          = E_x (-1)^{Q_i(x)+Q_j(x)}.

This is a real symmetric positive semidefinite Gram matrix, with an exact rational entry algorithm in polynomial time in N. For completeness, for any GF2 quadratic q, its polar B is an alternating bilinear form. Use a symplectic basis by exact Gaussian elimination: whenever B nonzero choose e,f with B(e,f)=1 and replace each remaining vector v by v+B(v,f)e+B(v,e)f to obtain the B-orthogonal complement. Repeat. On the independent basis coordinates (uniform binary bits under invertible map), the quadratic has form sum of r paired products x_{2j−1}x_{2j} plus a linear term and constant, where polar rank R=2r. This follows by subtracting the paired-product polynomial with the same polar form; their difference has zero polar and is affine. Radical linear coordinates contribute expectation zero if nonconstant there. Otherwise each paired factor (including its two affine coefficients a,b) has expectation

    (1+(-1)^a+(-1)^b−(-1)^{a+b})/4 = (-1)^{ab}/2.

Multiply all factors and the constant sign. The result is zero or ±2^{-r}, exactly rational, bit length O(N); includes q constant/affine, no numerical precision or sampling. The coordinate transform and transformed affine terms can be computed by evaluating q on basis vectors and its constant, or exact squarefree substitution.

For any rational vector c, the actual function H(x)=Σ c_i χ_{Q_i}(x) satisfies

    E_x H(x)^2 = c^T G c.

Uniform distribution has positive mass on EVERY actual Boolean word. Thus H is identically zero iff c^T G c=0; since G is PSD, the latter is equivalent to Gc=0 (or directly if norm zero then every inner product zero, while Gc=0 implies zero norm). This equivalence remains valid with repeated, dependent or negatively related characters. It is an exact full-cube identity test, not a surrogate moment relaxation.

In (2), let c(β,λ) be the coefficient vector of F−β−Σ λ_a I_a, using (1). It depends AFFINELY on the unknown β,λ. Therefore solve an ordinary exact rational LP:

    maximize β,   λ_a≥0,   G c(β,λ)=0.                     (3)

Every feasible point is a verified full-cube nonnegative certificate (2). Conversely every such identity in this selected atom bank satisfies those same linear equations. If the bank includes the actual row failure atoms of Q_fail, β=0 is feasible; additional nonlinear atoms may improve it. The objective is bounded above by the true F minimum since all assignments verify positivity. If a selected bank has no feasible certificate, or no useful positive one, that is UNKNOWN, not a general SAT statement. An exact rational solution can be read back and independently checked by the same Gram equality or by direct finite exhaustive control.

For a bank of L specified local atoms on at most k readouts, at most L·2^k expanded characters plus the explicit objective terms are needed before dedup. Constructing G takes O(M² poly(N)) exact field/Gauss operations, and solving (3) is polynomial in this explicit matrix bit size. Measured poly(N) bank and k=O(log N) give polynomial LP size; measured QP bank/k=O(log² N) give QP size (polynomial in that value). No generic such support or positive lower guarantee. An exact independent row basis of the Gram matrix may reduce redundant equations. This is a full-cube certificate on deterministic quadratic readouts, no hard definition penalties or target-preserving restrictions required.

## 3. Strict representational separation from affine rank atoms

Take n=2m independent actual bits, and q(x)=Σ_{i=1}^m x_{2i−1}x_{2i} mod2. This is a nondegenerate quadratic of full polar rank 2m. Its ordinary Walsh expansion in LINEAR material characters has every one of the 2^{2m} coefficients nonzero, each magnitude 2^{-m}: for each linear character ℓ, the coefficient is E χ_{q+ℓ}, whose nondegenerate paired Gauss evaluation above is exactly ±2^{-m}. Consequently I[q=1]=(1−χ_q)/2 also has all 2^{2m} linear Walsh coefficients nonzero (its constant is (1−2^{-m})/2>0 for m≥1). Every affine rank-h Boolean indicator on the original material cube has linear Walsh support of size at most 2^h, because its independent linear constraints produce precisely a profile expansion (dependent or inconsistent constraints only reduce support). Any linear combination of K such indicators has support contained in their union, of size at most K2^h. Therefore expressing this one nonlinear atom in any signed linear combination of affine rank-h atoms requires

    K >= 2^{2m-h}.

Equivalently the compact nonlinear objective F=1+I[q=1], whose true min is1, has a one-atom nonlinear positive certificate F−1=I[q=1], while expressing its exact residual with rank-h affine atoms needs that many. This is a strict representation bound for a compact NONLINEAR objective; it is NOT a lower bound for an actual sparse physical row objective or a generic integrality gap. It demonstrates why allowing dense quadratic readouts is genuinely different from merely adding virtual parity labels. In the purely linear readout case, (1) is exactly the usual affine rank-k virtual indicator class and its existing barriers still apply.

## 4. Mechanical quadratic actual-failure tester bank and prefix certificates

There is a concrete way to acquire useful nonlinear readouts from actual count-one rows without arbitrary guesses. For each proper row r={i,j,k} put

    b_r(x)=1+x_i+x_j+x_k in GF2.

It is the Boolean even-count failure bit. Also use the three pair products x_i x_j, x_i x_k, x_j x_k. All four vanish on exact count-one rows. Multiply b_r by any material bit x_v (or use b_r alone); every such product is a Boolean quadratic after the reduction x_v²=x_v, and still vanishes whenever this owner row is exact. Thus O(N²) explicit actual-supported quadratic failure testers are acquired by coefficient operations. One may also use additional VERIFIED affine multipliers of b_r, or other quadratic functions proved to vanish for exact owner rows. Do not assume an arbitrary quadratic tester is supported on a row.

Take their exact squarefree degree≤2 coefficient vectors over GF2, including constants, and test whether constant1 belongs to their linear span. This is an ordinary Boolean degree-two identity bank (related to degree-bounded Macaulay), not a claim it includes all conceivable higher-degree refutations. Gaussian elimination retrieves a finite subset of testers u_1,...,u_m (distinct selected column IDs, each with its original row owner) with

    XOR_{j=1}^m u_j(x) = 1 for EVERY actual Boolean word x.         (4)

If absent, this bank gives no such refutation. If present, exact NO follows already because every exact physical target would set all testers zero. More structurally, convert it into a positive nonlinear-virtual identity. Let p_i=XOR_{j≤i}u_j for i=1,...,m (these are still quadratic readouts), with p_m=1. For m≥2 the Boolean integer identity a+b−(a XOR b)=2ab telescopes to

    Σ_j u_j−1 = 2 Σ_{i=1}^{m−2} I[p_i=1,u_{i+1}=1].             (5)

The last i=m−1 term is zero since p_{m−1} and u_m are opposite bits. For m=1 the tester is constant one and the residual zero, handled directly. Every right-side term is a rank-two (two-readout) nonlinear atom, even when the prefix polynomial depends densely on all actual material bits.

Let B_r=I[row r not count-one], and L_r the number of selected testers owned by r. Since each tester is zero whenever its owner row is exact, for every word B_r−u_j≥0. For the stated mechanical bank these differences have explicit small readout positive expressions:
- for a pair product on r, use the sum of actual forbidden-pattern indicators for which that product is zero;
- for b_rℓ with affine bit ℓ (including one material bit or constant1), B_r−b_rℓ = I[row count3]+I[b_r=1,ℓ=0]. The two expressions describe all bad odd-count rows (only count3) and those bad even-count rows not selected by the tester, respectively. The second is a genuine nonnegative two-affine-readout indicator; first is a three-bit pattern indicator.

Combining (5) gives

    Σ_r L_r B_r−1
      = Σ_j (B_owner(j)−u_j)
        +2 Σ_{i=1}^{m−2} I[p_i=1,u_{i+1}=1],               (6)

an explicit nonnegative full-cube positive certificate using at most three readouts per atom, some nonlinear quadratic. If L=max_r L_r, add the ordinary nonnegative row indicators (L−L_r)B_r to both sides to obtain L Q_fail−1≥0. L≥1 in any nonempty proof. In particular true Q_fail≥1/L>0, hence exact NO by integer count. This may be strengthened numerically by the actual owner distribution or multiple certificates; no generic useful normalized gap from L is claimed. Packing several independently verified identities with nonnegative weights and total selected owner load ≤w_r gives the corresponding weighted allword lower by summing. The general Gram LP can optimize other measured nonlinear atoms beyond the prefix identities.

This is a direct conversion of a characteristic-two sparse quadratic identity into an exact real nonnegative certificate on nonlinear readouts. It need not have bounded low degree when expanded in the actual material polynomial ring, because p_i can be a dense XOR of quadratic terms. Thus the inherited degree-2k Boolean SOS implication for atoms on k ACTUAL material bits does not automatically apply, although other proof-system barriers may. We do not claim every actual NO has a degree-two identity or any universal positive stress.

## 5. Finite control and honest scope

The paired quadratic q=x_1x_2+x_3x_4 mod2 on four bits gives a simple exact check: its character Walsh transform has all sixteen entries ±1/4 by two paired Gauss factors; the nonlinear atom I[q=1] has constant 3/8 and all fifteen nonconstant linear coefficients ±1/8. Its single-atom representation contrasts with needing at least four affine rank-two terms just to cover its Fourier support. The proof of the asymptotic support separation does not rely on this tiny control.

For a local algebra control of (5), take three Boolean quadratic testers u_1=x_a x_b, u_2=x_c x_d, u_3=1+x_a x_b+x_c x_d in GF2. Their XOR is identically one. Across all sixteen actual assignments the positive identity u_1+u_2+u_3−1=2 u_1u_2 holds: if the first two testers both one then u_3=1, else exactly one of the three is one. The prefix readout uses actual quadratic feature bits, not an independent affine replacement. This example illustrates conversion but is not a native row-owner contradiction; actual owner support in (6) must be verified separately.

This extends the family of exact nonlinear readout certificates and gives a specific mechanical degree-two tester selection. It does not establish independently useful positive certificates for arbitrary native inputs, a generic polynomial/QP optimization bank, or a universal NP inclusion. No raw stock consulted.
