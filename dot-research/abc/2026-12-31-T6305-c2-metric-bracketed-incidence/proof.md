# C2: a scale-free metric edge bound and actual ball incidence through robust two-scale projected brackets

## 1. A dimension-free metric counting lemma

Let a finite metric stock P have N distinct labels at distinct metric points. Let a simple undirected graph on P have the following local lacunarity condition: for every vertex p and every r>0, at most D incident edges have metric length in [r,2r). No metric aspect ratio or ambient dimension assumption is needed. Then
\[
                         |E|\le3DN(1+\lfloor\log_2 N\rfloor).      \tag{1}
\]

To prove it, charge an edge pq of length d to whichever endpoint has fewer stock labels in its closed metric ball of radius d/4 (ties assigned consistently). Fix one endpoint p, list all edges charged to it in increasing length, and greedily keep the shortest currently ungrouped edge of length d; group all remaining charged edges of length in [d,8d) with it. Each group has at most 3D edges. Consecutive kept lengths d,d' satisfy d'≥8d. If q is the other endpoint of the earlier kept edge, the stock balls at p and q of radius d/4 are disjoint by the triangle inequality. Both are included in the stock ball at p of radius d'/4, because d+d/4≤d'/4. The earlier edge was charged to p, so the q-ball has cardinality at least that of the p-ball. Consequently the p-ball's cardinality at least doubles at each kept step. It starts at at least one and ends at most N, so there are at most \(1+\lfloor\log_2 N\rfloor\) groups. Summing proves (1). This is not a packing or coordinate-bit argument; even an arbitrarily deep lacunary star is allowed. Moreover the logarithm in (1) is genuinely necessary for this abstract shell condition, already on a real line: take the $N=2^d$ points $\sum_{j=0}^{d-1}b_j4^j$ with binary digits, and join pairs differing in exactly one digit. Every vertex has one edge of each length $4^j$ and at most one in each factor-two shell, while the graph has $Nd/2$ edges. This is an actual Euclidean length construction, not a substitution of graph distance.

## 2. Robust projected variance brackets for real ball rows

Let P be an actual three-dimensional stock. Fix one common orthogonal projection \(X\in\mathbb R^2\) and complementary z-coordinate. Let B be any actual open ball, and denote its stock trace by the same letter. For each row i choose a distinct marked label set \(S_i\subseteq B_i\) of size m_i. Assume
\[
       |S_i\cap B_j|\le s_i\quad (i\ne j),                         \tag{2}
\]
where this counts actual hits in B_j whether marked there or not. Also assume each distinct stock-label pair belongs to at most λ original rows. Distinctness of the points is essential only to use the ambient Euclidean metric in (1).

Fix p∈S_i. For any convex combination of marked labels \(q_\ell\in S_i\setminus\{p\}\) whose projected barycenter is exactly X(p), define
\[
             h=\sum_\ell w_\ell (z(q_\ell)-z(p)),\qquad
             V=\sum_\ell w_\ell\|q_\ell-p\|^2>0 .
\]
Here \(w_\ell\ge0\), \(\sum w_\ell=1\); zero-weight terms may be omitted. If \(g_i(p)=R_i^2-\|p-c_i\|^2>0\) is the actual power at p, the weighted actual power at these sites is exactly
\[
 \sum_\ell w_\ell g_i(q_\ell)
        =g_i(p)+2(c_{i,z}-z(p))h-V.                               \tag{3}
\]
This is the Euclidean quadratic identity about p; its horizontal linear terms cancel **exactly**. It requires neither a radius approximation nor local normal/curvature normalization.

Fix constants \(0<a<b\) and C≥1 shared across the bank. A marked incidence (p,i) is called robustly bracketed at scale \(r_i(p)>0\) if, after deleting any at most s_i labels of \(S_i\setminus\{p\}\), there exist two such convex combinations of surviving labels, one with V≤a r_i(p)^2 and one with V≥b r_i(p)^2. The witness combinations may vary with the deletion. This property is on actual projection geometry; the chosen scales need not be comparable between rows.

Consider two rows i,j containing the same p as robustly bracketed mark, with centers on the same strict side z>z(p). Remove from the two i-combinations all i-marks shared with j, which is permitted by (2). (The shared p itself is already excluded from combinations.) Their weighted own score is strictly positive and their weighted score in j is nonpositive because every surviving combined label misses the actual ball B_j. Define the two affine functions of the single variance parameter V
\[
   L_i(V)=\frac{V-g_i(p)}{2(c_{i,z}-z(p))},\qquad
   L_j(V)=\frac{V-g_j(p)}{2(c_{j,z}-z(p))}.
\]
At both chosen variance values we have \(L_i(V)<h\le L_j(V)\) by (3). By linearity of \(L_j-L_i\), the strict inequality \(L_i<L_j\) holds throughout the whole nonempty closed interval \([a r_i(p)^2,b r_i(p)^2]\), regardless of which witnessing combinations were chosen after deletion. Interchange rows to conclude that their bracket intervals are disjoint (even at endpoints). For centers both strictly below p reflect the z-axis and obtain the same conclusion. When both centers have height exactly z(p), (3) has no h term, giving \(V<g_i(p)\) from own and \(V\ge g_j(p)\) from competitor. Reversing i,j contradicts these strict orders. Thus at most one bracketed row center exactly at p's height is possible among all rows containing that p.

This proves a true lower-envelope interval exclusion at a labelled common point: each strict center side has pairwise disjoint variance intervals. The result still holds if full traces project outside the line or plane supporting the chosen marks, as long as (2) is true.

## 3. Converting variance exclusion into a global sparse incidence bound

For each row i suppose there exists a matching \(E_i\) of at least t_i pairs of its marked labels, such that each pair pq is robustly bracketed at both endpoints, and its actual Euclidean length is comparable to both scales:
\[
 C^{-1} r_i(p)\le\|p-q\|\le C r_i(p),
 \quad C^{-1} r_i(q)\le\|p-q\|\le C r_i(q).                        \tag{4}
\]
A matching means no label is used in two pairs of the same row; this restriction matters.

Form the simple graph of all these pairs, ignoring repeats between rows. At a fixed p and edge shell [d,2d), every participating row's scale \(r_i(p)\) lies in [d/C,2Cd]. Its variance interval is within \([a(d/C)^2,b(2Cd)^2]\) and has fixed multiplicative length b/a. For each strict center side the intervals are disjoint by §2, so their number is at most
\[
       1+\left\lceil\frac{\ln((b/a)4C^4)}{\ln(b/a)}\right\rceil.
\]
The matching prevents any one row from contributing multiple shell-neighbors at p. Add the at most one height-tied row. Thus the graph obeys the hypothesis of (1) with D depending only on a,b,C. Each edge occurs in at most λ actual rows by point-pair codegree. Consequently
\[
                   \sum_i t_i\le O_{a,b,C}(\lambda N(1+\log N)). \tag{5}
\]
In particular if every row supplies one compatible pair, the number of rows is \(O(\lambda N\log N)\); if it supplies a matching of Ω(k) compatible pairs, the number is \(O(\lambda N\log N/k)\). No coordinate precision assumption and no global projection cell or common radius scale enter this theorem. The overlap parameter (2) is used to guarantee competitor-exclusive combinations, not to count the final graph.

## 4. A natural sufficient geometry: quasiuniform collinear projected marks

Here is a concrete implication for the exact-line part of the thin projected geometry in main note 103. It is distinct from arbitrary near-collinear strips.

Fix A≥1 and L≥0. For each row let its m≥k distinct marks project to a line in the common plane, with distinct projected coordinates in their line order \(t_1<\cdots<t_m\). Suppose for some row-dependent spacing h>0 all consecutive gaps lie in [h,Ah], and every pair of row marks satisfies
\[
                  |z(p)-z(q)|\le L|t(p)-t(q)|.                   \tag{6}
\]
Let \(U=\sqrt{1+L^2}\), use \(r=mh\) for all its marked scales, and assume (2) with \(s_i\le m/(1024 A U)\). The threshold k₀ below depends only on A,L. There is no comparison of h between rows.

Every mark of index between \(\lceil m/4\rceil+1\) and \(\lfloor3m/4\rfloor-1\) is robustly bracketed with \(a=1/4096\), \(b=1/64\). To see this, choose one left and one right mark with rank distance between \(q=\lfloor m/(128 A U)\rfloor\) and 2q, after deleting any permitted s_i labels. For sufficiently large m, q≥s_i+1 and these two index blocks exist and survive. If their projected distances from p are α,β, the unique convex combination matching X(p) has weights \(\beta/(\alpha+\beta),\alpha/(\alpha+\beta)\). Its full squared variance is bounded by
\[
            \alpha\beta\le V\le U^2\alpha\beta
\]
by (6) and the exact calculation of the projected squared variance. Both distances in the near choice are at most \(2q A h\le r/(64 U)\), yielding \(V\le r^2/4096\). For the far choice take left and right rank distances between \(\lceil m/8\rceil\) and \(\lfloor m/5\rfloor\). These groups exist for the chosen middle marks, survive the same deletion budget, and give \(V\ge (r/8)^2\). This proves the two robust brackets. No simultaneous choice of endpoints for different competitors is needed.

Now match marks of indices in \([\lceil m/4\rceil+1,\lfloor m/3\rfloor]\) to distinct marks in \([\lceil2m/3\rceil,\lfloor3m/4\rfloor-1]\). Both bands lie among the bracketed marks and contain at least \(m/20\) indices when m exceeds an absolute constant. Their point distances are at least \(mh/4=r/4\) and at most \(UA mh=UA r\), so (4) holds with \(C=\max(4,UA)\). Apply (5). We obtain
\[
  \sum_i m_i\le C_{A,L}\lambda N(1+\log_2 N),
  \qquad
  M\le C_{A,L}\lambda\,\frac{N(1+\log_2 N)}{k}.                  \tag{7}
\]
This is a global actual-ball incidence bound for the stated subclass, with all row projected lines allowed to differ and all actual physical scales arbitrary. The row marks need not exhaust the true traces. For k of order log N and fixed A,L,λ, it is near-linear in N even without any bit bound.

A second simple sufficient model is robust projected barycentric annuli in two dimensions: if p admits convex combinations of points in a near and a far annulus about X(p), with p in each projected hull after deletions and full Euclidean distances comparable to those annuli, then §2 applies directly. Compatible matchings still have to be supplied, so this is a sufficient condition, not a general theorem about all planar projected stocks.

The crucial restriction in (7) is exact projected bracketing together with relative variance spread and both-endpoint comparability. Arbitrarily lacunary projected combs may have no comparably spaced subsequence: projections \(2^{2^j}\), for example, inherit the exponential gap at each successive selected index. Near-collinearity without exact barycenter equality introduces horizontal terms in (3); this proof does not silently discard them. Removing those obstructions is a separate task.

## 5. Independent exact replay

The physical stock consists of six genuine open balls whose centers all lie strictly above the common real mark p=0. Their distinct projected marked lines alternate between the two coordinate axes. Along each row the 2,049 distinct marked projection positions are exactly uniformly spaced at its own integer scale, with step lengths \(1,2^{200},\ldots,2^{1000}\). There are 12,289 distinct real stock labels. To construct explicit balls, choose decreasing positive integers \(l_i\), positive integer intercept numerators \(e_i\), and one large D. Their normalized true scores are
\[
    f_i(X,z)=z-(l_i/D)(\|X\|^2+z^2)+e_i/D ,
\]
corresponding to ordinary centers \((0,0,D/(2l_i))\) and radius squared \((D/(2l_i))^2+e_i/l_i\). The consecutive differences of the e_i numerators put the affine lines' intersection variances strictly between successive physical scale bands. For every noncentral projected mark choose z strictly between its own and any other line evaluation on \(\|X\|^2\). A sufficiently large explicit integer D controls the extra \(z^2\) term, and **all 73,734 actual strict sphere signs** are then checked directly by integer arithmetic. Each noncentral label is a hit of exactly one row, while p is a true common hit; hence pair codegree is exactly one.

The replay checks 12,288 consecutive unit-Lipschitz controls (implying the all-pairs bound by sums along the uniform line), 4,080 actual near and 4,080 far variance comparisons including spare brackets surviving a single deletion, 1,020 true matching edges with both endpoint scale comparisons, and all 60 ordered physical common-p lower-envelope interval endpoint signs. It counts 61,440 actual cross misses and verifies reflected-center signs and a separate height-tied identity control. The common p is deliberately matched to a different actual partner in each row, so genuine incident lengths at it span all six scales. Exact edge-shell checks at p pass.

Finally three independent actual one-dimensional graph stocks with 256 labels each realize the bit-flip sharpness graph just described (base factors \(2^2,2^{10},2^{128}\)). All 3,072 edge charges are computed from exact real distances and closed stock ball cardinalities, with 1,994 successive strict shell-doubling checks. This tests the metric lemma independently of the special ball stock. All sign and distance comparisons are integer/rational in the replay; its largest common coordinate denominator has 2,035 bits.
