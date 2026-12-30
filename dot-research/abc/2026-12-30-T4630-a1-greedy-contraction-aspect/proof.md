# A1: quantitative greedy progress versus degree and distance aspect ratio

## 1. The model and theorem

The preceding sharp external-ANN degree theorem guarantees a good eventual greedy SINK using degree O_d(α^{−(d−1)/2}), where α=1−λ^{−2}, λ>1. That does not itself ensure a substantial fraction of distance is lost per move. Here require more: whenever a source x is strictly λ-bad for a true external query q, a selected outgoing neighbor v must satisfy
    ||q−v||² ≤ (1−c α)||q−x||²
for an absolute c>0. This imposes a true multiplicative contraction on every still-bad state; the selected neighbor need not itself be a λ-NN.

For every finite Euclidean stock in fixed d≥2, at each source let Λ_x be the ratio of the farthest to the nearest positive intersite distance from x (Λ_x=1 for only one other site). There is a directed graph with the stated contraction property for c=1/544 (indeed strict improvement beyond this threshold) and source degree
    O_d(α^{−(d−1)/2} (1+log Λ_x)).
For fixed λ and c, the logarithmic aspect dependence is necessary even on a Euclidean line. More quantitatively, for α→0 and fixed progress c>0 there are genuine separated radial-sphere stocks that force
    Ω_{d,c}(α^{−(d−1)/2} (1+log Λ_x/log(2+1/α)))
outgoing labels at a specific source. Upper and lower agree in the α exponent and in the aspect order at fixed α; the joint log(1/α) gap is not closed here. In particular this does NOT contradict the aspect-free degree for eventual sinks. It separates two operational goals.

## 2. Upper construction using actual radial bands

Translate x to 0. Let t=||q||>0, e=q/t. For actual displacement u, define its normalized squared-distance gain
    G_t(u) = (2t e·u−||u||²)/t².
A true λ-bad source has some actual u with G_t(u)>α. The gain of a neighbor is exactly the fraction of source squared query-distance removed by moving to it. Strict improvement iff G_t(u)>0.

Partition the actual positive displacement lengths into dyadic bands [R,2R), starting at the true smallest nonzero distance. The number of nonempty bands is ≤1+floor(log₂ Λ_x). In each band S select the union of:

(i) a directed outgoing list at this source for the stock {0}∪S with the preceding sharp external-sink theorem at α_0=α/2, i.e. factor λ_0=(1−α/2)^{−1/2}. This costs O_d(α^{−(d−1)/2}) original labels per band and guarantees: if some u∈S has G_t(u)>α/2, then at least one selected v∈S has G_t(v)>0.

(ii) one actual label per occupied patch of a unit direction sphere net of chord radius √α/8 (assign labels to one covering patch). This also costs O_d(α^{−(d−1)/2}) by sphere packing. Every u has a retained angular representative v from its own band with unit directions at chord distance≤√α/4. In the same band any lengths ℓ=||u||, l_v=||v|| satisfy ℓ/2<l_v<2ℓ, or the weaker closed inequalities sufficient below. The choices are independent per band; the actual graph is their union.

We prove that (i),(ii) together guarantee c=1/544 for every actual bad query and every bad witness u.

## 3. Small- and large-displacement cases

Let ℓ=||u|| and a=e·u/ℓ, so
    2t ℓ a−ℓ²>α t².
In particular a>0.

**Small:** ℓ²≤α t²/16. Then a>αt/(2ℓ)≥2√α. Select v from (ii) and put b=e·v/||v||. Its unit direction chord bound gives b≥a−√α/4≥7a/8. As ||v||≥ℓ/2, we obtain
    2t e·v≥(7/16) 2tℓ a > (7/16) α t².
Also ||v||²≤4ℓ²≤α t²/4. Hence
    G_t(v) > 3α/16.

**Large:** ℓ²>α t²/16. Set
    s=α t²/[8(ℓ²+α t²)],   0<s≤1/8,
and consider the actual shorter external query q'=(1−s)q, with t'=(1−s)t>0 and the same e. The original bad witness's gain at this query satisfies
    2t' e·u−ℓ²
       =(1−s)(2t e·u−ℓ²)−s ℓ²
       >(1−s)αt²−sℓ²
        = αt²−s(αt²+ℓ²)
        = (7/8)α t²
        > (α/2)t'².
So by (i) on this SAME band, some selected v has 2t' e·v>||v||². At the original query it follows that
    2t e·v−||v||² > [s/(1−s)]||v||²
                   ≥ s ℓ²/4
                    = α t² ℓ²/[32(ℓ²+αt²)]
                    > α t²/(32·17)= α t²/544.
Thus each still-bad state has an outgoing actual neighbor with the exact stated contraction. The greedy policy selecting the closest actual outgoing neighbor does at least this well. This step uses the full actual external-query guarantee from the previous sharp degree theorem, not solely station-to-station progress.

The upper count follows from the number of bands. No query distribution, separation across different bands, or bounded ambient domain is assumed.

## 4. Hitting-time consequence and its scope

Write t_*=min_p||q−p||. Start at any source at distance t_0. As long as the current source is strictly λ-bad, exact best-neighbor greedy decreases the squared distance by a factor ≤1−α/544. It can therefore reach a λ-approximate nearest station after at most
    max(0, ceil(log(t_0²/(λ² t_*²))/[-log(1−α/544)]))
such moves when t_*>0. This is O(α^{-1} log(t_0/t_*)) when initially bad, independent of n except the obvious finite-stock bound. If q is itself a site, t_*=0 and use the positive distance t_next to the nearest WRONG station: after enough moves to make current distance strictly below t_next, it must be the exact target. One safe bound in this case is 1+max(0,floor(log(t_0²/t_next²)/[-log(1−α/544)])) for t_0>0; if t_0=0 no moves are needed.

We bound the number of moves UNTIL FIRST reaching qualified distance, not necessarily the number of subsequent strict-greedy moves before a sink. Subsequent moves cannot worsen the answer. A stopping certificate based on actual t_* is not automatically available to an index. The theorem is a structural hop guarantee, not a measured implementation benchmark.

## 5. Genuine product lower and unavoidable aspect dependence

Fix 0<α<1 and progress 0<c≤1, and choose an integer Q>max(2,4/(cα)). Use source 0 and sites u=R_i v with radii R_i=Q^i, 0≤i<L, where v runs over a finite rational unit-direction set V⊂S^{d−1} with pairwise squared chord distance>α. A separated stereographic grid on a fixed small chart has |V|=Ω_d(α^{−(d−1)/2}) for small α; choose sufficiently large constant grid spacing proportional to √α, because chart and true sphere distances there are comparable. For fixed α one direction suffices to obtain the logarithmic-aspect statement.

For any designated u=R_i v consider actual query
    q=[R_i/(2−α)] v.
Put t=||q||>0 and s=R_i/t=2−α. Then
    G_t(u)=2s−s²=α(2−α)>α,
so the source is strictly λ-bad regardless of whether some other label is even closer.

For another label on the same radius, whose direction v' satisfies ||v−v'||²>α, its normalized gain is
    2s(v·v')−s²
      = α s−s||v−v'||²<0.
For ANY smaller radius label, ||w||/t≤s/Q<2/Q, so G_t(w)≤2||w||/t<4/Q<cα. For ANY larger radius label, ||w||/t≥s Q>2, so G_t(w)<0. Thus the ONLY neighbor satisfying the required progress threshold is precisely the designated actual u (if c is so large that even it cannot satisfy the threshold, no feasible graph exists; the lower bound is still necessary whenever the property is feasible, in particular for 0<c≤1). Every label at every radius is forced into the outgoing list at the origin.

For aspect Λ=Q^{L−1}, choose Q=ceil(4/(cα))+3, so log Q=Θ_c(log(2+1/α)). For arbitrary allowed aspect Λ≥1 choose L=1+floor(log Λ/log Q), which fits within the allowed aspect. The required degree is L|V|, giving the stated product lower, with exact aspect order at fixed α even on a line (V one point). The lower is independent of eventual-sink guarantees.

### 5.1 Quadratic total-edge obstruction on a single line

There are even true one-dimensional n-site stocks whose directed graph must contain at least binom(n,2) arcs under this uniform contraction requirement. Take P={0,Q,Q²,…,Q^{n−1}} on the positive line with Q as above. For ANY ordered pair x<y from this stock, use query q=x+(y−x)/(2−α). The displacement y−x has gain α(2−α)>α. Any helper z≤x moves backward or not at all and cannot improve. For x<z<y, because z≤y/Q,
    (z−x)/(y−x)≤(y/Q−x)/(y−x)≤1/Q.
For z>y, because z≥Qy, the same ratio is≥Q. These are precisely the smaller/larger scale gain obstructions from above: no such helper can meet cα. Thus every forward pair x→y is forced, proving the total-edge count. This also explains why an eventual-sink degree theorem cannot be upgraded to a uniformly contracting bounded-degree theorem on arbitrary unbounded-aspect stocks without substantial loss.

## 6. Independent exact controls

The native replay uses real rational physical stocks and independently checks actual per-band external-sink guarantee by Apollonius-ball separation against the selected sink polyhedron, with α_0=α/2. It then evaluates genuine query directions/radii with exact rational gains. For every bad witness in its actual band, it checks either the angular small case using its actual retained label or the explicitly shortened actual query, independently locates an improving selected v at that query, and checks its exact gain threshold at the original query. These are direct finite physical controls of the two-case proof, not claims that the small selected bands implement the universal full sphere net.

The lower replay uses actual separated rational stereographic direction grids and multiple radii; all same-radius angular inequalities, genuine strict bad designated queries and smaller/larger step bounds are exactly checked. No cryptographic/complexity or arbitrary-graph hop claims are involved.


Exact replay: {"asserts":717406,"banks":12,"bands":36,"physicalCandidates":432,"selectedEdges":216,"activeSubsets":1368,"centerTests":432,"projectionTests":19872,"feasibleProjections":13536,"ballSeparations":13536,"angleChecks":432,"queryChecks":4536,"badWitnesses":25802,"smallCases":7986,"largeCases":17816,"shortenedQueries":17816,"lowerBanks":12,"lowerLabels":3720,"lowerPairs":482944,"lowerCrossScale":7440,"lineBanks":4,"lineForcedArcs":2660,"lineAlternativeChecks":141720}. The 12 complete physical banks use d=2,3,4 and α=1/16,1/64,1/256,1/1024. Their 36 separately verified bands prune 216 of 432 actual candidates, and every one of 25,802 true bad witnesses is handled by the corresponding regime (7,986 small, 17,816 large). Lower banks certify 3,720 actual individually forced labels and the 4 positive-line stocks n=8,16,32,64 force 2,660 forward arcs, with all 141,720 other physical alternatives excluded exactly. The complete replay output is {stats,banks,lower,line}; data-bank file gives banks, lower-1 and lower-2 files contain the first and second halves of lower, and the latter also contains line. Common stats in all parts. No finite sample is offered as a substitute for the analytic all-stock proof.
