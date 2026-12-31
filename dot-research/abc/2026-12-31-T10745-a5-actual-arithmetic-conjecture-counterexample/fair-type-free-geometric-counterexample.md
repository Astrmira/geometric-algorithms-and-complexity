# A true geometric counterexample to the unrestricted arithmetic value Conjecture A

This theorem **refutes the candidate value formula** of historical proportional-spectrum-transport-conjectures.md, not the underlying A5 original association problem, which remains open generally. It constructs actual sharp multipartite unit-sphere realizations with genuine free-dimension savings at fixed proportional density β=5/8. Specifically, for every fixed integer h≥1, along T=5L→∞, M=8L, K=M−h, r=T−3,

    limsup c_min(K,h,r) h²/(4Kr) ≤ 19840/16073
                               < 100/81 = μ/e(μ), μ=8/5.

Here e(μ)=162/125 is the exact uniform Euclidean transport energy. The upper constant comes from the independently proved historical fair counterexample e0=16073/12400, with ordinary unequal margins 31/20,32/20,33/20 in proportions 2/5,1/5,2/5. Crucially, we do NOT impose collinear high free vectors in this construction. Two additional centered type-level free directions absorb the PSD covariance gap exactly, while the number of saved free dimensions differs by only two from the singleton architecture. This is a genuinely unrestricted physical competitor, not a fair or isotropic transport surrogate.

No claim is made that the unrestricted optimum equals 19840/16073, or that the finite-cluster completeness conjecture is settled.

## 1. Exact old-population spectral structure

Use the actual base 8×5 fair-energy mixture of fair-collision-counterexample.md, repeat it in L disjoint blocks to get M×T actual row-one tables with fixed same margins, and uniformly permute labels within each margin type. The exact independently verified covariance lemma fair-margin-type-covariance-gap.md proves the following population structure.

Let m=(m_i) be the fixed column margins, u=1_T/√T, P=I−uuᵀ. Let χ_a be the unit indicator of type a, whose label count T_a=π_aT, and Wtype be the two-dimensional subspace of type-constant vectors perpendicular to u, with projector P_W. Let P_a be the orthogonal projector onto the within-type contrast space (supported on type a and orthogonal to χ_a), so P=Σ_a P_a+P_W.

For the centered table A=U−1_M mᵀ/M, its exact population Gram H0=E AᵀA satisfies H0 u=0, and

    H0= Σ_a λ_a P_a + H_W,
    H_W=P_W H0 P_W,
    λ_a=e0−G^raw_ij=e0+O(1/T) (distinct i,j in type a).

The off-diagonal raw moments are O(1/T), diagonals exactly e0. On Wtype, the compressed H_W has constant eigenvalues in a positive interval [κ1,κ2] with κ2<e0. The strict upper gap is the positive weighted Laplacian in the covariance lemma: in the raw three-type aggregate basis D=Biso−B with off entries −5741/372000,−926/11625,−16861/372000, and exact row sums zero. Thus on Wtype

    D_W=e0 P_W−H_W

is uniformly positive definite, of rank exactly2. H_W itself positive on the same subspace follows from the genuine pure row of every type in every base table. These are both strict spectral gaps in a FIXED three-type subspace, independent of T. No full-matrix PSD direction is guessed from entrywise inequalities.

## 2. Target geometry and a positive extra free covariance

Choose any fixed C>μ/e0=19840/16073, and a fixed θ∈(0,1) so close to one that

    e=μ/(C θ²)<e0.

Take c the smallest even integer≥4 C K r/h², so c=Θ(T²), put h fixed, δ=1/(2M−1), a=(M−1)δ,b=Mδ as in the original model, and choose actual high heights

    S=hδθ/(2sqrt b),  s_i=S m_i/M,  e_K=b/(c S²)→e.

These have exactly the intended common total S and type margins. In particular S=Θ(T^−1), each s_i=O(T^−2). Let N=K−T≥2. Use a common free unit direction g and a perpendicular centered regular N-simplex for low labels,

    z_low=−v g+u_l,  v²=(h+T)δ/N, ||u_l||²=a−v²>0.

High common-direction components are t_i g with t_i=(δ+sqrt b s_i)/v. In addition we will give them two-dimensional type-centered free components v_i perpendicular to g and to the entire low simplex. Such components do not affect high-low equality. All actual lows have old contrast zero and height zero. Low-low full dot is exactly a by N v²=(h+T)δ, and high-low dot exactly a by the formula for t_i.

The pre-extra-free desired normalized old Gram, to give exact high units and pair dots, is

    c S² Gpre = b I−δ J−sqrt b(s1ᵀ+1sᵀ)−ssᵀ−ttᵀ.

Its P-block is

    P Gpre P = e_K P−ζ (Ps)(Ps)ᵀ,   ζ=(1+b/v²)/(c S²)=Θ(T).

Because s is constant within each margin type, Ps∈Wtype; the rank-one correction has operator norm O(T^−2). Put α_K²=e_K/e0. Desired ACTUAL old Gram on P will be

    Gperp=e_K Σ_a P_a + α_K² H_W.

Compared to P Gpre P we have removed the matrix

    F_norm = α_K² D_W − ζ(Ps)(Ps)ᵀ.

Both terms supported on Wtype, and first has a uniform positive gap on that subspace (α_K→positive, D_W fixed min eigen >0), whereas the second has norm O(T^−2). Thus F_norm is PSD of rank EXACTLY2 for all sufficiently large T. Choose actual extra free vectors v_i in a two-dimensional space with Gram c S² F_norm. This is possible by spectral square root; the space is chosen orthogonal to g and lows. Since F_norm annihilates 1 and every within-type contrast, Σ_i v_i=0 and v_i is exactly the same vector for all labels of a type. Each ||v_i||²=O(1/T) because (P_W)_ii≤1/T_a=O(1/T) and c S²=Θ(1). These are microscopic per-label components but carry the two macroscopic type eigenmodes. They are counted in free rank.

Let z_i=t_i g+v_i be the actual high free component. Define the desired final normalized old Gram on the full high space by

    G = Gpre − F_norm.

Then PGP=Gperp, and G has exactly the same u scalar and P/u cross as Gpre (F_norm u=0). On P it is uniformly positive definite, since every e_K>0 bounded below and H_W has fixed positive spectral lower bound on Wtype. The exact u scalar and cross formulas, as in the proven isotropic physical transfer, give

    uᵀG u = (δ/(cS²))[
       h M/(h+T)(1−θ) − X²/(M T) − (N/(h+T))X²/T
    ] = Θ(1/T),   X=sqrt b S/δ=hθ/2,
    ||PG u||=O(1/T).

The leading bracket tends to hμ(1−θ)>0. Thus G is positive definite by Schur complement, since squared cross correction is O(T^−2). These positivity assertions hold for every fixed θ<1, no matter how small its slack, as T→∞.

## 3. Exact correction around a nonscalar type-symmetric population

This is the necessary additional analytic step beyond the preceding scalar isotropic bridge. We prove a componentwise estimate, not just an operator-norm closeness assertion.

### Small mixed-entry algebra

For a T×T real or complex matrix define

    ||A||mix = max_i |A_ii| + T max_{i≠j} |A_ij|.

It dominates absolute row and column sum norms up to no more than a fixed factor. Direct expansion separating i,j shows

    ||AB||mix ≤ 2 ||A||mix ||B||mix.

For diagonal products the bound is diagA·diagB+(T−1) offA·offB; for T times an off entry it is diagA·(T offB)+(T offA)·diagB+T(T−2)offA·offB. Each is bounded by the product of mixed norms. Thus bounded-mixed matrices multiply small-mixed errors to small-mixed errors, and Neumann series converge in this norm once 2||A||mix<1.

Let M0=H0+e0 uuᵀ be the population full-space extension; spectra stay in fixed positive compact intervals. Its resolvent for real t≥0 is

    R0(t)=(M0+tI)^−1
          = Σ_a (λ_a+t)^−1 P_a
             + Σ_{a,b} K(t)_{ab} χ_a χ_bᵀ,

where K(t) is the inverse of the fixed-dimensional type compression of M0 shifted by tI. The type compression is positive definite with spectrum in fixed positive compact intervals, so ||K(t)||op=O(1/(1+t)). The individual χ_aχ_bᵀ entries are O(1/T) on their type pairs; within-type P_a entries are diag ≤1 and off O(1/T). Hence uniformly ||R0(t)||mix=O(1/(1+t)).

If M=M0+E' is symmetric with ||E'||mix=o(1), then for large T it is positive definite, and use

    (M+tI)^−1=(I+R0(t)E')^−1 R0(t)

and Neumann in mixed norm. It follows uniformly that ||(M+tI)^−1−R0(t)||mix = O(||E'||mix/(1+t)^2) (use resolvent difference −R0 E' R and the uniform mixed bound for R). The exact scalar spectral integral for SPD matrices

    M^−1/2=(1/π)∫_0^∞ t^−1/2 (M+tI)^−1 dt

therefore gives ||M^−1/2−M0^−1/2||mix=o(1); the integrable estimate is t^−1/2/(1+t)^2. It also gives bounded mixed norm for each inverse square root from the resolvent bound. Multiplying M M^−1/2 gives the same small-mixed difference for square roots, since M0 has bounded mixed norm. All arguments hold uniformly for scalar multiples α_K² M0 (α_K bounded above/below positive) using their same type decomposition and positive spectrum. This proves the needed stronger mixed-entry functional stability around this nonscalar population.

### Empirical sample and exact P-space target

Sample c/2 independent true tables from the population mixture in Section 1, duplicate each table to obtain c actual old dominant parts. Let A_l=U_l−1_M mᵀ/M and H=(1/c)Σ A_lᵀA_l. Both row and column sums of A_l vanish. Raw table Gram entries are bounded by max m; diagonals variance bounded, off means O(1/T) from the fair type permutation population and off variances O(1/T). Bernstein with c/2=Θ(T²) independent samples and union bound over T² entries gives a simultaneous choice with diagonal sampling error O(√log T/T), off-diagonal error O(√log T/T^(3/2)+log T/T²). Thus ||H−H0||mix=o(1), with H u=0 exactly. This is an existence guarantee.

Extend Hhat=H+e0 uuᵀ, Ghat=Gperp+e_K uuᵀ. We have Hhat=M0+small-mixed. For target,

    Ghat−α_K² M0 = Σ_a (e_K−α_K² λ_a) P_a,

because they coincide exactly on Wtype and u. The coefficients are O(1/T), with P_a diag O1 and off O(1/T), hence this difference is small-mixed too. The lemma above now gives

    R=Hhat^−1/2 Ghat^1/2=α_K I+Ecor,   ||Ecor||mix=o(1),

because at the unperturbed references M0 and α_K² M0, the product is exactly α_K I. In particular diag Ecor=o(1), off Ecor=o(1/T). Both actual factors preserve P and u. Set B_l=A_l R; its columns separately sum zero within each old part, rows sum zero, and exact aggregate Gram is Gperp. Its row l2 norms are bounded since each A row l1≤2 and R bounded in operator norm.

## 4. Complete the u block and recover actual nonnegative shifted scores

On P define w=Gperp^−1 P G u, and σ²=uᵀG u−(PG u)ᵀ Gperp^−1 PG u>0. Then ||w||=O(1/T), σ=O(T^−1/2). For each duplicate pair choose opposite f_l=±f, with f∈R^M norm1, coordinate sum0, max|f_j|=O(M^−1/2) (balanced ± signs, one zero if needed). Thus (1/c)Σ B_lᵀ f_l=0 exactly, since B duplicates, and (1/c)Σ||f_l||²=1. Put

    Qtilde_l = B_l + (B_l w + σ f_l) uᵀ.

Its per-part column sums are exactly zero. The aggregate Gram is exactly G by direct P/u block multiplication. The added term has each entry O(T^−3/2): row norm B bounded, ||w||=O(1/T), σ|f_j|=O(1/T), u_i=1/√T.

Define normalized corrected shifted score tables Uhat_l=1_M mᵀ/M+Qtilde_l. They have exact fixed column sums m_i. To see actual entrywise nonnegativity, use R=α_K I+Ecor, and write first (before the u correction)

    Uhat_lji = (α_K+Ecor_ii) U_lji
             +(1−α_K−Ecor_ii) m_i/M
             +Σ_{p≠i}(U_ljp−m_p/M) Ecor_pi
             +(u-correction)_ji.

First term ≥0 as α_K→α>0. The second has positive constant/T lower bound, since α<1 is a FIXED strict slack and all m_i bounded below positive. The third is bounded by 2 max_off|Ecor|=o(1/T) using the TRUE row l1 bound Σ|U−m/M|≤2. The final term O(T^−3/2)=o(1/T). Thus every corrected entry is nonnegative for all sufficiently large T. Row sums need not remain one; that is allowed by the actual original score geometry and enables its nonzero old centroid. No entrywise sign is inferred merely from operator norm.

## 5. Finish the actual original association vectors and dimension

In each old dominant part use the standard actual M-simplex contrast vectors f_j with Gram bI−δJ in the usual old contrast space, and old points sqrt b e_axis+f_j. All c old contrast spaces mutually orthogonal. Prescribe high old scores W_i^{(l)}·f_j=sqrt b S (Qtilde_l)_ji. They sum zero within the old part, hence the unique actual contrast vector is (1/b)Σ_j [sqrt b S (Qtilde_l)_ji] f_j, with correct dots and cross norms via simplex tight frame. As the old parts' contrasts are orthogonal, their assembled old W has exact Gram c S² G. Nonnegative Uhat implies each prescribed score ≥−sqrt b S m_i/M=−sqrt b s_i. Thus every true old-to-high full dot is b+sqrt b s_i+W_i^{(l)}·f_j≥b. Low old contrasts and height zero give exactly b against any old.

Define true smaller vectors as follows:

    high y_i=(sqrt b+s_i)e_axis+W_i+t_i g+v_i,
    low y_l=sqrt b e_axis−v g+u_l.

By definition of G and F_norm, their high full Gram is exactly bI+aJ (subtract/add the actual height rank-one and free t/v matrices). High norms1, high pair dots a. Low norms1 and low-low/high-low pair dots exactly a from Section2, because type directions are perpendicular to low simplex and g. Distinctness within smaller follows from a<1; no smaller vector can coincide with any old label, because it would then fail the ≥b across dot to another label in the same old part (dot a<b). Original old parts themselves have the exact within/across sharp dots.

The full smaller mean square is a+b/K from exact pair equalities; its axis mean coordinate=sqrt b+S/K, so orthogonal mean square equals

    hδ/K−2sqrt b S/K−S²/K² = hδ(1−θ)/K−S²/K² ≥0

for all sufficiently large T, compatible with the original total height geometry. Each physical quantity is actually realized, not just formal Gram feasibility.

Crucially the free space has dimension at most

    1 common g + (N−1) low simplex + 2 type variation = N+2
        = K−T+2 = K−1−r,  as r=T−3.

The old space is the usual 1+c(M−1). Thus this is genuinely r-saving in the original unrestricted dimension budget. The added free modes are ACTUAL type vectors of rank 2, not uncounted weak eigenvalues.

## 6. Strict constant and conclusion

For any C>μ/e0 the construction works with fixed θ sufficiently close one, and c h²/(4Kr)→C. Therefore the asserted limsup bound ≤μ/e0=19840/16073 follows by taking arbitrarily small positive C slack. For one explicit strictly better choice,

    C=999919/810000=100/81−1/10000,
    θ=99999/100000.

The covariance lemma's exact rational verifier checks C θ²>19840/16073, so e=μ/(Cθ²)<e0 while C<100/81. Hence the construction directly gives true A5 representations with normalized cost below the candidate unrestricted arithmetic formula, by a fixed positive constant gap. The asymptotic β=lim r/K=5/8, μ=8/5, and h any fixed positive integer. In particular Conjecture A's proposed exact unrestricted universal value is FALSE.

This counterexample does not contradict the earlier collinear type variational equivalence or isotropic weighted universality conjecture: it deliberately spends two extra microscopic type-level free directions so that old contrast is NOT isotropic on the fixed-dimensional type subspace. Nor does it settle whether the arithmetic defect still determines the exact value by a richer fair covariance law. A finite block-count argument that ignores these weak-scale global type directions cannot establish unrestricted optimality.