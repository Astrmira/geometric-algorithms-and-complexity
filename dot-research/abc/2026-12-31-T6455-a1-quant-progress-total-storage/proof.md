# A1: sharp total storage for one-step physical ANN progress, including regular grids

## 1. Result and scope

Fix Euclidean dimension d≥2, relative approximation λ>1, and target fraction 0<γ<1. On n distinct sites P, write A(P)=D/Δ as usual, where D is diameter and Δ minimum separation. A **one-step γ-progress graph** in this packet is required, for every actual real query q and x∈P with ||q−x||>λ r (r=dist(q,P)), to contain at x a directed actual neighbor v with
    ||q−x||²−||q−v||² ≥ γ (||q−x||²−r²).                 (1)
This is much stronger than an ordinary λ-sink graph, which only needs some strictly improving neighbor at a bad x. It is not a universal lower for ANN index size, a lower for HNSW, a lower for an algorithm using more than one local move to improve, or a lower for query-specific distance evaluations.

For every aspect budget A_0≥C_d n^{1/d}, with C_d a sufficiently large fixed dimensional constant, let E(n,A_0;d,λ,γ) be the worst, over n-site physical stocks in R^d with A(P)≤A_0, of the minimum number of directed arcs satisfying (1). With the dimension, λ and γ fixed,
    E(n,A_0;d,λ,γ) = Θ_{d,λ,γ}( n min{n,1+log A_0} ).      (2)
Here n≥2. The upper follows from the radial-shell progress theorem in the companion packet (choose 1<κ<γ^{-1/2}, c=γκ²∈(0,1); also use the complete graph when smaller). The lower has TWO different geometric mechanisms:
* At the smallest natural aspect scale Θ_d(n^{1/d}), a completely regular integer grid already forces Ω_γ(n log n) arcs, with exact-site queries r=0. No sparse or contrived isolated source is needed.
* For larger aspect budgets, a tiny grid of many real sources and a hierarchy of distant destinations force individually mandatory arcs from EVERY source to EVERY destination, giving Ω(n log A_0) up to the Θ(n²) cap.

In particular a uniformly quantitatively contracting navigation graph at fixed factor can be much larger than the O(n) total sink-only sparsifier of T4610, even in very benign low-dimensional data. Conversely, the companion construction proves these extra edges suffice while querying only a constant number of candidate bins per step for fixed λ. This is a memory/progress trade-off rather than a lower for approximate nearest search in general.

## 2. Regular-grid lower: independent forced radial windows

Let P={0,...,l−1}^d, with l≥2. Then n=l^d, Δ=1, A(P)=√d(l−1). Fix any x∈P. Along the first coordinate axis there is at least one direction that permits movement by at least (l−1)/2 inside the grid; actual reach is an integer at least one. Let
    a=1−sqrt(1−γ)>0, b=1+sqrt(1−γ),
and fix an integer K>b/a. For each feasible j≥0 take the actual query
    q_j=x±K^j e_1∈P, R_j=||q_j−x||=K^j>0,
with the same available coordinate direction. Its true nearest distance is zero, so x is λ-bad for EVERY finite λ>1. An edge x→v can satisfy (1) only if
    ||q_j−v||≤sqrt(1−γ)R_j.
Both triangle inequalities then require
    aR_j≤||v−x||≤bR_j.                              (3)
The CLOSED radial windows (3) are strictly disjoint for different j by K>b/a. A single edge can serve at most one of these queries. Each row must therefore have at least floor(log_K(reach))+1 outgoing neighbors, whether or not the neighbors are well-distributed in angle. This is Ω_γ(1+log l) for every vertex, so all n rows require Ω_{d,γ}(n(1+log A(P))) total arcs.

The statement also holds up to constants for every integer n≥2: start with the full grid of side floor(n^{1/d}) and add arbitrary unused grid labels from the next larger integer box until n labels have been obtained. For n large enough the full original grid has at least 2^{-d}n labels; its same queries remain actual sites whose r=0, so additions cannot permit one neighbor to satisfy two disjoint windows. Min separation stays one, diameter is O_d(n^{1/d}); bounded n can be handled by choosing an adjacent pair/finite stock. For every such stock any graph satisfying (1) has at least one outgoing edge at every vertex (query at any other vertex), giving the needed finite-base lower. Thus whenever A_0≥C_d n^{1/d}, the regular-grid construction is available and supplies Ω_{d,γ}(n(1+log n)) total arcs. The argument uses only integral rays and triangle inequalities, not nearest-tie conventions or visibility properties.

## 3. Robust multi-source mandatory construction

Here we strengthen the single-source multiscale packing in the companion packet. Choose λ'>λ, t=λ'/(λ'+1), s=2t−1>0, and
    J=t²−λ²(1−t)²>0, γ_0=γ/4.
Choose a positive a_0 satisfying
    a_0≤min{1/4, γs/[32(1+s)], J/[8(1+s)]}.
Let K>max{1+s,(1+s)/(γ_0 s)}. Let U be any finite unit-direction stock whose distinct pairs have chord distance strictly greater than sqrt(2(1−γ_0)s/(1+s)); a singleton is always permitted. Put distinct exterior sites
    Y={K^j u : 0≤j<h, u∈U}.
Choose M further distinct actual source sites X inside the Euclidean radius-a_0 ball about 0. We will show that for each x∈X and each p∈Y the physical query q=t p forces the specific arc x→p. These are all true nearest-label statements in the **full stock X∪Y**, not a per-source subset.

Let L=||p||≥1 and let I_0(v)=||q||²−||q−v||². The query construction gives I_0(p)=sL². Every other exterior v has I_0(v)<γ_0 sL² by the same direct squared-distance comparisons as the companion single-source proof: at equal radius write dot product via chord length; at smaller radius R≤L/K use I_0(v)≤(1+s)LR; at larger R≥KL use I_0(v)≤(1+s)LR−R²<0. For every v∈X,
    I_0(v)≤(1+s)L a_0 ≤ γsL²/32 <γ_0 sL².
So p is already uniquely closest in the full stock to q (the arbitrary source location used to assess excess does not affect the nearest label).

For any x∈X the shift of the comparison baseline is
    E_x=||q−x||²−||q||² = −2q·x+||x||²,
with
    |E_x|≤(1+s)L a_0+a_0² ≤2(1+s)a_0 L²
        ≤min{γsL²/16, JL²/4}.
The true gap of x is G_x=I_0(p)+E_x≥(1−γ/16)sL²>0. Furthermore
    ||q−x||²−λ²||q−p||²=J L²+E_x>0,
so x is genuinely λ-bad. For every competitor v≠p (including x),
    I_x(v)=||q−x||²−||q−v||²=I_0(v)+E_x
          <(γ/4+γ/16)sL²
          <γ(1−γ/16)sL²≤γG_x.
Thus not even the weak ≥γ threshold can be met by any label other than p; p itself meets it since I_x(p)=G_x and γ<1. Every one of the M |Y| arcs from X to Y is individually necessary. This proof uses an explicit robustness budget, not an unquantified claim that zero-measure equality persists under perturbation.

Choose X as any M-point subset of a regular l-grid in a fixed cube centered at 0 of side at most a_0/√d, where l=ceil(M^{1/d}), for M≥2; then X lies strictly inside the needed radius and min separation is at least c_d a_0 M^{-1/d}. Distinct Y labels at equal radius are separated by the stipulated positive chord bound, and at unequal radii by K−1; X–Y distances are ≥1−a_0. For fixed λ,γ (choosing λ', a_0,K,U as constants), therefore
    A(X∪Y)≤C_{d,λ,γ,U} K^{h−1} M^{1/d}.
This holds also for U singleton, since only the inter-layer distances then matter. The stock has n=M+h|U| labels. Choosing a singleton U, M≥n/2 and h≤floor(n/2), every directed graph satisfying (1) has at least h(n−h)≥nh/2 arcs.

For quantitative λ dependence, choose λ=1+ε, λ'=1+2ε, ε∈(0,1/4]. Then s=Θ(α) for α=1−λ^{-2}, J=Θ(α), and one can take a_0=Θ_γ(α), K=Θ_γ(1/α). Spherical packing with the required chord separation gives |U|=Ω_d(α^{−(d−1)/2}), with a rational choice possible in a stereographic patch. The aspect estimate becomes
    A(X∪Y)≤C_{d,γ} K^{h−1} M^{1/d}/α.
For M comparable to n and h|U|≤n/2, this proves an actual global TOTAL-arc product lower of order n h α^{−(d−1)/2}, at the indicated aspect. The λ→1 joint-aspect gap of the companion theorem is not magically resolved by source replication: h grows logarithmically in aspect only at denominator log(1/α). Keep that distinction.

## 4. Matching the full fixed-parameter aspect-budget worst case

The regular grid fits whenever A_0≥C_d n^{1/d} (enlarge C_d for all finite small n). In particular its lower Ω(n(1+log n)) proves the lower of (2) for any A_0≤n^{C} times a fixed constant, with any fixed C. When A_0 is larger, use the singleton-direction construction of §3. Let C_* be a fixed bound on its aspect constant. If A_0≥C_* n^{1/d}, choose
    h=min{floor(n/2), 1+floor(log_K(A_0/(C_* n^{1/d})))},
    M=n−h.
Then h≥1, the stock has exactly n labels, its aspect is at most A_0, and it requires Ω(nh) arcs. For log A_0≥2 log(C_* n^{1/d}) plus a sufficiently large fixed additive constant, the logarithm in h is Ω(log A_0), so h=Ω(min(n,1+log A_0)). All lower regimes not satisfying that inequality have log A_0=O_{d,λ,γ}(1+log n), and the regular grid handles them. This proves the worst-aspect-budget lower uniformly, not just a sequence of exponential-aspect examples. Together with the companion shell construction and the complete graph cap, (2) follows. Constants may depend on d,λ,γ. An aspect budget below a dimensional multiple of the packing minimum is not covered by the statement.

A small separate observation about weaker k-step progress: in the cluster construction of §3, for each x∈X, p∈Y, the same fixed q requires arrival at p itself to achieve γ of x's initial gap, no matter how the intervening labels are chosen. Hence if a directed graph of maximum degree B promises such progress along some path of at most k arcs, each x must reach all |Y| exterior labels in at most k arcs. Necessarily |Y|≤B+B²+...+B^k (the number of endpoints of paths of lengths 1 through k), even without demanding monotone improvement on the intervening arcs. This is only a degree/hop reachability obstruction. It is NOT the one-step dense-edge lower for k>1, and shared gateways could reduce storage. We do not claim any matching multi-step construction or a new lower for general ANN.

## 5. Independent controls

The replay has two distinct exact geometric controls:
* 8 full integer grids in dimensions 1,2,3, including 129 collinear labels, 33×33 true planar labels and 9³ true spatial labels. Set γ=3/4 and K=4 so (3) is [R/2,3R/2]. Every source and feasible scale is tested against EVERY actual candidate. Every qualifying edge belongs to the correct closed window and no candidate ever qualifies for two of those queries at the same root. Integer squared distances are small exact JS numbers (all well below 2^53).
* 8 genuinely distinct rational plane stock controls with tiny square grids of 9 or 25 sources, 5 or 9 rational angular labels per layer, 2 or 3 distant layers. Set λ=1+1/m², λ'=1+2/m², γ=1/8, m∈{4,8}, K=256m², a_0=γs/[32(1+s)]. All nonzero pair distances, true min separation and diameter are computed with BigInt rational arithmetic. For every source and exterior p, the true query q=t p is tested against the exact λ-bad inequality and against EVERY foreign label; all foreign candidates have strictly less than γG_x. This also directly certifies unique nearest p, independent of the analytic slack estimates.

Replay summary:
{
  "asserts": 577624,
  "gridBanks": 8,
  "gridRows": 2524,
  "gridScales": 6423,
  "gridComparisons": 4912491,
  "gridRequired": 6423,
  "clusterBanks": 8,
  "clusterRows": 136,
  "clusterQueries": 2380,
  "clusterForeign": 93892,
  "clusterRequired": 2380
}

The control banks do not measure ANN runtime or simulation throughput; they are full finite real-geometry witnesses. The upper theorem uses independently audited T4610 plus the companion radial-shell proof, not these lower controls. Complete replay.js and data.json accompany this packet.
