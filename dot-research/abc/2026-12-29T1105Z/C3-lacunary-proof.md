# C1/C3: full integrated upper bound for double-lacunary coordinate stocks, with no precision budget

This result addresses the unrestricted-precision cylinder question on a new natural support class. Both coordinate orders may be extremely sparse in multiplicative scale, and may have any interleaving and any relation between their absolute scales. Unlike the separated-arm statement, there is no minimum angular gap coupled to an axial ratio, and no requirement that the axial and angular orders agree. Repeated coordinate levels and repeated labels are allowed. The proof also applies to the planar fixed-degree polynomial-sum model used for the monograph's coordinate-budget upper bound.

## Theorem

Let \(N\) labeled sites have positive real coordinates \(X,Y\). In each coordinate, the increasing list of *distinct* coordinate values is multiplicatively lacunary with adjacent ratio at least a constant \(\Lambda_b\) that depends only on a fixed integer degree bound \(b\ge1\). The two lists may have unrelated ratios, arbitrary length and unbounded precision. The range family consists of tests
\[
                           P(X)+Q(Y)<0,\qquad \deg P,\deg Q\le b .
\]
Then, at every integer heavy threshold \(r\),
\[
         \boxed{\displaystyle
              \tau_r\lesssim_b
                 \min\{N,(N/r)(1+\ln\ln(3N))\}.} \tag{1}
\]
In particular
\[
                    \sum_{r=1}^N\tau_r
                        =O_b(N\ln(2N)(1+\ln\ln(3N))). \tag{2}
\]
The theorem also holds for the entire family of Euclidean balls on a unit circular cylinder whose axial coordinate \(x>0\) and positive stereographic angular parameter \(0<t\le1\) in one chart both satisfy this lacunarity condition, with an absolute \(\Lambda\). Constantly many such charts or support pieces can be combined by a constant split of the depth. There is no bit budget on the points or the queries. Positive coordinates relative to a fixed translated origin are equivalent for polynomial tests. Nonpositive coordinate parts and points on the origin rows can likewise be handled by a constant split and reflection when the corresponding positive lists have the stated property.

It follows that such restricted three-dimensional samples cannot achieve the full logarithmic lower order at growing polynomial-ratio thresholds. Compared to the free three-dimensional benchmark on a fixed polynomial window \(I=[N^a,N^c]\), \(0<a<c<1\), at least
\[
                   \boxed{\Omega_{a,c,\eta}
                              (\ln N/\ln\ln(3N))}
                       \tag{3}
\]
double-lacunary samples are required to attain a fixed positive fraction \(\eta\) of that benchmark throughout the window, even with unrestricted real precision. This uses the unrestricted benchmark in the comparison, not the extremal value of the restricted subclass.

## Step 1: a bounded exceptional-row decomposition

Subtract the constant term from \(P\) and add it to \(Q\); if the remaining \(P\) is identically zero, the query is just a bounded number of intervals in the \(Y\) order. Otherwise its possible monomial degrees are \(1,\ldots,b\). Write \(f=P-P(0)\), \(g=Q+P(0)\). If \(g\) is constant the query is instead a bounded number of intervals in the \(X\) order, and is immediate. Use a fixed dominance factor \(K_0\ge8(b+1)\), and choose \(\Lambda_b>\max(K_0^2,256)\).

For every pair of nonzero monomials \(a_iX^i,a_jX^j\) with distinct degrees, the band where their absolute ratio is between \(1/K_0\) and \(K_0\) has multiplicative width at most \(K_0^{2/|i-j|}\le K_0^2\). Hence it contains at most one distinct axial coordinate value. Set all such values aside as exceptional rows, and likewise the corresponding comparable bands of monomials of \(g\) as exceptional columns. There are \(O_b(1)\) such row or column values per query, irrespective of their label multiplicity. Off their continuous comparable bands, a bounded number of real coordinate intervals have a single dominant monomial. These intervals contain the remaining labels, and the sign and magnitude of each polynomial agree with its dominant term up to fixed factors:
\[
    \tfrac12|A_0 X^a|\le |f(X)|\le 2|A_0 X^a|,
       \qquad
    \tfrac12|B_0 Y^d|\le |g(Y)|\le2|B_0 Y^d|,
\]
where \(A_0,B_0\) are the respective nonzero coefficients and \(a,d\) their integer exponents. In particular \(a\ge1\), and \(d\ge0\).

We may further split each of these coordinate intervals into the bounded number of strict monotonicity intervals of the corresponding polynomial (including constant-function cases); derivatives have bounded degree. Isolated critical coordinate values can be included in the exceptional rows/columns. Nothing depends on the widths, numerical endpoints, or orders of these exceptional values.

For the circular cylinder use
\[
    (x,\cos\varphi,\sin\varphi)
          = \big(x,(1-t^2)/(1+t^2),2t/(1+t^2)\big).
\]
Its true ball power is
\[
                    f(x)+g(t)
        =x^2-2ux+\frac{A+Bt+Ct^2}{1+t^2}
\]
with arbitrary coefficients determined by the actual center and radius. Apply the same comparable-monomial decomposition to \(x^2-2ux\) and the quadratic numerator \(A+Bt+Ct^2\); the denominator on \(0<t\le1\) lies between one and two. Thus in both models we can safely use lower and upper magnitude factors \(1/3,2\) in place of \(1/2,2\), with the same sign as the dominant term. The rational angular function has a bounded number of monotonicity intervals, because the numerator of its derivative is a quadratic (or identically zero).

Within any fixed coordinate row or column the original queries are univariate inequalities of bounded degree after multiplying any positive denominator, hence unions of at most \(O_b(1)\) intervals. A rank-stride interval net at an appropriate constant fraction of the global threshold covers all queries with many hits on these \(O_b(1)\) exceptional row/column values. Take such nets on every row and column, at cost \(O_b(N/r)\) since their two total masses are \(2N\). This also handles any zero-coordinate rows, if included. Shrinking a single finite open-ball witness slightly preserves all its signs and removes boundary equality, so one may regard finite witnesses as strict; for a general strict polynomial query subtract a small positive amount from the acceptance threshold in the same manner. The trace decomposition below in fact permits exact original misses at equality as well.

## Step 2: definite signs reduce to three one-sided comparisons

Consider a product of nonexceptional dominant intervals in the two coordinates. If the dominant signs are equal, all points in this product are either accepted or rejected. An accepted product is a rectangle in the two coordinate orders.

If the signs are opposite, set
\[
                   q(X,Y)=X^a/Y^d .
\]
When \(|A_0|q/|B_0|>16\), the first term dominates the second in magnitude, and when it is \(<1/16\) the second dominates the first. Thus every accepted definite-sign piece is exactly a pair of coordinate intervals intersected with a one-sided test in the fixed ratio coordinate \(q\). We include the two multiplicative equality boundaries in the uncertain cases below. For \(d=0\) the same definite piece description is valid.

Make balanced binary rank trees on the *distinct* values of each coordinate, with all labels of a value retained at its leaf. An interval of ranks is split at the first tree node separating its least and greatest leaf ranks; it is then the union of a suffix inside that node's first child and a prefix inside its second child. If it has just one rank, use its leaf. Intersecting the two splits expresses every definite piece as a union of at most four pieces in fixed groups of the form
\[
      \{\text{labels in one }X\text{-tree node and one }Y\text{-tree node}\}.
\]
Each resulting piece has just three one-sided comparisons, in \(X,Y,q\), and is contained in the original query. This is the third type of grouping in the opening three-grouping estimate of the monograph's \texttt{12-separation.tex}: an interval in one fixed coordinate and one-sided inequalities in two others (a one-sided interval is allowed). A label occurs in at most \(O(\ln^2(2N))\) such intersection groups, and there are only \(O_b(1)\) choices for the exponents and inequality directions.

There are a bounded number of dominant interval products per query. If a positive fraction of its depth-\(r\) hits belong to definite pieces, at least one of the fixed-group pieces contains \(\Omega_b(r)\) actual hits. The indicated grouping/packing estimate with total occurrence budget \(N\operatorname{polylog}(N)\) gives cost \(O_b(N(1+\ln\ln(3N))/r)\) to hit this class of queries. In that estimate the logarithm of the extra occurrence factor is the source of its \(J+P\) term; with no exponential \(\exp(O(P))\) contribution it is \(O(J)\), where \(J=\log_2(2\lceil\log_2(2N)\rceil)\). We do not independently net every tree group at the full depth, which would introduce an erroneous \(\ln^2 N\) factor. The geometric marks are used with global packing and repair as in that established estimate.

## Step 3: uncertain positive exponents impose a common order

The remaining opposite-sign cases have
\[
                  1/16\le |A_0|q/|B_0|\le16 .
 \tag{4}
\]
If \(d=0\), this band has multiplicative width at most 256 in \(X\), so it contains at most one distinct \(X\) value for each possible dominant-term pair. Add these \(O_b(1)\) rows to the exceptional values handled in Step 1.

Now \(a,d\ge1\). For every fixed exponent pair put all sites into fixed ratio bins
\[
                        16^j\le X^a/Y^d<16^{j+1},
                                      \qquad j\in\mathbb Z.
 \tag{5}
\]
These bins can have arbitrarily large numerical indices. Only the occupied bins and their labels are needed, with total occurrence budget \(O_b(N)\) over all exponent pairs. A band in (4) meets at most four consecutive fixed bins. Most importantly, inside one bin the two coordinate orders on distinct positions agree. Indeed if \(X_2>X_1\) but \(Y_2\le Y_1\), then
\[
 \frac{(X_2^a/Y_2^d)}{(X_1^a/Y_1^d)}
                      \ge (X_2/X_1)^a\ge\Lambda_b>16,
\]
contradicting (5). Similarly distinct \(Y\)'s with equal \(X\) are impossible in a bin, and conversely. Tied labels at the identical coordinate pair may be ordered arbitrarily. Thus a product of an \(X\)-interval and a \(Y\)-interval restricts to a single interval in this *fixed* common order. This newly imposed order is independent of the query, and does not rely on the two full coordinate orders agreeing outside the bin.

For a query, assign its uncertain actual hits separately by exponent pair, bin, dominant interval product, and the increasing/decreasing monotonicity direction of \(g\). This is a bounded collection of marking pieces per query. If necessary split each \(X\) interval into the bounded number of pieces where \(-f(X)\) is above, below or between the endpoint values of its corresponding monotone \(g\) interval. In the above/below cases the entire section is accepted or rejected according to the orientation, and accepted sections can be sent to the definite rectangle class. In the between case the boundary \(Y=F(X)\) is a genuine continuous algebraic branch of \(f(X)+g(Y)=0\) on that interval. Its degree is bounded in terms of \(b\) (at most four for the cylinder after multiplying by \(1+t^2\)), and on the chosen monotonicity interval genuine membership is a one-sided comparison \(Y<F(X)\) or \(Y>F(X)\).

Consider two marking pieces assigned to the same fixed bin and the same orientation. Their marking domains, ignoring ratio sub-band cutoffs, are intervals in the fixed common order; their underlying \(X,Y\) domains overlap in an interval in that order. Within the overlap, an actual hit marked in the first query and **outside the other original query** requires the corresponding first boundary to lie strictly on one side of the second. An actual exclusive mark from the second query requires the opposite order. Marks excluded from the other's sub-band but still inside its original query are not private marks, and do not count for this argument.

The order of any two such continuous algebraic boundary branches changes only \(O_b(1)\) times on the common domain, even if their defining polynomials have common factors. To see this, factor both polynomials in \(Y\) over \(\mathbb R(X)\), isolate the roots of coefficients' denominators and leading coefficients, the discriminants of squarefree irreducible factors, and the nonzero pair resultants of distinct factors. Their total degrees are bounded for this fixed input polynomial degree, and away from their finitely many real roots the branches are continuous and distinct branches cannot meet. Shared factors can have common branches (which give no exclusive alternation) or different nonintersecting roots. Factors independent of \(Y\) contribute only finitely many \(X\) boundaries. At a boundary \(X\) value there is at most one distinct position in the ratio bin, whose repeated labels cannot be simultaneously private marks of opposite queries. Outside the overlap of the original domain intervals there are only constantly many additional order pieces. Hence the number of private-mark alternations in each fixed bin group is \(O_b(1)\). This is the *first* type of grouping in the monograph's three-grouping estimate, now with constant multiplicity per label from the finitely many exponent/branch-orientation choices.

If a positive fraction of the query's hits are uncertain, some one of these marking pieces (or an exceptional row, or accepted rectangle) contains \(\Omega_b(r)\) actual hits. The ordered-mark grouping estimate yields \(O_b(N(1+\ln\ln(3N))/r)\) cost for that query class. It is essential here that the uncertain bins are fixed by the ratio and the support, not by query coefficients, and that exclusivity is measured against the *original* true query. A query can omit marks of the other without changing its original incidence, which is why the varying ratio sub-bands do not create spurious alternations.

## Step 4: collecting the costs

For clarity, the grouping bound being used here has precisely the needed dependence on the occurrence budget. In a depth band \([r,2r)\), take maximal representatives in each assigned group with pairwise intersection below a sufficiently small fixed multiple of \(r\) on original traces. The ordered private-alternation packing argument, or the three-one-sided packing argument after mapping positive ranks to powers of four, bounds their number in a group of \(m\) occurrences by \((m/r)(\ln(2N))^{O_b(1)}\). This is the representative estimate of Chapter 12; its logarithms can be taken in \(N\) since all groups have size at most \(N\). Summing over the groups' \(N\operatorname{polylog}N\) occurrences gives at most \((N/r)(\ln(2N))^{O_b(1)}\) representatives. For each representative \(F\), every associated trace not selected as a representative has intersection with \(F\) of at least a fixed fraction of \(r\). Draw \(O_b((N/r)(1+\ln\ln(3N)))\) global uniform labels. The labels of this sample that fall in \(F\) are a uniform sample within \(F\); with the chosen logarithmic number, the ordinary fixed-VC constant-relative-depth epsilon-net estimate fails for the associated intersections with probability at most an arbitrarily small inverse power of \(\ln(2N)\). Repair a failed representative by a constant-size VC net on \(F\) for those intersections, including \(F\) itself. Choosing the constant in the global sample large enough to absorb the representative polylogarithm gives only \(O_b(N/r)\) expected repairs. This is exactly the global repair step of the grouping lemma with polynomial-logarithmic, not exponential-in-\(P\), occurrence count.

In each depth band \([r,2r)\) every true query with at least \(r\) hits has a constant-fraction marked contribution in one of the bounded number of cases above. The exceptional-line, definite-term and uncertain-term constructions give respective costs \(O_b(N/r)\), \(O_b(N(1+\ln\ln(3N))/r)\) and \(O_b(N(1+\ln\ln(3N))/r)\) in that band. Their union therefore covers it. Alternatively union across successive doubling bands to cover all heavy queries at threshold \(r\): their costs form a convergent geometric sum. The polynomial-trace bound required by the grouping estimate holds throughout because the original tests are bounded-dimensional affine sign lifts. This proves (1); summing gives (2). For (3), the unrestricted benchmark on the polynomial window has sum \(\asymp_{a,c}N(\ln N)^2\), whereas each restricted stock has sum at most (2). The general finite menu comparison in Chapter 12 then gives the claimed lower bound on the number of such stocks.

A bounded-density variant follows by coloring each ordered list of distinct positive coordinate values into lacunary subsequences. If every multiplicative interval \([u,\Lambda_b u]\) contains at most \(D_X\) distinct \(X\) values and at most \(D_Y\) distinct \(Y\) values on the two respective axes, assign values cyclically to \(D_X\) or \(D_Y\) colors in increasing order. The next value of the same color then differs by ratio greater than \(\Lambda_b\). Partition sites by the color pair and share the depth over the at most \(D_XD_Y\) disjoint classes. This gives the upper (1) with an additional factor \(D_XD_Y\). The unbounded-precision conclusion is thus stable under a fixed finite multiplicative crowding on either axis; no assumption about the minimum absolute coordinate difference is introduced.

## Independent actual-cylinder control

The replay builds five rational-coordinate cylinder stocks: \(x=t\), \(x=t^2\), \(x^2=t\), scrambled matching with repeated axial/angle levels, and an exponent chain \(1,3,9,27,81,243,729\). In all cases \(x,t\) are powers of \(2^{-12}\) and the actual cylindrical angular coordinates are rational stereographic coordinates. The final chain includes coordinates as small as \(2^{-8748}\), without any coupled lower bound on angular gaps. The scrambled stock retains actual repeated axial/column levels, with arbitrary matching. It generates diverse rational ball coefficients from explicit positive squared radii, including targeted dominant-term cancellations and narrow bands along each matched monomial curve.

All arithmetic is exact on signed integers and binary exponents. For each tested ball it independently forms the literal squared Euclidean power of the actual cylinder point, multiplies by \((1+t^2)^2\), and verifies agreement with the decomposed polynomial power times \(1+t^2\). There are 12,760 such comparisons. Among the 558 nonempty strict queries retained, it verifies the comparable-value exception counts, 6,903 definite-sign tests, 724 uncertain classifications, their fixed ratio-bin common order, and actual rank-tree far-piece containment and coverage. There are 2,000 rank pieces and 5,855 literal far-piece incidences, plus 6,340 complete original-hit coverage checks. For the uncertain pieces it independently compares 750 pairs in their fixed ratio/orientation bins against the actual original ball hits and observes 372 genuine private sign switches, never more than one switch per compared pair on these controls. The bounded alternation for arbitrary geometry is the analytic algebraic-branch argument, not an inference from these small tests.

This provides a complete all-threshold upper bound and C3 sample-count restriction for the indicated double-lacunary geometry without a global coordinate budget. It neither proves an unrestricted cylinder lower bound on the number of samples nor settles free three-dimensional C1.
