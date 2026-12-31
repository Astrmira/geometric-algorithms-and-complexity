# Local compactification of the axis-Möbius class and explicit reachable collapsed limits

This is a new exact sufficient-family and compactification theorem. It does not characterize all nowhere-locally-injective limits of arbitrary finite ball lifts; we state the broader conjecture separately.

## 1. Local projective compactification theorem

Let U⊂R² be connected open. Consider axis-Möbius planar charts of the form
\[
             X_j(x,y)=o_j+E_j\,\mathcal M_j(\alpha_jx,\beta_jy),
                    \qquad \alpha_j,\beta_j>0,
\]
where \(E_j:\mathbb R^2\to\mathbb R^3\) is an isometric embedding of a plane by orthonormal columns, \(o_j\) a translation, and \(\mathcal M_j\) a planar Möbius or anti-Möbius map of form 141. They need only be defined, with no pole, on source open domains U_j such that every compact subset of U lies in U_j for all sufficiently large j. Suppose X_j converges locally uniformly on U to a finite continuous map X.

Then X is constant, or it lies in a single plane and has one of the following forms in fixed orthonormal plane coordinates:
* one axis-Möbius chart with positive scales, hence globally injective;
* a single-coordinate fractional chart, \(Y(x,y)=\mathcal M(x)\) or \(Y(x,y)=\mathcal M(iy)\) in complex planar notation, where \(\mathcal M\) is a nonconstant Möbius or anti-Möbius map finite on the corresponding real interval. Its image is contained in one ordinary line or circle and it is injective as a function of that one coordinate.

Conversely all such maps can be locally uniformly approximated by genuine injective axis-Möbius charts defined on domains exhausting the compact subsets of U. The exhaustion qualification matters: if U=R² and each injective chart must already be defined on all of U, its Möbius map cannot have any finite pole. That smaller globally-defined family may not have every circle-valued one-coordinate limit in its closure.

## 2. Proof of the necessary compactification

Fix \(p_0\in U\), eventually inside all U_j. The points X_j(p₀) are bounded and converge to X(p₀). Recenter the plane coordinates at those points, absorbing the corresponding output planar translations into \(\mathcal M_j\). By compactness of orthonormal two-frames pass to a subsequence with \(E_j\to E\); then the limit has image in the corresponding plane through X(p₀), and the coordinate maps \(Y_j=E_j^T(X_j-X_j(p_0))\) converge locally uniformly to that plane's coordinates Y. We may change coordinates by fixed plane translations at the end.

Absorb the common positive scale \(\max(\alpha_j,\beta_j)\) into the Möbius map, so \(\alpha_j,\beta_j>0\) and \(\max(\alpha_j,\beta_j)=1\). Pass to a subsequence where these scales converge to \(\alpha,\beta\ge0\) with max 1. The complex source coordinate is \(w_j=\alpha_j x+i\beta_j y\); for anti-Möbius pass to a fixed orientation type and conjugate if needed, so only the sign of the i term changes. Represent each remaining Möbius transfer by
\[
                  m_j(w)=\frac{a_jw+b_j}{c_jw+d_j},
                  \qquad a_jd_j-b_jc_j\ne0.
\]
Normalize its complex two-by-two matrix to Frobenius norm one by a nonzero scalar (positive real normalization is enough). The unit sphere in four complex coordinates is compact, so pass to a limit \((a,b,c,d)\ne0\). The limiting coordinate \(w=\alpha x+i\beta y\) is nonconstant on every open source subdomain since at least one scale is positive.

The bottom limiting row cannot be identically zero. If c=d=0 then (a,b)≠0, and there exists a source point whose limiting numerator aw+b is nonzero (a nonconstant w on an open set cannot everywhere solve a single nonzero affine equation). There the denominators tend to zero while numerators tend to a nonzero value, contradicting finite local convergence.

If the limiting matrix has rank one, the top row is proportional to its nonzero bottom row and the fractional limit is one constant wherever cw+d≠0. The exceptional set has empty interior because w is nonconstant on every open subdomain and c,d are not both zero. Continuity of the finite limit Y gives the same constant everywhere on U.

If the matrix has rank two, at a source point where cw+d=0 the limiting numerator cannot also be zero (invertible matrix on the nonzero vector (w,1)); this again contradicts finite convergence. Thus the limiting Mobius transfer is defined at every w from U. If both scales are positive, this gives a globally injective classified axis-Möbius chart. If exactly one scale is zero, w is simply a nonzero scalar times x or iy (absorb it into the transfer), and the result is a single-coordinate fractional chart finite over the corresponding projected interval. Möbius maps take generalized circles (lines included) to generalized circles under their extended-plane action, hence the image is on a line or ordinary circle. No nonaxis rank-one direction occurs in this compactification; the input degeneracy has diagonal scales and the common scale has already been absorbed.

These subsequence arguments classify the original limit X because every extracted subsequence still has that same local uniform limit.

For sufficiency within the local map family, if both scales positive use the given chart. For a one-coordinate map with a fixed nondegenerate Möbius transfer, shrink the missing positive axis scale to zero. On every fixed compact source set, its limiting coordinate range is compact and avoids the transfer pole; uniform convergence of coordinates therefore eventually keeps the full scaled ranges on that compact away from the pole. Taking the corresponding component of a suitable increasing collection of precompact source neighborhoods, or simply any open neighborhood of an exhausting compact set avoiding that pole, gives domains U_j as permitted. Their actual charts converge locally uniformly to the collapsed transfer. A constant map is approached by a planar similarity with both positive scales tending to zero (plus the desired translation). This proves the compactification theorem.

## 3. Actual exact finite lifts realize all these collapsed profiles, on any dense stock sequence

The above is not merely a classification of formal planar formula limits. Every constant or one-coordinate fractional map can occur as the locally uniform limit of injective actual physical finite-stock maps with exact ordinary ball traces on **all** genuine compact axis ellipses, on any prescribed sequence of finite stocks P_n⊂U.

Fix a desired one-coordinate map and an orientation type. Absorb common scaling, let the surviving scaled axis coefficient be one and the collapsing axis coefficient \(\epsilon_n>0\to0\), and apply the fixed nonconstant Möbius transfer \(M\) of the surviving coordinate. Every planar Möbius or anti-Möbius transfer is a similarity or inversion-similarity: for \(c\ne0\), \((aw+b)/(cw+d)=a/c+(bc-ad)/(c^2(w+d/c))\), and complex reciprocal is an ordinary planar inversion followed by a reflection; \(c=0\) is a similarity. Thus either there is no finite pole or there is one fixed pole p in the scaled plane, not on the *limiting* collapsed coordinate range.

For each finite P_n choose one actual genuine source ellipse representative for each of its finitely many realized traces from the allowed compactly contained ellipses. Strictify its finite label boundaries as in 141 (shrink open or enlarge closed a little, compactness and finite membership retained). The union of these finitely many compact representative closures, and all labels, is a bounded source set for this n. We choose the collapsing scale \(\epsilon_n\le1/n\) **after** choosing this finite bank. If p is off the surviving coordinate line, take \(\epsilon_n\) sufficiently small that every scaled representative closure and scaled label lies in a thin strip about that line excluding p (the strip width is controlled by the bounded source coordinate extent of this finite bank). If p lies on the surviving coordinate line, its surviving coordinate value is outside the corresponding projection of U because the desired collapsed map is finite everywhere. Then it is automatically excluded from every scaled representative closure and every scaled label, regardless of \(\epsilon_n\).

The scaled representative ellipses are still genuine axis ellipses. Use the ordinary true thin 3D parabolic lift of 141 in these scaled coordinates, translated first to p if an inversion is required:
\[
                   Z_t(u,v)=(u,v,tv^2).
\]
For each normalized representative power \(q=u^2+A v^2+D u+E v+F\), \(A>0\), the actual sphere power
\[
         |Z|^2+D Z_1+E Z_2+(A-1)Z_3/t+F
\]
evaluates exactly as \(q(u,v)+t^2v^4\). Thus choose one t_n≤1/n small enough for all finitely many strict source powers and labels to keep their actual signs, and all genuine spheres to have positive radius² (for instance each sphere's power is negative at the lifted source ellipse center for sufficiently small t). If inversion follows, the true sphere's power at the inversion origin is exactly q(0,0)=F>0, because the representative excludes that pole and the lift height is zero at the translated origin. All actual balls therefore exclude the pole, and ordinary actual 3D inversion maps each to a true ball with the same oriented membership (substitution formula in 141). No scaled source label lies at the pole, so actual sites remain distinct. Complete the desired physical similarity, reflection and plane embedding.

On any fixed compact source K, the scaled coordinates converge uniformly to the surviving single-coordinate value; the normal heights tend uniformly to zero; and any inversion pole stays positively separated from that finite limiting compact coordinate range. Thus the actual physical maps converge locally uniformly on their labels to the desired rank-one fractional chart. Every finite stock still exactly realizes the allowed entire original ellipse trace family (each trace is represented by its chosen strict representative, which has the same trace). Constant maps are obtained more simply by scaling an ordinary thin actual finite lift toward zero and translating to the desired constant point.

In particular, for U=R² a circle-valued collapsed map such as the stereographic image of the x-axis with a finite off-axis inversion pole is attainable, even though any noncollapsed globally defined axis-Möbius chart on all R² must be affine. The noncollapsed maps just before physical finite inversion need only avoid the pole on the finite representative bank, and their preimage pole can escape every fixed compact source subset.

## 4. Broad compactification conjecture (not proved)

**Conjecture.** Every finite continuous stable limit of exact ordinary 3D ball lifts of the dense full axis-ellipse trace family, on a connected nonempty open source U, belongs to the local compactification class in §1: constant, globally injective axis-Möbius planar chart, or one-coordinate Möbius/anti-Möbius chart on a line/circle. Equivalently if the map is nonconstant and fails local injectivity everywhere, it must factor through **one of the original two coordinate projections**, with the remaining dependence necessarily fractional rather than an arbitrary monotone reparametrization.

This is substantially stronger than saying the particular canonical thin lifts degenerate in controlled ways. It excludes mixed collapse directions, arbitrary nonlinear collapsed coordinates, non-axis one-dimensional folds, and genuinely exotic nowhere-locally-injective images from **all** finite exact lifting methods, including ill-conditioned physical constructions. A counterexample would exhibit a new kind of exact geometric compression of the entire axis-ellipse incidence family, not merely a small perturbation failure. The single-injective-patch theorem 144 proves the injective branch if even one open patch is injective. The present construction shows every conjectured collapsed form really can occur. Neither result rules out other nowhere-locally-injective limits. No evidence threshold or unproved general projective compactness of arbitrary finite physical lifts is invoked.