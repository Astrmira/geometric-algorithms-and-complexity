# Tree gradient quasiconvex defects: exact-zero check and deterministic FPTAS by capped monotone cost scaling

Complements abstract_integer_gradient_tree_quasiconvex_interval_sublevels_coarea_total_variation_exact_segment_dp_binary_potential_ranges_proof-20261227.md. It addresses arbitrary binary-encoded nonnegative costs on that FIXED tree structural class. The underlying exact DP is pseudo-polynomial in numerical weight/variation; this scaling gives a fully polynomial approximation scheme without expanding binary-sized potential ranges.

## 1. Model and cost caps

Same finite tree/forest of integer potentials, vertex boxes, hard edge difference intervals, actual edge aggregate pair costs with nested interval integer sublevels, and arbitrary actual unary costs. Input cost functions finite nonnegative piecewise-constant or piecewise-affine on integer label/difference domains, finite binary-encoded breakpoints and rational values/slopes. If rational, multiply all costs by common positive denominator (product or lcm of supplied rational coefficient denominators suffices, bit length polynomial in total encoding); on integers true costs then nonnegative integers. Optimization ratios unchanged. Hard domain feasibility exactly tested by tree interval intersections as before; if infeasible, genuinely no feasible potential.

Regard each actual EDGE AGGREGATE cost as one term (its quasiconvex sublevel property given for full aggregate). Each unary term may be kept separately or aggregated; let M be total number of terms so chosen, count every actual cost once. Do NOT round constituents of an edge aggregate separately if only aggregate is known quasiconvex, as that could change its interval-sublevel property. For weights all Boolean defect windows this distinction matters. Compute finite upper bound W_tot on total nonnegative objective over all hard-feasible words by sum of maxima of actual terms on their finite domains. Maxima of piecewise-affine functions attained at integer segment endpoints (choose actual integer domain), so bit-polynomial calculation. If no terms, objective0 trivial.

## 2. Exact zero optimum check

Replace each nonnegative term c by binary cost c^0=0 if c=0, 1 otherwise. This is monotone nondecreasing transform of its values; on edges, every nonempty sublevel remains a nested interval (possibly zero level empty, subtract constant1 if min1). Unary finite segments remain finite; for a piecewise-affine term, the zeros on each segment form either whole segment, at most one integer point, or empty, so binary piecewise-constant representation polynomial, no width expansion.

Run previous exact tree DP on these costs. Numeric max each≤1; each unary's extended variation polynomial in its input segment count, so coarea segment bound and interval sweeps bit-polynomial. If minimum positive-term count0, actual original optimum0 and verified word exact. Conversely if original optimum0, every term individually zero, zero-count DP detects it. Otherwise true feasible optimum OPT≥1 in integer-scaled units. This step avoids invalid relative scaling at zero.

## 3. Capped monotone scaling for arbitrary binary weights

For accuracy rational 0<ε≤1, enumerate powers of2 guesses G=1,2,4,... covering [1,W_tot], i.e. O(1+log W_tot) guesses, at least one satisfying G≤OPT<2G. If W_tot=0 zero solved above. For each G set
K = ε G/M >0,
U = floor(2G/K)+1 = floor(2M/ε)+1.
For every actual term c on its domain define scaled integer cost
c'(value)=min( floor(c(value)/K), U).
All scaled costs nonnegative and capped at U. This transformation monotone nondecreasing in actual c, so each edge's integer sublevel is either the whole hard interval when k≥U or an original sublevel c<K(k+1) for k<U (equivalent to c≤ceil(K(k+1))−1 in integer units), hence nested intervals exactly preserved. A zero-level may be empty; normalize edge by subtracting its true scaled minimum as usual, restore global constants in total scaled objective. Feasible potential domain UNCHANGED; no high-cost region falsely discarded by hard restriction.

Exact representation in finite segments: for piecewise-constant input apply scaling value per segment; for affine input restricted to integer labels, on each original segment values monotone or constant, and capped floor cost changes at most U times. Compute boundary labels where rational linear expression crosses thresholds K j by exact ceil/floor arithmetic, handle sign of slope and endpoint inclusions. Thus at most O(U) constant segments per original piece, bit-polynomial over binary endpoints. Unary variation in scaled units is at most U per monotone piece plus U at boundaries and exterior cap, polynomial O(U·#pieces); if sum several unary terms, variation additive. Total numeric edge caps≤M U and total scaled unary variation polynomial in M,U and input breakpoints. Hence preceding coarea-TV argument gives polynomial-size segment descriptions and exact tree interval-sweep DP in input bit size and 1/ε. No unit iteration over numeric potential ranges, and U independent of binary weight magnitude.

For each guess, solve EXACT minimum total scaled cost over the actual hard-feasible domain, recover actual integer potential (previous backfill), and evaluate its actual original objective directly. Keep best actual objective over all guesses. Every candidate is hard-feasible and actual costs checked; a wrong guess cannot produce a fake infeasibility or a cost better than true optimum.

## 4. Approximation proof with cap, correct guess

Take G≤OPT<2G. Let y* be true optimum, y_G exact scaled optimum from DP. Because each scaled cost ≤c/K,
Σ c'_j(y_G) ≤ Σ c'_j(y*) ≤ OPT/K < 2G/K < U.
The last strict inequality holds by U=floor(2G/K)+1 even if quotient integer. All scaled costs nonnegative integers. Therefore NO chosen term of y_G has value U (or would force total≥U). For every chosen term its floor c/K is uncapped, so original cost c<K(c'+1). Sum over M terms:
F(y_G) < K Σ c'_j(y_G) + K M
 ≤ K Σ c'_j(y*) + εG
 ≤ OPT + εG
 ≤ (1+ε) OPT.
Replacing strict by weak gives conventional guarantee. After reverse cost-denominator scaling, same multiplicative ratio holds. Best actual objective among all guesses no worse. This proof explicitly uses scaled total comparison (not per-term closeness across capped high-cost states, which can fail), and correct guess prevents any selected capped term.

Running time polynomial in original input bit size, number of vertices/cost segments, and 1/ε, including log W_tot guesses. Standard exact rational arithmetic and previous TV/segment backfill, no probabilistic claim. For ε≥1 can choose ε'=1 to satisfy requested ratio or use 0<ε≤1 convention. If M=0 trivial.

## 5. Scope

Deterministic FPTAS for fixed tree interaction/hard graph class with actual EDGE quasiconvex nested integer sublevels and arbitrary supplied finite piecewise-affine unary terms, nonnegative rational costs, finite binary potential bounds. Capping/rounding whole edge functions preserves the structural premise; arbitrary overlapping pair aggregates may violate it before scaling and are not assumed. Exact zero optimum recognition is genuine actual feasibility of all zero costs in this class via DP, not a general signed system solver. Weighted exact path covering-subset identity remains compatible (weak numerical difficulty; approximation here not exact for arbitrary binary weights). No arbitrary graph extension, no generic tree decomposition, no external application.