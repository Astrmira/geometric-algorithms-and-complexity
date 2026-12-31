# Exact bridge from isotropic transport to real collinear free-rank saving

This is an actual geometric construction theorem for a specified high-free subfamily of the A5 sharp unit-sphere multipartite model. It avoids global permutation blocks of factorial size or imposing an exactly zero old-score centroid. It does not establish the unrestricted geometric Conjectures A/B.

Fix a finite number of types a with positive rational proportions π_a summing to one and positive rational margins m_a, with μ=Σπ_a m_a>1. Consider admissible T→∞ for which all T_a=π_a T and M=μT are integers. Set h≥1 fixed, K=M−h, r=T−1, N=K−T, δ=1/(2M−1), a_geom=(M−1)δ, b=Mδ. Thus N≥2 eventually.

An **abstract isotropic transport limit** e0>0 means there are probability mixtures of actual nonnegative M×T row-one tables U with fixed column sums m_i=m_{type(i)}, such that G⁰=E UᵀU has uniformly

    G⁰_ii=e0+o(1);
    G⁰_ij=(m_i m_j/μ−e0+o(1))/T   for i≠j.             (I)

We prove every fixed normalized cost C>μ/e0 is realizable by actual sharp association vectors with r free dimensions saved, all T high free vectors collinear (not necessarily of the same length), all remaining heights zero, normalized old height margins m_i=M s_i/S, and **every within-smaller and old-across inequality attained at equality wherever not determined by nonnegative shifted old scores**. In particular all pair dots WITHIN the smaller part are exactly a_geom; old-across smaller-to-old dots are ≥b, not required all equal.

## 1. Real sample old-part count and mixed-entry concentration

Choose a fixed θ∈(0,1) so that μ/(C θ²)<e0. Let c be the smallest even integer ≥4 C K r/h². Hence c=Θ(T²), c h²/(4Kr)→C, and set

    S=hδ θ/(2 sqrt b),   s_i=S m_i/M.
    e_K=b/(c S²)→e=μ/(C θ²)<e0.

This chooses heights explicitly with total S and 2sqrt b S/(hδ)=θ<1. All s_i=O(T^−2), S=Θ(T^−1).

Independently sample c/2 tables from the given abstract mixtures and duplicate each sampled table once. Center each U by its true column mean, not an assumed uniform mean:

    A_l = U_l − 1_M mᵀ/M.

Then A_l has column sums zero and row sums zero. Write u=1_T/√T and P=I−uuᵀ. The empirical centered Gram H=(1/c)Σ_l A_lᵀA_l is supported on P (H u=0).

The table Gram entries are nonnegative and bounded by max_i m_i (because U entries≤1). For each off-diagonal entry, (I) gives expectation O(1/T), hence variance O(1/T) by boundedness and nonnegativity. Diagonal variance is O(1). Bernstein's inequality for independent bounded scalars (c/2 samples; duplicating changes no average) and a union bound over T² entries give a choice of sampled tables with simultaneous diagonal sampling errors O(√log T/T), and off sampling errors O(√log T/T^(3/2)+log T/T²). Indeed the Bernstein tail for deviation t is ≤2 exp[−n t²/(2(v+Bt/3))]; these stated deviations with sufficiently large fixed constants make the T² union failure probability <1 for large T. This is an existence argument; no runtime/random success assertion is needed.

Subtracting the fixed Gram centering term m mᵀ/M and using (I), we obtain

    H=e0 P+E,
    E u=0, E symmetric,
    max_i |E_ii|=o(1),  max_{i≠j}|E_ij|=o(1/T),
    ||E||∞=o(1).

The last follows by summing absolute values in each row; ||E||∞ denotes the absolute row-sum operator norm. Symmetry also gives the same column-sum norm and the spectral norm ≤||E||∞. The stronger individual off-diagonal bound will be essential below; a spectral bound alone would not ensure score positivity.

## 2. Define the desired actual geometry and its Gram

Use one free unit direction g. Give the N zero-height labels free components −v g+u_l where

    v²=(h+T)δ/N,

and the u_l form a centered N-vertex regular simplex in an orthogonal N−1 dimensional space, each ||u_l||²=a_geom−v²>0 for large T. Give the T high labels collinear free vectors z_i=t_i g where

    t_i=(δ+sqrt b s_i)/v>0.

The true high-low full dot, using height/old contrast zero on the low label, is (sqrt b+s_i) sqrt b−v t_i = b−δ = a_geom. For distinct lows its dot is b+v²−(a_geom−v²)/(N−1)=a_geom because N v²=(h+T)δ=(M−N)δ and a_geom=(M−1)δ. Low norms are b+a_geom=1.

The desired old-contrast Gram of the highs (before scaling by c S²) to make all their unit norms and within dots exact is

    c S² G = b I − δ J − sqrt b (s1ᵀ+1sᵀ) − ssᵀ − ttᵀ,       (G)

where s=(s_i), t=(t_i), and J=11ᵀ. To see this, the desired full high Gram is bI+a_geom J; subtract the common e-coordinate Gram (sqrt b 1+s)(sqrt b 1+s)ᵀ and the free ttᵀ.

Expand ttᵀ. If Γ=1+b/v²=Θ(T), the target restricted to P satisfies

    PGP=e_K P− Γ(Ps)(Ps)ᵀ/(c S²).

The correction has operator norm O(T^−2) because ||Ps||²=O(T^−3), and every entry O(T^−3), so PGP is uniformly positive definite on P. For its coupling to u, expansion gives exactly

    P G u = −[sqrt b(1+δ/v²) sqrt T + Γ S/√T] Ps/(c S²),

whence ||P G u||=O(T^−1), individual entries O(T^−3/2).

The target scalar uᵀGu is positive and of order 1/T, with explicit leading term. Put X=sqrt b S/δ=hθ/2. Direct calculation yields

    uᵀGu=(δ/(cS²))[
        M−T−2X−X²/(M T) − (N/(h+T))(T+X)^2/T
    ]
    =(δ/(cS²))[
        h M/(h+T)(1−θ) − X²/(M T) − (N/(h+T))X²/T
    ].

The bracket tends to h μ(1−θ)>0 and δ/(cS²)=Θ(1/T); hence uᵀGu=Θ(1/T). The Schur complement of PGP in G is uᵀGu−(PGu)ᵀ(PGP)^−1 PGu=Θ(1/T)>0, since subtracted term O(T^−2). Thus G is a genuine positive definite target, rather than a formal low-rank covariance guess.

## 3. Exact P-space whitening with componentwise positivity control

We require a matrix-function elementary fact. If a symmetric perturbation E has maximum diagonal size o(1), maximum off-diagonal size b_T=o(1/T), and absolute row-sum norm d_T=o(1), then any analytic scalar power series around a fixed positive scalar, applied to that scalar times I plus E, differs from its constant scalar value times I by diagonal o(1) and off-diagonal o(1/T). Indeed (suppressing scalar rescaling) for k≥1,

    max_{i≠j}|(E^k)_ij| ≤ k d_T^(k−1) b_T.

Induct by separating the i-th entry of row i of E in (E E^k)_ij: its own diagonal contributes ≤d_T times the preceding off bound; all remaining terms are bounded by b_T times the absolute column sum ≤d_T^k (E and E^k symmetric). Summing the convergent analytic series gives O(b_T) for the off part and O(d_T) for the diagonal. The absolute row- and column-sum norms of the resulting error are o(1). Products of two matrices each scalar times I plus such errors obey the same diagonal/off bounds: in the error-product off entry separate the diagonal factor and bound the other off factor by its maximum times the absolute column sum. This uses entry bounds, not just the spectral norm.

Define positive definite extended matrices

    Hhat=H+e0 uuᵀ=e0 I+E,
    Ghat=PGP+e_K uuᵀ=e_K I−Γ(Ps)(Ps)ᵀ/(cS²).

For large T both have spectra in fixed positive compact intervals (e_K→e>0). Use principal real matrix powers and set

    R=Hhat^(−1/2) Ghat^(1/2).

Each factor commutes with P, as the extended matrices preserve u and P. Hence with B_l=A_l R, the aggregate Gram on P is exactly

    (1/c)Σ B_lᵀB_l = Rᵀ H R = PGP,

and B_l still has zero column sums per old part and zero row sums. The mixed-entry lemma, using the bounds from Sections 1,2 and analytic square-root/inverse-square-root series, gives

    R=α_K I+F,  α_K=√(e_K/e0)→α∈(0,1),
    max_i|F_ii|=o(1),  max_{i≠j}|F_ij|=o(1/T).

The strict slack α<1 is crucial. In particular all row l2 norms of B_l are bounded independently of T: A_l rows have l1 norm≤2 (both U row and mᵀ/M sum one), and R has bounded operator norm.

## 4. Add the exact u-block without violating any column sum or score sign

View inverse of PGP on P and set

    w=(PGP)^−1 P G u ∈ P,
    σ²=uᵀGu−(PGu)ᵀ(PGP)^−1 PGu>0.

We have ||w||=O(1/T), σ=O(T^−1/2). Choose a real vector f in R^M of zero coordinate sum, norm 1, and max entry O(M^−1/2) (equal numbers of + and − entries, with one zero if M odd). Give each pair of duplicate tables opposite f_l=±f. As B_l are equal within a duplicate pair,

    (1/c)Σ B_lᵀ f_l=0,   (1/c)Σ||f_l||²=1,

and every f_l separately has zero sum. Set

    Qtilde_l = B_l + (B_l w+σ f_l) uᵀ.

This changes no column sum (all B columns and f_l separately have zero sums). In the decomposition P⊕span u its aggregate Gram has P-block PGP, cross block PGP w=PGu, and u-block wᵀPGP w+σ²=uᵀGu. Therefore (1/c)Σ Qtilde_lᵀ Qtilde_l=G exactly. No approximation in the final Gram is substituted.

Its additional mean-direction term is entrywise O(T^−3/2), because |(B_l w)_j|≤||row_j B_l||₂ ||w||=O(1/T), σ|f_lj|=O(1/T), and u_i=1/√T. Define the corrected normalized shifted table

    Uhat_l = 1_M mᵀ/M + Qtilde_l.

Nonnegativity is verified individually. Its entry before the u-term is

    (α_K+F_ii) U_lji
      +(1−α_K−F_ii) m_i/M
      +Σ_{k≠i}(U_ljk−m_k/M) F_ki.

The first term is nonnegative since α>0. The second is bounded below by a positive constant/T since α<1 and min_a m_a>0. The last has magnitude ≤2 max_off|F|=o(1/T) by the actual row l1 bound. The u-term is O(T^−3/2)=o(1/T), so every corrected entry is nonnegative for all large T. Column sums remain exactly m_i. Row sums may change and are not constrained by the physical model. This is why exact old centroid cancellation need not be imposed.

## 5. Map to exact old Euclidean scores; finish all physical constraints

Take the old rigid dominant parts in their standard span: each old part consists of M points sqrt b e_axis+f_j, where f_j are a centered regular simplex, Gram bI−δJ, in mutually orthogonal contrast spaces perpendicular to e_axis. Old points of different parts are at dot b and same-part distinct at a_geom by construction.

For old part l and high label i prescribe the real scores

    W_i^{(l)}·f_j = sqrt b S (Qtilde_l)_ji.

They sum zero over j, so the unique contrast vector is W_i^{(l)}=(1/b) Σ_j [sqrt b S (Qtilde_l)_ji] f_j. Indeed the simplex Gram gives exactly that dot with each f_j and its inter-vector norm product S²Σ_j (Qtilde_l)_ji (Qtilde_l)_jk. As contrast spaces of different old parts are orthogonal, actual assembled W meets WᵀW=cS² G exactly. Nonnegative Uhat gives score ≥−sqrt b S m_i/M=−sqrt b s_i, so the true old-to-high full dot is b+sqrt b s_i+W_i^{(l)}·f_j≥b. Give every low label W=0 and height zero; its old-across dots exactly b.

Now high full vectors y_i=(sqrt b+s_i)e_axis+W_i+t_i g have Gram bI+a_geom J by equation (G), so are exact units and exact within-high pair dots. Low unit/full pair and all high-low equality were checked in Section 2. Distinctness follows from all within-smaller pair dots a_geom<1; old-across points cannot coincide because old simplex of every dominant part contains multiple distinct vectors and a coinciding smaller point would fail its ≥b across requirement to another old point of that same part. The full smaller Gram implies mean squared norm a_geom+b/K; subtracting true mean-axis coordinate square gives orthogonal mean square

    hδ/K − 2sqrt b S/K − S²/K²
    = hδ(1−θ)/K − S²/K² ≥0

for large T. The original total height and mean constraints therefore hold genuinely, not only by a relaxed formal Gram. The free spaces of all smaller labels have dimension 1+(N−1)=N=K−T=K−1−r, so the required r saving is actual. The old span dimension remains 1+c(M−1). This proves the claimed normalized cost C with c=Θ(T²) physical old parts.

## 6. Reverse and exact variational characterization within the collinear high-free class

Let e_* be the supremum of abstract isotropic limiting energies for these fixed finite rational margin types. It is positive: e.g. start every row with margin vector m/M, and add q0(I−J/T) on the first T rows, zero on additional M−T rows, for any fixed 0<q0<min m_a/μ. This is nonnegative, row-one with fixed margins, centered Gram q0²P and exact isotropic moments. It is bounded by the single-column square cap.

If an abstract isotropic limit is available on only a subsequence, it is available along every admissible T tending to infinity: choose one attained big block size L=L(T)→∞ slowly with L=o(T) (both L and T multiples of the base common denominator for all π_a and μ). Repeat its abstract transport block floor(T/L) times, and on the remaining R=T mod L labels/μR rows use any row-one uniform-mean feasible table with same type margins (omit if R=0). All type block counts integral. The remainder fraction o(1) changes the type total energy and type-pair aggregate overlap divided by T by o(1), since all row masses≤1 and margins bounded. Type permutations on the entire assembled table make individual diagonal and off type-pair averages uniform, and averaging ordered off pairs gives the required 1/T moments. Thus the construction above can be applied on all admissible T, not merely a sparse subsequence.

Conversely take any actual representation in the class with these margin types on T=r+1 positive-height labels, all high free vectors collinear, all remainder heights zero, and bounded normalized C_K tending to C. The argument of isotropic-fair-margin-obstruction.md Section 4 applies for arbitrary fixed finite types: low mean forces all highs on one ray, t_i=Θ(√δ), high old norms²=b−O(δ); S=Θ(1/K), e_K=b/(cS²)→e>0 along a subsequence. The true shifted normalized G satisfies diagonal e+o(1) and all off upper (m_i m_j/μ−e+o(1))/T. Repair each old part's rows by proportional shrink then column-deficit/row-deficit filling, preserving all fixed margins. The aggregate diagonal and off type-pair moment change divided by cT is o(1), by the same row-excess O(K^(5/2))+O(K²) estimates (for within-type ordered off aggregate use type total square minus individual squares). In each resulting exact table, column Gram row sums satisfy Σ_j G_ij=m_i; hence for every type a the sum over b of its ordered off-pair aggregates divided by T is π_a(m_a−e)+o(1). Their corresponding upper limits π_aπ_b(m_a m_b/μ−e) sum to exactly π_a(m_a−e). As the number of types is finite, each aggregate must attain its upper limit up to o(1). Symmetrize within types to obtain (I) for this e. Thus e≤e_*. Actual height bound gives e≥μ/C and C≥μ/e_*.

Combining converse and forward with arbitrarily small fixed slack proves

    lim_{T admissible→∞} c_min,collinear(K,h,T−1) h²/(4K(T−1)) = μ/e_*.

This is a precise variational equivalence for the actual geometric subfamily with fixed finite margin types and collinear high free vectors (arbitrary norms, arbitrary actual old centroid). It does not assume a proof of global isotropic optimum for all margins, and does not restrict ungrouped/distributed free-rank mechanisms. 

For the historical fixed three-type nonuniform margins in isotropic-fair-margin-obstruction.md, we proved abstract e_*=45841/35520 with exact slot-pattern attainment. Consequently their exact **physical** collinear normalized asymptotic optimum is 56832/45841, strictly above the uniform-margin value 100/81. This closes that specified geometric competitor and supplies a general route from any future abstract isotropic counterexample with e0>e(μ) to a genuine unrestricted A5 counterexample (via the collinear subfamily), but does not claim such a superior pattern is currently known.