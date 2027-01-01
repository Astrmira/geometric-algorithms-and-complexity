# Exact radius–occupancy phase law for real ordinary-ball traces on any closed smooth curve of positive reach

## Main theorem

Let X be a single compact connected C² smoothly embedded closed curve (one circle) in Euclidean R^d, d≥2. Its reach is τ>0. Take an arbitrary finite stock P⊂X of n distinct labels. Fix integer 1≤k≤n and relative radius 0<ρ<1. Consider only actual ordinary open balls, respectively actual closed balls, of radius at most ρτ whose exact intersection with P has size k. For the resulting exact-k trace hypergraph, let t_k(P;ρ) be the least number of sample labels hitting every trace (zero if there are no such traces). Let T(n,k,ρ) be the largest possible value of this hitting number over all such curves and stocks, in either open or closed convention.

Set
   λ=arcsin(ρ)/π ∈(0,1/2),
   n=a k+s,  a=floor(n/k)≥1,  0≤s<k.
If s=0 then both open and closed cases have exactly
   T(n,k,ρ)=a.
If s>0 put
   p=ceil(k/s)≥2,       M=a p+1,       θ=(p−1)/M.
Then the exact worst hitting number is
   a     when λ<θ,
   a+1   when λ>θ,
and at λ=θ it is a+1 only for closed balls and s=1, and a in every other case. These upper bounds hold for every such embedded curve and arbitrary stock, without any uniform sampling assumption. All lower bounds are attained by actual finite stocks on a round circle of reach τ (a circle is realizable in R^3 in particular). When θ≥1/2 there is no transition inside the allowed subreach regime.

For the whole radius family 0<R<τ, the exact worst hitting number therefore equals
   ceil(n/k),   k≤2n/3,
   1,           k>2n/3.
The complementary largest safe set (no exact-k trace fully contained) has worst guaranteed size n−T. For example n=16,k=3 has a=5,s=1,p=3, θ=1/8, giving worst hitting 5 below ρ=sin(π/8), 6 above, equality 6 closed / 5 open. Across all subreach radii a safe set of at least ten labels always exists. This is a genuine sharply scoped C5 ordinary-ball trace theorem, not the unrestricted free H(16,3) problem allowing curves/stocks in all space and arbitrarily large or nonlocal spheres.

The geometric reach facts used below are classical and explicitly credited. The new statement is the exact finite cyclic-hitting phase with the given integer remainder threshold, including open/closed critical ties and its physical round-circle witnesses.

## 1. Geometry reduces each actual subreach trace to one short circular interval

Write L for the intrinsic total arclength of the connected closed curve. A standard consequence of Federer normal-tube theory is that every open ball tangent to X at a point along a unit normal (either sign) of radius ≤τ contains no point of X. For a C² curve this implies the curvature norm is at most 1/τ: expanding an arclength parametrization p(t)=p(0)+tT+t²κ_vector/2+o(t²), substitute in the two normal tangent ball squared-distance inequality and let t→0 at a normal in curvature direction. Fenchel's classical total-curvature inequality for a closed regular Euclidean curve gives ∫κ ds≥2π, so
   L≥2π τ.                                               (1)

We use the following primary reach results: Jean-Daniel Boissonnat, André Lieutier, Mathijs Wintraecken, The reach, metric distortion, geodesic convexity and the variation of tangent spaces, J. Applied and Computational Topology 3 (2019), 29–58, DOI https://doi.org/10.1007/s41468-019-00029-8, full https://link.springer.com/article/10.1007/s41468-019-00029-8 ; earlier SoCG 2018 DOI 10.4230/LIPIcs.SoCG.2018.10. Their Theorem 2 / Corollary 2 in §3.1 record the Federer 1959 normal ball fact; their Theorem 1 gives metric distortion for any set of reach τ,
   d_X(x,y) ≤ 2τ arcsin(||x−y||/(2τ))   when ||x−y||<2τ;   (2)
their Proposition 1 §3.2 states that a nonempty intersection of a closed ball of radius strictly less than the reach with a C^{1,1} manifold is a topological ball, including singleton intersection. These geometric inputs are established prior results, not claimed novelties.

For every closed ball of radius R≤ρτ with nonempty intersection with our single closed curve, the intersection is a connected proper arc or point. In particular it cannot be the whole circle by the topological ball fact (also the following length argument). It must have arclength strictly less than L/2: otherwise it contains two points with intrinsic circular separation L/2, while their Euclidean separation is ≤2R≤2ρτ<2τ; (1) and (2) then give the contradiction
   L/2≥πτ > 2τ arcsin(ρ) ≥ d_X(x,y)=L/2.
For a proper arc this observation means the intrinsic shortest path between its endpoints is precisely its arclength. Apply (2) to the endpoints to bound the arc length by 2τ arcsin(ρ). Dividing by (1), the fraction of the whole arclength is at most λ=arcsin(ρ)/π. A singleton has zero arc length and obeys the same assertion.

For an actual nonempty open-ball trace with radius R≤ρτ, first shrink its radius slightly and take a closed ball with the identical finite trace: the maximum included distance is strictly below R and every excluded distance is at least R, so choose a positive intermediate radius R'<R (for included point exactly at center use any sufficiently small positive radius). The preceding bound applied at smaller radius gives a STRICT arc fraction <λ. This justifies the distinct critical equality convention.

Order the stock cyclically on X by parameter labels 0,1,...,n−1. Any exact k-trace of these balls consists of k consecutive labels on the cycle, because the arc is proper and contains all stock points between its first and last labels in the arc direction. When k<n the starting label is unambiguous. Moreover the actual intrinsic arc span from the first to last included label is at most λ L, strictly below it for open balls. We will use precisely this necessary metric condition, not treat arbitrary abstract circular blocks as automatically realizable. The lower construction will supply physical balls.

## 2. Basic combinatorial upper bound and the starting-label map

For any family of cyclic k-consecutive blocks on n labels, a set of ceil(n/k) holes hits all blocks: select cyclic gaps of positive integer lengths summing to n, each at most k (possible with that many holes). A run of entirely non-hole labels then has length at most k−1. This holds even if some cyclic blocks are absent. Consequently if s=0 the upper is a already, and if s>0 the upper is a+1. The case k=n is included in s=0 and immediate; k=1 is also s=0.

Fix henceforth s>0 and suppose a particular exact trace hypergraph requires more than a holes. Let F be its nonempty set of starting labels modulo n (k<n), extend F periodically to integer lifts, and define
   h(i)=min{j∈F in the integer lift : j>i+k−1},  i∈F.
This is the greedy next uncovered start after placing a hole at the final label i+k−1 of the interval beginning at i. It is nondecreasing as a function on the ordered lift, satisfies h(i+n)=h(i)+n, and advances at least k actual label-index steps.

For every i∈F one MUST have
   h^a(i)<i+n.                                           (3)
Indeed if h^a(i)≥i+n, choose the a holes at endpoints of the intervals beginning at i,h(i),...,h^{a−1}(i). For each greedy step the selected endpoint hits every feasible block starting between that current start and the next start h(current) (exclusive): all these starts are ≤current+k−1 by definition of h, and their own endpoints are at least that of current. These a holes would therefore hit every feasible starting label in a full period [i,i+n), hence the entire cyclic family after reduction modulo n. Repeated hole labels modulo n could only help by using fewer than a, so this contradicts the assumed hitting lower. This proves (3); no converse to greedy optimality is needed.

## 3. A periodic orbit of the monotone map gives the sharp metric threshold

Modulo n the map h is a self-map of the finite nonempty set F and hence has a periodic orbit. List the distinct orbit labels in increasing cyclic order as i_0,...,i_{m−1}, extend their integer lifts by i_{j+m}=i_j+n. The restricted map h is a permutation on this orbit and monotone on the lift. It is thus a cyclic shift:
   h(i_j)=i_{j+w}
for one integer w independent of j. To justify this directly, each successive orbit label maps to the next successive orbit image in cyclic order (bijection and monotonicity), so the shift is constant. It is positive and less than m, because h advances at least k≥1 and (3) implies even h(i)<i+n. Using (3) gives a w<m.

Summing the advances in the actual integer label indices gives
   w n = ∑_{j=0}^{m−1} (i_{j+w}−i_j) ≥ m k,
because every advance is at least k. Hence
   a w+1 ≤ m ≤ floor(w n/k) = a w + floor(w s/k).       (4)
In particular w s≥k, so w≥p=ceil(k/s)≥2.

For each orbit block starting at i_j, its endpoint i_j+k−1 lies weakly after i_{j+w−1}. Indeed h(i_j)=i_{j+w} is the first feasible start strictly beyond that endpoint, and every previous orbit label is itself feasible. Thus its physical arclength span includes all the w−1 successive orbit-start gaps beginning there. Let α_j>0 be the normalized intrinsic arclength gaps between i_j and i_{j+1}, cyclically, so ∑ α_j=1. For each feasible orbit block the metric bound from §1 implies
   α_j+...+α_{j+w−2} ≤ λ
(strictly for open balls). Sum over all m orbit positions; each of the m gaps occurs exactly w−1 times. Consequently
   λ ≥ (w−1)/m,                                         (5)
strictly for open balls.

We now minimize the possible ratio in (5) under (4) and w≥p. For w=p, by p=ceil(k/s) one has p s/k≥1 but p s/k<1+s/k<2. Thus (4) forces m=a p+1=M (when p s/k=1 the same exact conclusion holds). For w≥p+1, use m≤w(a+s/k) to get
   (w−1)/m ≥ (1−1/w)/(a+s/k) ≥ [p/(p+1)]/(a+s/k).
This last bound is strictly greater than (p−1)/(a p+1). To check, s/k<1/(p−1) by minimality of p, so
   (p+1)(p−1)(a+s/k) < a(p²−1)+(p+1)
                          = a p² + p+1−a.
The latter is ≤a p²+p=p(a p+1), since a≥1. This gives the required strict inequality after dividing positive factors. It follows that every forcing family satisfies
   λ ≥ (p−1)/(a p+1)=θ,                                (6)
with ratio equality possible only along an orbit with w=p and m=M. In open convention the inequality is strict. This proves the asserted radius lower for the extra hole.

It remains to sharpen the closed equality case. Suppose λ=θ and the forcing family exists. By the strict bound for w>p its orbit has w=p, m=M, and summation in (5) has total equality. In particular every orbit feasible block's full physical arclength span equals the span to its penultimate orbit point i_{j+p−1}; otherwise at least one strictly positive extra gap contributes and the sum bound is violated. Since all n labels are distinct, every gap of consecutive actual labels has strictly positive arclength. Therefore the endpoints must coincide exactly as integer indices:
   i_j+k−1 = i_{j+p−1}   for all orbit j.
Summation yields
   M(k−1)=(p−1)n.
But the difference is
   (a p+1)(k−1)−(p−1)(a k+s)
     = a(k−p)+k−1−(p−1)s.
Both terms on the right are nonnegative integers: p≤k since s≥1, and (p−1)s<k ⇒(p−1)s≤k−1. Thus equality requires k=p, then (k−1)s=k−1, giving s=1 (k≥2 here). This proves the closed equality necessity. In all other cases at λ=θ the extra hole is impossible. No probability or genericity was used.

## 4. Physical lower constructions

All lower constructions are stocks on a Euclidean circle of radius τ, hence reach τ. An arc of angular half-length α∈(0,π/2) centered at angle direction e is cut out exactly by the ordinary ball of center τ cos(α)e and radius τ sin(α): for a circle point τ u the squared-distance inequality reduces to u·e≥cos α (strict for open ball), because cos α>0. Thus every consecutive block whose angular span fraction is strictly less than λ<1/2 is realized as an exact k-trace by a radius strictly less than ρτ: choose the arc endpoints just outside its first and last labels, within the neighboring positive gaps and still of span fraction <λ, centering at the midpoint angle. Empty included span for k=1 is handled by a tiny centered arc. At equality span λ, the closed ball whose angular endpoints equal precisely the first and last labels is valid at radius ρτ (all other labels excluded because gaps are positive). These are actual ordinary spherical balls even when the circle is embedded in R^3 or higher.

### Always achieve at least a holes
For any n,k with n=a k+s, place a groups of k distinct labels each in its own sufficiently tiny disjoint angular neighborhood on the circle, with any s leftover labels separated from all those groups (e.g. in a gap between neighborhoods). Each group has arc span <λ and can be isolated by its own open or closed ordinary ball of allowed radius. These a exact traces are disjoint in labels, so hitting number is at least a. This includes a=1, k=n (all in one small arc), n=1,k=1, and k=1 generally by singleton groups. When s=0 this matches the basic upper, proving that case.

### Achieve a+1 when s>0 and λ>θ
Let M=a p+1 as before, and choose M special starting indices in the n cyclic labels, spaced by balanced integer gaps:
   b_j=floor(j n/M),   j=0,...,M−1,
extend periodically by b_{j+M}=b_j+n. They are distinct because M≤n (p≤k and s≥1).

For every j, the difference b_{j+p}−b_j is either floor(p n/M) or ceil(p n/M); it is at least k because p(a k+s)≥k(a p+1) is equivalent to p s≥k. Likewise b_{j+p−1}−b_j is at most k−1: indeed
   (k−1)M−(p−1)n = a(k−p)+k−1−(p−1)s ≥0
as above, so ceil((p−1)n/M)≤k−1. These claims also hold across the cyclic wrap by the floor formula on all integer j.

Prescribe the M k-blocks starting at these special indices. Any single selected label (hole) belongs to at most p such blocks, because the start indices of blocks containing it lie in one k-label consecutive window of start indices; p+1 special starts in that window would have difference at least k between first and last (the p-gap inequality), impossible within length k−1. Hence a holes can hit at most a p<M of our prescribed blocks. These blocks force a+1 holes.

Now place the M special starting labels equally spaced in angular position on the round circle, with angles 2π j/M, and between b_j and b_{j+1} place all the nonspecial labels in their prescribed index order within a very small angular interval immediately after angle of b_j. All gaps remain strictly positive. The endpoint label b_j+k−1 lies between b_{j+p−1} (inclusive) and b_{j+p} (exclusive), by the balanced gap inequalities. Its angular span from b_j is therefore at most (p−1)/M times full circumference plus an arbitrarily small positive angular fraction. Since λ>θ=(p−1)/M, choose all tiny neighborhoods so every prescribed block span is strictly below λ. Each block is then physically realized by its own strict-radius ordinary ball as just proved. We thus have a stock whose actual trace family includes these M required blocks and forces a+1 holes. Any extra traces cannot reduce the hitting number; the universal upper a+1 still applies. This proves sharpness.

### Achieve a+1 at λ=θ in the only possible closed case s=1
When s=1, p=k and M=a k+1=n. Use the n labels equally spaced around the circle. Every k-consecutive block's angular span fraction is exactly (k−1)/n=θ. Each is an exact closed-ball trace of radius τ sin(πθ)=ρτ by the angular endpoint argument. Since the family includes all cyclic k-blocks, any hitting set has at least ceil(n/k)=a+1 labels: if it has h holes, the cyclic index gaps between holes are at most k for full coverage and sum to n, forcing h≥ceil(n/k). This lower saturates the upper. Open balls cannot include arc endpoints at the allowed equality, in line with the strict necessity proof. If θ≥1/2 this equality radius would not lie in the stipulated ρ<1 and is simply outside scope.

Together the three constructions establish every branch of the exact formula, for distinct actual stocks and ordinary balls, all radii strictly below τ because ρ<1.

## 5. Whole subreach family and the 2/3 phase
Let balls range over arbitrary radii strictly below τ. For every finite collection any maximum relative radius occurring is <1; if the trace family needed more than a holes, choose one witness per finitely many trace sets and take the maximum radius fraction ρ<1. The fixed-radius theorem therefore governs it (there is no infinite-radius limiting loophole). Conversely whenever θ<1/2, choose some λ∈(θ,1/2) and obtain the a+1 lower above.

For s>0 and a≥2, θ=(p−1)/(a p+1)<1/2 automatically. For a=1 (k>n/2), θ=(p−1)/(p+1)<1/2 iff p=2, i.e. s=n−k≥k/2 or k≤2n/3. If k>2n/3, even the entire subreach family has hitting number at most a=1 (and a clustered stock gives one actual trace). All s=0 cases were exact already, with k=n giving one. This proves the stated higher-occupancy phase and the safe-subset interpretation. The simple earlier three-cluster witness for n/2<k≤2n/3 is also a special case of the balanced-start construction with a=1,p=2,M=3.

## 6. Independent finite combinatorial replay
The companion verify.js exhaustively checks every nonempty cyclic starting-label subset for all nondivisible (n,k) with 2≤n≤16. It computes a-hole coverability independently by covering masks and downward subset closure; for every forcing family it checks the greedy inequality, every periodic orbit's winding and threshold inequalities, the exact ratio-equality endpoint condition, and the balanced-index construction's forcing count and gap inequalities. See expected.json. This is an independent finite integer control of the key combinatorial lemma, not a replacement for the analytic all-n proof or physical circle-ball construction. No numerical geometry is extrapolated. The threshold proof and witnessed lower remain exact continuum and finite-sample arguments.

## Boundary and relation to C5
This is a genuine complete extremal answer for restricted real ordinary-ball traces on any single smooth closed curve with subreach radius. The reach input's connected-arc property is classical (BLW Proposition 1); our sharp integer hitting-law concerns finite arbitrary stocks and explicit radius fraction. It does not imply any unrestricted concentric-circle or arbitrary-manifold safe-set result when radii may exceed reach, nor apply to unions of disconnected curves without further combination. In particular a free 16-point stock in R^3 need not lie on a single curve of reach exceeding the relevant ball radii: large/nonlocal centers are precisely excluded. Thus no free H(16,3) closure is claimed.
