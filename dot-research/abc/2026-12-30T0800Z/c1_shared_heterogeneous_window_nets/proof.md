
# One shared moving-window net for overlapping lists at heterogeneous thresholds

This extends the main moving-halfplane-window sampling proof to **overlapping ordered lists with different coordinate systems and different absolute thresholds**. A label selected for one list is available to all others. The cost is controlled by the largest sampling demand per label, rather than the sum of its ancestor demands. Applied to local radial hierarchies, this yields a new strong bound for deep spines whose mass remains near constant for many levels, where the independent-node threshold functional can overestimate cost quadratically in depth.

## 1. The shared-window theorem

Let \(X\) be \(N\) labels and \(\{L_j\}\) a finite collection of ordered lists on them (no label repeated within one list). Each list assigns its labels their own planar point positions, possibly entirely different from positions of the same label in another list. In list \(j\) the query family is an arbitrary planar halfplane intersected with an arbitrary interval of the order, with absolute threshold \(k_j>0\). Omit lists having threshold above their size. Put
\[
 d=\max_{i\in X}\#\{j:i\in L_j\},\qquad
 \rho_i=\max_{j:i\in L_j}(1/k_j),
\]
with \(\rho_i=0\) on labels absent from the active lists. If there are no active lists the net is empty.

There is one common subset of labels meeting every qualifying window of every list, of size
\[
 \boxed{\displaystyle
 O\!\left(\sum_i\min\{1,A\rho_i\}\right),\qquad
 A=C_0\ln(2+d\ln(2N)),}                                           \tag{1}
\]
for a sufficiently large absolute \(C_0\). In particular the size is \(O(\ln(2+d\ln(2N))\sum_i\rho_i)\). This is not obtained by summing individual list nets. The proof modifies the main chapter 12 moving-window hull-record argument to nonuniform probabilities.

## 2. Prefix reductions and one nonuniform sample

Generic planar positions can be assumed within each list, independently across lists: every finite halfplane trace can first be realized with open strict inequalities on its finite label set, then a sufficiently small generic perturbation preserves that finite family. The order is unchanged.

Take one independent Bernoulli label sample, at rates \(p_i=\min(1,A\rho_i)\). Lists with \(k_j\le A\) are entirely selected, since \(p_i=1\) for each of their labels, so need no repair. For other lists, \(p_i\ge A/k_j\) on their labels.

For each such list make its balanced binary interval split tree, stopping at blocks of size less than \(k_j\). At the first split separating the endpoints of a window with at least \(k_j\) hits, some child contains at least \(k_j/2\) of the actual hits, in an order-prefix viewed outward from that split. Include these outward child lists (left reversed, right forward), omitting any of size below \(k_j/2\). Every original label appears in at most \(O(\ln(2N))\) included prefix lists per original list; therefore its total occurrence multiplicity is at most \(L=O(d\ln(2N))\). In each included prefix list, \(\sum p_i\ge A/2\ge1\).

## 3. Nonuniform hull-lifetime comparison

We use the planar insertion hull records of the main radial-window proof. For clarity the required exact record property is as follows. Insert sampled sites along one outward prefix list. Until the second sampled insertion, use an initial record with the first at most two sampled sites as support, and all other labels before that second insertion (or through the whole list, if it never occurs) as conflicts. Thereafter record each directed hull edge whose interior side is left, including both directed edges of a two-site hull. An edge is born at its later endpoint insertion, provided no earlier sampled site is on its right, and dies at the first subsequent sampled site on its right. The supporting labels of this lifetime are its two endpoints and its killer if present. The conflict set is all list labels strictly on the right through its last live index. Endpoints and killer are disjoint from the conflicts.

For any possible exact record lifetime (initial or directed edge), the event of its occurrence is precisely that its at most three supporting labels are sampled and its conflict labels are not. Indeed its support gives its defining first/second insertions or edge endpoints and first killer, and absence of its conflicts prevents every possible earlier blocking or killing insertion through the claimed lifetime. Other labels impose no condition. Conversely each realized record satisfies these properties. There are \(O(1+s)\) realized records in a list with \(s\) sampled labels: initial record one and every exterior hull insertion opens at most two directed edges. Interior insertions produce no new edge. General position removes collinear edge ambiguities.

A missed prefix halfplane has all its hits in the conflict sets of at most two live records. Before two sampled sites use the initial record. With two use both segment directions; no third point is collinear. With at least three sampled sites, maximize the query normal at a sampled hull vertex. Its normal lies in the cone of the two incident outward edge normals. Every strict improving point must improve one of those two normals and so lies on the right of one of the active edges. This gives the claimed coverage.

For a possible record with support \(U\) and conflict \(C\), its probability under our rates is
\[
       P_p=\prod_{i\in U}p_i\prod_{i\in C}(1-p_i).
\]
Compare the same exact record under independent half-rates \(p_i/2\). For every \(0\le p_i\le1\),
\[
 \frac{1-p_i}{1-p_i/2}\le 1-p_i/2\le e^{-p_i/2},
\]
and each support factor has ratio two (the relevant support rates here are positive). Therefore
\[
                P_p\le8\exp\left(-\tfrac12\sum_{i\in C}p_i\right)P_{p/2}.
                                                                    \tag{2}
\]
This is the same comparison used for uniform sampling, but now the exponent is the sum of actual conflict probabilities, not a common rate times its count. Saturated conflict labels simply make \(P_p=0\).

For each record of an included prefix list belonging to list \(j\), with \(c=|C|\ge k_j/4\), buy a local prefix-halfplane net on those conflict labels at threshold \(k_j/4\). Its ordinary bounded-VC size is \(O((c/k_j)\ln(2+c/k_j))\), since the range is a halfplane plus one prefix inequality. A query prefix restricts to a prefix in the induced conflict order. By (2) and \(\sum_{i\in C}p_i\ge A c/k_j\), the expected cost attributable to this record is bounded by
\[
 C(c/k_j)\ln(2+c/k_j)\exp(-A c/(2k_j))P_{p/2}
                                \le C'e^{-A/16}P_{p/2}.             \tag{3}
\]
The last inequality splits the exponent in two at \(c/k_j\ge1/4\); the remaining exponential absorbs the polynomial factor for \(A\ge4\).

Sum the expected record count at half-rates over every included prefix list. Its listwise bound is \(O(1+\sum p_i)\), which is \(O(\sum p_i)\) since each included list has that sum at least one. The total is therefore at most \(C L\sum_{i\in X}p_i\) by the prefix occurrence multiplicity. With the choice of \(A\) in (1), multiplying by \(e^{-A/16}\) bounds all expected repairs by \(O(\sum_i p_i)\). The expected original shared sample size is exactly \(\sum p_i\).

Any missed original heavy window has a missed child prefix with at least \(k_j/2\) hits, so at least one of its at most two covering records has \(k_j/4\) actual hits. That record's local repair intersects the actual query prefix. Consequently every repaired outcome hits all original heavy windows, and an outcome of size (1) exists. This proves the shared heterogeneous theorem.

## 4. A new shared tree-threshold objective

Use the local radial hierarchy of the preceding C1 theorem. Keep \(p=8,q=7\) and suppose \(L_{\max}\le1/(2R)\), so all terminal ball pieces together can contribute at most \(k/2\); they can be ignored. Let \(\lambda_v\) be any feasible positive profile on internal nodes, with total at most one on every rooted active subtree of outdegree at most \(q\). At each internal node the entire ordered planar list has threshold \(t_v=k\lambda_v/(2p)\). As in the previous theorem, any ball with \(k\) hits must have some terminal window piece reaching its node threshold.

A label belongs only to its ancestor node lists. Apply (1) simultaneously to all of them, in their independently chosen local frames. If there are at most \(H\) internal nodes along a root-to-leaf path, its list occurrence count is at most \(H\). Define the new objective
\[
   \Xi(T)=\inf_{\lambda\ {\rm feasible}}
       \frac1N\sum_{i\in X}\max_{\substack{v\text{ internal}\\v\text{ ancestor of }i}}
                                                 \frac1{\lambda_v}.
\]
Then (1) and the threshold profile give
\[
 \boxed{\displaystyle
        \tau_k(P)\le C R\,\Xi(T)\ln(2+H\ln(2N))
                    \qquad\text{when } L_{\max}\le1/(2R).}         \tag{4}
\]
A profile with a label absent from all active lists only improves the cost; in a hierarchy under the stated terminal-mass condition all original labels have at least one internal ancestor. The cap in (1) handles subunit thresholds.

The objective \(\Xi\) is at most the independent-node functional \(\sum_v w_v/\lambda_v\) on every profile, sometimes much smaller. It has an exact simpler description: replace each \(\lambda_v\) by the minimum of its internal ancestor values including itself. This can only reduce every active-subtree budget, and it does not change any label's maximum reciprocal. We may thus require the profile to be nonincreasing down the tree. Let \(e_v\) be the fraction of labels exiting at leaves immediately below internal node \(v\). Then under such a monotone profile the shared objective is exactly \(\sum_v e_v/\lambda_v\) with the same active-subtree budgets. This is a finite convex optimization, with maximum active budget computable by the earlier top-\(q\) recursion. We do not claim the earlier unconstrained water-filling formula for this new objective, since the new monotonicity constraints matter.

## 5. Deep high-mass spine: a strict improvement

This example contrasts with the previous depth-free example of a rapidly decaying spine. Fix a polynomial bottom threshold \(u=\lceil N^a\rceil\), \(R_{\max}=N/u\), and let \(H=\lfloor(\ln N)^{3/4}\rfloor\) (or a comparable integer divergent sequence). Make a spine of exactly \(H\) internal nodes, with label counts decreasing essentially linearly from \(N\) to a final terminal count \(n_H\le u/16\). Divide the labels leaving at each spine step evenly among up to \(b=\lceil8qR_{\max}\rceil\) terminal siblings, using singleton leaves if fewer than \(b\) labels leave. As before, the actual maximum active terminal label count is at most
\[
               qN/b+qH+n_H\le u/2
\]
for all sufficiently large \(N\). The local-radial hierarchy is realizable by the rational bottom-up similarity and band-gap construction in the preceding theorem. No uniform bit bound is imposed.

All internal nodes are on the spine, so the uniform profile \(\lambda_v=1/H\) is feasible. It gives \(\Xi(T)\le H\). By (4),
\[
       \tau_k(P)\le C R H\ln(2+H\ln(2N))
                            = o(R\ln N)
\]
uniformly over any fixed polynomial window \(u\le k\le N^b\), \(b<1\). The independent-node functional with internal weights \(n_v/N\) would be \(\Theta(H^2)\), because the first half of these spine masses stay at least \(1/2\), and the complete spine is an active subtree. That earlier bound gives no sub-logarithmic conclusion here. The shared net genuinely eliminates this quadratic allocation loss.

The same dyadic weighted-sum comparison as before shows that \(\Omega(\ln N/(H[1+\ln\ln N]))=\Omega((\ln N)^{1/4}/(1+\ln\ln N))\) such stored samples are necessary for a fixed fraction of the unrestricted all-threshold maxima on the polynomial window, even at unlimited precision. This remains a restriction on this multiscale geometric construction, not the full C1/C3 problem.

## 6. Independent exact controls

The exact replay uses three overlapping nonidentical ordered planar lists with respective sizes 10, 8, 7, different parabola coordinates for shared labels, and nonuniform rational sampling probabilities including a saturated coordinate. For every local sample mask and every possible observed hull record, its lifetime event is compared against the independently computed support/conflict predicate on **all** masks; the product probability under the variable rates and half-rates is independently summed over these masks. The factor-two support and individual conflict inequality of (2) are checked exactly as rational inequalities.

The control checks 211 literal noncollinear triples, 1,149 balanced-split coverage cases, 1,408 sampled-mask record caps, 521 distinct lifetime records (11,782 observed realizations), 324,096 necessary-and-sufficient lifetime event checks, and 521 exact product probability and ratio comparisons. It verifies 129,431 genuinely missed prefix halfplane traces and their containment in unions of at most two actual active conflict lists, encompassing 212,395 actual hit labels. The finite halfplane tests here use an explicit integer normal bank; the analytic normal-cone coverage is for every halfplane.

Three additional deep-spine mass controls have \(N=2^{m^4}\) and \(H=m^3\) for \(m=3,6,9\), with window bottom \(u=N^{1/3}\). The exact active-terminal mass recursions verify that its total is below \(0.17u\), whereas the first half of the internal node counts are at least \(N/2\). The uniform feasible shared objective equals \(H=27,216,729\) respectively, in contrast to the certified independent-node lower \(H^2/8\). These are exact multiplicity controls, not materialized geometries of those huge sizes; the rational geometric construction and the earlier depth-two physical replay are separate.

The proof of the shared sampling bound uses expectation and analytic exponential probability comparison, not measurement on these finite samples.
