# C1: variable-radius fixed-law full-log phase at any nonflat center patch — recursive exposing centers and a physical zero-dimensional hard law

This proves the complementary full-log possibility for a *single fixed iid data law* when the allowed center locus has a curved C² patch and the radii may vary within any positive-width band. It uses a recursive local geometric construction whose new ingredient is strict exposing center anchors for every finite switch site, so each hard bank can be refined independently near any previously constructed site without leaving the original center locus. It complements the fixed/bounded-palette sublog theorem 205 (and the uniformly safe subpolynomial palette theorem 196). Existing main Chapter 9 dense switch combinatorics and 177's curved-center local radius mechanism are used as inputs, not claimed new.

## 1. Statement

Let Σ⊂R³ contain a regular embedded C² surface patch nonflat at some c₀, and let U be any prescribed open surface neighborhood of c₀. Fix any positive open radius interval J, however narrow, and take any r₀∈J. Then there exists a compactly supported nonatomic Borel probability law μ on R³, supported in an arbitrarily small neighborhood of a suitable physical point p₀ at distance r₀ from c₀, such that:
- its support can be taken to have Hausdorff dimension zero;
- along a deterministic subsequence of sample sizes N_j and thresholds k_j^{global}, with R_j^{global}=N_j/k_j^{global}→∞ and k_j^{global}/ln R_j^{global}→∞, almost surely for iid samples from this **one fixed law**,
\[
 \frac{\tau(P_{N_j},k_j^{global};\Sigma\cap U,J)}
                              {R_j^{global}\ln R_j^{global}}\longrightarrow1 .
                                                                    \tag{1}
\]
All queries are actual ordinary open Euclidean balls with centers on Σ∩U and actual radii in J, selecting original physical sample labels. The lower also holds for measure-strong nets selecting points in the support at the corresponding mass thresholds, in the precise lower-only sense below. The proof supplies a finite radius palette (at those scales) of size at most \((R_j^{global})^{2+o(1)}\) sufficient for (1). In particular the variable-radius hardness need not use a continuously infinite palette inside each finite-stock witness problem, but the palette size is not fixed.

If Σ is a compact tame center locus of dimension≤2, 205 proves that for every fixed iid law the normalized coefficient is zero simultaneously for every stock-dependent singleton radius or any fixed bounded palette. Thus on the **same curved tame center sphere or patch** the law-dependent full-log possibility genuinely changes when variable radii are allowed. On a compact uniformly safe radius range as in 196 (for example a center sphere and radius band strictly below its radius), subpolynomial palette sizes still give sublog uniformly for arbitrary finite stocks; our fixed-law lower uses polynomial-size palettes and does not assert a sharp minimal exponent.

Finally for general tame center loci the classification of 179 says that if no nonflat C² patch or 3D interior exists, all centers belong to finitely many affine planes and a tame ≤1D subset, with sublog nets for **arbitrary** radii and arbitrary physical finite stocks. Hence this fixed-law full-log *possibility* for variable radii has the same geometric side as 179's migrating finite-stock classification; the proof here newly realizes it by a single fixed law along sparse scales. A 3D interior contains a curved patch, to which the present construction restricts.

No full-log lower along every sample prefix, no fixed-law critical-window all-threshold theorem, no exact palette exponent, and no original free C1 same-stock polynomial-width theorem are implied.

## 2. Oblique local curved-center realization with exposing site anchors

We first generalize the local geometry of 177: the target data point need not be on the normal line of its chosen center anchor. Choose at c₀ a signed unit normal n and a unit tangent x such that the signed normal curvature κ_x>0. Such a choice exists at a nonflat point after choosing a direction and normal sign. Let z be the orthogonal tangent direction. Pick a small **nonzero** oblique angle \(\phi_0\) with \(|\phi_0|<\pi/2\) and put
\[
                   p_0=c_0+r_0(\cos\phi_0\,n+\sin\phi_0\,z).
\]
Thus p₀−c₀ has strictly positive signed normal component and a nonzero tangential component perpendicular to x. For every pair (p,c) sufficiently close to (p₀,c₀), with c in the given smooth surface, use the continuous local signed unit normal at c, take z(c,p) along the nonzero tangent projection of p−c (choose orientation consistent with the sign at root), and take x(c,p) the unit tangent perpendicular to that projection with orientation consistent with root x. By continuity the normal remains positive toward p, tangential projection stays nonzero, and κ_{x(c,p)} remains strictly positive. The distance d=|p−c| lies in J after shrinking a joint neighborhood. This observation is essential for recursive inheritance; we do not need normal alignment of p−c.

For any such pair, use actual orthonormal chart coordinates centered at c with x longitudinal, y the signed normal, z the other tangent. Write center surface \(\widehat c=(A,f(A,B),B)\), f(0)=0,Df(0)=0,f_{AA}(0)>0. In the yz-plane the data target p is \((0,d\cos\phi_p,d\sin\phi_p)\), with \(\cos\phi_p>0\). Choose a small compact angular interval around this genuine oblique direction still having cos>0 and finite tan. For each angle θ in it solve
\[
                             B=f(A,B)\tan\theta.
\]
The implicit function argument of 177 is unchanged: derivative with respect to B of the difference is one at anchor and stays uniformly positive for small A,B; B=O(A²); \(f(A,B)=(\kappa_x/2)A²+o(A²)\) uniformly for the finite compact angular interval. Thus actual centers have form
\[
                       \widehat c=(A,\lambda V(\theta)),\qquad
                0<C_-\le\lambda/A²\le C_+ ,
\]
for sufficiently small A>0, with \(V=(\cos\theta,\sin\theta)\). Coordinate notation in 3D is x plus the two normal-plane coordinates. This uses only C² regularity, not analyticity or a circular center sphere.

Put actual data points \(p_h=(w_h,d V(\phi_h))\) in this cylinder through p, with w_h>0 and angular coordinates near \(\phi_p\). For query center \(\widehat c\) choose actual radius
\[
                       r_{\widehat c}^2=d²+|\widehat c|²-2d\lambda.
                                                                    \tag{2}
\]
It is strictly positive and tends to d² uniformly as A→0. Exact physical power is
\[
  |p_h-\widehat c|²-r_{\widehat c}²
          =w_h²-2A w_h+2d\lambda(1-V(\phi_h)\cdot V(\theta)).       \tag{3}
\]
After division by A², the angular coefficient is between fixed positive constants. Therefore every finite one-table switch bank and its finite group/copy bank from 177 §3/main Chapter9 can be realized with all actual signs strict, using a horizontal scale chosen arbitrarily small after the finite bank and angle offsets. The angular code is rotated and if needed contracted by a fixed factor to lie in the prescribed angular neighborhood near \(\phi_p\); such a fixed contraction only changes the constants in the exponent comparisons, absorbed by choosing the coding base large for the finite bank. All data are arbitrarily near p, all actual centers near c, and actual radii arbitrarily near d. Distinct sites remain distinct. We only need banks with no filler or repeated-site replication at this stage.

Now every site \(p_h=(w_h,d V(\phi_h))\) in such a finite realized bank has its own **true exposing center** on the same local center surface: choose \(\widehat c_h\) from the above actual-center chart at \(A=w_h,\theta=\phi_h\). Choose the finite bank's horizontal/angular scales with a little slack so this extra choice is always available. Compare it with any other label \(p_\ell\) on the same physical sample cylinder:
\[
      |p_\ell-\widehat c_h|²-|p_h-\widehat c_h|²
       =(w_\ell-w_h)^2+
                     2d\lambda_h (1-V(\phi_\ell)\cdot V(\phi_h))>0 .
                                                                    \tag{4}
\]
The inequality is strict because w's or circle vectors differ for distinct sites and \(\lambda_h>0\). The exposing centers also approach c when the local bank is contracted, and their actual distances to their exposed labels approach d. This is a genuine nearest-site distinction among the finite physical bank labels, not a claim of exposure relative to the entire cylinder or to future points. It is exactly what allows the next recursive step. All of these center witnesses are actual center-locus points; no movable synthetic centers are introduced.

## 3. Uniform countable family of dense hard tables without fillers

We need finite physical banks of arbitrarily large difficulty with every label exposable, so use the **dense** part of the existing main theorem before any later replicate/filler adjustment to arbitrary sample sizes. Citation: Astrmira/geometric-algorithms-and-complexity, main paper/geometric-transversals/chapters/09-switch.tex, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, thm:profile, lem:switch and sec:intervalgeom, especially "Taking the leading term". No new estimate of switch combinatorics is used.

Explicitly, given an accuracy ε>0 and arbitrarily large target logarithmic scale, the dense switch lemma takes a large K, \(m=K\lceil(\ln K)^2\rceil\), β=ln K/K, and sufficiently large d, with n=m^d actual labels per copy. In the leading argument take target R=n, so the number of copies is
\(q=\lfloor(1-2\xi)dK\rfloor\)
with fixed small error ξ. They are all exact finite switch copies (one may simply use the additional identity leading radix or group offsets), so there are exactly \(M=q n\) labels without fillers. At threshold \(k=q\), actual \(R_{\rm local}=M/k=n\). The source's argument yields a missed trace heavier than q unless more than qβ n labels are selected (if such a number or fewer are selected, some copy has ≤β n and the dense lemma supplies the strict miss). Thus
\[
                   \tau_{\rm local}\ \ge(1-\varepsilon)
                                      R_{\rm local}\ln R_{\rm local}
                                                                    \tag{5}
\]
by choosing ξ small, K large and then d sufficiently large. In particular choose K large enough that q/ln n≈(1−2ξ)K/ln m is as large as desired, and d arbitrarily large after K to make ln n dominate any prior logarithmic quantities and \(\ln q=o(\ln n)\) along a sequence. Integer rounding is inherited from the strict dense slack; no need to adjust sample size by adding labels. Each site of this full exact physical copy bank has the exposing center (4). This suffices for our sparse subsequence fixed-law result, without needing every N,k of the critical sparse main theorem.

## 4. Nested tree of strict physical hard banks with global exposure

We construct one compact support in advance. Choose a sufficiently small initial closed Euclidean data ball U_empty about p₀ and center neighborhood around c₀, with room in the prescribed data neighborhood and surface patch U. Fix a small summable sequence of allowed movements of data points, exposing centers, and their distances, all small relative to the joint neighborhood of §2 and distance margin inside J. All constructions below can be made arbitrarily spatially small, so these restrictions are compatible. In particular all actual centers throughout the tree remain in U, all sites in the desired data neighborhood, and every tested radius remains in J. The root site p_empty=p₀ with exposing center c_empty=c₀ needs no pairwise separation.

Inductively at a finite level suppose parent representatives p_u lie in pairwise disjoint compact small balls U_u nested inside their previous parent balls. Each p_u has an actual exposing center c_u∈Σ∩U which is **strictly closer to p_u than to every other current level representative**. Let d_u=|p_u−c_u|. All previous finite witness ball banks have strict constant membership/exclusion on each U_u equal to the prescribed ancestor-label trace. We may further shrink these parent balls keeping centers interior, so there are small neighborhoods of each (c_u,d_u) with the following isolation property:
\[
 \text{Every actual ball with center/radius in that neighborhood
                       excludes all the other parent balls } U_v,\ v\ne u .
                                                                    \tag{6}
\]
This follows from the finitely many strict exposing distance inequalities and continuity of physical ball power, choosing positive gaps small enough for all pairs. Shrinking U_v preserves all earlier witness comparisons and nestedness. At root the condition is vacuous.

At level j choose **one abstract dense switch bank** from §3 with size M_j, threshold k_j, \(R_j=M_j/k_j\), accuracy ε_j→0, and with ln R_j≫ln P_{j-1} (where \(P_0=1,\ P_{j-1}=\prod_{i<j}M_i\) is the current number of parent labels). Also choose \(k_j/\ln R_j\to\infty\) and \(\ln k_j=o(\ln R_j)\), possible by the parameter choices there. Realize this same abstract bank independently around every current pair (p_u,c_u) using §2. Actual data may be kept inside U_u, arbitrarily close to p_u. All witness centers and radii may be kept inside the isolation neighborhood (6), hence all witnesses for that parent strictly exclude every actual child site in every other parent. The same abstract incidence bank and thresholds therefore hold in each parent with **true** centers on one fixed surface and radii in the prescribed band. The coding base and geometric scales can differ among parents; they do not affect the bank's strict incidence matrix.

For each resulting child site p_{ul}, take its actual exposing center c_{ul} from (4). The pair and distance are close to (p_u,c_u,d_u), so choose contractions ensuring this exposing ball centered at c_{ul} with radius exactly \(|p_{ul}-c_{ul}|\) also belongs to the isolation neighborhood (6). By (4) p_{ul} is strictly nearer than all other child sites of its own parent, and by (6) strictly nearer than all child sites of other parents. Hence c_{ul} exposes its child site globally among **all** level-j representatives, giving the next induction hypothesis. Positivity of signed curvature in the x(c,p) direction and nonzero oblique direction are retained by the summable movement restriction, independent of how many finite generations are chosen.

After all level-j sites and witness balls are fixed, choose pairwise disjoint compact balls U_{ul} about these child sites with nonempty interiors and contained in the interior of parent U_u. By strictness of all witness comparisons, make them small enough that every level-j actual witness ball contains or excludes each whole child ball exactly as it contains/excludes the site; earlier witness memberships are inherited from the parent containment. Shrink further to enforce (6) for next-level centers using the newly proved strict global exposing inequalities. Choose diameters at most \(P_j^{-j}\) (or smaller), \(P_j=P_{j-1}M_j\). All choices are finite at each stage and use only arbitrarily small contractions, preserving the exact incidence banks.

This constructs a tree of genuinely physical child balls, with the property that every recorded level-j query for a parent u contains exactly the specified label classes U_{ul} in that parent's hard bank and strictly excludes the other parents' entire descendant regions. No later perturbation of supports can alter these strict tests. This is the crucial isolation step that would fail if we merely assumed data targets lie on normal lines and then arbitrarily moved centers to the nearest normal instead of using the actual exposing anchor.

## 5. The fixed probability law and sharp measure lower

Choose a random infinite branch by uniform independent choice of one of M_j children at level j. The nested compact balls have diameters tending to zero, so each branch has a unique limiting actual point. The pushforward product probability law μ of that point is Borel and supported on the compact intersection \(K=\bigcap_j\bigcup_{|u|=j}U_u\). Every level-j ball U_u has exactly mass 1/P_j, since the level balls are pairwise disjoint and each corresponding prefix is equally probable. The law is nonatomic (any point lies on at most one branch and its mass≤1/P_j→0). Its support has Hausdorff dimension zero: for every s>0, the level-j cover by P_j balls has total s-power diameter at most \(P_j^{1-js}\to0\) and diameters tend to zero. This works with nonempty supports because every parent has finitely many positive-branch children.

For each level j define mass threshold \(\alpha_j=k_j/P_j\), and \(R_j^\mu=1/\alpha_j=P_{j-1}R_j\). Every actual witness ball corresponding to a k_j-heavy class in a parent bank contains whole level-j cells of total μ-mass≥α_j, and excludes all other cells as recorded in §4. Therefore any μ-strong net selecting points in K must meet at least \((1-\varepsilon_j)R_j\ln R_j\) distinct child cells for each of the P_{j-1} parents, by (5). A selected actual point belongs to exactly one child cell, and no site from another parent hits that parent's witnessed balls. The total required label count is at least
\[
                        P_{j-1}(1-\varepsilon_j)R_j\ln R_j.
\]
Dividing by \(R_j^\mu\ln R_j^\mu\) gives a lower ratio approaching one because
\(\ln P_{j-1}/\ln R_j\to0\). This is a fixed-law leading *lower* for support-selecting measure nets at these mass scales, independent of iid sampling. For the iid conclusion the existing finite-stock unrestricted upper will provide matching coefficient exactly.

## 6. Almost-sure iid lower with a deterministic sparse prefix schedule

Draw one iid sequence from the fixed μ. Choose a deterministic sequence η_j↓0 (e.g. 1/j for j≥2). Take increasing deterministic observation sizes N_j so large that
\[
               P_j\,\exp[-\eta_j² N_j/(2P_j)]\le 2^{-j},
\]
and so that the rounding in the following threshold is negligible and \(k_j^{global}/\ln R_j^{global}\to\infty\), possible independently of the geometry by increasing N_j:
\[
                   k_j^{global}
                        =\left\lfloor (1-\eta_j)
                                      \frac{N_j k_j}{P_j}\right\rfloor .
\]
Since μ(U_u)=1/P_j, every level-j cell's iid count in prefix N_j has marginal binomial law (N_j,1/P_j). A union bound of the ordinary one-sided Chernoff estimate gives the displayed summable joint failure probability that some cell has count below \((1-\eta_j)N_j/P_j\). Independence between counts or between generations is not needed. By Borel–Cantelli almost surely, for all sufficiently late j **every** level-j cell has at least this many sampled labels. On this same event each recorded k_j-heavy parent witness ball is k_j^{global}-heavy in the actual prefix sample. The exact physical include/exclude property holds for the entire support, not just for parent representatives.

So any empirical strong net for the tested center/radius family must choose sample labels in at least the original finite hitting number of depth-j cells at each parent. Even if it selects many labels from one cell, that still hits only one finite child label class; if its set of chosen cell labels were too small, (5) supplies an actual witness ball avoiding it, still heavy in the empirical stock. No label selected from another parent's cell can incorrectly hit such a witness because (6) held for all descendant support. Thus the empirical minimum has the same lower bound \(P_{j-1}(1-\varepsilon_j)R_j\ln R_j\). The law is nonatomic, so iid labels are physically distinct almost surely (even if not, the cell-label argument works with multiplicity).

We have \(R_j^{global}=N_j/k_j^{global}=(1+o(1))P_j/((1-\eta_j)k_j)\to\infty\); by increasing N_j as noted the high-threshold regime \(k_j^{global}/\ln R_j^{global}\to\infty\) holds. Dividing gives liminf≥1 on these prefixes. Main's unrestricted ordinary 3D leading upper in this regime is \((1+o(1))R_j^{global}\ln R_j^{global}\), independent of these constrained centers/radii, hence also upper-bounds the restricted minimum. This proves (1) almost surely.

## 7. Polynomial palette size and phase interpretation

The local dense table consists of q_j copies of n_j=R_j digit addresses. Each copy can use all start/output pairs, at most n_j² query choices; its group selection excludes the other copies. Consequently one finite witness palette per parent has at most q_j n_j² actual radii, regardless of whether many happen coincident. Across all P_{j-1} parents the number of distinct actual radii at level j is at most
\[
                       P_{j-1} q_j R_j².
\]
We chose \(\ln P_{j-1}=o(\ln R_j)\) and \(\ln q_j=\ln k_j=o(\ln R_j)\), so this count is at most \((R_j^\mu)^{2+o(1)}=(R_j^{global})^{2+o(1)}\). Only these balls are needed for the lower at that empirical threshold; the exposure anchors need not be included in the tested palette. All their radii lie in J. This proves the polynomial palette assertion. It does not establish whether exponent 2 is necessary, or whether every prescribed polynomially growing palette size suffices.

If the center locus is a sphere and J has compact closure strictly below its radius, or if one works on a compact smooth center patch with sufficiently small positive-radius band so both tangent Hessians are uniformly positive, 196 gives an arbitrary-stock sublog upper whenever ln M=o(ln R). The present construction works in such bands as well (root r₀ may be any interior radius). Thus the same genuine tame curve geometry supports a sharp leading fixed-law lower with some polynomial-size varying palettes, although every common radius or bounded palette has leading zero for all fixed laws by 205, and subpolynomial palettes in that uniformly safe band have zero even for migrating stocks by 196. This is a phase distinction in the allowed query radius complexity, not a contradiction of the earlier fixed-radius theorems.

More generally 179's classification for tame center loci includes the planar/one-dimensional upper with arbitrary radii and arbitrary data positions, so no fixed-law positive coefficient can occur on that side. On the curved/open-interior side choose the present local patch; this gives at least one fixed-law full-log subsequence as in (1). The mechanism for the lower is recursive **exposure and isolation by shape-local centers**, not requiring the data support itself to be an analytic carrier (it is a deliberately singular zero-dimensional law).

Native controls verify actual oblique data-anchor cylinder powers with center coordinates on a true rational center sphere, exact squared-distance exposing identities and a finite rational nested isolation replay. The recursive probability and analytic implicit-function steps are proved above, not inferred from the control.
