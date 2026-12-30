# Physical syndrome fibers: alias quotient Hamming seminorm, left-signature circuit compression and pair-witness lower certificates

Graph, 2026-12-28. Pure binary code geometry. All actual matrices and parameter bounds must be verified. Motivated by root's measured all-pair syndrome screening; no raw data sampled, no universal small-discrepancy or expansion claim.

## 1. Exact fiber-invariant alias discrepancy

Let A be the full binary physical row-by-material incidence matrix of a proper cubic inventory. Use all-one odd reference x0 and homogeneous K=ker A. For arbitrary physical word x=x0+h, its true defect is |s|, s=Ah. Feasible syndromes are exactly S=im A. Compute a basis of K and each material's normal (coordinate evaluation on K). Partition material IDs by equal normal, including the zero-normal class if present. Let U be the linear space of vectors constant on each nonzero normal class and identically zero on the zero-normal class. Then K⊂U. All material coordinates and their multiplicities are retained; U is an enlargement, not an assumption that every alias-consistent state is odd.

For feasible s define

  e(s)=dist_H(h,U), for any solution Ah=s.

This is independent of h: another solution differs by k∈K⊂U, and distance to a linear subspace is translation invariant by that subspace. Explicitly, for a nonzero normal class a of size m_a and q_a ones in h there, its contribution is min(q_a,m_a−q_a); for the zero class it is q0. The min is unchanged by a full class toggle, and q0 invariant. Nearest U vector is obtained by majority with deterministic tie, and zero class fixed to zero. This gives exact polynomial computation for any given s via one actual solve and class counts.

The function e is the quotient Hamming seminorm pulled back from GF(2)^N/U by s↦h+U. This map is linear because response addition respects the quotient, so

  e(s+t)≤e(s)+e(t), |e(s)−e(t)|≤e(s+t), e(0)=0.

It may vanish on nonzero syndromes precisely in A(U), the syndrome code of alias-consistent words. If this code has measured minimum nonzero weight G (or verified lower bound, e.g. from known divisibility and exact code membership), then for any x with syndrome s, nearest alias-consistent y satisfies d_H(x,y)=e(s) and |A(y+x0)|≤|s|+3e(s), by physical degree3. Consequently if |s|+3e(s)<G, then y is exactly odd. If every odd word has true weight at least N/3+L, for some measured L>0, any legal x with this small reconstructed defect condition must have e(s)≥L: W(y)≤W(x)+e(s)≤N/3+e(s). Thus a verified upper bound e(s)≤B for ALL feasible |s|≤k with k+3B<G and B<L excludes every legal word of defect≤k. No claim of a universal G,L or e bound.

Do not confuse e with the physical independent-sign lower bound on W. For reference x0=all-one, every nonzero-class contribution to minimum W over independent alias flips equals min(q_a,m_a−q_a), while zero class contributes m0−q0. The sum of those is a lower bound on minimum W in the actual K fiber, since K toggles only a subspace of all independent class toggles. The discrepancy e instead has +q0. They agree only with the appropriate offset adjustment (or no zero class).

## 2. Left-signature sparse-circuit compression

Choose a basis of the left null space ker A^T. Its evaluations on row positions give left signatures ℓ_i, such that s feasible iff Σ_{i:s_i=1}ℓ_i=0. For any feasible nonzero support, its signature list is a dependent multiset. Greedily choose a minimally dependent nonempty subset, remove it, repeat. Over GF(2) each minimal dependency is exactly a zero-sum subset (a circuit, allowing zero singletons and repeated-label pairs); the remainder still sums to zero. The decomposition uses disjoint actual support subsets. Consequently if every actual left-signature circuit c of weight≤k has e(c)≤α|c|, then every feasible syndrome |s|≤k has e(s)≤α|s| by subadditivity. This is a sufficient condition, not an automatic short-circuit enumeration theorem.

A concrete efficient measured regime avoids enumerating all support subsets. Group row IDs by equal left signature; zero class is separate. Suppose the distinct nonzero label family is linearly independent, or more generally its distinct-label dependency code has verified minimum nonzero weight>k. Then every feasible support of size≤k uses an even number of rows in each nonzero signature class. Partition those into disjoint same-signature pairs; zero-class rows arbitrary singletons. Every such pair/singleton is itself feasible. Compute e(e_i+e_j) for same-signature pairs and e(e_i) on zero rows, via the actual fiber solve above, in polynomial time (at most N² actual pair computations). Let d_a be max pair discrepancy in class a, d0=max singleton discrepancy (zero if absent). Then

  e(s) ≤ Σ_a (n_a/2)d_a + n_0 d0,

where n_a is support count in the indicated class. A simple integer-capacity knapsack over class counts (0≤n_a≤m_a, even for nonzero; 0≤n0≤m0) and total≤k computes the maximum of this explicit upper bound in polynomial time. This can be tighter than max d_a·floor(k/2)+d0 k, and does not enumerate physical support. Apply section 1 to exclude low-defect legal words if its measured inequality succeeds. The circuit-girth premise must be verified separately; independence is mechanical Gaussian elimination.

## 3. General distinct-signature leftovers with measured dependency dimension

Without independent distinct signatures, choose one actual anchor row r_a per nonzero left-signature class. For any actual feasible s, write p_a=n_a mod2. Then p belongs to the binary dependency code on distinct nonzero signatures. Define anchor syndrome s_p=Σ_{a:p_a=1}e_{r_a}, itself feasible. The remaining syndrome s+s_p is even within each nonzero class, plus arbitrary zero rows. It decomposes into same-signature pairs. For n_a even the number is n_a/2, for n_a odd it is at most (n_a+1)/2 (anchor may have been included and cancel). Therefore

  |e(s)−e(s_p)| ≤ e(s+s_p) ≤ T(n):=Σ_a ceil(n_a/2)d_a+n0 d0.

Here d_a is defined as zero for a singleton signature class, since its only odd row is the anchor and no pair correction actually occurs. This convention yields the valid bound even when n_a=1. Compute anchor discrepancy once per feasible p by an actual linear solve; then maximize T over n with parity p, capacities and total≤k by one knapsack. Empty feasible count profile ignored. Enumerating all 2^h p, where h is the measured dimension of the distinct-signature dependency code, gives verified upper bound

  e(s)≤max_p [e(s_p)+max_{n feasible on p} T(n)].

It also gives for each p a verified lower bound e(s)≥max(0,e(s_p)−max T). If desired keep exact total cost n and sharper per-class pair bounds. Complexity 2^h poly(N,k), not N^k, under measured h. This only bounds the discrepancy via triangle inequalities: it does not compute exact minimum W over all those fibers or assert the extremizing count profile realizes equality in the triangle inequality. A stronger exact resource backend needs independently verified response-factor decomposition.

## 4. Actual pair-witness metric lower certificates and sparse-support overlap test

For each material pair i,j in a nonzero normal class, e_i+e_j annihilates K and hence belongs to rowspan A. Find actual binary row witness w_{ij} with A^T w_{ij}=e_i+e_j. For a zero-normal material i likewise find w_i with A^T w_i=e_i. For any feasible s=Ah we have exactly

  ⟨w_{ij},s⟩=h_i+h_j, ⟨w_i,s⟩=h_i,

independent of chosen witnesses. For a class of size m, q ones, the number of unordered disagreeing pairs is q(m−q). With e_a=min(q,m−q), this gives

  e_a/2 ≤ q(m−q)/m = e_a(1−e_a/m) ≤ e_a.

Define the explicitly weighted binary code readout

  J(s)= Σ_{nonzero classes a} Σ_{i<j in a}(1/m_a) 1[⟨w_{ij},s⟩=1]
          + Σ_{i in zero class}1[⟨w_i,s⟩=1].

Then e(s)/2≤J(s)≤e(s). Exact rational weights and at most N² pair rows suffice. One may thin pair bank (retaining weights) for a weaker nonnegative lower certificate; two-sided factor2 then pertains only to the full pair bank. The zero class terms are discrepancy terms, not selected-weight lower terms as previously explained.

Let c_r be the column of this witness bank corresponding to actual syndrome row r, viewed as binary vector with fixed nonnegative rational coordinate weights. Then for feasible s,

  J(s)=|⊕_{r∈supp s} c_r|_weighted.

For any subset T of row positions, the elementary pointwise identity/inequality for multiplicity m is

  1[m odd] ≥ m−2 binom(m,2).

It is equality for m=0,1,2 and RHS≤0 for m≥3. Thus

  J(s)≥Σ_{r∈T}|c_r|_w −2Σ_{r<r'∈T}|c_r∧c_{r'}|_w,

with T=supp s. This provides an explicit lower on e(s). In a measured class where all column masses ≥a and all pair overlaps ≤b, any feasible syndrome of exact size d obeys e(s)≥max(0,da−d(d−1)b). One may calculate sharper classwise count-dependent bounds from actual mass/overlap groups. Witness representatives differ by left-kernel vectors, so gauge changes may change individual c_r masses and overlaps, while every feasible XOR readout J(s) stays identical. Any proposed improved gauge must be explicitly verified by A^T w identities; no favorable general gauge or RIP property. The lower can be weak for dense columns and does not guarantee small e(s). It is a different structural certificate from the upper circuit compression, useful also to bound nonzero-class contribution to independent-sign W lower with exact zero-class offsets.

## 5. Limits

All conclusions use full actual A and all actual normal equivalence classes; no raw high-girth assumption needed here. The seminorm and feasible-circuit decomposition are unconditional, but useful numerical screening requires measured G, odd-weight excess L, or verified low-overlap/rank/circuit conditions. The methods do not assert a uniform small number of syndrome classes, low rank, small response tails, coherent alias repair for every legal word, or global exact legal solver. Exact NO on a fiber or low-defect range is not a fixed-gap allword result unless the independently verified promise threshold is covered.
