# A simultaneous-in-precision anchor angular/radial dichotomy for arbitrary true 3D balls

This extends the ordered-halfplane net mechanism from the lacunary radial comb to an arbitrary actual three-dimensional stock. It does not assume any hierarchy, radial spacing or angular general position. A single small net dependent only on the stock, an actual anchor and the threshold forces every remaining heavy ball to concentrate almost all of its actual hits into an explicit angular strip or two multiplicative radial shells, simultaneously for all chosen angular precisions. It yields a conditional all-ball upper bound and a necessary condition on any sample attaining the full logarithm.

## 1. Dominant-coordinate charts at an actual anchor

Let $P$ be $N$ distinct actual points in $\mathbb R^3$, choose any anchor $o\in P$, and translate it to zero. For each other label put
\[
                   \rho_i=\|x_i\|_\infty>0,\qquad d_i=x_i/\rho_i.
\]
Thus $d_i$ belongs to the boundary of the unit cube, with $1\le\|d_i\|^2\le3$. Partition the labels into six charts by one dominant coordinate and its sign, with a deterministic tie rule. On a chart the selected coordinate of $d_i$ is exactly $1$ or $-1$, and the other two are a planar point in $[-1,1]^2$. Order the chart labels by nondecreasing $\rho_i$, breaking ties arbitrarily. Equal radial coordinates can have arbitrary multiplicity and are never split by a radial threshold interval.

From the ordered planar halfplane theorem in c1_radial_comb_ordered_halfplanes, on each chart there is a strong net for the intersection of any radial-index interval and any open affine halfplane on its two planar direction coordinates. This statement includes the cases where the affine coefficient has no planar part (all or empty). We use only this range family and the actual labels, not any auxiliary virtual point.

Fix $0<\delta<1$ and absolute threshold $r$. Choose such a net on each chart at absolute threshold $k=\lceil\delta r/6\rceil$, selecting nothing when its size is less than $k$, and include the anchor itself. The union $Q_{o,r,\delta}$ has size
\[
                    O_\delta(R\ln(2+\ln(2+R))),\qquad R=N/r.
\]
Indeed the sum of the chart sizes is at most $N$, each inverse threshold is at most $6N/(\delta r)$, and the fixed-$\delta$ logarithmic factors are comparable. This construction depends on $o,r,\delta$ and the stock, but not on any angular precision or ball.

## 2. Exact inner subset for an arbitrary ball avoiding the anchor

An open ball missed by this net avoids the anchor and has power function
\[
          F(x)=D+B\cdot x+\|x\|^2,\qquad D\ge0 .
\]
If $B=0$ it has no hits. Otherwise put $L=\|B\|_\infty>0$ and $g=B/L$, so $\|g\|_\infty=1$. For an arbitrary parameter $0<\eta\le1$ define its inner radial window
\[
                  \frac{3D}{\eta L}\le\rho\le\frac{\eta L}{9}.
\]
On any chart consider the **strict affine halfplane in the two direction coordinates**
\[
                              g\cdot d_i<-\eta .
\]
Its intersection with the inner radial window is exactly an ordered planar-halfplane interval range of the chart. Every actual label in this inner range is truly inside the ball: divide its power by $\rho_i L>0$ to get
\[
 \frac{D}{\rho_i L}+g\cdot d_i+\frac{\rho_i\|d_i\|^2}{L}
                  \le\eta/3+g\cdot d_i+\eta/3<0 .
\]
If the radial window is reversed it just defines an empty range. This is an inclusion of actual trace subsets, not a sign approximation or a finite-error exchange.

If the ball avoids $Q_{o,r,\delta}$, each inner chart range therefore contains fewer than $k$ labels, so their union contains strictly fewer than $6k$ and in fact at most $6(k-1)<\delta r$. This argument applies to **every** precision $\eta$ using the same preselected ordered-halfplane nets.

## 3. The angular strip and two radial shells

Any actual hit has $g\cdot d_i<0$. Because $|g\cdot d_i|\le3$ and $\|d_i\|^2\ge1$, its necessary radial inequalities are
\[
                   \rho_i>D/(3L),\qquad \rho_i<3L .
\]
If an actual hit is outside the inner subset of its chart, either its angular dot product has magnitude at most $\eta$, or it violates an inner radial inequality while satisfying the corresponding necessary outer inequality. In the latter case it belongs to one of the following two **global radial shells**:
\[
  \left[D/(3L),\,3D/(\eta L)\right],
           \qquad
  \left[\eta L/9,\,3L\right].
\]
When $D=0$ the first shell can be omitted because all $\rho_i>0$. Width ratios of these shells, when present, are at most $9/\eta$ and $27/\eta$ respectively. Their endpoints may be included, which handles all equality cases. Even if the inner radial window is reversed the same alternative is valid: any true hit not in it violates at least one of its bounds.

The angular exception set is the single strip on the normalized cube boundary
\[
                              |g\cdot d_i|\le\eta .
\]
Thus if $T$ is the actual trace of any ball missed by $Q_{o,r,\delta}$ with $|T|\ge r$, then for **every** $0<\eta\le1$ all but at most $\delta r$ of its actual hits are contained in the union of this angular strip and the two displayed radial shells. In particular their union contains at least $(1-\delta)|T|$ hits. The strip direction and the shell locations come directly from that same ball's power coefficients relative to the anchor, while the selected net is fixed for all $\eta$. There is no requirement that directions be generic and no finite exception budget based on distinct shell levels.

This is a disjunctive assertion. It does not claim that either the angular strip alone or a single radial shell contains almost all the hits; the union can be needed.

## 4. Conditional upper bound and many prescribed anchors

For the actual stock at anchor $o$ define the global angular-strip statistic and multiplicative-annulus statistic
\[
 A_o(\eta)=\sup_{\|g\|_\infty=1}
           |\{i\ne o:|g\cdot d_i|\le\eta\}|,\qquad
 B_o(h)=\sup_{a>0}|\{i\ne o:a\le\rho_i\le h a\}|.
\]
If for some $0<\eta\le1$ we have $A_o(\eta)+2B_o(27/\eta)<(1-\delta)r$, no $r$-heavy actual ball can miss the above net: its required exception union could not contain enough labels of the entire stock. Hence its actual strong net cost is $O_\delta(R\ln(2+\ln(2+R)))$. This strictly generalizes the bounded-exception radial transfer idea when one only knows total angular and radial shell counts, although the exact generic lacunary-comb classification remains stronger on that specific class.

There is also a necessary property of genuinely expensive samples without imposing these global statistics. Given any set $A$ of $m$ prescribed actual anchors, form the union of the corresponding chart nets $Q_{o,r,\delta}$. Its size is $O_\delta(m R\ln(2+\ln(2+R)))$. Whenever the actual ball-net number is larger than this, there exists one genuine heavy ball missed by the union. It avoids all these anchors, and the conclusion of §3 holds for that **same ball at every anchor in $A$ and every angular precision** (using that anchor's translated power coefficients and radial coordinates). If the cost is at least $cR\ln R$, a sufficiently small constant times $\ln R/\ln(2+\ln(2+R))$ prescribed anchors can be used simultaneously, for fixed $c,\delta$ and large $R$. This does not require that the anchor set be chosen from the hits or after observing the ball. Further conclusions would need to exploit the compatibility of the strip/shell alternatives at those many centres.

The geometric alternative is meaningful for arbitrary precision, arbitrary ball radius, repeated radial levels and arbitrary actual positions. At logarithmic bit length the radial shelves may be highly populated, so the conditional bound does not by itself resolve the logarithmic-bit C2 question or the unrestricted C1 window. The independent replay checks all signs and inclusions physically, not only scalar dominance estimates; it includes arbitrary stocks with equal radial levels, multiple charts, actual boundary misses and arbitrarily small rational scales, and verifies the same anchored net and exception alternative across multiple precisions.
