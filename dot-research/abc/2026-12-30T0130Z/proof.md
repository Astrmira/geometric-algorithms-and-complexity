# C6: a temporal crossing obstruction to realizing the abstract reciprocal-path extremizers

This is a necessary condition for quadratic kinetic lower-hull paths and a quantitative demonstration that the random ordered-path construction in c6-reciprocal-path-exponent is almost never geometrically realizable. It leaves open whether a different, structured kinetic construction can achieve the same independence exponent.

## 1. Edge-span exclusion, including degeneracies

For a fixed ordered local bank \(b_1<\cdots<b_k\) consider heights
\[
H_i(v)=b_i^2v^2+\beta_i v+\gamma_i.
\]
A common positive scaling of all heights or a nonconstant affine change of parameter makes no difference to the statement. For a<c and a<b<c (using indices), put
\[
R_b^{ac}(v)=H_b(v)-\frac{b_c-b_b}{b_c-b_a}H_a(v)
                        -\frac{b_b-b_a}{b_c-b_a}H_c(v).
\]
Its quadratic coefficient is exactly \(-(b_b-b_a)(b_c-b_b)<0\). Suppose the segment ac belongs to the lower boundary at two distinct parameters v_1<v_3; it suffices that both endpoints attain a supporting line, with possible collinear intermediate contacts. At both parameters every intermediate point is on or above that line, so R_b^{ac}>=0. Strict concavity gives \(R_b^{ac}(v)>0\) at every v strictly between them. But any strict lower-hull vertex b must have R_b^{ac}<0 for every a<b<c, irrespective of whether a or c is an active vertex at that parameter. Even a weak lower-boundary vertex must have R_b^{ac}<=0. Thus **no intermediate label can be a lower-boundary vertex during the open interval**.

For each pair ever exposed as a strict lower-hull edge on a finite set of distinct parameters, assign it the closed interval between its first and last occurrences (a singleton when unique). If pairs ac and bd cross in label order (a<b<c<d), their occurrence intervals are disjoint. Indeed if one actual occurrence of bd falls inside the interval of ac, then b is a lower-hull vertex inside an edge-span exclusion interval; conversely if an occurrence of ac falls inside the interval of bd, c is forbidden. Equal endpoints of the intervals would be simultaneous crossing strict edges, impossible on a one-dimensional lower hull. Any overlap of two closed intervals puts at least one interval endpoint inside the other. Consequently at every parameter, the chords whose occurrence intervals contain that parameter form a noncrossing graph on the ordered labels. This graph is an outerplanar enlargement of the actual strict-edge graph at that parameter. It need not itself be a path, since it can contain an edge spanning a time at which its endpoints are not both active.

This gives a full temporal refinement of the earlier two-sided outerplanar intersection bound: not just a single cut, but every overlapping occurrence interval is subject to the same noncrossing restriction.

## 2. The random near-optimal abstract path system does not satisfy this condition

Consider the upper-bound experiment of c6-reciprocal-path-exponent with K groups of K ordered labels, H=1+floor(log_2 K), and a fixed successful scale assignment. For every scale h and every sufficiently large macro set I of size g, it provides at least g²/(8H²) unordered pairs with BOTH directed scales h. Conditional on the fixed scales, each directed path retains each local label independently with probability \(p_h=2^h/(4K)\), forces endpoints 1,K, and joins consecutive retained labels.

Take h*=floor(log_2 K), so \(1/8<p_{h*}\le1/4\) (the weaker closed interval [1/8,1/4] suffices). For the full macro set I, which exceeds the Chernoff threshold for large K, at least K²/(4H²) directed paths have scale h*. Let g_i be the number of such outward targets of macro i, so \(\sum_i g_i\ge K^2/(4H^2)\).

We allow each macro its own completely arbitrary ordering of these target parameters, unrelated to all other macros. Fix one collection of such orderings temporarily. At macro i, divide the high-scale targets in that order into floor(g_i/3) disjoint consecutive triples of times. Divide its interior labels 2,...,K-1 into floor((K-2)/3) disjoint triples of consecutive labels a,b,c. For each cross-product of one time triple (v_1,v_2,v_3) and one label triple (a,b,c), consider the event:

- at both first and third times, a and c are retained and b is not retained;
- at the middle time, b is retained (no condition on a or c there).

In an increasing path this makes ac an edge at both extreme times, because the three local labels are consecutive, and makes b an active vertex at the middle time. It violates section 1 for every strictly increasing choice of the corresponding real parameter values. The probability of this event is
\[
p_{h*}^5(1-p_{h*})^2\ge (1/8)^5(3/4)^2=:c_0>0.
\]
The events for these disjoint time/label Cartesian cells are independent, even across groups, by the independent Bernoulli label choices for every outward path. For sufficiently large K,
\[
\sum_i\lfloor g_i/3\rfloor
\ge K^2/(12H^2)-K\ge K^2/(24H^2),
\]
and floor((K-2)/3)>=K/4. Therefore the probability no temporal exclusion violation occurs for this particular collection of orders is at most
\[
(1-c_0)^{K^3/(96H^2)}
\le \exp(-c_0 K^3/(96H^2)).
\]

Finally the number of all possible independent high-scale target orderings per group is
\[
\prod_i g_i!\le K^{K^2}.
\]
The union bound over them gives probability at most
\[
\exp(K^2\ln K-c_0 K^3/(96H^2))=o(1).
\]
Thus with probability tending to one, the abstract random system cannot be produced by quadratic kinetic heights, **even if each macro may arbitrarily choose and order its own distinct target parameters**. In actual macro geometry the common target order is much more restrictive, so this applies a fortiori.

Both this nonrealizability event and the small-independence event of the abstract construction hold with probability tending one conditional on successful scales. Hence systems witnessing the matching abstract exponent can explicitly be selected among those violating the geometric temporal condition. This does not show that every abstract extremizer is unrealizable, and gives no stricter universal geometric exponent by itself.

## 3. Independent exact controls

The replay uses rational coefficients and integer time sampling to compute strict lower hulls literally; tests the residual signs between the first and last occurrence of every exposed edge, and confirms all crossing interval pairs are disjoint. It also exhaustively checks the local 3-time, 3-label Bernoulli event probability with rational p, and verifies the elementary forbidden event independently by enumerating sample paths. Finite replay is not the asymptotic probability argument.
