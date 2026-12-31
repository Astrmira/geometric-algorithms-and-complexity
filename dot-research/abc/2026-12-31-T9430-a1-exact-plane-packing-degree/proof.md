# Exact planar strict-packing extremal degree near λ=1

## Theorem
Use the external λ-sink model, δ=1−λ⁻², k=λ⁻¹, ρ=(1+k)/2, α=acos ρ. For every λ>1 satisfying α≤π/8, the worst minimum local directed witness degree among arbitrary finite distinct planar stocks is exactly
    D₂(λ) = Pack_{S¹}(α) = ceil(2π/α)−1 .
This is uniform finite-λ equality, not an asymptotic or an assertion requiring general position, smoothness, or a bound on the number of sites. The earlier asymptotic packing theorem, additive-gap theorem for all λ, and near-extremal rigidity remain valid. The result here uses the weighted failure lemma established in finite-angle-gap-one.md.

## Safe weighted chords
Write B=(3+k)α. The proven strict weighted failure lemma states that for any nonzero hull chain subarc with radial angular span A and outward normal span T from first to last edge, if the two endpoint inverted sites fail to cover a target on that subarc then
    A+(1+k)T > B .
Its contrapositive is that any chord with A+(1+k)T≤B covers every target on that angular subarc. This includes equality: the strictness of failure came from the open Apollonius disk and the strictly positive supporting distances of the terminal edges. Actual adjacent polygon edges are always safe even if their weighted length exceeds B, by convexity and positive homogeneity of the bad-ray threshold. The criterion is sufficient, not asserted necessary. There is no assumption about monotonicity of actual safety.

Dimension at most one has a two-neighbor cover. If the origin lies on the hull boundary, the preceding finite-angle-gap-one theorem gives degree at most Pack (it uses radial budget at most π, discards actual through-origin faces, and counts the two endpoints). It remains to prove the exact upper bound for a full-dimensional hull with origin interior.

## Periodic weighted successor
Number the N≥3 true nonzero extreme vertices cyclically V_i, lifted to all integer indices with V_{i+N}=V_i. Let r_i be the nonnegative counterclockwise radial angle from V_i to V_{i+1}, and t_i the nonnegative outer normal turn at V_i from the preceding to the following edge. Both periodic arrays have sum 2π per complete cycle. In fact radial increments are positive as the origin is interior and true extremes are distinct. For i<j≤i+N, define the weighted chord cost
    c(i,j)=Σ_{a=i}^{j−1} r_a +(1+k) Σ_{a=i+1}^{j−1} t_a .
The exclusion of both endpoint turns is deliberate: the normal span is between the first and last edge normals. This cost is nondecreasing in j; c(i,i+N)≥Σr=2π>B (since α≤π/8, k<1), so a full-loop chord is never admitted by the threshold. Define f(i) to be the largest j∈{i+1,...,i+N−1} with c(i,j)≤B, or i+1 when no chord passes. The fallback adjacent chord is safe, and in all cases i<f(i)<i+N and
    c(i,f(i)+1)>B .
In particular if only the adjacent chord is within B, or if even adjacency exceeds B and the fallback was used, the inequality still follows from maximality or monotonicity. Also f(i+N)=f(i)+N. All chords [i,f(i)] are safe by the sufficient criterion or adjacency. Any shortened chord [i,j] with i<j≤f(i) is safe in the same way: if f(i) is a fallback adjacency there is no strict shortening, otherwise its cost only decreases.

The induced map on indices modulo N has a periodic orbit. Choose one, lift its consecutive indices to x_0<x_1<...<x_q with x_{a+1}=f(x_a), all x_0,...,x_{q−1} distinct modulo N, and x_q=x_0+pN for an integer winding p≥1. Extend periodically x_{a+q}=x_a+pN. No one-vertex orbit is possible since 0<f(i)−i<N, but this is not needed for the counting.

## Winding-aware charge
The q first excluded arcs [x_a,x_{a+1}+1] each have cost >B. Sum their costs exactly. The committed arcs [x_a,x_{a+1}] tile p whole cycles in the lifted coordinate. The radial sum on those committed arcs is p·2π; adding the one extra edge r_{x_{a+1}} for each excluded arc costs at most 2π, because the q endpoints are distinct modulo N. The normal turns on the excluded arcs are t_{x_a+1},...,t_{x_{a+1}}; these tile p full cycles with no overlap, so weighted sum p(1+k)2π. Therefore
    q B < p(2+k)2π+2π .
When p=1 this directly gives q<2π/α, hence q≤ceil(2π/α)−1=Pack. The q distinct vertices of that one complete period give q safe chords covering every radial subarc.

When p≥2, put M=2π/α≥16 and K=ceil(M)−1. Then
    q/p < M (2+k+1/p)/(3+k)
        ≤ M (1−1/(2(3+k)))
        < M (1−1/8)
        ≤ M−2 < M−1 ≤ K .
All strict and integer endpoints are compatible, including M integer. Over the cyclic period of q starts x_a, the sum of their K-step advances x_{a+K}−x_a equals K p N: each elementary orbit step appears exactly K times, counting complete wraps when K≥q. Thus the mean advance is KpN/q>N. Some start has lifted K-step advance >N; in particular there is a first l≤K with x_{a+l}≥x_a+N. Follow its first l−1 safe chords and end the last chord at x_a+N, which is at or before x_{a+l}. By the earlier monotonic cost observation, truncation is safe; if it strictly truncates then the original chord cannot have been a fallback adjacency. The final endpoint equals the initial vertex modulo N. The l≤K distinct chosen vertices give a full once-around coverage. Every original target ray is in one of these committed subarcs; the bad-ray criterion then proves the whole selected graph source is admissible.

Together with the boundary and collinear cases, this proves D₂≤Pack. The equal-radius strict packing (each local target is individually mandatory at its own radial query) gives D₂≥Pack. No claim is made here beyond α≤π/8 or in higher dimensions. Note the winding analysis avoids the possible off-by-one from an arbitrary-start greedy scan; it is not a proof that every starting vertex attains the exact bound.
