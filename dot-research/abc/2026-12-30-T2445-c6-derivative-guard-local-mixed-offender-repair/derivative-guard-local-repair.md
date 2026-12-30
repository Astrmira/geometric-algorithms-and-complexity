# A finite local derivative-guard repair for the mixed-suffix same-row-generator offenders

This is a selective modification of the 5D edge-blocker construction, not a full removal of all simplex facets. It removes the specific transferred mixed-suffix triangle-edge witness class without Minkowski adding to original vertices. New auxiliary-edge classes and same-suffix triangles remain unresolved.

For every rich macro line L choose base \(p_L\), a nonzero direction e on L, and two auxiliary lifted moment points
\[
D_L^\pm=V(p_L)\ \pm R D_eV(p_L) +RC_L U(e),\qquad
U(e)=(0,0,e_x^2,e_xe_y,e_y^2),
\]
with \(R>0\) large and fixed \(C_L>0\) sufficiently large. Their affine score is
\[
q(p_L)\pm R\partial_eq(p_L)+RC_Le^THe .
\]
They are strict on every designated translated-line square. For the same macro line direction the derivative and covariance terms vanish and the ordinary square at p_L is positive for any tested suffix. For a distinct parallel macro line the same terms vanish and the ordinary residual is nonzero for δ small. For a nonparallel target line with normal n and residual z at p_L, the score is \(z^2\pm2Rz(n\cdot e)+RC_L(n\cdot e)^2\); choose \(C_L>2|z|/|n\cdot e|\) uniformly over the finite macro inventory for small δ (with M fixed), ensuring positivity. Thus the added centers preserve every designated row facet and original vertex. They may be incorporated into the auxiliary C/G construction with a still sufficiently small τ, and their count is independent of M. They impose valid inequalities on every supporting score of the modified hull.

Consider a supporting score q whose original contacts use at least two different macros. As in edge-blocker-addendum.md the endpoint and midpoint/cross guards force all such macros onto one line L, with nearby suffixes (at most two adjacent), and allow normalization \(d^THd=1\), \(Q_\delta(s,t)=\delta^{-2}q(p_L+s e+\delta t d)=A_\delta(s)+t^2+(a_\delta s+b_\delta)t\), with bounded coefficients, \(a_\delta=O(\delta)\). Write \(A_\delta(s)=c_\delta s^2+\ell_\delta s+h_\delta\). The new guard inequalities give
\[
\pm\ell_\delta+C_Lc_\delta+h_\delta/R\ge0.
\]
Taking δ→0 and \(R\to\infty\), every such limit satisfies \(c\ge0\) and \(|\ell|\le C_L c\).

Now suppose q annihilates a nonzero same-suffix four-original planar-null generator w associated with a rich macro line \(L'\), whose quadratic tensor in its adapted line/suffix coordinates has \(W_{ss}\ne0,W_{tt}=0\) (as in the verified genuine mixed-simplex witness). The line of original contacts must be parallel to \(L'\): otherwise the leading q square in transverse coordinate has nonzero evaluation on the leading \(W_{ss}e'e'^T\) term for δ sufficiently small. In adapted coordinates of its actual contact line (parallel orientations only rescale constants), \(q(w)=0\) forces \(c_\delta W_{ss}+a_\delta W_{st}=0\), so \(c\to0\). The derivative guards give \(\ell\to0\). Thus every limiting contact polynomial is
\[
Q_0(s,t)=h+t^2+bt,\qquad
F_i(t)=h+t^2+bt+u_i(2t+b).
\]
The tangent parameters are fixed distinct along every rich line before δ→0.

If three original contacts of q used two different suffixes, these would be two adjacent values \(t_0,t_0+1\). The limit has all corresponding zero evaluations and nonnegative evaluations at every original label in the same old line. For each contact its suffix must be a minimizer of \(F_i(t)\) over the supplied suffixes (including endpoint centers). Both adjacent suffixes being used implies \(-1.5\le2t_0+b\le-0.5\), from the nearest-integer condition and \(|u_i|<1/4\). The minimum of the two affine functions of u, with slopes \(2t_0+b<0\) and \(2t_0+b+2>0\), is a strict tent shape: it increases strictly to its unique crossing and decreases strictly thereafter. Its minimum over distinct u_i can occur only at the two extreme u's, one on each possible side. The crossing itself cannot be a minimum unless all supplied u's coincide (they do not). Consequently at most two distinct original labels can be zero among these adjacent suffixes. This contradicts three original contacts using mixed suffixes. Finiteness of possible tuples gives uniform exclusion for sufficiently small δ and large R (e.g. choose R→∞ with δ→0).

Therefore the offending mixed-suffix triangle plus same-row-generator auxiliary edge of the exact seed and its DHJ transfer cannot remain after these guards (indeed no original triple using mixed suffixes can support such a direction). All same-suffix triples and other auxiliary-edge directions, including new ones introduced by the derivative guards, are not excluded. The result does not claim that the new hull is entirely without simplex facets.
