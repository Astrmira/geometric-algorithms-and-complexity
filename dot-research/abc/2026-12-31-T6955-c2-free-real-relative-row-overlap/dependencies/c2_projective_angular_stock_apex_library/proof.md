# C2: arbitrary-precision projective angular separation over a compressed stock-apex library

## 1. A useful incidence endpoint

Let P be N distinct physical real labels, and an actual ordinary-ball bank of maximum trace size K and label-pair codegree λ. Fix \(\epsilon>0\) and a finite palette of orthonormal frames. Let \(\mathcal A=\{(S,a)\}\) be any finite library of stock subsets \(S\subseteq P\) with a physical apex \(a\in\mathbb R^3\), and assume each label belongs to at most \(N^{\vartheta}\) times a fixed constant of its stock subsets, counting duplicates. The apex can be a stock point or not. We will construct below a natural such library from an arbitrary-depth stock cluster tree with arbitrarily small \(\vartheta>0\).

For an (S,a), frame, and sign choose a positive coordinate \(x=(p-a)_x>0\), a dominant-coordinate chart \(|y|,|z|\le x\), and define the shared feature triple
\[
                   \Phi_a(p)=(y/x,z/x,1/x).                    \tag{1}
\]
The apex itself is outside the charts. Axis relabeling and a sign flip are allowed, and six charts in every frame cover all p≠a. All members of a chart are actual stock labels. No radial gap, ratio, numerical precision, or bound on \(1/x\) is assumed.

For each row suppose there is a chart from the library containing a sufficiently large fixed number L of that row's actual marked hits, in an arbitrary angular axis box with positive independent X,Y widths (the height range may be entirely unbounded). In its own normalized angular box, suppose any line's closed δ-neighborhood contains at most ξ of its marked fraction, for appropriate fixed small \(\delta,\xi>0\). The box and its two widths may be arbitrarily chosen per row; the apex and frame are library codes.

For sufficiently small \(\vartheta\) in terms of \(\epsilon\), and appropriate \(\delta,\xi,L\) chosen for a fixed target \(\epsilon\), the count of these rows is
\[
                     O_\epsilon\!\left(\lambda(1+K)^2 N^{1+\epsilon}\right)
\tag{2}
\]
(with dependence on the finite palette and prefactor of the library multiplicity). This handles actual ball rows across arbitrarily deep radial scales **without** the earlier finite-direction dependence constant T, provided their projected angular marks have this robust normalized dispersion. It is a different low-codegree incidence assertion than the earlier conditional radial-window exact representation/net theorems. In particular it does not say the actual ball traces have constantly many angular windows, an assertion already known false when only radial gaps are prescribed.

## 2. Exact true separation and count

Translate the actual apex a to the origin in its shared frame. For ball i with physical translated center \(c_i\) and radius \(R_i\), its positive physical power is
\[
                   g_i(p)=R_i^2-\|c_i\|^2+2c_i\cdot p-\|p\|^2 .
\]
Thus
\[
 \frac{g_i(p)-g_j(p)}{x}=
 2(c_{ix}-c_{jx})+2(c_{iy}-c_{jy})\,y/x+
 2(c_{iz}-c_{jz})\,z/x+
 (R_i^2-\|c_i\|^2-R_j^2+\|c_j\|^2)\,1/x .
\tag{3}
\]
The cancellation is exact; x is positive on this chart, so (3) is strictly positive on actual i-only hits and strictly negative on actual j-only hits. It is affine in one common feature triple (1), not a fitted angular approximation. In fact (1) is injective for p in the chart, with \(x=1/\Phi_3,y=x\Phi_1,z=x\Phi_2\).

Color row conflicts on any shared label pair as in c2_normalized_score_cancellation_two_projections: degree ≤\((\lambda-1){K\choose2}\), hence at most \(\lambda(1+K)^2\) colors. Within any color actual overlaps are at most one label, and pair codegree one.

Work in one color. Within each apex stock chart, apply the high-arity rank-box library to its two angular coordinates (not to height). For target exponent \(\theta>0\) it gives at most \(D_\theta\) canonical pieces of every angular box and per-label multiplicity \(O_\theta(N^\theta)\). Retain the piece with most marks. Its own angular extrema give a common independent axis normalization; retained marks cannot have zero span in an axis because the original line strip contamination ξ is smaller than \(1/D_\theta\). The transformation from the common normalized angular chart into the original row box has diagonal coefficients ≤1, so original line-strip dispersion transfers at the same fixed δ width, at contamination at most \(D_\theta\xi\). The affine height separation (3) is preserved exactly under these two affine angular normalizations. No limit on height precision enters.

Take sufficiently small fixed ξ, and sufficiently large L that every retained piece overlaps any other actual row fraction ≤\(\eta/10\), and strips of fixed half-width have ≤\(\eta/10\) contamination, where η is from the precision-free common-height entropy theorem. Use the constant-size double sample and rounded common center code of c2_precision_free_anisotropic_groups_and_thin_curvature. The two sampled range families have polynomial trace counts: strips in the actual auxiliary planar coordinates, and actual ordinary-ball hits under their physical quadratic lift. The resulting common center code has polylogarithmically many possibilities per stock (grid parameter F polylogarithmic in N and fixed exponent), and the precision-free common-height entropy proof applies exactly because of (3), real label overlap, label-pair codegree one, and common projected centers. It makes no assumption that feature height \(1/x\) stays bounded.

For uniform row I and its uniform retained sampled index G, let Pmark be the actual marked label. The group key J comprises apex-group/frame/chart, canonical angular piece and rounded center code. The number of possible J for fixed Pmark is at most \(O(N^{\vartheta+\theta}(\ln(3+N))^{O(1)})\). As in that proof,
\[
 H(J\mid Pmark)\le(\vartheta+\theta)\log_2 N+O(\log\log(3+N)),\quad
 H(I\mid Pmark,G,J)\le a(\eta)\log_2 M+O_\eta(1)
\]
for the current color size M, and \(H(I\mid G)\ge\log_2 M-4\). Choose \(\vartheta,\theta,\eta\) sufficiently small that \((1+\vartheta+\theta)/(1-a(\eta))<1+\epsilon\), since a(η)→0. Thus M=O(N^{1+ε}) per color; adding the colors proves (2).

## 3. A precision-free apex library from arbitrary stock hierarchy

Take any finite rooted stock partition tree, whose root is P, each node's nonempty children partition its labels, and leaves are single actual labels. The maximum degree and height are irrelevant. Unary nodes are permitted (or can be suppressed). All complexities below count labels, not physical coordinate precision.

Set \(B=\max(2,\lceil N^{\theta_0}\rceil)\) for a small fixed \(\theta_0>0\), and define each node's size band j by \(B^j\le|S_v|<B^{j+1}\). Consider connected components of adjacent same-band nodes. Each component C has a unique root \(v_C\), and its terminal nodes with no same-band child are incomparable. Their actual label sets are disjoint, each with size at least \(B^j\), contained in the root stock of size less than \(B^{j+1}\). Therefore there are fewer than B such terminal nodes. Choose one actual apex from the stock of each terminal, and add a library group \((S_{v_C},a)\) for each. Distinct groups are counted even if some apices happen to coincide. For every physical label p, the nodes containing p are its unique root-to-leaf path with nonincreasing stock sizes; at most one component root from any band can contain p. Thus the number of library stock memberships of p is at most
\[
                    B(1+\lfloor\log_B N\rfloor)
                       =O_{\theta_0}(N^{\theta_0}).
\tag{4}
\]
The arbitrarily long fine geometric depth of that path carries **no extra factor**. This uses only stock containment and exact cardinalities, so applies to compressed or uncompressed spatial quad/octrees and arbitrary strongly unbalanced cluster trees.

### 3.1 A comb-spine extraction with a deterministic near-tip apex

Suppose a row has a sequence of distinct marked labels assigned to nodes on a single downward spine of this tree, each assigned label belonging to the stock of its assigned node (one may, for example, assign marks to side-branches of a spatial comb). There may be arbitrarily many nodes on that spine. At least \(1/(1+\lfloor\log_B N\rfloor)\) of the assigned labels lie at one size band. The visited nodes of this band form a contiguous subpath in one component C. Let v be the last visited node of that subpath, and choose a same-band terminal descendant of v (if v is terminal choose it). Then its predetermined apex \(a\in S_v\), and the library group \((S_{v_C},a)\) contains every selected band mark. This is a finite bounded-multiplicity **common apex near the tip**, even if the row itself followed arbitrarily many deep scales before this band. No row-dependent apex chosen arbitrarily in ambient space is added to the library.

If enough selected band marks have angular box dispersion in one chart around this deterministic apex (discarding the apex label itself if needed), theorem (2) applies. The pigeonhole is only over size bands, bounded for fixed \(\theta_0\), not the number of spatial shrinking steps. This is a genuine comb-spine bookkeeping mechanism, but the remaining angular dispersion is substantive and not automatic.

### 3.2 A sufficient buffered transfer from a row-tip direction chart

For a spatial tree, suppose the row has a reference tip \(a'\) in a small physical cube containing the stock of v, and the diameter of that cube is \(d\). The selected deterministic apex lies in the same cube, so \(\|a-a'\|_\infty\le d\). For a mark p in the positive-x chart about a', write \(x'=(p-a')_x\), \(|Y'|,|Z'|\le1\). Assume \(x'\ge L_b d\) with fixed \(L_b>2\), and the mark is away from angular chart boundaries by at least \(4/(L_b-1)\). The new x is at least \(x'-d>0\), and exactly
\[
 \left|\frac{p_y-a_y}{p_x-a_x}-\frac{p_y-a'_y}{p_x-a'_x}\right|
 \le \frac{2d}{x'-d}\le\frac{2}{L_b-1},
\tag{5}
\]
likewise for the other angular ordinate. The chart is retained. If marks occupy a reference angular box of respective positive widths \(w_1,w_2\), enlarging each by the buffer in (5) on both sides contains all new marks. The coordinate perturbation after mapping into the reference normalized box is ≤\(2/((L_b-1) w_j)\). Consequently if the reference normalized projected set has fixed narrow-line contamination ξ at width δ, and these two relative perturbations are at most δ/20, the new normalized expanded box has line-contamination at most ξ at width δ/4. Indeed the expanded-to-original normalized affine map has diagonal coefficients at most \(1+4/((L_b-1)w_j)\le1+\delta/10\), and each perturbed point is within δ/10 in Euclidean norm of its old point, so inverse image strip width and perturbation together remain <δ. Constants can be decreased for the final endpoint as needed. This transfer requires actual angular buffer relative to the box widths, not merely large radial separation in absolute terms. For fixed raw angular dispersion the widths can of course be chosen constant.

This explains why the apex library can replace a row-specific deepest tip in the robust comb situation; an extremely narrow angle comb with no such buffer/dispersion remains open. A reference tip lying arbitrarily far from the chosen node is outside this argument.

## 4. Exact physical and tree controls

The replay constructs actual balls through a common translated apex and rational points at truly lacunary positive radial scales, with varying two-coordinate angular patches (not a claim of the theorem's conservative large-sample dispersion parameters). The physical signs and their exact divided-score differences (3) are verified, not inferred from asymptotic angular dominance. It includes direct rational checks of (5) under small apex shifts and chart preservation. The tree tests include arbitrary unary depth, fully unbalanced combs, and irregular branching trees; root/terminal band components and the bound (4) are exhaustively checked for those finite banks, including prefix/spine extraction from actual stock partitions. The theorem follows from the exact identities and entropy proof, not just these controls.

## 5. Limits

No assertion is made that all arbitrary real low-codegree rows admit a suitable local cube or this angular common-apex dispersion. A row may have extreme comb concentration in angular coordinates as well as physical space, where the current common-height argument can fail. Nor does (2) itself prove a matching lower bound for full strong nets. The role of the new library is to remove arbitrary stock-tree depth from apex availability and group multiplicity; the role of (3) is to avoid precision-conditioned radial-window representations. The remaining geometry is real, not an artifact of absolute coordinate bit costs.
