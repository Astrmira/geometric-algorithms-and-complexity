# Collapsing full first jet, normalized rank-one branch: a projective opposite-pole threshold class at arbitrary transverse scale

This extends the near-normal collapsing affine-plane theorem **2026-12-30-T2060-c2-fulljet-near-normal-sphere-reduction**, §5, using the newly established full parabolic rank-one chord-crossing endpoint. No small bound on the physical transverse query normal is now needed in the normalized rank-one branch, for the subclass whose physical threshold is within $O(r^2)$ of its value at the actual opposite plane-sphere pole. In particular the normalized constant and base coefficients can diverge. The linked height coefficient is exactly eliminated by a positive projective divisor; treating it as independently bounded in the old chart would have been incorrect. This is a genuine additional transverse subclass, not all transverse directions.

## 1. Exact physical coefficient linkage

Retain the exact physical collapsing plane $n\cdot x=d$ with $r^2=1-d^2>0$ from T2060. Its genuine actual rank-four moving evaluation-complement limit is the full first jet, and on the low residual branch $\delta_i/r^2=\epsilon_i\ll1$ the canonical normalized unit S² evaluation four-space is as in that note. At a normalized limiting rank-one two-kernel zero take the fixed normalized local chart frame $e_1,e_2,e_3,n$, the actual poles $x_\pm=d n\pm r e_3$, $a=-x_-$, and $e_h=r n+d e_3$. Use exactly its actual full S³ stereographic keys $(u,v,w)$ and denominator
\[
       L=u^2+v^2,\qquad \overline{\mathcal D}=1+L+2dw+w^2.
\]
The actual chart identity, not a projected score, is
\[
 \overline{\mathcal D}(1,x)
  =J(1,u,v,L+2dw+w^2)+2rw(0,e_h),
 \quad
 J=[(1,x_+),(0,2r e_1),(0,2r e_2),(1,x_-)] .
\]
All keys are bounded in the fixed normalized local patch, $\overline{\mathcal D}$ is bounded above and below by positive constants, and $|w|\le C\epsilon$. The exact normalized rank-one pivot relation gives
\[
 L=\alpha u^2+\beta_0+\beta_1 u+\beta_2 v+e_L,\qquad
 |e_L|\le C\epsilon,\quad \alpha\to1,
\]
where the chart coefficients are uniformly bounded and independent of the query.

For an original physical query $n_q\cdot x-k$, $\|n_q\|\le1$, put $n_n=n_q\cdot n$, $a_i=n_q\cdot e_i$, and $b'=k-d n_n$. Use **unscaled physical coefficients**
\[
 A=2r a_1,\quad B=2r a_2,\quad
 C=-r a_3-b'=n_q\cdot x_- -k,\quad K=r a_3-b'=n_q\cdot x_+-k .
\]
Then direct use of the actual chart identity gives
\[
 \overline{\mathcal D}(n_q\cdot x-k)
  =K+A u+B v+C(L+w^2)+E w,\qquad
 E=2d C+2r n_q\cdot e_h .
\]
The exact physical dependence $n_q\cdot e_h=r n_n+d a_3$ implies
\[
                  \boxed{E=d(C+K)+2r^2 n_n.}                    \tag{1}
\]
When the physical transverse normal is large compared with r, the separate coefficients E/r² and K/r² may be unbounded even if C/r² is bounded. Equation (1) is the linkage that permits removal of those apparently unbounded height contributions.

## 2. True positive projective chart

Set $\eta=1+d w$, which is bounded above and below by positive constants on the low normalized residual patch. Define the fixed **actual label coordinates**
\[
 T=u/\eta,\qquad Q=v/\eta,\qquad H_1=w/\eta,\qquad
 S=(L+w^2+d w)/\eta .
\]
Equation (1) gives the exact score
\[
 \frac{\overline{\mathcal D}}{\eta}(n_q\cdot x-k)
         =K+A T+B Q+C S+2r^2 n_n H_1.                           \tag{2}
\]
In particular the height coefficient remaining after division is now genuinely of physical scale $r^2$, even when E was not. This is a fixed projective transformation of the existing stock, not a query-dependent replacement of any actual tangent key.

Use the already established actual pivot relation:
\[
 \begin{aligned}
 S&=\alpha T^2+\beta_0+\beta_1T+\beta_2Q+\alpha H_2,\\
 H_2&=\frac{1}{\alpha}\left[
             \alpha(\eta-1)T^2+
             \beta_0(\eta^{-1}-1)+
             \frac{e_L+w^2+d w}{\eta}\right].
 \end{aligned}
\]
Since $\eta-1=O(w)$, all fixed label/chart factors are bounded, and $e_L,w=O(\epsilon)$, both actual noise ordinates satisfy $|H_1|+|H_2|\le C_0\epsilon=C_0\delta/r^2$ exactly as needed.

Dividing (2) by r² gives
\[
 \boxed{\quad
  \frac{\overline{\mathcal D}}{r^2\eta}(n_q\cdot x-k)
   = A' T+B' Q+C'(T^2+H_2)+D'H_1+K',
 \quad
 C'=\frac{\alpha C}{r^2},\quad D'=2n_n .
 \quad}                                                        \tag{3}
\]
Here $A'=(A+C\beta_1)/r^2$, $B'=(B+C\beta_2)/r^2$, $K'=(K+C\beta_0)/r^2$. These may be arbitrarily large and do not need uniform bounds. The actual original score margin is at least a fixed positive multiple of $\gamma/r^2$ after this true positive division.

## 3. The opposite-pole threshold subclass

Require only
\[
                 |n_q\cdot x_- -k|=|C|\le K_* r^2             \tag{4}
\]
for a fixed positive K_*. Then the actual coefficient $|C'|$ on the parabolic/noise feature in (3) is bounded, and $|D'|\le2$ always. Thus the full rank-one chord-crossing mean theorem **c2_parabolic_rank1_mean_chord_crossing_endpoint** applies directly to (3) at margin proportional to $\gamma/r^2$: the two actual noise ordinates have mean proportional to $\sum\delta_i/(Nr^2)$, and their unrestricted base coefficients and constant are allowed by that theorem. Quantitatively the cost on any such chart substock of m labels, at absolute threshold k', is
\[
                O_{K_*}\left((m+\sum_i\delta_i/\gamma)/k'\right)
\]
with the usual fixed local limiting-system constants. Hence the bare mean linear net endpoint holds for all original queries (4) in this normalized rank-one local branch, with arbitrary physical transverse norm and arbitrary overlap.

This contains the previous near-normal subclass $|n_{q,T}|\le K r$ for nontrivial local traces, since their old threshold bound implies (4) with a different fixed constant. But it is not equivalent to that subclass: queries can have $n_{q,T}$ of fixed nonzero order as r tends to zero, hence normalized transverse magnitude tending to infinity, while deliberately taking threshold $k=n_q\cdot x_-+O(r^2)$. The original chart may have simultaneously unbounded E/r², K/r² and base coefficients. Equation (3) still has the two bounded residual coefficients. There is no bound on the total number of such queries or on the coordinate precision.

The equality $C=0$ is allowed, as are pure normal/tangent directions and either sign of C. For some physical spheres the query contains the opposite stereographic pole; these are still valid original affine traces, and bounded open balls are not required by the net statement.

Condition (4) is posed for the chosen fixed normalized local pole. One cannot choose a different pole for every original query at zero cost: the normalized stock keys and the fixed affine-pivot relation would then vary, and the finite palette argument would need a separate counting proof. This note also does not assert that every normalized K=2 limiting block admits (3); its geometric algebra is specifically the normalized rank-one block. In particular the unrestricted transverse family whose normalized opposite-pole threshold diverges, and other normalized limit strata for transverse queries, remain outside this result.

## 4. Exact actual physical controls

The exact replay uses the T2060 genuine collapsing families with r→0, two actual rational orientations, normalized rank-four pivot blocks with and without moving perturbations, and actual full stereographic S³ labels. It independently retains all previous actual original Gram residual, plane, chart and same-key normalized evaluation checks, extends the stock to a fixed nonvanishing normalized patch as well as shrinking keys, and verifies the new positive projective divisor, true two-ordinate scaled-residual bound, linked coefficient (1), physical score equation (3), and bounded noise coefficients under fixed nonzero transverse physical normals. The threshold is chosen using the actual opposite pole, not from projected Q/H labels.

The replay checks 10 genuine moving physical/normalized rank-four space pairs, 180 actual S³ sites and their exact original Gram residuals, 180 transformed two-ordinate residual bounds, 720 exact new physical score/sign identities and coefficient/margin bounds, including 432 with large normalized constant and 720 genuine transverse magnitude checks as r shrinks (scale parameter up to 80 binary bits). It also verifies 540 actual positive bounded-ball squared-radius/power identities under the opposite pole's genuine stereographic chart (the counts include the individual site evaluations), and 38 of 40 physical query-bank choices are nontrivial on their actual stock. These are exact physical controls of the enlarged subclass, not a general full-jet theorem.
