# Two-copy native Latin high-girth cross-switch: a legal D=2 reference is Hamming-far from EVERY exact target, and both projection threshold tie conventions stall

Frozen 2026-12-28, C3. Analytic counterfamily, no new raw inventory, no tuning. Genuine connected proper high-girth YES families. This is a limitation of a low-parity-defect-to-Hamming inference and a particular projection/threshold iteration, not a global algorithm lower bound.

## 1. Fixed base and exact repeated covers

Take the fixed nine-material, nine-row Latin instance with material types A_i, B_j, C_k for i,j,k in Z/3, and row (i,j) having scope

    { A_i, B_j, C_{i+j} }.

There are three distinct materials per row, three incidences per material, and its incidence graph is connected (all A_i and B_j connected through their row, and every C_k occurs). It is proper, with distinct row scopes. Both the real and GF(2) homogeneous right kernels consist exactly of the words constant on each of the three types, with three constants a,b,c summing to zero in the corresponding field. To verify this, start from

    a_i + b_j + c_{i+j} = 0.

The equations at i=0 express c_j=-a_0-b_j. Subtracting gives a_i-a_0+b_j-b_{i+j}=0. Summing over j gives 3(a_i-a_0)=0. Since 3 is invertible in both R and GF(2), all a_i=a_0. Then the equation at i=1 gives all b_j equal, and all c_j equal. The kernel dimension is 2 over each field.

The three row transversals j-i=t, t in Z/3, each cover every material once: i and j range bijectively, and i+j=2i+t ranges bijectively. The difference of any two transversal indicator vectors is therefore in the real left kernel, and their sum is in the binary left kernel. For EVERY base row there is such a left-kernel vector nonzero at that row.

Apply the previously independently audited deterministic rank-preserving cyclic 3-power log-girth amplification theorem of C3:

    dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md

This theorem applies to any connected proper square cubic base and gives connected proper typed covers with exact repeated GF(2) right kernel, increasing incidence girth, and total log size O(g) along unbounded fixed-base iterations (each girth doubling uses a factor exp(O(g))). Let the resulting module have size n=9L, girth g tending to infinity with g=Omega(log n). The three material types have equal count m=n/3=3L. Their right binary kernel is exactly the repeated two-dimensional class-constant kernel. The real kernel is also exactly repeated: repetitions of the base give at least dimension two, while a binary nonzero minor is an integer odd determinant and so rank_R is at least rank_GF2=n-2. The repeated left-transversal vectors are still left-kernel vectors because cover matchings preserve actual incidence slots and each fiber repeats the base coefficients. In particular an arbitrary actual row above a base row has a repeated left-kernel vector nonzero there.

Every edge in any cubic bipartite graph belongs to some cycle: its edges decompose into three disjoint perfect matchings (Hall plus repetition); the union of the containing perfect matching and any other is a disjoint union of even cycles. Thus removal of any one incidence edge of a connected module leaves it connected.

## 2. Two copies and one actual cross-switch

Take two disjoint identical copies of this module. In each select any one incidence of a class-A material, say (r,v) in the first and (r',v') in the second. Delete those two incidences and insert (r,v'), (r',v). Degrees and 3-uniformity are unchanged. New incidences have endpoints previously in distinct copies, so no within-row repetition, and the two affected rows retain two distinct within-copy neighbors; no row scope duplicates another row. Each copy remains connected after its old edge is removed, hence the two new edges make the full graph connected.

A simple cycle wholly within a copy has length at least g. Any simple cycle visiting both copies must use both cross edges, since these are the only edges between copies. Its remaining segments connect the endpoints of the deleted edge inside each copy with that old edge absent. Such a path has length at least g-1, since restoring the deleted edge to it forms a cycle in the old module. Therefore every cross cycle has length at least 2+2(g-1)=2g. The final incidence girth is at least g, hence Omega(log N) for N=2n=6m. There is no assertion of a new random lift or fixed-gap transfer.

Let A_0 denote the incidence matrix of the disjoint copies before switching. Over GF(2) the update is

    A_new = A_0 + u w^T,  u=e_r+e_{r'}, w=e_v+e_{v'}.

Over R it is

    A_new = A_0 + u w^T,  u=e_r-e_{r'}, w=e_{v'}-e_v.

In either field, u is not in col(A_0): pair it with a left-kernel vector supported in the first module, nonzero at r as constructed above. Also w^T is nonzero on ker(A_0): take a right-kernel vector supported in one module with class-A coefficient nonzero (and choose class-B to cancel). For any x with A_new x=0, quotient by col(A_0) gives (w^T x)[u]=0, so w^T x=0 and then A_0 x=0. Conversely these two equations imply A_new x=0. Thus

    ker A_new = ker A_0 intersect ker w^T

in each field and has dimension 4-1=3. Concretely it consists of class-constant paired module words with equal A coefficient in the two modules and separate zero-sum conditions on each module.

The actual real affine space A_new x=1 is obtained by adding the uniform 1/3 vector. It consists precisely of the class-constant words

    (a,b,c) in module 1,  (a,b',c') in module 2,
    a+b+c=1, a+b'+c'=1.                                        (1)

In particular full exact binary words can be read directly from (1): if a=1 there is one word, both modules choose A; if a=0 each module independently chooses B or C, giving four words. These are ALL five exact targets, each with actual weight N/3. This counterfamily is easy globally, not hard for unbounded search.

## 3. Exact two-defect legal reference and true Hamming lower

Set the reference b to choose class A in module 1 and class B in module 2, with all other material bits zero. Before switching both copies individually have every row count exactly one. At the affected first row the old selected class-A incidence is exchanged for the unselected class-A material from the second module, giving actual count zero. At the affected second row the reverse exchange adds a selected incidence to the already selected class-B material, giving actual count two. Every other row still has count one.

Hence the actual reference has exactly two bad physical rows, W=2m=N/3, and D=2. It is legal. Its distance to every true exact word is at least 2m=N/3: if a=1, the second module must change from class B to A; if a=0, the first module must change from class A to B or C. Each such change flips two entire disjoint class sets of size m. Equality is attained (choose A in both modules, or B in both). Thus the nearest true exact target is at Hamming distance exactly N/3 although D/N=2/N tends to zero and the graph has logarithmic girth.

In particular no uniform upper Hamming-distance estimate o(N) in terms of D/N tending to zero is valid for all native high-girth YES instances. No statement comparing gap-NO versus YES is needed or made.

## 4. Exact affine projection and threshold fixed points

Let P be the Euclidean orthogonal projector onto ker_R A_new, and define the affine projection

    pi(b)=(1/3)1+P(b-(1/3)1).

On these words we need only the full true affine chart (1), not a lower-rank approximation. Every class has the same size m, so after dividing by m the squared distance objective is the sum of six squared errors on the class constants.

For the reference (1,0,0) and (0,1,0), minimizing over b,c and b',c' for any shared a gives first module (a,(1-a)/2,(1-a)/2), second module (a,1-a/2,-a/2). The remaining squared distance is (3/2)(a-1)^2+(3/2)a^2; it is minimized at a=1/2. Thus the exact affine projection is

    (1/2, 1/4, 1/4), (1/2, 3/4, -1/4).

For the global convention to round 1/2 to 1, the new binary word is (1,0,0), (1,1,0). Its affine projection, using the exact same six-constant minimization, is

    (5/6, 1/12, 1/12), (5/6, 7/12, -5/12).

Indeed the a-objective is (3/2)(a-1)^2+(a-1)^2+a^2/2, minimized at 5/6. Thresholding gives precisely the same binary word (1,0,0),(1,1,0), now with strict margins and no ties. This nonexact fixed point is overweight and has every second-module row count two.

For the global convention to round 1/2 to 0, the new word is (0,0,0), (0,1,0). Its affine projection is

    (1/6, 5/12, 5/12), (1/6, 11/12, -1/12).

Here the a-objective is a^2+(1-a)^2/2+(3/2)a^2, minimized at 1/6. Thresholding again gives exactly (0,0,0),(0,1,0), strictly away from all ties. This nonexact fixed point is legal but has every first-module row count zero. Neither convention finds an exact word. The counterexample concerns these two usual uniform deterministic tie conventions, not arbitrary coordinate-specific tie selection or additional repairs. Both fixed points lie outside the certified Hamming-near radius of the separate projection contraction theorem, so there is no contradiction with that theorem.

## 5. Complementary exact seed-local residual separation diagnostic

For arbitrary actual A and arbitrary supplied binary b, write a=pi(b) for its real affine projection and r=b-a. For EVERY exact target y,

    r dot (b-y) = r dot (r+(a-y)) = ||r||_2^2,

since r is orthogonal to ker_R A and a-y is in ker_R A. Thus there is a computable necessary Hamming feasibility test independent of knowing a target.

Let W=|b| and legal exact target weight N/3. Sort the r_i values on the selected set {i:b_i=1} in descending order, and the -r_i values on the unselected set in descending order. Let H_-(d), H_+(s) be their prefix sums for d deletions and s additions, respectively, with prefix zero at count zero. For any Hamming radius k, a genuine target within k must satisfy

    max { H_-(d)+H_+(s) :
          0<=d<=W, 0<=s<=N-W, d+s<=k, d-s=W-N/3 } >= ||r||_2^2. (2)

If N is not divisible by 3, exact feasibility is already impossible by the counting identity; otherwise all quantities and indices can be checked exactly. The inequality follows by maximizing separately over the two selected and unselected score lists, which do not intersect. Sorting and prefix enumeration take polynomial time. Failure certifies that no true exact word is within this radius of this specific seed; it does not prove global NO. Passing is not evidence of proximity, merely failure to establish this necessary obstruction. No arbitrary support assumptions.

A simple application on the counterfamily illustrates the diagnostic honestly. In the two modules the scores r are respectively (1/2,-1/4,-1/4) and (-1/2,1/4,1/4), each repeated m times. Therefore ||r||^2=3m/4=N/8. The seed is legal with W=N/3, so d=s. Every deletion or addition score is at most 1/2, hence (2) forces k>=N/4 (with the appropriate integer parity). For the threshold scale up to this lower bound, the diagnostic independently certifies absence of a Hamming-near target; it is weaker than the exact chart proof N/3. This is a lower bound on the seed's distance, not on any global algorithm.

Credit root for the residual-separation diagnostic, and the independently audited earlier C3 two-copy rank-switch and cyclic girth amplification arguments. No new random run, no general solver claim.
