# C2 reciprocal-scale comb: discrete contact area obstruction, flag-chain reduction, and a finite-field countercontrol to parameter boxes alone

## 1. Local true inequalities imply a discrete contact relation

Work in a common local Euclidean cube and a curvature bank \(\kappa_i\in[\kappa_0,2\kappa_0]\), as in the actual shallow strip comparison of the preceding packet. Write a row's parameters as \((m_i,\beta_i,\alpha_i)\), where \(m_i\) is its projected strip slope. Consider the graph of rows in which two row vertices are adjacent if they share an actual marked label with the required shallow and competitor-exclusive x-middle witnesses. Suppose at that label's slope span \(L_p\), both strip widths are sufficiently small relative \(L_p\), e.g. \(w_i,w_j\le\sigma L_p\) with σ as in the preceding large-span comparison.

The already established actual-ball inequality is
\[
 |(\alpha_i-\alpha_j)+m_i(\beta_i-\beta_j)|
       \le \rho^{-1}(4\kappa_0+2w_i|\beta_i-\beta_j|).
\]
The reciprocal beta-span estimate at p gives \(w_i|\beta_i-\beta_j|=O_{\rho,\sigma}(\kappa_0)\). The same comparison in the reverse direction holds for \(m_j\). Thus there is a fixed C≥1 with both
\[
 \left|\alpha_j-\alpha_i+
                    \tfrac12(m_i+m_j)(\beta_j-\beta_i)\right|\le C\kappa_0,
 \qquad |(m_j-m_i)(\beta_j-\beta_i)|\le C\kappa_0 .              \tag{1}
\]
Enlarge C if necessary. Nothing in (1) depends on the absolute precision or relative aspect of these two rows. Only pairwise shared-mark actual separator/score geometry has been used.

The first relation is a discrete approximate contact condition for the one-form \(d\alpha + m\,d\beta\). It is stronger than mere reciprocal area boxes in parameter space.

### 1.1 Closed-walk signed area

For any closed walk \(i_0,i_1,\ldots,i_t=i_0\) in that row graph, the telescoping \(\alpha\)-increments vanish. Summing the trapezoidal m dβ increments in (1) gives the ordinary polygon signed area in the (m,β) plane:
\[
 \left|\frac12\sum_{r=0}^{t-1}
               (m_{i_r}\beta_{i_{r+1}}-m_{i_{r+1}}\beta_{i_r})\right|
                                           \le Ct\kappa_0.     \tag{2}
\]
The equality with the trapezoid sum follows because the extra term \(\frac12\sum (m_{i_{r+1}}\beta_{i_{r+1}}-m_{i_r}\beta_{i_r})\) telescopes too. This is the algebraic signed area, so it holds even for non-simple projected walks, repeated positions, or self-intersection. It is not a bound on unsigned enclosed area. In particular, arbitrary signed-area cancellations remain a genuine limitation.

### 1.2 No short alternating robust wide/narrow rectangle

Suppose four rows form a four-cycle with alternating parameter edges dominant in m (the first and third) and dominant in β (the second and fourth). The two m-edges have absolute m increments at least L, and the two beta-edges have absolute beta increments at least H. Each edge satisfies the second relation of (1). Then
\[
                                      LH<16 C\kappa_0            \tag{3}
\]
is necessary.

To prove this, write the first two directed increments as \(e_1=(a,u)\), \(e_2=(v,b)\). If \(|ab|\ge LH\ge16C\kappa_0\), the edge product bounds give \(|u|\le C\kappa_0/|a|\), \(|v|\le C\kappa_0/|b|\). Closure and the lower length bounds on the opposite two edges imply the opposite m increment \(a'\) differs from −a by at most \(2C\kappa_0/H\le|a|/8\), and similarly \(b'\) differs from −b by at most \(|b|/8\). Hence the third edge's beta increment has magnitude ≤\(2C\kappa_0/|a|\), and the fourth edge's m increment ≤\(2C\kappa_0/|b|\). Put \(e_3=-e_1+\Delta\). Then \(|\Delta_m|\le3C\kappa_0/|b|\) by closure and \(|\Delta_\beta|\le3C\kappa_0/|a|\). By the polygon diagonal determinant identity,
\[
 \operatorname{Area}=\det(e_1,e_2)+\tfrac12\det(e_1+e_2,\Delta).
\]
The first determinant differs from ab by at most \(C^2\kappa_0^2/|ab|\le C\kappa_0/16\). The second term's magnitude is at most \(3(1+1/16)C\kappa_0\), because \(|a+v|\le(1+1/16)|a|\), \(|u+b|\le(1+1/16)|b|\). Thus the absolute area exceeds \(16C\kappa_0-4C\kappa_0>4C\kappa_0\), contradicting (2). This is a true obstruction to robust four-corner reciprocal grids; it does not exclude longer cycles with area cancellation.

## 2. A second viewpoint: scale-ordered approximate real point-line flags

For every physical mark p choose one deterministic anchor row with parameters \((m_p,\beta_p,\alpha_p)\). Suppose every incident row i obeys the slope and reciprocal beta bounds
\[
                  |m_i-m_p|\le L_p,\quad
                  |\beta_i-\beta_p|\le C\kappa_0/L_p
\]
and the true affine comparison in (1) with either endpoint slope (use the symmetric inequality and the product bound to get this with an adjusted C). Associate p to the flag consisting of point \((\beta_p,\alpha_p)\) and the real line
\[
                       \ell_p:\quad \alpha+m_p\beta=\alpha_p+m_p\beta_p .
\]
If p and q both mark row i and \(L_p\ge L_q\), then
\[
              |\alpha_p-\alpha_q+m_q(\beta_p-\beta_q)|
                                                \le 3C\kappa_0 . \tag{4}
\]
Indeed use \(\alpha_i-\alpha_p+m_i(\beta_i-\beta_p)=E_p\) and
\(\alpha_i-\alpha_q+m_q(\beta_i-\beta_q)=E_q\), with \(|E_p|,|E_q|\le C\kappa_0\). Subtract and bound the remaining term by
\[
                   |m_i-m_q||\beta_i-\beta_p|
                             \le L_q\, C\kappa_0/L_p\le C\kappa_0.
\]
Thus the anchor point of the wider slope-span label is within a fixed affine residual of the narrower label's flag line. This statement is independent of the absolute scales and does not require all row marks have comparable L_p.

For each row, sort marks by increasing L_p. Every later anchor point is approximately on every earlier flag line. In particular:

* if two earlier anchor slopes differ by Δm>0, all later anchor points have beta-diameter at most \(12C\kappa_0/\Delta m\), by subtracting their two line-residual inequalities at two later points;
* if two later anchor points have beta separation Δβ>0, all earlier flag slopes have diameter at most \(12C\kappa_0/\Delta\beta\), by the same calculation.

These constraints suggest a true planar point-line/contact model of the reciprocal aspect comb, not an arbitrary box incidence model. They do not by themselves establish the desired global near-linear bound. Approximate flag chains may involve many nested narrow clusters; their arbitrary-depth counting remains to be solved.

## 3. Pure reciprocal anchor/scale incidence has a polynomially dense countercontrol

This construction is **abstract labelled incidence with real parameter anchors**, not a stock of points and actual ball rows. It shows why box grouping, the pair-codegree condition and robust disparate slope spans alone, without genuine contact/affine ball constraints, cannot settle the remaining problem.

Fix integer s≥2 and let \(E=\mathbb F_{2^s}\). Put d=4s. Distinct rows are all \(v\in\mathbb F_2^d\), viewed as two low blocks of s bits (field elements x,y) and 2s high bits. There are \(M=2^{4s}\) rows.

For every index \(j=2s,\ldots,4s-1\), choose distinct \(a_j\in E\) (possible because \(2s\le2^s\)). Choose a fixed nonzero linear form \(\ell:E\to\mathbb F_2\). Set
\[
           U_j=\{(x,a_j x,\ell(x)e_j):x\in E\}\subseteq\mathbb F_2^d ,
\]
where \(e_j\) refers to high coordinate j. This is an s-dimensional binary subspace. If \(U_j\cap U_k\) has a vector with first block x, equality of the second blocks forces \((a_j-a_k)x=0\), hence x=0 for j≠k. Their intersection is therefore zero.

For every j use all affine cosets of \(U_j\) as distinct stock labels. Label p is marked by exactly the rows v in that affine coset. The label count, row marked count and degree per label are
\[
       N=2s\,2^{3s},\qquad k=2s,\qquad \deg(p)=2^s .
\]
Every row marks one label at every level. Two distinct labels at a common level are disjoint; labels from different levels have intersections of size at most one because their direction subspaces intersect only at zero. In particular point-pair codegree is one. Also \(k=\Theta(\log N)\), and \(M=N^{4/3}/(2s)^{4/3}\), a polynomially superlinear number of rows.

Choose any integer base B≥4, possibly arbitrarily large. Give the rows actual real scalar parameter values
\[
 m(v)= B^{-d}\sum_{h=0}^{d-1} v_h B^h,\qquad
 \beta(v)=\sum_{h=2s}^{d-1} v_h B^{-h},\qquad
 \kappa_0=B^{-d}.
\]
Both parameters are bounded between 0 and 1. For a label p which is a coset of \(U_j\), all high coordinates except j are constant across its rows and bit j takes each value in exactly half of them. Only low coordinates can vary otherwise. The actual m-span \(L_p\) is between
\[
       \left(1-\frac1{B-1}\right)B^{j-d}
         \quad\hbox{and}\quad
       \left(1+\frac1{B-1}\right)B^{j-d}.
\]
The lower bound follows because any two rows of this coset differing in bit j differ in m by at least the leading digit minus all lower possible digits. In fact that separation applies to all cross-half pairs: the scale is robust, not an outlier phenomenon. The beta-span of the same label is exactly \(B^{-j}\), with each half at one of its two possible values. Thus their product lies in a fixed constant interval about \(\kappa_0\); choosing any incident row as the anchor gives a genuine reciprocal parameter box containing all its candidate rows. Every row's marked labels have **one distinct span at each of the 2s levels**, and consecutive scales differ by an arbitrarily large ratio ∼B. No positive fraction is forced into any fixed comparable band when B tends large and s grows.

This bank has all the basic reciprocal-box, distinct scale, robust-span and point-pair-codegree constraints but no asserted physical points, projected lines, actual ball membership, or alpha variables satisfying (1). It is not a counterexample to the actual geometric conjecture.

## 4. The contact area law genuinely excludes this abstract bank

Pick any two distinct levels j<k. For each choose \(u_j\in U_j\), \(u_k\in U_k\) from a field element with \(\ell(x)=1\). In the row co-incidence graph there is the four-cycle
\[
                     0,\quad u_j,\quad u_j+u_k,\quad u_k,\quad0,
\]
because consecutive rows belong to a coset of the appropriate subspace. The addition is binary XOR. Its two j-edges change high bit j alone, its two k-edges change high bit k alone. For each edge, the beta difference exactly toggles that high bit; the m difference is its leading digit plus only lower-coordinate changes.

In the (m,β) plane the corresponding high-digit-only rectangle has side increments \((B^{j-d},B^{-j})\) and \((B^{k-d},B^{-k})\) (the two increments are not axis-aligned but they span a parallelogram). Its absolute signed area is
\[
                         \kappa_0(B^{k-j}-B^{j-k}).
\]
The error from the low-coordinate m-digits is at most \(4\kappa_0/(B-1)\). Indeed their unscaled maximum is \(\sum_{h<2s} B^h \le B^{2s}/(B-1)\), and every beta coordinate here is at most \(B^{-j}+B^{-k}\); apply the shoelace sum to the four m-coordinate errors. Hence
\[
 |\operatorname{Area}|\ge
       \kappa_0\big(B^{k-j}-B^{j-k}-4/(B-1)\big).
\]
For any fixed comparison constant C, choose B sufficiently large. This already exceeds \(4C\kappa_0\) for adjacent levels, contradicting (2). There is **no real assignment of alpha values to the rows** satisfying all the genuine shallow-strip comparison inequalities (1) with that fixed C. Thus the countercontrol is specifically ruled out by the true geometry's discrete contact relation, rather than being an irrelevant pair-codegree construction.

The remaining open step is a general bound on a scale-comb geometric incidence family using (2)–(4) or other actual geometry. In particular one may not infer that no polynomial superlinear family exists merely because this highly symmetric finite-field architecture fails. Longer closed walks can have exact signed-area cancellation, and a row graph can have many parameter-coincident points; those are explicit limitations of the current mechanism.

## 5. Independent exact control

The executable replay explicitly builds the binary subspaces and all their cosets for s=2,3,4 (fields of 4,8,16 elements; polynomial definitions separately checked to have no zero divisors). It checks closure of every constructed subspace and every trivial pairwise intersection. All row-to-label incidences are actually enumerated, giving 69,888 abstract rows, 36,096 abstract labels and 549,888 incidences across the three banks. All 1,897,984 row-induced label pairs are inserted into an independent uniqueness set, with no repeated pair; thus codegree one is verified directly, not only by the subspace argument. For all 36,096 cosets it computes their exact actual scalar parameter extrema and robust opposite half-span gap using base B=257, verifying the stated reciprocal product inequalities without any floating point. It then checks 784 four-cycles (over all pairs of levels and several translated base rows), verifies all 3,136 actual abstract co-label edges, and computes their exact signed parameter-plane area. Every cycle violates the contact bound with comparison constant C=10. The theoretical family supports any fixed C by increasing B and arbitrarily large s; the finite replay is a separate small exact verification.

Four independently constructed slopped parameter quadrilaterals at scale powers up to \(2^{1024}\) verify the edge-product and large-area calculation, and three exact planar flag residual examples check the elementary elimination of line slopes. These are algebraic parameter controls, not actual ball incidence realizations. The actual true-ball local origin of (1) is the previously frozen reciprocal-anchor packet, whose physical sphere scores and shared-middle inequalities were independently checked there.

In particular the field replay **does not** claim a real projected-line or ball-row representation of its cosets. Its purpose is the exact algebraic obstruction to using only pair codegree plus reciprocal scale boxes, and the fact that the actual contact relation excludes this concrete dense abstract architecture.
