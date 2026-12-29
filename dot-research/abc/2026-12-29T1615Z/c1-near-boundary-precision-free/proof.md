# C1/C3: precision-free near-cancellation net and the one-axis integrated consequence

## Statement, status and dependencies

Let a finite labeled stock \(P\) have \(N\) points in two real coordinate orders, with arbitrary repeated coordinates. The ranges are actual clipped tests
\[
                         f(X)+g(Y)<0
                 \quad\hbox{on a supplied interval product},
\]
where the univariate functions are polynomials of fixed degree at most \(b\), or bounded-degree rational functions whose denominators on the fixed coordinate charts are in \([1,C_0]\) after separate positive constant rescalings. A range trace means the entire original accepted set of labels (not the marked component); all coverings below hit these original traces. The family has polynomially many original traces by clearing positive denominators, using fixed-degree polynomial linear lifting, and adding the two interval restrictions.

Use the elementary/far decomposition (including its constants, nearest axial rows, angular factor intervals and arbitrary additive constant shifts between the summands) from `c3_far_integral_no_lacunarity`. Fix a sufficiently small \(\delta_*>0\), depending only on the fixed format. A genuinely near-rich trace is one with **no** witness of the same trace in this format for which at least a \(\delta_*\) fraction of its true labels are elementary or far in that decomposition. In particular all additive shifts of its chosen representation qualify as witnesses. The near-rich criterion is on the full original trace, not just a chosen clipped fragment. At an original axis swap or reflection one still measures far/elementary in the original coordinates; below the conversion of relative magnitude is verified in both directions.

Write \(L=\lceil\log_2(2N)\rceil\) and \(J=1+\log_2(2L)\). We claim the following precision-free estimate:
\[
 \boxed{\displaystyle
   \tau(\hbox{genuinely near-rich traces of size at least }r,P)
       = O_{b,C_0}\left(\frac Nr \sqrt{LJ}\right).}
                                                        \tag{1}
\]
No numerical coordinate spread hypothesis is needed in (1). In particular, this is not a claim that general right-triangle or general separable ranges have a sublogarithmic net for every threshold. The far-rich family may still be individually hard, as the prior physical full-log controls show.

Combining (1) with the previously frozen far integrated result and its explicit clipped-integrated fine-core supplement, if **either one** coordinate satisfies a polynomial logarithmic span-to-gap bound, then
\[
 \boxed{\displaystyle
    \frac1N\sum_{r=1}^N \tau_r(P)
       =O_{b,C_0,C}\left(\frac{L^2}{J^{1/64}}\right).}
                                                        \tag{2}
\]
Here bounded-degree separable tests (and, by substitution, physical balls on a circular cylinder chart) are the range family; the other coordinate can have arbitrary numerical precision and spread. No multiplicative lacunarity is assumed. This closes the previously separated one-axis far/near integrated issue in this subclass, conditional only on the main theorem and its previously justified clipped extension. It does **not** settle free three-dimensional C1, or arbitrary-precision two-coordinate far-rich separable tests.

The key is to use only the **boundary** part of the monograph's rank-origin proof for genuinely near-rich traces. That part does not need a bound on the number of numerical time scales: its large vertical losses cost \(O(L/K)\) events by counting labels, and small losses generate at most \(O(2^K L)\) occurrences per site, independently of any coordinate bit length. We preserve the corner-rectangle split of main to make the horizontal windows genuinely contained in the actual X cutoff. The late-interior four-corner comparison, which needs the numerical time-scale bound, is not invoked for the near family.

This note is a proof submission for independent root review. It relies on the grouped ordered and tree packing estimates of main Chapter 12 (the initial grouping estimates of `12-separation.tex`) and on the prior far integral proof. The replay is an exact physical boundary and cutoff stress control, not a replacement for the analytic packing theorem.

## 1. Origin and clipping, retaining the real corner gap

Fix an original trace of depth \(n\ge r\). Split the two summands into their bounded numbers of monotonicity intervals and take their products, with the supplied actual domain restrictions. Constants and single-coordinate pieces are elementary and can be covered by rectangle or row/column interval nets. Reflect either axis as needed so a nontrivial component has \(f\) strictly decreasing and \(g\) strictly increasing. Root or monotonicity equality edges can similarly be treated as row or column univariate intervals. We work with the closed hulls of the remaining component intervals, retaining all actual endpoint acceptance flags in the tests. Each query has only boundedly many such components and flags.

Let the current component have most easily accepted corner \((v,c)\). If \(\rho=-f(v)-g(c)\le0\), no strict hit remains. Otherwise set
\[
                    U(X)=f(X)-f(v), \qquad
                    V(Y)=g(Y)-g(c).
\]
Trim the left endpoint and upper angular endpoint to \(U\le\rho,\ V\le\rho\); these are actual necessary conditions for hits, up to equality edges already separated. Write the resulting non-degenerate closed hull as \([u,v]\times[c,d]\). Thus \(U,V\) are nonnegative and bounded by \(\rho\) there. In particular \(f(X)+g(c)\le0\) for \(X\in[u,v]\).

The normalized functions \(U/\rho\) and \(V/\rho\) on their unit-rescaled intervals have a uniform derivative bound \(C_b\) (depending also on \(C_0\) in the rational case). For a polynomial this follows directly by interpolation of its bounded values at a fixed degree-dependent set of unit nodes. For a rational function the positive bounded denominator and bounded quotient give a uniformly bounded numerator on that interval; interpolating numerator and denominator and using the quotient rule gives the same bound. Therefore a fixed \(\delta_b>0\) gives a contained corner rectangle
\[
  v-X\le\delta_b(v-u),\qquad Y-c\le\delta_b(d-c)
\]
in the actual clipped domain, with \(U+V<\rho\). If necessary take open or half-open sides to enforce original flags. The standard strong rectangle net covers these rectangles at \(O((N/r)J)\) when they carry a fixed fraction of depth.

Each remaining hit belongs to one of two classes:
\[
      X\le v-\delta_b(v-u)
               \quad\hbox{or}\quad
      Y\ge c+\delta_b(d-c).
                                                        \tag{3}
\]
For the second class use the coordinate change \(X'=-Y,\ Y'=-X\), which again has a decreasing first and increasing second summand. Its retained condition becomes exactly the first kind in the primed coordinates. Hence we may work in the finitely many reflected/swapped coordinate charts with the first kind in (3). Write \(w=v-\delta_b(v-u)\). It is important that we did not replace \(w\) by \(v\).

Build a balanced binary tree on the **distinct** axial sample coordinates, with each occurrence at a coordinate carried along its ancestors. The depth is \(O(L)\) and each label occurs in \(O(L)\) groups. For a query's trimmed axial interval \([u,w]\), if there is only one distinct coordinate its hits are an elementary row. Otherwise use the smallest dyadic rank node containing the first and last distinct coordinates of the stock in this interval. Its two children each meet \([u,w]\). All labels in the left child satisfy \(X\le w\le v\) because there is a larger accepted coordinate in the right child. On the left child the query picks, at each \(Y\) in its actual angular interval, a horizontal suffix in the complete rank order (the lower cutoff \(u\) just maximizes the suffix endpoint). Ordering by \(Y\) gives bounded private alternations: inside the common angular interval, compared algebraic horizontal endpoints cross only a fixed number of times, and outside it the private marks occur only at interval ends. Endpoint flags, finite bounded-degree discontinuities from clipping and coincident branches are handled by the same finite branch partition as in main. This is the grouped horizontal-suffix estimate. Over all possible left children and charts its total group occurrence is \(O(NL)\), so a constant fraction of \(n\) in such a part is covered at \(O((N/r)J)\).

If instead the right child supplies the required fraction, let \(o\) be its minimum sample axial coordinate. The left child meets \([u,w]\), so
\[
                                  u\le o\le w.
\]
This is a fixed sample origin for this child, independent of the query except for the child choice. The right-child stock may include labels beyond \(v\); we will not ignore this cutoff. The label row \(X=o\) is elementary. Because \(f(o)+g(c)\le0\), either the entire angular interval is accepted at \(o\) (apart from a possible equality endpoint), or there is a root \(s\in[c,d]\) with \(f(o)+g(s)=0\). In the first case the accepted portion on this child is a rectangle. In the second case the portion \(Y\le s,\ X>o,\ X\le v\) in the actual angular interval is a contained rectangle; at \(Y=s\) strict decrease of \(f\) makes its inequality strict for \(X>o\). The possible equality coordinate lines can instead be paid separately. Both cases are covered by the same elementary estimates.

For the remaining marks define
\[
 t=X-o>0,\quad z=Y-s>0,\qquad
 G(t)=f(o)-f(o+t),\quad H(z)=g(s+z)-g(s).
\]
They satisfy the exact strict inequality
\[
                             0<H(z)<G(t).
                                                        \tag{4}
\]
Each of \(G,H\) increases strictly on the portions actually in the original component, starting at zero. We will only use their dominant monomial comparison at individual marks and do **not** require an inverse branch to exist on the entire right child or a dominant term to stay fixed across it. All actual angular and axial cutoffs remain in private comparisons.

## 2. Why genuine near-richness supplies the boundary relation after this origin shift

Apply the additive constant shift \(f\mapsto f-f(o),\ g\mapsto g+f(o)=g-g(s)\), in the current chart, then translate it back to the original coordinate representation if this chart swapped/reflected axes. It is an allowed witness of exactly the same original trace. At the marks (4) its two terms have opposite signs and magnitudes \(G,H\).

Let \(\alpha,\beta,D_1\) be the fixed constants of the prior angular factorization bound (its equations (6) and the far safety threshold). At any mark where \(G/H>M\) for a sufficiently large format-dependent constant \(M\), that mark is elementary or far for the original constant-shifted witness. Indeed if its original axial term is negative, then the factorized far ratio satisfies
\[
          |f_{\rm shift}|/(B|Y-s_0|^e)\ge\alpha\, G/H>D_1.
\]
If this chart swapped the two summands, the original axial term is positive and the ratio instead satisfies
\[
           |f_{\rm shift}|/(B|Y-s_0|^e)\le\beta\, H/G<D_1^{-1}.
\]
Here \(s_0,e,B\) are those produced by the original angular factorization, not necessarily the chart root \(s\). If the mark is on a row or column removed in that decomposition it is elementary already. These inequalities use the actual magnitudes in the factorization and hold regardless of coordinate precision, reflection, or the angular nearest-root choice. Choose \(M>\max\{D_1/\alpha,\beta D_1\}\).

Since the trace is genuinely near-rich, the shifted witness has fewer than \(\delta_* n\) elementary-or-far marks on the entire original trace. At most that many of the selected marks in (4) have \(G/H>M\). Choosing \(\delta_*\) sufficiently small versus the fixed fractions retained in Section 1, we therefore keep a fixed positive fraction of \(n\) with
\[
                              G(t)/M\le H(z)<G(t).
                                                        \tag{5}
\]
The fixed-fraction accounting is legitimate: the finitely many monotonicity components, two directions of (3), the rank split into two children and the bounded elementary pieces in Section 1 are all constant choices independent of \(N\). If an elementary or cheap prefix part carries the selected constant fraction, we are already done; otherwise the remaining fraction is fixed and one can set \(\delta_*\) smaller than half of it.

Write the numerator coefficients of the rational increments \(G,H\) (or the polynomial coefficients) in the shifted variables as \(g_i,h_j\). Their constant coefficients vanish. Their denominators on the relevant segments stay bounded above and below by format-dependent constants. For any \(t>0\) in the actual increasing segment, interpolation of the bounded positive numerator at \(ut,\ 0\le u\le1\), gives \(|g_i|t^i\ll G(t)\) for every coefficient. Conversely \(G(t)\ll\max_i |g_i|t^i\). The same holds for \(H(z)\) by the identical argument in \(z\). No cancellation of positive values is assumed; the interpolation inequality bounds the coefficients individually. Choose a maximizing term for each mark in each increment. Because there are only boundedly many pairs, one fixed pair \(i,j\ge1\) carries a constant fraction of the original depth. On these chosen marks (5) gives
\[
            2^{-B_*}2^{\xi-H_*}\le z\le2^{B_*}2^{\xi-H_*},
       \quad
            H_*=-\nu\log_2 t,\quad
            \nu=i/j,\quad
            \xi=j^{-1}\log_2(|g_i|/|h_j|),
                                                        \tag{6}
\]
where \(B_*\) depends only on format and \(M\). Here \(H_*\) is a **fixed label coordinate** of the particular origin group for fixed \(\nu\); its numerical range can be arbitrary. The number \(\xi\) is fixed for the query and coefficient pair. Relation (6) is proved at the actual marked labels, even if the dominance pieces for different marks are disconnected; this suffices for the boundary grouping.

The actual retained first direction of (3) gives a uniform corner gap in \(H_*\). Put \(A=-\nu\log_2(v-o)\). Since \(v-u\ge v-o\),
\[
        t=X-o\le v-o-\delta_b(v-u)
                     \le (1-\delta_b)(v-o),
       \qquad
              H_*-A\ge c_\nu=-\nu\log_2(1-\delta_b)>0.
                                                        \tag{7}
\]
There is a uniform positive lower bound on \(c_\nu\) over the finite choices of \(\nu\). We use (7) only for constant-width horizontal windows, not to count the number of numerical scales.

## 3. Boundary grouping with no numerical span bound

Use the two nested ordinate dyadic grids of main, with at depth \(d\) endpoints \(2^{-d}\mathbb Z\) and \(2^{-d}(\mathbb Z+(-1)^d/3)\). For \(2^{-k-1}<z=Y-s\le2^{-k}\), at least one grid has a common cell of depth \(k-3\) containing the segment from \(s\) to \(Y\). In that grid the cells of depth \(k+3\) containing its endpoints are distinct, by length. Choose such a grid for each mark and divide by the two grid possibilities; one carries a constant fraction of whatever boundary marks remain. In equations below the population of a cell is the number of labels of the fixed origin-group stock in it, counted with multiplicity and irrespective of marking or actual query cutoff. Empty cells are allowed. A finite portion of these grids suffices for any finite trace representatives.

Choose an integer \(1\le K\le L\). Call a mark a large-loss mark if, along the path of the query root \(s\),
\[
                        n_s(k+3)<2^{-K}n_s(k-3).
                                                        \tag{8}
\]
For nonzero fine populations, the number of such integer \(k\)'s on one query path is \(O(1+L/K)\): split \(k\) into six residues modulo 6 and telescope the base-two population log losses. If the fine population is zero and the coarse one positive, the interval of six levels must straddle the first empty scale on that root path, giving at most six further such \(k\)'s. The same bound holds for the chosen grid even if the physical ordinate scale span is unbounded.

### 3a. Large-loss marks: actual-contained narrow horizontal windows

For each fixed root-path loss scale \(k\), relation (6) says that the large-loss marks have \(H_*\) in a fixed-width interval centered within a constant of \(\xi+k\); its length is \(O(B_*+1)\). Partition the real \(H_*\) axis of each origin group and fixed \(\nu\) into cells of a fixed positive width \(\omega<c_\nu/2\). Every label belongs to exactly one such cell (handle endpoints by half-open assignment), and a fixed-width interval meets \(O_{b,C_0}(1)\) cells. There is no numerical bound on how many cells exist; only nonempty cells count and their total population equals that of the origin group.

A horizontal cell containing a retained mark is fully inside the query's actual upper axial cutoff. Indeed every label in that cell has \(H_*'\ge H_*-\omega>A\) by (7), hence \(X'=o+t'<v\). All of its labels also have \(X'>o\ge u\), by construction of this fixed stock and exclusion of the origin row. This explicit containment is why we retained the main corner split instead of asserting that an arbitrary horizontal cell spanning a query cutoff works. The angular actual interval is still arbitrary. For each \(Y\) the accepted positions in this fixed cell are a horizontal suffix within that interval; thus ordering by \(Y\) gives the ordinary bounded private-alternation estimate just as for the left child in Section 1.

The \(O(1+L/K)\) root loss scales of a given query are covered by \(O_b(1+L/K)\) such fixed horizontal cells. If large-loss marks supply a fixed fraction of its depth, at least one cell supplies at least
\[
                           c r/(1+L/K)
\]
marks. Total occurrence over all horizontal cells, all origin children, index choices and coordinate charts is \(O_b(NL)\). Apply the ordinary ordered grouping estimate once at that absolute reduced mark threshold over this entire group list (not a union of separately paid per-cell or per-query nets). It hits all such original queries at cost
\[
                        O_b\left(\frac Nr (1+L/K)J\right).
                                                        \tag{9}
\]
If the reduced threshold drops below one, the whole-stock cap obeys the same bound. This argument neither uses nor needs the numerical dyadic time count \(O(L)\) of main's late interior proof.

### 3b. Small-loss marks: a joint ordered-root-path group

For a mark not satisfying (8), the root fine population is at least \(2^{-K}\) times its coarse population. Its fine cell is disjoint from the fine cell containing \(Y\). Consequently the site path of \(Y\) loses a fraction at least \(2^{-K}\) between depths \(k-3\) and \(k+3\):
\[
                 n_Y(k+3)\le(1-2^{-K})n_Y(k-3).
\]
These site populations are always positive on the site path. Splitting into six residues and telescoping negative logarithms again, a fixed label admits at most \(O(2^K L)\) such integers \(k\), regardless of the numerical precision of its ordinate. Consider these candidate scales for that label in the fixed origin group and fixed \(\nu\). By (6) each scale allows only \(O_b(1)\) possible integers \(\ell=\lfloor\xi\rfloor\), because \(k\) differs from \(H_*-\xi\) by a bounded constant.

For every such possible \(\ell\), put the label at all candidate grid root cells at depth
\[
                         d_*=\lfloor H_*\rfloor-\ell+C_*,
                                                        \tag{10}
\]
that lie a bounded number of cell lengths below \(Y\) and have their upper endpoint strictly below \(Y\). Here \(C_*\) is a sufficiently large fixed integer depending on \(B_*\). More explicitly the relation \(2^{-k-1}<Y-s\le2^{-k}\), together with (6), bounds \(k-(\lfloor H_*\rfloor-\ell)\) in a fixed interval. The depth in (10) is therefore finer than \(k+3\) by a fixed amount; the root cell containing any actual qualifying \(s\) lies strictly below \(Y\), with distance at most \(2^{O(B_*+C_*)}\) cell lengths. All such cells form a finite candidate list of constant size, including the actual cell. Thus the total number of positions per site per origin and constant chart/format indices is \(O_b(2^K L)\).

Group the resulting positions by their origin group, \(\nu\), grid and \(\ell\). In each group the vertical cells form a rooted tree (or a finite forest with an added empty common root). Within each node order its positions by increasing \(H_*\), with any consistent tie order. A query's small-loss marks belong to its one path of root cells containing \(s\), since it has one fixed \(\ell\).

We check the actual-cutoff common-initial-path condition explicitly. Consider two queries of this group, with roots \(s_1,s_2\), lower angular cutoffs \(c_1,c_2\), upper angular cutoffs \(d_1,d_2\), and actual axial upper cutoffs \(v_1,v_2\). A label in a shared root node lies strictly above the entire root cell, so it satisfies \(Y>s_1,s_2\) and hence \(Y\ge c_1,c_2\). Its own origin group has \(X>o\) and both queries have \(u_i\le o\), so neither varying lower axial cutoff can exclude it. Their only remaining axial cutoffs are \(X\le v_i\), which in \(H_*\) are suffix restrictions.

Crucially, the positions on common nodes are not just approximately ordered by \(H_*\): by (10) the node of depth \(d_*\) contains only values in
\[
                       [\,d_*+\ell-C_*,\ d_*+\ell-C_*+1\,).
\]
These intervals for increasing node depths are disjoint and increasing. Thus ordering along the shared path is exactly an order by increasing \(H_*\), or decreasing \(X\), including all nodes with arbitrary depth gaps. The intersection of the actual axial domains is one suffix of this order. Outside it, at most one query can mark a label, causing at most one additional private-type interval.

Within the common axial domain all shared-node labels lie above both lower angular cutoffs. For a fixed \(X\), each query's actual approved positions above these lower cutoffs form an initial angular interval, with a (possibly empty/full) upper endpoint given by its algebraic increasing boundary, **clamped at its actual angular upper cutoff \(d_i\)**. One may use endpoint flags in this interval, or split the finitely many equality edges as in main. The two horizontal slices are nested for any fixed \(X\) on the labels above both lower cutoffs. A private mark of one query requires its allowable upper angular interval to extend beyond the other's in that direction. These upper endpoints exchange order only a fixed bounded number of times as \(X\) varies: they are bounded-format algebraic branches, clamped by constants with boundedly many branch/domain pieces and flags. Common factors or coincident branches introduce no private switches except their bounded endpoints. This is the same finite branch-partition argument as main Chapter 12. It also applies when a mark lies above the other's supplied angular upper cutoff: the clamped endpoint accounts for that exact exclusion. We compare private membership against the entire original trace, so any original-trace acceptance outside a selected component can only remove private labels, never create a violation of this necessary interval comparison.

The common ordered path therefore has a uniformly bounded number of private-type alternations. Arbitrarily positioned actual \(v_i,d_i\) do not produce hidden rank witnesses outside the real domain. We used only strict separation of root cells below node labels, the exact relation (10) for common-path order, and the true interval restrictions.

Total positions over all origin groups and charts are \(O_b(N L^2 2^K)\) (each label occurs at \(O(L)\) distinct origin ancestors, and each such origin contributes its \(O(2^K L)\) scale positions). The grouped tree estimate in main now applies to all original queries carrying a fixed fraction of depth in these small-loss marks. It gives
\[
                                  O_b((N/r)(J+K)).
                                                        \tag{11}
\]
There is no dependence on a numerical logarithmic gap span of either axis.

## 4. Summation and scope

The original trace count is polynomial, so the ordered and tree grouping estimates apply to maximal representatives with pair intersection small relative to the marked threshold and then to the original entire trace family. All choices made above (monotonicity component, one direction of (3), origin child, dominant index pair, grid and large/small loss split) are either bounded multiplicity choices of one fixed-fraction set or incorporated in the group occurrence accounting. Witness roots, cutoffs, coefficient ratios and integer grid offsets can vary across traces; they need not be preselected.

Combine the elementary/grouped prefix costs \(O_b((N/r)J)\), (9) and (11). For the genuinely near-rich family the result is
\[
                 O_{b,C_0}\left(\frac Nr [J+K+(1+L/K)J]\right).
\]
Taking \(K=\lceil\sqrt{LJ}\rceil\), clamped to \([1,L]\), proves (1). This is a per-threshold bound, so summing over all \(r\) gives \(O(NL^{3/2}\sqrt J)\).

If one original coordinate has logarithmic span-to-minimum-positive-gap at most \(N^C\), designate it as the first coordinate in the previous far theorem. Its integrated estimate applies to the complementary elementary/far-rich family at this same sufficiently small fixed \(\delta_*\), with no numerical assumption on the other coordinate. The present near theorem is symmetric in which coordinate has controlled span; the possible swapped boundary origin representations were explicitly translated back to that original far classification in Section 2. By adding the far and genuinely near hitting sets at every threshold, the accumulated cost is
\[
   O_{b,C_0,C}\left(\frac{NL^2}{J^{1/64}}+NL^{3/2}\sqrt J\right)
           =O_{b,C_0,C}(NL^2/J^{1/64}),
\]
which gives (2). For ranges with an originally supplied product clip the preceding far theorem uses the same exact transported intervals (intersect its bounded component intervals with the supplied ones); the separately recorded clipped-integrated fine-core proof validates the far conclusion for that range format. In particular the ordinary full separable tests require no such additional initial restriction.

Physical circular-cylinder balls are bounded-degree rational separable tests in a fixed stereographic angular chart with denominator bounded above and below; split the circle into at most a constant number of such charts. The result extends to a bounded union of charts where the given controlled-coordinate spread holds within each chart and each original heavy trace has the requisite fixed fraction in at least one chart. Nothing is claimed for unrestricted three-dimensional positions.

A useful C1 consequence in the stated subclass is that a single stock with the one-axis spread bound cannot have \(\tau_r\ge c(N/r)\ln(N/r)\) at every threshold of any fixed polynomial window \([N^\alpha,N^\beta]\), \(0<\alpha<\beta<1\), once \(N\) is large. Otherwise its integrated sum would be \(\Omega(NL^2)\). This does not rule out full-log price at selected thresholds, and it does not settle the free-three-dimensional all-scales question.

## 5. Exact physical controls and the clipping failure if (7) is omitted

The accompanying `replay.js` uses 623 labeled points on a literal unit circular cylinder. The first coordinate is dyadic with scales as fine as \(2^{-704}\), and the circular coordinate is the rational stereographic parametrization. Its sample-origin coordinate zero is included explicitly. For each of eight dyadic root locations, the script uses actual ball centers \((a,0,-1)\), with \(a=2(1-s^2)2^\ell\) for \(\ell=-2,-1\), radius squared \(a^2+2+4s/(1+s^2)\), and multiple distinct actual axial and angular cutoffs. Its separated power is exactly
\[
          X^2-2aX+\frac{4Y}{1+Y^2}-\frac{4s}{1+s^2}.
\]
The root \(s\) at the sample origin is exact. For the nonzero increments the dominant first-degree coefficients have exactly the prescribed ratio \(2^\ell\). The checks compare actual power and, on an independent subset, the literal three-dimensional squared distances, without floating roots or log approximations. Integer floors of minus logarithms and the horizontal cell boundaries of width \(1/4\) are evaluated by exact BigInt powers and comparisons.

The 128 queries yield 79,744 separated-power comparisons and 4,688 independently evaluated literal sphere powers. Their selected near marks satisfy the strict true cutoff restrictions, the guard \(X\le 3v/4\), and \(G/H\le32\); all 5,310 boundary width comparisons are exact. The two grids produce 290 large-loss and 5,020 small-loss marks (including 348 shifted-grid selections). Of the large losses, 268 have nonzero fine root population and 22 cross the first empty region. The script checks 256 whole root-path loss budgets across all generated scales, and 1,246 whole site-path loss budgets (maximum 44 scales for a site in these controls), not only the marks selected by the queries. It verifies 8,844 actual horizontal-cell label containments in the varying upper axial cutoffs, 91 shared-window suffix group comparisons, all 5,020 small-loss candidate-index and strictly-below-root-cell assignments, and 59,412 common-node actual angular lower domain comparisons. Among 32,232 private marks, 22,672 fail the other's actual X cutoff and 31,458 fail the other's actual angular upper cutoff (some fail both). There are 572 nonempty common-path pair comparisons, 552 with private marks at multiple distinct nodes, up to 16 nodes. Their shared-path private switch count remains bounded (maximum one in these particular physical banks), with exactly decreasing X along the shared path.

A separate exact two-label control at the end of the replay has both labels in one fixed horizontal \(H_*\)-cell, a variable axial cutoff between them, and a label on the interior side but closer to the cutoff than the corner guard permits. Its cell really includes a label outside the actual cutoff. Thus one cannot simply use arbitrary fixed horizontal windows without the corner gap (7). The proof uses that gap from the main corner split, not a discrete-grid endpoint approximation.

These tests do not validate a global algorithm implementation of the monograph's packing lemmas. They explicitly stress the new no-precision boundary grouping, real root population losses, the actual-cutoff logic, and literal geometric meaning of the near/far ratio.
