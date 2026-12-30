# Limits of the dense-lattice dyadic construction and its Danzer connection

Companion to ../c4_dense_lattice_allconvex_weak_nets/theorem.md. The first result is an exact lower bound for a deliberately restricted finite grid template; the second explains why a general log-free dense-lattice upper would be a major open-problem advance. Neither is a new unrestricted weak-net lower or a Danzer solution.

## 1. Common-determinant zero-phase dyadic product template is sharp
Fix d>=2, a desired constant C>=1 and q=2^k. For each nonnegative integer tuple b=(b_1,...,b_d) with sum b_i=k, let

  G_b = {z∈[q]^d: 2^(b_i) divides z_i for all i}.

Every G_b has exactly q^(d-1) lattice points. Suppose a collection of these grids has a union hitting every actual axis-aligned lattice box inside [q]^d with at least Cq stock points, where the stock is the **entire** integer cube.

Choose a fixed integer B>=1 with 2^(dB)>=C. For each a=(a_i) with nonnegative integers sum a_i=k and max a_i<=k-B, consider the actual integer box

  H_a = product_i [1,2^(a_i+B)].

Its lattice cardinality is exactly 2^(dB)q>=Cq. It intersects G_b if and only if b_i<=a_i+B for every i: if one fails the coordinate interval lies strictly below the first positive multiple; if all hold, the point (2^(b_i)) is in H_a∩G_b. Since sums of a_i and b_i agree, this condition also implies b_i>=a_i-(d-1)B. Thus a fixed b hits at most (dB+1)^d distinct target exponent-tuples. The number of such a is Theta_d,B(k^(d-1)) as k grows: the unrestricted composition count is binom(k+d-1,d-1), while excluded tuples with some a_i>k-B have the other entries totaling <B, only O_d,B(1) choices. Therefore any template hitting all targets requires T=Omega_d,C(k^(d-1)) distinct exponent-tuples.

This count really implies a cardinality lower even with overlapping grids. For any a,b,

  |G_a∩G_b| = q^d / 2^(sum_i max(a_i,b_i))
             = q^(d-1) 2^(-||a-b||_1/2).

For fixed a the sum over all b of 2^(-||a-b||_1/2) is bounded by a constant depending only on d (bound by the product of d convergent two-sided geometric series, allowing all Z^d differences). If f(z) is the membership depth in the chosen T grids, then sum_z f(z)=T q^(d-1), sum_z f(z)^2<=C_d T q^(d-1). Cauchy–Schwarz gives

  |union grids| >= (sum f)^2/(sum f^2) >= c_d T q^(d-1)
              = Omega_d,C(q^(d-1) (log q)^(d-1)).

The universal all-tuples template of the preceding result has the matching size upper by summing individual cardinalities; changing the constant C to that required by its progression lemma does not affect the order. Hence its logarithmic aspect-split cost cannot be removed merely by retaining a smaller subset of the **same zero-phase, common-determinant, axis-aligned dyadic product grids**. Arbitrary grid shifts, arbitrary unions, variable determinants, non-grid points and genuinely different nets are not excluded. This is a restricted construction lower, not even an unrestricted lower for rectangular queries.

## 2. Why general log removal would reach Danzer's problem
Suppose in a fixed d>=2 one could strengthen the previous dense-lattice theorem to an absolute O_d(n^d/s) weak upper for full [n]^d and all integer thresholds s. We show this implies volume epsilon-nets of O_d(1/epsilon) points for all convex bodies in the unit cube.

Let K⊂[0,1]^d be a compact convex body of volume >=epsilon>0. John gives E⊂K⊂dE so volume(E)>=epsilon/d^d. All semiaxes of E are <=sqrt(d)/2, since its longest diameter lies in the unit cube, hence the shortest semiaxis is >=c_d epsilon. Take E'=(1/2)E about its center, with volume >=epsilon/(2d)^d. Set n=ceil(C_d/epsilon) sufficiently large. Partition the unit cube into n^d half-open cubes of side 1/n with upper-right corners from [n]^d/n. For every z∈E' the assigned grid corner is within sqrt(d)/n <=half the shortest semiaxis; the triangle inequality in the elliptical norm puts that corner in E⊂K. Each assigned grid corner represents volume at most n^(-d), so K contains >=c'_d epsilon n^d grid points. Choose s=floor(c'_d epsilon n^d) (reduce constant or increase n to ensure positive and floor loss at most two). The hypothetical lattice weak upper, rescaled to unit cube, therefore gives one finite net of size O_d(1/epsilon) hitting every such K. The same argument accommodates open interiors with a strict scale margin by choosing larger n.

Solomon and Weiss, *Dense forests and Danzer sets*, Annales scientifiques de l'École normale supérieure 49 (2016), https://www.numdam.org/articles/10.24033/asens.2303/, establish the equivalence between finite box/convex-volume epsilon-net rates and Danzer-set growth. In particular this linear rate yields a Danzer set of finite density (the longstanding question). The existing dyadic bound instead gives O_d(epsilon^(-1) log^(d-1)(2+1/epsilon)), since n=O_d(1/epsilon) and s=O_d(epsilon^(1-d)). This merely recovers the classical growth order of Bambah–Woods, not a new Danzer breakthrough. Solomon–Weiss improve the general growth order to O(T^d log T) probabilistically. The connection explains why the broad log-free lattice goal is genuinely deep; it does not establish an unconditional log lower for unrestricted nets.

Related background for the progression input: Tao–Vu discrete John's theorem (Additive Combinatorics, section 3.5, Lemma 3.36) and the improved GAP-approximation literature, e.g. arXiv:1904.05280, https://arxiv.org/abs/1904.05280. The adjacent proof is a self-contained fixed-d affine/unimodular progression argument; no priority claim is made for the discrete John principle.

## 3. Finite control
replay.py verifies actual target-box lattice incidences, exact pair intersection counts and union second moments over four small integer cubes in dimensions 2–4. It is an independent check of the restricted template lower algebra, not an exhaustive search over all weak hitting sets.
