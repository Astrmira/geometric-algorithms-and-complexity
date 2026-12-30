# Arbitrary corrected-square rank-five obstruction

Let labels be distinct pairs \(p=(x_p,y_p)\) and \(g_p\ge0\) arbitrary. For distinct affine tests \(L_{a,b}(x)=ax+b\), assume the numerical table
\[
S_{p,(a,b)}=(y_p-L_{a,b}(x_p))^2-g_p
\]
is nonnegative on the entire supplied label/test product. A contact is a zero. We count the transversal of designated nonempty zero sets, not other possible exposed sets. Positive row/column scalings do not alter rank.

**Theorem.** Suppose \(\operatorname{rank}S\le5\). Let N be label count, q the number of distinct abscissas.

1. If the test Veronese matrix \([1,a,b,a^2,ab,b^2]\) has rank six and at least three abscissas each carry two different labels, then at most \(2q\) labels hit every nonempty contact set. In fact for each x at most two labels suffice to hit every test contacting that fiber.
2. If test Veronese rank is below six and every nonempty contact set has size at least k, a transversal of size at most \(2+\lfloor4N/k\rfloor\) exists. More precisely, after at most two chosen labels remove tests belonging to pencil components with labelled endpoints, each label belongs to at most four remaining tests.
3. For \(g_p=0\) identically, site rank deficiency means the labels lie on a conic. Every test of at least three contacts is then a real line component, so at most two labels hit all these tests. Under dual rank deficiency the count in (2) improves to \(2+\lfloor2N/k\rfloor\), as each label has only one endpoint.

This is a numerical-rank obstruction, not an obstruction to arbitrary sign-only rank-five scores or undesignated facets. It handles arbitrary site-dependent square corrections, not just projection of a fixed lift. In particular, a rank-five representation of the entire numerical table on rectangular stocks with \(N/q\to\infty\) and min contact size \(k\ge5\) cannot have designated transversal ratio tending to one: in the full test-rank case it tends to zero, otherwise limsup is at most \(4/k\le4/5\).

## Factorization and site-side relation
Expand S as the product of site rows
\[
P_p=(1,x_p,y_p,x_p^2,x_py_p,y_p^2-g_p)
\]
and test columns
\[
V_{a,b}=(b^2,2ab,-2b,a^2,-2a,1)^T.
\]
If both factors have rank six the product has rank six. If the test rank is six, then \(\operatorname{rank}P=\operatorname{rank}S\le5\). A nonzero linear relation is
\[
A(x_p)+B(x_p)y_p+C(y_p^2-g_p)=0,\qquad \deg A\le2,\quad\deg B\le1.
\]
If \(C=0\), two different ordinates at x force \(A(x)=B(x)=0\), and three such fibers force both polynomials identically zero, impossible. Thus \(C\ne0\).

Write \(u_p=y_p-\sqrt{g_p}\), \(v_p=y_p+\sqrt{g_p}\), \(c(x)=B(x)/(2C)\), \(D(x)=c(x)^2-A(x)/C\). Then
\[
(u_p+c(x_p))(v_p+c(x_p))=D(x_p).
\]
The contact score factors as
\[
S_{p,(a,b)}=(L_{a,b}(x_p)-u_p)(L_{a,b}(x_p)-v_p).
\]
Nonnegativity says the test ordinate never lies strictly between the two endpoints; zero means it equals an endpoint (also for singleton intervals).

Fix x and shift every interval by \(c(x)\), yielding endpoints \(U\le V\) with \(UV=D(x)\).

* \(D>0\): both endpoints are positive or both negative. Within either sign group the intervals are nested since \(V=D/U\) decreases strictly with U on either half-axis. Choose a largest interval in each nonempty group. A permissible contact on a smaller interval is either also an endpoint of the largest, or is strictly inside it, forbidden. This includes singleton intervals.
* \(D<0\): all intervals strictly contain zero. Their open interiors have union \((\min U,\max V)\). Choose one label realizing each extreme; only those extremes can be permissible contacts.
* \(D=0\): every interval has a zero endpoint. Choose one label realizing the most negative endpoint if one exists and one realizing the largest positive endpoint if one exists. Both contain zero as endpoint; a zero contact is hit by either, and the only permissible nonzero contacts are the outermost extremes. If neither exists all intervals are singleton zero, and any label suffices. This covers isolated zeros of D and \(D\equiv0\).

Hence at most two labels per fiber hit all its contacts. No genericity or completed test family assumption is needed.

## Test-side relation
If test rank is at most five all dual points \((a,b)\) lie on a nonzero polynomial of degree at most two. An endpoint \((x,u)\) or \((x,v)\) determines the dual line \(ax+b=u\) or v. Restricting the polynomial to this line gives at most two roots unless it vanishes identically. In the latter case that line is a real linear component, and there are at most two such components. A vertical dual line (parallel physical family) is not a finite-endpoint pencil.

For each component which is a finite-endpoint pencil and has a labelled endpoint at its base, choose one such label. It hits every test in that pencil, because its endpoint agrees regardless of its other endpoint. Remove those tests. Any surviving test through a labelled endpoint comes from at most two dual roots. There are at most two endpoints per label, hence at most four surviving test incidences per label. At most \(\lfloor4N/k\rfloor\) surviving nonempty tests have at least k contacts; choose one label per test. Initial labels cost at most two. This also covers linear/constant degeneracies, duplicates of contact sets, and reducible conics (test lines are distinct).

For \(g=0\), each site has one endpoint, halving the count. Also site Veronese rank deficiency gives a nonzero conic through all sites. Restriction to a line containing at least three distinct sites vanishes identically, so that line is a component; there are at most two.

## Comparison and independent control
The uncorrected full-product exact numerical square-score threshold and fixed square-root projection conic obstruction already appear in main's 14-scores.tex and 14-projection.tex. Here the extra statement allows arbitrary partial test family, arbitrary nonnegative site corrections, and arbitrary exact rank-five numerical representation, not necessarily an affine projection.

The accompanying independent rational checker samples relation stocks of both D signs and isolated/identically zero D; enumerates endpoint-defined line tests and external lines, computes scores and rank exactly, and verifies every contact fiber. It also constructs test-side conic and pencil banks directly from gaps between actual line ordinates. The proof does not depend on finite testing.