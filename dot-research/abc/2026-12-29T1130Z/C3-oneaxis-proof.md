# C1/C3: one-axis lacunarity forces angular-cell localization of expensive scales

This extends the preceding double-lacunary result. Only one coordinate system must now be multiplicatively separated; the other can have arbitrary precision, arbitrary ordering relative to the first, and extremely high local density. The price remaining is localized to fixed multiplicative cells on the unrestricted axis, rather than charged to the full coordinate spread. This produces a new unrestricted-precision necessary condition for many expensive scales and a sample-count lower bound on lacunary-axis families with suitably diffuse cell populations.

## Statement

Fix \(b\ge1\). Let the distinct positive \(X\) coordinates of \(N\) finite labeled sites be multiplicatively lacunary with adjacent ratio at least the degree-dependent constant \(\Lambda_b\) used in the double-lacunary theorem. The strictly positive \(Y\) coordinates are completely arbitrary. Put \(K_0\ge8(b+1)\) as in that theorem and define a fixed multiplicative partition on the \(Y\) axis, for example
\[
        \mathcal I_j=[K_0^{2j},K_0^{2j+2}),\quad j\in\mathbb Z,
 \qquad P_j=\{p\in P:Y(p)\in\mathcal I_j\},\quad n_j=|P_j|.
\]
Only the occupied cells are kept. Write \(J_N=1+\ln\ln(3N)\). For all tests \(P_1(X)+P_2(Y)<0\) with degrees at most \(b\), and for true balls on the unit circular cylinder with positive axial coordinate \(x=X\) and stereographic angular parameter \(t=Y\in(0,1]\) in one chart, there is a constant \(C_b\) such that
\[
 \boxed{\displaystyle
       \tau_r(P)\le C_b\frac{NJ_N}{r}
                      +\sum_j \tau_{\ceil{r/C_b}}(P_j).}
 \tag{1}
\]
The local costs are for the complete original geometric family, and are zero when the threshold exceeds local size. The chosen partition is independent of the query and threshold. In the cylinder case its constants are absolute. Chart splits and origin rows can be handled by the same bounded-piece arguments as in the double-lacunary theorem. Other fixed multiplicative partition factors comparable to \(K_0^2\) change constants only.

Summation and the universal fixed-VC net bound give
\[
 \boxed{\displaystyle
     \sum_{r=1}^N\tau_r(P)
      \lesssim_b NJ_N\ln(2N)+\sum_j\sum_s\tau_s(P_j)
      \lesssim_b NJ_N\ln(2N)+\sum_j n_j\ln^2(2+n_j).}
 \tag{2}
\]
In particular no coordinate-precision restriction is needed if all angular cells are of subpolynomial size: the right hand side is then \(o(N(\ln N)^2)\). More generally this holds if
\(\sum_j(n_j/N)(\ln(2+n_j)/\ln N)^2=o(1)\).
Compared to the unrestricted three-dimensional ball benchmark on any fixed polynomial threshold window \([N^a,N^c]\), \(0<a<c<1\), for a class of these stocks whose maximum cell size is at most \(N^{\beta_N}\), the number of samples needed for a fixed positive comparison fraction is at least
\[
 \boxed{\displaystyle
       \Omega_{a,c,\eta}\!\left(
       \frac{(\ln N)^2}
            {\ln N\,J_N+(1+\beta_N\ln N)^2}\right).}
 \tag{3}
\]
This diverges if \(\beta_N\to0\), and gives \(\Omega(\ln N/\ln\ln N)\) when cell sizes are bounded by a fixed power of \(\ln N\). These are restricted-support comparisons against the free benchmark; they do not settle the unrestricted cylinder question.

## Modification of the double-axis proof

Use the same query-specific dominant-monomial decomposition as in the preceding double-lacunary theorem, and its treatment of the constant-polynomial and univariate cases. On the \(X\) axis the comparable band of any two nonzero monomials still contains at most one distinct coordinate value, because of its bounded multiplicative width and the \(X\)-lacunarity hypothesis. Critical values for the monotonicity split can likewise be marked as exceptional rows. Use local interval nets for these fixed-coordinate rows as before.

On the unrestricted \(Y\) axis, a comparable band of two nonzero degree-distinct monomials has multiplicative width at most \(K_0^2\). Instead of attempting to bound its number of coordinate values, mark the at most three cells \(\mathcal I_j\) it can intersect. There are \(O_b(1)\) such marked cells in total for each query. If a fixed fraction of its heavy hits lie in these cells then some one cell contains at least \(\ceil{r/C_b}\) hits, so the local-net term in (1) meets the original query. Exact derivative critical coordinate values, should they occur in the sample, can still be handled as individual exceptional columns and their univariate interval nets, independent of their multiplicities. The rational angular denominator \(1+t^2\) on the cylinder chart stays in \([1,2]\), and the derivative's numerator has bounded degree, so this procedure applies to the actual ball power without altering its sign.

The labels outside these exceptional bands/cells decompose into the bounded number of dominant intervals on each coordinate, after additionally splitting at the marked cell endpoints. The sign of each polynomial agrees with its dominant monomial and its magnitude agrees up to the same fixed factors as before. The definite-sign pieces and the far-ratio pieces of the double-lacunary proof use only this dominance, the coordinate intervals and the fixed ratio coordinate. Their double rank-tree three-one-sided grouping construction does not need any lacunarity. They therefore give the same cost \(O_b(NJ_N/r)\) when a fixed fraction of a query's hits belong to such pieces.

The crucial observation is that the uncertain positive-exponent ratio bins of the previous theorem require **only the \(X\) axis to be lacunary**. If two labels in the same fixed ratio bin
\[
                         16^k\le X^a/Y^d<16^{k+1},
                          \qquad a,d\ge1
\]
have \(X_1<X_2\), then \(Y_1<Y_2\), since otherwise the ratio between their bin values would be at least \(X_2^a/X_1^a\ge\Lambda_b>16\). For a repeated \(X\) value, order its sites by \(Y\). This yields a common order in the entire fixed bin: \(X\) and \(Y\) are both nondecreasing in that order. Unlike in the doubly lacunary case, there may be many different \(Y\) values at one \(X\) value. This causes no problem because the two coordinate intervals restrict to intervals in the common order.

A query's uncertain band still meets at most a constant number of fixed ratio bins for each dominant interval pair. If the \(Y\)-exponent is zero, the uncertain band localizes at most one \(X\) value for each possible dominant exponent pair, still handled by the exceptional-row nets. In the positive-exponent cases the same monotonicity split gives actual continuous algebraic boundary branches of bounded degree and the same private-alternation argument. Within overlapping \(X,Y\) domains and common monotonic orientation, a private marked hit outside the other original trace still requires the corresponding strict ordering of the two boundary functions. Their ordering can switch only a bounded number of times in \(X\) by the bounded-degree branch/resultant argument. At one \(X\) where a critical or intersection value occurs, there may be many \(Y\) positions in this version. But they are ordered by \(Y\) at that \(X\), and the original traces of two queries on that single coordinate row are each unions of \(O_b(1)\) intervals. Their private membership can therefore alternate only \(O_b(1)\) times even there. There are only boundedly many such exceptional boundary values between two defining curves. Outside the overlap of the domain intervals, the two marking domains contribute only constantly many additional order pieces. Thus the bounded exclusive-alternation hypothesis of the ordered-group packing estimate still holds.

All uncertain-ratio groups have total occurrence budget \(O_b(N)\), because each point belongs to one ratio bin for each fixed exponent pair. The definite-term groups have \(N\operatorname{polylog}(N)\) occurrences as before. The same global grouping, packing and VC repair argument gives cost \(O_b(NJ_N/r)\) for queries with a fixed fraction of hits in these regular marked pieces. Together with the exceptional-row nets and the local-net union on every \(Y\) cell this proves (1). Summing changes each local integer threshold by at most a constant multiplicity, giving the first inequality in (2); the second uses the fixed-VC bound integrated over the local sample. Finally compare with the unrestricted sum of order \(N(\ln N)^2\) on the polynomial window as in the monograph's finite menu comparison to obtain (3).

This proof does not require a group of all labels inside a comparable band to have small angular width in absolute units or small internal precision variation. It localizes the remaining difficulty to its actual retained mass. Nor is it a claim that the local costs in (1) are themselves linear under no further assumption.

## Explicit cross-scale localization of expensive prices

Write \(R=N/r\) and \(r'=\ceil{r/C_b}\). Suppose \(r\) is in a fixed polynomial window (so \(\ln R\) dominates \(J_N\)) and the C1 target full price is present:
\[
                          \tau_r(P)\ge c_0R\ln R
\]
for some fixed \(c_0>0\). For sufficiently large \(N\), (1) forces
\[
                       \sum_j\tau_{r'}(P_j)\gtrsim_{c_0} R\ln R .
\]
Put \(\mu_j=n_j/N\), \(R_j=n_j/r'\), treating the local cost as zero if \(R_j<1\). The VC bound gives \(\tau_{r'}(P_j)\le C R_j(1+\ln R_j)\), with \(R_j\le C_bR\). Choose a small fixed \(\zeta>0\), and then a sufficiently small fixed \(c_1>0\), depending only on the price fraction and the preceding constants. Cells with \(R_j<R^\zeta\) can contribute at most \(C\sum_j\mu_j R(1+\zeta\ln R)\); cells with larger \(R_j\) but \(\tau_{r'}(P_j)<c_1R_j\ln R_j\) contribute at most \(Cc_1 R\ln(C_bR)\). Make these both a small fraction of the required local sum. The remaining cells must carry a fixed positive aggregate fraction of the original mass, since their individual contributions are bounded by \(C\mu_jR\ln(C_bR)\). Thus
\[
 \boxed{\displaystyle
        \sum_{\substack{j:R_j\ge R^\zeta\\
                   \tau_{r'}(P_j)\ge c_1R_j\ln R_j}}
                  \mu_j\ \ge c_2>0.}
 \tag{4}
\]
These cells are those of a fixed multiplicative partition, not query-selected or threshold-adjusted angular patches. Each has a locally expensive threshold at the *same absolute depth* \(r'\) (up to the constant factor). Hence a long window of full-price thresholds in a one-axis-lacunary stock must already be supported by substantial mass of genuinely expensive and sufficiently large local angular cells. It cannot be generated merely by using increasingly long angular coordinate precision in many otherwise simple small cells.

This is a quantitative cross-scale constraint and the global bound (2) solves the C3 divergence question for these diffuse-angular subclasses without a bit budget. It does not exclude a stock with most mass in one highly intricate angular cell; refining cells adaptively around their own moving origins is a distinct unsolved step.

## Reproduction

The independent replay checks four actual signed-power cylinder stocks with only the axial levels lacunary: correlated tight angular clusters with repeated axial levels (40 labels), a scrambled dense-angle matching (30 labels), a wholly concentrated angular cell with extremely fine spacing (30 labels), and four widely separated angle clusters at dramatically different numerical precision (16 labels). Angular separations within clusters are allowed far below the axial ratio. True ball powers computed from the literal center, squared radius, and rational stereographic coordinates agree exactly with the power decomposition after clearing positive denominators, in 42,984 checks.

The code derives the exceptional multiplicative cells directly from comparable-term values (any encountered comparable band is contained in at most three occupied cells of the fixed partition). It verifies complete hit assignment on 1,030 strict nonempty true queries (26,136 hits), 20,351 definite signs, 8,559 uncertain cases, 2,872 rank pieces and 16,201 literal contained incidences, and the common order with repeated axial levels. There are 2,994 actual local-cell hits and equally many local-piece containment checks, plus 3,198 tests of the local depth pigeonhole when the exceptional-cell mass is large. Finally 54,253 marked-piece pairs are compared against genuine original ball hits on their fixed ratio bins. They exhibit 12,042 private switches, with at most one switch per compared pair in the chosen controls. The bounded private alternation and the universal all-query localization are analytic consequences above, not inferred from the small replay stocks.

The general unrestricted cylinder C3 question and free three-dimensional C1 remain open.
