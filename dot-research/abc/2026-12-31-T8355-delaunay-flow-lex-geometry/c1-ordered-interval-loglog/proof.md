# One versus two order boundaries: exact linear versus log-log epsilon-net transition for planar halfplane slices

For any ordered planar label stock A=(a_1,…,a_N), consider the traces consisting of points in a true planar halfplane AND in a label-order interval. This is an order structure, not the claim that the index is one of the planar geometric coordinates. The worst epsilon-net scale is log-log, contrasting with the exact linear prefix-only theorem. This is an intermediate C1-related model, not a new free 3D ball closure.

## 1. Uniform upper theorem

For all N≥1 and integers 1≤k≤N, R=N/k, the minimum strong transversal of all k-heavy actual ranges
                      {a_i : l≤i≤r, a_i∈H}
with arbitrary order interval [l,r] and arbitrary ordinary planar halfplane H satisfies
                τ_k^interval(A) ≤ C R min{k,1+ln ln(4+R)}.      (1)
The constant is absolute, label order can be adversarial, and open or closed halfplane conventions make no difference. The first (one-order-boundary) theorem from the preceding lex/prefix packet has O(R), so there is a genuine extra-order-boundary phase transition.

Assume planar general position by preserving finitely many original strict halfplane traces under a small perturbation; this covers repeated locations/collinear input too if labels are retained, and closed traces first adjust their boundary to be strict. Use all N if k≤8. Otherwise take the balanced binary decomposition tree of the fixed label sequence; split each node into two contiguous nearly equal subintervals until its size ≤floor(k/2). Leaves have size Ω(k), so there are O(R) nodes and depth L=O(1+ln(2+R)). Include the first three and last three actual labels of EVERY node as fixed seeds (or all for small nodes); their union has O(R) labels. All other labels are sampled globally and independently at probability p=t/k with t≥2 to be specified, or use all labels when t≥k/2. For analysis compare to the same fixed seed set and p0=1/k. The same globally sampled labels and seeds are used at all nodes, not separately resampled.

A k-heavy order interval cannot be contained in a leaf. At the first node where its two endpoints are in different children, split its trace into one suffix-halfplane trace in the left child and one prefix-halfplane trace in the right child. At least one has ≥k/2 labels. Thus it suffices that for every tree node all prefix-halfplane and suffix-halfplane traces of at least k/2 labels are hit. We give a single random sample plus repairs that works simultaneously.

## 2. Heavy-conflict repair has exponential suppression at larger rate

Use either the forward or reversed order within one node. It has the first three labels fixed as seeds in that direction. Other global seeds may also lie within the node. Apply the actual oriented hull-edge prefix construction from the preceding packet: for each actual pair e, its support (0≤h_e≤2 nonseed labels) must be sampled and the physically outside preblockers through the edge's earliest possible birth must miss the sample. If a fixed seed is a preblocker then the event is impossible. Otherwise the q_e physical preblockers are nonseed, and the activation probability is exactly
                B_p(e)=p^h_e (1−p)^q_e,
                B_p(e)/B_p0(e)≤t² exp(−(t−1)q_e/k).           (2)
Conditional on edge activation, its maximal actual conflict over its prefix life is a stock-label set of size l_e=q_e+Z_e, the preblockers plus the actual subsequent outside blockers until their first sample occurrence. Their Bernoulli draws are independent of the activation event, and if an additional fixed seed occurs among them it simply stops that tail even earlier. Hence for all integers u≥0,
                       Pr(Z_e≥u | e active)≤(1−p)^u.          (3)

Any original prefix-halfplane trace missed by the initial sample and with ≥k/2 labels has its true hits covered by the maximal real conflict lists of at most two hull edges in the appropriate selected prefix. This is the exact supporting-vertex normal-cone argument already proved. Thus some active edge list intersects it in ≥k/4 original labels. Repair every active edge with l_e≥k/4 by a local strong net at threshold k/4 for the original constant-VC interval-halfplane family restricted to its actual list, costing at most
                        C x ln(2+x),     x=l_e/k.              (4)
This can use the generic VC theorem, not (1); the proof is noncircular.

The crucial bound is now stronger than the constant-rate linear prefix estimate:
    B_p(e) E[ C x ln(2+x) 1_{x≥1/4} | e active]
        ≤ C' t² exp(−c t) B_p0(e)                            (5)
for absolute c,C'. To see this, write a=q_e/k. When a≥1/8, the ratio (2) already gives exponential e^(−(t−1)/8). The rest of the conditional expected cost is O(1+a²) as in the preceding theorem, since (3) gives E[(Z_e/k)^2] bounded uniformly for t≥2. Splitting the e^(−(t−1)a) factor into halves makes (1+a²) uniformly absorbable and leaves e^(−c t). When a<1/8, the heavy list condition forces Z_e/k≥1/8. The elementary truncated geometric tail bound (3) then gives
   E[(1+(Z_e/k)^2) 1_{Z_e/k≥1/8} | e active] ≤ C'' e^(−c t);
for instance integrate the tail e^(−t y) for y≥1/8, with the discrete threshold rounded upward. In this case the probability ratio (2) is at most t², completing (5). The polynomial factor t² is from retaining the at most two actual support labels, not from a count of hypothetical rectangles.

At the baseline rate p0, the expected total ever-active physical oriented hull edges at a single node/direction is at most twice the expected number of its selected labels: its starting triangle has three edges and each further selected point can add at most two, none reappearing. At any given tree depth the nodes are pairwise disjoint; summing across all nodes and both directions gives O(E|S_0|)=O(R), including every extra fixed seed. Summing across L depths gives O(R[1+ln(2+R)]) expected baseline physical edge births.

Choose t=C_3 [1+ln ln(4+R)], with C_3 sufficiently large that
                   t² e^(−c t) [1+ln(2+R)] = O(1).
If t≥k/2 choose all N, yielding (1). Otherwise by (5) the total expected repair cost over all nodes and both directions is O(R). The globally sampled initial labels cost O(Rt). Some realization plus its local repairs hits all the canonical prefix/suffix ranges at threshold k/2, hence every original k-heavy interval-halfplane range by the endpoint-split argument. This proves (1) and makes exact why adding the second order boundary need not pay a full logarithm.

## 3. Matching classical lower in the standard epsilon scale

Given any finite planar point set Q={(x_i,y_i)}, order labels by x_i (ties can either be grouped or removed by a small perturbation preserving all finite rectangle traces). Replace label i by actual planar point A_i=(y_i,y_i²). The ordinary axis-parallel rectangle [x_l,x_r]×[u,v] induces an order interval (possibly empty) and its second-coordinate constraint is the single ordinary planar halfplane
                        A_{i,2} − (u+v) A_{i,1}+uv ≤0,
since this is (y_i−u)(y_i−v)≤0. Strict y intervals use the strict inequality. Thus the entire original planar axis-parallel rectangle trace family is a subfamily of interval-halfplane traces on a real ordered planar stock. The mapping is exact, preserving labels and cardinalities (repeated y-values can be treated as distinct labels or removed by the strict finite-trace perturbation).

The known matching lower for planar rectangles, Pach–Tardos Theorem 4, gives for every sufficiently small fixed ε>0 and sufficiently large N an actual stock requiring Ω(ε^−1 ln ln(1/ε)) labels in any ε-net; see J. Pach and G. Tardos, "Tight Lower Bounds for the Size of Epsilon-Nets," https://arxiv.org/abs/1012.1240 . Applying the exact embedding proves the same lower for ordered planar interval-halfplanes at k=ceil(εN) (take a slightly adjusted threshold if necessary). Hence (1) is asymptotically tight in ε in the standard worst-stock sufficiently-large-N sense. This lower is not asserted uniform for every pair (N,k); the all-N trivial cap remains.

This class captures a genuine geometric "one versus two order boundaries" distinction. Arbitrary order does not by itself create any logarithmic factor for a single prefix boundary, but two independent boundaries already support the rectangular log-log obstruction even when the planar positions lie on a parabola. In more complicated lexicographic geometric stocks one can now use a log-log bound whenever real conflict atoms decompose into a bounded number of these interval-halfplanes. We do not assert that unrestricted true 3D spheres always have such a decomposition.

The binary canonical-decomposition and rate-comparison idea is related to the classical rectangle construction of B. Aronov, E. Ezra and M. Sharir, "Small-size ε-Nets for Axis-Parallel Rectangles and Boxes," https://www.math.tau.ac.il/~michas/epsrect.pdf ; here the physical local certificates are actual incremental planar hull edges and their geometric-tail conflict lists for arbitrary orientations, rather than maximal empty anchored rectangles.

## 4. Independent exact control

check.js uses four ordered true planar parabola stocks with shuffled parameter order and 60 actual balanced canonical nodes, including fixed seeds shared across nodes. On 20 actual sample masks it independently evaluates 600 node/directions and 14,504 genuine ever-born hull edges/maximal conflict lists, with 5,880 later tails stopped by actual additional fixed seeds. It tests 2,200 original interval-halfplane queries, including 550 missed queries, 428 exact LCA splits and four physical conflict-list pigeonhole checks, 455 missed child prefix/suffix parts, and 563 true query hits covered. At every split the real child order segment matches the actual requested interval. It verifies 71,520 exact physical rectangle-to-parabola-halfplane sign incidences in 960 rectangle traces. All geometric checks are integer powers/orientations. These finite controls corroborate the exact decomposition and tail mechanism; the uniform asymptotic upper and known lower use their mathematical proofs.
