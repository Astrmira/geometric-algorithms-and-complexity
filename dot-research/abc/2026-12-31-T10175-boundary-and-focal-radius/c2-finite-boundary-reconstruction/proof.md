# Finite boundary reconstruction from exact axis-ellipse trace realization by ordinary 3D balls

Unlike the continuous rigidity theorems 134–135, the following conclusion applies to arbitrary finite realizations (which are known to exist after sufficiently small strict-margin cylinder/saddle lifts). It obtains genuine target boundary contacts from mere sign preservation, without assuming an exact boundary-preserving embedding and without taking limits.

## 1. Setting and statement

Let P be a finite set of distinct parameter points in R², inside an open domain U. Let \(\phi(x,y)=(1,x,y,x^2,y^2)\). Suppose a map sends its labels to actual physical sites \(X_p\in\mathbb R^3\) and for every axis-parallel ellipse in the allowed open parameter family (for example all genuine compactly contained ellipses in U), the trace on P is exactly the trace of some actual Euclidean ball on the mapped labeled stock. The map may depend arbitrarily on the stock; no smoothness, metric preservation, or approximate projectivity is assumed. In the full-family case target sites are distinct by isolating each source point by a sufficiently small ellipse. For a restricted family, explicitly assume the target sites distinct at the points under consideration, as otherwise some separable labels cannot both be realized.

Fix a genuine ellipse q in the interior of the allowed parameter family. Normalize its x² coefficient to 1, and suppose its boundary contains exactly r labels \(p_1,\ldots,p_r\), where \(1\le r\le4\), and their \(\phi(p_i)\) rows are linearly independent. All other labels are strictly inside or strictly outside this ellipse.

Then:
1. The actual target boundary sites \(X_{p_i}\) are **affinely independent in ordinary R³**, not merely independent after paraboloid lifting.
2. There is a true ordinary Euclidean sphere passing through all those r target sites, whose **strict signs on every other target label** match the original ellipse's strict signs.
3. In normalized sphere-power coefficients \(F(Z)=|Z|^2+\ell\cdot Z+e\), the solutions of the boundary equalities are an affine space of dimension 4−r; strict off-boundary signs hold on a nonempty relatively open subset of it. A valid positive-radius sphere can be chosen in this subset. In particular for r=4 the reconstructed actual sphere is unique.

The hypothesis does not require the original realizing balls for the boundary-containing ellipse or its perturbations to place any boundary label on their spheres. That actual boundary agreement is the conclusion.

## 2. Every independent boundary sign pattern is attained by perturbing the original ellipse

The normalized coefficient chart of axis ellipses has four free coordinates (constant, two linear terms, y² coefficient), with x² coefficient fixed to 1. The evaluation map of tangent coefficient perturbations on the r boundary rows has rank r. To verify this, if a nonzero linear combination of the r independent \(\phi(p_i)\) annihilates that four-dimensional tangent space (whose x² component is zero), the combination is proportional to the x² coordinate functional. Evaluating it on q itself gives zero on the left, but that normalized coordinate of q is one; hence the proportionality coefficient is zero, contrary to the independence of the rows.

Thus for every one of the \(2^r\) sign patterns on the boundary labels, choose a sufficiently small tangent perturbation of q in the normalized chart giving precisely those **strict nonzero** signs. Surjectivity of the linear evaluation provides a perturbation vector, which may be scaled arbitrarily small without changing the assigned signs. Finitely many other labels have nonzero original power, so their signs remain unchanged; genuine positivity of the ellipse quadratic part, nonemptiness and compact containment (or the stipulated open parameter family) persist by openness. This proves the required true ellipse traces for every sign pattern even if the original family has only a small open neighborhood of q.

By hypothesis each of these traces has a true ordinary target ball realization. We may make all its finite target-label signs strict, without altering the trace: for an open ball, slightly shrink its positive radius to keep its finitely many strict interior sites while putting original boundary-excluded sites strictly outside; for a closed ball, slightly expand its radius to keep original included boundary sites and still exclude all finitely many strictly exterior sites. This also covers empty/full traces using sufficiently small changes. We treat the normalized coefficients \((e,\ell)\in\mathbb R^4\) of these actual balls, with the \(|Z|^2\) coefficient fixed to one.

## 3. Convex separation forces a common target sphere through the specified sites

Let C be the set in \(\mathbb R^4\) of normalized power coefficients w=(e,\ell) having the required **strict** signs at all nonboundary target labels. This is an open convex polyhedron (possibly the entire space, and we temporarily ignore the radius constraint). Each of the actual sphere representatives from section 2 has w∈C. Consider the affine boundary evaluation map
\[
        L(w)=\bigl(|X_{p_i}|^2+\ell\cdot X_{p_i}+e\bigr)_{i=1}^r
                         \quad\in\mathbb R^r.
\]
The image L(C) intersects every strict open orthant in \(\mathbb R^r\) by these representatives. Choose one actual w from each of the finitely many orthants, with evaluation vectors y_\sigma. Then 0 lies in the **Euclidean interior** of their convex hull. Indeed otherwise separation of the finite compact convex hull from the origin (or a supporting hyperplane if the origin is on the boundary, including lower affine dimension) gives a nonzero a∈R^r with \(a\cdot y_\sigma\ge0\) for all σ, after choosing orientation. In the orthant of signs opposite to the nonzero components of a, any vector has strictly negative dot product with a, a contradiction.

Consequently the linear part of L has full row rank r: its affine image contains an r-dimensional neighborhood of 0. The linear evaluation rows are exactly \((1,X_{p_i})\), proving ordinary affine independence, not just a lifted rank. A convex combination of the chosen w's has boundary evaluation vector zero since 0 belongs to that convex hull. It stays in C because all original nonboundary inequalities were strict with the same sign in each combination term. Thus the affine space \(L^{-1}(0)\) of dimension 4−r has nonempty relatively open intersection with C.

Finally a normalized power with these coefficients corresponds to center c=−\ell/2 and square radius \(r_b^2=|\ell|^2/4-e\). For any boundary equality it satisfies \(r_b^2=|X_{p_i}-c|^2\ge0\). If r≥2, two distinct specified physical sites force positivity. When r=1, the affine equality \(e=-|X_{p_1}|^2-\ell\cdot X_{p_1}\) allows ℓ to vary freely in three dimensions, and its relatively open feasible intersection with C is nonempty; choose ℓ so c≠X_{p_1}. This again makes the radius squared strictly positive. In particular r=4 gives the unique actual circumsphere of the four affinely independent reconstructed sites and it has exactly the required strict signs at all other target labels. No convexity of the positive-radius region itself was assumed; positivity was deduced **after** convex interpolation from the actual boundary contacts.

## 4. A discrete dual determinant consequence

For r=4 use source feature order \(\tilde\phi=(1,x,y,y^2,x^2)\) so the coefficient normalized to one is the last one; the target lift order is \(G=(1,X_1,X_2,X_3,|X|^2)\). With an ordered r-quadruple I define
\[
  d_P(I)=\det[(1,x,y,y^2)_{p\in I}],\qquad
  d_X(I)=\det[(1,X_p)_{p\in I}].
\]
Both are nonzero by the source normalized evaluation rank and the reconstructed affine independence. For any fifth label p_j the respective augmented determinants after a column operation on the last column give
\[
 \begin{split}
  \det \tilde\phi_{I,j} &=d_P(I)\,q(p_j),\\
  \det G_{I,j}          &=d_X(I)\,F(X_{p_j}),
 \end{split}                                                        \tag{1}
\]
where F is the unique reconstructed actual sphere normalization. The strict signs in section 3 therefore imply
\[
        \operatorname{sgn}\det G_{I,j}
           =\operatorname{sgn}(d_X(I)/d_P(I))\,
                    \operatorname{sgn}\det \tilde\phi_{I,j}.         \tag{2}
\]
This is a genuine partial oriented-incidence correspondence for all generic four-point boundary ellipses with no other original boundary labels. The factor can depend on I; no uniform global orientation is inferred. The exact finite result supplies a canonical dual sphere for these ellipse parameters without postulating any continuous parameter map or common approximate projective transformation.

When more than four labels are on the same original ellipse, their restricted evaluation rank may be <their number. One cannot in general attain all their sign orthants by small allowed ellipse perturbations, so the convex argument cannot force a simultaneous true sphere through all of them. Even for four boundary points whose φ-rows are dependent (e.g. certain rectangular configurations), the required rank argument fails. This explicit limitation explains why the continuous boundary rigidity of 134–135 cannot be inferred by naively forcing all boundary incidences of an arbitrary finite ellipse stock.

The finite lemma also does not assert that the dual correspondences for different quadruples extend continuously, line-preservingly, or projectively as a dense stock grows; that is a genuinely new, separate possible asymptotic rigidity question. There is no conflict with the known strict finite ellipse → 3D sphere lifts or with their Lorentz projective degeneration normal forms.

## 5. Controls

Native rational controls include real source ellipses through r=1,2,3,4 independent rational unit-circle labels with all other sites off the ellipse; construct rational strict perturbations for every boundary sign orthant, then one actual near-parabolic-cylinder physical stock whose true balls realize these finite traces. Solve the exact affine boundary-evaluation systems, use explicit finite convex weights on the orthant evaluations to obtain zero, verify actual positive-radius reconstructed spheres and strict off-boundary powers, and check the unique r=4 determinant identities (1),(2). This is an independent arithmetic realization of the proof ingredients, not an enumeration of all possible target realizations or a proof of dense-stock projectivity.
