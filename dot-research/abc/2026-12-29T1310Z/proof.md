# C1/C3: far-only obstruction on the lacunary cylinder; corrected near-boundary and finite-slope upper bounds

## Status and correction

The preceding candidate `c3_one_axis_tree_global` claiming an unconditional \(O((N/r)\sqrt{\ln N})\) bound for arbitrary angular stocks on a one-axis-lacunary cylinder is **withdrawn**. It incorrectly extended the semicanonical stage of the Aronov–Ezra–Sharir fat-triangle theorem to right triangles with arbitrary aspect ratio. The authors' own paper [arXiv:2612.15139v2, Theorem 1.2](https://arxiv.org/html/2612.15139v2) gives the full logarithmic lower bound for a two-parameter family of axis-leg right triangles. We have now also independently checked that the monograph's much stronger interval-switch lower construction is itself one-axis-lacunary and takes place entirely in the pointwise **far-dominant** pieces. Thus the unconditional candidate is not merely unproved; its conclusion contradicts the known construction. The finite replay of the candidate established only its arithmetic and tree-mark checks, not its invalid far-piece net inference. The source fat-triangle theorem remains applicable under its actual fatness assumption.

This correction records two valid new structural facts: a strict far-only realization of the existing full-log interval-switch lower construction, and a bounded-cost near-boundary marking theorem (with a legitimate conditional extension to finitely many slope-magnitude classes). It does not weaken or replace the monograph's lower bound or close free C1/C3.

## A. The original interval-switch construction is lacunary and far-only

Use the exact physical cylinder construction of main branch `notes/108_interval_switches.md`, section 5, or its permutation-digit modification in `notes/117_shared_polylog_thresholds.md`. In the one-table case let \(A_z=3^z\), \(B_1=1\), \(B_{i+1}=16A_{m_i-1}B_i\), \(H_h=1+\sum_i A_{h_i}B_i\) and \(w_h=C^{-4H_h}\); here \(C\) may be taken arbitrarily large. The \(H_h\) are distinct integers in the order determined by the highest differing input digit. Hence distinct sorted axial \(w_h\)'s have adjacent ratio at least \(C^4\), however large a fixed lacunarity ratio is prescribed. This also holds for retained subsets. The angular coordinate is \(Y=T(v(h))\), where \(v(h)\) is the output word under the interval switches, and the query has angular center \(s=T(t)\) and axial parameter \(a\). The actual cylinder point is \((w_h,V(Y))\) with \(V(Y)=((1-Y^2)/(1+Y^2),2Y/(1+Y^2))\). The unit ball center has axial coordinate \(A=2u/(1+u^2)\) and radial vector \(\rho V(s)\), where \(u=w_a/16\), \(\rho=2u^2/(1+u^2)\).

The exact actual power, writing \(x=w_h\), is
\[
        f(x)+g(Y)=x^2-2Ax+2\rho(1-V(Y)\cdot V(s)).
        \tag{N1}
\]
As in the monograph, after positive division by \(A^2\), set \(r=x/A\), \(U=(1+u^2)(1-V(Y)\cdot V(s))\). The condition becomes
\[
                           U<2r-r^2,\qquad
                  (Y-s)^2/2\le U\le4(Y-s)^2.       \tag{N2}
\]
The axial factor satisfies \(8 C^{-4\Delta}\le r\le16 C^{-4\Delta}\) with \(\Delta=H_h-H_a\). If \(h\le a\), then \(r>2\) and \(g\ge0\), so these labels are strict misses. On possible hits \(h>a\), the highest differing input digit \(i\) with value \(z=h_i\) gives \(0.6 A_z B_i<\Delta<1.1 A_zB_i\); in particular \(r<1\). For a lowest differing output digit \(j\) at an ordinary identity/suffix switch, put \(E=A_{\min(v_j(h),t_j)}B_j\). The angular difference satisfies
\[
                  C^{-3E}/2\le|Y-s|\le 2C^{-3E}.
\]
The exact proven sign criterion is \(3E>2\Delta\) (besides the axial prefix condition), with the integer gap at least one. For the permutation-only output digit the leading exponent is \(B_j\) instead of \(3E\); the same strict comparison is then \(B_j>2\Delta\), again with an integer gap at least one, using the larger separation between digit levels. Exact equal output words have \(Y=s\) and contribute at most one label per query because the output map and angular coding are injective.

Consequently the same finite incidence table, for all its queries and labels, is read by the simple strict affine-coordinate criterion
\[
             0<\sqrt{w_h}<\sqrt{w_a},
              \qquad |Y-s|<\sqrt{w_h}/\sqrt{w_a}.       \tag{N3}
\]
For nonzero angular differences this follows from the strict integer gap on the exponents: the ratio of the two sides is at most \(2/C\) if accepted and at least \(C/2\) if rejected. Zero differences are automatic accepted in the axial prefix, as in the actual ball. Thus in the coordinates \((X',Y)=(\sqrt{w_h},Y)\), each trace is the union of two axis-leg right triangles with common right-angle point \((\sqrt{w_a},s)\), split along the horizontal line \(Y=s\), and with absolute hypotenuse slope \(1/\sqrt{w_a}\). One may assign the shared boundary labels to one side, or make tiny perturbations preserving the finite table. Their aspect ratios may be arbitrarily large. This provides a direct connection from the specific monograph lower bank to the false right-triangle extrapolation; it is not an independent new asymptotic lower bound beyond the existing interval-switch theorem.

More importantly, by the same inequalities, for every nonzero hit the ratio \(U/r\) is \(O(C^{-2})\). Since \(r<1\), \((2r-r^2)/U\ge r/U=\Omega(C^2)\). In the decomposition (N1) this ratio is \(|f(x)|/g(Y)\). Thus **every nonzero hit is in the far-dominant axial-sign piece**, with dominance ratio arbitrarily large when the encoding base is enlarged. In the root factorization below \(g(Y)=\frac{4\rho}{1+s^2}(Y-s)^2/(1+Y^2)\), so the root is a double real root \(s\), the angular exponent is exactly \(e=2\), and for hits the axial dominant exponent is \(a=1\), with no cancellation. The first monomial of \(f\) is negative and dominates the quadratic by an arbitrarily large ratio as well. All these far-dominant marks remain away from the fixed multiplicative uncertainty band, regardless of how large its constant is chosen.

In particular the full-log lower construction is not produced by angular monomial cancellation or near-boundary ambiguity. Its decisive interior coefficient ratio is
\[
              c=\left(\frac{2A}{4\rho/(1+s^2)}\right)^{1/2}
                 =\sqrt{\frac{8(1+s^2)}{w_a}},
\]
which varies enormously with the axial starting label. Indeed different \(w_a\)'s are separated by factors at least \(C^4\); the slopes are separated up to the bounded chart factor by \(C^2\). A proof which handles only angular uncertainty, or treats all far halfplane-clipped rectangles as if they were one bounded-aspect family, cannot resolve this hardness. This is a falsification of that route, not a claim that C1/C3 are impossible.

## B. Corrected theorem for near-boundary marks and finitely many slope classes

Fix the degree bound \(b\), the angular positive denominator bound \(C_0\), and a fixed positive mark fraction \(\delta\). Let the distinct positive \(X\) values of \(N\) labeled sites have adjacent ratios at least a sufficiently large \(\Lambda_{b,C_0}\); the \(Y\) values are arbitrary reals, with arbitrary repetition, precision, ordering, and correlation. Tests have the form \(f(X)+g(Y)<0\) with \(f,g\) polynomials of degree at most \(b\), or with \(g\) a bounded-degree rational function whose fixed angular chart denominator lies in \([1,C_0]\) after positive rescaling. The axial rational generalization is proved below. Set \(R=N/r\), \(L=1+\lceil\log_2(2N)\rceil\). Work in a depth band \([r,2r)\); summing over doubling bands gives the corresponding all-heavy result.

The following decomposition uses a bounded number of pieces per query. Exceptional single coordinate values, equal-sign products, accepted constant-exponent pieces and fully accepted section rectangles are called elementary. On the other opposite-sign pieces the root and dominant exponent construction below gives \(a\ne0,e\ge1,s,A,B\), with \(|f|\asymp |A|X^a\), \(|g|\asymp B|Y-s|^e\). The **uncertain** pieces have
\[
                      D_1^{-1}\le
           \frac{|A|X^a}{B|Y-s|^e}\le D_1
\]
for a sufficiently large fixed format-dependent \(D_1\). The other pieces are **far-dominant**. For any fixed \(\delta>0\), all actual queries in the band with at least \(\delta r\) elementary or uncertain hits admit a common strong net of size
\[
    \boxed{\displaystyle O_{\delta,b,C_0}\bigl(R(1+\ln L+K+L/K)\bigr)
                  \ =\ O_{\delta,b,C_0}(R\sqrt L)}
    \tag{B1}
\]
on taking \(K=\lceil\sqrt L\rceil\). The net hits the original queries; it need not hit the marks. No bound on the angular coordinate spread is imposed. The factor \(L\) in the high/low estimates can even be replaced by \(1+\ln(2R)\) if desired, giving \(O(R(1+\ln L+\sqrt{\ln(2R)}))\), capped by the general VC bound.

For the far-dominant pieces, suppose that for each of the bounded number of exponents \(\nu=a/e\ne0\), their positive slope coefficient \(c=(|A|/B)^{1/e}\) belongs to a collection of at most \(J\) occupied dyadic magnitude classes \([2^j,2^{j+1})\). This assumption is imposed on the chosen query witnesses; it is not asserted for all free balls in general. It is enough that each query has some elementary/uncertain contribution as above, or a far component of depth at least \(\delta r\) in one of these classes. Then the additional cost is \(O_{\delta,b,C_0}(JR(1+\ln L))\) and the band admits a strong net
\[
                \boxed{\displaystyle
                     O_{\delta,b,C_0}(R[\sqrt L+J(1+\ln L)]).}
                \tag{B2}
\]
In particular, if a chosen witness for each relevant trace has all far components in at most \(J\) such classes (for each \(\nu\)), (B2) applies by the bounded-piece decomposition, taking \(\delta\) a sufficiently small format-dependent constant. Different exponents and signs only change constants. If the same bound \(J\) is available throughout the thresholds, then the integrated cost is \(O(N\ln N[\sqrt{\ln N}+J(1+\ln\ln(3N))])\). On a polynomial threshold window the restricted finite menu comparison against free three-dimensional balls therefore gives
\[
               \Omega\!\left(\frac{\ln N}
                  {\sqrt{\ln N}+J(1+\ln\ln(3N))}\right)
\]
samples when these witness-class restrictions hold for each stored sample. For unrestricted balls the number of occupied far slope classes may be enormous. Indeed the original example in Part A is exactly such a case. Thus there is no unconditional C3 conclusion.

Equivalently, at a polynomial threshold where a one-axis-lacunary stock has full-logarithm price, all the queries having a constant fraction of elementary/uncertain marks can first be removed at \(o(R\ln R)\) net cost. Any remaining hard family, after this removal, must be supported in far-dominant components. A fixed set of \(J=o(\ln N/\ln\ln N)\) far slope classes likewise costs \(o(R\ln R)\) to cover. This is a genuine necessary obstruction to replacing all moving angular origins by a small set of ordinary fat triangles.

### Packing inputs, with their actual scope

The proof of (B1) uses only the ordered-tree grouping estimate of the current monograph `paper/geometric-transversals/chapters/12-separation.tex`, Three grouping estimates, second item: total label occurrences \(NL^{O(1)}2^{O(K)}\), a constant fraction of distinct marked hits on one rooted path per query, and a uniform bound on alternations of private marks on the common initial path suffice for \(O(R(K+\ln L))\) cost. Private means marked in one test and outside the other's *original* trace. This estimate depends on occurrence counts, not numerical path lengths, and applies to compressed trees. Our bounded-degree tests have polynomial finite sign-trace counts by clearing the positive denominators and lifting to fixed-dimensional monomials. The estimate is invoked only where its common-prefix hypotheses are proved below.

For (B2) we use the actual fat-triangle theorem of Aronov–Ezra–Sharir, *Small-Size \(\varepsilon\)-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. 39 (2010), DOI [10.1137/090762968](https://doi.org/10.1137/090762968), together with their rectangle bound. The theorem applies to a fixed positive fatness parameter. We explicitly achieve that condition by a **separate affine coordinate scaling for each slope class**. We do not use any asserted uniform result for arbitrary axis-leg triangles, which is contradicted by Part A and the authors' arXiv theorem.

## 1. Remove the need for any fixed angular origin

Move the constant term of \(f\) into \(g\). If the remaining \(f\) is identically zero, the test is a bounded union of intervals in the \(Y\) order, and similarly if \(g\) is zero. A nonzero polynomial of degree at most \(b\) with no constant term has monomials only at exponents \(a\ge1\). Fix a sufficiently large dominance constant \(D_0\), depending only on \(b\). The comparable band of any two distinct nonzero monomials has bounded multiplicative width. Taking the axial ratio \(\Lambda\) larger than this width, at most one distinct \(X\) value falls in each band. Mark the bounded number of these exceptional coordinate rows. Elsewhere split the positive axis into a bounded number of intervals with one dominant monomial; in each,
\[
                |f(X)|\asymp_{b}|A|X^a,\qquad a\ge1,
                \tag{4}
\]
with fixed sign \(f\), and boundedly many further monotonicity and sign intervals if needed. Every such coordinate row, including equality and critical values, has an interval-union range family on its \(Y\) order. Rank-stride nets on all rows, at a constant fraction of the needed row depth, cover the exceptional-row case and cost the corresponding \(O(N/r)\). The same argument applies to fixed-coordinate columns in the \(Y\) direction, whenever a query singles out a bounded number of those values.

For the angular function, write its nonzero numerator using its complex roots counted with multiplicities, \(B_0\prod_{\nu=1}^d(Y-z_\nu)\). Let \(r_\nu=\Re z_\nu\), \(h_\nu=|\Im z_\nu|\). For any \(Y\), choose a nearest real part \(s\) among the \(r_\nu\), breaking ties by a fixed order of the roots. Set
\[
              d_Y=|Y-s|,\qquad \rho_\nu=\max(|s-r_\nu|,h_\nu).
\]
The nearest-real-part choice guarantees
\[
 \tfrac12\max(d_Y,\rho_\nu)
       \le |Y-z_\nu|\le 3\max(d_Y,\rho_\nu).
 \tag{5}
\]
Indeed \(d_Y\le|Y-r_\nu|\) and \(|s-r_\nu|\le d_Y+|Y-r_\nu|\le2|Y-r_\nu|\), which proves the lower side; the triangle inequality gives the upper side. This argument treats conjugate pairs and nonreal roots directly. If \(Y=s\), set aside that one coordinate value as an exceptional column. Else split into the nearest-root regions, the two sides of \(s\), the intervals cut by the finitely many thresholds \(d_Y=\rho_\nu\), and the intervals of fixed sign and strict monotonicity of \(g\). The latter require only boundedly many cuts since the derivative numerator has bounded degree. Constant pieces need no derivative split. Critical coordinate values are exceptional columns. On each remaining interval \(J\),
\[
             |g(Y)|\asymp_{b,C_0} B\,|Y-s|^e,\qquad
                e\in\{0,\ldots,b\},\quad B>0.
              \tag{6}
\]
The exponent counts the factors whose \(d_Y\) has reached \(\rho_\nu\); the fixed coefficient is the product of the other \(\rho_\nu\) and \(|B_0|\). A constant numerator uses the same formula with \(e=0\) and no root needed. A bounded positive angular denominator changes only the comparability constants. There are only boundedly many such angular intervals per query, regardless of root positions, root separations, or how many data sites are crowded at a root scale.

This factorization removes the need for a fixed angular origin in the **uncertain-boundary** analysis; the far slope classes remain a different obstruction.

## 2. Far pieces: exact reduction, and the restricted use of fatness

On any product of the axial and angular intervals from Section 1, equal signs either accept or reject the entire product. For opposite signs write \(q_0=|A|X^a/(B|Y-s|^e)\). Choose \(D_1\) sufficiently large that \(q_0>D_1\) implies \(f\) dominates in the actual sum and \(q_0<D_1^{-1}\) implies \(g\) dominates. Each accepted definite piece is therefore contained in the original test. For \(e=0\) it is a rectangle. Otherwise it has the form \(X\in I,\ Y\in J,\ |Y-s|\lessgtr c'X^\nu\), where \(\nu=a/e\ne0\) and \(c'\) differs from \(c=(|A|/B)^{1/e}\) by a fixed format-dependent factor. On this angular interval the side of \(s\) is fixed. Passing to the fixed coordinates \((X^\nu,Y)\) gives a halfplane clipped by an axis-aligned rectangle. This geometric statement is valid, but it does **not** imply a sublogarithmic net for all such pieces.

If \(c'\) lies in the magnitude class \([2^j,2^{j+1})\), rescale the second coordinate by \(2^{-j}\). The slope of the slanted line is, up to reflection, in \([1,2]\). The clipped rectangle splits into a bounded number of rectangles and right triangles with that slope, by cutting at its intersections with the horizontal sides and decomposing the resulting right trapezoid into a rectangle and right triangle. After the rescaling these triangles have their two acute angles bounded below by \(\arctan(1/2)\); thus they are genuinely fat with an absolute fatness constant. AES now gives a common \(O(R(1+\ln L))\) net on the mapped stock per slope class, which selects original labels. A bounded multiplicative change \(c'/c\) increases the number of occupied classes by only a constant factor. Finite-union over \(J\) such classes, orientations and exponents gives precisely the additional term in (B2). No conclusion is drawn for far pieces outside the specified classes. Rectangles alone always have the same sublogarithmic cost.

For uncertain actual hits with \(e=0\), the magnitude band restricts \(X\) to a constant-width multiplicative interval (for nonzero axial exponent), thus to a bounded number of rows. When \(e>0\), set \(\nu=a/e\), \(c=(|A|/B)^{1/e}\) and \(\ell=\lfloor\log_2 c\rfloor\). All uncertain marks satisfy
\[
                  |Y-s|\asymp_{b,C_0} cX^\nu.          \tag{8}
\]
Keep only components on which an angular strictly monotone interval \(J\) contains the root \(Y=F(X)\) of \(g(Y)=-f(X)\); where the whole vertical section is accepted or rejected, split at those endpoints and send accepted pieces to the elementary rectangle class. There are boundedly many splits. On each retained component the original membership test within its coordinate domains is a single one-sided comparison with the continuous bounded-degree algebraic branch \(F(X)\), with fixed orientation. Only these uncertain components are sent to the population-loss tree proof.

## 3. Two shifted nested grids and high population losses

Use the two nested dyadic grids on the real line with depth-\(j\) length \(2^{-j}\), and left boundaries
\[
       2^{-j}\mathbb Z,\qquad
       2^{-j}\bigl(\mathbb Z+(-1)^j/3\bigr),\qquad j\in\mathbb Z.
\]
Nesting of the second grid follows because its parent boundaries occur among the child boundaries. At any one depth the two sets of boundaries differ by one third of a cell, so every interval of length smaller than one third of a cell fits into one grid's cell. Use half-open cells.

For each uncertain mark \(p\), let
\[
                         j=\lfloor-\log_2 |Y_p-s|\rfloor.
\]
Fix a constant \(B_1\ge3\) (it may depend on the degree, but need not depend on the stock). Assign the mark to one of the two grids in which \(s,Y_p\) lie in the same coarse cell \(C\) at depth \(j-B_1\). Their cells at fine depth \(j+B_1\) are distinct. Let the fine cell of \(s\) be \(D_s\), and the fine cell of the mark be \(D_p\). Write \(n(C),n(D_s),n(D_p)\) for actual label populations. In particular \(n(C)\ge1\).

For a freely chosen integer \(K\ge1\), call the event high loss if
\[
                        n(D_s)<2^{-K}n(C).
                        \tag{9}
\]
For a fixed query root \(s\), fixed grid, and one residue class of \(j\) modulo \(2B_1\), the next coarse cell on the path of \(s\) is contained in the preceding fine cell. Therefore each positive-population event in (9) multiplies the remaining population by less than \(2^{-K}\). There are at most \(1+\log_2N/K\) such events in the residue class, counting a possible final passage to zero. Across both grids the count for a query root is \(O_{b,C_0}(1+L/K)\). By (8), each such integer \(j\) restricts \(\nu\log_2 X\) to a constant-width interval. Since \(\nu\ge1/b\) and the distinct \(X\)'s have a fixed large multiplicative separation, this corresponds to only \(O_{b,C_0}(1)\) distinct axial coordinates. This crucial step uses the axial lacunarity, not any angular separation.

Hence all high-loss uncertain marks of one query lie on \(O_{b,C_0}(1+L/K)\) rows (including the bounded number of root and exponent components). If their total depth is a fixed fraction of \(r\), some row has at least \(c r/(1+L/K)\) actual hits. Rank-stride nets on every axial row at this absolute depth hit all those cases, at total cost
\[
                         O_{b,C_0}\bigl((N/r)(1+L/K)\bigr).
                         \tag{10}
\]
When that depth is below one, selecting the entire stock obeys the same bound. Repeated labels on a row are harmless, since all row traces are unions of boundedly many intervals in its own angular order.

## 4. The low-loss occurrence bound is independent of numerical spread

In the other case \(n(D_s)\ge2^{-K}n(C)\). Since \(D_s,D_p\) are disjoint cells within \(C\),
\[
                          n(D_p)\le(1-2^{-K})n(C).
                          \tag{11}
\]
For a fixed stock label \(p\), a fixed grid, and one residue class modulo \(2B_1\), these are population losses on the *point's own* path \(Y_p\) from successive possible coarse to fine cells. The population on that path remains at least one. Therefore the number of distinct integers \(j\) satisfying (11) is
\[
          O\bigl(1+\ln N/[-\ln(1-2^{-K})]\bigr)
                      =O(2^K L).
          \tag{12}
\]
This is a bound on all possible integers on the infinite dyadic path; no bit budget is hidden in it. Only the finite population drops are counted. There are constantly many residue classes and grids.

By (8), for a low-loss marked label, \(|j+\ell+\nu\log_2 X_p|\le O_{b,C_0}(1)\). So for each of the finitely many exponents and each of the candidate \(j\)'s in (12) there are only boundedly many integer choices for \(\ell\). Define a fixed occurrence depth for that label and exponent and integer by
\[
                    k(p,\nu,\ell)=
                  \lfloor-\ell-\nu\log_2 X_p\rfloor+B_*,
                  \tag{13}
\]
where \(B_*\) is a sufficiently large fixed constant. Choose it so that the cell length \(2^{-k}\) is much smaller than the guaranteed distance in (8), e.g. \(|Y_p-s|\ge16\cdot2^{-k}\). At the same time \(|Y_p-s|\le C_*2^{-k}\) with fixed \(C_*\). Place an occurrence of \(p\) at every depth-\(k\) cell which can contain an \(s\) within this fixed distance interval from \(Y_p\), on the prescribed root side. There are only \(O_{b,C_0}(1)\) such cells. This can be done using the possible \(j\)'s from (12), independently of any actual query. Duplicate occurrences at the same node are collapsed.

The group keys are
\[
            (\nu,\ell,\text{grid},\text{side of }s,
                    \text{orientation of the true boundary}).
\]
Within one key the occurrences lie at cells of its nested grid, viewed as a rooted tree ordered by depth along paths. Retain only the finite occurring cells and compress empty paths; a formal root can join components not having a finite common ancestor. Group size counts occurrences, not the geometric lengths of missing paths. Put the occurrences at one node in increasing \(Y\) order. By (12) and the constant choices per step, the total occurrence budget over all these fixed trees is
\[
                             O_{b,C_0}(N\,2^K L).
                             \tag{14}
\]
For any retained query component, all of its low-loss marks of a fixed key lie on the path of its root coordinate \(s\). The key has only constantly many possible values *per query component* for the grid, root side, and monotonicity orientation; \(\nu,\ell\) are fixed on that component. Thus if low-loss marks contribute a fixed fraction of the query depth, one such key/component has a fixed fraction of distinct marks on a path.

## 5. Private alternations on a common initial path

We verify the actual comparison condition of the tree packing lemma. This step is necessary: being near a query's moving root does not by itself bound alternations between marks outside the other's marking sub-band.

Consider two marked queries in one key (same \(\nu,\ell\), grid, side and monotonicity orientation) and their root paths, with roots \(s_1,s_2\). On every common depth-\(k\) node, both roots are in the same cell of length \(2^{-k}\). Each marked \(Y\) is on the prescribed side of this cell, at a distance to its own root between \(16\cdot2^{-k}\) and \(C_*2^{-k}\). Consequently its distance to either root is in
\[
                       [c_*2^{-k},C_*'2^{-k}]
                       \tag{15}
\]
for positive constants depending only on the bounded format, and it is on the same side of both roots. In particular an actual mark cannot be between the two roots. This applies to marks from either query, even if the corresponding other query has not marked that site.

The angular domain \(J_i\) of query \(i\) on this side of its root is given by a fixed distance interval from \(s_i\) (possibly with endpoint zero or infinity). For each positive finite endpoint, there are only \(O_{b,C_0}(1)\) integer depths at which that endpoint lies inside \([c_*2^{-k},C_*'2^{-k}]\). Outside these ambiguous depths, the interval \(J_i\) either contains *all* marks of both queries at the node or contains none of them. In the latter case query \(i\) cannot mark anything there. As the scale \(2^{-k}\) monotonically decreases along the common path, this produces only boundedly many depth intervals of possible activity for the two domains. The axial intervals likewise restrict activity to intervals in \(k\), because by (13) \(k\) is monotonically decreasing with \(X\). Take \(\Lambda\) sufficiently large that every single depth for a fixed key has at most one distinct \(X\) value, which follows from \(\nu\ge1/b\). These observations partition the common path into constantly many blocks of depths where either one query has no marks, or both full original membership comparisons can legitimately be made at every marked site in their common coordinate domains.

On a block where both are active, the two original membership comparisons have the same orientation against their continuous bounded-degree algebraic boundary functions \(F_1(X),F_2(X)\). A private mark from the first requires one ordering of \(F_1,F_2\) at its \(X\); a private mark from the second requires the reverse ordering. That ordering switches only a bounded number of times. For completeness this remains true for common algebraic factors: factor the defining bivariate polynomials over \(\mathbb R(X)\) in their \(Y\)-variable. Split the \(X\) axis at the finitely many real roots of their nonzero leading coefficients, discriminants after taking squarefree parts, resultants of distinct factors and coefficient denominators. Degrees and hence the number of split points are bounded. Off this set two distinct continuous root branches cannot meet, while branches coinciding give no private ordering switch. A purely vertical factor supplies only a bounded number of additional split values. Thus branch comparison in the common domain is valid even for coincident branches and tangent intersections.

At the \(O_{b,C_0}(1)\) ambiguous depths identified from the angular endpoints, there is only one distinct \(X\) row per depth. The original traces of each query on such a row are unions of boundedly many intervals in \(Y\); therefore their exclusive marks, however sparsely marked, have at most a bounded number of private alternations in the row's fixed \(Y\) order. The same row observation covers the finitely many branch exceptional values. Outside the common active blocks only one query contributes marks. Since the common path has only a bounded number of these blocks and exceptional rows, their ordered concatenation has bounded total private alternations.

The conclusion concerns marks outside the other's **original** three-dimensional ball or original polynomial-sum trace, not points merely omitted from the other's marking domain. Thus the exact condition of the ordered-tree grouping estimate is met.

## 6. Corrected collection and refinement

For queries with at least \(\delta r\) elementary or uncertain hits, the elementary interval/rectangle nets, the high-loss row net (10), and the low-loss tree grouping estimate for (14) cover the band at the cost stated in (B1), with constants depending on the fixed mark fraction. Here the low-loss marks occupy a bounded number of components and grid choices per query, so one fixed component/key has the needed constant fraction whenever the low-loss case is heavy. The root, exponent and grid choices may depend on the query; the occurrence groups do not. Crucially, **nothing in this summation covers unrestricted far-dominant components**. Add the finite-slope fat-triangle nets of Section 2 only under the explicit assumption in (B2). At no point is a net for arbitrary-aspect right triangles assumed.

The slightly sharper \(R\)-dependent version of (B1) follows by discarding uncertain marks whose chosen coarse cell population is less than \(\varepsilon_0 r\), where \(\varepsilon_0>0\) is a sufficiently small constant depending on \(\delta\) and the bounded component count. For one query root and grid all the coarse cells are nested along its path. The union of marked labels in these small coarse cells has fewer than \(\varepsilon_0 r\) members, since every one lies inside the largest such occupied coarse cell on that finite mark path. Sum over the boundedly many components and grids. If the discarded marks were part of a heavy uncertain contribution, a fixed fraction of it still remains. For every retained event \(n(C)\ge\varepsilon_0 r\). In the telescoping residue-class arguments of Sections 3 and 4, a path can drop from that lower threshold at most in its final event. Thus the bounds become \(O(1+\ln(2R)/K)\) high events and \(O(2^K[1+\ln(2R)])\) possible point-path events. The ordered-tree cost still has the additive \(\ln L\) from the global occurrence packing, and taking \(K\asymp\sqrt{1+\ln(2R)}\) gives the claimed refinement. This argument is independent of the numerical scale of the coordinates.

The conditional finite-slope version is exactly compatible with Part A: the older full-log construction lies exclusively among the far pieces with large coefficient spread. On an arbitrary one-axis-lacunary stock no finite small-\(J\) witness condition has been proven. The main v5 C1 free all-threshold polynomial window and C3 unrestricted free-three-dimensional menu size remain open.

## 7. Extension to arbitrary bounded-degree rational axial functions and rational meridians of revolution

The restriction that \(f\) be a polynomial can be removed. Let \(f(X)=P(X)/Q(X)\) be any bounded-degree rational function whose denominator is nonzero on the test's axial chart. No uniform upper or lower bound on \(Q\) is needed. First use the same axial lacunarity to remove the bounded number of comparable-monomial rows of \(Q\). On each remaining axial dominance interval its dominant term is \(q_d X^d\). Define
\[
            h=P_d/q_d,\qquad
             f(X)+g(Y)=\frac{P(X)-hQ(X)}{Q(X)}+(g(Y)+h),
             \tag{16}
\]
where \(P_d=0\) if the coefficient is absent. The numerator in the left summand now has *zero coefficient at exponent \(d\)*. If it vanishes identically, the query on this axial interval is a bounded union of rectangles. Otherwise remove its own bounded number of comparable-monomial rows and split into dominant intervals. At nonexceptional labels the left summand has fixed sign and absolute magnitude comparable to
\[
                  |A|X^{a},\qquad a=m-d\ne0,
                  \tag{17}
\]
where \(m\) is the dominant numerator exponent. Degrees of \(P,Q\) are bounded, hence \(|a|\) is both bounded above and at least one. The angular constant shift in (16) does not change the bounded-degree positive-denominator framework on the angular chart.

For every denominator and numerator dominance interval combination, now apply Sections 1–6 with this nonzero possibly negative exponent. The comparison map \(X\mapsto X^{a/e}\) is still monotone, now possibly decreasing, and maps coordinate intervals to intervals. Equation (8), the high-loss candidate-axial-row count, and the fixed-depth assignment use only \(|a/e|\ge c_b>0\). The order of \(X\) along the tree depth is either forward or reversed; in each individual key its direction is fixed. The one-row condition and bounded branch-switch argument are unchanged. There are only boundedly many choices of these initial denominator and numerator dominance intervals, and the exceptional axial rows still have one-dimensional interval traces. All original signs are preserved by (16). This proves the corrected boundary-component and finite-slope statements with a degree-dependent lacunarity constant for rational \(f\) as well. The same elementary argument includes bounded Laurent polynomials.

A true surface of revolution with rational meridian graph
\[
               (\rho\cos\theta,\rho\sin\theta,h(\rho)),
               \qquad \rho>0,\quad h=P_0/Q_0
\]
now falls within the corrected statements, without any numerical-height restriction on its rational meridian coefficients. For a ball of center \((c_1,c_2,c_3)\) and squared radius \(r_b^2\), divide its true signed squared-distance power by the positive \(\rho\). The resulting exact separated form is
\[
 \rho+\frac{h(\rho)^2-2c_3h(\rho)+\|c\|^2-r_b^2}{\rho}
                   -2c_1\cos\theta-2c_2\sin\theta .
 \tag{18}
\]
The axial term is rational of bounded degree and the angular term has a bounded-positive-denominator rational stereographic chart. Thus arbitrary angular coordinates are allowed for these component-restricted or finite-slope upper bounds when the distinct positive cylindrical radii are multiplicatively lacunary. Circular cones and paraboloids of revolution are included; the axis itself (if retained) is separate. The same result holds for a fixed finite union of such rational graph branches, but does not assert a theorem for arbitrary non-rational meridians or non-lacunary radii.

Independent exact script `rational_radial_replay.js` checks a cone, a polynomial paraboloid of revolution, and two rational-meridian surfaces whose denominator dominant degrees genuinely change with \(\rho\). Literal Euclidean powers divided by \(\rho\), the rational separation, and the exact cancellation in (16) are checked with rational BigInt arithmetic. There are 4,452 physical powers, 4,293 exact nonexceptional rational shifts and ratio dominance checks, 159 denominator exceptions, and both signs of the residual exponent (408 positive and 3,885 negative). The two changing-denominator stocks respectively encounter dominant denominator degrees \(\{1,3\}\) and \(\{1,5\}\). The shifted angular numerator is independently checked at all 4,293 retained labels. This is a concrete control of the generalized separation rather than an assumption that the axial denominator is uniformly bounded. The geometric population-loss and common-path packing proof is the corrected one above; the replay does not validate any unrestricted whole-range upper.


## Independent exact controls and replay interpretation

1. `hard_far_replay.js` directly checks the monograph's interval-switch formula, including both ordinary and permutation-only digit types, in six explicit small word tables. The script represents powers of a common large dyadic base by sparse integer Laurent polynomials; signs are exact using integer comparison with a rigorous remaining-term bound. It generates actual cylinder coordinates and unit ball centers, verifies the cleared literal three-coordinate power independently on 598 cases, and verifies all 5,833 full-trace cases by the exact squared-distance-power numerator. Every power is strict. For all cases it compares with the combinatorial path rule and the two axis-leg right triangle union (N3). The sorted integer axial exponents are strictly distinct in 43 consecutive comparisons. There are 420 exact hits, 220 at the angular root, and **all 200 nonroot hits** satisfy the actual far dominance \(|f|/g>64\), also verified against the dominant linear term separately. The ordinary integer exponent-gap test is checked on 194 hits, and six further hits exercise a higher permutation-only output digit. No uncertain nonroot hit occurs. Small-bank exact net numbers are printed as finite controls, not used as a proof of an asymptotic lower bound. That bound is inherited from the original interval-switch theorem.

2. `boundary_replay.js` is the earlier valid arithmetic control: four true cylinder stocks with arbitrary dense/scrambled angular distribution and repeated axial levels, 24,864 literal Euclidean powers, 38,068 complex-root factor checks, 10,723 definite-sign checks, 480 uncertain hits (42 high loss, 389 low loss, 49 exponent zero), 35 query-path and 149 point-path population-loss telescoping checks, 180 common-path pairs, 843 same-cell cross-root distance checks, and a planted actual boundary crossing with one genuine private switch. It verifies the pointwise decomposition and the nonvacuous uncertain-tree comparison; it is not evidence for the withdrawn far-triangle inference.

3. `rational_radial_replay.js` verifies the rational axial dominant-exponent cancellation and physical meridian setup as described in the extension. Results for all three scripts are in `results.json`.

The scripts require only Node and contain literal fixture data. All asymptotic packing statements rely on the analytic arguments, not on a finite search for a growing lower bound.

