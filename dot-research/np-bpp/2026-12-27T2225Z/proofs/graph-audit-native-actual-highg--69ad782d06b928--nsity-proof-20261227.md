# Exponential physical support for low-boundary identities, and higher-order torsion cycle packing

This strengthens the earlier forest and cyclomatic projection bounds. Everything here concerns actual cubic physical row incidence and original-linear proof supports; composite-modulus witnesses are explicitly allowed. It does not bound arbitrary nonlinear inferred-alias proofs or unrestricted Boolean solvers.

## 1. Exponential Moore-type bound for an actual row combination

Let the actual inventory have incidence-graph girth at least 2g (Berge girth g), row degree three and material degree at most three. Let a nonempty combination of r original rows have exactly k nonzero material boundary coefficients, k<=3. Coefficients may be in any field or in Z/m with m>=2; select the physical rows whose coefficient is nonzero in that coefficient ring. The argument uses only that incidence coefficient one is a unit, so a touched nonboundary material has at least two selected incident rows (one nonzero summand cannot cancel). Boundary materials may have degree one, two or three; every selected physical row has all three incidences.

The earlier forest counting bound shows that for k<=3, either the combination is a scalar multiple of one original row (possible only k=3), or its selected-incidence support contains a cycle and hence r>=g. Hereafter suppose the combination is not that single-row case. For g>max(3k,4), r>=g>3k, so some selected row vertex has no boundary material neighbor: the k boundary material vertices collectively touch at most 3k selected row vertices. Fix such a root row vertex.

Let h=floor((g-1)/2). In the selected physical incidence subgraph, the BFS ball of edge radius 2h is a tree. Otherwise some non-tree edge together with two BFS root paths would give a cycle of length at most 4h+1<=2g-1, contradicting the actual physical girth. This applies to the selected subgraph because every cycle in it is an actual inventory cycle. In particular all children counted below lie within that tree ball.

Let L_j count selected row vertices at incidence distance 2j from the root, j=1,...,h. The root has three distinct material neighbors, none boundary, each incident to at least one further selected row. Tree structure makes these children distinct, so L_1>=3. Every other row at level j<h has one parent material and two child materials. Each child material has at least one further selected row unless it has selected degree one. Such degree-one materials must be boundary. Tree structure again prevents repeated children, and the child material and row distances are 2j+1 and 2j+2<=2h. Therefore

L_{j+1} >= 2 L_j - delta_j,

where delta_j counts the boundary degree-one child material vertices at that level. Distinct levels/branches cannot reuse them, so sum_{j=1}^{h-1} delta_j <= k. For h>=2,

L_h >= 3*2^(h-1) - sum_{j=1}^{h-1} 2^(h-1-j) delta_j
    >= (6-k)*2^(h-2)
    >= 3*2^(h-2).

Thus r >= max(g, (6-k)*2^(floor((g-1)/2)-2)) whenever g>max(3k,4). For smaller g the preceding cycle bound r>=g still holds. In particular new unary/pair/ternary original-linear identities require Omega(2^(g/2)) actual physical rows, not merely Omega(g). A homogeneous nonzero row dependence is the k=0 case. The constants above are absolute; no high-expansion assumption beyond actual cubic degree and girth is used.

This is a support-size lower bound, not a bound on coefficient magnitude, proof circuit size, or arbitrary nonlinear logical deductions. It applies also to an actual modular row witness over a composite modulus; zero divisors do not affect the single-incidence cancellation argument.

An additional direct count: if selected subgraph has c0 connected components and cycle-space dimension c, with t touched material vertices, then c=2r-t+c0. Since t<=(3r+k)/2, we obtain c >= (r+2c0-k)/2. Thus a low-boundary long witness necessarily has many actual independent cycles, not only one.

## 2. Physical virtual-design density implication

Suppose T_new distinct virtual ternary relation scopes, not scalar multiples of actual original rows, each have direct certified original-linear row-combination witnesses over their specified fields/moduli. Let C be maximum physical row load (number of witness supports containing that actual row). With g>9, every such witness contains at least

M_g=3*2^(floor((g-1)/2)-2) >= (3/8)*2^(g/2)

rows (the displayed convenient weaker constant follows from floor parity). Therefore C N >= M_g T_new on a balanced N-row inventory. The weighted witness analogue holds by nonnegative summation of actual support incidences.

If the verified virtual ternary hypergraph has H actual representative labels of degree at least Delta, then T>=Delta H/3 distinct scopes, of which at most N can be original. Hence

C >= (M_g/N) * max(0, Delta H/3 - N).

For actual Berge girth g>=gamma log_2 N (gamma>0 fixed and N large enough), this gives

C >= (3/8) N^(gamma/2) * max(0, Delta H/(3N)-1).

Thus if a positive fraction H/N remains in a dense virtual core and Delta is sufficiently greater than the raw degree, the measured direct linear witness congestion must grow at least as a positive power of N; if Delta grows, the bound picks up its factor. Even a single new relation uses at least (3/8)N^(gamma/2) actual rows. A dense virtual design after massive alias contraction may have H much smaller; use its actual count. Rank/solver closure may still use global dense overlapping witnesses. This is a physical provenance barrier to low-congestion robust interpretation, not a universal lower on finding solutions.

## 3. Exact connection to initial all-prime integer projection

Fix a binary pattern u on a set I of at most three actual material labels. It extends integrally to a given original integer row bank exactly when A_{outside} y=b-A_I u has an integer solution. If it does not, integer Smith normal form supplies one of two types of direct original-row certificate:

- a linear incompatibility row functional w over the integers, annihilating A_{outside} but with w(b-A_I u) nonzero; or
- one modulus m>=2 (a nontrivial diagonal invariant factor), and an integer row functional w with w A_{outside}=0 modulo m but w(b-A_I u) nonzero modulo m.

To justify this, take unimodular U,V with U A_{outside} V diagonal in its nonzero rank block. Consistency requires divisibility by every nonzero diagonal entry in those coordinates and zero RHS coordinates outside the rank block. A failing coordinate gives the corresponding row of U and its modulus or exact zero condition. The witness is nonempty after reduction of coefficients in its ring.

Its nonzero material boundary is supported inside I, so k<=3. If it were a scalar multiple of one actual row, that row must lie wholly inside I (outside coefficient cannot vanish when its single row coefficient is nonzero). A supplied pattern satisfying that actual integer row cannot fail its exact or congruence evaluation. Thus for a genuinely new local exclusion beyond actual rows wholly contained in I, the witness must be a nonsingle original combination and the exponential bound in §1 applies. In particular no initial row bank of size <M_g can yield such a new unary/pair/ternary integer-projection exclusion, even by all-prime extension tests, on a genuinely high-girth inventory.

This strengthens the earlier forest-TU initial locality obstruction. It does not bound multistage nonlinear lattice hull deductions once extra inferred necessary constraints have been inserted; those may not themselves be direct original-row equations. One must expand and charge the true logical provenance if seeking such a result. It also does not prohibit Boolean feasibility implications not expressible as integer-extension obstructions.

## 4. General cyclomatic support packing and prime-power torsion

Independently of k, let a selected physical incidence subgraph have maximum degree three and cyclomatic number c>=1, and actual girth at least 2g. Define L(c)=2 ceil(log_2(2c))+3. It contains at least ceil(c/L(c)) edge-disjoint simple cycles.

Proof by greedy deletion preserving the following rank-drop bound. Iteratively trim isolated vertices and leaves; these do not change cyclomatic number. In a connected component with cycle rank one, the remaining degree-two cycle can be removed, costing one unit of cycle rank. In a component with cycle rank c_i>=2, suppress every maximal degree-two path into a named multiedge. This operation preserves cycle rank. The resulting connected multigraph has all vertices of degree three (loops count twice), and exactly 2(c_i-1) vertices by the degree sum and c_i=E-V+1. If it has a loop or two parallel edges, there is a core cycle of length one or two. Otherwise it is a simple cubic graph on at most 2c vertices. Ordinary breadth-first binary growth from any root guarantees a cycle of length at most 2 ceil(log_2(2c))+3: if the radius ceil(log_2(2c))+1 ball had no cycle, a cubic tree ball would contain more than 2c vertices; any non-tree edge in that ball yields a cycle of length at most twice the radius plus one. The stated L(c) covers both multigraph and simple cases.

Expand the core cycle along its original internally disjoint degree-two paths, obtaining an actual simple physical cycle (a core loop expands to its attached cycle). Delete its physical edges. On the suppressed core this removes at most L(c) core edges; any remaining suppressed path interiors lost or isolated by deletion do not carry additional independent cycles. Equivalently contraction/suppression of subdivided edges preserves cycle rank both before and after deleting whole paths. Removing each core edge reduces cycle rank by at most one. Thus the entire actual-cycle deletion reduces cycle rank by at most L(c). Recompute the core and continue; the initial L(c) is an upper bound throughout because c never increases.

At termination rank zero, so at least ceil(c/L(c)) actual cycles were deleted, and they are edge-disjoint by construction. In a graph of maximum degree three, two edge-disjoint simple cycles cannot share any vertex (would need four distinct incident edges). Thus these actual cycles are also vertex-disjoint. Each contains at least g original row vertices, yielding for the selected row support

r >= g ceil(c/L(c)).

This is valid for arbitrary actual selected row-bank subgraphs, whether or not they support a low-boundary linear identity.

The earlier determinant bound gives every maximal nonzero minor abs<=2^c and every initial linear column-lattice torsion index <=2^c. If such a torsion group contains a component of order p^a (or its total index is divisible by p^a), then c>=a log_2 p. Combining with the cycle packing lower gives a physical support lower of order

r = Omega( g * (a log p) / log(2+a log p) ).

For example for s=a log_2 p>=2, L(c)<=7 log_2(2c), and x/log(2x) is increasing for x>=2, so r>=g s/(7 log_2(2s)). Small s is covered by a single actual cycle. The premise concerns torsion of the original column lattice/projected integer-extension direction as previously proved, not an arbitrary chosen large modulus with smaller underlying torsion and not nonlinear affine hull saturation steps.

These two topology bounds are complementary: the exponential low-boundary Moore argument is much stronger for fixed tiny projected arity, while the cycle packing estimate quantifies general higher-order initial linear torsion complexity even without a small material boundary. Neither proves a universal algorithm or arbitrary complexity lower.
