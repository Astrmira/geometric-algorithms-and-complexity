# Broad bounded-degree pair-normal support: entropy and low numerical-rank spectral certificate joint boundary

2026-12-28 C4. Concise method limitation combining prior actual entropy quotient query and spectral/numerical-rank signed response methods. No new raw inventory. It concerns specific measurable certificates, not impossibility of any solver or even impossibility of other steps in those algorithms.

## 1. Uniform entropy overlap boundary

Let the signed physical objective of a verified actual odd chart have support consisting of some unit normals and some pair sums e_i+e_j on an actual independent normal basis indexed by vertices of a graph H. Suppose H simple maximum degree d, every positive absolute coefficient bounded by w, actual total signed mass C, and original physical N. All coefficient support labels thus have ambient basis weight at most two. For every nonzero h,
  C κ(h)=Σ_s min(w_s,w_{s+h}).
Count the ordered candidate pairs by support weights.
* Unit–unit gives at most two, since h must be the sum of two distinct unit normals.
* Unit–pair gives at most d if h has weight one (unit endpoint shared, pair contains the single vertex of h), at most three if h has weight three (unit vertex one of those three, remaining two determine the pair), otherwise none; reverse the same.
* Pair–pair with weight-two h comes from two distinct edges with one common endpoint; that endpoint must be a common neighbor of the two indices in h, at most d choices, with two orders. With weight-four h the two edges are disjoint, and there are at most six ordered pair partitions of those four indices. Other h give none.
Hence all nonzero h satisfy
  κ(h) ≤ [2+2 max(d,3)+max(2d,6)] w/C .
This is a uniform absolute estimate, not just a mean over support shifts. No signs assumed. Unit support missing or zero weights only reduce candidates.

As in the earlier actual Hadamard entropy boundary, for any normal span P of rank k, every genuine pair difference has basis weight≤4, and an injective information set for P bounds their number inside P by T_k=Σ_{j=1}^4 binom(k,j). In each quotient coset select a largest positive weight a and total remainder B. Its entropy loss ≤B(log₂ C+1/ln2), and B≤sum of unordered minimum masses in that coset. All weights integer ≥1. Group pairs by actual nonzero difference h∈P. Thus
  F(P) := H₂(μ)−H₂(π_P*μ)
       ≤ [(log₂ C+1/ln2)/2] Σ_{h∈P\{0}} κ(h)
       = O(T_k d w log(C+1)/C).
This holds for every P, not merely coordinate or plane-product spans.

For a growing family with d,w bounded and C=Ω(N), every fixed positive λ-profitable nonzero arbitrary subspace would have rank≤log₂ N/λ by the general entropy rank cap. At those ranks the displayed bound is o(1) (indeed O(log⁵ N/N) for fixed λ). So no such span exists, irrespective of acquisition strategy. Also mean shift TV tends to 1. If the coefficient support rank grows superlogarithmically and C/N stays away from zero, the other elementary signed-mass, low-support-rank and mean-TV stops need not apply. This is a broad *method sufficient condition for failure*; it is not a lower bound on optimization of a sparse pair objective.

## 2. Independent dense/numerical tail limitation for regular bipartite support

Suppose the omitted or approximated signed cross coefficient piece on two actual disjoint sets of m basis bits is the signed adjacency matrix S of a simple d-regular bipartite graph on m+m vertices, entries 0 or ±1, d a fixed positive integer. Then ||S||_F²=dm and ||S||_op≤d (Cauchy–Schwarz on each row and degree bound on columns). For ANY numerical rank-r matrix A, if its operator-norm residual satisfies ||S−A||_op≤τ, then the (r+1)st and all smaller singular values of S are at most τ. To see the first inequality without assuming a particular approximation, take an inverse-image singular subspace spanned by top r+1 right singular vectors; some nonzero vector there lies in ker A, and on its normalization ||(S−A)v||=||Sv||≥σ_{r+1}(S). Thus
  dm =Σσ_i(S)² ≤ r d² +(m−r) τ².
For τ²≤d/2 this forces r≥m/(2d). This lower bound is on *every* rank-r approximation with such a residual norm, not just a chosen truncated SVD or rational rounding algorithm. It does not bound the complexity of the signed objective itself.

In the earlier actual signed bilinear objective method, the residual cross terms on sign vectors have magnitude≤τ√(m·m)=τ m. Under its hypothesis one may use this as a uniform remaining-W range certificate and legal trim D≤3τm on YES (correct physical signed W normalization from that method). If that is the intended *single residual piece certificate* for arbitrarily small fixed-gap fraction, and the actual N is 21dm below, one would need τ<7dε to ensure D<εN from that bound alone. For ε≤1/(14√d), this requires τ²≤d/4, hence necessarily r=Ω(m). Thus low numerical rank with small global operator-norm residual need not suffice on these charts. One might use many pieces, actual local messages, sharper phase-specific range, or independently verified output, none excluded here. The algorithm's actual verifier may find an exact word despite a conservative bound.

## 3. Actual native canonical pair sources instantiate both

Take any simple connected d-regular bipartite graph on m+m core bits x_i,y_j, d≥2 constant, with one actual positive logical row (x_i,y_j,z_e) per edge, each mate z_e fresh. A connected even cycle gives an elementary growing family at d=2, or any verified such graph can be used. Logical rows proper distinct connected through edge/core incidences, R=dm. Full odd logical chart has free x,y and z_e=1+x_i+y_j, every core state attainable on odd chart. Allzero x,y gives every row exact. Apply the already verified canonical 21× occurrence-cloud completion; actual proper square cubic N=21R, every canonical cloud row exact, W=N/3+2Q_log on the actual odd chart, no fresh raw or highgirth run. As in prior signed pair source,
  2δ_e=(1/2)(1−χ_{x_i}−χ_{y_j}+χ_{x_i+y_j}).
Consequently actual W convention gives c_singleton=d on each of 2m core labels and c_cross=−1 on each of dm edge labels, total C=3dm=N/7, support rank 2m. All coefficients distinct by simple graph, no canceled normal labels or hidden objective proxy. The entropy obstruction of §1 applies with w=d and C linear. The actual cross matrix is minus the d-regular bipartite adjacency, exactly the §2 case. This is a genuine broad family defeating **both particular certificate premises** for sufficiently small fixed ε and growing m, while its true YES optimum is immediate (allzero) and even simpler source methods can solve it. No false inference about solver hardness, global minimum legal D, universal fixedgap complexity, or arbitrary stock. It highlights why a sparse, high-rank signed normal chart calls for different structural recourse instead of merely stacking the entropy and low numerical-rank certificates.

No NP inclusion established. The next direction should combine actual structural recourse/lattice saturation with entropy, not extrapolate from this easy family.
