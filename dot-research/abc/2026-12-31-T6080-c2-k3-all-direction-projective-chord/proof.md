# A curvature-comparable chord endpoint with unbounded base coefficients, and an exact all-direction projective reduction for the collapsing full first jet

This gives two connected improvements toward the actual moving ten-equation first-mean question. First the convex chord argument extends from the ideal parabola with bounded residual coefficients to a true, curvature-comparable projected graph with **arbitrary coefficients on all three actual base coordinates**. Only the coefficient of one remaining actual noise ordinate needs to be bounded. Second, in the collapsing affine-plane full-first-jet stratum, an exact additional projective normalization removes the earlier near-normal hypothesis from the **score identity and the small remaining ordinate**, even for arbitrarily large original transverse directions. Combining them proves the actual first-mean endpoint on every collapsed normalized rank-one substock satisfying the new projected-curvature condition (including an explicit adaptive-spacing or bounded-overlap sufficient condition). General dense nonconvex perturbations remain open, and a true sphere control shows the projected-curvature condition does not hold automatically.

## 1. Abstract all-base-coefficient chord theorem

Let \(P\) be \(n\) original labels with actual coordinates \((T_i,Q_i,Z_i,H_i)\). For now assume all the real \(T_i\) distinct, indexed increasingly. Suppose there are fixed constants \(0<c\le C_0<\infty\) such that for every \(i<j<l\), the actual vertical chord gap
\[
 G(i,j,l)=
 \frac{T_l-T_j}{T_l-T_i}Z_i+
 \frac{T_j-T_i}{T_l-T_i}Z_l-Z_j
\tag{1}
\]
satisfies
\[
      c(T_j-T_i)(T_l-T_j)
          \le G(i,j,l)
          \le C_0(T_j-T_i)(T_l-T_j).
\tag{2}
\]
Equivalently all true second divided differences of \(Z\) in its actual \(T\) key are between \(c\) and \(C_0\). In particular all the projected \(P_i'=(T_i,Z_i)\) are vertices of a strictly convex polygonal chain, in the stated order. This is a condition on the actual projected coordinates, not on a fictitious projection of the sites.

Consider arbitrary actual separated tests
\[
              A T_i+B Q_i+C Z_i+D H_i-b,
          \qquad |D|\le M,\qquad |\text{score}_i|\ge\gamma>0.
\tag{3}
\]
The coefficients \(A,B,C,b\) are completely unrestricted. Fix an absolute threshold \(k>0\), \(R=n/k\) on qualifying stocks. If \(|H_i|\le U\gamma\) for all \(i\), \(U\ge1\), then
\[
               \tau_k\le C_{c,C_0,M} R\ln(2+U).
\tag{4}
\]
At the bare first mean this gives the stronger absolute-budget form
\[
     \boxed{\ \tau_k\le C_{c,C_0,M}
                      \frac{n+\sum_i |H_i|/\gamma}{k}\ }
\tag{5}
\]
and hence \(O(R)\) whenever the mean \(|H|\) is \(O(\gamma)\). The theorem applies to all original heavy traces simultaneously, not just exact two-traces. As usual, if \(k>n\) take nothing, and if \(0<k<1\) the whole stock is sufficient. We may divide scores and margin by \(\max(1,M)\) to get \(|D|\le1\) with a fixed-factor change in the noise ratio. We use this normalization in the proof.

A sampled graph of any genuine \(C^2\) strictly convex univariate function satisfying \(0<c'\le Z''(T)\le C'\) has (2) by the second divided difference theorem (change constants by two). The assumption permits arbitrarily dense or widely separated actual keys as long as this true graph property holds. If repeated keys have the same \(Z=f(T)\) from such a genuine smooth graph, they can be perturbed slightly along that same graph to distinct keys, keeping Q,H, with all signs preserved at at least half-margin for the finite original witness bank. Thus that specific repeated-key case is also covered. We do not claim that arbitrary repeated perturbed projections automatically satisfy the hypothesis.

## 2. Chord crossings using the true projected coordinates

As in dot `2026-12-30-T3515-C2-rank1-chord-crossing`, draw the graph of the actual two-label traces (one genuine witness per distinct pair) on the convex points \(P_i'\). If two disjoint pair edges \(e,f\) cross, choose their true positive convex combination weights \(\lambda,\mu\in(0,1)\), so their convex combinations in the plane of **actual** \(T,Z\) are equal. For any other key take its interpolation with those same weights. Define \(\Delta Q=Q_e-Q_f,\ \Delta H=H_e-H_f\).

Evaluate the actual query for pair \(e\) at the two mixtures. Its two e labels are hits and the two f labels are misses; the roles reverse for the query witnessing f. The unbounded T and Z coefficients cancel exactly, and the constant also cancels. Hence
\[
 B_e \Delta Q +D_e\Delta H\ge2\gamma,\qquad
 B_f \Delta Q +D_f\Delta H\le-2\gamma .
\tag{6}
\]
If both B coefficients belong to the same weak sign class, then \(|\Delta H|\ge2\gamma\); otherwise (6) would force opposing strict signs of the same \(\Delta Q\) against the same-sign coefficients. Include \(B=0\) in the nonnegative class, and take negative B as the other class. As in the original proof, if one of these coefficients vanishes, its required strict sign would already be impossible. **No bound on the actual Z query coefficient has been used.**

Color edges by the B sign of their witnesses and the two endpoint bins of H, with endpoints ordered by T and bins of width \(\gamma/8\). There are \(O((1+U)^2)\) colors. For two crossing same-color edges, write the ordered keys \(t_i<t_j<t_l<t_m\) with edges \((i,l),(j,m)\). Put \(x=t_j-t_i,\ y=t_l-t_j,\ z=t_m-t_l>0\). The true gap of the first chord above the second at \(t_j\) is
\(g_j=G(i,j,l)\) and the true gap of the second above the first at \(t_l\) is \(g_l=G(j,l,m)\). By (2),
\[
             cxy\le g_j\le C_0xy,\qquad
             cyz\le g_l\le C_0yz.
\]
Since the difference of the two chord lines is affine in the shared interval, their true crossing abscissa is \(t_j+\theta y\), where
\(\theta=g_j/(g_j+g_l)\). In particular
\[
 \theta\le(C_0/c)\frac{x}{x+z},\qquad
 1-\theta\le(C_0/c)\frac{z}{x+z}.
\tag{7}
\]
The corresponding right weights are
\(\lambda=(x+\theta y)/(x+y)\) and \(\mu=\theta y/(y+z)\). Direct subtraction gives the useful geometry identity
\[
 \lambda-\mu=(1-\theta)\frac{x}{x+y}
                    +\theta\frac{z}{y+z}
       \le \frac{2C_0}{c}\frac{\min(x,z)}y,\qquad \lambda>\mu .
\tag{8}
\]
This replaces the exact parabola crossing formula. It correctly treats arbitrarily unequal endpoint and middle gap scales, since (7) follows from the two independent actual gap ratios. In particular no additive precision term appears on the right.

The endpoint color agreement gives
\[
 |\Delta H|
 \le (1-\lambda)|H_i-H_j|
       +\lambda|H_l-H_m|+(\lambda-\mu)|H_m-H_j|
 \le \gamma/8+2U\gamma(\lambda-\mu).
\]
Combining with (6) and (8) forces both \(x,z\ge\eta y\) with \(\eta>0\) a fixed constant times \(\min(1,c/(C_0 U))\); choose it sufficiently small, at most \(1/8\).

The remaining clique argument from T3515 is unchanged and is included briefly to make the generalization explicit. A same-color clique of pairwise crossing edges has all left endpoints before all right endpoints, in the same order. Fix a separator between the blocks, with left/right distances \(L_i,R_i'>0\), \(L_i\) decreasing and \(R_i'\) increasing. For successive edges the two forced endpoint gaps satisfy
\[
 L_i-L_{i+1}\ge\eta(L_{i+1}+R_i'),\qquad
 R_{i+1}'-R_i'\ge\eta(L_{i+1}+R_i').
\]
Every intermediate ratio \(R_i'/L_i\) lies between \(\eta\) and \(1/\eta\) by applying the preceding right increase and next left decrease, respectively. Each next ratio increases by at least \((1+\eta)^2\). Therefore the number of intermediate edges, plus the uncontrolled first and last extremes, is \(O_{c,C_0}(U\ln(2+U))\).

Apply the Capoyleas–Pach theorem to every same-color graph on the convex polygon vertices: absent a clique of \(s+1\) pairwise crossing chords, its edge count is at most \(2sn\). The actual graph of all distinct separated two-traces therefore has size
\[
              O_{c,C_0}(n(1+U)^3\ln(2+U))
              \le O_{c,C_0}(n(1+U)^4).
\tag{9}
\]
See V. Capoyleas and J. Pach, *A Turán-type theorem on chords of a convex polygon*, JCTB 56 (1992), 9–15, [authors' complete paper](https://www.renyi.hu/~pach/publications/chords.pdf). The proof is hereditary on every subset of actual labels, since (2) holds on each of its triples and all original signs and noise conditions remain unchanged under restriction.

For clarity, the transition from (9) to a pointwise net is exactly the independently verified counting-pairs and packing argument in T3515 §§4–5, also spelled in main `11-paired.tex`. On any m-label substock the graph joining two labels co-hit in a trace of size \(\le l\) has, on every restriction, \(O_l(m(1+U)^4)\) edges: independently keep labels with probability \(1/l\); each fixed witness pair survives as a true two-trace with probability \(\Omega(l^{-2})\), and take expectations against (9). The resulting bounded degeneracy graph bounds all traces of size \(\le l\) by \(O_l(m(1+U)^{4(l-1)})\) for fixed l. The original scores are a subfamily of four-dimensional affine halfspaces, of fixed VC dimension. In each dyadic heavy size band, a maximal separated packing has \(O(R_j(1+U)^a)\) representatives for an absolute fixed a, by the standard shallow packing sampling bound at a fixed l. A block of \(O(R_j)\) uniform actual-label draws is, with constant probability, a constant-relative-threshold net within any one representative. \(O(\ln(2+U))\) repeated blocks and fixed-size repairs for the expected \(O(R_j)\) failures cover the full band. Summing the geometric absolute thresholds over all heavy size bands yields (4). This uses true witnessed pair/co-hit traces on actual substocks; it does not assume a geometric shrinking of an arbitrary full-stock trace to a pair.

For (5), use dyadic height groups cut off at \(2^j\gamma\), and absolute threshold shares proportional to \(2^{-j/2}\) summing to one. The cost in each group is bounded by \(C n_j 2^{j/2}(1+j)/k\), which is at most a constant times \(n_j 2^j/k\). The total of \(n_j2^j\) is at most \(n+2\sum |H_i|/\gamma\). For a group below its absolute share omit, and for subunit thresholds select all or use the ceiling convention. The finite shares ensure a missed query has fewer than k labels. This proves (5), with its useful global budget dependence.

## 3. Two intrinsic sufficient criteria for the actual-curvature condition

The following new spacing criterion requires neither a minimum distance chosen from a global bit bound nor a coefficient bound on C. Suppose \(Z_i=T_i^2+e_i\) on the **actual** keys, and for every distinct key pair
\[
                    |e_i|+|e_j|\le \xi(T_i-T_j)^2,
                     \qquad 0<\xi<1/4.
\tag{10}
\]
For a true triple \(i<j<l\) set \(x=T_j-T_i,\ y=T_l-T_j\). The ideal chord gap for \(T^2\) is \(xy\). The absolute correction for the actual gap is at most
\[
 \frac{y}{x+y}|e_i|+\frac{x}{x+y}|e_l|+|e_j|
   \le \xi\left(\frac{yx^2+xy^2}{x+y}+\min(x^2,y^2)\right)
   \le 2\xi xy .
\]
Thus (2) holds with \(c=1-2\xi,\ C_0=1+2\xi\). This is a relative adaptive spacing requirement using actual individual errors, even when these errors and key differences have arbitrarily different absolute sizes.

More generally create for every label the closed real interval
\[
        I_i=[T_i-\sqrt{|e_i|/\xi},\,T_i+\sqrt{|e_i|/\xi}].
\tag{11}
\]
If the maximum point depth of these intervals is \(g\), the interval graph greedily colors into \(g\) classes with no intersecting intervals in a class. To prove this, process interval left endpoints in order, reuse a color only if its previous right endpoint is strictly less than the current left endpoint; at most \(g-1\) old intervals are active before each new interval, handling tied and singleton intervals as closed. In a same-color pair their key gap exceeds the sum of radii, so (10) follows, and keys are distinct. Apply (5) to each class with equal absolute threshold shares. This gives the quantitative bound
\[
                  \tau_k\le C_{\xi,M}\,
                          g\,\frac{n+\sum_i |H_i|/\gamma}{k}.
\tag{12}
\]
Bounded g hence preserves the linear first-mean endpoint. One might choose different shares optimized by the total absolute budgets of the classes, but no constant bound is claimed for unrestricted g. This bounded overlap/true-graph condition is a geometric assumption, not hidden precision protection.

## 4. Exact projective score reduction through a collapsing affine plane

Adopt the actual full-\(S^3\) coordinates of archived T2060, `dot-research/abc/2026-12-30-T2060-c2-fulljet-near-normal-sphere-reduction/proof.md`, equations (7)–(9). There is a moving affine row \(n\cdot x=d\), \(\|n\|=1\), \(d\to1\). For \(d<1\) take \(r=\sqrt{1-d^2}\). The previously known high-residual branch \(\delta\ge\eta r^2\), or \(d\ge1\), is controlled by actual squared-distance anchors; retain the low-residual branch where \(\epsilon=\delta/r^2\le\eta\) and take \(\eta\) sufficiently small.

Choose the normalized reference direction \(e_3\perp n\), tangent key vectors \(e_1,e_2\perp n,e_3\), and \(e_h=r n+d e_3\). Let \(x_\pm=d n\pm r e_3\). In the local chart about \(x_+\), away from the pole \(x_-\), the actual full stereographic keys are \(u,v,w\), with \(L=u^2+v^2\), \(\bar D=1+L+2dw+w^2\asymp1\), and actual homogeneous equation
\[
 \bar D(1,x)=(1,x_+)+2r u(0,e_1)+2r v(0,e_2)
          +(L+2dw+w^2)(1,x_-)+2r w(0,e_h).
\tag{13}
\]
Here the original affine error is \(n\cdot x-d=2r^2w/\bar D\). As established there, \(w=O(\epsilon)\); u,v and all chart factors are uniformly bounded on the fixed local normalized neighborhood. This exact physical identity does not replace any site by its plane-sphere projection.

For an arbitrary original unit-normal affine query \(n_q\cdot x-k\), put \(n_\perp=n_q\cdot n,\ n_3=n_q\cdot e_3\), and define
\[
 K=d n_\perp+r n_3-k,\quad C=d n_\perp-r n_3-k,\quad
 A=2r\,n_q\cdot e_1,\quad B=2r\,n_q\cdot e_2 .
\]
Its exact numerator from (13) is
\[
 \bar D(n_q\cdot x-k)=K+A u+B v+C(L+w^2)+D_{\rm tot}w,
\]
where, without any bound on the tangential normal,
\[
 \begin{aligned}
 D_{\rm tot}&=2d C+2r(n_q\cdot e_h)=2(n_\perp-dk)\\
             &=d(C+K)+2r^2 n_\perp .
 \end{aligned}
\tag{14}
\]
The last identity is the key cancellation, including the arbitrary query threshold. The previous near-normal scaling treated this coefficient and C separately, losing the scale factor for transverse queries.

Group the exact numerator using (14), divide by the positive \(D_1=1+dw\), and use the following new actual keys:
\[
 U=u/D_1,\qquad V=v/D_1,\qquad
 Z=(L+dw+w^2)/D_1,\qquad W=w/D_1 .
\tag{15}
\]
On the low branch \(D_1\asymp1\) and \(|W|=O(\epsilon)\). For **every** original affine query we now have the exact identity
\[
 \boxed{\quad
       \frac{\bar D}{r^2D_1}(n_q\cdot x-k)
       =\frac K{r^2}+\frac A{r^2}U+\frac B{r^2}V
                      +\frac C{r^2}Z+2n_\perp W .
       \quad}
\tag{16}
\]
In particular the last coefficient is at most two, irrespective of the possibly unbounded other coefficients. The original strict margin \(\gamma\) becomes at least \(c_1\gamma/r^2\), uniformly on all actual points, because \(\bar D/D_1\) is bounded below by a fixed positive constant. The one remaining ordinate has magnitude \(O(\delta/r^2)\), so its first-mean noise-to-margin ratio is controlled by the original mean residual-to-margin ratio for all query directions. There is no hidden normal or threshold restriction in (16).

The new actual coordinates also obey a useful exact relation obtained by substituting (15):
\[
              Z-U^2-V^2=d(1+Z)W+r^2W^2 .
\tag{17}
\]
For example \(1+dw=1/(1-dW)\) and \(L=(U^2+V^2)/(1-dW)^2\), from which the relation follows directly. In a small local normalized chart W is a smooth function of the three actual base coordinates U,V,Z; this fact alone does not yet supply a common three-dimensional sign-preserving projection.

## 5. Full transverse-slope endpoint on the genuine normalized rank-one curvature subclass

In the genuine normalized rank-one limiting stratum of T2060 §5, its exact local pivot reduction gives equation (10) there:
\[
         L=\alpha u^2+\beta_0+\beta_1u+\beta_2v+e_L,
           \quad |e_L|\le C\epsilon,\quad \alpha\to1 ,
\tag{18}
\]
with uniformly bounded coefficients. This uses the actual evaluation residual and actual keys, not an extra assumed quadratic equation. From (15) and \(|w|=O(\epsilon)\), on the bounded chart
\[
                |U-u|+|V-v|+|Z-L|\le C\epsilon.
\]
Consequently the following new **actual** affine-sheared projection is near a parabola:
\[
   Z_*=(Z-\beta_0-\beta_1U-\beta_2 V)/\alpha
             =U^2+e,\qquad |e|\le C\epsilon .
\tag{19}
\]
Substitute \(Z=\alpha Z_*+\beta_0+\beta_1U+\beta_2V\) into the exact score (16). This absorbs only affine terms in the other three actual keys and the constant, never changing a true label. The coefficients of U,V,\(Z_*\) may all be arbitrarily large. The coefficient of W remains bounded by two. Therefore the abstract theorem applies to the actual projection \((T,Z)=(U,Z_*)\) with free ordinate \(Q=V\), residual ordinate \(H=W\), and margin \(\gamma'=c_1\gamma/r^2\), whenever (2) holds for that projection. Its budget (5) becomes
\[
     \tau_k\le C\frac{n+\sum_i\delta_i/\gamma}{k}.
\tag{20}
\]
This proves the local linear bare-first-mean theorem **for all original transverse and near-normal query directions on this genuine collapsed normalized rank-one curvature subclass**, not merely the previous near-normal direction family. Formula (19) and criterion (10) also supply a direct sufficient adaptive-spacing hypothesis on the actual keys and their actual parabolic errors. Bounded depth of (11) yields the same linear order, by (12) and the mean budget. For a finite collection of such local substocks one can divide the absolute threshold among them, paying their actual population and residual sums as in (20), so no artificial conditional-mean bound is required.

The constant-factor approximate parabola in (19) does not imply (2) for arbitrarily many densely spaced actual keys. In fact a physical nonconvex control appears in §6. The full collapsed moving-ten endpoint, including arbitrary overlapping projected-error intervals, is still open. For normalized strata other than rank-one, equation (16) remains a valid all-direction score reduction on the same chart, but the new chord theorem must not be applied without a separate true curvature-comparable projection or other proof. These distinctions also prevent a claim of a full new solution from the already proved global \(O(R\ln\ln R)\) upper.

## 6. Exact controls and a necessary obstruction example

The replay uses nine abstract banks of actual \(Z\)-graphs, including both smooth strongly convex polynomial graphs and independently perturbed near-parabolas with relative error as in (10). The actual key gaps include exponentially separated rational scales. It verifies 29,488 exact triple gap bounds, 16,202 strict actual queries and 453,608 scores, 388 distinct two-traces, 1,084 true crossing-mixture comparisons, and 482 same-B-sign noise inequalities including 343 with a zero B. 1,800 actual query witnesses use large curvature coefficients at least \(2^{20}\) in magnitude. An independent four-label construction solves an exact actual separating affine score with bounded H coefficient and B=0 for two crossing edges of the very same endpoint H colors. This tests precisely the new actual-chord cancellation, rather than reusing an ideal quadratic crossing calculation.

The physical replay takes four rational collapsing radii from \(r=64/1025\) down to \(r=70368744177664/1237940039285380274899124225\). Define \(J_0=(1,x_+), J_3=(1,x_-), J_1=2r(0,e_1), J_2=2r(0,e_2)\), and the true four-space with basis
\[
 J_0J_0^\mathsf T,\quad J_0J_1^\mathsf T+J_1J_0^\mathsf T,\quad
 J_0J_2^\mathsf T+J_2J_0^\mathsf T,\quad
 J_0J_3^\mathsf T+J_3J_0^\mathsf T+J_1J_1^\mathsf T .
\]
Every basis matrix satisfies the exact homogeneous sphere restriction and affine-row equation. Independence follows from the independent J columns, and normalized stereographic pullback gives the precise rank-one pivot basis. The third tangent derivative in the full first-jet limit is checked by subtracting twice the first basis matrix from the last and dividing by \(-2r\), which tends to \(V_0\)'s third tangent derivative. Thus these are actual rank-four spaces tending to the genuine full first jet, not rescaled abstract normals.

For each of four physical banks the replay checks 19 genuine S³ sites with nonzero signed w examples, actual Gram projection residuals, the exact relative-error spacing condition (10) on 171 label pairs, and the resulting 969 true triple curvature bounds. It checks 1,057 actual cap queries and 20,083 exact original/transformed score identities, including 987 genuinely large-transverse queries and 774 where the new normalized curvature coefficient exceeds 16 in magnitude. The W-to-actual-Gram-residual bound and exact constraint (17) are checked on every original site. The physical mean-to-margin comparison is also checked for each qualifying margin; it is not taken as evidence for arbitrary dense keys.

Finally use the **same actual collapsing systems** and scale \(h=2^{-16}\), with three sites \((u,v,w)=(-h,0,0),(0,0,4h^2),(h,0,0)\). They have genuine squared Gram residuals \(O(r^4h^4)\), while their actual transformed middle projection has \(U=0,\ Z=(4dh^2+16h^4)/(1+4dh^2)\), strictly exceeding the shared endpoint Z value \(h^2\) for the checked d near one. Thus the actual projected middle chord gap is strictly negative. This physical obstruction is consistent with (19), which permits errors at the scale of these key gaps squared. It excludes an automatic convex-position claim in the dense regime; it is not a lower bound on the actual strong-net cost.
