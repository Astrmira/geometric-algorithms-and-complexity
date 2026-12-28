# Residual thin-forest acquisition for exact Euler parity repair

This is a new conditional acquisition mechanism for the previous interior-ordinary-graph parity repair. Instead of assuming a good integral unconstrained starting flow or guessing an interior spanning forest, find a measured fractional forest with actual bidirectional demand routes in the unconstrained residual network, and round to a thin actual spanning forest using negative exponential correlation and weighted cut counting. An exact ordinary bounded network solve then makes that forest interior, after which deterministic Euler parity repair gives a genuine old-menu witness. No universally feasible routing LP, small residual rank, thinness relative to arbitrary capacities, or native B2 claim.

Input is the verified complete-coin bounded count query with actual ordinary/doubled directed incidence columns and all affine offsets/dependency coordinates included. Use the physical-flow convention of the prior parity repair: ordinary capacities U_e, doubled capacities even 2S_e, required doubled flows even, genuine prescribed divergence d. Lower bounds already shifted exactly at count level. All actual capacities and directions retained. Full physical graph may have multiple components. The ordinary graph comprises all positive-capacity ordinary edges, undirected only for forest connectivity. A chosen interior edge must have ordinary capacity at least two.

## 1. Exact directed cut characterization of a possible interior forest

Solve ordinary capacitated flow ignoring only doubled-edge evenness, obtaining an integral feasible physical flow F0 by network TU. If impossible, exact original query NO. For each actual directed arc e of full graph, form its actual unconstrained residual arcs forward capacity U_e−F0_e and reverse capacity F0_e (using physical even cap on doubled edges), both nonnegative.

Let S be any selected set of distinct eligible ordinary edges, in particular a spanning forest of the ordinary graph (one tree per component). Want some genuine integral unconstrained flow F' with every e∈S strictly interior, 1≤F'_e≤U_e−1. Other original bounds are unchanged. The exact feasibility criterion is

    |S ∩ δ(X)| ≤ c_res^+(X)       for every vertex subset X,       (1)

where c_res^+(X) is total residual directed capacity leaving X in the actual full network from F0. Here δ(X) is the actual unoriented cut, counting each original edge once even if residual directions both exist.

Proof: general lower/upper bounded transshipment with divergence d and balanced total has cut constraints

    d(X) ≤ Σ_out(X) U'_e − Σ_in(X) l'_e

for every X. Necessity is direct divergence sum; sufficiency follows by subtracting lower-bound flow l', then using ordinary maxflow with super-source/sink and residual nonnegative capacities U'−l'. Integral target and bounds yield integral feasible solution. This is the ordinary directed Hoffman cut theorem with a direct flow interpretation. In our tightened system l'_e=1 and U'_e=U_e−1 on S, else l'=0 and U'=U. Each selected crossing edge subtracts exactly one from the right side: upper reduction if outward, lower increase if inward. Using actual B F0=d, original untightened directional slack is

    Σ_out U_e − d(X)
       = Σ_out(U_e−F0_e) + Σ_in F0_e
       = c_res^+(X).

Thus the tightened cut constraints are precisely (1), including both directions by complement. Since U_e≥2 on S, lower≤upper. This proves the exact equivalence (not an approximate thinness notion). No parity condition on F' is imposed yet.

One can check a concrete candidate S by ordinary bounded network feasibility rather than enumerate cuts.

## 2. Fractional forest and actual directed multicommodity acquisition LP

Let G_ord be the full positive-capacity ordinary graph, possibly disconnected, and G_elig its ordinary edges with capacity≥2. If G_elig does not span the connectivity of G_ord, the present spanning-forest certificate is unavailable (other Euler interior repairs may still work). Otherwise take a fractional point z in the graphic matroid base polytope of spanning forests of G_elig, one spanning tree on each G_ord component. Thus z is a convex combination of actual such forests, 0≤z_e≤1, and on every within-component nontrivial cut z(δX)≥1. Isolated components contribute no forest edges. This is a standard integral graphic base polytope, polynomial separation/optimization by the rank/greedy theorem; a rational z admits a polynomial-size rational convex decomposition into trees via ordinary optimization/separation constructive polyhedral decomposition. This standard matroid machinery is used as known, not a new polytope theorem.

Choose integer L=64 ceil(log_2(n+1)), where n is the actual number of graph vertices, n≥2 (trivial smaller cases direct). In the actual residual directed network of F0, require for EVERY eligible ordinary edge {u,v} two independent nonnegative commodities: L z_e units from u to v, and L z_e units from v to u, sharing total residual directed capacities. Include exact conservation at actual vertices for each commodity. This is an explicit rational LP combined with z's graphic base polytope. Its size polynomial in actual graph and binary capacity lengths, with a polynomial number of commodity variables and linear constraints plus a polynomial-separable base polytope. Cycles in routed commodities may be removed but are harmless. No assumption that such routing is generally feasible.

For any global vertex cut X and each eligible edge e crossing it, exactly one of its two demand directions has source inside and sink outside. Its net outgoing residual flow is Lz_e, so its total outgoing arcs contribute at least Lz_e. All commodities share actual residual capacities. Thus every global cut satisfies

    c_res^+(X) ≥ L z(δ(X)).                                     (2)

This remains true when the residual graph contains doubled edges and many ordinary components; routes can use any available residual arcs because this stage ignores evenness. It is precisely an actual directional-cut capacity bound, not an average over undirected residual cuts. Complement gives the corresponding inward bound as well. If the LP fails, only this sufficient acquisition mechanism fails, not proof no original solution.

## 3. Swap rounding and exact weighted cut count

We show a polynomial randomized procedure finds a genuine forest S such that on every global cut |S∩δX|≤L z(δX) with high probability. We work with distinct actual edge identities. Standard swap rounding may be implemented directly from a convex decomposition of z into graphic bases: merge two weighted bases via symmetric basis exchanges until identical, then combine their weights. For distinct bases A,B, choose e∈A\B and f∈B\A such that both A−e+f and B−f+e are bases (matroid symmetric exchange; for graphic bases can find by trying candidate edges). With probabilities inversely arranged to their weights, modify one or the other so that the EXPECTED fractional vector remains unchanged. More explicitly weights a,b: modify A with probability b/(a+b), giving displacement a(1_f−1_e); modify B with probability a/(a+b), giving displacement b(1_e−1_f). Both reduce symmetric difference. Iterate, number exchanges polynomial in decomposition size and graph rank. Rational probabilities can be sampled exactly in expected polynomial bits; a high-probability truncation of these finite sampling steps is also possible.

For any fixed edge subset D and θ>0, consider

    Φ_D(z)=∏_{e∈D}(1+(exp θ−1) z_e).

Along any opposite-coordinate exchange line, this function is linear if at most one changed coordinate lies in D, and concave quadratic if both lie in D (negative product coefficient, other factors nonnegative). Therefore conditional expectation after one mean-preserving swap step is at most the old value. At final incidence vector 1_S, Φ_D=e^(θ |S∩D|). Thus

    E exp(θ|S∩D|) ≤ Φ_D(z) ≤ exp((exp θ−1) z(D)).

This is exactly the needed negative exponential moment property; no claim of stronger full distributional independence. With μ=z(D)>0 and θ=ln L, Markov implies

    Pr[|S∩D|>L μ] ≤ exp(−μ[L ln L−L+1])
                    ≤ exp(−L(ln L−1) μ).

We use it only on actual cuts within each nontrivial ordinary connected component, where μ≥1.

Elementary weighted cut counting: in a component with n_c vertices and nonnegative edge weights z such that every nontrivial cut has weight≥1, the number of oriented vertex subsets with cut weight≤a is at most n_c^(8a) for integer a≥1. If n_c≤4a, trivial 2^n_c ≤ n_c^(4a). Otherwise fix such a cut and repeatedly contract a random edge with probability proportional to its actual current weight until 4a supervertices remain. While k>4a vertices, every nontrivial contracted cut still has weight≥1, so total nonloop edge weight≥k/2 by summing degrees. Conditioned on target cut survival, its crossing weight still ≤a, hence crossing contraction probability≤2a/k<1/2. Using ln(1−x)≥−2x for 0≤x≤1/2, survival probability at least exp(−4a Σ_{k>4a}1/k)≥n_c^(−4a). At the end choose a uniformly random labeled subset of remaining supervertices. A surviving specified oriented cut is produced with probability at least2^(−4a)≥n_c^(−4a). Distinct output cuts are distinct events; each original bounded cut appears with probability≥n_c^(−8a). Sum probabilities≤1 proves the count. This proof handles rational weights and parallel contractions, discarding loops; zero weights ignored. It counts within-component subsets, not exponentially many irrelevant choices of whole zero-cut components globally.

For a component cut with j≤μ<j+1, integer j≥1, there are at most n^(8(j+1)) such cuts by the above (use n≥n_c). L≥64 ln n and ln L−1≥1 for n≥2, so each violation probability≤n^(−64j). Thus failure probability within that component is at most

    Σ_{j≥1} n^(8(j+1)−64j) = n^(-48)/(1−n^(-56)).

There are at most n components. Union bound gives total <1/4 (in fact much smaller). On success, for every GLOBAL vertex cut X, its intersection with each ordinary component either is trivial and both forest/z crossing masses zero, or satisfies the thin bound. Summing over components proves |S∩δX|≤L z(δX), even though whole components may be arranged in exponentially many ways. This is the necessary interpretation for disconnected ordinary graphs.

By (2), the rounded forest then meets (1) for every actual global cut. Thus the ordinary bounded flow with S tightened interior is feasible and integral. We do not need to verify all cuts or the rounding inequality explicitly: simply solve this exact bounded flow for each sampled S. If it succeeds, verify the actual integral F' and interior forest. If it fails, resample using the same feasible z (or report UNKNOWN after a chosen cap). With the success bound above, constant trials suffice for a high-probability successful interior acquisition on any input satisfying the routing LP premise. No false successful certificate, since final flow verified.

## 4. Exact parity decision after the forest step

The acquired F' has ordinary interior graph containing a spanning tree of every full ordinary component, hence same component partition. By the previous Euler repair theorem, compute odd doubled edge set O and odd boundary T. If a full ordinary component has odd T, original query infeasible by necessary modulo-2 divergence congruence; this is exact NO independent of interior acquisition. Otherwise join T in the ordinary interior forest or graph by an actual subset of its edges, combine with O to an even-degree graph and Euler-orient it. Unit corrections along tour-oriented edges are all genuinely capacity-feasible (doubled odd count strictly inside even bounds, ordinary interior both directions slack). Exact divergence preserved, all doubled flows become even, reconstruct original counts and complete-coin Boolean evaluations. Verify every original query equation. No hidden comparator or parity-violating accepted output.

If ordinary unconstrained flow infeasible, original query NO as usual. If eligible graph, fractional routing LP or rounded forest acquisition fails, this conditional backend may be unavailable; failure alone not original NO. If routing LP feasible, the randomized acquisition succeeds with measured high probability and then the above necessary/sufficient full interior test decides exact parity feasibility. All arithmetic polynomial in binary capacity bit size; the only unit operations are forest edges and final Euler corrections, not capacity expansions. This is not generic bounded-time parity-flow tractability because the routing premise is substantive.

## 5. Strict actual supplied simplex control beyond initial interior condition

Take even n≥6, ordinary graph the directed cycle on n vertices, consistently oriented around cycle, each ordinary physical capacity U≥L(n−1). Doubled graph the complement of that undirected cycle, orient its distinct arcs arbitrarily (e.g. increasing index), each doubled physical capacity2. Use actual simplex chart with complete-coin groups for ordinary capacities U and singleton doubled count capacity1, integer potential restrictions of their represented actual directions, zero-offset target as before. Union connected and explicit representation polynomial in n and log U.

Take actual unconstrained F0 ordinary flows0, all doubled physical flows1, target its genuine divergence. Every doubled edge initially odd, and its undirected graph has degree n−3 odd at every vertex because n even. Thus T is the entire vertex set while the ordinary interior graph J at F0 is empty: the previous direct one-step interior test fails. Full ordinary component parity is even, so no genuine NO conclusion. The fractional cycle forest z_e=(n−1)/n on every ordinary edge is the average of its n spanning trees (each deleting one edge). For each ordinary edge, route Lz_e forward along that edge and Lz_e in reverse demand direction around the other n−1 directed cycle edges. Together these two actual routes traverse each ordinary residual arc exactly once with amount Lz_e. Summing all demands gives each residual ordinary arc load LΣ_e z_e=L(n−1)≤U, feasible since F0 ordinary0 and forward residual U. No doubled residual capacity needed. Thus the actual acquisition LP has the stated rational feasible witness.

Every rounded tree of that cycle is eligible. The tightened ordinary-network flow can be realized simply by adding one unit of directed circulation on the whole ordinary cycle to F0 (original divergence unchanged), now every ordinary edge interior when U≥2. The deterministic Euler parity repair then yields an exact query answer. This illustrates an acquisition property even when the chosen initial F0 has no ordinary interior edges and all vertices need odd repairs; it is a mathematical supplied-chart control, not a hard instance or arbitrary solver lower. Large capacities are binary encoded and no expansion by U is required.

No universal routing margin, graphic-source representation, physical high-girth inventory, fixed-gap inference or general NP inclusion is claimed. The useful new combination is actual directed residual cut tightening, graphic fractional base rounding with weighted cut counting, and exact Euler parity reconstruction.
