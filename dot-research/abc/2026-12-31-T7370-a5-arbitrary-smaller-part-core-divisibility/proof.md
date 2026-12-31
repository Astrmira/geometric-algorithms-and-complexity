# A5 — One arbitrary smaller K-part: sharp divisibility transition into the dominant core

## Scope and theorem

Continue the full equal-radius multipartite shared-site model, all points genuine distinct unit vectors, all within-part inner products ≤a and every cross-part inner product ≥b. Let c≥2 dominant parts each have size M, and one smaller part size K with 2≤K<M. Use the unrestricted-dimensional maximum margin already established:
 a=(M−1)/(2M−1), b=M/(2M−1).
The dominant core has unique Gram of dimension d0=1+c(M−1) and common centroid sqrt b e. Set
 A_K=a+b/K, T=sqrt(A_K), s0=T−sqrt b>0,
 J=K floor(M/K),
 H_{M,K}=b/(M K s0²).
Then:
 - A realization wholly within the dominant core span requires c≥H_{M,K}.
 - Such a realization exists whenever c≥b/(K J s0²).
 - Consequently if K divides M, the exact transition for occupying the existing span is c≥H_{M,K}. It is also exact whenever the two integer thresholds agree, including some nondivisible cases.
 - If c does not satisfy the necessary bound, dimension at least d0+1 is required; at most d0+K−1 always suffices. This packet does NOT resolve the intermediate extra-dimension count when more than one new dimension may be needed.
 - At exact equality in the necessary real bound c=H_{M,K}, a core-span realization can exist only if K divides M.
For K=2 the earlier even/odd special proofs are stronger in the remaining nondivisible windows and completely close that case; the present generalization does not replace them.

One closed expression for the necessary threshold is
 H_{M,K}=[K(2M−1)+M+2sqrt(KM(K(M−1)+M))]/(M−K)².
In particular it is Θ(MK/(M−K)²) when M>K≥2, with absolute constants, exposing the increase for small parts near the dominant size.

## 1. Necessity — asymmetric smaller group allowed

The rigid dominant core has contrasts v_{g,j}=sqrt b(e_{g,j}−1_g/M) in orthogonal zero-sum spaces E_g, frame identity sum_j(v_{g,j}·w)(v_{g,j}·w')=b⟨w,w'⟩, and common centroid sqrt b e. Suppose smaller-part vectors y_i (i=1,…,K) all live in this core span. Decompose
 y_i=t_i e+sum_g w_{g,i},  w_{g,i}∈E_g.
Cross-core comparisons average to sqrt b t_i≥b, hence t_i≥sqrt b. As in the two-vertex proof, equality would force all w_{g,i}=0 by sum-zero scores and nonnegative lower bounds, contradicting unit norm. Thus s_i=t_i−sqrt b>0.

For a pair i≠j in the smaller group, each simplex score vector of w_{g,i} has sum zero and entries at least −sqrt b s_i. Shifting entries by that lower magnitude makes them nonnegative with sum M sqrt b s_i. Multiplying and summing two shifted score vectors proves
 sum_l (v_{g,l}·w_{g,i})(v_{g,l}·w_{g,j})≥−M b s_i s_j.
The frame identity gives inner product ≥−M s_i s_j, so for the entire pair
 y_i·y_j≥ t_i t_j−c M s_i s_j.
This is an individual true pair bound for arbitrary contrast geometry.

Now S=sum_i s_i and P=sum_{i<j}s_i s_j. The smaller group's centroid norm² is at most A_K by the within bound (as proved for any part), and its common-axis component equals (sum_i t_i)/K. Therefore S≤K s0. Cauchy gives P≤(K−1)S²/(2K). Summing the K(K−1)/2 individual within inequalities yields
 (cM−1)P ≥ binom(K,2)(b−a)+(K−1)sqrt b S.
As P>0, divide and use the upper bound on P:
 cM−1 ≥ K²(b−a)/S²+2K sqrt b/S
        ≥ (b−a)/s0²+2 sqrt b/s0.
Since s0²+2sqrt b s0+b=T²=A_K, this is
 cM ≥ (T²−a)/s0²=b/(K s0²),
as claimed. This proof requires no equal-centroid or equal-norm contrast assumption about the smaller group.

Equality in the necessary real bound forces equality at every step. In particular S=K s0, P=(K−1)S²/(2K), hence all t_i=T; the smaller-group centroid is precisely T e, so for each g sum_i w_{g,i}=0. Every pair lower bound must be tight in every core block, so the shifted nonnegative score vectors there have pairwise disjoint supports. Their row sums each equal M sqrt b s0, and their column sum equals K sqrt b s0 because the unshifted score sum over smaller labels is zero. In each column exactly one shifted row is nonzero and takes that full column sum. Each shifted row must therefore contain exactly M/K such columns. This requires K|M. This is an exact structural obstruction for equality, not just a divisibility heuristic.

## 2. Balanced partition construction and full-table sharpness

In each E_g use J coordinates partitioned into K groups of equal size J/K. In its i-th score-pattern row p_i place K−1 on coordinates of class i, −1 on the other active coordinates, and zero on the M−J unused coordinates. These vectors are zero-sum with entries ≥−1. Direct product calculations give
 ||p_i||²=J(K−1), p_i·p_j=−J (i≠j), sum_i p_i=0.
Embed them identically into all E_g. Choose
 d=sqrt( b/(K c J) ),
 y_i=T e+d sum_g p_{g,i}.
Then ||y_i||²=T²+c d² J(K−1)=A_K+b(K−1)/K=1. The within smaller-group off-diagonal dot equals T²−c d² J=A_K−b/K=a. Against a core vector the dot equals sqrt b T+sqrt b d (p_{g,i})_l, which is at least b if d≤s0. This is precisely c≥b/(KJ s0²). All full-table associations therefore hold with actual distinct unit vectors: the smaller group's common-axis component T>sqrt b distinguishes it from all core vertices, and its own off-diagonal a<1 prevents duplicates. All lie in the existing core span. No requirement to cover all pairs is dropped.

When K|M, J=M and this construction matches the necessary threshold exactly. For nondivisible K it gives a finite general bound, whose integer rounding sometimes happens to match the necessary threshold. No exact universal transition is asserted in the remaining gaps. The equality necessity in Section 1 also shows why the full-column pattern cannot simply be assumed in nondivisible cases.

The algebraic expression for H follows by rationalizing s0, since A_K−b=(M−K)/(K(2M−1)). For all 2≤K<M, a,b,A_K remain in fixed positive bounded ranges and s0=(A_K−b)/(sqrt(A_K)+sqrt b), which gives the quoted Θ(MK/(M−K)²) estimate. This is a count of dominant parts needed by the construction and obstruction, not a complexity-class statement.

## 3. Extra-dimension feasibility

If more dimensions are permitted, take an independent regular K-simplex z_i of squared norm a in K−1 new dimensions, with sum zero and off-diagonal dot −a/(K−1). Then define y_i=sqrt b e+z_i. All unit, across-core dots b, and within-part dot b−a/(K−1)≤a because b−a=1/(2M−1)≤a/(K−1) for K≤M. Thus any c≥2 admits dimension d0+K−1. The lower impossibility from Section 1 proves strictly at least one extra dimension is needed below threshold, but this does not generally prove all K−1 are needed. (For K=2 the earlier complete sharp odd/even analysis settles the entire dimension dichotomy.)

## 4. Exact controls

The independent replay tests actual equal-radius coefficient constructions with exact rational arithmetic and signs/squares of nonnegative radicals: each core simplex, K-class zero-sum pattern, exact small-part norm/within dot, and all explicit core-small signs. It also checks actual independent regular simplex extra-axis realizations and rational coefficient-space ranks (the true vectors' span conclusions follow from the fixed core and explicit contrast block spaces). Count of necessary/sufficient c integers is computed by exact squared inequalities, not rounded threshold estimates.

Sixteen (M,K) threshold banks, nine divisible sharp and three nondivisible coincident integer thresholds, four genuine bound windows left open; 29 actual geometric stocks with 1,993 vectors, 86,069 core pairs, 8,860 core-small, 354 small-small checks, 27 exact span-rank checks. Examples: M6,K3 threshold c=9 exact (dimension46 at 57 points), M8,K4 threshold9 exact (dimension64 at76 points), M9,K3 threshold4, M12,K4 threshold4, M12,K3 threshold2. Nondivisible M9,K4 has coincident threshold7; M7,K3 remains c=6 undecided by this general bound, and M6,K4 has a wider gap. The previous K2 odd-case improvements are separate.

The result is a sharp zero-NEW-dimension transition in the divisible family and certain integer-coincident nondivisible families, not a blanket assertion that all minimal dimensions or all nondivisible cases are solved. Multiple further small parts were treated by a separate sign-code asymptotic theorem.
