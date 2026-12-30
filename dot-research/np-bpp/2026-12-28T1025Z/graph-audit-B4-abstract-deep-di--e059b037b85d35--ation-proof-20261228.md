# Sharp common linear-control rank and affine-tree leaf count for disjoint deep Boolean monomials

Pure finite-dimensional GF(2) mathematics. Credit B4's adaptive quadratic-test-tree and exact quadratic-character moment machinery. This note isolates a tight structural separation, not another generic moment algorithm or physical carrier.

## 1. Exact restriction degree of an affine point indicator

For t independent binary variables, the indicator of any one prescribed point is the product of the t corresponding literals, and has unique squarefree ANF of degree t (for t=0 it is constant one). An invertible affine coordinate change cannot increase the degree of any polynomial, and applying its inverse gives invariance of degree under such changes. More generally, composing a Boolean polynomial on an affine space with an affine surjection preserves degree: the upper bound is by substitution, and the lower follows by composing with an affine right inverse. This applies to affine restrictions and constant cases.

Let V be any binary coordinate space containing a coordinate block B of d bits, and let f_B(x)=product_{j in B}x_j. Its value is the indicator of the all-ones point in that block. For an affine cell C=x+W (W a linear direction subspace), consider its projection onto B. If the projected affine space does not contain the all-ones point then f_B restricted to C is zero. If it does contain that point, and its dimension is t=dim pi_B(W), then f_B restricted to C is the pullback of an affine-space point indicator and has degree exactly t. The proof is §1's affine surjection argument, so it does not assume the cell fixes individual coordinates or ignores variables outside B.

## 2. Tight rank of a single global linear control

Take disjoint coordinate blocks B_i of sizes d_i>=3 and exponents f_i=f_{B_i}. A common linear-control subspace L⊂V* is required to make every f_i quadratic (degree<=2) on each affine fiber of the evaluation map on L. Its common tangent space is W=ann(L).

For each block choose a point whose projection to that block is all ones. Its L-fiber contains that point, hence by §1 requires dim pi_{B_i}(W)<=2. Conversely if these dimensions are at most two, every restriction on every L-fiber is either zero or has degree at most two. Thus this condition is exact, not just a necessary assertion.

For each block, the annihilator in its own coordinate dual of pi_{B_i}(W) has dimension d_i−dim pi_{B_i}(W)>=d_i−2; when extended by zero to other coordinates, these forms lie in ann(W)=L. Since the blocks are disjoint, those block-specific dual subspaces are independent. Consequently

dim L >= sum_i (d_i−2).

The bound is attained by taking d_i−2 individual coordinate controls per block. Therefore the minimum common linear-control rank is exactly the displayed sum, regardless of allowing arbitrary mixed linear forms across blocks or with extra outside bits. In particular for m disjoint cubic monomials it is exactly m. A fixed-common-rank strategy that explicitly enumerates fibers would have 2^{sum_i(d_i−2)} fibers; this is a limitation of that strategy, not a lower bound for all exact moment algorithms.

## 3. Tight individual affine decision-tree leaf count

For a single block B of size d>=3, allow any binary affine-linear test at each decision node, including tests of outside coordinates and arbitrary adaptive choices. Each nonempty terminal cell must make f_B a polynomial of degree<=2 in affine coordinates. Count only nonempty leaves.

There is a tree with exactly d−1 nonempty leaves: test the first d−2 block bits sequentially, stop as soon as one is zero (constant-zero leaf); if all are one, the last two bits have quadratic product. The d−2 zero exits and one final leaf give d−1.

For the converse, fix any input point having the entire block equal to one and follow its path. Its final affine cell C contains that point, so §1 forces dim pi_B(W)<=2 for that cell's tangent W. A single nonredundant affine test within a nonempty cell can drop its dimension by at most one; it can reduce the dimension of the block projection by at most one as well. Starting with block projection dimension d, the path needs at least d−2 nonredundant tests. Each such test has a nonempty sibling cell (a nonconstant affine form on an affine space realizes both bits), which has at least one nonempty descendant leaf and is disjoint from all other sibling subtrees along the path. Counting the final leaf gives at least d−1. Thus the optimal number of nonempty leaves is exactly d−1, even permitting arbitrary affine tests and auxiliary outside coordinates.

The same proof for several disjoint blocks already gives a strict gap between low-rank common conditioning and separate adaptive exponent descriptions. For a single block the minimum linear control is d−2 and its full fiber enumeration count is 2^{d−2}, whereas the optimal adaptive tree has only d−1 leaves.

## 4. Consequence for separately certified character tests, with scope

The individual point-indicator exponents admit polynomial-size adaptive descriptions even when no small global common control rank exists. If one is using B4's exact quadratic-character moment procedure on individually certified affine leaf cells, this family supplies a simple sharp comparison: a pair of such characters may be evaluated by intersecting their leaf cells (and any current fixed affine input conditions), with at most (d_i−1)(d_j−1) cell intersections. On each surviving intersection the sum mod 2 of the two restricted quadratics is quadratic, so exact finite Gaussian elimination for the affine cell and exact quadratic character summation apply. The intersections partition the affine input domain; no disjointness or independence assumption beyond the tree partition is needed for that calculation. This observation invokes the existing moment machinery rather than claiming a new universal symbolic inversion or arbitrary marginal algorithm.

This is an abstract exponent family and does not assert a native physical residue carrier, a generic number of small leaves, or a universal complexity consequence. The novelty asserted here is solely the tight lower/equality comparison between common linear control rank and individual affine-tree size on explicit disjoint deep monomials.
