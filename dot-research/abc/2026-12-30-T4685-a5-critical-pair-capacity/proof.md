# A5: exponentially many smaller pairs at the exact multipartite critical margin

## 1. Full-table model and results

The preceding critical-multipartite pair-assimilation theorem studied r≥2 largest parts of size m≥3 and ONE extra part of size two. Here allow S arbitrary extra parts of size two, all mutual associations still specified by the complete multipartite table. Thus within any one part, all distinct unit-vector inner products are at most L=1/2−γ, and between different parts all inner products are at least H=1/2+γ. These are genuine same-stock Euclidean cover/miss comparisons at source zero.

The largest parts alone force the globally maximal angular margin
    γ*=1/(4m−2), H=m/(2m−1), L=(m−1)/(2m−1).
At this margin let D0=1+r(m−1), their necessary span dimension. Define S_max(m,r,d) as the largest possible number of additional two-site parts in a full-table realization in dimension d≥D0, at γ*. Then uniformly for all m≥3, r≥2, d≥D0 with d−1≥4096,

    log S_max(m,r,d) = Θ((d−1) log m),

with absolute constants independent of all three parameters. In particular at d=D0 (NO added dimensions), as soon as r(m−1)≥4096, the number of extra pairs can grow as exp(Θ(r m log m)). This is sharp in the logarithm of capacity, not an exact finite count. Also, for arbitrary finite m≥3, r≥2, S≥1, the minimum full-table realization dimension at the *globally maximal* margin satisfies

    d_min(m,r,S) = Θ(D0 + log(2+S)/log m),

with uniform constants (or equivalently max of the two terms). At S=1 the preceding theorem gives the exact dimension D0 or D0+1; the present result explains the large-S capacity and does not contradict that finite jump.

The core mechanism is a projective spherical code in the deviation span of the already rigid largest parts, subject to a fixed amount of slack in their cross-part inequalities. It is not a claim about merely preserving an optimum cover selection, nor an arbitrary-part-size table.

## 2. Rigid stock of maximal parts

As in the preceding exact theorem, averaging within each largest part and Cauchy between two largest-part centroids give γ≤γ*. At equality the centroids are all c=√H e0, and all large parts are actual regular (m−1)-simplex deviations in mutually orthogonal subspaces E_j, themselves orthogonal to e0. In detail the corresponding unit sites are
    c+q_{j,k}  (j=1,…,r; k=1,…,m),
where q_{j,k} have squared norm L, sum zero per part, within-part deviation dot −L/(m−1) and different-part deviation dots zero. The span of all these sites has dimension D0.

We may use a Euclidean decomposition
    R^d = span{e0} ⊕ F,
where F has dimension D=d−1 and contains all E_j, with the remaining dimensions free. This reproduces the largest-part table exactly with actual unit vectors. Put
    A=(1+L)/2, B=H/2, τ=(m−2)/m=1−2/m, s=√(H A)−H>0.

## 3. Universal upper count from pair differences

Consider ANY realization at the stated critical margin, not assumed symmetric. For each additional two-site part i write u_i=h_i+k_i, v_i=h_i−k_i. Unit norms and within-part inner product≤L imply
    ||h_i||²≤A, ||k_i||²≥B>0.
For different parts i,j, the four cross inner products are all≥H. Averaging the same-sign pair of inequalities and the opposite-sign pair gives separately
    h_i·h_j+k_i·k_j≥H,
    h_i·h_j−k_i·k_j≥H.
Thus |k_i·k_j|≤h_i·h_j−H≤A−H. Consequently their normalized difference directions y_i=k_i/||k_i|| satisfy
    |y_i·y_j|≤(A−H)/B=τ.
This follows from the full-table cross inequalities even if the added part means/axes are not equal and the added sites are not symmetric about the old centroid.

In particular ||y_i−y_j||²≥2(1−τ)=4/m. Put disjoint open d-dimensional balls of radius 1/√m around the y_i, all contained in the ball of radius 1+1/√m. Comparing ordinary volume gives
    S≤(1+√m)^d.
This elementary projective-code upper already implies log S≤O(d log m) uniformly over m≥3. Also d≥D0 from largest-part rigidity. Therefore every such full-table realization must have dimension Ω(D0+log(2+S)/log m), including finite S.

## 4. Constructing many extra pairs from one allowed direction set

For any unit vector y∈F define two true unit sites
    u(y)=√A e0+√B y, v(y)=√A e0−√B y.
Their within-part dot is A−B=L. Their dots with the large-part site c+q_{j,k} equal
    √(H A) ± √B (q_{j,k}·y).
Both are≥H provided
    |q_{j,k}·y|≤s/√B.                                 (1)
For two distinct such directions y,y', all four cross-new-part dots are≥H iff
    |y·y'|≤τ.                                         (2)
Thus the added pair problem reduces to a projective spherical code in the actual subset of S(F) satisfying (1). This is an exact physical realization in the original space: no new hidden labels or independent row/column vectors. As |y·y'|≤τ<1, no new sites from different parts coincide; their common axial coordinate √A>√H also separates them from every largest-part site.

Uniformly m≥3, A−H=(m−2)/[2(2m−1)]≥1/10. Since √H≥1/√2 and √A+√H≤2,
    s = √H (A−H)/(√A+√H) ≥ 1/(20√2).
Also √(LB)≤1/(2√2), because L H≤1/4 and B=H/2. Therefore
    s/√(LB) ≥1/10.                                   (3)
As q_{j,k}/√L are unit directions, the allowed set of y contains the intersection of the strips |a_{j,k}·y|≤1/10 for these rm true unit directions a_{j,k}. The bound (3) is independent of m and r.

## 5. Explicit spherical-area lower count

Let σ be normalized spherical measure on the unit sphere of F (dimension D). For D≥3, the first-coordinate marginal density is
    c_D (1−x²)^((D−3)/2),  −1<x<1,
with c_D≤√D. For the bound on c_D, integrate over [−1/√D,1/√D]; throughout this interval the power factor is≥1/2 since (1−1/D)^(D/2)≥1/2 for D≥2 by the generalized Bernoulli inequality (1+x)^p≥1+px for x∈[−1,0], p=D/2≥1. Thus its normalization integral is at least 1/√D. It follows that for any unit a and any 0<η<1,
    σ{|a·y|>η}≤2√D (1−η²)^((D−3)/2).

Apply the union bound to (3), using rm≤(3/2)r(m−1)≤(3/2)D. The forbidden fraction is at most
    3 D^(3/2) exp(−(D−3)/200).
As a function of D this decreases for D≥4096 (log derivative 3/(2D)−1/200<0). At D=4096 it is strictly below 1/2: for example exp((4096−3)/200)>(5/2)^20>2·3·64³ using the exponential series and direct rational powers. Therefore the allowed direction set has σ-mass at least 1/2.

Take a maximal finite set of allowed directions with every distinct pair obeying (2). Such a finite maximal set can be constructed by adding permitted directions until none remain; the preceding Euclidean ball packing upper proves a uniform finite cardinality bound ensuring eventual termination in this existence argument. By maximality, apart from already selected points (which satisfy |y·y|=1>τ and thus are covered as well), the entire allowed set is covered by the double spherical caps |y·y_i|>τ. Each has σ-mass at most
    2√D (1−τ²)^((D−3)/2),
where 1−τ²=4(m−1)/m². As allowed mass≥1/2,
    S_max ≥ [1/(4√D)] [m²/(4(m−1))]^((D−3)/2).       (4)

This is an ordinary existence proof with exact geometric constraints. To make the uniform asymptotic dependence explicit, m²/(4(m−1))≥m^{1/10} for integer m≥3. At m=3 this is the exact integer inequality 3^19>2^30; its logarithmic difference increases with m since 1.9/m−1/(m−1)>0. Thus the logarithm of (4) is at least
    ((D−3)/20) log m−log(4√D) ≥ (D/40)log m
for D≥4096, m≥3 (the last elementary inequality follows already at D=4096,m=3 and is increasing in both variables after subtraction; one can use log3>1 and log4096<12). Together with §3 this proves the stated uniform sharp exponential-order capacity. The code need not occupy every available deviation dimension.

Choosing d=max(D0,4097,1+ceil[40 log(2+S)/log m]) guarantees a full-table realization of at least S extra pairs, then retain any S of them. This proves the dimension upper O(D0+log(2+S)/log m), the constant 4097 being absorbed since D0≥5. The dimension lower was §3, giving the second main assertion for all finite parameters.

Note the margin γ* stays globally maximal even after adding these pairs: it remains necessary from the two largest parts, and the construction attains it. In zero-extra-dimension case the new code directions are entirely in the span of existing deviations.

## 6. A simple explicit binary-code construction at much smaller dimensions

The area proof is useful for the sharp log m dependence. For a much simpler concrete construction at dimensions where the uniform area estimate is wasteful, use the explicit canonical coordinates of the actual regular simplices:
    q_{j,k}=√(mL/(m−1)) (e_k−1/m·1) in E_j={coordinates summing to zero}.
Pair off the m coordinates in each block (leave one zero if m is odd) and give each pair opposite signs ±1. Concatenate over all r blocks, normalize to unit norm. Write m_e=m if even, m−1 if odd, and b=r m_e/2, the number of sign bits. Every such direction is in F and satisfies (1) whenever
    [m L/(m−1)] B/(r m_e) ≤s²,
which is exactly the sufficient symmetric one-pair condition R_high(m) from the preceding theorem.

For two sign words, normalized direction dot is 1−2 dist_H/b. Thus any binary code with every pair's Hamming distance between b/m and b(1−1/m) gives a true full-table code via (2). A greedy maximal such code covers the binary cube by balls around code words and their complements of the corresponding smaller Hamming radius, giving at least
    2^{b(1−h_2(1/m))−1}
words (with weak threshold boundary handled by using the larger closed radius in the upper bound on ball size). Here h_2 is the binary entropy, and the usual binomial tail bound follows by multiplying binomial terms by p^j(1−p)^(b−j) with p=1/m and summing. Since m≥3, the exponent is a positive absolute fraction of b. This explicit balanced-sign construction already yields exp(Ω(rm)) pairs well below the area threshold in many parameter ranges; no runtime/packing-optimality claim is made. The area construction yields the additional log m factor asymptotically.

## 7. Independent actual full-table controls

The native replay uses the canonical Euclidean direct-sum coordinate realization in §6, not a heuristic pairwise incidence fit. It constructs nontrivial finite sign-word codes and independent random small-integer tangent-direction codes (zero sums in each actual E_j), retaining candidates only after exact squared dot checks and outward rational radical bounds for the actual old/new cross products. Each normalized tangent direction yields two actual unit sites by §4; their within-part dot is L exactly, and every cross-new-part product is checked from the actual normalized dot and opposite signs. It also checks the true largest-part Gram block entries and every old/new site comparison, plus the explicit integer inequalities used in the area estimate. These finite physical code banks are controls of the realization, not offered as numerical evidence of the entire exponential lower in (4), which has an independent analytic proof.


Default exact native replay: {"asserts":1446837,"banks":13,"binaryBanks":8,"tangentBanks":5,"oldProducts":313556,"newPairs":1600,"newOldProducts":388608,"newNewProducts":398208,"candidateDirections":11314,"rejectedStrip":9508,"rejectedCode":206,"areaChecks":2}. The 13 full-table physical banks realize 1,600 extra pairs (3,200 actual added sites), with every one of 388,608 added-to-largest-part and 398,208 across-different-added-part comparisons strictly above H, and all 313,556 largest-part products exact. There are 8 explicit balanced-bit code banks and 5 independent integer tangent code banks; the tangent proposal search rejects 9,508 directions by actual strip constraint and the complete code search rejects 206 by actual code correlation. All accepted directions have true zero block sums and Euclidean normalization; all 1,600 within-added-pair products are exactly L. In particular the binary m=3,r=64 stock fits 128 entire extra pairs inside the existing 129-dimensional span (far beyond a disjoint-block partition into single-pair witnesses). The m=64,r=2 bank likewise fits 128 true extra pairs without added dimensions. These are finite controls, not attained capacities.

The replay output is {stats,banks}. Five data files `-data-1.json` through `-data-5.json` preserve the bank array in order, with common stats. Binary direction strings encode +1/−1/0 by 1/0/−. Tangent strings encode a centered integer vector per block as digits 0 through g (base 17): reconstruct each m-coordinate block by a_i=m raw_i−Σ raw_i. Normalizing the direct-sum vector yields the identical actual direction. The replay independently checks this reconstruction for each encoded block.
