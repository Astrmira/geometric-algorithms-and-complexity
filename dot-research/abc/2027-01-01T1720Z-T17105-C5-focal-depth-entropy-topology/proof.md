# Focal depth controls multiscale entropy and Cantor-Bendixson rank

## Theorem

Let ℛ be a bounded nonempty set of positive radii, and let D=D_{1/2}(ℛ) be its below-focal logarithmic depth from the companion radius theorem. If D<∞, then:
1. for a fixed enclosing interval of length L and every dyadic scale ε=L2^{-n}, ℛ is covered by at most sum_{j=0}^{3D} binom(n,j) intervals of length ε (with binomial coefficients beyond n counted zero);
2. its upper box dimension is zero, and its packing / covering numbers grow at most polynomially in log(1/ε);
3. the compact closure of ℛ is scattered with finite Cantor-Bendixson rank at most 3D+1, under the convention that a singleton has rank 1.

Consequently every bounded positive radius set whose covering numbers exceed every polylogarithm along a sequence of scales, and in particular every such set of positive upper box dimension, has infinite focal depth and hence infinite heavy chromatic number for true ordinary BOUNDED balls in R³. This covers many above-only accumulation sequences beyond the actual-below-limit theorem.

The covering estimate is a necessary consequence of finite depth, not an equivalent dimension criterion. A rank-two compact palette of box dimension zero and O(log²) packing can nevertheless have infinite interior chromatic number, as shown by the finite-block example below.

## 1. Ordered dyadic tree lemma

Choose a half-open interval [A,A+L) strictly containing the bounded set (ensure its supremum is not the right endpoint), and form its half-open dyadic partition tree. A node is occupied if it contains an element of ℛ. At every binary branching node (both children occupied), call following the right child a right-branch event. Unary steps do not count. Any occupied level-n cell has a representative r∈ℛ therein, and its path from the root is the initial path to r.

List the right-branch events on this path as j=1,...,M. At event j, let I_j have length L_j, split boundary b_j, and choose p_j∈ℛ in its occupied left sibling. Then p_j<b_j≤r and p_1<p_2<...<p_M<r. The next branching interval I_{j+1} is nested in the right child of I_j, with left endpoint ≥b_j, length L_{j+1}≤L_j/2, and r lies in its right child, so
   r-p_j > L_{j+1}/2 .
On the other hand p_{j+3} lies in I_{j+3}, as does r, and L_{j+3}≤L_{j+1}/4. Thus whenever j+3≤M,
   r-p_{j+3} < L_{j+3} ≤ L_{j+1}/4 < (r-p_j)/2 .
Choosing indices 1,4,7,... and reversing their order provides a below-focal chain at T=r with length ceil(M/3), with consecutive distance ratio <1/2. We require only selected p_j<T; the focal endpoint T itself may belong to ℛ. Hence M≤3D. This exact bound works with arbitrary spacing and no limiting arguments.

## 2. Entropy bound

A binary rooted tree of depth n where every path has at most K right-branch events has at most
   B(n,K)=sum_{j=0}^K binom(n,j)
occupied leaves at depth n. Indeed a unary root has at most B(n-1,K) leaves. At a binary root, left subtree keeps budget K, right subtree reduces it to K-1. Thus by induction the leaf count is at most B(n-1,K)+B(n-1,K-1)=B(n,K). The bases n=0 and K=0 have one occupied leaf. Missing levels or earlier ending branches may be extended by unary steps for the bound. Apply K=3D to the occupied dyadic tree. Each occupied leaf contributes one interval of exact length L2^-n covering its radii. For arbitrary ε choose successive scales to obtain the polylog bound. This implies upper box dimension zero by the standard limsup of log covering number over log(1/ε). Packing follows since two points at separation >ε cannot lie in one half-open interval of length ε (the alternate nonstrict convention changes constants only).

If every polylogarithmic bound fails, D cannot be finite; the previously proved focal-depth theorem gives actual bounded-ball unbounded heavy colouring. No regularity of ℛ is assumed.

## 3. Finite Cantor-Bendixson rank of the closure

Prove, more generally, that a bounded nonempty subset whose occupied dyadic tree has at most K right-branch events along every path has closure of derivative rank at most K+1. At K=0 any binary branching would yield some actual representative in its right child with a right event, so the occupied tree is unary and its closure is a singleton.

For K>=1, follow the leftmost occupied child (the unique occupied child at unary nodes). The nested intervals have lengths tending to zero and yield the infimum point a of the set; it might not belong to the subset itself. At each binary branching along this leftmost spine, the entire right sibling subtree has remaining budget K-1 (all representatives in it incurred that right event), and its occupied set has closure of derivative rank ≤K by induction within that interval. Every original point except possibly a diverges from the spine at one of these right siblings. The right siblings converge to a in the sense that all but finitely many lie inside every relative neighbourhood of a, because their parent interval lengths tend to zero. Thus the full closure is {a} union the closures of these occupied right siblings; away from a the union is locally finite, even allowing their closed endpoints to meet. The K-th Cantor-Bendixson derivative of a finite union of closed sets is the union of their K-th derivatives (use finiteness and sequential compactness at the first derivative, then induction). Locally away from a, all constituent K-th derivatives are empty. Therefore the K-th derivative of the full closure is contained in {a}, and its (K+1)-st derivative is empty. This completes the proof and handles nonclosed occupied subsets and dyadic boundary points without assigning extra budget to closure points.

Apply K=3D. A compact metric set with empty finite derivative is scattered and countable, by writing it as finitely many isolated-point layers in a second-countable space.

## 4. Explicit consequences and sharp qualitative limitations

For any R_*>0 and α>0, the positive bounded palette
   {R_*}∪{R_*+j^{-α}:j>=1}
has only its above-approaching accumulation point R_*, but has positive upper box dimension. Among j=N,...,2N, consecutive distances are >=α(2N+1)^(-α-1) by the mean value theorem, so there are N+1 points separated by that scale. Its upper box dimension is at least 1/(α+1)>0, hence ordinary interior χ_big is infinite. This is a rigorous new natural above-only accumulating class, not a generic above-accumulation proof.

By contrast the compact finite-block palette
   {1}∪ ⋃_{j>=1} {1+2^{-j}-2^{-j-3-ℓ}:0<=ℓ<j}
has one accumulation point 1 (rank two), and at scale 2^-N all blocks j>=N fit in [1,1+2^-N], while earlier blocks have O(N²) total points. Hence its covering number is O(log²(1/ε)) and box dimension zero. Yet its below-focal depth is infinite by the exact finite-chain theorem (each j-block is a length-j focal chain), and actual interior χ_big is infinite. Thus finite rank and even polylogarithmic metric entropy are insufficient CONVERSES. Ordinary-ball upper colouring for finite focal depth remains only the separately stated deep conjecture, which includes the singleton unit-radius question.

These results give a topological and multiscale metric consequence of the proposed focal-depth invariant, without pretending that entropy controls the unknown upper chromatic bound. The proof is self-contained and not dependent on numerical controls.
