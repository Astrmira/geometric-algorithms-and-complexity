# Sharper logarithmic lower for the nonelliptic C³ oval repertoire

## Result

Under the exact assumptions and free-SPD scope of c4_positive_curvature_oval_power_final/proof.md, for a **nonelliptic** positively curved C³ oval with comparable arclength density,

    E(P_n) ≥ c n^(6/5) (log log n)/(log n)

with probability tending to one, for n sufficiently large. For every fixed real u>0 this yields the corresponding u-th moment lower order c_u[n^(6/5) log log n/log n]^u. The universal upper O(n^(6/5)) in the base theorem is unchanged. This strengthens its Ω(n^(6/5)/log n) lower by a log-log factor, not a full logarithmic closure. The power 6/5 and all moment powers are unchanged. Ellipses retain their stronger exact Θ(n^(6/5)) lower from the circle model.

The improvement is an exact degree-tail estimate for the sublevel graph near a nonelliptic full-rank pair, followed by a sharper two-stage Bernoulli exposure. It does not assume the active strip occupancies are independent across different Q.

## 1. Setup and a slightly larger derivative rectangle

Retain base theorem §§5–8: at the selected macro-pair all three ranks are nonzero. On a small *larger* separated arclength rectangle I^+×J^+ the uniform derivative alternatives hold for every normalized PSD Q in the compact trace-one domain. Either |F_Q| uniformly bounded below (empty small strip), or one first partial uniformly bounded away from zero, and for each coordinate independently either its first or second partial uniformly bounded away from zero. The relevant derivative sign is fixed on that rectangle; all first and second partials bounded above uniformly. Choose actual closed stock subarcs I⊂int I^+, J⊂int J^+ with a fixed positive margin. Their grid cell centers have spacing h=n^(-6/5), and M=h^-1 denotes the scale. Sublevel graph edges satisfy |F_Q(p_i,q_j)|≤C h, where C is the fixed enlarged net tolerance.

If both first derivatives are bounded below then both vertex degrees are O(1) and the following bound is trivial. Otherwise suppose, by swapping coordinates if necessary, |F_q|≥c>0 and |F_pp|≥c>0 throughout I^+×J^+, with fixed signs. This is the strong q-direction and weak p-direction case. By the base theorem each p-row has degree O(1), each q-column degree O(√M), total edges O(M). Here we prove the sharper tail

    #{q-columns with degree≥D} ≤ C M/D²,  D≥1,

uniformly for all Q under that case. (If D exceeds the maximum degree, the count is zero.)

## 2. Implicit-root derivative tail

Write F=F_Q in local arclength coordinates. Let a q-column have degree≥D. For D above a fixed constant, the p-sublevel |F(p,q)|≤C h is a union of at most two intervals because F_pp has fixed sign; one component contains at least D/2 grid centers and hence two extremal such centers separated by ≥c' D h. By the mean-value theorem between these two, there exists p_* within this component with

    |F(p_*,q)|≤C h,  |F_p(p_*,q)|≤C'/D.

Because q is in the interior subarc J with a fixed margin and F_q has fixed sign and magnitude≥c on the larger rectangle, for sufficiently small h we may move q by at most C''h to the unique zero q_*=g(p_*) in J^+. This follows directly by monotonicity and intermediate values in a q-neighborhood of width O(h); the fixed margin ensures it lies within J^+. Uniform bounded second derivatives imply

    |F_p(p_*,g(p_*))|≤C'/D+O(h)≤C'''/D,

using the already known D≤C√M (so h≤C/D). The implicit function g exists locally, with

    g'(p)=−F_p(p,g(p))/F_q(p,g(p)),
    g''(p)=−[F_pp+2F_pq g'+F_qq(g')²]/F_q

where all derivatives are evaluated on the root graph. In particular |g'(p_*)|≤C_1/D.

We need this derivative condition to control the total number of possible q-values, not just the length of the original sublevel inside each row. On the enlarged interval I^+ the root graph domain is the set of p for which the two endpoint values F(p,inf J^+), F(p,sup J^+) straddle zero, with strict inequalities to keep the root in the open J^+. Since each of these endpoint functions of p has second derivative of fixed nonzero sign, each of its positive or negative sign sets is a union of at most two intervals (with endpoints handled by strictness). Their intersection is therefore a union of at most a fixed number of intervals (e.g. four). On each, monotonicity in q gives one uniquely defined C² implicit graph (the larger rectangle may be chosen closed for evaluation at its endpoints).

Choose η>0 so small that the two terms 2F_pq g'+F_qq(g')² have magnitude at most half the lower bound on |F_pp| wherever |g'|≤η. With the uniform upper/lower bounds on F_q, the derivative g'' then has fixed sign and magnitude≥c_1>0 on this small-derivative band. The sign is the same throughout each graph component (in fact throughout the rectangle) because the signs of F_pp and F_q are fixed. For D sufficiently large that C_1/D<η, the set

    {p in a root component: |g'(p)|≤C_1/D}

is an interval (possibly empty or an endpoint-truncated interval). To justify this, the continuous differentiable g' crosses every level inside [−η,η] strictly in the same direction: its derivative g'' is bounded away from zero with fixed sign there. Two separated portions of the narrower band would require a crossing of one of its boundary levels in the opposite direction, impossible by this derivative condition and continuity. Equivalently apply the mean-value theorem within the connected component of the band and note that neither a downward crossing of its upper threshold nor an upward crossing of its lower threshold (for the increasing case) can occur. On this interval, derivative variation ≤2C_1/D and |g''|≥c_1 give length O(1/D). Its image under g has length O(1/D²) because |g'|≤C_1/D. This holds regardless of whether interval endpoints are attained.

Thus every q-column of degree≥D must lie within O(h) of the union of at most a fixed number of q-intervals, each of length O(D^-2), obtained from these small-slope images. The q-grid spacing h bounds their total number by O(1+M/D²). Since a degree above the previous C√M maximum is impossible, for relevant D this is O(M/D²), after increasing constants. For bounded small D the trivial O(M) count implies the same bound. This proves the degree-tail estimate uniformly, including root arcs that approach the enlarged rectangle boundary. If the other coordinate has the first derivative bound instead, interchange sides.

## 3. Sharper two-stage active exposure for every Q-net graph

Use exactly the base theorem's independent Poisson active medians, p_v≤C M^-1/2 for every candidate cell in either arc. For a deterministic Q-net graph choose its low-degree side with degree≤C and high side with degree≤C√M. Let d_v be deterministic degrees of high-side vertices. Besides Σ d_v≤C M, §2 supplies the tail # {d_v≥D}≤C M/D².

Split high-side vertices at d_*=M^(1/3). For d_v>d_* there are O(M^(1/3)) possible vertices. Their number of actives has expected value O(M^(−1/6)); indicators are independent. For a fixed integer l, the probability ≥l active ones is at most (e µ/l)^l (union bound over l distinct active indices, or standard Bernoulli Chernoff). Choosing l large enough, e.g. depending only on a target K, gives O(M^(−K)). Their total active degree contribution is therefore O_K(√M) except with that probability (each degree≤C√M).

For the low-degree portion of the high side, the independent summands X_v=d_v B_v/M^(1/3) are in [0,1]. Their total expectation ≤ p_max Σd_v/M^(1/3) = O(M^(1/6)). The elementary mgf bound E e^X≤1+(e−1)E X for X∈[0,1] implies by independence that the probability ΣX_v>C M^(1/6) is at most exp(−c M^(1/6)) for suitably large fixed C. Thus their active degree contribution is O(√M) with this exponentially small failure probability.

Together, the total degree S incident to active high-side vertices is O_K(√M), except with O(M^(−K)) failure, uniformly over a fixed Q graph. Expose these actives first; the set of low-side vertices adjacent to at least one active high-side vertex has cardinality≤S. Conditional on this exposed set, their own actives remain independent Bernoulli, expected count O_K(1). The same Chernoff estimate for any L gives probability count≥L at most (e C_K/L)^L. For L=C'_K log M/log log M (integer ceil, M large), L log(L/(e C_K))≥(C'_K/2)log M eventually, so the failure probability is O(M^(−K)) by choosing C'_K large. Each active low-side vertex contributes only O(1) edges. Thus total edges with both endpoints active is O_K(log M/log log M) outside O(M^(−K)) probability.

The derivative/degree bounds apply uniformly to all graph levels |F_Q|≤C_1 h with the fixed enlarged tolerance of the base theorem. Use the same deterministic O(M²) h-net of trace-normalized PSD Q's and union-bound these two-stage failures with K>3. With probability tending to one all net graphs have O(log M/log log M) active edges. Every actual SPD shape selecting a rare cross pair contributes an edge to some such nearby net graph, by the base theorem's cell-center and matrix-net perturbation bound. Meanwhile the cross-pair demand count is Ω(M) with probability tending to one (each arc has Θ(√M) active cells). Therefore every covering repertoire needs at least

    Ω(M/(log M/log log M)) = Ω(n^(6/5) log log n/log n)

shapes in the Poisson stock. The same inclusion-monotone coupling from Poisson n/2 to fixed n transfers the result, including high probability. The moment lower follows immediately.

This argument sharpens the uniform capacity of a single shape but does not yet prove an optimal matching upper. Rare high-multiplicity strip intersections may be genuinely usable for covering nonelliptic pairs; closing the remaining logarithmic gap is a separate problem.
