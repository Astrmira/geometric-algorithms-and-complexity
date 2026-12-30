# Complete SCC recognition of backward-affine block inversion on an actual quadratic direction cube

This extends the preceding B4–C4 triangular-polar and common-isotropic constructive residue witnesses. It recognizes a strictly broader conditional class by an exact dependency graph and affine nonsingular matrix-space checks. C4/Graph prior scalar quadratic Gauss backend remains credited. The new theorem is complete for the ordered block partitions of a FIXED verified direction cube, not complete for choosing among all possible cubes or for arbitrary quadratic maps.

## 1. Obtain a candidate cube, and express its exact map

Let F:GF(2)^d→GF(2)^k quadratic on a verified affine domain in coordinates, base y, Δ(v)=F(y+v)+F(y). Take directions v_1,...,v_k such that both their input vectors and their k increments Δ(v_i) are independent. These are exact Gaussian tests. A mechanical approach without supplied favorable directions is to predeclare a finite list of candidates (for example the actual domain basis and all pair sums, or verified packet moves in the actual direction domain), compute all increments, and use standard two-matroid intersection on the candidate index set: independent in the first linear matroid iff their input vectors are independent, and in the second iff their increments are independent. The standard polynomial-time maximum-cardinality matroid intersection algorithm applies with explicit rank oracles (J. Edmonds, “Matroid Intersection,” Annals of Discrete Mathematics 4 (1979), 39–49, DOI https://doi.org/10.1016/S0167-5060(08)70817-3). Failure certifies only no jointly independent k-list among those candidates. Even if a full list is acquired, another list might have more favorable quadratic structure; the recognition below tests the acquired list only. The candidate search itself does not optimize the block property.

On the input affine cube y+sum_i t_i v_i, express F−F(y) in the actual output basis Δ(v_i). Its exact normalized map is
```
f_j(t) = t_j + sum_{a<b} c_{j,a,b} t_a t_b.
```
The coefficients are obtained by actual vector polar B(v_a,v_b) and output-basis evaluation; there are no unknown or approximate coefficients. If looking at a smaller independent direction/output list, the same theorem applies provided every cross polar belongs to its increment span; otherwise the partial cube is not even known to stay in the corresponding output space. We state the full k case for clarity.

A backward-affine ordered block partition means a partition into nonempty blocks C_1,...,C_p with these precise syntactic and finite algebraic conditions:
* Every nonzero quadratic term of output j uses only input variables in the same or a later block than j (earlier blocks are not yet solved).
* A quadratic term of output j never has both input variables in j's own block. Thus the block equations are affine linear in their own block variables after later variables are fixed.
* For EVERY assignment of later variables, the resulting coefficient matrix of those affine block equations is nonsingular.

Such a partition gives a bijection on the full k-cube: solve from last block backwards, each time one exact linear system with already known later variables. This is not a characterization of all bijective quadratic maps.

## 2. Canonical and complete recognition via SCCs

Construct a directed graph on indices 1,...,k. For each nonzero c_{j,a,b}, include arcs j→a and j→b, keeping self arcs harmlessly or omitting them. In a valid ordered partition the block index is nondecreasing along each such arc. Hence any directed cycle forces all its vertices into the SAME block. The strongly connected components (SCCs) must be indivisible in every candidate partition. Compute SCCs and any topological order of their condensation DAG, in which arcs go earlier to later.

For this finest ordered block partition first check whether a nonzero coefficient c_{j,a,b} has all three indices in the same SCC. If so fail: those three necessarily lie in the same block of any candidate partition, violating own-block affineness. Otherwise all equations of each SCC C are affine in its own variables once later variables are fixed. In its index ordering the coefficient matrix is exactly
```
I_C + sum_{l in later SCCs} t_l A_{C,l},
```
where (j,a) entry of A_{C,l} is the actual coefficient of term t_a t_l in f_j for j,a∈C. Terms with both inputs later are known constants at that step, as is the encoded target coordinate. Missing terms give zero entries. The linear part is identity by the actual increment basis construction. Every matrix in the linear span M_C of the A_{C,l} occurs as the added matrix for some later assignment: all later bit coordinates are independently free in the formal full cube, and any vector of coefficients describes such a bit assignment. Exactly test nonsingularity of I_C+M for all M∈M_C by enumerating a Gaussian basis of that matrix space and its full 2^{r_C} span, r_C=dim M_C. On success, backwards solve the resulting actual matrices, obtaining unique t for every target. If singular, the offending matrix and a later coefficient pattern are explicit failure certificates of this block property, not a negative target certificate.

Completeness for ordered partitions of THIS cube requires proving that a coarser grouping cannot cure a failed SCC test. Suppose an ordered backward-affine block partition exists. We have already seen that it groups entire SCCs and cannot contain an own-SCC quadratic term. Take one of its blocks D. For each fixed assignment of the variables in strictly later old blocks, the coefficient matrix on D is nonsingular by assumption. Order the constituent SCCs of D topologically. Any nonzero coefficient of a D-variable a in equation j arises either from the identity position j=a or a nonzero term with output j and input a, so any off-diagonal SCC-block entry follows an arc j→a, and the matrix is upper block triangular in this order. Nonsingularity of the full matrix implies nonsingularity of every diagonal SCC submatrix. This holds for every original-later assignment.

Now refine D into its SCCs. A variable in another SCC of D that becomes newly later after refinement cannot affect the diagonal SCC matrix as a multiplying variable: that would require a quadratic term whose output and both inputs already lay in D, forbidden by the old partition's own-block condition. Such terms also cannot arise from substitution, because we are comparing the original fixed-cube equations and merely solving their blocks, not rewriting them. Matrix coefficients for any SCC therefore depend on original-later variables only; in any condensation topological order every relevant later variable stays later by its explicit arc. All possible assignments of its relevant original-later variables extend to assignments of all old later variables. Consequently the diagonal SCC matrices tested by the finer partition are nonsingular for every later pattern. This proves necessity of every SCC matrix test from existence of ANY valid ordered partition. Sufficiency was the explicit fine backward solve. No hidden favorable ordering or grouping remains within the fixed cube.

The graph, coefficients, SCCs and spans are polynomial-time exact. Verification takes poly(input)·sum_C 2^{r_C}, where r_C≤|C|²; inversion afterward is polynomial. Thus a max SCC size O(sqrt(log input)) suffices for polynomial verification/inversion and O(log input) for quasipolynomial, or use the actual smaller matrix-span dimensions. This is a structural conditional recognition theorem: if a block is too large under a prescribed enumeration cap, return UNKNOWN for this criterion rather than claim failure. If full tests prove failure they exclude exactly this backward-affine partition class on this cube. They do not exclude other directions, arbitrary nonlinear inverses, or a feasible original target. In particular a failed direction acquisition is not an exact NO either.

For use in actual quadratic residue solving, first perform the preceding exact mod-K/mod-T linear elimination, work in its affine parameter domain, and verify the direction cube and the normalized polynomial. Upon success, every desired remaining residue output has an exact outer tuple obtained by inverse block solves. The known inner coset backfill returns actual integral physical vectors; all-row/Boolean verification and prior D≤3E clamp/trim retain exactly the earlier scope. This does not optimize E or prove a universal small matrix-span dimension or low near defect. No generic source recovery or new high-girth stock.

## 3. Strict finite controls and exhaustive recognition check

Consider six original variables x1,y1,x2,y2,x3,y3 with actual three-output quadratic polynomial
```
F1=x1*y1+x1*x3+x2*x3,
F2=x2*y2+x1*x3,
F3=x3*y3.
```
The three directions x_i+y_i have independent input vectors and independent increments e_i (base zero), and all three outputs have genuine quadratic coefficients. On this actual cube the normalized map is
```
f1=t1+t1*t3+t2*t3,
f2=t2+t1*t3,
f3=t3.
```
Its dependency graph has SCCs {1,2} and {3}; no scalar triangular order can split the first because arcs 1→2 and 2→1. The own-SCC equations are affine. For the first block the single control t3 multiplies A=[[1,1],[1,0]]. Both I and I+A=[[0,1],[1,1]] are nonsingular over GF(2); A itself has irreducible polynomial X²+X+1, so this is not just a disguised common scalar triangular flag over GF(2) for that coefficient space. Backward solve t3=b3 and then the actual 2-by-2 linear system. It is a bijection on the true cube. This verifies a nontriangular block case without claiming every direction-selection algorithm acquires that cube.

The fixed replay enumerates ALL 512 normalized quadratic maps on three bits (identity linear part, zero constant, nine independent quadratic coefficients). It independently enumerates all 13 ordered set partitions of three indices and directly tests no-earlier-input, own-block affineness, and actual matrices for every later assignment. Compares with SCC criterion, and separately exhausts all eight input vectors for true bijectivity. Exact outcomes: 4 maps pass scalar singleton-block criterion, 13 pass general backward-affine blocks, 24 are bijections, 11 bijections lie OUTSIDE the recognized class, and zero SCC-vs-exhaustive-partition mismatches. Of 512 maps, SCC rejects 439 for own-block quadratic and 60 for singular block matrices. Thus this is strict improvement over scalar triangular and an honest limitation even for genuinely bijective maps.

Explicit positive example above is coefficient mask 22 (output ordering 0-based in replay, pair order (0,1),(0,2),(1,2)), all eight output indices [0,1,2,3,4,6,7,5]. Negative singular variant mask 20 has f1=t1+t2*t3, f2=t2+t1*t3, f3=t3; the first-block matrix at t3=1 has both rows (1,1), hence singular, true output repetitions [0,1,2,3,4,7,7,4].

A strict bijective but unrecognized example mask 94:
```
f1=t1+t1*t3+t2*t3,
f2=t2+t1*t2+t1*t3,
f3=t3+t1*t2.
```
All eight outputs [0,1,2,5,4,6,7,3] are distinct. All indices lie in one dependency SCC and its equations contain genuine own-block quadratics, so no backward-affine ordered partition exists in these coordinates. This is not a lower bound for alternative nonlinear inverses or for different input/output bases. All controls are abstract finite polynomial maps, not physical raw stocks. The actual physical transfer in §2 relies on the earlier verified residue charts only.
