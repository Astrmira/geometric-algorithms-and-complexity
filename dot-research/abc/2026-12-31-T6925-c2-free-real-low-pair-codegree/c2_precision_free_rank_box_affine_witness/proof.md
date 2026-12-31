# C2: an arbitrary-scale local affine certificate removes the deep-sphere grouping cost

## Main theorem

Let P be N distinct labelled points in actual real three-space. There is no rational-bit, separation, diameter, center or radius assumption. Let an indexed family of actual open-ball traces have at most K real stock hits per row, and let each distinct stock-label pair occur together in at most λ rows. Fix ε>0.

There are a constant \(L_\varepsilon\) and a constant \(C_\varepsilon\) such that the number of rows B with the following property is at most
\[
 C_\varepsilon\lambda N^{1+\varepsilon}(1+K)^2.                 \tag{1}
\]
The property is existence of one arbitrary axis-parallel real box Q and one arbitrary open affine halfspace H with
\[
 |P\cap Q\cap H|\ge L_\varepsilon,\qquad P\cap Q\cap H\subseteq B\cap P. \tag{2}
\]
All containments are in actual stock traces. The witness box can have any absolute size, aspect, position or endpoint conventions, independently for each row. In fact the theorem applies to any family of rows of size at most K with the same pair-codegree property, not necessarily balls, provided (2) holds.

Here is the physical consequence for balls. Put \(g_B(p)=R_B^2-\|p-c_B\|^2\). For every fixed τ>0, a new constant \(L_{\varepsilon,\tau}\) suffices in the following condition: there exists an arbitrary axis-parallel real box Q of positive diameter containing at least \(L_{\varepsilon,\tau}\) stock points such that
\[
                      g_B(p)\ge \tau\operatorname{diam}(Q)^2 . \tag{3}
\]
Then the number of these rows satisfies (1) with adjusted constant. This is uniform over curvature and scales. No assumption that Q is selected from a grid or that radius is comparable to its width is needed.

In particular when K=O(log N) and λ is fixed, this excludes any polynomially superlinear number of such ball rows, by choosing ε arbitrarily small. Compared with main note 103's deep-point argument, it removes the spatial-grid scale, all absolute-radius bins and all precision bounds from that branch. It does not yet bound the remaining shallow/concentrated rows that fail (2) or (3).

## 1. A bounded-depth canonical-stock library for rank intervals

Choose \(b=\max(2,\lceil N^{\varepsilon/6}\rceil)\) (for ε>1 the same proof, or simply use ε=1). Let \(d=\lceil\log_b N\rceil\), which is bounded in terms of ε as N varies. For a subset S of P and a chosen coordinate, sort its labels by that coordinate, with a fixed label tie-break. Pad the rank array to length \(b^d\) by empty positions and consider the full b-ary dyadic analogue: at each level divide a rank interval into b equal rank intervals, ignoring empty nodes. Include all unions of consecutive children of each internal node, using actual labels in those children, and all singleton leaves. This is a finite library independent of query coordinates. Multiplicity of an identical stock across different nodes may be retained as part of its library identity; that can only increase the stated mass bound.

A fixed label belongs to at most \(b(b+1)/2\) such groups per level, since its child can lie in only that many consecutive child runs. Including leaves, the sum of cardinalities over this one-coordinate library is at most
\[
 |S|W,\qquad W=1+d b(b+1)/2.
\]
Every contiguous rank interval is the disjoint union of at most \(2d+2\) stocks of this library. Indeed during top-down decomposition there are at most two partially selected nodes per level (the two boundary ranks); in each such node all fully included children form one consecutive run, while the at most two boundary children recurse. If the requested interval contains the root, use its complete child run. Singleton boundary leaves finish the procedure. An axis interval, with any open/closed endpoints, selects a contiguous rank interval even under coordinate ties: equal-coordinate points are included or excluded together. Thus the decomposition is exact, including degenerate axis intervals and boxes of lower dimension.

Repeat this construction in the y-coordinate separately inside every x-library stock, and then in z separately inside each resulting y-library stock. The final library \(\mathcal L\) consists of actual labelled subsets of P. Its total mass is at most
\[
       \sum_{S\in\mathcal L}|S|\le N W^3
            \le C_\varepsilon N^{1+\varepsilon},              \tag{4}
\]
because \(b=O(N^{\varepsilon/6})\) and d is bounded. Empty stocks may be omitted. Every real axis-parallel box Q selects a disjoint union of at most
\[
                              D_\varepsilon=(2d+2)^3           \tag{5}
\]
final stocks, by first decomposing its x interval, then the y interval within each selected x stock, then z. The bound on d allows one fixed \(D_\varepsilon\) for all N≥2. In particular neither the number of distinct absolute cell sizes nor the point-set aspect ratio occurs in (4) or (5).

## 2. Counting actual local affine witnesses at low pair codegree

Choose one witness (Q,H) per row satisfying (2), with \(L_\varepsilon>D_\varepsilon\). Decompose \(P\cap Q\) as in (5). At least one constituent canonical stock S contains at least two hits of H, by pigeonhole. Fix such an S and take the trace \(T=S\cap H\). It obeys \(2\le |T|\le K\), and is an actual subset of B's stock trace.

For a stock S of size s, the number of distinct affine-halfspace traces of size at most K in R³ is \(O(s(1+K)^2)\) with absolute constant. This is main note 44 §2, formula (3) with dimension 3; for completeness, for s≥4 replace K by min(s,max(K,3)), and for s<4 count directly. The dimension-3 shallow bound also admits the standard proof using sample empty supporting planes and the linear facet count of a three-dimensional convex hull. For arbitrary degenerate labelled data, finitely many strict witnesses can first be fixed and a sufficiently small general-position perturbation preserves all their signs; no uniform metric margin or bit bound is needed.

Every pair (S,T) thus chosen can be assigned to at most λ original rows: choose any two distinct labels of T, both actual hits in all assigned rows, and apply point-pair codegree. This is stronger than relying on original traces being distinct or on the selected subset preserving a constant fraction. Summing over the library with (4) proves (1). One need only retain TWO real labels in the final chosen trace, even if the original K is logarithmic.

## 3. Actual deep-power witness, no curvature discretization

Let Q be a box of diameter Δ>0 in (3). Subdivide each coordinate interval into \(u=\max(1,\lceil1/\sqrt{\tau}\rceil)\) equal parts with a deterministic half-open internal boundary convention and the original external endpoint condition. A zero-length dimension is kept as one part. There are at most \(u^3\) resulting boxes and each has diameter at most Δ/u. If (3) holds for at least \(u^3(D_\varepsilon+1)\) points, some subbox Q' contains at least \(D_\varepsilon+1\) of them. Let \(z_0\) be its geometric center. The identity
\[
 A_B(p):=g_B(p)+\|p-z_0\|^2
        =R_B^2-\|c_B\|^2+\|z_0\|^2+2(c_B-z_0)\cdot p
\]
is an affine function of the **original three spatial coordinates**. On Q', \(\|p-z_0\|^2\le \Delta^2/(4u^2)\le\tau\Delta^2/4\). The open halfspace
\[
                   H=\{p:A_B(p)>\Delta^2/(4u^2)\}
\]
therefore has only true ball hits inside Q'. Every deep point selected in Q' belongs to H since its power is at least \(\tau\Delta^2>\tau\Delta^2/4\). If the affine function is constant, H may be the whole or empty space; the latter is impossible here, and the whole-space trace is counted as a halfspace trace (or by a strict enclosing halfspace of the finite stock). Thus (2) holds. This is exact tangent/curvature linearization using the quadratic difference identity, not a changed ball, metric, lifted four-dimensional classifier or approximation of false positives.

Fixed τ can be arbitrarily small; the required number of deep points then remains constant depending only on τ,ε, not N or bit length. For note 103 one can separate the large constant geometric scale parameter (use τ equal to its sufficiently small fixed power) from the entropy cut parameter F_height that grows polylogarithmically in M. The common-projection theorem requires finer common center rounding as a function of F_height, but a line-dispersion estimate at the larger fixed geometric strip width automatically implies its estimate at the narrower F_height strip width. This decoupling is relevant for the outstanding shallow grouping, not needed to prove (1).

## 4. Residual necessary condition

For any τ,ε and bounded K,λ, after excluding at most the bound (1), every remaining ball simultaneously obeys
\[
 \#\{p\in P\cap Q:g_B(p)\ge\tau\operatorname{diam}(Q)^2\}<L_{\varepsilon,\tau}
                       \quad\text{for every positive-diameter axis box }Q.
\]
This is a scale-free thin-hit restriction at **all** local boxes, even those chosen adaptively from the ball and stock. Similarly it admits no local affine-subtrace certificate of size \(L_\varepsilon\). There need not be a common box or radius among the remaining rows. The theorem makes no claim that all such thin rows can already be grouped using the new precision-free height entropy. In particular it does not treat a row whose hits follow an arbitrarily deep spatial comb with no many-point affine witness, nor the variable strip orientation/curvature-grouping step of 103.

## 5. Independent exact controls

The attached executable replay has three deliberately separate parts.

* Five complete small canonical-stock libraries at differing b,d are independently generated by all consecutive child ranges. 3,148 final distinct stock groups, total stock mass 13,210 and 6,366 per-point membership checks satisfy the analytical mass bound. The replay tests 700 exact arbitrary boxes against the complete libraries, including 255 degenerate coordinate-boundary choices with strict/closed conventions. The box decomposition uses rank order, not any metric-scale quantization.
* Five true balls on 560 distinct integer-labelled stock points have radii scaled by \(1,2^{128},2^{512},2^{2048},2^{8192}\), all at disjoint spatial positions. Every actual stock-ball sign is tested (2,800); 156,520 actual point-pair codegree checks give λ=1. Each ball has 64 true deep local-box hits at threshold τ=1/16. All 64 subboxes per ball are evaluated, not merely favorable witnesses: 560 exact affine signs, 320 deep retentions, 240 true misses excluded, 306 nonempty canonical halfspace traces, and 14 actual canonical subtraces with at least two labels. These small examples do not need to meet the theorem's pessimistic universal pigeonhole threshold; their actual two-label witnesses are checked directly. Maximum coordinate bit length is 8,201.
* A separate genuine ball contains 96 distinct integer circle sites, each with positive power exactly one. The minimum pair separation is larger than 4, verified by 4,560 exact checks. Hence no box containing at least two distinct such points can contain even one point satisfying the τ=1/16 deep condition. This is a real shallow residual control to (3), not a claim of failure of the more general affine-subtrace condition (2) or of the full incidence bound.

The mathematical statements use arbitrary real coordinates; the large integers are only independent, reproducible controls of scale and strict signs.
