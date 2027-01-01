# C2: sphere-congruence envelope rigidity for nonlinear narrow line rows

The affine-row rank theorem 211 can be viewed as a quantitative version of a more intrinsic geometric barrier. A smooth p-parameter family of spheres has a characteristic round sphere of codimension p at each regular center parameter. In R³ a genuine two-parameter congruence has at most two characteristic contact points; in R⁴ the characteristic locus can be a circle, exactly as in 211's affine-row construction. This packet proves a local classification of three or more nonlinear row tangencies, including the degenerate alternatives and a stable finite-width limit consequence. It invokes only exact sphere geometry, elementary linear-system smooth selection and differential/constant-rank arguments (the classical sphere-congruence/contact-geometric viewpoint). It is an obstruction to a substantial class of attempted stable line-prefix embeddings, not a free C2 lower or a universal 3D nonrealizability theorem.

## 1. General characteristic-envelope identity

Let \(q∈U\subset\mathbb R^p\) be query parameters and \(C(q)∈\mathbb R^d\), \(r(q)>0\) a C¹ family of genuine spheres. Let \(\Gamma_i(y)\) be regular C² physical row curves, and \(y_i(q)\) C¹ scalar target parameters. Suppose each target point \(P_i(q)=\Gamma_i(y_i(q))\) is a genuine tangency of the query sphere to its row:
\[
        F_i(q,y_i(q))=0,\qquad \partial_yF_i(q,y_i(q))=0,
        \qquad F_i(q,y)=|\Gamma_i(y)-C(q)|²-r(q)².                \tag{1}
\]
Differentiating the first equality and using the second gives
\[
           (P_i(q)-C(q))\cdot dC(q)+r(q)\,dr(q)=0
                       \quad\text{for every contact i}.          \tag{2}
\]
Thus the actual contacts all lie on the genuine sphere and on the affine planes defined by (2). If \(dC(q)\) has rank t, this is its intersection with an affine subspace of dimension \(d-t\), hence is either a round sphere of dimension \(d-t-1\), a singleton, or empty. In the nonempty case the linear equation system is consistent because the contacts themselves solve it. This is the characteristic sphere of this congruence; no abstract projective replacement of the physical balls is used.

In particular if d=3 and t≥2, at most two distinct contact points are possible. If \(p=2\) and there are at least three distinct contacts at each q, the actual center map has rank ≤1 everywhere. In addition (2) shows \(dr\) annihilates the kernel of \(dC\), because r>0.

Suppose at a query q there is a set of rows with nondegenerate contact
\(\partial_{yy}F_i(q,y_i(q))\ne0\), and the differentials \(dy_i(q)\) of those rows span the entire p-dimensional cotangent space. Differentiating the second equality of (1) gives
\[
       \partial_{yy}F_i\,dy_i-2\Gamma_i'(y_i)\cdot dC=0.
\]
On a vector in the kernel of dC, all these nonzero second derivatives therefore force all the corresponding \(dy_i\) to vanish. The spanning condition implies that vector is zero. Thus \(dC\) is injective, of rank p, and the characteristic sphere has dimension at most \(d-p-1\).

For the specific three-row line query \(q=(b,c)\), \(y_i=x_i b+c\), any two rows with distinct x_i already have independent dy_i. Hence in R³ **even if the third contact is arbitrarily degenerate**, a genuine smooth two-parameter family of spheres with three distinct tangent row contacts cannot have two nondegenerate row contacts. Neither the radius nor the shape of each row was fixed.

## 2. Smooth sphere choice is not an extra hypothesis

Suppose instead that for every q in an open query domain there merely exists at least one genuine sphere tangent at all the specified distinct row points, with no continuity or differentiability of the choice assumed. Rewrite the unknown sphere coefficients as \(z=(C,t)\), \(t=|C|²-r²\). The exact contact equations are an affine linear system in d+1 unknowns:
\[
                2C\cdot P_i-t=|P_i|²,\qquad
                   2C\cdot \Gamma_i'=2P_i\cdot\Gamma_i'.         \tag{3}
\]
Its coefficients and right side are C¹ in q, and it is consistent by the existence assumption. The genuine sphere requirement is the open condition \(|C|²-t>0\).

On any nonempty open part first take a point of maximal matrix rank there. The set where the rank attains this integer maximum is relatively open and nonempty. Shrink to a neighborhood with a fixed nonsingular maximal minor. At a chosen point \(q_0\) in that neighborhood take any available genuine solution z₀. Hold the complementary components of z fixed to their z₀ values and solve the independent rows/columns of the chosen minor. This gives a C¹ solution matching z₀ at q₀. All the remaining rows are automatically satisfied because rank is constant and the full system consistent. The radius \(r=\sqrt{|C|²-t}\) is positive on a smaller neighborhood. If z₀ has specified nonzero second derivatives of contact, these remain nonzero by continuity after shrinking. This construction requires no derivative in, or measurable global selection of, the originally supplied sphere choices.

Consequently, in the three-row two-parameter model, it is impossible that every query in an open region admits a genuine sphere with all three distinct contacts and with nondegenerate contacts on two specified distinct rows. More generally if every query has at least two of its three contacts nondegenerate (not preassigned rows), take any maximal-rank point and the solution promised at that point; its two chosen row contacts persist locally, contradicting §1. This exact obstruction allows arbitrary C² row shapes, not just the affine mappings of 211.

## 3. Full local classification, even with arbitrarily flat contacts

Now fix at least three regular C² row curves in R³, distinct row parameters \(x_i\), and two query parameters b,c with \(y_i=b x_i+c\). Assume their target points are pairwise distinct at every query in a nonempty open domain U. Suppose merely that every query admits a genuine sphere tangent at *all* these points, possibly with fully degenerate or infinite-order contact.

Choose a local smooth sphere selection on a maximal-rank patch using §2. By §1 it has rank \(dC≤1\). We can always find a nonempty smaller open patch on which one of the following occurs:
1. If \(dC=0\) everywhere in the current connected open patch, C and r both are constant (dr=0 by (2)). Every row parameter ranges over an open interval, and the corresponding arcs of **all rows** lie on this one physical sphere.
2. Otherwise, shrink around a point where rank is one, so rank is exactly one throughout. Then, locally, **all row contact arcs lie on one common physical round circle**, and the sphere family is a nonconstant pencil of spheres containing that circle.

We prove the second statement including the possible exceptional row. The constant rank theorem applied to C supplies local C¹ coordinates \((\lambda,\eta)\) on a small rectangle such that \(C=C(\lambda)\), with \(C'(\lambda)\ne0\); by (2), \(r=r(\lambda)\) as well. At the base point the nonzero kernel-direction vector \(\partial_\eta(b,c)\) annihilates at most one of the distinct linear forms \(dy_i=x_i\,db+dc\). Thus at least two fixed rows have \(\partial_\eta y_i\ne0\) there. Shrink the rectangle so these two derivatives remain nonzero of constant sign. For each of those two rows, at fixed λ the image of the η interval is an interval of y parameters by continuity and strict monotonicity. Choose a small fixed open subinterval of its image at the base λ with room on both sides. By continuity of values at two interior η endpoints, shrinking the λ interval ensures that this same fixed y interval occurs in the image for **every** λ. Therefore every sphere of this nonconstant family contains one fixed open regular arc of each of the two rows.

Take two λ values with different centers. Their spheres are distinct; the intersection of two different genuine spheres in R³ is either empty, a point or a round circle. It contains a nonconstant regular arc, so it is a nondegenerate round circle \(\mathcal C\). Both fixed row arcs lie on \(\mathcal C\). Every other sphere in the local family contains at least one of these open arcs, so contains the whole circle: intersect its sphere with the circle's plane; containing three distinct noncollinear points on that circle forces the same sectional circle. Thus the family consists of spheres in the coaxial pencil through \(\mathcal C\), with centers
\[
                       C(\lambda)=O+u(\lambda)n,
                  \qquad r(\lambda)^2=a²+u(\lambda)^2,
\]
where O is the circle center, a>0 its radius, n its unit plane normal, and \(u'(\lambda)\ne0\) because \(C'\ne0\).

We have not assumed that the η kernel direction changes *every* row parameter. To include any exceptional row, differentiate (1) in λ at its target; equation (2) gives
\[
 (P_i-O-u n)\cdot u'n + r r'=0
       \quad\Longrightarrow\quad u'(P_i-O)\cdot n=0,
\]
since \(r r'=u u'\). Thus its contact belongs to the circle plane and to the sphere, hence to \(\mathcal C\) itself. This works for **every row at every local query**, including a row whose y parameter is constant along η. Each of its parameters nevertheless ranges over some nonempty open interval as b,c range over an open neighborhood, so corresponding row arcs lie on the common circle. This proves the second case.

This is a local alternative theorem. It does not assert that an arbitrary originally chosen wild sphere selection has constant rank everywhere, or that all arcs outside the chosen neighborhood occupy one global sphere/circle. What is necessary is that if every query has the prescribed exact tangencies, then some nonempty open collection of target arcs is cospherical, and a nonconstant regular local sphere congruence reduces to a coaxial pencil and all contact arcs on its base circle. If the given row maps are real analytic on connected parameter intervals, an ensuing local sphere or circle containment identity extends along each such row interval by the analytic identity theorem (norm-squared sphere power, and linear plane equation for a circle). No analyticity is needed for the local C² statement.

## 4. A stable finite-width limit obstruction, without assuming a smooth choice of queries

Let \(I\) be a compact row parameter interval and let three or more distinct \(x_i∈[0,1]\) be fixed. Consider a sequence of finite row-structured embedding attempts with regular C² maps \(\Gamma_{i,n}\to\Gamma_i\) in C² on I, where the limit curves are regular. Let U be a fixed nonempty bounded open query rectangle in (b,c) for which all target \(y_i=b x_i+c\) lie in the interior of I and all limit physical contacts are pairwise distinct. Assume:
- the attempted finite query parameter sets become dense in U (for each fixed query a sequence of attempted query parameters tends to it);
- for each attempted query, the genuine sphere selects a row label whose y parameter tends uniformly to the target \(y_i\), and excludes two row labels on either side of that selected parameter, all within \(h_n\to0\) of the target;
- all these witness centers and radii stay in fixed compact sets, with radii bounded below by a strictly positive constant.

Fix any query q∈U, approximate it by attempted queries, and along a subsequence extract limits of their actual centers and radii to a genuine positive-radius sphere. On each row the power functions converge in C² on I to its actual power on \(\Gamma_i\). The selected y parameter had negative (or nonpositive for closed) power, while each of the two neighboring excluded y parameters had positive (or nonnegative) power. All three parameters converge to y_i. Continuity entails that the limit power at y_i is exactly zero. Alternatively choose a minimum of the row power on the interval between the two excluded labels. For the open trace it attains an interior minimum because the selected label power is strictly lower than either endpoint. Then its derivative is zero and its minimizer converges to y_i. In the closed case, if an endpoint ties the selected value zero, it is excluded and would violate the closed convention; actual excluded powers are strict positive, so the same interior-minimum inference works. Thus the limit sphere satisfies both contact equations (1) at every row. Its second derivative is nonnegative (the local minimizers have nonnegative second derivative before taking C² limits). If two rows have a uniform positive second derivative lower bound at these minimizers, they remain nondegenerate on the limit sphere.

The extraction may depend completely on q; no smooth selection of limits or simultaneous subsequence was assumed. Nevertheless for **every** q there exists such a genuine limit sphere, so §2–3 apply. In particular uniformly nondegenerate contacts on any two fixed distinct rows (or two of finitely many rows per query, with a common positive lower bound) forbid the entire attempted sequence. Even without such a bound, the limit curve family must have an open set of simultaneous contact arcs on one physical sphere, and if the local sphere congruence is nonconstant its contact arcs are circular as in §3. Thus any stable attempted narrow strip realization on genuinely non-cospherical limiting rows is impossible.

Important caveats: if the radii/centers diverge, limits can be planes after homogeneous normalization and a separate argument is needed. If the row maps themselves degenerate, fail C² convergence, or converge to one common sphere, then the above obstruction does not exclude subtle small departures from that limit (as earlier degenerating ellipse maps and focal flat constructions demonstrate). The free C2 short-bit question permits all those escape mechanisms. We have not turned a conditioned stable limit obstruction into an arbitrary finite sign-realizability theorem.

## 5. Why R⁴ really escapes the contact obstruction

The exact physical R⁴ affine data rows of 211 give a meaningful independent positive test of this characteristic geometry. For zero-width line parameters, the actual tangent sphere at each of all row targets has nondegenerate quadratic power along every row. Its center map is a genuine rank-two map because its first two coordinates are b,c. The target row contact points therefore lie in its characteristic 2-dimensional affine plane intersected with the sphere in a true circle, precisely the dimension allowed by §1 for d=4,p=2. This can also be seen directly from the explicit q_i circle of 211: the points \(P_i(bx_i+c)\) depend affinely on \(q_i\), via the identities \(1/(1+x_i²)=(1-q_{i,1})/2\) and \(x_i/(1+x_i²)=q_{i,2}/2\); their physical row targets indeed lie in an affine two-plane with the common sphere equation. Thus the same exact model simultaneously supplies arbitrarily many distinct nondegenerate row contacts on the characteristic circle. This is not a contradiction of the R³ classification, and explains its dimensional mechanism rather than just the algebra of the affine row coefficients.

The native exact controls verify (2) for explicit nondegenerate R⁴ examples, rank-two centers and positive row Hessians, as well as both R³ degenerate alternatives (constant sphere containing several regular row arcs, and a varying coaxial pencil with all contacts sharing one fixed circle). They are checks of the geometric identities and possible exceptions, not numerical proof of the classification or any lower bounds.
