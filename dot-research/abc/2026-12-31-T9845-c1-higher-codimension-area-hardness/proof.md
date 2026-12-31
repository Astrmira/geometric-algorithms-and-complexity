# Higher-dimensional ball nets: maximal-scale hardness of a genuine smooth area law through hidden flat coordinates

This is a new genuine AC obstruction, not a singular-measure example. It refutes an unqualified extension of the three-dimensional rectifiable-area intuition to higher codimension and supports (without proving) the two-soft-directions focal conjecture. It does **not** solve or refute the original R³ C1/C2/C3 questions.

## 1. Statement

For every integer m≥1 there is a fixed compact C∞ embedded m-manifold M in R^{m+4}, and a single probability μ equal to normalized m-dimensional area restricted to a positive-area compact subset K⊂M, for which
\[
 \limsup_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}\ge1,
 \qquad h_{\rm iid}(\mu)\ge1\quad\text{a.s.} \tag{1}
\]
The ranges are unrestricted **ordinary actual Euclidean balls** in the ambient R^{m+4}; all deterministic hit points must lie in supp μ=K and all sampled hits are actual labels. In higher ambient d the same example embeds by padding zero coordinates. The coefficient one in (1) is a lower bound imported from sharp physical 3D ball banks; no assertion that one is the sharp universal leading coefficient in the higher ambient dimension is made. If the weaker known physical finite Ω(R ln R) bound is used instead, (1) becomes a strictly positive coefficient, sufficient for the countermechanism.

The manifold may be a smooth graph over the standard sphere S^m in its standard R^{m+1} coordinate subspace, arbitrarily close to that sphere in every prescribed finite collection of C^k norms. At every point of K, all its positive-order graph jets in the three extra coordinates vanish. In particular its local geometry has the same jets as the standard embedded sphere in that subspace, with the same intrinsic metric jets. Nonetheless the hidden coordinate values vary injectively with one fat-Cantor parameter. The measure is not singular relative to m-dimensional area; it is uniform on the specified positive-area compact subset.

For m=1 or 2, flattening the graph to its base sphere by a smooth ambient diffeomorphism sends μ to a law with leading coefficients zero. Indeed ordinary balls on a fixed circle/sphere are arcs/caps (halfspaces on the usual 2-sphere), whose finite point strong-net bounds are linear; the usual compactness transfer gives the same law upper. Thus in particular smooth-coordinate invariance of leading log hardness fails even for **area-AC laws on smooth two-manifolds** in ambient R⁶, strengthening the previous singular-law obstruction (78) in a different ambient setting. No claim about the base spherical law for all higher m is needed for (1).

The finite input is the user's already proved sharp ordinary R³-ball threshold profile, main paper/geometric-transversals/chapters/09-switch.tex thm:profile, b=1 (also the source used in 78/116). It supplies, for each sufficiently large integer L, a finite actual stock and finite true threshold-heavy ball witnesses requiring at least (1−o(1))L ln L strong stock hits. Any finite witnesses with touching exterior points can be strictified by slightly shrinking each radius while retaining its actual inside points. If desired representatives and centers may be perturbed rationally preserving the finite strict inequalities. What follows is the new AC transfer.

## 2. Simultaneous construction of fat source Cantor and arbitrarily compressed hidden physical hard banks

Start with one compact nondegenerate source interval J_0 of length ≤1/2 in a prospective parameter coordinate t. Fix a summable sequence e_j∈(0,1/4), e.g. e_j=2^{−j−2}. At generation j−1 there are P_{j−1} equal-length closed source intervals (P_0=1) and corresponding disjoint closed hidden boxes in R³ with interior representatives. All older true selected spherical powers have strict constant signs on each hidden box. Spatial boxes lie in a fixed arbitrarily small bounded hidden region initially.

Choose integer L_j→∞ so large that ln L_j≥j(1+ln P_{j−1}). Use the finite 3D-ball theorem to choose a finite stock of m_j≥2 distinct actual sites, and finite strict true ball witnesses at threshold 1/L_j, requiring T_j≥(1−ε_j)L_jln L_j hits, ε_j→0. (Use the same bank at every parent of this generation.) Define P_j=P_{j−1}m_j.

In each equal parent source interval of length ℓ_{j−1}, remove m_j−1 equal open gaps of total length e_jℓ_{j−1}, leaving m_j equal closed child intervals of length
\[
 \ell_j=(1-e_j)\ell_{j-1}/m_j.
\]
The gaps between siblings have positive common length g_j=e_jℓ_{j−1}/(m_j−1)≤1/2. The endpoints belong to children; immediate siblings are disjoint. The source choices are made **before** the corresponding hidden child scales at this generation, so g_j is already known and no inverse scale constraint arises.

Now within each old hidden parent box, apply one arbitrarily small Euclidean similarity (positive scale plus translation) to the full finite stock and its finitely many actual ball witnesses. It preserves every strict sign and threshold. Take the scale so small that all new witness balls, including their entire closures, lie strictly within the parent box, and all hidden child representatives in a common tiny region centered at the old representative with diameter less than g_j^{j+1}/2. This is possible because the finite stock and all ball closures at this stage are bounded, even if their diameters depend on the chosen bank. Thus all these true new witnesses exclude all points of every other parent box, not just representatives.

For each new representative choose a small closed hidden child box about it, mutually disjoint inside its parent. By the strict inequalities and continuity, ensure **every actual point of each closed child box** has the desired signs for all new and all old physically saved witnesses. Old witnesses already had constant signs across the whole parent; new witnesses of other parents exclude the box because their balls lie strictly within those other parents. There are finitely many constraints. Further shrink all child boxes so the whole union of siblings lies in a region of diameter at most g_j^{j+1}, and each individual diameter ≤2^{-j}P_j^{−j}. This is compatible with all conditions, since the representatives themselves were already strictly close and disjoint. This closes the simultaneous induction.

The source fat Cantor set A is the nested intersection of source interval unions. Its Lebesgue measure is |J_0|∏_{j≥1}(1−e_j)>0. Each depth-j interval contains exactly |A|/P_j of A's Lebesgue measure: the future removal proportions are identical in all such intervals, so the retained fraction is ∏_{i>j}(1−e_i). Thus the normalized restricted Lebesgue law on A has the uniform address law at every depth.

The hidden nested intersection B⊂R³ is compact; each full address gives exactly one point by diameter shrinking. The disjoint hidden boxes and source intervals give bijective correspondence by address f:A→B, continuous in both directions. Every saved generation-j hard ball's trace on the **whole** B is exactly the corresponding collection of child-address components of its parent, and no others. This is true for all limiting support points by strict whole-box sign preservation at the time of selection. Incidentally B has Hausdorff dimension zero by the individual diameter bounds, but we do not use that to infer any geometric ball inequality.

## 3. The map f extends C∞ and is flat at every positive-order jet on a positive-length set

If two source points t,t'∈A first differ at generation j in a particular parent, then
\[
 |t-t'|\ge g_j,\qquad |f(t)-f(t')|\le g_j^{j+1}. \tag{2}
\]
The first differing generation tends uniformly to infinity as |t−t'|→0 (at any fixed earlier level there is a positive minimum distance between distinct intervals). Thus for each fixed integer k≥1, the quotient |f(t)−f(t')|/|t−t'|^k tends uniformly to zero as distances go to zero, using g_j^{j+1−k}≤2^{−j−1+k}. In particular these are compatible Whitney jets with every derivative of positive order zero.

One can extend coordinatewise without invoking the general Whitney extension theorem. On each complementary gap (a,b) of A interpolate between f(a),f(b) by a fixed C∞ step rescaled to [a,b], all its positive-order derivatives zero at both ends. Set every order-k derivative on A to zero, and extend constantly just outside the two extreme endpoints. On a gap the k-th derivative is bounded by C_k |f(b)−f(a)|/(b−a)^k, tending to zero uniformly as gaps shrink by (2). On any fixed nonshrinking gap the derivatives tend to zero at its endpoints. These facts make the proposed derivatives continuous. To verify differentiability at an A point, use (2) when the approaching point stays in A; for an approaching point in a gap, compare first to the gap endpoint between it and the A point and then use the derivative bound on the residual gap segment. For higher derivatives, proposed derivatives equal zero at A and both gap endpoints; the same gap-segment mean-value estimate from the next order verifies differentiability at every A point, inductively. Thus f is truly C∞ on an interval neighborhood, with all positive derivatives zero on A while its values are injective there. No assertion that a positive-length set must be mapped to a positive-dimensional set is used.

## 4. Embed as a bounded-density (indeed uniform restricted-area) law on a sphere graph

Choose a compact local parameter rectangle J_0×J'⊂R^m, J' a nondegenerate (m−1)-rectangle (a point if m=1), on a smooth regular embedded chart X_0 into the unit sphere S^m⊂R^{m+1}. We may arrange that its area element is a positive constant times parameter Lebesgue measure. For example start with any smooth local sphere chart with positive smooth area Jacobian J(x), and on a smaller neighborhood change coordinates by u_1=∫_0^{x_1} J(s,x_2,...,x_m)ds, u_i=x_i for i>1. Its determinant is J>0, so it is a local diffeomorphism and the new chart has unit area element. Choose a compact parameter rectangle in its image and apply an affine rescaling if needed (constant Jacobian). Source t is its first parameter. In m=1 this is just the usual circular arclength coordinate. Choose the preceding fat source and hidden coordinates within this t interval.

Define the graph chart in R^{m+4}
\[
 X(t,s)=\big(X_0(t,s),f(t)\big),\qquad s\in J'.
\]
It is smooth, regular and injective because its base sphere chart is. The product A×J' is compact and has positive parameter Lebesgue measure. At every point of this product, f'(t)=0, so its actual graph m-area element equals the same constant base element; higher graph jets in the extra coordinates are also zero there. Therefore normalized parameter Lebesgue restricted to A×J' pushes to exactly normalized m-area restricted to K=X(A×J'). It defines an area-AC law on this manifold with density constant on K and zero elsewhere (bounded, not a density regularity approximation). Its support is all K: every address neighborhood in A has positive Lebesgue A mass by Section 2, and every neighborhood of s in J' has positive relative rectangle volume. Hence every coordinate point of K has positive mass in its surface neighborhoods.

If desired extend the extra-coordinate function smoothly by multiplying it in the sphere chart by a smooth cutoff equal to one on the entire compact rectangle, then extend by zero on the rest of S^m. The graph over the whole sphere is a compact smooth embedded manifold. The chart and law on K are unchanged. After all construction, an arbitrarily small common positive scaling of the extra coordinates preserves every hidden incidence by scaling all hidden sphere witnesses correspondingly. This makes the graph arbitrarily close to the standard sphere in any prescribed finite collection of C^k norms (indeed the scaled graph tends to it in C∞ topology). At K all higher graph-coordinate derivatives remain zero. The base projection is realized by an ambient diffeomorphism: extend the smooth graph-coordinate function on S^m to a smooth function F_0 on R^{m+1}, using a radial tubular neighborhood projection x↦x/|x| with cutoff in |x| (away from zero) and zero outside. Then (x,z)↦(x,z−F_0(x)) is a smooth triangular ambient diffeomorphism, inverse (x,z)↦(x,z+F_0(x)), mapping the graph to the standard sphere subspace. It preserves the chosen restricted area law on flattening because its parameter law is the same constant area element on K.

## 5. Exact ambient ball incidence and fixed-law lower

For every actual saved hidden Euclidean ball center c∈R³ and radius r>0, take in the ambient R^{m+4} the **one ordinary ball** with center (0,c) and radius sqrt(1+r²). For every point of the full graph chart,
\[
 |X(t,s)-(0,c)|^2-(1+r^2)
   = |X_0(t,s)|^2-1+|f(t)-c|^2-r^2
   = |f(t)-c|^2-r^2. \tag{3}
\]
Thus the true ambient trace on K is exactly the hidden address trace, independent of all m source parameter directions except through the flat value map. In particular every actual point within any selected address cylinder has the inherited strict sign, every point of other parent cylinders excluded. Extra support dimensions do not add any new hitting slots.

Let R_j=P_{j−1}L_j. Each hidden bank witness of threshold≥m_j/L_j has actual mass≥1/R_j, since μ's marginal t address law is uniform from Sections 2,4. Any strong support net at this threshold, restricted to a parent address, must occupy at least T_j distinct child slots in that parent: project each selected actual graph point in the parent to its child address slot, and (3) gives precisely the chosen finite true-ball incidence. The selected balls for different parents are supported in disjoint parent address components, so at least P_{j−1}T_j actual support points are required in total. Consequently
\[
 \tau^\mu(R_j)\ge (1-\epsilon_j)R_j\ln L_j,
 \qquad \frac{\ln L_j}{\ln R_j}\longrightarrow1
\]
by the choice of L_j. This proves the deterministic limsup lower of (1).

For iid actual labels choose η_j↓0 and increasing N_j deterministic so N_j/R_j→∞ and P_j exp(−η_j²N_j/(2P_j))≤2^{-j}. Every depth-j address component has μ-mass 1/P_j. Except on a summable event each contains at least (1−η_j)N_j/P_j actual sampled labels by Chernoff and union bound. Borel–Cantelli gives all such events eventually almost surely for one prefix sequence. Give threshold k_j=floor((1−η_j)N_j/R_j), positive eventually. All selected generation-j witnesses are actually k_j-heavy by counting labels in their complete demanded address slots and strict trace (3). Any actual-label strong net occupies at least P_{j−1}T_j demanded slots. With R'_j=N_j/k_j∼R_j the same division yields h_iid≥1. No continuum hitting point outside K or synthetic replacement label is allowed.

## 6. Relation to focal rank and scope

At every point of K the extra functions f have zero first and all higher derivatives, while |X_0|²=1 identically. For any actual ball of (3), its normalized spherical power has parameter gradient and entire Hessian zero at these K points (unrestricted radius value does not enter derivatives), since its dependence is solely through f. Thus it is a genuine stationary contact power with q=m soft tangent directions in the sense of the separate focal-soft-dimension conjecture. The high-dimensional hard law is not a q≤1 counterexample. Rather, it provides a mechanism where **full infinite-order contact softness** can encode hard profiles without any loss of physical area mass because the geometry reserves three hidden dimensions and a constant-norm base embedding.

This explains why one cannot extrapolate fixed R³ smooth-area results to arbitrary embeddings on the basis of mere rectifiability, smooth jets or positive area alone. It also illustrates how dimension/angular freedom matters: the sphere-power identity (3) needs extra coordinates independent of the constant-norm m-dimensional base. Dropping them, or transferring the construction to a nonumbilic R³ surface with a transverse restoring Hessian, is not justified and remains a genuinely different problem.

## 7. Independent exact physical controls

The replay uses rational arithmetic and deliberately small ordinary 3D witness banks (not the asymptotically hard finite theorem). It constructs three simultaneous source/hidden generations of branching 3,4,5 with positive exact source retained-length products, 16 parents and 75 child slots. Exact squared-distance box min/max bounds verify all 80 actual selected spheres lie strictly inside their respective old hidden parent boxes and have the prescribed strict signs on every current closed child box: 3,795 current whole-box tests including 3,420 actual foreign-parent exclusions, plus 1,260 earlier-witness/descendant strict-sign tests. All 357 within-parent pairs of actual hidden child boxes satisfy the source gap-power diameter bound. Separately for m=1,2,3,5 use actual rational stereographic unit-sphere base points and positive-volume hidden-box sample offsets; the exact Euclidean ambient power identity (3) is checked 4,500 times in ambient dimensions 5,6,7,9. Overall 15,416 assertions. These are only independent finite controls of exact incidence, source mass bookkeeping and scaling; the infinite smooth extension, area-law regularity and asymptotic hardness use the mathematical proof and existing main finite profile.
