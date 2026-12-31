# Spectrally dominated fair transport: exact physical finite-type-center variational class

The true counterexample fair-type-free-geometric-counterexample.md shows that forcing the old type covariance to be isotropic can miss genuine microscopic free type modes. This theorem characterizes a broader actual A5 class by a weaker and natural finite-dimensional spectral constraint. It does NOT characterize the unrestricted original optimum.

Fix k finite positive rational type proportions π_a and positive rational margins m_a, μ=Σπ_a m_a>1. For admissible T with T_a=π_aT and M=μT integral, let K=M−h with h≥1 fixed, N=K−T, and now r=T−k. The physical class consists of actual smaller labels with:
- T high positively heightened labels of these types, normalized margins m_i=M s_i/S, S=Σ s_i; all N other heights zero;
- high free vectors exactly equal WITHIN each type (arbitrary center vectors in at most k dimensions, not necessarily collinear);
- all distinct smaller-label within dots equal a=(M−1)δ, not merely ≤a; free dimension ≤K−1−r.

The all-within equality is an extra CLASS restriction; it is used in the reverse theorem. No equality is imposed on smaller-to-old across dots beyond the actual ≥b.

For the abstract fixed-column row-one M×T tables U≥0, after type symmetrization define H_T=E[(U−1mᵀ/M)ᵀ(U−1mᵀ/M)], and let χ_a=1_{type a}/√T_a, u=1_T/√T, v=(√π_a)_a. An attainable **spectrally dominated fair energy** e0>0 means
- each type-averaged individual squared column energy tends to e0 (hence all columns do after symmetry);
- the k×k compressed centered covariance K_T=(χ_aᵀ H_T χ_b) converges to K with

      0≼K≼e0(I−vvᵀ), K v=0.

Let e_dom be the supremum of these attainable limiting energies. The physical optimum in the above class has exact asymptotic value μ/e_dom.

## 1. Forward construction from the abstract spectrum condition

Type-symmetrize every table mixture without changing its margins or specified moments. On the within-type subspaces P_a, the population centered Gram H_T has scalar eigenvalues λ_a=e0+o(1), since averaged diagonal approaches e0 and each same-type off raw Gram entry is O(1/T) (nonnegative total per type O(T), spread over Θ(T²) pairs). On the type-constant centered subspace W, dimension k−1, H_W has the compressed eigenvalues K_T restricted to v⊥.

First regularize the abstract mixture if necessary, to ensure H_W uniformly positive on W and leave only the upper spectral constraint nonstrict. A valid same-margins reference table is obtained by adding q0(I−J/T) on the first T rows of the row-constant mean mᵀ/M, and zero centered entries on the remaining M−T rows. Choose fixed q0>0 smaller than min_a m_a/μ. Then row and column sums exact, entries nonnegative, centered Gram q0² P, and every column squared energy q0²+o(1). Mix original tables with a fixed small reference probability η>0. The resulting margins are unchanged, fair energy eη=(1−η)e0+η q0², and type covariance limits Kη=(1−η)K+η q0²(I−vvᵀ) obey

    η q0² I_W ≤ Kη|_W ≤ eη I_W.

For any desired C>μ/e0, take η sufficiently small that C>μ/eη. Now fix θ<1 close enough to one that e=μ/(Cθ²)<eη. As before choose c even, c h²/(4Kr)→C, S=hδθ/(2sqrt b), s_i=S m_i/M, e_K=b/(cS²)→e, α²=e_K/eη. Keep low free geometry v²=(h+T)δ/N and high common components t_i=(δ+sqrt b s_i)/v from the explicit counterexample proof. Let Gpre be the desired old normalized Gram before adding type free modes as there.

On P, Gpre=e_K P−ζ(Ps)(Ps)ᵀ with ζ=Θ(T), Ps∈W, norm correction O(T^−2). Let H_W be the actual type-centered block of the REGULARIZED abstract population H_T. Its eigenvalues on W are bounded below by a positive constant and have asymptotic upper eη. Choose

    ρ_T = max(0, λ_max(H_W)−eη) + T^−1 = o(1)

(for W trivial, no correction needed). Then the desired old Gram on P is

    Gperp = e_K Σ_a P_a + α²(H_W−ρ_T P_W).

It remains uniformly positive definite on P. The extra normalized free Gram

    F = P Gpre P−Gperp
      = α²(eη P_W−H_W+ρ_T P_W)−ζ(Ps)(Ps)ᵀ

is PSD, rank precisely k−1 for nonempty W and large T: its first term has min eig at least α²/T on W, which dominates the O(T^−2) height rank-one term. It annihilates all within-type contrasts and u. Thus choose actual centered free type vectors with Gram cS²F in k−1 dimensions, constant within type and norm² O(1/T) per label (type group counts Θ(T)). As before define G=Gpre−F; its P block is Gperp and u block/cross unchanged, with positive Schur complement from fixed θ<1.

Now apply the NONSCALAR type-population analytic correction proof of fair-type-free-geometric-counterexample.md Section3 exactly: sample c/2 true tables of the regularized population, duplicate each, empirical H differs in mixed-entry norm o(1) from H_T by scalar Bernstein + union bound. Population extension M0=H_T+eη uuᵀ has bounded positive spectrum, and its type-symmetric resolvents have uniform mixed bounds O((1+t)^−1). The target extension Gperp+e_K uuᵀ differs from α² M0 by

    Σ_a (e_K−α²λ_a)P_a − α² ρ_T P_W.

Each within-type coefficient=o(1) times projector diag O1, off O(1/T); type projector entries O(1/T) times ρ_T=o(1). Hence this is a small mixed-entry norm perturbation even if the fair diagonals converge at no specified rate. The proved resolvent/Neumann matrix-function argument gives exact P-whitening R=α I+Ecor, diag Ecor=o(1), off Ecor=o(1/T). Complete the u-block by the same paired ±f construction and Schur decomposition; every entry addition O(T^−3/2), strict α<1 and margin m_i/M positive floor make each resulting corrected shifted score nonnegative, with exact fixed columns. The exact old simplex score map realizes G, not an approximate covariance.

The true high free vectors are t_i g_axis+v_type(i), identical within each type. Low free simplex is orthogonal to both the common g axis variations and all k−1 type directions. High old Gram excludes exactly the added actual free Gram, so all smaller units and within pair dots are exactly a (high-low and low-low checked by same t_i,v formulas); original old-across dots ≥b by nonnegative shifted scores. The total real free dimension is

    1 + (N−1) + (k−1) = N+k−1 = K−1−r

with r=T−k. All physical height and mean constraints follow as in the proved counterexample. This constructs every fixed C>μ/e0.

## 2. Reverse in this specified real class

Take any bounded-C actual sequence of the stated class. Same-type counts are Θ(T), hence each high label has another distinct same-type label for large T. Their equal free vectors and actual within pair inequality imply

    ||z_i||²≤−δ−2sqrt b s_i+(cM−1)s_i²=O(δ),

since c=Θ(T²), S=O(1/T), each fixed-margin height s_i=O(T^−2). Thus actual high old norm²=b−O(δ) and total shifted-score energy forces S=Θ(1/T) by the same full row-energy estimate. Along a subsequence e_K=b/(cS²)→e>0. Normalize actual shifted tables by S. Their same columns m_i and diagonal energy uniformly e+o(1) follow actual unit norms.

Crucially all higher within pair dots are exactly a by this **class assumption**, so their old Gram (before row repair) has

    P WᵀW P = bP−PssᵀP−PZP ≼ bP,

where Z is the actual free Gram of the highs, PSD. This identity would NOT hold with arbitrary slack in smaller pair inequalities; we do not use it outside the class. Since true centered normalized shifted-score Gram equals WᵀW/(cS²) exactly, its type-centered compression is ≤e_K I_W. Repair the original shifted rows to be row-one by proportional shrink then exact column/row deficit fill as before, preserving same margins. The normalized full-bank row deviation squares O(T²) imply all type total moment changes divided by cT are o(1), and hence changes in the k-dimensional compressed centered covariance are operator o(1) (type populations fixed positive proportion). Diagonal type average still tends to e. Type symmetrization maintains the aggregate compression exactly. Passing to a finite-dimensional convergent subsequence, the repaired true tables thus attain a dominated-fair energy e with 0≼K≼ePv. So e≤e_dom, and the actual height bound gives e≥μ/C.

As in the isotropic bridges, a limit along a sparse admissible sequence can be extended to all admissible T by repeating large o(T)-sized blocks, filling the admissible remainder by mean row-one tables, and type symmetrizing. Aggregate normalized type moments are preserved up to o(1), hence both dominance condition and fair diagonal limit. Positive e_dom exists via the q0 reference. Forward + reverse prove

    lim c_min,class h²/(4Kr)= μ/e_dom

along the fixed-type admissible counts, with r=T−k, for exactly this free-equality/within-pair-equality class.

This is a new arithmetic/spectral variational principle, broader than the isotropic collinear one. It gives an actual unrestricted upper mechanism through that subfamily, but the reverse used special finite types, equal within-type free vectors and exact smaller pair dot constraints. It is NOT a reverse theorem for arbitrary unrestricted geometry. Whether a still broader weighted finite-type version or unrestricted completeness holds is a separate research question.