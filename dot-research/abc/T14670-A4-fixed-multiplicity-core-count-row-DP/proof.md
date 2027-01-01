# Polynomial exact peripheral completion count at fixed multiplicity, arbitrary prescribed core size

This supplement builds on T14580 and its exact canonical difference-network bijection. For k=1 the new ordinary dual triangulation theorem T14630 is stronger (all classes cubic, any fixed prescribed contents polynomial). This packet is useful especially for k≥2: for any fixed integer k, **arbitrary prescribed core chamber multiset size W**, count exactly all line-null k-fold peripheral completions in polynomial time, with no enumeration over core contents or exponential in W. No claim for simultaneous counting of all core contents or polynomial in unbounded k.

Use m≥4 strictly convex P and prescribed integer core measure ν of total W. Edge-near chambers canonically assigned to their CCW initial endpoint. Let h_ij (i<j) be core mass in directed cap i→j as in the previous packet. Its normalized difference variables x_ij=G_ij, i<j, x_01=0, G_ji=x_ij+k+h_ij. All constraints on x are horizontal neighbor monotonicity x_{i,j+1}≥x_ij, vertical x_{i+1,j}≥x_ij+h_ij−h_{i+1,j}, and wrap x_{0,i}≥x_{i,m−1}−k−h_{0,i}. The canonical equality of each source's last and penultimate angular prefix becomes:
   i=0: x_{0,m−1}=x_{0,m−2};
   i=1: x_{1,m−1}=k;
   i≥2: x_{i−1,i}=x_{i−2,i}.
The final equality uses h_{i−2,i}=0 because that cap is an original ear and ν is core. For m=3 no core and exactly one configuration.

## Direct row transfer without global deficit enumeration

For a solution let B_i=G_{i,i+1} (cyclic), t_i=G_{i,i−1}−B_i. We know 0≤t_i≤k from the ear load. For i≥1,
     B_i+t_i=B_{i−1}+k,
so 0≤B_i−B_{i−1}≤k. In a normalized solution B_0=0, and all B_i≤(m−1)k. A row i of upper-triangle variables x_{i,j}, j=i+1,...,m−1 (i≤m−2) is a nondecreasing integer list with first entry B_i and all entries in [B_i,B_i+k], since normal prefix increments never exceed t_i≤k. Its span may be strictly less than t_i because the remaining prefix portion is after the cyclic wrap. Every row can therefore be drawn from a simple finite list of candidate states.

Enumerate the first row x^0 with B0=0, nondecreasing entries in [0,k], and last=penultimate (canonical i=0). Its last entry is t0. For each such fixed row, the wrap inequalities become unary last-entry bounds for all subsequent rows.

For i=1,...,m−2, a previous row X=(x_{i−1,j}:j>i−1) and a current row Y=(x_{i,j}:j>i) are compatible precisely when:
* 0≤Y.first−X.first≤k and Y.last≤X.first+k. This encodes B_i=B_{i−1}+k−t_i and the upper bound for the forward segment of the cyclic prefix.
* Y.first equals X.second (the canonical equality for source i+1).
* Every vertical comparison at shared columns j>i holds: Y(j)≥X(j)+h_{i−1,j}−h_{i,j}.
* Y.last≤x^0(i)+k+h_{0,i}, the wrap unary bound; also if i=1 require Y.last=k (canonical source 1).

At the final row i=m−2, use the virtual B_{m−1}=G_{m−1,0}=x^0.last+k+W, required by h_{0,m−1}=W. Keep exactly the final rows satisfying 0≤B_{m−1}−B_{m−2}≤k. Then t_{m−1}=B_{m−2}+k−B_{m−1} is valid. There is no row of later neighbors for source m−1.

Every actual normalized difference solution obeys all these local conditions. Conversely any such compatible path of rows satisfies every horizontal, vertical, and wrap comparison of the original difference network and every canonical equality (including source m−1 via the last adjacent transition). The normalized gauge is fixed. The first row last value and final virtual B ensure the cyclic source prefixes t_i have their correct endpoints; alternatively this follows immediately by the full original G reciprocity and monotonicity, and no extra global deficit constraint is needed. The canonical difference-network bijection then gives precisely one actual peripheral chamber-count completion. Thus ordinary DP over the rows, summing products of compatible transition counts (one for each particular pair of states), counts every completion exactly once. No enumeration of the whole deficit vector is required.

For fixed k the first row has O_k(m^k) possibilities (nondecreasing tuple with k+1 possible values), each later row has O_k(m^{k+1}) possibilities (O(mk) choices of B times O_k(m^k) tuples). Checking a pair costs O(m) arithmetic, there are O(m) transitions of rows, and summing over all first rows gives the coarse O_k(m^{3k+4}) arithmetic bound. Given W>k(m−2) one may reject immediately. Computing h from prescribed occupied core cells costs O(m²) arithmetic per listed cell. The count has polynomial bit length for fixed k because there are at most O(m²) peripheral chambers and ≤k(m−2) points, so log(number configurations)=O(km log m). The exponent is allowed to depend on fixed k, but not on W. This is a genuine polynomial exact counting algorithm at every fixed multiplicity, including arbitrary many prescribed core points.

## An alternative larger transfer with explicit deficits for validation

For comparison, one can enumerate a_i=k−t_i∈{0,...,k}, Σa_i=2k+W (sum of all assigned t_i=k(m−2)−W). Then B0=0,B_i=Σ_{j=1}^i a_j. For each fixed deficit vector, enumerate row i tuples within [B_i,B_i+t_i], first B_i; row0 last=t0 and canonical last equality; row1 last=k. Fix row0 to apply wrap unary bounds, and then ordinary adjacent row transitions for vertical/canonical equality. This is exact too; the final virtual B automatically has correct value by Σa. Its crude cost grows like O_k(m^{5k+W+2}) and is unnecessary for arbitrary W. It is independently included in the native checker to cross-check the direct row transfer.

## Native controls

The standard-library verifier uses 15 literal or deterministic rational convex stocks, m=4–13, with concurrent-diagonal stocks and k=1,2,3 as listed. On 1239 exact core prescriptions it compares (i) exact original physical fan multiset counting, (ii) explicit deficit-vector row transfer, and (iii) the no-deficit direct transfer. All counts match, including 119 positive and 26 positive multiple-core prescriptions, count sum 9872 across the separate trials, 4606 physical recursive states. The larger method examines 222893 deficit patterns and 13787303 row compatibility tests; direct transfer enumerates 221077 candidate row states across tests and only 195649 row transition tests. Literal ordinary multi-core dependency counts from the previous packet are included. These are exact deterministic integer controls, not performance estimates on untested large values.

External connection: Iga–Maddox 2007 Section 6 p700 asked for a refined description beyond one core point and suggested arbitrary multiplicity k. The present fixed-k count solves the exact prescribed-content count algorithmically in that generalization, while the separate ordinary dual theorem completely handles all ordinary contents together. General all-content k>1 counting and complexity in unbounded k remain open.