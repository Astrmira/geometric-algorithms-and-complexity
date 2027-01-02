# Canonical pair bucket chain lists: Ferrers structure, chain Hall and geometric private-edge splice

## 1. Canonical chain-cover candidate for the original count

Fix an actual zero-sum score stock P, all coordinates individually distinct, and any missing role r (rotate to r=0 and write (a,c,d)). The other two true unit critical arc families F_1,F_2 consist of wedges g=(u_g,v_g): c≤u_g,d≥v_g and h=(u_h,v_h):d≤u_h,a≥v_h. A pair is compatible if v_g≤u_h, and its canonical cut is

    a_* = max(v_h,−u_g−u_h),  c_* = min(u_g,−v_h−v_g),  d_* = −a_*−c_*.

This is the simultaneous minimum input and maximum output of the two-wedge intersection (prior exact canonical flux theorem). Regard each compatible pair as one distinct bucket, even if two pairs have equal cut coordinates. For a root x, its list L_x comprises every bucket whose canonical ordinary-r rectangle contains x:

    a_*≤a_x, c_*≥c_x.

Equivalently the two arcs meet inside the opposite wedge Q_x={a≤a_x,c≥c_x}; this follows directly from the canonical extrema. A proposed chain assignment gives each root one bucket from its list, with each bucket's assigned roots forming an ordinary-r increasing chain. Such a solution would immediately prove V≥|P|, as

    |P| ≤ Σ_{compatible pairs b} L_r(z_b) = V

by counting the assigned chain in each actual eligible rectangle. The existence of such a chain assignment for an arbitrary stock is a CONJECTURAL stronger claim, not proved here.

The enlarged canonical eligibility is essential. Do not restrict to the two wedges both active at the root itself. See the exact negative control below.

## 2. Every actual pair list is a Ferrers bipartite graph

Interpret any L_x as the bipartite graph on F_1×F_2 with its feasible pair edges. More generally fix any domain Q given by shared coordinate bounds in the zero-sum plane. For two feasible pair edges (g,h),(g',h') inside Q, choose actual witnessing cuts. Take the role-1 meet (minimum c, maximum d, remaining a from zero sum). Its third coordinate is between those of the original cuts, so it preserves every fixed coordinate bound of Q. Both g and g' are active at the meet (their c upper thresholds and d lower thresholds). The h or h' from the cut with maximal d is still active: d stays unchanged and a increases or stays equal since c decreases. Hence at least one of the two crossed pairs (g',h),(g,h') also meets Q.

Thus the pair graph has no induced two disjoint edges; equivalently, its left neighborhoods are linearly ordered by inclusion, and its right neighborhoods likewise. This is the Ferrers/chain bipartite graph property, proved for actual coordinate domains rather than assumed for a synthetic list. The order of neighborhoods can depend on the root/cut domain; a fixed common global ordering is NOT claimed.

## 3. Nested lists along F0 and all chain Hall inequalities

The F0 order is a increasing, c decreasing. Along it the wedges Q_x grow, so the canonical bucket lists are inclusion-nested. For any F0-chain C ending in root x, all roots y of C lie in Q_x. Compute each y's decreasing/increasing-start d-chain ranks p_y,q_y within this very chain, using the F0 sequence order (both witnesses start at y). Their pairs are all distinct: for any earlier y and later z either d decreases, giving p_y>p_z, or d increases, giving q_y>q_z.

We show each pair is in the actual two-role rank body over Q_x. Choose a longest decreasing witness from y; its minimum c is C_p, with a coordinates≤a_x and d≤d_y. Choose a longest increasing witness; its maximum a is A_q, with c coordinates≥c_x and d≥d_y. The last root of the increasing witness gives A_q+c_x≤a_y+c_y, because its d≥d_y and c≥c_x. The last root of the decreasing witness gives a_x+C_p≥a_y+c_y, because its d≤d_y and a≤a_x. Hence there exists a∈[A_q,a_x], c∈[c_x,C_p] with a+c=a_y+c_y and d=d_y. At that actual cut the decreasing and increasing witnesses respectively certify the two role chain lengths p_y,q_y. Thus the distinct rank pairs from the entire chain belong to the actual pair body over Q_x. By the exact two-role meet/Ferrers sum decomposition this body's area equals the number |L_x| of its compatible pairs. Consequently |L_x|≥|C|.

The same applies to every prefix of every F0-chain. Together with nested lists, the chain-level Hall condition is proved (all its roots can receive distinct colors if considering that chain alone). This does not imply a simultaneous global coloring of the full F0 poset.

## 4. Exact stronger cross-edge splice between private lists of ordinary-comparable roots

Suppose b→c is an ordinary role-0 comparison, a_b<a_c,c_b<c_c. Let p=(g_p,h_p)∈L_b\L_c and q=(g_q,h_q)∈L_c\L_b. Write their canonical cuts z_p=(a_p,c_p,d_p), z_q=(a_q,c_q,d_q). Privacy plus eligibility gives strict inequalities

    a_p≤a_b<a_q≤a_c,
    c_b≤c_p<c_c≤c_q.

Indeed p is already eligible by a at c's larger a, so its absence at c must be due to c_p<c_c; similarly q is already eligible by c at b's smaller c, so its absence at b is due to a_q>a_b. Thus a_p<a_q,c_p<c_q and d_p>d_q.

Take the cross cut

    z=(a_p,c_q,−a_p−c_q).

Its d lies between d_q and d_p: d_q≤d_z≤d_p. Because q's original cut activates g_q, c_q≤u_(g_q), d_q≥v_(g_q), hence g_q is active at z. Because p activates h_p, a_p≥v_(h_p), d_p≤u_(h_p), hence h_p is active at z. And since a_p≤both a_b,a_c and c_q≥both c_b,c_c, z lies in Q_b∩Q_c. We conclude

    (g_q,h_p) ∈ L_b ∩ L_c.

In particular the two private pairs cannot share either arc label: if their g labels agree or their h labels agree, the crossed pair is one of the supposed private pairs, contradiction. For entire private edge sets A=L_b\L_c and B=L_c\L_b, their left-label sets are disjoint and their right-label sets are disjoint, and the whole product of B's left-label set and A's right-label set lies inside the shared list. This is an actual geometric splice stronger than abstract Ferrers structure or cardinalities.

We do not assert the opposite cross pair (g_p,h_q) is feasible. Nor does this lemma by itself eliminate every abstract branching/diamond list-color obstruction: the shared crossed edge could already be a compulsory base color. A global augmentation argument with the actual critical labels is still needed.

## 5. Exact controls and explicit scope boundaries

The deterministic native-main replay executes exact finite backtracking on every root list, verifies each assigned root lies in its bucket's actual canonical rectangle and each assigned bucket is an ordinary chain, checks all F0 chain Hall endpoints, list nesting, and every pair of Ferrers left neighborhoods. Across 28403 actual integer stocks, 85209 role-instances, 841842 root lists and chain Hall checks, 5337923 Ferrers comparisons and 3020624 nested comparisons, a valid chain assignment was found in every case (0 failures, 0 timeouts). Maximum search node count was only 17. This is evidence, not a proof of global existence.

The independent literal boundary fixtures (negative-controls.json) show the following:
- A four-root stock where restricting each root to pairs of arcs both active at the root itself fails chain-coloring in ALL THREE roles, despite valid canonical lists. This is why the list enlarges to the full bucket canonical rectangle.
- A nine-root stock with lists whose Ferrers neighbor orders change even along comparable F0 roots; no single global row/column Ferrers ordering may be assumed.
- A ten-root actual stock where greedily constructing a minimum ordinary increasing-chain cover, then assigning one bucket per resulting chain, fails already for role2. Its first two greedy chains each have the same singleton eligible bucket. All needed data are retained. A different chain cover remains possible; this is not a refutation of the canonical bucket conjecture.
- A thirteen-root actual stock with nonloops in every role and V=36, yet no feasible arc triple has any coordinate interval collapsed, nor sum of all three lower or upper bounds equal to zero. Thus a proposed universal tight-face triple lemma fails even outside the all-loop cases.

Dependencies: exact feasible arc triple volume (e555e4c35ffca47b8ca9ff6fdbce762efca47b85b64010aa4b385b98817b40bf); exact canonical pair flux (43c2624767c29efa91fbb4963ee90cc145c60f156aa66adc767b2c637d597dbc). No unrestricted ES/co-point closure is claimed.
