# C2: six-function double-line rigidity — no uniformly bounded-degree rational line-grid embedding in R³, and sharp general-dimensional strip realization

This is a substantial extension of the specific affine-row and stable-geometry obstructions 211–213. We no longer assume that the physical row maps are straight, converge smoothly, are close to a plane/sphere, or are fixed across sample sizes. Instead, under just a **uniform bounded algebraic degree** (including completely N-dependent rational coordinates, coefficients and poles), the effective actual sphere-power functions live in a compact finite-dimensional function-space Grassmannian. A new elementary analytic dimension theorem excludes their limiting double-line incidence. It gives a sharp general-dimensional minimum in this fixed-function-dictionary model and an exact constructive R⁴ converse for the planar line-prefix family.

## 1. Main results and scope

For the actual accumulating hard line grid of main Chapter 10, with k rows, M=2^{4k} columns and retained half-grid, there exist retained hard inputs such that no unbounded sequence of their exact underlying line traces can be realized by actual ordinary balls in R³ via any family of maps of uniformly bounded rational-function degree
\[
   P_N(x,y)=\left(A_{1,N}(x,y)/D_N(x,y),
                 A_{2,N}(x,y)/D_N(x,y),
                 A_{3,N}(x,y)/D_N(x,y)\right).
\]
The polynomial numerators and common denominator may vary arbitrarily with N, their real coefficients may diverge without any bound, and the denominator is required nonzero only at the actual labeled input points. Separate bounded-degree denominators can be combined into common ones at still-bounded degree. No regularity, injective extension, or map convergence between the labeled points is required. The label assignment may be any such N-dependent rational map with distinct actual points. All query centers and radii arbitrary and stock-dependent. Polynomial maps are a special case.

More generally, consider narrow parallel strips of hyperplanes in an m-dimensional source, \(x∈\mathbb R^{m-1},y∈\mathbb R\), through \(y=b\cdot x+c\), with m query parameters \((b,c)\). If their narrow accumulating line/hyperplane traces can be represented by ordinary d-dimensional balls and their actual powers, after positive label-dependent multiplication, lie in some at most d+2 dimensional spaces of functions within **one fixed finite-dimensional real-analytic function dictionary** (allowed spaces vary with N), then
\[
                              d+2\ \ge\ \binom{m+2}{2}.           \tag{1}
\]
Here the precise required source approximation property is stated in §3: for each target hyperplane in an open family, there must be approximating actual queries with dense neighboring hit-and-exclusion triplets along its projected x patch. Bounded-degree rational maps always have the function-dictionary property. No conditioning or coefficient-size bound needed. Conversely, §6 gives an exact genuine variable-radius ball realization of **all** strip widths and directions in the dimension
\[
                              d=\binom{m+2}{2}-2
\]
using a single fixed-degree algebraic map, rational for m=2 in the earlier equivalent construction and with O(B)-bit rational approximation of any finite strict B-bit source bank for fixed m. For m=2 the dimension is exactly four, while dimension three is excluded under the bounded-degree/fixed-dictionary hypothesis.

These results are construction-class obstructions and a matching dimensional realization theorem in that class. The free C2 short-bit hard stock problem allows arbitrary finite spatial positions, unrelated embeddings and unbounded algebraic degrees. A line-hard grid with such unrestricted coordinates might still have a realization. No universal C2 or C1 all-scale resolution is asserted.

## 2. Dimension of a finite analytic linear system containing every double hyperplane

Let a finite-dimensional real vector space V consist of real-analytic functions on a connected open domain \(G⊂\mathbb R^m\). Fix a nonempty open x-patch \(X⊂\mathbb R^{m-1}\) and a nonempty open box U of \((b,c)∈\mathbb R^m\), such that all \((x,b\cdot x+c)\) with x∈X, (b,c)∈U belong to G. Suppose for every q=(b,c)∈U there is a nonzero \(f∈V\) such that
\[
                      f(x,b\cdot x+c)=0,\quad
                  \partial_y f(x,b\cdot x+c)=0\qquad(x∈X).        \tag{2}
\]
Then necessarily
\[
                                \dim V\ge \binom{m+2}{2}.         \tag{3}
\]

We explicitly justify the parameter-dependent selection and the higher contact orders; neither continuity of an initially provided solution nor simple second-order contact is assumed.

Choose a basis \(\phi_1,\ldots,\phi_L\) of V. For q, consider the linear restrictions (2) on the L coefficients, one value and one derivative equation at every x∈X. Although this is an infinite collection, its row span is finite-dimensional, of rank at most L−1 by existence of a nonzero solution. Let R be its largest attained rank as q ranges over U. At a point attaining R, choose finitely many of the actual value/derivative evaluation rows (at fixed source x positions) and an R-by-R nonsingular minor. Their entries are real analytic in q by composition of the fixed analytic functions. On a smaller open parameter neighborhood the minor stays nonsingular, and the rank of **all** evaluation rows remains R (by maximality). Fix the complementary L−R free coefficients to their values in a nonzero base-point solution, with at least one free coefficient nonzero. Solve the independent selected rows using that minor. The result is a nonzero real-analytic \(f(q)\in V\) on the smaller neighborhood, satisfying all the evaluation constraints because their row span is the same as that of the independent rows. Thus one can differentiate its coefficients with respect to the m query parameters to any order, while staying within V.

Write \(\ell(q,x,y)=y-b\cdot x-c\). For every q define the finite contact multiplicity h(q) as the smallest nonnegative integer for which \(\partial_y^{h(q)} f(q,x,b\cdot x+c)\) is not identically zero as a function of x on X. It is ≥2 by (2). It is finite: if every normal derivative vanished identically on X, real analyticity would make f(q) vanish on a nonempty open subset of G and hence on all connected G, contrary to its nonzero coefficient vector in a basis. Let \(h≥2\) be the minimum attained multiplicity on the smaller q-neighborhood, and fix a base q₀ attaining it. The real-analytic function \(f(q,x,\ell+b\cdot x+c)\) has its first h normal Taylor coefficients (orders 0 through h−1) identically zero on the parameter and x patch. Thus locally around its incidence locus it factors analytically as \(\ell^h g(q,x,y)\). At q₀ the function \(g(q_0,x,b_0\cdot x+c_0)\) is not identically zero on X. Work on a small nonempty open x subpatch where this restriction is nonzero, or just use the analytic identity on X. The common lower power h is valid for neighboring q even if their multiplicity is higher, so its factorization can safely be differentiated in q.

Use indices j=1,…,m for the parameters b and c. The functions \(\ell_j=\partial_{q_j}\ell\) are \(-x_1,\ldots,-x_{m-1},-1\); all second query derivatives of ℓ vanish. At q=q₀ the first and second parameter derivatives of f satisfy, locally:
\[
 \begin{aligned}
       f_j&=h\ell^{h-1}\ell_j g+\ell^h g_j,\\
       f_{jl}&=h(h-1)\ell^{h-2}\ell_j\ell_l g
                            + \text{a multiple of }\ell^{h-1}.
 \end{aligned}
\]
All functions \(f,f_j,f_{jl}\) for j≤l belong to V (as derivatives of its analytic coefficient vector). They are linearly independent. Indeed if a constant combination were zero, divide first by \(\ell^{h-2}\) on its nonzero locus and extend the local analytic equality to \(\ell=0\). All terms except the second derivatives vanish there. Since h(h−1)≠0 and \(g(q_0,x,b_0\cdot x+c_0)\ne0\) on some open set, this would give a constant combination of the m(m+1)/2 products \(\ell_j\ell_l\) vanishing on that open set. These are exactly the distinct degree-0, degree-1 and degree-2 monomials in \(x_1,\ldots,x_{m-1}\), hence independent. Thus all second derivative coefficients vanish. Divide the remaining relation by \(\ell^{h-1}\) and similarly restrict to the hyperplane: first derivative coefficients vanish by independence of the degree≤1 monomials. The remaining f coefficient is zero because f itself nonzero. This proves (3), with precisely
\[
                 1+m+m(m+1)/2=\binom{m+2}{2}
\]
independent functions. The theorem is not restricted to polynomials, and handles arbitrary contact order h, including varying orders between queries. Nonzero constant-coefficient combinations in V are genuine functions; the connected-domain hypothesis prevents a nonzero member silently vanishing on the entire local tested chart.

## 3. Compact function-space limit from actual narrow finite traces

Let \(\mathcal A\) be a **fixed finite-dimensional real-analytic function space** on the source domain G. For each n let \(V_n⊂\mathcal A\) be a subspace of dimension at most L. The following approximation condition suffices:
for every q=(b,c)∈U there are actual finite label queries at parameters tending to q, and a nonzero \(f_n∈V_n\) matching the true query signs on the source labels (strict negative on selected labels, nonnegative on excluded, or the closed-trace version). For each such query the *same* function f_n has along a set of x rows becoming dense in X a selected source point approaching \(y=b\cdot x+c\) and two excluded neighboring source points on opposite sides of it, within parameter distance tending to zero. More exactly, for every fixed x∈X there are triplets in these queries with row x_n→x and all three y parameters tending to \(b\cdot x+c\). A selected label lies strictly between its two neighboring excluded y values. The same query may have any additional selected/excluded labels. No samples beyond these triplets are needed.

We prove this requires \(L≥\binom{m+2}{2}\). Fix an arbitrary Euclidean norm on a basis coefficient space of \(\mathcal A\). Along an unbounded subsequence the integer dimensions of \(V_n\) are a constant ≤L. Their orthogonal projection matrices have a further convergent subsequence by compactness; the limit is again a symmetric idempotent matrix of the same rank (trace continuity), projecting onto a limiting space \(V⊂\mathcal A\). For any fixed q, take its approximating queries along this **same subspace subsequence** and normalize their nonzero sign-witness functions by positive coefficient norm to one. They have a further coefficient subsequence converging to a nonzero \(f_q∈V\), because \(\pi_{V_n}f_n=f_n\) and the unit norm persists. This last subsequence may depend arbitrarily on q; no simultaneous convergence of all queries is assumed. Coefficient convergence in a fixed finite analytic basis implies C¹ convergence on compact subsets of G.

For any fixed x∈X choose its approximating hit-and-neighbor triplets from those same queries. The selected sign and two excluded signs force \(f_q(x,b\cdot x+c)=0\) by continuity. The vertical y function attains an interior minimum between the two excluded neighbors: in open convention the selected value is negative and excluded endpoints nonnegative; in closed convention the selected value nonpositive and excluded endpoints strictly positive. Hence a derivative in y vanishes inside this shrinking interval. C¹ convergence gives \(\partial_y f_q(x,b\cdot x+c)=0\). This applies to every x after the one query-function coefficient subsequence was chosen, thanks to its dense row condition. The limit f_q therefore satisfies (2), and the entire open q-family is realized by some nonzero functions in the **same** V. By §2, \(L≥\dim V≥\binom{m+2}{2}\).

For actual balls with physical label maps \(P_n\) to R^d, the signed trace at a source label is the true power
\[
          \|P_n\|²-2C\cdot P_n+\|C\|²-r² .
\]
Its coefficient span has dimension at most d+2. Multiplying by a positive scalar function of the source labels shared across queries does not change signs. If the resulting functions live in one fixed finite-dimensional analytic dictionary as above, we obtain (1). In particular for arbitrary rational maps with a common denominator D_n nonzero on every actual labeled site, write \(P_n=(A_{1,n}/D_n,\ldots,A_{d,n}/D_n)\). Multiply by \(D_n²>0\) on the labeled sites. The resulting **polynomial** power is
\[
          \sum_{j=1}^d A_{j,n}² -2\sum_{j=1}^d C_j D_n A_{j,n}
                             +(\|C\|²-r²)D_n² .                  \tag{4}
\]
For fixed bounded degree of all A,D, these functions are in the same bounded-degree polynomial space \(\mathcal A\), and in its at most d+2 dimensional subspace spanned by the displayed label-specific functions. The denominators need not be nonzero anywhere except the actual labeled points. Physical maps may have poles or discontinuities between labels; the polynomial sign witnesses and their coefficient compactness remain valid there, which is all the derivative argument uses. Thus the obstruction is uniform over arbitrary divergent coefficients and ill-conditioned map sequences. No actual physical sphere normalization or physical curve convergence is used.

This also applies, for example, when maps use any fixed finite analytic coordinate dictionary and their products, or bounded-degree rational expressions in a fixed finite analytic dictionary, by choosing the corresponding fixed finite span of product functions.

## 4. The retained hard line grid satisfies the required same-query dense-neighbor property

Use the source line bank of main paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197: k a large power of two, M=2^{4k}, A=M/(4k), row indices \(0≤i<k\), column indices \(0≤j<M\), actual line query \(j=b i+c\) for integers \(0≤b<A,\ 0≤c<M/2\). Normalize source labels \(x=i/(k-1),\ y=j/M\), and line parameters \(B=b(k-1)/M,\ C=c/M\). The normalized parameter rectangle of 211 lies strictly within the allowable domain for large k.

Under independent Bernoulli-1/2 retention of lattice labels, for a fixed valid line query whose row hit columns and their immediate neighbors are interior, call row i good when all three labels at columns \(b i+c-1,b i+c,b i+c+1\) are retained. These events are independent across rows, each with probability 1/8. Let \(h_k=\lceil C_1\ln k\rceil\), with large absolute C₁. The probability that some block of h_k consecutive row indices has no good row is at most \(k(7/8)^{h_k}=o(1)\). Consequently for large k a fixed query has a good-row mesh of maximal gap O(ln k/k), including the endpoints, with probability at least 1/2.

For each fixed integer slope b and initial intercept c₀ with room for \(L_0=\lceil C_2\ln M\rceil\) shifts (all shifted queries valid and all neighboring columns interior), consider the shifts \(c=c_0+3j\) in that interval. Entire sets of required lattice labels for these mesh-success events are pairwise disjoint across shifts: in every row, the required three columns are translated by at least three, and different rows already have distinct labels. Hence the events are independent across these shifts. With sufficiently large absolute C₂ the probability that **none** of them has the good-row mesh is at most \(2^{-\lfloor L_0/3\rfloor}≤M^{-10}\). Union over at most M² valid b,c₀ pairs yields failure ≤M^-8. This property depends only on the retained labeled grid, before any physical embedding is chosen. It is stronger than requiring a few contact rows: the **same** approximating query on all its good rows works simultaneously.

For each target (B,C) in the fixed interior normalized query rectangle, choose a closest integer slope b and an intercept c₀ near CM. Because grids are fine, all shifts valid for sufficiently large k, and their normalized intercepts differ from target by \(O(L_0/M)\to0\). The simultaneous retained property gives one approximating line query with dense hit-and-neighbor triplets over x∈(0,1), exactly the condition of §3 for m=2. The selected labels at \(j=bi+c\) are selected by that line, while both immediate neighbors are excluded. If the full prefix-child bank is considered, retain one same-word representative per lattice site and use the empty-prefix line query, so the common subcolumn offset tends to zero and the same triplet property holds. No assumption on any spatial map is involved.

The actual source's independent half-retention proof of its logarithmic line hardness has failure \(o((kM)^{-1/2})\), and retains exactly half with probability \(\Theta((kM)^{-1/2})\), as quoted in Chapter10. Our failure \(M^{-8}\) is negligible on that scale. Thus for every sufficiently large k there exist exact half-retained grids that satisfy **both** the source hard-line property and the simultaneous dense-neighbor property. Any sequence of these grids has the obstruction of §3 for maps of uniformly bounded rational degree into R³, since \(d+2=5<6\). This is not an assertion that every conceivable hard retained stock has the dense-neighbor property; it exhibits the property on hard source stocks and in fact holds with conditional probability tending to one for the random exact-half model.

For just the bounded-degree polynomial case one can alternatively require only a fixed finite number (D+1 for degree D) of distinct continuum row positions. A single shift has a fixed positive probability of retaining all their neighboring triplets; O_D(ln M) disjoint shifts and polynomial union bounds suffice, and vanishing at D+1 row positions forces the polynomial restrictions along the line to vanish identically. Our dense-row argument avoids choosing a degree-dependent finite grid and directly supports the more general analytic-dictionary formulation.

## 5. Direct true consequence for C2 construction routes

The source has \(\Omega(kM)\) strong-net lower at threshold k/4 with k=Θ(ln M), so an exact realization of its underlying traces in R³ at O(ln(kM)) bits would answer the free C2 logarithmic-bit question affirmatively. The obstruction above proves that **no uniformly bounded-degree rational formula for that spatial realization exists**, regardless of coefficient size, coordinate scaling, query map or finite-stock-dependent choices. It therefore eliminates a large class of low-description polynomial/rational downgrades of the known 4D line-prefix construction, including those deliberately approaching a singular planar/spherical limit. It does not follow that no arbitrary finite realization of this special incidence bank exists: unbounded algebraic degree, piecewise maps with increasing complexity, or completely unrelated stock placements can violate the fixed-dictionary hypothesis. Nor does it exclude other C2 hard incidence sources.

This is neither a VC-dimension contradiction for all unrestricted strips nor merely a condition on smooth limiting physical geometry. The obstruction detects **actual narrow line incidence**, even if the physical maps themselves have no stable limit; compactness is taken in the finite function dictionary of their genuine sign powers instead.

## 6. Sharp direct higher-dimensional physical strip construction

Let m≥2. For each source row \(x∈\mathbb R^{m-1}\), set
\[
    u=(x,1)\in\mathbb R^m,\qquad l=1/\|u\|²,\qquad v=l u,\qquad
                   P= u u^\top/\|u\|² .
\]
The matrix P is the rank-one orthogonal projector onto the line u, with trace one and squared Frobenius norm one. Let \(s=m(m+1)/2-1\), and fix a linear isometric coordinate identification \(\operatorname{vec}\) of the real traceless symmetric m-by-m matrices (Frobenius inner product) with \(\mathbb R^s\). Define the actual physical affine data row
\[
                    a=\tfrac12\operatorname{vec}(P-I/m),
               \qquad \widehat P(x,y)=(y v,\ a)\in\mathbb R^{m+s}.
\]
Here \(\|a\|²=(1-1/m)/4\), independent of x, and \(\|v\|²=l>0\). Two distinct x yield distinct projectors (because u's last coordinate is exactly one, so equality of span forces equality of u); therefore actual site labels are distinct across rows and along each row.

For a source strip with \(\theta=(b,c)\in\mathbb R^m\) and halfwidth w>0, put
\[
       S=\theta\theta^\top-w² e_m e_m^\top,\quad
       S_0=S-\operatorname{tr}(S)I/m,\quad
       C=(\theta,-\operatorname{vec}(S_0)),\qquad
       r²=(1-1/m)/4+\|C\|²-\operatorname{tr}(S)/m.
\]
This is a genuine positive squared radius: \(\|C\|²≥\|\theta\|²\) and \(\operatorname{tr}(S)=\|\theta\|²-w²\). By isometry and \(\langle P-I/m,S_0\rangle=\operatorname{tr}(PS)-\operatorname{tr}(S)/m\),
\[
 \begin{aligned}
      |\widehat P(x,y)-C|²-r²
       &=l y²-2l y(u\cdot\theta)
            +\operatorname{tr}(S)/m
            +\langle P-I/m,S_0\rangle\\
       &=l\big[(y-u\cdot\theta)^2-w²\big].
 \end{aligned}                                                     \tag{5}
\]
Thus all open and closed source strip tests are exact true ordinary ball tests, including all narrow prefixes, at the dimension
\[
              m+s=m+\frac{m(m+1)}2-1=\binom{m+2}{2}-2.
\]
The lower (1) and this upper coincide: this is the sharp dimension in the fixed-degree-function-dictionary model even allowing arbitrary families of maps for the lower; the upper is a single fixed algebraic map and handles all queries exactly.

For rational source coordinates and parameters of B bits, the formulas for P,S,r² use fixed-degree rational operations, and the chosen orthonormal coordinate transform may use fixed algebraic constants (one can choose a fixed such basis by orthonormalizing rational symmetric matrices). For each fixed m this gives fixed-degree algebraic coordinates of O_m(B) bit height, with rational squared radius because the Frobenius norms in its formula are rational. The signed physical powers in (5) are rational of O_m(B) bits. On any finite strictly separated source bank, their nonzero absolute values are thus ≥\(2^{-O_m(B)}\), and coordinate/radius norms are ≤\(2^{O_m(B)}\). Rational approximations to all required coordinates, including radii if desired, within \(2^{-O_m(B)}\) sufficiently finely preserve all strict signs, using O_m(B) bits. Distinct sites also remain distinct because their rational/pre-orthonormal coordinates have bounded-degree rational difference and an isometric coordinate map preserves separation. For m=2 the preceding 211 direct two-circle-coordinate formula is itself fully rational and an exact variant of this construction. No claim of a simultaneous single-unit-radius version of (5) is made.

## 7. Native checks and provenance

The underlying high-hardness line bank and its particular probabilistic existence come from the identified main Chapter10; the current simultaneous dense-neighbor event and analytic dimension proof are new. The native finite controls check the parameter-derivative independence basis for arbitrary multiplicity, explicit exact higher-dimensional physical sphere power identities using the Frobenius metric, and finite disjoint same-query row-shift patterns. They do not replace the Grassmannian or analytic proof, and no claim of free 3D impossibility follows.
