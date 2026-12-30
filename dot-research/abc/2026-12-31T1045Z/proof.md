# A fixed nonlinear curve encoding cannot preserve arbitrarily fine real line-incidence grids as three-dimensional ball traces

The R⁴ traceless-lift control realizes every pair of real parameters (x,y) by a sphere tangent to all specified line carriers. Finite rational grids give logarithmic-size sparse ball traces, and the uniform R³ line theorem rules out any line-preserving compression. This packet gives a different obstruction that allows genuinely nonlinear **fixed semialgebraic curve encodings** into R³. It uses the exact three-contact envelope dimension theorem, together with density and compactness. It doesn't assume target lines, circles, precision, or a uniform positive ball margin.

The important limitation is that the target carrier curves are fixed as the grid is refined. We do not exclude new encodings depending arbitrarily on q and degenerating at increasingly small scales, nor arbitrary unrestricted point embeddings.

## 1. Dense rational grid table

Fix three rational nonparallel horizontal unit directions \(u_i=(a_i,b_i)\in\Q^2,\ i=1,2,3\). Every pair is linearly independent. Let \(U=(0,1)^2\) and \(t_i(z)=u_i\cdot z\) for z=(x,y). Let \(J_i=t_i([0,1]^2)\), a nondegenerate closed interval. For every q≥2 set
\[
      G_q=\{(j/q,k/q):1\le j,k\le q\},
                    \qquad T_{i,q}=\{t_i(z):z\in G_q\}
\]
with scalar duplicates removed. Each \(T_{i,q}\) has O(q) labels: put \(a_i,b_i\) over a fixed common integer denominator and count the range of their integer linear combination of j,k. The sets become dense in J_i as q→∞; for any fixed t in the interior, take z∈U realizing t and approximate z by grid points.

The designated trace for z∈G_q consists of exactly the three labels indexed by \(t_1(z),t_2(z),t_3(z)\), one on each carrier. Any two of these labels determine z uniquely by the independent linear forms. This is precisely the three-carrier restriction of the R⁴ construction, now on a dense fixed parameter domain: the same exact sphere centers \(c(x,y)=(x,y,x^2-y^2,2xy)\) and radius \(x^2+y^2+1/4\) work; one can inflate the radius positively by less than the finite positive label-separation slack. Thus there is a four-dimensional true-ball realization of every finite table with these same fixed source carriers and dense parameter grids.

**Theorem.** Let \(\gamma_i:J_i\to\R^3\) be arbitrary **fixed** single-valued semialgebraic curve maps defined on these domains (global continuity or continuum injectivity is not necessary). For target stock
\[
                              P_q=\bigcup_{i=1}^3
                                         \gamma_i(T_{i,q}),
\]
it is impossible for the assigned sampled labels to remain distinct and every designated triple \(\{\gamma_i(t_i(z)):i=1,2,3\}\), z∈G_q, to be an actual open-ball trace on \(P_q\) for infinitely many q.

No constraint is placed on the realizing target ball centers, radii, real coefficients, or their dependence on q and the individual query. The assertion only fixes the nonlinear carrier maps across refinement. A fixed encoding of any larger family of R⁴ carriers would in particular give this forbidden restriction to three rational directions.

## 2. Restrict to regular analytic target arcs

Map all three target curves to the standard sphere \(S^3\subset\R^4\) by inverse stereographic projection \(\Phi:\R^3\to S^3\setminus\{N_{\rm pole}\}\); write \(\Gamma_i=\Phi\circ\gamma_i\). The stereographic map is continuous, analytic and semialgebraic everywhere on finite target coordinates, and injective; the composed curve maps remain semialgebraic. Every actual Euclidean ball becomes a proper open spherical cap of the form
\[
                                     n\cdot p>h,\qquad \|n\|=1 ,
\]
with some h∈(-1,1). Thus query parameters have compact closure \(S^3\times[-1,1]\), even if the original Euclidean centers or radii diverge.

By semialgebraic analytic cell decomposition, split each parameter interval \(J_i\) at its finite collection of points so that on the remaining open intervals \(\Gamma_i\) is real analytic. None of these arcs can be constant: for all sufficiently large q their open parameter interval contains at least two distinct dense sampled labels, which would collapse in the target, contrary to the supposed infinite sequence of label-injective realizations. Derivative zeros of a nonconstant semialgebraic analytic arc are isolated and finite. Split further so that each arc has nonzero derivative and one strictly monotone coordinate, hence is injective on that interval. The inverse images of all cut parameters under the nonzero linear forms t_i are finitely many planar lines. On any one open parameter chart of U avoiding these lines, with \(t_i(z)\in J_i'\), the parameter coincidence relation \(\Gamma_i(s_i)=\Gamma_j(s_j)\) has finite fibers over each s_i because the j-th arc is injective there. It is semialgebraic of dimension at most one. The independent linear forms (t_i,t_j) give its inverse image dimension at most one in the planar query chart. Remove the closures of these finitely many coincidence sets too. One can then choose a nonempty open rectangle \(V\subset U\) whose closure avoids all these sets and the parameter-span endpoints. For every z∈V, each t_i(z) lies in a single fixed open regular analytic interval \(J_i'\subset J_i\); denote these arcs by \(\Gamma_i(J_i')\).

The selected three contact points are now pairwise distinct throughout V, even when different carrier maps share some continuum image points elsewhere. Each arc has semialgebraic bounded format for the fixed map, so the compact cap-envelope theorem from the companion packet applies.

## 3. If two target arcs are on one affine cap boundary, a planar pair count already contradicts the table

Suppose any two target arcs \(\Gamma_i(J_i')\), \(\Gamma_j(J_j')\) are contained together in one affine hyperplane section of \(S^3\). This section is contained in a three-dimensional affine flat and, since the arcs are nontrivial, is an actual two-sphere within that flat. Restrict the finite target stock to labels on those two arcs only; there are O(q) of them.

Every cap trace realizing a designated grid triple for z∈V∩G_q then restricts to an **exact two-point** trace on this two-arc substock. A cap test is an affine halfspace test on its three-dimensional affine hull. Every distinct stock point on this common two-sphere is a convex-hull vertex. After perturbing a strict pair-separating functional (or first slightly changing the threshold to remove boundary misses), its two lowest values are uniquely the two designated labels. The second lowest vertex has a hull edge descending to the lowest vertex, so the pair is a hull edge. A three-dimensional convex hull has O(q) edges (and lower affine dimension gives a smaller bound).

But the grid query set V∩G_q has \(\Omega(q^2)\) elements for all sufficiently large q, and every pair of selected labels on these two fixed directions is different, because \(z\mapsto(t_i(z),t_j(z))\) is an invertible linear map. This contradicts the O(q) possible two-point cap traces. The argument also applies if the section corresponds in Euclidean coordinates to a plane, or if one is working with its finite stereographic image.

We may therefore assume that no affine cap boundary contains two entire target analytic arcs together. By real analyticity and semialgebraicity, for any given cap boundary its intersection with one of these fixed regular arcs is either finite or contains the entire arc: an infinite semialgebraic zero set in a real interval contains a nonempty interval, and an analytic identity then extends throughout the connected analytic interval. Consequently every cap boundary contains at most one of the three arcs, and intersects each of the other two arcs in finitely many points.

## 4. Dense exact finite traces force a continuum of exact triple tangent caps

Assume for contradiction that the full finite tables are realized for infinitely many q satisfying the hypotheses. Fix an arbitrary continuum query z∈V. Along this infinite sequence choose grid queries \(z_q\in V\cap G_q\) with \(z_q\to z\); such choices exist for all large q by density.

For each z_q consider any realizing cap on the target sphere. By compactness, pass to a subsequence of its normalized parameters converging to \(n\in S^3,\ h\in[-1,1]\). By continuity, for each i the selected strict-hit label
\(\Gamma_i(t_i(z_q))\) converges to \(p_i=\Gamma_i(t_i(z))\), and its limiting cap score satisfies \(n\cdot p_i-h\ge0\).

Now take any parameter \(t\in J_i'\) different from \(t_i(z)\). There is a sequence of assigned label parameters \(s_q\in T_{i,q}\) converging to t by density. For all sufficiently large q this label is different from the one selected on carrier i (their limiting parameters differ), so it is an actual missed label, with cap score ≤0. Taking the same parameter subsequence as above gives
\[
                             n\cdot\Gamma_i(t)-h\le0
\]
for every such t. Continuity extends the inequality also to \(t=t_i(z)\), where it must be equality. Thus \(\Gamma_i(t_i(z))\) is an interior local maximizer of the scalar analytic function \(n\cdot\Gamma_i(t)\) on that arc. Its nonzero tangent derivative is orthogonal to n. We have obtained an exact affine cap boundary on \(S^3\) tangent to all three arcs at pairwise distinct points \(p_i\), for this arbitrary z∈V.

The limiting cap parameter (n,h) may vary discontinuously with z, may describe a limit of huge Euclidean spheres, and need not be unique. None of these possibilities prevents the conclusion; the envelope dimension theorem is about the entire relation of possible exact tangent caps and already includes the compactified plane/sphere limits.

## 5. Envelope dimension plus finite contact fibers prevents coverage of V

Let \(\mathcal Q\subset S^3\times\R\) be all affine cap parameters tangent to these three fixed regular arcs at three distinct points. By the three-contact cap-envelope theorem, \(\dim\mathcal Q\le1\).

For each pair of distinct indices (i,j), restrict to cap parameters in \(\mathcal Q\) whose boundary contains neither the entire i-th arc nor the entire j-th arc. For any such cap the contact parameter set on each of those two arcs is finite by Section 3. Thus the semialgebraic relation
\[
 \left\{(n,h,s_i,s_j):
         (n,h)\in\mathcal Q,\ 
         \Gamma_i(s_i),\Gamma_j(s_j)\text{ are tangent contacts, and
         neither full arc is contained}\right\}
\]
has finite fiber over each cap parameter. Its semialgebraic dimension is therefore at most one, and so is its projection \(A_{ij}\) onto the pair of contact parameters \((s_i,s_j)\). The conditions that an arc is not wholly contained are semialgebraic (existentially choose a parameter where the boundary equation is not zero); no uniform bound on the number of contact points is needed for dimension.

Every exact tangent cap obtained in Section 4 contains at most one full arc. Hence it belongs to at least one of these three pair choices, and the continuum query z satisfies
\[
                            (t_i(z),t_j(z))\in A_{ij}
\]
for some pair. Because those two independent linear forms define an invertible planar linear map, the set of such z for that pair has dimension at most one. The union over the three pairs still has dimension at most one and cannot contain an open rectangle. Section 4 asserts that it contains all of V, contradiction. This proves the theorem.

## 6. Scope and a necessary degeneration for varying encodings

The same argument has a useful conditional extension: if a sequence of q-dependent image curves converges uniformly on suitable fixed parameter subintervals to regular analytic, mutually distinct semialgebraic arcs with no two whole limit arcs on one cap boundary, then the compactness argument and Section 5 apply to those limiting arcs. Uniform convergence suffices for taking the selected and missed limits; only the limiting arcs need the regularity used in the exact tangency theorem. Thus a successful varying encoding cannot have such a nondegenerate smooth limit. It must evade that condition, for example by curve/label collapse, moving or shrinking parameter windows, or by limit arcs lying together on one sphere/plane. We do not rule out these degenerations; in particular the exact co-sphere pair count of Section 3 applies to fixed arcs themselves, not to merely nearly cospherical curves in a varying sequence.

This result does not imply that the finite incidence table has sign rank six in general. It rules out a specific, natural fixed-semialgebraic-curve realization across arbitrarily fine grid refinement. The unrestricted R³ realization and increasingly degenerate bounded-format encodings remain separate questions.
