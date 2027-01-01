# Ordinary balls in R³ have unbounded chromatic number even at arbitrarily large exact uniformity

## Result and external question
For every pair of integers c>=1 and k>=2 there exists a finite set P of distinct points on the fixed smooth saddle surface z=(x²-y²)/2 in R³, and a finite collection of ordinary balls, such that every c-coloring of P has a monochromatic exact k-point trace of one of those balls. All incidences can be made strict; the points can lie in an arbitrarily small neighborhood of the origin. Consequently the answer to Problem 6.5 (also listed as Problem 9.7) in Damásdi, Keszegh, Pach, Pálvölgyi and Tóth, *Coloring Geometric Hypergraphs: A Survey*, arXiv:2512.09509v1, 10 December 2025, is negative: the primal heavy chromatic number of ordinary balls in R³ is infinite. The problem as printed asks whether χ_big is finite for balls in R³; the conclusion here is for variable radii, not unit balls. Source: https://arxiv.org/html/2512.09509v1#S6 (also §9).

The combinatorial construction used below is the ordered stage forest of Gábor Damásdi, *Coloring Questions on Axis-Parallel Rectangles and Arithmetic Progressions*, arXiv:2602.18235v1, 20 February 2026, §2 and Lemma 2.1, source https://arxiv.org/html/2602.18235v1#S2. His §3 realizes it by axis-parallel rectangles. We give a different geometric realization by axis-parallel ellipses that does NOT assume arbitrary monotone coordinate changes preserve ellipse traces. The bridge from that ellipse realization to actual ordinary balls is a direct local saddle calculation. This is an independent candidate mathematical solution; external peer review and priority are not asserted.

## 1. A stage-forest amplification (Damásdi 2026, restated)
For a fixed k>=2 we induct on c, constructing a k-uniform hypergraph H_c not properly c-colorable. H_1 is one k-point edge. Assume H_{c-1} on m vertices is not properly (c-1)-colorable, with a fixed order of its m labels.

Construct an auxiliary forest with m^k roots. An ordered stage of level j, 0<=j<=k-1, consists of m^{k-j} vertices, all at level j from their tree roots. The root stage is level 0 and its vertices have lexicographic labels (i_1,...,i_k) in [m]^k. Partition each stage into consecutive blocks of m vertices. If j<k-1, create a new child stage for every choice of one vertex from each block. The chosen vertices each receive one child in this new stage, and their children inherit their order. Thus each child stage has m^{k-j-1} vertices. Every vertex belongs to exactly one stage; different choices create disjoint child stages, even when they share some parents. All children of the vertices of a stage are created together when processing that stage. Stop at level k-1.

The hyperedges are:
(i) all full root-to-level-(k-1) paths, each of k vertices;
(ii) in every block of every stage, a copy of H_{c-1} with its order matched to the block order.
If this hypergraph had a proper c-coloring, each stage block would contain every color (otherwise the copy of H_{c-1} would be properly (c-1)-colorable). Fix a color, say red. At the root stage choose a red vertex from each block. The construction gives a child stage of exactly those selected parents. Choose a red vertex from each block of that child stage and repeat. After k-1 steps, one obtains a full root-to-level-(k-1) path all red, contradiction. This is the original combinatorial amplification; the novelty below is its realization by the smaller class of axis-parallel ellipses and then balls.

## 2. Geometric lemma: an arbitrary stage forest admits disk path witnesses with arbitrarily small horizontal displacement
A finite stage forest here has an ordered root stage with distinct prescribed x coordinates on one horizontal line. Each later distinct stage is indexed by a prescribed selection of vertices from one previously created parent stage; it contains one child of each selected vertex. All child stages of a single parent stage are created simultaneously. Every nonroot vertex has one parent, every vertex belongs to a unique stage, and the resulting forest is finite. Process stages in any topological order, with root stage first.

**Lemma.** The vertices can be placed in R² so that each stage lies on its own horizontal line, each nonroot point has x-coordinate arbitrarily close to and smaller than that of its parent, and for every vertex v there is a disk W_v selecting exactly the vertices along its ancestor path, with v on its boundary, all its proper ancestors strictly inside, and every other placed point strictly outside. The witness disk may have the same radius along an entire tree (different roots may start with different radii). Every future insertion preserves the existing witness incidences. The prescribed horizontal bounds on shifts can be any positive numbers, independently of the final number of stages.

**Proof.** Initially place the roots at their prescribed positions on a horizontal line. For each root p choose a positive-radius small disk W_p with p on the lower semicircle boundary, tangent slope m_p>0 there, and all other roots strictly outside. This is always possible by choosing the radius less than one third of the minimum distance between roots. In coordinates, for slope m>0 its unit outward normal at that lower-boundary point is n(m)=(m,-1)/sqrt(1+m²), so the center of a disk of radius R with p as contact is p-R n(m).

Now take an unprocessed placed stage S, at height y_S. At this moment each of its vertices has no placed descendants, since all children will be created during the current processing. Choose distinct heights for all child stages of S,
    y_j = y_S - d_j,    delta <= d_j <= 2 delta,
where delta>0 is sufficiently small that the new stage lines differ from every existing stage line. There are finitely many child stages, so this is possible, including when S is not the lowest already placed stage. All children in one new stage receive precisely its common height.

For each parent p=(x_p,y_S), let W_p be its current disk of radius R_p and positive lower-boundary tangent slope m_p. Use the strictly concave auxiliary graph
    g_p(x)=y_S-delta/2 + m_p (x-x_p) - K (x-x_p)^2,
with any fixed K>0 (take K=1). For each child of p assigned to the j-th child stage, put it at q=(x_q,y_j), where x_q<x_p is the unique solution g_p(x_q)=y_j. It exists because on x<=x_p the graph is strictly increasing as a function of x (derivative m_p-2K(x-x_p)>0), goes to -infinity as x tends to -infinity, and its value at x_p is y_S-delta/2 > y_j. Put Delta=x_q-x_p<0. The equation gives
    |Delta| <= (3 delta)/(2m_p),
and in particular every child's horizontal shift is arbitrarily small as delta tends to zero. Different child-stage heights give distinct positions for siblings. Choose delta small over the finite parents and stages to retain every inherited stage order, if desired, as well as any prescribed horizontal upper bound.

At q define m_q=g_p'(x_q)=m_p-2K Delta>0. Let W_q have radius R_p and center q-R_p n(m_q), so q is on its lower semicircle boundary with tangent slope m_q. We check all incidences by strict inequalities, including the crucial parent and sibling checks.

First, W_p excludes each new child. Its power at q is
    ||q-p||² + 2R_p n(m_p)·(q-p).
Here n(m_p)·(q-p)=(delta/2+K Delta²)/sqrt(1+m_p²)>0. Thus the old witness of the parent strictly excludes all its children.

Second, W_q strictly contains p. Its power at p is
    ||p-q||² + 2R_p n(m_q)·(p-q),
and substitution from g_p gives
    n(m_q)·(p-q)=(-delta/2+K Delta²)/sqrt(1+m_q²).
Since Delta=O(delta) and y_j-y_S=O(delta), the first squared term is O(delta²), while the second term is strictly negative of order delta. Thus for sufficiently small positive delta the sum is negative. The constants may depend on p and R_p; there are finitely many parents, so one delta works for all.

Third, W_q strictly excludes every other sibling q'=(x',g_p(x')). Strict concavity gives the exact identity
    g_p(x')-g_p(x_q)-m_q(x'-x_q)=-K(x'-x_q)^2<0 .
Hence n(m_q)·(q'-q)=K(x'-x_q)^2/sqrt(1+m_q²)>0, and the power of q' in W_q is positive. This argument does not require a lower graph to be defined over the other sibling's abscissa.

Fourth, the center of W_q tends to the center of W_p as delta tends to zero: q tends to p and m_q tends to m_p. Thus all the proper ancestors of p stay strictly inside W_q, and all previously placed nonancestors stay strictly outside, by the strict old margins. Children of different parents p' in the same stage converge to p', which is a previously placed point strictly outside W_p (two different vertices in one stage have the same tree depth and cannot be ancestors of each other). Hence they also stay strictly outside W_q for sufficiently small delta. This holds simultaneously for the finitely many new children.

Finally every older witness W_v continues to exclude the new points unless its endpoint v is the parent p of such a child, in which case the first check already proves exclusion. Indeed, because S was unprocessed, none of its parents has any previously placed descendant. Thus every p in S different from v is strictly outside W_v, and its new children are sufficiently near p to remain outside. Existing old incidences otherwise do not change. This justifies the induction without assuming that a point strictly inside an old witness could be harmlessly subdivided later: exactly the unprocessed-stage property prevents that issue.

After the finite forest is complete we have the desired disks. For every full path edge, expand the disk radius slightly so its terminal boundary vertex is strictly inside while all the finitely many outsiders remain strictly outside. The path witnesses for earlier shorter paths need not be used as hyperedges. This leaves a positive strict incidence margin for every full path, and finishes the lemma.

## 3. Multiscale ordering: realizing all transversal blocks by axis-parallel ellipses
We prove inductively that H_c has a strict realization by axis-parallel ellipses, with a prescribed vertex order which can be used as the template order for the next induction. At c=1 a single ellipse containing the k distinct vertices works. We may always perturb slightly to obtain distinct x coordinates because all relevant incidences are strict. Take the actual x-order of this realization as its template order.

For the induction assume a strict axis-parallel ellipse realization of H_{c-1} on the m ordered template points (X_i,Y_i), i=1,...,m, X_1<...<X_m. By a horizontal affine normalization we may suppose 0<=X_i<=1 and the minimum gap eta between consecutive X_i is positive. All template ellipses are bounded and there are finitely many. Strictness permits a common positive tolerance e such that moving every template point's x-coordinate by at most e, while keeping its y-coordinate fixed, preserves all template incidences in these fixed ellipses. For instance choose e sufficiently small by continuity of the finite power values. Fix also M sufficiently large that every template ellipse's horizontal projection is contained in [-M,M].

In the new root stage give the lexicographic root label (i_1,...,i_k) the x-coordinate
    X_root = sum_{l=1}^k lambda_l X_{i_l},
where lambda_1=1 and lambda_{l+1}=q lambda_l with q>0 chosen sufficiently small. In particular q/(1-q) < eta/4 and < e/4, so lexicographic order is exactly x-order. Apply the disk path lemma with each per-edge horizontal displacement smaller than e lambda_k/(4k), choosing additional smallness if necessary for inherited orders. Every stage is on a distinct horizontal line, every full path has a strict disk witness, and every vertex's x is within e lambda_k/4 of its root's x.

We now show that the template can be copied into EVERY stage block without an arbitrary x-axis reparameterization. By the construction, every stage of level j is naturally indexed, in its inherited order, by the prefixes (i_1,...,i_{k-j}) of the root labels: induction on j proves this because selecting one vertex from each consecutive block removes precisely the last remaining digit. The earlier root labels of these stage vertices agree with the indicated prefixes; their remaining j root digits may vary freely from one stage to another. Put L=k-j. A block of m consecutive points in this stage fixes (i_1,...,i_{L-1}) and varies i_L=1,...,m. Define its common horizontal base b=sum_{l<L}lambda_l X_{i_l}. The actual abscissa of the block vertex with last digit i satisfies
    |x_i-(b+lambda_L X_i)|
      <= sum_{l>L}lambda_l + e lambda_k/4
      < e lambda_L/2,
after reducing q if necessary. The first error is the arbitrary fine root-label tail, and the second the path-embedding displacement. This estimate holds uniformly for every stage, every selection of ancestors, and every block.

For each block in a stage of height y_S, choose the final y-coordinate of its i-th point to be y_S+mu Y_i with mu>0 very small. Replace the template ellipses for this block by their affine images under (X,Y) -> (b+lambda_L X,y_S+mu Y). These remain axis-parallel ellipses, and by the preceding normalized x-error bound and the exact template Y_i values they correctly realize every transversal hyperedge on that block. No point from a different block of the same stage is included: the bases of two distinct blocks differ by at least (eta/2)lambda_{L-1} (when L>=2), by the lexicographic gap and the small tail sum. This is arbitrarily large relative to M lambda_L when q is small. More explicitly, reduce q so (eta/2)lambda_{L-1} > (2M+4+2e)lambda_L; then every point of another block lies outside the scaled ellipse's horizontal projection. If L=1 there is only one block.

No point in a different stage is included either: the original stage heights are distinct, and the finite template ellipse vertical projections and the vertex vertical coordinates can be scaled by mu so that every block ellipse and its block points lie in a disjoint thin horizontal neighborhood of that stage. Finally choose all these vertical scalings sufficiently small that all previously obtained STRICT full-path disk incidences are preserved, since there are only finitely many points and witnesses. Disk witnesses are themselves axis-parallel ellipses. Therefore all required hyperedges of H_c are actual strict axis-parallel ellipse traces. Any additional unintended traces do not weaken the chromatic lower bound. If a few x coordinates of different stages happened to coincide, a last simultaneous generic sufficiently small perturbation separates them while preserving all strict traces, giving the template order for the next induction.

This completes the induction. Notice that the horizontal multiscale matching is essential: unlike rectangles, axis-parallel ellipses are not invariant under arbitrary monotone reparameterization of x. The proof uses only translations and horizontal/vertical affine scalings of the actual fixed template, plus strict incidence stability for the small x discrepancy.

## 4. Exact transfer from all axis-parallel ellipses to ordinary balls in R³
Let U be any finite planar point set and E any finite family of strict axis-parallel ellipse witnesses. For each ellipse multiply its defining positive-diagonal quadratic inequality by a positive scalar so it has form
    F(x,y)=A(x-x_0)^2+B(y-y_0)^2-K<0, A,B,K>0, A+B=2.
Write t=(B-A)/2, so -1<t<1, and C_0=A x_0²+B y_0²-K. Put every planar point on the SAME saddle patch
    P_delta(x,y)=(delta x, delta y, (delta²/2)(x²-y²)).
For this ellipse choose a Euclidean sphere center and squared radius
    c_delta=(delta A x_0, delta B y_0, t),
    R_delta²=t²+delta²(A² x_0²+B² y_0²-C_0).
Then direct expansion gives the exact identity
    ||P_delta(x,y)-c_delta||²-R_delta²
      =delta² F(x,y)+(delta^4/4)(x²-y²)^2.
If t!=0 the radius squared is positive for all sufficiently small positive delta. If t=0, then A=B=1 and R_delta²=delta² K>0 exactly. Since all F-signs on the finite stock and finite family are strict, there is a common sufficiently small positive delta such that the nonnegative fourth-order error is smaller than the absolute strict margin for every incidence. Hence every ellipse trace is reproduced exactly by its real ordinary ball, without any unintended extra selected labels in that witness. These are variable-radius balls; they can all be made bounded in radius (indeed less than 1 for a common sufficiently small delta because |t|<1 and the family is finite), but they are not required to be congruent.

Apply this transfer to the axis-parallel ellipse realization of H_c from §3. Any c-coloring produces a monochromatic H_c edge, and the corresponding ordinary ball contains exactly its k vertices. This holds for every c>=1 and k>=2. As the points can be placed arbitrarily near the saddle origin by taking delta smaller, the result is an arbitrarily local ordinary-ball phenomenon. Finite strictness also permits generic small perturbations of the ordinary stock if desired; no general-position assumption is needed.

For every fixed heavy threshold m>=2 take k=m. For every c there is a finite ordinary-ball point stock whose hypergraph of all traces with size at least m is not c-colorable. Therefore no finite heavy chromatic bound exists, answering the cited Problem 6.5/9.7 in the negative. The stronger exact-uniformity statement is already proved. This does not settle unrestricted H(16,3) or the distinct question for unit balls.
