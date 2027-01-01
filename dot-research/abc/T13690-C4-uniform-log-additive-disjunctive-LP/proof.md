# Uniform finite disjunctive LP certification of log-additive equations

## Exact branch rule

Let a and b_1,...,b_k be affine real-valued log forms, k≥2, and suppose a=LSE(b):=ln(Σ_i exp b_i). For every vector of positive integers p_i with Σ_i p_i=q, the closed halfspaces

    a − b_i ≤ ln(q/p_i),  i=1,...,k

cover the exact equation. Indeed, if every exp b_i < (p_i/q) exp a, summing contradicts the equality. Ties satisfy at least one closed child. The LP branch bound replaces ln(q/p_i) by any rigorously computed rational upper bound. This enlarges the child and preserves coverage. The rule does not require any term order, bounded log coordinates, or a physical lower bound on individual terms.

A floating LP solution that violates the equality on its upper side can choose p_i near its computed softmax probabilities; this only selects which mathematically valid cover to use. Exact coefficients, rational upper constants, explicit child coverage, and independently reconstructed dual/Farkas supports, not the floating search or a heuristic stopping condition, establish any final certificate.

## Global uniform upper approximation

Fix an integer q>k and include the conjunction of the disjunctions for **every** positive integer vector p with Σp=q. All arguments b can be unbounded. Let s_i=exp b_i/Σ exp b_j; each s_i>0. Set p_i initially to ceil((q−k)s_i), positive integers. Their sum is ≤(q−k)+k=q. Distribute any remainder arbitrarily to make the sum q. Then p_i/q≥(1−k/q)s_i for every i. For the selected disjunction there is an i with exp a ≤ (q/p_i) exp b_i, so

    exp a / Σ_j exp b_j ≤ 1/(1−k/q).

Thus the conjunction implies 0≤max(0,a−LSE(b))≤−ln(1−k/q). Adding upward rational log-constant error at most η uniformly enlarges this deviation bound by η. No bound on the magnitudes of b or their differences was used.

## Global uniform lower approximation

For every nonnegative integer vector p of sum q, let w_i=p_i/q and use the weighted AM–GM halfspace

    a ≥ Σ_i w_i b_i + H(w),   H(w)=−Σ_{w_i>0} w_i ln w_i.

The exact equation satisfies all these halfspaces. For a given softmax s choose m of maximum s_i, set p_i=floor(qs_i) for i≠m, and p_m=q−Σ_{i≠m}p_i. The identity LSE(b)−Σ w_i b_i−H(w)=D(w||s) holds with zero weights omitted. For i≠m, w_i≤s_i so those divergence summands are nonpositive. Also s_m≥1/k and w_m≤s_m+(k−1)/q. Consequently

    D(w||s) ≤ w_m ln(w_m/s_m) ≤ ln(1+k(k−1)/q).

Hence the complete lower tangent family implies max(0,LSE(b)−a)≤ln(1+k(k−1)/q), or that bound plus η if using entropy constants decreased by at most η. Again this estimate is uniform in the unbounded log domain. It is not a claim that a sparse adaptive family reaches the bound.

## Finite exact infeasibility theorem

Consider finitely many such log-additive equations, together with a finite system of rational closed affine inequalities in the log variables. Let D denote that linear domain, including any rational objective cap to be excluded. Assume there is δ>0 such that every x∈D violates at least one log-additive equation by |a−LSE(b)|>δ. Empty D is allowed. Choose q per arity and η sufficiently small that both aforementioned approximation errors plus η are <δ. Add every rational lower halfspace and every rational-rounded upper disjunction. No point in D can satisfy them all. Distribute the finitely many disjunctions: every choice of one child from each disjunction is an infeasible rational linear system. Farkas' lemma over the rationals provides a nonnegative rational dual certificate of every such infeasibility; it is enough to encode a finite branching tree with these covers and independently check all its leaves. Every branch covers all exact solutions that reached its parent. This proves existence of a **finite exact certificate for uniform-residual infeasibility**, not a polynomial-size bound, nor guaranteed termination of an arbitrary adaptive branching routine.

If D is compact and contains no simultaneous exact solution, continuity of the maximum absolute residual and attainment of its positive minimum yield the hypothesis. For unbounded D, mere exact infeasibility does not imply a uniform gap. For example, impose x≥0 and the single equation 0=ln(1+e^{−x}); it has no exact real solution but its residual tends to zero. Therefore this theorem cannot be used to claim finite certification of every infeasible unbounded physical log-minor chart.

All upper constants can be enclosed by rational interval arithmetic on ln(q/p_i), and each lower entropy constant by sums of rational log brackets. For example, the atanh series for u=(r−1)/(r+1), 1≤r≤2, yields lower partial sums 2Σ_{j<N}u^{2j+1}/(2j+1) and upper tail at most 2u^{2N+1}/((2N+1)(1−u²)). Reduce positive rational arguments by exact powers of two. Increasing N attains any prescribed η. Rational Farkas leaves can be verified by exact coefficient cancellation and strictly contradictory scalar right side.

## Scope

This standalone result supplies a general log-space LP certification method for positive additive physical identities, including C4 interval gaps and Plücker/flag equations. It is not itself a tighter global G bound. The separate C4 search may use only the actual branch rule, and any claimed threshold still requires an explicit complete tree and exact certificates.
