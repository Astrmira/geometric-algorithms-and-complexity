# Target-free expansion proof by inverse-witness fractional loads, and its high-girth limitation

Companion to actual row-basis dual polymer expansion. Gives a mechanically verifiable sufficient proof of the GLOBAL boundary expansion condition, not assuming it from low-order circuit scans. However in the relevant small removed-row/high-girth regime, every such separate inverse-witness load certificate is necessarily weak. This is a specific acquisition-method barrier, not false expansion or solver lower. No new raw.

## 1. Exact inverse-coordinate witnesses and fractional expansion LP

Let B' be any independent subset of the ACTUAL rows of the native proper cubic incidence A (view its |B'| by N matrix over GF(2)); e.g. the residual basis after acquired exceptional dual subspace. For a row coefficient vector y∈GF(2)^B', its actual material parity boundary is c=B'^T y. A sufficient global polymer expansion hypothesis is |c|>=alpha |y| for EVERY binary y. We can certify it without enumerating all y by actual inverse-coordinate forms.

For each actual basis row r∈B', find a concrete material vector v_(r) satisfying

    B' v_(r) = e_r                                (1)

over GF(2), with unit vector e_r in the basis-row coordinate space. Such v exists because B' independent has full row rank; exact Gaussian solve mechanically obtains and verifies it. There is no target-dependent condition. For any c=B'^T y,

    v_(r).c = (B'v_(r)).y = y_r  over GF(2).

Hence as ordinary nonnegative integers,

    y_r <= sum_(i in supp v_(r)) c_i.

For each r allow any nonempty finite bank of independently verified v satisfying (1); average the same valid pointwise inequality with rational probabilities p_(r,v)>=0 summing one. Summing over all r gives

    |y| <= sum_i L_i c_i <= L_max |c|,
    L_i = sum_(r,v: i in supp v) p_(r,v),
    L_max = max_i L_i.                               (2)

Thus positive L_max certifies GLOBAL |partial y|=|c|>=|y|/L_max, not just connected subsets or local Taylor supports. Find best such load L_max within the explicit candidate witness bank by ordinary exact rational LP minimizing the maximum material load under these probability constraints. At least one witness per row always computable by Gaussian elimination; alternative actual coordinate bases or adding any vector of ker B' to a witness gives further verified candidates. All comparisons exact, no supplied target. No generic favorable load or efficient minimum-weight witness among all possible solutions. This is sufficient certificate class, not assertion every true boundary expansion has such an inverse witness proof with the same factor.

This mirrors the prior actual row-charge Fourier witness transport LP in the opposite (inverse) direction: weights here charge MATERIAL boundary coordinates to bound row-support size, not physical row defects to prove a legal lower. It can be coupled to the conditional row-basis polymer algorithm if the verified alpha=1/L_max useful.

## 2. High-girth each inverse witness must reach a removed row or be large

Let P be the complement of B' among ALL original actual row IDs, m=|P|. These are removed/not basis rows, not erased physical constraints. For any basis row r and verified concrete witness v solving (1), put T=supp v (selected material set). The odd row boundary in the FULL actual incidence is A v, and its restriction to B' is exactly the singleton {r} by (1). There may be further odd boundary rows only in P.

Incidence bipartite graph girth g. If 2|T|<g, the subgraph consisting of the selected material vertices T plus ALL their incident row vertices and edges is a forest: any cycle would use at most |T| selected material vertices, alternating length<=2|T|. Each selected material has degree three. In any nonempty component with s selected material vertices, numbers n_j of touched row vertices of selected-incidence degree j satisfy the same cubic forest identities with row/material roles exchanged:

    3s=n1+2n2+3n3,    3s=s+n1+n2+n3-1,
    n2+2n3=s-1,
    number of odd degree rows n1+n3=s+2+2n3>=s+2>=3.

Thus in its component containing the odd boundary row r, there are AT LEAST two other odd boundary rows, all in P because the restriction to B' has exactly r. In particular some removed row belongs to that component. The unique tree path from r to that removed row alternates row/material vertices and uses at most |T| material vertices, so graph distance dist(r,P)<=2|T|. If no removed row possible in the component (including P empty), such a small witness cannot occur. Therefore for EVERY verified inverse witness,

    |supp v| >= (1/2) min( g, dist(r,P) ),             (3)

using dist to empty/disconnected P as infinite. Indeed if 2|T|>=g then first term suffices; otherwise tree argument gives second. This uses full actual incidence girth, not falsely the dedup normal graph, and accounts for possible additional odd rows outside basis. No assumption of minimum Hamming inverse representation.

## 3. Many far basis rows imply divergent average load even for arbitrary mixtures

The degree-three incidence graph has at most 1+3(2^R-1)<=3*2^R vertices within graph distance R of a fixed vertex (breadth-first branching after root at most two). Suppose m=o(N) and incidence girth g→infinity. Define integer

    R=floor( (1/2) log2(N/(m+1)) ).

Then R→infinity. Number of vertices (and in particular row vertices) within radius R of ANY removed row is at most

    3 m 2^R <= 3m sqrt(N/(m+1)) <=3 sqrt(N m)=o(N).

For m=0 the union empty. Because |B'|=N-m=N-o(N), at least N-o(N) actual basis rows satisfy dist(r,P)>R. For every one, inequality (3) forces every admissible inverse witness length at least (1/2)min(g,R), regardless how obtained. Therefore for ANY fractional allocations of such witnesses, even from the entire possible bank,

    sum_i L_i = sum_(r,v) p_(r,v) * |supp v|
              >= (N-o(N)) * (1/2) min(g,R).

Dividing by N, max material load L_max grows at least on the order of min(g,log(N/(m+1)))→infinity. Consequently the expansion alpha=1/L_max returned by this separate inverse-support charge method tends to zero in the raw high-girth small-removed-row regime. In the earlier actual row-basis exceptional complement m=d2+ell, so measured d2+ell=o(N) gives this obstruction directly. It is independent of the presence of aliases or which full row basis selected, and fractional witness mixing does not remove it, since each support individually obeys the same distance lower.

This does NOT prove true global boundary expansion small: summing individual XOR witness support inequalities (2) can overcharge; the actual ratio |y|/|partial y| could be much better. More powerful joint/nonlinear or other expansion proofs might verify it; prior conditional mincut verifier in a different measured low-triple-degree regime is separate. This is a precise method limitation for one target-free verifier of the row-polymer global expansion hypothesis, not general hardness, nor a legal gap result. In particular global expansion plus small exceptional support in low GF2 entropy can imply extensive odd-Q NO by the separate theorem; this inverse-load proof simply may be unable to certify that premises' constant alpha. No generic high-girth structure or finite raw optimization claimed.
