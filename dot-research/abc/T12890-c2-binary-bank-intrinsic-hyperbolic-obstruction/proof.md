# 240. Intrinsic hyperbolic clearance obstruction for the exact 3D binary rectangle ball bank

## Scope
This is a witness-independent geometric obstruction for the specific physical stock of main note49 (congruent unit balls tangent to a line; before normalization their common radius is R_*). It applies to arbitrary alternative actual ball witnesses of the same prescribed grid traces on that stock, after arbitrary controlled-distortion changes of the physical point distances, and after arbitrary Möbius renormalizations that send the actual considered balls to bounded ordinary balls. It does not exclude a different stock realizing the same combinatorial table with arbitrarily large metric distortion, or a different high-margin hard range construction. All statements concern real ordinary ball membership.

## 1. Actual hyperbolic invariant of a ball
For a physical ball B(c,r) and strict inside points x,y define

 g_x=r²-|x-c|², g_y=r²-|y-c|²,
 K_B(x,y)= r² |x-y|²/(g_x g_y).

This is the standard Poincare-ball quantity, equal to sinh²(d_B(x,y)/2) in the hyperbolic metric of the ball, so cosh d_B=1+2K_B. Normalizing the ball by a similarity does not change it. If both x,y have relative inward clearance at least eta, then g_x,g_y>=eta r², |x-y|<=2r, and hence

               K_B(x,y) <= 4/eta².                        (1)

There is also a version convenient for arbitrary witnesses: if x has an actual outside label x0 and y has an actual outside label y0, including boundary labels outside an open ball, then their Euclidean inward clearances H_x,H_y satisfy
 H_x<=|x-x0|, H_y<=|y-y0|,
 g_x<=2r H_x, g_y<=2r H_y.
Thus

               K_B(x,y) >= |x-y|²/(4 |x-x0| |y-y0|).      (2)

This bound contains no query center, radius, or query bit-height.

The invariant is unchanged under any Möbius map taking the considered ball interior onto another bounded ordinary ball interior. Here is an algebraic verification, including possible intermediate exterior or halfspace images. Under stereographic lift Phi(u)=(2u,|u|²-1)/(1+|u|²), write U=(1,Phi(u)) on the future Lorentz light cone, with Lorentz pairing <U,V>=U_0 V_0-sum_{i>0}U_i V_i. For the ball's affine cap coefficient row l=(b,w) from packet 237, lU=g_u/(1+|u|²) and its dual Lorentz norm is b²-|w|²=-r². Direct calculation gives

 K_B(x,y) = r² <X,Y>/(2(lX)(lY)),

because <X,Y>=2|x-y|²/[(1+|x|²)(1+|y|²)]. A projective future-Lorentz frame sends X to M X/s_x and Y to M Y/s_y; the row becomes l M^(-1), preserving its dual Lorentz norm. The scale factors cancel exactly in the displayed expression.

For clarity the ordinary generating Möbius transformations have this representation. Use the unnormalized null lift Z=(1+|u|²,2u,|u|²-1), and write Difference=Z_0-Z_last, Sum=Z_0+Z_last, Mid=(Z_1,...,Z_d). A translation by t fixes Difference, sends Mid to Mid+t Difference, and Sum to Sum+2 t dot Mid+|t|² Difference, preserving Difference*Sum-|Mid|². Orthogonal maps of u rotate Mid. A dilation by a>0 fixes Difference, sends Mid to a Mid and Sum to a² Sum; dividing the full linear map by a makes it Lorentz-preserving projectively. Unit inversion u->u/|u|² fixes Mid and Z_0 while reversing Z_last, with the unnormalized scalar allowed, and preserves the same form. All preserve the future light cone projectively. This establishes invariance for any composition of the ordinary similarities and spherical inversions, including a composition whose intermediate query is not bounded. If its final image is a bounded ball with oriented inside component, the final positive cap power and formula above apply. Thus the obstruction holds even if a different admissible Möbius re-centering is chosen for every query individually.

## 2. Specific physical stock and outsider labels
Take depth L>=1, Q=2^L, D=8^L, B0=4096 D², R_*=D B0^L, as in main note49 section 3 with K=1. Let A_s be the binary address s read in base B0 and v_t the note's rational unit-circle addresses. A block of layer i, horizontal start u and vertical start w, has actual physical label

 theta_i=B0^i/16, h_i=8^(-i), m_i=1-h_i²/4,
 p_(i,u,w)=( A_u+theta_i m_i, (theta_i²/(2R_*)) v_w ).

The original grid-cell witness center is (A_s,R_* v_t) with radius exactly R_*; its positive labels are precisely the aligned blocks containing (s,t), all strict. We may restrict to the even-even block parity stock of main note45, with one eligible label in a layer at most for each query. The full aligned-block stock has the same conclusions below.

For a fixed grid cell (s,t), let p_i denote the unique hit label of layer i whenever that label is retained. The horizontal coordinate excess over A_s lies in

              theta_i/2 <= (p_i)_x-A_s <=theta_i.         (3)

Indeed A_s-A_u in the horizontal block is nonnegative and strictly less than B0^i/(B0-1); divide by theta_i, use m_i>=3/4 and 16/(B0-1)<1/4. Thus any two hit layers i<j have

              |p_i-p_j| >= theta_j/4,                   (4)

since theta_i=theta_j/B0^(j-i)<=theta_j/4.

Crucially, for each retained hit p_i with i>=2, there is another retained label p_i^out with exactly the same layer i and horizontal block u but a different even vertical block w'. There are 2^i vertical block indices in layer i, at least two of them even for i>=2. This different block does not contain t, hence is an actual outsider of the designated grid trace. Its first coordinate is identical and its two perpendicular coordinates differ by at most theta_i²/R_* because the v addresses are unit vectors. Therefore

               |p_i-p_i^out| <= theta_i²/R_*.            (5)

These outsider labels belong to the same actual parity stock, not to a made-up continuum support. Layers 0,1 may lack this second even vertical block and are explicitly excepted.

## 3. Alternative witnesses and finite metric distortion
Let F be any injective map of this finite physical stock into a Euclidean space (in particular R³) with finite bi-Lipschitz constants 0<alpha<=beta:

 alpha |u-v| <= |F(u)-F(v)| <= beta |u-v|

for every pair of stock labels. Put kappa=beta/alpha. Consider any ordinary ball B' in the new stock ambient space whose trace on the F-image is exactly the designated grid trace. Its center and radius need not be related in any way to the original note49 witness. Strict inside hit labels can be used below; closed-boundary hits are never eta-deep for positive eta.

For any two strict hit labels p_i,p_j with i<j and i,j>=2, the images of their same-level alternative vertical labels are actual outside points of B', because the entire trace was preserved. Equations (2), (4), (5) give

 K_(B')(F(p_i),F(p_j))
 >= alpha² theta_j² / [64 beta² (theta_i²/R_*)(theta_j²/R_*)]
 = R_*²/(64 kappa² theta_i²)
 = 4 D² B0^(2(L-i))/kappa²
 >= 4 B0^(2(L-i))/kappa².                              (6)

After any admissible Möbius renormalization of the realized ball B', this same bound holds for the renormalized inside labels by section 1. The original F may be identity, an affine map of arbitrary condition number, a bounded-distortion nonlinear map of the finite stock, or a mapping into a higher ambient dimension with the stated metric inequalities. Only the fixed original stock distances and exact prescribed trace are used.

Suppose the renormalized witness contains m eta-deep retained labels at distinct original layers. At most two are from layers 0,1. If m>=4, there are at least m-2 deep labels with i>=2, and their smallest layer i has L-i>=m-3. Take any later one j. Equations (1) and (6) imply

                 ln(1/eta) >= (m-3) ln B0 - ln kappa.     (7)

The inequality is automatic for m<=3 using kappa>=1, so (7) applies uniformly with no exception in its statement. In particular for identity distortion every exact alternative witness, under any admissible Möbius renormalization, can have at most 3+ln(1/eta)/ln B0 eta-deep original layer labels. Since ln B0=(12+6L)ln2, a fixed positive fraction m>=cL of robust layers requires exp(-Omega(L²)) relative clearance. Polynomial clearance in the binary side length Q=2^L permits only O(1) layers. More generally if ln kappa=o(L²), even such a global metric re-embedding followed by arbitrary ball re-fitting and conformal renormalization cannot make a positive fraction of the layers polynomial-clearance core hits. To do so requires distortion exp(Omega(L²)) under these stated conditions.

The same bound yields intrinsically hyperbolic dispersion: if m strict-inside layer labels of a witness lie in a hyperbolic ball of radius T (its hyperbolic center can be arbitrary), then the corresponding hyperbolic diameter is at most 2T. By cosh d=1+2K and (6), for m>=4,

 2T >= d >= ln(1+2K) >= 2(m-3)ln B0 - 2ln kappa + ln 8.

In particular T >= (m-3)ln B0-ln kappa. This is independent of the chosen Euclidean center and of all Möbius gauges; it also applies without a Euclidean relative-margin assumption. It supports, for this physical bank only, the idea that log² precision is tied to strong genuine internal hyperbolic separation.

For the original specified note49 balls, the two-layer estimate even works for layers 0,1 without an outside label. Their actual power has upper bound g_i<=theta_i²h_i² (from note49 formula (3), using 1-m_i²<=h_i²/2 and 2m_i x_i<=h_i²/32) and the same horizontal separation (4). Directly K>=16 D² B0^(2(L-i))/(h_i²h_j²). The outsider argument is stronger in a different sense: after sacrificing at most those two exceptional layers, it does not assume the original power upper or the original prescribed center and radius.

## 4. Stability and limits
For any fixed finite depth, the positive separation and outsider distance estimates have strict or finite positive quantitative room. Sufficiently small independent clone perturbations of every retained label, preserving each designated trace's seed-induced memberships, preserve (4),(5) up to absolute factors. One can choose neighborhoods far smaller than the minimum positive theta_i²/R_* and pair distances. Then the identical outsider argument applies to pairs of clones from different layers with changed absolute constants, regardless of how some query is re-fitted to those exact cloned memberships. The count is of distinct original layers, not individual clone multiplicities.

This is a geometry-level limitation of one physical realization family (and its metric-distortion/Möbius neighborhood), stronger than a bound on the numerical coefficient precision of the initially chosen witnesses. It is not a realization-independent lower bound for the abstract binary rectangle incidence matrix; a different embedding could change the outsider/mutual-distance relation. It does not settle either free C2 or the conjectured sqrt-log radial/hyperbolic core upper in dimension three.

The exact native control independently rebuilds true finite note49 stocks, checks the layer separation and actual outside partner distances, uses alternative real balls with changed squared radius and center whose full parity trace signs are checked, verifies the hyperbolic lower on their actual powers, and verifies the exact rational inversion invariance. The general arbitrary-witness and distortion argument is analytic; the replay is not a search over all alternative witnesses.
