# Exact rank-metric primal/dual weight enumerator transform via alternating-wedge rank Markov recurrence
Frozen 2026-12-27. Strengthens the preceding target-aware wedge-slice mixing criterion: compute its exact target-odd dual rank sum from actual PRIMAL free-erasure span rank histograms, without enumerating every dual when the primal admits verified rank decomposition. Finite symplectic geometry and character counts, not a generic rank-weight histogram acquisition. Fixed independent direct enumeration beta<=5 and nontrivial direct-sum coset included.

## 1. Exact primal/dual transform
Use preceding actual free-erasure restricted cycle matrix affine family A0+L⊂Alt(beta) over GF2; L span of physical allowed free-edge wedges, actual quotient Phi kernel L, dim q=dim Alt(beta)-dim L, target tau=Phi(A0). Let dual alternating M(a) represent a linear combination of quotient coordinates so Phi(u wedge v)·a=u^T M(a)v. Uniform ordered k-tuples (u_i,v_i) give syndrome count
    N_k(t)=2^(-q) sum_{a in GF2^q} (-1)^(a·t) 2^[k(2 beta-rank M(a))],
exact proof preceding. Target-aware slice failure sufficient weight sum is
    S_tau(k)=sum_{a:a·tau=1} 2^(-k rank M(a)).
Subtract counts at 0 and tau, since 1-(-1)^(a·tau) is exactly 2 if odd else0:
    S_tau(k)=2^[q-1-2 beta k] [N_k(0)-N_k(tau)].
If q=0 or tau=0 both counts equal and S=0; handle separately in arithmetic. Nonnegative exact difference, not floating cancellation. If S_tau(k)<=1/2, preceding random slice trial verified linear solve succeeds with prob>=1/2; actual output genuine full quotient representative rank<=2k. No min rank guarantee solely from this union bound.

Let f_(beta,k)(r) count ordered k wedge-factor pairs yielding ONE specified alternating matrix A of rank r. GL(beta,2) is transitive by congruence on rank-r alternating matrices, and transforms wedge tuples bijectively. Thus count depends ONLY on r. By definition
    N_k(0)=sum_(A in L) f_(beta,k)(rank A),
    N_k(tau)=sum_(A in A0+L) f_(beta,k)(rank A).
Given exact two PRIMAL rank histograms, get target-odd DUAL weight sum without listing dual matrices. Next derive f in polynomial work, including rank0 and zero radical.

## 2. Exact rank transition counting for one uniform alternating wedge
Fix any alternating beta×beta A of rank r even. By congruence choose nondegenerate r×r alternating block J and zero radical dimension z=beta-r. Congruence bijective on ordered u,v. Write u=(a,p),v=(b,q) in nondegenerate/radical split and add W=u v^T+v u^T. Here q denotes radical vector, not quotient dimension. Split by dimension h=span(p,q)∈{0,1,2}.

h=2: radical projections independent. Choose radical basis sending p=e1,q=e2. Two-radical-coordinate wedge block J2=[[0,1],[1,0]] nonsingular. Cross block to old nondeg coordinates [b,a], top update a b^T+b a^T. Eliminate J2 by Schur complement: correction [b,a] J2 [b,a]^T=b a^T+a b^T cancels added top wedge over GF2. Other radical coords zero. Thus rank exactly r+2. Count ordered p,q independent (2^z-1)(2^z-2), old nondeg projections arbitrary2^(2r):
    C_plus(r)=2^(2r)(2^z-1)(2^z-2).
If z=0 or1 product exactly zero (z0 first factor0 despite second=-1); no invalid rank state.

h=1: radical projections dependent nonzero. Invertible GL2 change of the pair u,v preserves wedge (det1 over GF2) and makes p≠0,q=0 (swap/add). Choose p as first radical basis vector. If b=0 then v=0 and no change. Otherwise active block on r+1 coords is
    [ J+a b^T+b a^T , b ]
    [ b^T            , 0 ].
Kernel (x,t) satisfies b^T x=0, Jx+b(a^T x+t)=0. Set s=a^T x+t. Then x=J^-1 b s, b^T x=0 automatically since inverse alternating, t=s+a^T x uniquely. Parameter s arbitrary one bit, x nonzero if s≠0. Kernel dimension1; rank r. Other radical coordinates zero. If r=0, b0 automatically, case included. Thus every h1 leaves rank unchanged.

h=0: both radical projections zero; update old nondeg block only. If r=0, u=v=0, unchanged. For r>0 kernel equation J x+a(b^T x)+b(a^T x)=0. Put alpha=b^T x, gamma=a^T x, c=b^T J^-1 a. Then x=J^-1(a alpha+b gamma) and equations alpha=c alpha, gamma=c gamma. If c=0 kernel trivial, rank r. If c=1, a,b independent (alternating symplectic product1), parameters arbitrary and injective, kernel dimension2, rank r−2. Count such ordered a,b: a≠0, then nonzero linear form in b has exactly2^(r−1) solutions.
    C_minus(r)=(2^r-1)2^(r−1) for r>0, 0 for r=0.
No negative exponent at r0. Total ordered pairs2^(2beta), so
    C_same(r)=2^(2 beta)-C_plus(r)-C_minus(r).
These exact nonnegative integer counts cover all cases incl beta0/1 and full rank z0. No independent random matrix entry assumption.

## 3. Exact fixed-matrix k-wedge representation counts
Let T_(k,r) count ordered k-tuples of wedges with resulting rank r over ALL alternating matrices. Initialize T_(0,0)=1, others0. Recurrence
    T_(k+1,r')=sum_(r even) T_(k,r) C_(r→r')
with only three transitions above, because each fixed rank-r matrix has same transition counts. O(beta k) bigint updates, bit length O(beta k+1) (total tuples2^(2beta k)).

Number M_(beta,r) of alternating beta×beta matrices rank r even: choose r-dimensional image subspace; Gaussian binomial [beta choose r]_2 = product_{i=0}^{r-1}(2^beta-2^i)/(2^r-2^i), counting ordered independent r-tuples then dividing basis counts. For fixed image with basis X, every form uniquely X B X^T with r×r nondegenerate alternating B (left inverse proof). These B count |GL(r,2)|/|Sp(r,2)| by congruence transitivity/stabilizer. |GL|=product(2^r-2^i). For r=2s, count symplectic bases recursively: first nonzero a (2^r−1), b with pairing1 (2^(r−1)), then basis on their orthogonal complement dimension r−2. Hence |Sp|=2^(s²) product_{j=1}^s(2^(2j)−1). Rank0 count1, empty products. Exact positive integer formula.

Uniformity under GL congruence implies
    f_(beta,k)(r)=T_(k,r)/M_(beta,r)
exact integer division, 0 if unattained. This is fixed-matrix count, not total rank-class probability. Polynomial bit length O(beta²+beta k), all exact rational/integer. Can compute for arbitrary numeric k including larger than beta/2 if testing redundancy/mixing; exact minrank solver can restrict to k≤beta/2.

## 4. Verified primal rank histograms and block convolution
For actual free-wedge span L, basis dimension ell, enumerate 2^ell true distinct matrices to obtain both histograms h0(r)=#{A∈L:rank r}, h_tau(r)=#{A∈A0+L:rank r}; use §3 then transform §1. Exact alternative to 2^q dual enumeration (when ell small exact minrank itself trivially enumerable; extra value is exact mixing certificate). No assumption either small.

More importantly suppose actual cycle-coordinate space has a VERIFIED direct-sum split V=direct_sum V_j with its actual affine form A0 block diagonal, and actual free span L=direct_sum L_j, each L_j supported entirely in its own alternating-coordinate block. Must be true linear space equality in a common basis, not guessed from physical disjoint adjacency. Mechanical test: verify A0 off-block zero; compute subspace L_j of given L supported in a particular block by linear equations setting outside entries zero. Direct sum contained in L with disjoint support; equality iff summed dimensions equal dim L. Retain actual congruence basis and generator provenance. If free update coefficients couple blocks or A0 cross terms present, criterion not met. A restricted subspace of free updates can also be used for a new measured family, but histogram certificate follows for precisely the L being evaluated.

Every A∈L then unique independent tuple of block forms, rank additive; likewise A0+L. Compute local h_j histograms by 2^ell_j enumeration or verified exact backend; polynomial integer convolution sums ranks. Cost sum_j 2^ell_j poly plus convolution, not 2^(sum ell_j); counts bit length≤ell_total. Thus if actual block dimensions small or otherwise histograms efficiently computable, evaluate true target-odd dual weight sum even if both whole primal/dual dims large. No general rank histogram acquisition from arbitrary source. Finally N_k(0)=sum_r h0(r) f(r), N_k(tau)=sum_r h_tau(r) f(r); transform exact. If certificate S_tau<=1/2, genuine random u-slice rank acquisition, then actual free representative, beyond which monomer and real row-order conditions remain.

## 5. Fixed independent direct enumeration control
Predeclared small synthetic linear-algebra control executes all edge cases, no seed or tuning. Standalone script c3-free-wedge-rank-weight-primal-dual-transform-fixed-beta0to5-coset-control-20261227-standalone-replay.js. Enumerates all alternating beta-coordinate matrices and ordered u,v for beta=0,1,2,3,4,5; verifies canonical representative each rank transition against §2; explicitly convolves all wedge weights through k=0,1,2,3 and compares rank totals plus equal fixed-matrix counts to Markov recurrence. All PASS incl beta0/1 and full rank z0. For beta5 count of rank0,2,4 matrices 1,155,868; transition (plus,same,minus) r0:(930,94,0), r2:(672,346,6), r4:(0,904,120). For k2 fixed-matrix counts rank0=14416, rank2=2640, rank4=720; for k3 rank0=3810304, rank2=1483776, rank4=967680.

Actual nontrivial predeclared *synthetic* direct-sum primal coset beta5 split {0,1}+{2,3,4}, L span simple wedges (e0,e1),(e2,e3),(e2,e4), A0=e3 wedge e4. Not claiming these synthetic labels a physical source realization. ell3,q=10-3=7. Enumerated hist L:{rank0:1,rank2:4,rank4:3}, translated:{rank2:4,rank4:4}, equal convolution of block histogram (one zero, one rank2) with second L (one zero,three rank2) or its translated coset (all four rank2). Independently enumerate all2^7 dual matrices annihilating generators, target-odd rank sum and compare primal transform:
    k0: N0=1,Nt=0; S=64/1.
    k1: N0=118,Nt=24; S=6016/1024.
    k2: N0=27136,Nt=13440; S=876544/1048576.
    k3: N0=12648448,Nt=9805824; S=181927936/1073741824 <.17.
All exact matches. Thus k3 verified target-aware failure<.17 in this small algebraic coset, while direct rank optimum simpler; this is an independent exact rank-weight identity control only. Parent independently verified actual physical q4 source control for preceding wedge algorithm. No new physical fixture/stock.

This provides a rank metric primal-dual character transform, preserving actual quotient semantics and admitting certified blockwise weight enumeration. Remaining important work: actual structured histogram decomposition or efficient bounds for relevant target-odd rank spectrum on sufficiently difficult real source families. No generic low quotient/rank or NP inclusion.
