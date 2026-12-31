# Chord visibility makes support dimension alone insufficient

**Theorem (new transfer).** Let \(\mu\) be an iid sampling measure in the plane. Suppose it has three disjoint regular \(C^1\) embedded arc neighborhoods \(A,B,C\), with local density with respect to arclength bounded above and below by positive constants. There are reference points \(p_0\in A,q_0\in B,z_0\in C\) such that \(z_0\) belongs to the open line segment \(p_0q_0\), and all three arc tangents are transverse to that chord. Then, for the minimum number \(E(P_n)\) of arbitrary adaptively chosen SPD ellipse shapes that strictly select every pair,
\[
 \Pr[E(P_n)\ge c n^{4/3}(\log n)^{1/3}]\to1,
 \qquad \mathbb E E(P_n)\ge c' n^{4/3}(\log n)^{1/3}.
\]
This remains a lower bound if a particular stock has infinite pair-palette cost. No global regularity or density assumption away from the three neighborhoods is needed. The local support may have dimension exactly one.

Examples with nowhere-zero regular arclength density: two concentric circles (choose p,q diametrically opposite on the outer circle, z on one of the two intersections with the inner circle), and the boundary of every nonconvex regular \(C^1\) simple closed Jordan curve with positive bounded arclength density. In contrast, a real-analytic positively curved convex oval has the proved typical pair exponent \(6/5\) (c4_smooth_oval_palette_final/proof.md). This gives a sharp qualitative counterexample to any claim that the Hausdorff dimension of support alone determines the typical palette exponent.

## 1. Local transverse coordinates

Shrink the three disjoint neighborhoods around the reference points so \(p,q\) remain separated at a fixed scale and \(z_0\) remains close to the interior chord. Orient chords from \(A\) to \(B\). The chord angle derivative as its \(q\) endpoint moves in arclength on \(B\) equals \(\det(q-p,T_q)/|q-p|^2\), with \(T_q\) unit tangent; by reference transversality it is bounded away from zero on the small neighborhoods. It is also bounded above. Shrink the neighborhood of \(A\) a little further, retaining a fixed smaller arc, so a fixed angular interval lies inside the image of the \(q\)-angle range for every \(p\) there. It follows that for every angular bin of length \(h\) in this interval, the endpoint event has probability between positive constants times \(h\), and the analogous upper bound holds for any fixed permitted \(p\).

For fixed permitted \(p,q\), the signed distance of \(z\in C\) to the chord line has derivative \(T_z\cdot N_{pq}\) in the arc parameter, where \(N_{pq}\) is the unit chord normal. This is bounded away from zero by the transversality at \(z_0\), uniformly on sufficiently small neighborhoods. The chord has a unique transverse intersection on a fixed arc \(C\), by continuity and monotonicity. Its longitudinal position, as well as those of sufficiently narrow bands about it, is in \([\eta L,(1-\eta)L]\) for some fixed \(\eta>0\), where \(L=|q-p|\). Thus the positive-side distance band \([x/2,x)\) and negative-side band \([-y,-y/2]\) have probabilities \(\Theta(x),\Theta(y)\) uniformly for small positive \(x,y\).

Two further uniform estimates replace the area-based strip estimates in the interior theorem:

* Same-bin near-normal offset condition: suppose two endpoint chords with angles in the same bin share a guard within distance \(w\ge h\) of both. As in the planar interior count, their left endpoints obey \(|(p-p')\cdot N_I|\le Cw\), where \(N_I\) is the bin-midpoint normal. For \(p'\) on \(A\) the normal projection derivative \(T_{p'}\cdot N_I\) is bounded away from zero by the reference transversality, uniformly since the angle interval was small. Hence the required left endpoint probability conditional on the first chord is \(O(w)\).
* For any fixed \(z\in C,p\in A\), the probability over \(q\in B\) of \(\operatorname{dist}(z,L_{pq})\le w\) is \(O(w)\). In signed form \(g(p,q,z)=\det(q-p,z-p)/|q-p|\), its derivative in \(q\)-arclength is nonzero at the reference: \(z_0-p_0=\tau(q_0-p_0)\), \(0<\tau<1\), so the derivative there is \(-\tau T_{q_0}\cdot N_{p_0q_0}\ne0\). By continuity it stays bounded away from zero with fixed sign on the three small neighborhoods. Thus the preimage of a width-\(2w\) interval has arclength \(O(w)\).

These are consequences of the three actual tangents, not postulated independence of projected distances.

## 2. Transfer the full guarded-count lower method

Use exactly the four independent labels, angular bins and asymmetric guard levels from c4_planar_area_palette_final/sharp-proof.md, section 3, with guard groups both sampled from \(C\), endpoint groups restricted to \(A,B\). Specifically \(4m\) observations, \(h=(m^4\log m)^{-1/3}\), \(B=\Theta(h^{-1})\) bins, \(K=\Theta(\log m)\) levels \((x_j,y_j)=(h2^j,h2^{-j})\) for \(0\le j\le\lfloor(1/100)\log_2m\rfloor\), maximum strip width \(w=hm^{1/100}\). A tuple uses its two guards in the appropriate opposite-sign bands near the unique transverse intersection.

The geometric necessity from that interior proof applies verbatim with the middle third replaced by \([\eta L,(1-\eta)L]\); its proof only used a uniform positive lower bound on \(X(L-X)\) and bounded chord length. As \(x_jy_j=h^2\), any actual ellipse selecting the pair has its major axis within \(C h\) of the witnessed chord. Each bin each level has witness probability \(\Theta(h x_jy_j)=\Theta(h^3)\) by section 1, so total expected witnesses per bin \(\Theta(Km^4h^3)=\Theta(1)\).

Here the complete overlapping-label probabilities retain exactly the same exponents as that proof. For two tuples in one angular bin, let \(E\) denote common endpoint labels and \(H\) common guard labels; there are at most \(m^{8-E-H}\) choices. Fully disjoint tuples are independent. A tuple cannot witness two distinct levels, since positive-side bands were chosen half-open. All other overlapping pairs have the bounds
\[
 \begin{array}{c|c|c}
 E&H&\text{joint probability upper}\\\hline
 0&1,2&O(h^2w^{5-H})\\
 1&0,1,2&O(h^2w^{4-H})\\
 2&0,1&O(hw^{4-H})
 \end{array}
\]
by the conditional guard strip arclength upper bounds and the same-bin offset estimate (the latter contributes the extra \(w\) in the first row). Precisely as in that proof the exponents of \(m\) after multiplying the label counts are respectively \(-4/3+H/3+(5-H)/100\), \(-1+H/3+(4-H)/100\), and \(-2/3+H/3+(4-H)/100\), all strictly negative in the listed ranges. Thus even the \(K^2\) level pairs are harmless; each bin has bounded second moment and positive probability bounded below of having a witness.

Let \(W\) count occupied angular bins; \(\mathbb E W=\Omega(B)\). If one sample is replaced, only witnesses involving that label can be gained/lost. Efron–Stein bounds variance by twice the sum over labels of expected squared witness incidence counts. Ignoring the individual angular bins (each tuple is in at most one) and bounding across all levels, for \(E\ge1\) the joint probability is \(O(w^{4-H})\) on conditioning endpoints. For \(E=0,H\ge1\), condition on one shared guard at \(z\in C\); by the second estimate of section 1, each independent chord costs \(O(w)\) to pass near \(z\), and the remaining \(3-H\) guards each cost \(O(w)\). Total \(O(w^{5-H})\). Multiplying label counts and \(O(K^2)\) levels gives \(o(B^2)\), by exponents \(8/3-E+H/3+(4-H)/100<8/3\) and \(4/3+H/3+(5-H)/100<8/3\). Hence \(W=\Omega(B)\) with high probability by Chebyshev. Every actual shape can select at most a fixed number of occupied-bin demands because its major axis must lie within \(C h\) of each chord. Therefore the palette count is at least \(c B\) with high probability and in mean. Monotonicity on adding up to three omitted observations gives arbitrary sample sizes.

The counting is the same physical mechanism as in the area theorem, but here the crossing of the support by the chord line supplies both near-collinear guards from a one-dimensional arc. No two-dimensional density is used.

## 3. Nonconvex simple closed curves

Let a regular \(C^1\) Jordan curve bound a nonconvex compact domain \(K\). There exist two interior points whose chord contains a point exterior to \(K\): start from any witnesses to nonconvexity of \(K\), then approximate their endpoints by interior points, preserving an exterior midpoint because the complement of \(K\) is open. A line through these points meets an interior region, then exterior, then another interior region. Small parallel translations preserve these three membership events. For its fixed direction, regular values of the perpendicular height function on the \(C^1\) closed curve are dense (one-dimensional Sard, or the elementary fact that the image of the zero-derivative set of a \(C^1\) real function has length zero by local Lipschitz estimates). Choose such a nearby height. Its line meets the curve only transversely; crossings are isolated and thus finite by compactness. Moving along the line from its far exterior end necessarily crosses the boundary at least four times on account of the two interior regions separated by exterior, before returning to exterior. Choose the first and last crossing as endpoints and any middle crossing as the reference guard. All three arc neighborhoods meet the transversality criterion.

For two concentric circles of radii \(1,1/4\), exact reference points \((-1,0),(1,0),(1/4,0)\) show the mechanism directly, with all three tangent directions vertical and the guard strictly in the middle-third chord interval.

## 4. What is and is not established

For locally positive arclength density, any such transverse chord-crossing motif forces at least the full \(4/3\) plus logarithm area-type lower scale. A convex analytic positively curved oval has no such motif, and its different \(6/5\) exponent is already proved. The result does not yet give a matching upper for general nonconvex analytic curves, concentric circles, or fractals, nor cover every convex curve with flat pieces or curvature degeneracies. In particular no claim of a universal Hausdorff-dimension formula is made.