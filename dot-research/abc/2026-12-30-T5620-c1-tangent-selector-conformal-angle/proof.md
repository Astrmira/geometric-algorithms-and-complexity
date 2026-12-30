# C1/C6 tangent-selector addendum: invariant near-tangent angle obstruction and exact inversion law

## Conclusions

Assume the real strictly empty circular contact selector conditions of the previous packet \`c1_tangent_clone_voronoi_angle_budget\`. In that notation each sphere of positive radius \(R_B\) has \(k_B\ge3\) distinct contacts on a circle of radius \(r_B>0\), center \(o_B\), and plane normal \(n_B=w_B/\kappa_B\), where \(\kappa_B=\|w_B\|\ge1\) and the fixed unit clone directions satisfy \((p-c_B)\cdot e_p=0,\ w_B\cdot e_p=1\) on all contacts. Write \(c_B=o_B+H_Bn_B\). Define
\[
             s_B=1/\kappa_B,\qquad a_B=s_B H_B/r_B,\qquad
             \eta_B=(s_B^2+a_B^2)^{1/2}
                    =\frac{R_B}{\kappa_B r_B}.
\]
Here \(\eta_B\in(0,1]\) is precisely the sine of the unoriented angle between each contact's unit clone direction \(e_p\) and the tangent line to its contact circle. In particular it is a conformal invariant of the contact data, unlike the common translation condition \(\kappa_B\) alone.

The angular budget of the previous packet implies the following **condition-independent, invariant restriction**. With an absolute constant \(A_0=128\) (not optimized),
\[
                  \boxed{\sum_{B:\,k_B\eta_B\ge A_0} k_B\le4N.}            \tag{1}
\]
Thus after removal of at most \(4N\) rich contact incidences, every remaining selector circle has *all* its clone directions within sine \(A_0/k_B\) of actual circle tangents. In a superlinear-contact construction the required extreme condition is not simply a large sphere-center shift \(\kappa_B\); almost all rich incidence mass must approach a genuine tangent-to-circle field, in a conformally invariant sense.

There is also an exact Euclidean inversion law for the selector condition. Let \(q\) be a pole off the finite point stock and off every relevant sphere boundary. Under inversion about \(q\), transport the clone directions by the normalized differential, and use an inner or exterior empty sphere as appropriate. The circular selector conditions persist with a new common shift vector, whose norm is
\[
 \boxed{\kappa'_B=\kappa_B
 \frac{\sqrt{(\|o_B-q\|^2-r_B^2)^2+
                   4r_B^2((o_B-q)\cdot n_B)^2}}
      {\big|\|c_B-q\|^2-R_B^2\big|}.}                            \tag{2}
\]
The transformed contact circle still has the same \(\eta_B\), so necessarily \(\kappa'_B\ge1/\eta_B\). The previous angular inequality may be applied after any such inversion, separately to the inside- and exterior-empty subfamilies, giving an overall right-hand-side at most \(2\pi N\).

These are further restrictions on the exact tangent-clone microselector architecture, not a full analysis of unrestricted ordinary balls. In particular the difficult near-tangent invariant regime \(\eta_B k_B\ll1\) is **not excluded**. No assertion of global curvature bounds or a shared pole improving all spheres is made.

## 1. Clone coordinates and an invariant refinement of the angular budget

At a contact \(p=o_B+r_Bu_p\), with \(u_p\) a unit vector perpendicular to \(n_B\), equation \((p-c_B)\cdot e_p=0\) and \(e_p\cdot n_B=s_B\) give
\[
 e_p\cdot u_p=(H_B/r_B)s_B=a_B .
\]
Writing \(J_n u=n_B\times u\), we therefore have
\[
                   e_p=s_B n_B+a_Bu_p+b_p J_n u_p,
                \qquad b_p^2=1-s_B^2-a_B^2.
\]
The magnitude of \(b_p\) is fixed over the circle; its sign may vary with contact. The circle tangent is the span of \(J_nu_p\). Since \(e_p\) is unit, its sine of angle to this tangent line is exactly \(\eta_B=\sqrt{s_B^2+a_B^2}\).

Recall the Voronoi slice proof. At \(p\) the original planar normal sector \(\beta_{B,p}\) in \(n_B^\perp\) is the normal cone of the convex contact polygon at \(p\), in particular it contains the radial direction \(u_p\) in its interior. Its angle is less than \(\pi\) and the sector angles sum to \(2\pi\). The slice inverse projection has the explicit formula
\[
                        L_p(v)=v-s_B^{-1}(e_p\cdot v)n_B
                    \qquad(v\in n_B^\perp).
\]
For unit \(v\), its squared stretch is \(1+\kappa_B^2(e_p\cdot v)^2\), and its singular values are \(1,\kappa_B\). The angular derivative of the unit-direction map is therefore
\[
                \frac{\kappa_B}
                     {1+\kappa_B^2(e_p\cdot v)^2}.               \tag{3}
\]
This follows either directly in a principal basis or by the usual angular derivative \(|\det L|/\|Lv\|^2\) for a planar linear map. The previous proof gives a genuine polygon angle \(\beta'_{B,p}\) in every contact slice and a total exterior turn over all circles bounded by \(2\pi N\).

First, without using \(a_B\), (3) is everywhere at most \(\kappa_B\), so \(\sum_p\beta'_{B,p}\le2\pi\kappa_B\). Hence if \(k_B s_B=k_B/\kappa_B\ge4\), the total exterior turn charged by this sphere is at least \(\pi k_B/2\).

Next assume \(a_B\ne0\), and set \(t_B=|H_B|/r_B=\kappa_B|a_B|\). Suppose \(t_B\ge1\). Call a sector small if \(\beta_{B,p}\le |a_B|/2\). Every unit \(v\) in such a sector has angular distance at most \(\beta_{B,p}\) from its radial direction \(u_p\), hence \(\|v-u_p\|\le\beta_{B,p}\). So
\[
                         |e_p\cdot v|
                   \ge |a_B|-\beta_{B,p}\ge |a_B|/2 .
\]
By (3), the stretch of angular length there is at most
\(\kappa_B/(1+t_B^2/4)\le4\kappa_B/t_B^2\). Summing these sectors using their total angle at most \(2\pi\) gives a total contribution at most \(8\pi\kappa_B/t_B^2\). There are fewer than \(4\pi/|a_B|=4\pi\kappa_B/t_B\) other sectors, by the same \(2\pi\) normal-angle sum, and each of their image angles is less than \(\pi\). Therefore
\[
 \sum_{p\in S_B}\beta'_{B,p}
       \le 8\pi\kappa_B/t_B^2+4\pi^2\kappa_B/t_B
       \le (8\pi+4\pi^2)/|a_B|.                                 \tag{4}
\]
In particular if \(k_B|a_B|\ge2(8\pi+4\pi^2)/\pi\), this is at most \(\pi k_B/2\). If \(t_B<1\), then \(|a_B|<s_B\), and a large enough \(k_B|a_B|\) instead invokes the preceding \(s_B\) case.

If \(k_B\eta_B\ge128\), at least one of \(k_Bs_B\) or \(k_B|a_B|\) is at least \(128/\sqrt2\). This exceeds both displayed sufficient constants. So each such sphere charges exterior turn at least \(\pi k_B/2\) and the global \(2\pi N\) budget yields (1).

Importantly this does not bound a small but fixed product \(k_B\eta_B\) below 128 in the same way. Under very large condition factors, a regular polygon with clone tangent projection close enough to the circular tangent can have all its image wedge angles approach \(\pi\), hence negligible charges. The actual offset examples in the replay independently illustrate that distinction.

## 2. Circle and sphere inversion radius formulas

Translate the inversion pole \(q\) to the origin, apply the inversion \(x\mapsto x/\|x\|^2\), and keep the notation relative to \(q\) in this paragraph. The usual inverted sphere radius is
\[
                     R'_B=R_B/|d_B|,\qquad
                     d_B=\|c_B-q\|^2-R_B^2\ne0 .
\]
It follows directly by substituting the inversion in the sphere power.

For completeness the inverted circle radius is
\[
       r'_B=r_B/\sqrt{\Delta_B},\qquad
       \Delta_B=(\|o_B-q\|^2-r_B^2)^2
                  +4r_B^2((o_B-q)\cdot n_B)^2>0 .              \tag{5}
\]
Indeed a circle not through the inversion pole maps to a circle. Take the diameter whose endpoints \(p_+,p_-\) attain the closest and farthest distance to the origin along the projection of the original circle-center vector into its plane. If the projection is zero all distances are equal and any diameter suffices. These two points invert to the radial extrema of the image circle and are antipodal there, by monotonicity of reciprocal distance; when all distances are equal inversion acts as a constant scaling. Inversion multiplies a chord distance by \(1/(\|p_+-q\|\|p_--q\|)\). The squared product of the two distances is
\[
          (\|o_B-q\|^2+r_B^2)^2
          -4 r_B^2 \|\operatorname{proj}_{n_B^\perp}(o_B-q)\|^2
           =\Delta_B .
\]
This proves (5). The pole is not on the circle because it is off the containing sphere boundary.

For a point \(x\ne q\), the power of the inverted sphere at its inverted position is exactly its original power divided by \(d_B\|x-q\|^2\). Consequently the original strictly empty inside sphere maps to a strictly empty inside sphere if \(d_B>0\), or to a strictly empty *exterior* sphere (all off-contact points strictly inside it) if \(d_B<0\). The contact sets as label sets remain the same.

## 3. The common shift under conformal tangent transport

At \(p=o_B+r_Bu_p\) write
\[
                    m_p=\frac{r_B n_B+H_B u_p}{R_B}.
\]
This unit vector is tangent to the sphere \(B\), perpendicular to its circular tangent, and continuous along the circle. By the exact tangent identities above, \(e_p\cdot m_p=\eta_B>0\) at every designated contact.

The normalized differential of inversion at a point \(p\ne q\) is an orthogonal reflection, so it preserves angles between tangent directions. It sends the sphere's tangent plane to the image sphere's tangent plane, and the circle's tangent line to the image circle's tangent line. The vector field given by transport of \(m_p\) along the whole circle is therefore, up to one global sign, the corresponding unit transverse sphere-tangent field \(m'_{p'}\) constructed from the new circle orientation and sphere center offset. The sign is global because both such fields are continuous along the connected circle, and at each point their directions agree up to sign. There is no pole on the circle.

In particular the transported unit clone directions \(e'_{p'}\) satisfy
\(e'_{p'}\cdot m'_{p'}=\pm\eta_B\) with that same sign over the contacts, and are tangent to the new sphere. Since the new circle's planar normal \(n'_B\) has component \(r'_B/R'_B\) along this transverse tangent field, and zero component along the circle tangent,
\[
                 e'_{p'}\cdot n'_B=\pm\eta_B r'_B/R'_B
\]
is constant and nonzero. Thus choose
\[
                     w'_B=\pm n'_B R'_B/(\eta_B r'_B).
\]
It obeys \(w'_B\cdot e'_{p'}=1\), and \(w'_B\cdot p'\) constant on the contact circle. This is the same architecture. Its new norm is \(\kappa'_B=R'_B/(\eta_B r'_B)\). Substitute the two radius formulas and the definition of \(\eta_B\) to get (2).

The exterior-empty case needs no new angular proof: use farthest-site Voronoi cells \(\{c:\|c-p\|\ge\|c-x\|\ \forall x\in P\}\), which are convex polyhedral sets. At an exterior-empty circle the active local cone is the reversed planar normal sector times the free circle-axis line. Its transverse plane slice is still a pointed polygonal corner because the common shift has nonzero transverse component. In particular for each incident label the corresponding farthest-cell slice has two-dimensional interior locally, even if its point \(p\) is not itself in that cell. The sum of actual exterior turns of the counted slice vertices is again at most \(2\pi\). Apply the previous angle budget separately to the inside- and exterior-empty subfamilies, for total right-hand side at most \(2\pi N\).

One can express (2) geometrically. Put
\[
    A=\|o_B-q\|^2-r_B^2,\quad B_0=2r_B((o_B-q)\cdot n_B),
      \quad t=H_B/r_B.
\]
Then \(d_B=A+tB_0\) and \(\Delta_B=A^2+B_0^2\). By Cauchy–Schwarz,
\[
        \frac{1}{\kappa'_B}=\eta_B
         \frac{|A+tB_0|}{\sqrt{1+t^2}\sqrt{A^2+B_0^2}}
        \le\eta_B .
\]
An individual sphere can often be reconditioned geometrically by moving the pole so these two scalar directions are nearly aligned. This does not produce a shared favorable pole for an arbitrary whole family at different scales/positions, and even the best possible \(\kappa'_B\approx1/\eta_B\) cannot remove the truly near-tangent regime. We draw no inference that an inversion solves C1.

## 4. Independent exact circle/offset and inversion controls

\`offset_replay.js\` uses true equatorial-plane contacts with actual nonzero sphere-center offsets, including extreme \(|H_B|/r_B\), and rational unit clone directions with independently varied radial and transverse components. It checks 16 sphere-offset configurations, 64 exact tangent and slice-ray identities, and 1,152 actual shifted sphere interval-selector power signs. At very high \(\kappa\), 12 of its small radial-component cases have tilted slice angle extremely close to \(\pi\), whereas 36 larger-radial-component cases have acute tilted angle extremely close to zero; these are directly verified by rational cosine squares rather than imprecise angle estimates. This shows why merely making the translation shift large does not by itself always erase the angular charge.

\`inversion_replay.js\` independently checks 359 exact rational actual sphere/circle inversion configurations, with the pole inside 130 and outside 229 original spheres. For each it computes the inverted four contact points, determines their true image circle center/radius from opposite radial-extreme points, reflects the actual unit clone vectors, and directly checks all points on the inverted sphere and circle, their tangency directions, the common shift normalization, and \(\eta\)'s invariant square. It gives 359 exact circle radius and \(\kappa\) transform identities, 1,436 true sphere tangent/shift/\(\eta\) controls, and 1,436 actual inverted power identities including inside/exterior sign changes on independent probe points. These explicitly instantiate the conformal formulas rather than just checking parameter equalities.

No rich high-incidence extreme-\(\eta\) family is constructed here. The geometric selector remains an exploratory route for C1, with the invariant condition (1) describing an important remaining near-tangency branch.
