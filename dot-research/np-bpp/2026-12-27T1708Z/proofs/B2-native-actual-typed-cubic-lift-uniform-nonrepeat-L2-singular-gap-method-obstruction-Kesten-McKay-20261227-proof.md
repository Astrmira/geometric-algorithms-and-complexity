# Uniform nonrepeat singular-gap method cannot give a fixed gap on growing-girth cubic covers

**Scope.** This note isolates a limitation of one specific, appealing spectral transfer mechanism, not a limitation of the actual gap theorem, nonlinear consistency methods, randomized algorithms, or arbitrary B2 solvers. Mathematical derivation only; no new physical stock/experiment. Credit the independent C4 observation that fixed adjacency moments of high-girth cubic graphs converge to the regular tree law. The argument below makes that observation quantitative for the actual nonrepeat block of a typed cover.

## 1. Actual residual transfer if a measured nonrepeat gap exists

Let A0 be the k-by-k zero-one incidence matrix of an actual cubic ternary base. Each row and column has sum 3. Let A be a typed L-sheet incidence cover, so the N=kL materials and rows come in fibers of L. Every base incidence is lifted by a permutation. The orthogonal averaging maps onto the repeated material and repeated row subspaces are P_M and P_R. The actual identities A P_M=P_R A and A^T P_R=P_M A^T follow incidence type by incidence type. Thus A decomposes into the repeated block unitarily equivalent to A0 and the square nonrepeat block A_nt.

Suppose every Boolean base word violates at least δk exact-one rows (δ>0). For an arbitrary Boolean physical word x, write B(x)=#{physical rows with (Ax)_r≠1}. If the **measured** smallest singular value of A_nt is σ>0, then

  ||(I−P_M)x||² ≤ σ⁻² ||(I−P_R)(Ax−1)||² ≤ 4B(x)/σ².

The last inequality uses actual row counts in {0,1,2,3}; every bad row contributes squared exact-one residual at most 4, every good row zero. No parity, packing, or hidden target hypothesis is used.

Round each actual material fiber to its majority bit b_v, with any deterministic tie. If a fiber's observed density is p, its contribution to squared nonrepeat norm is Lp(1−p), and the Hamming distance to its repeated majority bit is L min(p,1−p)≤2 Lp(1−p). Hence d_H(x,repeat(b))≤8B(x)/σ². Changing one physical bit can alter at most its three actual incident rows. The repeated majority word violates at least δN physical rows. Therefore

  δN ≤ B(x)+3 d_H(x,repeat(b)) ≤ (1+24/σ²)B(x),
  B(x) ≥ [δσ²/(σ²+24)] N.

This is a correct deterministic all-word gap-transfer certificate *when* a nonzero σ bounded below uniformly has independently been verified. It does not follow from a full-rank or full-repeated-kernel property: invertibility permits arbitrarily small positive singular values.

## 2. High girth forces a positive limiting density arbitrarily near zero

Now consider any sequence of actual simple cubic bipartite incidence graphs of increasing size N on each shore, with incidence girth tending to infinity, and write H=[[0,A],[A^T,0]], the 2N-by-2N symmetric adjacency. The empirical spectral measures μ_N have support in [−3,3], because ||H||≤3. For any fixed ℓ, once girth>2ℓ every radius-ℓ rooted ball relevant to a closed walk of length ℓ is the corresponding tree ball. Thus (2N)⁻¹ tr(H^ℓ) is the number of length-ℓ closed walks from the root of the infinite 3-regular tree. This includes odd zero moments and is independent of connectivity.

For completeness compute the canonical tree spectral measure. For Im z>0 the resolvent (zI−H_tree)⁻¹ restricted at the root exists since the adjacency of the infinite tree is a bounded self-adjoint operator. Removing a parent edge gives a rooted branch with two independent child branches. Its diagonal resolvent element r(z) satisfies r=1/(z−2r), by the Schur complement (infinite subtrees use the bounded resolvent). Choosing the branch r(z)~1/z at infinity gives

  r(z)=(z−sqrt(z²−8))/4,
  m(z)=1/(z−3r(z)).

For |t|<sqrt(8), the upper-half-plane boundary has r(t+i0)=(t−i sqrt(8−t²))/4. Consequently the root spectral measure has the continuous density

  ρ(t)=−Im m(t+i0)/π
      = 3 sqrt(8−t²) / [2π(9−t²)]

on that open interval, by the Stieltjes inversion formula. In particular ρ is strictly positive on a neighborhood of zero. Only this interior assertion is needed. The spectral measure of the tree has the root closed-walk moments above. For every continuous function on [−3,3], uniform polynomial approximation and moment convergence prove weak convergence μ_N→μ_tree. In particular, for every fixed ε>0 (take ε<1 without loss), the open interval (−ε,ε) has limiting lower mass at least its strictly positive tree mass c_ε.

The eigenvalues of H are ± the singular values of A, including two copies of each zero singular value. Thus at least (c_ε/2)N singular values of A lie below ε for all sufficiently large N (a weaker factor 1/2 avoids any endpoint issue).

## 3. Nonrepeat block consequence and exact limitation

Suppose these graphs remain typed covers with sheet counts L→∞. The repeated block contributes only k=N/L=o(N) singular values. The preceding positive-linear-count low-singular-value mass therefore cannot be entirely repeated. For every fixed ε>0, the nonrepeat block has singular values below ε, indeed Ω_ε(N) of them. Hence σ_min(A_nt)→0 (even if all these are strictly positive). The deterministic constant from §1 goes to zero.

This conclusion applies after any girth repair that truly preserves the same typed cover identities. If a repair does not preserve them, the spectral splitting itself need not exist; the unrestricted adjacency moment conclusion still holds, but no theoretical nonrepeat block is asserted.

**Boundary.** The failure is the attempt to transfer a fixed gap solely via a uniform global L² inverse bound from the unrestricted real nonrepeat singular gap. It says nothing about a nonlinear entropy/majority proof, small-support expansion, restricted Boolean residual lower bounds, rank-safe exact-word repetition, or other actual algorithmic structures. No arbitrary B2 complexity lower bound and no NP-inclusion claim.
