# A4: arbitrary many vanishing-mass partial clusters still cannot outrun coherent common normals

## Generic-base rarity principle

Fix the same generic planar base stock p_1,...,p_n as in the arbitrary-microcluster singleton-tail theorem (distinct, no three collinear, no four cocircular, and all angular denominator/equal-entry events distinct at each base tail). For each N let C_i consist of distinct actual planar copies tending uniformly to p_i. Actual cost weights on these microclusters are nonnegative and total masses tend to w_i>0. Independently of those cost weights, equip C_i with an auxiliary probability measure μ_i. The auxiliary measures may vary with N and have

    max_{x∈C_i} μ_i({x}) = η_i → 0.

An admissible disk may include any number of entire clusters, exclude any number, and intersect any number of clusters partially. The only restriction is that every nonwhole included part satisfies

    μ_i(C_i ∩ D) ≤ ε_i,       ε_i → 0,

uniformly over all admissible disks. In particular ε_i may be different for the different clusters. Assume every actual pair of copies from different clusters admits an admissible disk of total actual cost at most H+o(1), uniformly.

Then a finite coherent ordinary-pair/common-generic-normal tangent-mask certificate of mass cap H exists at the base. Conversely, as proved in the preceding packet, a finite such certificate has a real straight equal-weight singleton-tail replication attaining H+o(1), which satisfies rarity with uniform auxiliary measures. Hence at a generic base this limiting optimal common-normal value cannot be improved by allowing arbitrarily many partial clusters of vanishing auxiliary mass.

Two important applications of the hypothesis are (i) arbitrary actual cost weights and a uniform-count rarity quota |C_i∩D|=o(|C_i|) on every partial cluster, and (ii) diffuse normalized actual cost measures and every partial cluster carrying o(1) actual relative weight. The second case includes partial subsets with a large number of extremely lightweight points. It is unnecessary to identify the auxiliary measures with cost weights. The theorem does not cover disks cutting a positive fraction of all relevant diffuse auxiliary measures.

As before, this is a *template* necessity for fixed generic base stocks, not a universal solution of A4. On the actual X28 this extends the known positive-weight common-normal obstruction and all-normal resistance region to arbitrary microcluster shape/scale, arbitrary number of partial clusters, and any such rarity quotas.

Closed disks are used for convenience. For finite stocks any open disk can be shrunk infinitesimally preserving all included points and making excluded points strictly exterior, so the same result holds there.

## 1. Whole-whole disks and available tails

The predecessor's ordinary-pair proof is unchanged. If an affordable disk contains both endpoint clusters whole, shrink it to a nested pair-circle through chosen representatives of those clusters, take its finite-tangent or infinite-halfplane limit, and choose the adjacent generic pair-pencil mask omitting any single tied additional base point. Every strictly interior base cluster of the limit is wholly included in the actual shrunk disk eventually, hence was wholly included originally. Thus there is an affordable ordinary base mask. In fact this argument does not use rarity at all. For every base pair lacking an affordable ordinary mask, eventually no affordable whole-whole disk exists.

For such pair i,j, call copy p∈C_i available as a tail to j if some affordable disk includes p in a nonwhole part of C_i and includes C_j wholly (the disk may contain rare parts of other clusters as well). Let U_i⊆C_i be the unavailable copies, u_i=μ_i(U_i), and similarly U_j,u_j.

Every cross pair (p,q)∈U_i×U_j must be served by a disk partial on both clusters: whole-whole is excluded, and any one-whole orientation would make the other copy available. Fix one of these disks D(p,q) for each such pair, with no need for any common choice of center or radius.

### Rare-part bipartite obstruction

It is impossible to have simultaneously

    u_i > 100(ε_i+η_i),  u_j > 100(ε_j+η_j).

Indeed sample independently three copies from μ_i conditioned on U_i, and three from μ_j conditioned on U_j. A duplicate on the i side has probability at most 3 η_i/u_i (three unordered pairs); likewise on the j side. For any of the nine sampled pairs, conditioned on its endpoints, each of the other two sampled copies of C_i has probability at most ε_i/u_i to lie in its fixed pair disk D(p,q). This follows from the rarity quota on that disk's partial cluster C_i and independence of the other samples. The same holds on the other side. The total failure probability for any repeated copy or any such inclusion violation is at most

    (3η_i+18ε_i)/u_i + (3η_j+18ε_j)/u_j < 0.36 < 1.

Even the looser 0.42 bound is sufficient. Therefore with positive probability all six reps are distinct and each of the nine crossing-sides bipartite pairs has an actual disk containing the pair and strictly excluding the four other reps.

This would produce a planar straight-line K_{3,3}. To justify planarity without assuming general position, note that any empty pair disk contains its entire segment; no other chosen vertex can lie on that segment. For nonincident edges whose interiors intersect properly, shrink both disks to their respective endpoint circles, preserving strict exclusion of the other two endpoints. Quadratic paraboloid lift gives one diagonal's interpolated lifted height strictly below the other's at their intersection and also the reverse, a contradiction. Collinear overlap or a vertex in another edge is excluded by segment convexity. Incident edges cannot overlap by the same exclusion. Thus all edges draw without crossings other than their own common endpoints. A simple planar bipartite graph on six vertices has at most eight edges, whereas K_{3,3} has nine. Impossible.

Consequently some endpoint has u_i≤100(ε_i+η_i); orient the pair out of that endpoint. By a subsequence all these finitely many orientations stabilize. For each tail i let J_i be its required heads. Intersect the available sets for all j∈J_i, obtaining G_i of measure

    μ_i(G_i) ≥ 1−100 |J_i|(ε_i+η_i) → 1.

For every p∈G_i and j∈J_i choose an actual affordable disk D_{p,j} including p in a partial C_i and including C_j wholly. These disks may cut many other clusters. If J_i is empty no orientation constraint is needed.

## 2. Approximate support with rare exceptions

Write C=C_i, μ=μ_i, η=η_i, ε=ε_i, and δ=diam(C)→0. The center c of every chosen disk stays a positive distance from p, uniformly, because the head has positive base separation and some distinct tail copy q is excluded (μ(C∩D)≤ε<1). Precisely

    |h−p| < 2|c−p|+|q−p|

for an included head copy h, as in the predecessor. Therefore the inward unit vector v_{p,j}=(c−p)/|c−p| satisfies

    v_{p,j}·(q−p) < K |q−p|²

for every tail copy q excluded from D_{p,j}. The exceptional set of tail copies contained in D_{p,j} has μ mass ≤ε. K is independent of N.

Fix γ∈(0,π/2). Call p dispersed if two of its chosen disk normal lines differ projectively by ≥γ. On the shorter circular arc between their oriented inward vectors, normalized positive combinations satisfy the relaxed support inequality with K'=K/sin(γ/2), for all q except those in either of the two disks. This exceptional set E_p has μ mass ≤2ε. Choose a length-γ oriented subarc centered on that arc. Partition the oriented unit circle into bins of angular length strictly less than γ/2, at most ceil(4π/γ)+1 bins.

If two distinct dispersed p,q have arc centers in the same bin, their arcs overlap in angular length >γ/2. If q∉E_p and p∉E_q, every direction v in that overlap obeys

    |v·(q−p)/|q−p|| ≤ K' δ.

This set of oriented unit directions has total angular length ≤4 arcsin(K'δ), which is less than γ/2 for sufficiently small δ. Thus every distinct pair of dispersed copies in a common bin satisfies q∈E_p or p∈E_q.

Consider one such bin with total dispersed mass b>0 and sample p,q independently according to its normalized restricted μ. The probability of equality is at most η/b, and each directed exception has probability at most 2ε/b, by conditioning on the source. Hence

    1−η/b ≤ 4ε/b,   so b≤η+4ε.

Summing over bins, dispersed mass is O((η+ε)/γ) for fixed γ and sufficiently small δ. This is the weighted packing analogue of the predecessor's bound on the number of dispersed singleton-tail copies. In particular for each fixed γ the nondispersed portion of G_i has μ mass tending to one.

## 3. Two actual mutually excluded copies with a common limiting normal

Let m=|J_i|≥1. Every nondispersed p has its chosen head normal lines within γ of one chosen reference head line. Partition the projective circle of reference lines into O(1/γ) bins of width at most γ. For fixed γ, at large N some bin of nondispersed G_i mass b is bounded away from zero (by a constant depending on γ). For p in this bin, the union

    F_p = ∪_{j∈J_i} (C∩D_{p,j})

has μ mass ≤mε. Draw two IID points p,q conditionally on this bin. The probability that p=q or q∈F_p or p∈F_q is at most (η+2mε)/b, eventually <1. Consequently two distinct actual copies exist in this bin, each excluded from **every** head disk chosen for the other.

Take γ→0 sufficiently slowly along a diagonal subsequence and extract a limiting projective normal v_i using compactness, so that all selected p- and q-head normals approach v_i. At each finite N the two selected copies remain mutually excluded in all their head disks. Do this for the finite tails simultaneously. This works also when m=1; no dispersal condition is then needed.

## 4. Limiting angular feasibility: positive-fraction partials are unavoidable in any purported improvement

Use the predecessor's angular limit analysis with the selected disks. Center and radius differ by at most δ, since p is included and q excluded. Strictly interior base labels of the limiting tangent circle or halfplane must be whole included in the actual disks eventually. Hence each generic tangent entry mask contained therein costs at most H when counted with its whole cluster weights. If v_i lies in a generic normal cell then all required heads have a common affordable generic normal. If v_i is a denominator-zero event, only one head changes nearby, and the compatible side may be chosen by its actual limiting oriented halfplane. If v_i is a finite equal-entry event, only two tied heads j,k change; each individual head has one affordable side. If either selected j-head disk includes k wholly, both sides for j are affordable, and similarly k. Therefore the only obstacle is the opposite-head exclusion conflict: to cover j the selected disks on both tail copies p,q contain at most a rare part of cluster k (or none), and to cover k they contain at most a rare part of cluster j (or none).

In this conflict choose a head representative J∈C_j outside both k-head disks D_{p,k},D_{q,k}. This is possible because those two disks cover combined μ_j mass≤2ε_j<1; J lies in both j-head disks, where cluster C_j is wholly included. Choose K∈C_k symmetrically outside both j-head disks. Our selection of p,q ensures mutual tail exclusions in every actual disk. The same four p-J,p-K,q-J,q-K disks now contain their designated pairs and strictly exclude the other two reps.

As in the predecessor, the head directions at p,q for j converge to the same oriented v_i, because the head has strictly positive dot product on the equal-entry ray. Their actual inequalities applied to the mutually excluded tail copies show that every subsequential limit of the normalized p-q direction is perpendicular to v_i. Both J and K lie on the same strict positive side of pq eventually; the noncollinear base triangle p_i,p_j,p_k ensures that J,K remain extreme. Hence p,q,J,K form a strict convex quadrilateral, with p,q adjacent. Its two crossing diagonals are among the four designated pairs and both would have strict-empty disks. The paraboloid intersection-height contradiction excludes this last boundary conflict. Thus the limiting v_i can always be replaced by one adjacent open generic normal common to all required heads.

This proves the necessary coherent base certificate. The same finite straight-cluster construction as before proves sufficiency with uniform auxiliary measures and singleton parts.

## 5. Real exact control scope

The independent replay tests the actual strict-empty bipartite geometry on two physical three-point microclusters, including degeneracies and all pair-pencil rational events, and checks actual edges for geometric intersection/overlap. It tests the rarity/duplication union inequalities and measure-bin estimates on explicit rational measures, along with actual approximate-support disks with multiple contained copies. Asymptotic compactness and the necessity theorem above are proofs, not claims inferred from finite samples.

The replay checked 2,400 actual six-point banks (240 collinear), 22,815 strict-empty edges, 91,260 segment vertex exclusions and 44,388 nonincident edge intersection checks. There were 9,138 strict-empty bipartite edges total, with no more than seven in any bank (the proof only needs the universal upper eight). The support replay covered 1,151 actual disks, 1,114 with more than one contained tail copy, and 17,536 excluded-copy inequalities. It also checked 2,000 weighted directed-exception banks, 1,788 guaranteed mutual-selection banks, and 2,000 rational rarity union bounds. Total 164,523 exact assertions MATCH.

The preceding exact X28 common-normal certificates apply without modification. This is a significant barrier: merely allowing a disk to touch many partially included clusters, or any sublinear number of copies of those clusters, cannot improve the known coherent-normal objective. A genuine improvement at the same generic base must use disks for which some partial cluster has nonvanishing auxiliary measure along a subsequence, or step outside this base-replication architecture.
