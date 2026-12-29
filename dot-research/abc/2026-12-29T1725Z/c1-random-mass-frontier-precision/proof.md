# C1/C3: rational random adaptive hierarchies with constant partial-frontier cuts

The preceding adaptive mass-frontier result used an inverse matrix separation condition on every five centers of a mass frontier, and gave a deterministic existence construction with unrestricted coordinate precision. Here is a different, probabilistic geometric mechanism that gives a finite bit-length bound. It does not assume any five-center matrices have quantitatively separated determinants.

For every prescribed finite rooted tree with \(N\) leaves and ordinary maximum depth \(D\), there is an actual free-three-dimensional rational realization of its distinct leaves with the following properties:

* for every physical ball, at every mass frontier of the tree, the number of partially cut descendant clouds is bounded by an absolute constant \(t-1\);
* the point coordinates have \(O((D+1)\log N)\) bits, including if desired perturbations making all sets of at most five lifted rows independent;
* therefore the exact mass-frontier accounting of the preceding note applies with \(t-1\) instead of four. In particular the integrated cost is \(O(N+\sum_{v\text{ internal}}(\deg v-1)m_v)\) with a fixed multiplicative constant. For bounded branching and mean leaf depth \(\bar d\) this is \(O(N(1+\bar d))\), and for balanced trees with depth \(O(\log N)\) the coordinate height bound is \(O((\log N)^2)\).

The theorem proves a broad realizable subclass, not a bound for arbitrary free 3D stocks. In particular it does not settle the logarithmic-bit C2 lower question or the unrestricted C1 full-window question. Its new mechanism is an independent per-child thin-shell probability, a finite-complexity ghost-sample argument, and a union bound on antichains of mass frontiers. No numerical general-position inverse norm is invoked.

## 1. Uniform thin-shell volume and the dyadic child sampling

We first record a uniform geometric estimate. In any ball \(B(a,S)\subset\mathbb R^3\) with \(S>0\), the portion at distance at most \(h\le S\) from any physical sphere of arbitrary center \(c\) and radius \(r\ge0\) has volume at most \(C h S^2\) for an absolute constant \(C\). To see this, integrate the surface area of the intersection of the concentric sphere of radius \(u\) about \(c\) with \(B(a,S)\) over \(u\in[\max(0,r-h),r+h]\). For \(u\le2S\), its whole surface area is at most \(16\pi S^2\). For \(u>2S\), if the intersection is nonempty, \(d=\|a-c\|\ge u-S>u/2\). The intersection is a spherical cap with area at most
\[
          2\pi u^2\frac{S^2-(u-d)^2}{2ud}
                                \le \frac{\pi uS^2}{d}\le 2\pi S^2.
\]
The cap formula also bounds the limiting tangent case and the zero-area case; if the entire sphere lies in the parent ball then \(u\le S\) is already covered by the first case. This gives the uniform shell estimate for every location and radius, including the limiting small sphere or a sphere of extremely large radius that is nearly a plane inside the parent ball.

Contract unary nodes if desired, so the total tree has at most \(2N-1\) nodes. Fix an integer \(K\ge4\) and let \(M=2^K\), \(\kappa=M^{-1}\). Ultimately choose \(K=\lceil A\log_2(2N)\rceil\) for a fixed \(A>1\) sufficiently large. Give the root center zero and radius parameter \(R_{\rm root}=1\). At depth \(j\) the radius parameter is \(R_j=\kappa^j\), predetermined independently of random positions.

For each nonroot node \(u\) with parent \(v\), choose its center independently via the increment
\[
       a_u=a_v+\frac{R_v}{M}(j_1,j_2,j_3),
           \qquad j_\ell\in\{-M/8,\ldots,M/8\}
                                                        \tag{1}
\]
uniformly, with all increment variables independent (their physical scales are fixed by the prescribed tree depths). It is useful to think of \(B(a_u,R_u)\) as the cloud ball. The center displacement from its parent is at most \(\sqrt3 R_v/8<R_v/4\), and \(R_u=\kappa R_v\le R_v/4\). By induction every descendant center of \(v\) lies in its cloud ball, and in fact every proper descendant leaf is within \(R_v/2\) of \(a_v\): the bound follows by summing the child-center displacement plus the child cloud radius. At this stage take leaves to be the corresponding centers.

For a **fixed** target sphere, conditional on a parent center \(a_v\), the probability that its surface intersects \(B(a_u,R_u)\) is at most
\[
                                    C_1\kappa             \tag{2}
\]
for a fixed absolute \(C_1\), uniformly over the sphere, parent depth and location. Indeed associate to each grid point in (1) its disjoint half-open cube of side \(R_v/M\). If that point is at distance at most \(R_u=\kappa R_v\) from the sphere, all points of its grid cube are at distance at most \(2\kappa R_v\) from the same sphere. The union of the grid cubes lies in \(B(a_v,R_v)\) and has total volume at least \(R_v^3/64\). By the thin-shell estimate, the cubes corresponding to qualifying grid points have volume at most \(C'\kappa R_v^3\). Their volume ratio is the probability in (2). This lattice argument does not use any numerical property of the sphere's coefficients, and the constant remains uniform for very different scales of the parent boxes.

## 2. A ghost-sample bound for one set of independent cloud centers

The following elementary uniformization is the key. Given \(t\) independent observations \(X_i\), their distributions need not be identical. Suppose a class of tests parameterized by \(\theta\) has probability at most \(p\) of accepting each individual \(X_i\), uniformly over tests and indices. Suppose also that on any pooled list of \(z\) labeled observations (including the prescribed per-observation type), these tests induce at most \(C_0 z^d\) distinct Boolean masks. For fixed \(t,d,C_0\), and \(p\le C_1/m\), where \(m\ge2\) is an integer, we claim
\[
 \Pr\{\exists\theta \text{ accepting all }t \text{ original observations}\}
                  \le 2C_0 (tm)^d (B/m)^t
                  =O_t(m^{d-t}),                       \tag{3}
\]
where \(B=2C_1+1\) (or a larger absolute constant). This lemma is useful even when the observations are drawn from very different parent boxes and acceptance bands.

To prove it, after drawing the \(t\) original observations, draw \(m-1\) independent ghost observations from the respective distribution of each \(X_i\). If there exists a test accepting all \(t\) reals, choose a witnessing test for those reals. In our application the original draws have finite support so measurability of this choice is immediate. Conditional on the originals and this witness, the expected number of accepted ghosts in all pools is at most \(t(m-1)p\le C_1t\). Markov implies that with conditional probability at least one half, the total number of accepted pooled observations is at most \(Bt\), including the accepted originals. Therefore the original existence event has probability at most twice the event that some test accepts the \(t\) reals and at most \(Bt\) pooled observations.

By exchangeability within each of the \(t\) pools, conditional on the combined pool values we can take the distinguished real position to be an independent uniform index from \(\{1,\ldots,m\}\) in each pool. For a fixed induced mask let \(h_i\) be its number of accepted positions in pool \(i\). If \(\sum_i h_i\le Bt\), then the probability it accepts every distinguished position is
\[
              \prod_i (h_i/m)
                           \le \left(\frac{\sum_i h_i}{tm}\right)^t
                           \le (B/m)^t
\]
by AM-GM. Zero \(h_i\) simply yields probability zero. There are at most \(C_0 (tm)^d\) masks, with duplicate values still counted as labeled pool observations. A union bound over the masks, and the factor two from the ghost argument, prove (3). It does not require uniform sampling on the pooled distributions collectively, only iid draws within each individual pool. The bound is on existence of an arbitrary test, not on one prechosen test.

### Sphere-band mask count with varying cloud radii

Here an observation consists of a sampled center \(a\) and its prescribed positive radius \(\delta\), which can vary across pools. The tests are target spheres of center \(c\) and radius \(r\ge0\), accepting \(a,\delta\) if the sphere surface intersects \(B(a,\delta)\). This occurs precisely if
\[
          \|a-c\|\le r+\delta,\qquad
          \big(r\le\delta\ \text{ or }\ \|a-c\|\ge r-\delta\big).
\]
After squaring the nonnegative right sides where appropriate, these three inequalities are affine sign tests in the common lifted parameter vector
\[
                        (1,c_x,c_y,c_z,r,\|c\|^2-r^2)\in\mathbb R^6 .
\]
For example the first comparison has left expression
\(\|c\|^2-r^2-2a\cdot c-2\delta r+\|a\|^2-\delta^2\), and the second squared comparison replaces \(-2\delta r\) by \(+2\delta r\). The remaining comparison is \(r\le\delta\). On \(z\) pooled labels we have at most \(3z\) affine hyperplanes in a fixed six-dimensional space. The number of all sign patterns, including equality faces, is \(O(z^6)\) by the standard fixed-dimensional hyperplane arrangement cell/face counting argument. Restricting the parameters to actual sphere vectors can only reduce it. Thus (3) applies with \(d=6\), independently of all individual band radii and parent boxes.

## 3. All balls, all mixed-depth mass frontiers, with high probability

Fix any actual mass frontier \(\mathcal F_s\) of the prescribed tree, and any \(t\)-element subset of its nodes, with \(t>6\) a fixed integer. Except for the singleton root frontier, these nodes are nonroot. By definition the chosen frontier nodes are an antichain; no chosen node is ancestor of another.

Condition on all random increment variables except those of these \(t\) nodes. Their parents' positions are then fixed: a selected node's increment cannot occur in any other selected node's parent path because of the antichain property. The radius parameters are all predetermined. Conditional on this information, the \(t\) selected centers are independent uniform grid draws in their respective known parent cubes, with possibly very different box sizes. Equation (2) gives the bound \(C_1/M\) for each fixed sphere hitting each selected child cloud. Thus the ghost-sample argument applies with \(m=M\), conditional on arbitrary values of the other increments. It establishes
\[
   \Pr\{\exists\text{ sphere meeting all }t
                        \text{ chosen frontier clouds}\}
                         \le C_t\,\kappa^{\,t-6}        \tag{4}
\]
after removing the conditioning as well.

There are at most \(N\) integer mass frontiers and at most \(N^t\) chosen \(t\)-subsets in each. A union bound gives an upper failure probability
\[
                 C_t N^{t+1}\kappa^{\,t-6}.             \tag{5}
\]
Take \(\kappa=2^{-\lceil A\log_2(2N)\rceil}\) for any fixed \(A>1\), and choose a fixed integer \(t>6\) with \(A(t-6)>t+1\). For example \(A=4,t=12\) makes (5) \(O(N^{-11})\). Hence with probability tending to one, **no physical sphere meets \(t\) cloud balls in any actual mass frontier**. The proof used independence of a selected antichain conditional on its parents, not independence of all centers of the full tree, which is false. It applies simultaneously over all real ball parameters and all mixed depths.

If a physical ball has both an inside and an outside descendant in one cloud, its boundary intersects that cloud ball: the segment between those points lies inside the convex enclosing cloud and crosses the boundary (possibly at an endpoint). Thus on the event just proved, every ball partially cuts at most \(t-1\) nodes in every mass frontier. The same event is stronger than the partial-cut property and will survive the coordinate perturbation below. No small-ball condition on a prescribed finite list of query spheres is used in the proof; the ghost uniformization covers their entire continuum.

## 4. Coordinate bits, genericity, and the integrated net consequence

The rational coordinate grid in (1) immediately has a finite bit bound. With root zero, every depth-\(j\) coordinate is a dyadic sum whose denominator divides \(M^j\), and whose magnitude is bounded by one (the increments contract geometrically). Thus the center coordinates have \(O(KD)=O(D\log N)\) bits, where \(D\) is the ordinary maximum tree depth. All radius parameters are similarly dyadic. This is independent of any inverse determinant sizes.

One can obtain distinct generic rational leaf coordinates after choosing a realization of the high-probability event. If needed, move each leaf by at most \(\kappa^D/8\), holding all node centers and enclosing cloud radii fixed. Every proper ancestor initially has radius slack at least \(R_v/2\), and this perturbation is at most \(R_v/8\); each leaf itself stays in its own cloud as well. Thus the same cloud containment and all-frontier partial bound remain true. Choose the perturbations sequentially from local rational moment curves as in the deterministic adaptive-frontier note. The lifted curve spans its five-dimensional row space; each forbidden dependence with at most four previously selected leaves excludes only a bounded number of parameter values. There are only \(O(N^4)\) such constraints per choice. Therefore a rational grid of polynomial size supplies a permissible parameter with \(O(\log N)\) bits. Taking the curve amplitude a fixed small dyadic fraction of \(\kappa^D\), the final coordinates have \(O((D+1)\log N)\) bits, are distinct, and all subsets of at most five lifted rows can be made independent. This perturbation does not alter the already proved event, because that event depends on the fixed enclosing clouds, not on the exact descendants inside them.

Now apply the exact mass-frontier identity from `c1_adaptive_mass_frontiers`. For \(r>t-1\), choose \(s=\lfloor (r-1)/(t-1)\rfloor\). Any ball with at least \(r\) labels contains a whole node of \(\mathcal F_s\), since otherwise all hits are in at most \(t-1\) partial nodes of size at most \(s\). One representative per frontier node hits all these balls. For smaller \(r\) use the whole stock. With
\[
     \sum_{s=1}^N|\mathcal F_s|
                 =1+\sum_{v\text{ internal}}(\deg v-1)m_v
\]
we obtain
\[
     \sum_{r=1}^N\tau_r(P)
          \le (t-1)\left[N+1+\sum_{v\text{ internal}}(\deg v-1)m_v\right].
                                                        \tag{6}
\]
Thus the same integrated upper from the deterministic inverse-matrix theorem holds up to an absolute constant, with a simple probabilistic realization and a quantitative bit bound. If branching is bounded, the final sum is at most a constant times \(N\) times mean leaf depth. In a child-mass-balanced tree (every child of a parent of \(m\) labels has at least \(\gamma m\) labels), the same pointwise bound \(O_t(N/(\gamma r))\) follows from the frontier representative count. No separate union bound over thresholds is needed once the simultaneous event is established.

For complete or balanced bounded-branch trees with depth \(O(\log N)\), (6) yields integrated \(O(N\log N)\) on stocks realizable with \(O((\log N)^2)\) bits. It supplies an additional low-cost geometric subclass that cannot realize C1's full polynomial-window price. The proof does not yield \(O(\log N)\)-bit realizations at logarithmic ordinary depth with a constant contraction; our construction deliberately uses \(\kappa=N^{-\Theta(1)}\). Nor does it constrain a stock that is not generated by such clouds.

## 5. Finite exact controls

The accompanying `replay.js` separately exercises three parts of the mechanism:

* Uniform thin-shell grid control: full rational parent-box grids at \(M=16,32,64,128\), with eight actual sphere configurations including a zero-radius limiting sphere, small internal spheres, tangency, a very remote sphere with nearly planar surface, and a remote miss. There are 333,632 exact squared band-membership checks, and the maximum observed scaled fraction \(M\times\Pr(\text{band hit})\) on these full grids is about 9.09. This is a finite stress control of the uniform shell statement, not a fitted constant in the asymptotic proof.
* Three genuinely mixed/simple hierarchy banks of 13, 16 and 24 leaves, using independent seeded grid child increments and contraction \(2^{-5},2^{-7},2^{-6}\), respectively. There are 230 exact cloud radius-slack checks, 35,230 actual point-power signs for 1,755 distinct tested spheres (intermediate radii and circumcenter tests), 61,841 sphere-cloud shell tests, 35,230 mass-frontier evaluations and 29,272 direct checks that every partially cut node has its cloud intersected by the same sphere. In these finite banks the observed maximum partial count is four and the maximum cloud-shell count in one frontier is six. All 17,360 tested depth/representative nets hit their actual heavy traces. These contractions are smaller finite controls, not a probabilistic exhaustive certification of all possible spheres in these data.
* An exact ghost-pool shuffle control. It uses six pools of four rational centers and sphere-band masks from actual rational-radius spheres; the masks' membership is also checked through the explicit affine lifted band sign comparisons. Across 1,800 lifted membership checks and 22 distinct qualifying masks, the script exhaustively enumerates all \(4^6=4,096\) distinguished-real choices. For each mask it independently verifies the exact product count \(\prod_i h_i\), the AM-GM bound given the total-hit restriction, and their union bound. The bank deliberately includes a true sphere accepting exactly two positions per pool, yielding a nonzero union of 64 distinguished assignments. This tests the finite combinatorial shuffle step; inequality (3) remains the analytical uniform existence bound.

All geometric classification and rank/net checks use exact rational or integer arithmetic. The analytic thin-shell estimate, ghost argument, and antichain independence/union bound establish the general theorem; finite replay is an independent sanity control, not a numerical proof of its asymptotic probability.
