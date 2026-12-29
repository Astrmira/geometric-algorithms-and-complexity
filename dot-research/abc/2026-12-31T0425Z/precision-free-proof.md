# C7 arbitrary-precision O(q log q) on fixed skew lines with ordinary projection critical points

Use the fixed pairwise-skew independent-direction bounded-span model of analytic-proof.md. Let μ_A,μ_B,μ_C be projected signed arclength coordinates of the ball center, D_g the squared distance to line g, and Z the real common-distance curve D_A=D_B=D_C in a compact neighborhood of the bounded interior-witness center region. The earlier proof establishes that Z is a smooth real curve and that no tangent vector has only one nonzero projection coordinate component. Hence at most one projected coordinate can have zero derivative at any given point of Z.

Assume additionally that every projection critical point on this relevant compact curve neighborhood is ordinary quadratic: whenever one projection has derivative zero along Z, its second derivative in any valid regular local parameter is nonzero. The case of no projection critical points is included. Equivalently for the proof, the small-mesh witness charts are covered by finitely many regular or ordinary-quadratic-critical local charts with uniform fixed constants. Under this additional assumption, every linear family of singleton-per-group ball traces has

\[
 O(q\log(2+q))
\]

requests, independently of the minimum spacing or coordinate precision. This is useful for meshes with double-exponentially small gaps where the general O(q log log(2+1/ρ)) bound can be weaker. It does not require any finite precision, and does not assume equally spaced sites.

The compact fixed-geometry bounds, the loss of at most 6q endpoint traces, the large-mesh O(q) removal, and the exact O(h²) common-distance proximity are as in analytic-proof.md. Recall h=max of the three selected interior nearest-interval lengths. The pairwise linearity assumption is essential to the charging argument below.

## 1. The exact additional two-line relation

Fix a maximum-length group A and call other groups B,C. The unique anchors on B,C whose difference is λu_A satisfy λ≠0, as their lines are skew. In the independent projection coordinates, F_{BC}=D_B-D_C is affine in μ_A with derivative a nonzero constant. Indeed varying μ_A alone changes the center along w with u_B·w=u_C·w=0, and the derivative of F_{BC} is 2(p_C-p_B)·w, equal to 2λu_A·w≠0. The remaining dependence on μ_B,μ_C is polynomial of degree at most two. Thus there is a fixed smooth function φ (a polynomial of degree at most two in these coordinates) such that

\[
 F_{BC}(z)=\kappa\,[\mu_A(z)-\phi(\mu_B(z),\mu_C(z))]
\]

with nonzero constant κ. Since real ball inclusion of the chosen singletons gives 0<R-D_g<h_g², every actual trace satisfies

\[
 |\mu_A-\phi(\mu_B,\mu_C)|\le K(h_B^2+h_C^2).
\]

This stronger two-line residual uses the actual B,C mesh widths, not the A width, and does not presume the witness lies exactly on the curve. The function φ is Lipschitz on all chart domains needed below.

## 2. Regular-other-groups chart; balanced-tree charging

Choose a local curve chart in which the other two coordinates μ_B,μ_C are regular, and use parameter t=μ_B (up to fixed translation or orientation), with curve C projection g(t) bi-Lipschitz on a slightly enlarged domain. There is no requirement on the A projection's derivative. On the smaller chart actual witness center z has a nearby curve center p with the **same** μ_B and difference of projections O(h²) by the inverse-function construction. Transform the actual μ_C to its parameter t_C=g^{-1}(μ_C), and write t_B for actual μ_B parameter. Thus

\[
 |t_B-t_C|\le O(h^2).
\]

Each B label's nearest interval in t has length b=h_B. Each C label interval transformed by g^{-1} is disjoint from the other transformed C label intervals and has length c comparable to h_C, hence c=O(h). We can restrict to sufficiently small h with witnesses in smaller chart domains so that the relevant full nearest intervals are contained in enlarged transformation domains; the compact chart cover provides a fixed positive boundary margin, and all physical interval lengths are ≤h. A chart may include only labels whose intervals meet its smaller witness region; other labels can be omitted from that chart's tree.

Use as nominal position x of each B label, and y of each C label, the midpoint of its respective transformed interval. Then for each actual trace in the chart,

\[
 |x-y|+b+c=O(h).
\]

The following counting argument will also be reused when the t_B,t_C difference is only O(h) and c≤O(h). Form a rank-balanced binary tree of all relevant B and C midpoint records (at most 2q records); ties are put in any fixed order. At every internal node split by the middle rank, taking a real split coordinate s between the two adjacent midpoint values (equal values are allowed). Every B/C pair is separated first at a unique node, its lowest common ancestor in this tree. Assign each trace to that node. Charge it to the farther record in the following precise sense: choose the one of its B,C labels maximizing r_label=|midpoint-s|+transformed interval length. Write r for this maximum. Then s lies between x and y, so r=O(h), and r>0.

Both actual t_B and t_C lie within O(r) of s, since each lies in its own transformed interval around its nominal midpoint. The actual physical μ_B and μ_C are thus within O(r) of their reference chart values at s (g is Lipschitz). Both physical widths h_B,h_C are also O(r) (as g is Lipschitz on the transformed C interval). Since all widths are bounded, the two-line residual of Section 1 gives

\[
 |\mu_A-\phi(\mu_B(s),g(s))|\le K' r.
\]

The reference depends only on the node, not the pair. Moreover h_A=h≥c_0 r. For a fixed charged record at its assigned node, r is its own fixed distance-plus-width and does not vary with the partner. Hence the possible A intervals are pairwise disjoint, each of length at least c_0 r, meeting an interval of length 2K'r about the node reference. There are at most 2+2K'/c_0 such A labels. For each there can be at most one trace with the charged label, by pair uniqueness. Thus each record receives O(1) charges at each ancestor node. The balanced tree has depth O(log(2+q)), so all traces assigned this chart number O(q log(2+q)). This bound has no dependence on the ratio of largest to smallest mesh gap.

## 3. Ordinary quadratic-critical chart; signed square-root and the long-interval alternative

If the critical projection is that of output group A, both other groups are regular by the no-axis-tangent result and Section 2 applies directly.

Otherwise A is regular, as is one other group; call that other group B and the quadratic-critical group C. Use the regular parameter t=μ_B minus the critical parameter, changing sign if necessary. Split the chart into the two sides t≥0 and t≤0, orienting t≥0 on each side. The actual curve projection μ_A=f(t) is bi-Lipschitz across a slightly enlarged chart because A is regular. The C projection g(t) is smooth, g'(0)=0 and g''(0)≠0. On the t≥0 side, after shrinking a fixed chart, |g'(t)| is between positive constant multiples of t and its sign is fixed. Extend this branch across zero by reflection:

\[
 g_{\rm ext}(-t)=2g(0)-g(t),\qquad t\ge0,
\]

with g_ext(t)=g(t) for t≥0. This is strictly monotone and Lipschitz on the fixed symmetric parameter interval, and it satisfies the quadratic inverse modulus

\[
 |g_{\rm ext}(s)-g_{\rm ext}(t)|\ge c\,|s-t|^2.
\]

Indeed its derivative absolute value is bounded below by a constant times |u| away from zero. Integrating this lower bound over an interval, including one crossing zero, gives the displayed estimate (the least integral of |u| over an interval of length L is L²/4). It is important to use this signed extension rather than clip an out-of-range C site to the extremum, which would collapse distinct intervals. The smaller chart is enclosed strictly inside the extended domains so sufficiently small whole site intervals are in range. The extended function need not describe the actual curve on the opposite side; only its monotonicity, Lipschitz bound, and agreement with the chosen actual branch are used.

Use the regular inverse t_A=f^{-1}(μ_A) and the signed inverse t_C=g_ext^{-1}(μ_C). As before t_B is the actual parameter of the nearby curve center p (preserved exactly by the inverse-function chart). Since physical projections differ from p by O(h²),

\[
 |t_A-t_B|=O(h^2),\qquad |t_C-t_B|=O(h).
\]

The transformed nearest intervals of A are pairwise disjoint, of length comparable to h_A; the transformed C intervals are pairwise disjoint, with lengths c that need not be comparable to the physical h_C. But h_C ≤ Lc since g_ext is Lipschitz. Split traces into two classes.

* **Long transformed C interval:** c≥h=h_A. For a fixed A label, its transformed interval has length O(h), and the actual t_C is within O(h) of that interval (by the two displayed estimates). Possible transformed C intervals have lengths≥h and must meet an interval of length O(h). Pairwise disjointness bounds their number by a constant. Each (A,C) pair occurs at most once. The long-transformed class contributes O(q) in this chart.
* **Short transformed C interval:** c<h. Here B transformed width b=h_B≤h, C transformed width c<h, and the nominal B/C midpoint difference is O(h) by |t_C-t_B|=O(h). Thus all the inputs to the balanced-tree charging of Section 2 hold, with the Lipschitz extension g_ext in place of g. The reference at a node split s may now use the extended opposite side, but Section 1's exact polynomial φ is defined there also; the identity of the reference with an actual tangent-curve point was not used in the tree charging. Physical μ_C=g_ext(t_C), h_C≤Lc and μ_B is the regular t coordinate, so the estimates of Section 2 apply verbatim. This contributes O(q log(2+q)).

This treats ordinary quadratic-critical points without a quantitative lower bound on the vanishing projection derivative, including arbitrarily fine clusters near the critical value.

## 4. Compactness and scope

Each point of the compact relevant zero curve admits one of the finite local chart choices above: regular all coordinates, or exactly one zero projection derivative with nonzero second derivative. For each choice of largest group, use one regular coordinate among the other groups for the inverse-function chart coordinate. If both others regular use Section 2; otherwise the largest group is regular and one other projection is ordinary quadratic, use Section 3. Shrink/enlarge the chart domains as in analytic-proof.md and cover compactly by finitely many smaller charts. A sufficiently small fixed h cutoff ensures actual center residuals are covered and the whole relevant nearest intervals are inside the needed extended ranges. Each actual trace is assigned to one chart and one largest group by any deterministic tie-breaking. Summing the per-chart count over finitely many fixed choices, and adding endpoint and large-mesh O(q), proves the theorem.

If the compact common-distance locus contains a projection with identically zero derivative on a component or a higher-order critical point, the stated hypothesis may fail. The earlier general spacing-dependent theorem remains valid regardless. The present result is not a claim that all fixed skew line arrangements satisfy the ordinary-critical hypothesis.

## 5. Actual regular and critical controls; higher-order obstruction

The earlier replay-analytic.py provides exact ordinary skew-line diagonal lower constructions and non-axis tangent controls. The new derivative control below takes three mutually perpendicular-direction skew lines

\[
 A=(x,0,0),\quad B=(0,y,b),\quad C=(c,d,z),
\]

for which the common-distance equations are

\[
 x^2-y^2-2bz+b^2=0,\qquad
 (x-c)^2-2dy+d^2-z^2=0.
\]

At the rational configuration b=4,c=-1,d=2 and center (x,y,z)=(1,1,2), both equations vanish, all three distances squared are five, the common-distance tangent has (x',y',z')=(1,1,0), and with x as regular parameter the implicit derivatives are y''=2/3,z''=-1/6. This is a genuinely ordinary quadratic critical projection C on three skew lines.

Higher-order critical points are real, not merely a missing genericity argument. Use b=2+sqrt(5), c=-1, d=2sqrt(2), center (1,sqrt(2),2) on the same orthogonal-direction line model. Both equations vanish exactly by b²-4b-1=0 and d=2sqrt(2). Distances squared are all six. With x as parameter, differentiating gives y'=1/sqrt(2), z'=0, y''=1/(2sqrt(2)), z''=0, and z'''=-3/[4(b-1)]≠0. Thus the C projection is genuinely cubic-critical. Our square-root chart theorem deliberately does not cover it.

The exact replay-precision-free.py verifies these derivative identities in Q and Q(sqrt(2),sqrt(5)), checks the balanced-tree charging arithmetic on exact nonuniform interval banks, and does not numerically approximate the critical curves. As always the analytic completeness follows from the proofs, not the finite replay.

The replay additionally uses exact rational bisection on the local implicit common-distance equations near the rational quadratic-critical center to choose actual foot-site configurations, with independently rounded rational ball centers and positive exact radius² between the designated and undesignated distances. It checks 14 genuine skew-line banks at q=3,5,7,12,16,24,32, both uniform and dyadic scales, for a total of 12,498 strict squared-distance signs. SymPy verifies the rational and quadratic-field derivative identities exactly. The signed-quadratic inverse modulus is checked for 11,628 rational pairs crossing and avoiding the critical point. A separate interval charging control on 28 highly nonuniform exact banks checks 15,973 candidate pairs in 1,224 charge buckets (maximum observed distinct output A labels per bucket two). These latter controls are synthetic arithmetic, not geometric lower or upper estimates. Native replay exit zero; exact output in results-precision-free.json.
