# C1/C3: variable digital-time span in the integrated separation estimate

This is a parameter refinement of the existing Chapter 12 integration proof, not an independent replacement for its geometric estimates. It gives a wider coordinate-precision range and records where the numerical time-span cost actually enters. All true clipping/containment conditions are as in the previously verified clipped-integrated fine-core supplement. Its key formulas are rederived for arbitrary variable time length \(D\), rather than silently replacing a fixed implicit \(O_C(L)\) by a growing constant.

Let \(L=\lceil\log_2(2N)\rceil\), \(J=\log_2(2L)\), and let \(\Delta_X,\Delta_Y\) be the two span-to-minimum-positive-gap ratios of the stock (one when there is only one distinct coordinate). Define the digital length scale
\[
       D_0=1+\left\lceil\log_2(2+\ln\max\{1,\Delta_X,\Delta_Y\})\right\rceil,
       \qquad D=\max\{L,D_0\}.
\]
Dimension/degree constants may multiply this \(D\). Suppose for a fixed \(\sigma\), \(0\le\sigma<1/10\), that \(D=O(LJ^\sigma)\). The candidate quantitative improvement is
\[
 \boxed{\displaystyle
    \sum_{r=1}^N\tau_r(P)=O_{b,C_0,\sigma,\beta}(N L^2/J^\beta),
          \qquad 0<\beta<(1/10-\sigma)/3.}              \tag{1}
\]
The family is the same bounded-degree clipped polynomial-sum or bounded-positive-denominator rational-sum family as in the monograph. Coordinates and actual supplied clip endpoints remain unrestricted except for the stated stock digital length. At \(\sigma=0\) this parameter choice would give any exponent less than \(1/30\), instead of the original \(1/64\). The improvement concerns only the explicitly audited parameter balances of the same argument. For \(\sigma>0\) it allows \(\ln\Delta\) growing as \(\exp(O(LJ^\sigma))\), rather than bounded by one fixed power of \(N\).

The previously verified precision-free genuinely near-rich theorem then extends (1) under this same digital length bound on **just one original axis**, with the other axis arbitrarily spaced, by the prior far compression. In the double-arbitrary-precision local far-band theorem, the band tolerance can similarly be enlarged to \(\ln U\le\exp(O(LJ^\sigma))\). No claim is made for arbitrary-precision far traces without such concentration, or for unrestricted three-dimensional geometry.

This refinement is submitted for independent review against the parent theorem. The point of the note is the full dependence on \(D\) and the separate choice of smoothing parameters.

## 1. The variable-length nested-partition comparison

Use the abstract comparison lemma of Chapter 12: for a stock group of \(n_0\) labels the time indices range over integers \(0\le t\le D\); the functions \(F_p(i,j)\in[0,L]\) are nondecreasing in \(i\), nonincreasing in \(j\), have second-variable variation at most \(|j-j'|+O(J)\), and satisfy the approximate four-corner inequality
\[
 F_p(i,j)+F_p(i',j')\ge F_p(i',j)+F_p(i,j')-O(J)
 \quad(i\le i',\ j\le j').
\]
At the marked hit time \(t\) of a label, \(F_p(t,t)=\lambda+O(K)\), with \(\lambda=\log_2(N/r)\) and the original \(K=L^{1/4}\) (rounded to an integer if necessary). For hits \(p,q\) of the same query at \(s\le t\), the common-prefix equality \(F_p(k,t)=F_q(k,t)\) holds for \(k\le s\). The uniform time-window covering estimate used in main requires that a window of \(h\) consecutive times have constantly many ordered pieces of total occurrence at most \(N L^{O(1)}2^{O(h)}\); this estimate remains the same when \(D\) is a larger polynomial in \(L\).

Assume now \(L\le D\le O(LJ^\sigma)\). Choose a separate smoothing exponent \(\mu\) with
\[
             \sigma<\mu<1/10,\qquad
             M=J^\mu,\quad \theta=M^{-1},\quad \delta=\theta^3.
\]
We prove that the cost of the abstract comparison has the general form
\[
                      \sum_{r\ \mathrm{dyadic}} rT_r
                                =O(n_0 D L/M),           \tag{2}
\]
where a common \(L,J,K,\lambda\) is used across groups and \(T_r\) covers the depth band \([r,2r)\). This replaces the original statement \(O(n_0L^2/J^{1/16})\). The distinction is important: the number of numerical steps increases, but the number of integer threshold logarithms is still \(O(L)\).

### 1a. Cap loss

As in main cap the first slope by
\[
                  G_p(i,j)=\min_{0\le k\le i}
                                    \{F_p(k,j)+M(i-k)\}.
\]
The monotonicity, second-variable variation, approximate four-corner inequality, common-prefix equality and first capped slope bound are unchanged. The preservation argument chooses the two optimizing indices in their given order (or interchanges them when reversed), and uses the same four-corner error; it does not depend on \(D\).

At a hit time \(t\) with \(G_p(t,t)<\lambda-C K\) for a sufficiently large absolute \(C\), choose a minimizing \(k\) and write \(b'=t-k>0\). The value span gives \(Mb'\le L+O(K)\). For any earlier hit \(s\le k\), common-prefix equality and the second-variable variation imply
\[
        G_p(t,t)\ge \lambda-O(K)-(t-s)+Mb',
\]
so \(t-s>Mb'+K\) after choosing \(C\) sufficiently large. If there is no prior hit at or before \(k\), this loss is within \(O(L/M)\) of the first hit. Otherwise let the last such hit be \(s\) and the next hit be \(s'\), with gap \(g=s'-s\). Then \(s'>k\), \(t\ge s'\), and
\[
          g>(M-1)b'+K,\qquad t-s'\le b'<g/(M-1).
\]
Charge it to a window of length \(1+\lceil g/(M-1)\rceil\) from \(s'\). The sum of all such gaps is now at most \(D\), not \(L\). The number with \(g>K\) is at most \(D/K\). Thus total window lengths plus the per-window overhead \(J\) are
\[
            O\big(L/M+D/M+D J/K+J\big)=O(D/M)
\]
because \(K=L^{1/4}\gg MJ\) and \(D\ge L\). If this cap-loss family carries a fixed fraction of query marks, the uniform window estimate gives a net of \(O(n_0D/(rM))\), with the same group prefactor as main.

### 1b. Dyadic smoothing on time length \(D\)

For the remaining marks \(G_p(t,t)=\lambda+O(K)\). Extend the time interval by endpoint clamping to length a power of two between \(D\) and \(2D\). For an interval \(I=[a,b]\) write exactly as in the monograph
\[
 U_I=G(a,a)-G(a,b),\quad V_I=G(b,b)-G(a,b),\qquad
 u_I=U_I/|I|,\quad v_I=V_I/|I|.
\]
The second-variable variation gives \(U_I\le |I|+O(J)\); first capped slope gives \(V_I\le M|I|\). By the approximate four-corner inequality, for two consecutive subintervals either increment has sum at most the original interval's increment plus \(O(J)\).

For a uniformly chosen site and time, let \(z_i\) denote either of these slopes on its level-\(i\) dyadic time interval. Until depth \(\lfloor(3/4)\log_2 D\rfloor\) the interval lengths are at least a constant times \(D^{1/4}\gg J\), hence \(0\le z_i\le O(M)\). The conditional deficit \(d_i=z_i-\mathbb E_i z_{i+1}\) is at least \(-O(J2^i/D)\). Its signed expectation telescopes, and the sum of the negative error bound over these depths is \(O(JD^{-1/4})=o(1)\), hence \(\sum_i\mathbb E|d_i|=O(M)\). Expanding the square and telescoping second moments gives, for both slope fields,
\[
                           \sum_i\mathbb E(z_{i+1}-z_i)^2=O(M^2).
                                                        \tag{3}
\]
This uses \(D\) in the denominator of the dyadic error, rather than the value span \(L\).

Take \(k=\lceil\log_2(M/\delta)\rceil=O(\log J)\). The level interval between \(\frac14\log_2 D\) and \(\frac12\log_2 D\) has \(\Theta(J)\) levels because \(L\le D=O(LJ^\sigma)\). The depth-\(k\) changes have average squared expectation \(O(k^2M^2/J)\) at some common level for both fields, by (3) and Cauchy--Schwarz exactly as in main. Write \(B\) for its interval length; \(B\) is between constants times \(D^{1/2}\) and \(D^{3/4}\).

This gives good site-interval pairs on which each of the two sums of \(|D'|\) times the absolute difference of depth-\(k\) subinterval slopes from the containing slope is at most \(\delta B\). The bad fraction is
\[
                           O(k^2 M^2/(J\delta^2))
                                     =O(k^2M^8/J).
                                                        \tag{4}
\]
For good pairs the same approximate additivity proof gives uniformly for \(s,t\in I\)
\[
       U_{[s,t]}=u_I(t-s)+O(\delta B),\qquad
       V_{[s,t]}=v_I(t-s)+O(\delta B).
                                                        \tag{5}
\]
Indeed full depth-\(k\) subintervals account for all but two endpoints, where lengths are at most \(O(\delta B/M)\); the total four-corner error is \(O(2^k J)=o(\delta B)\). A lower estimate follows by summing contained subintervals. Subtracting the analogous complementary estimate from the enclosing interval and applying the same approximate additivity gives the reverse estimate. All inequalities are uniform since \(B\ge c\sqrt D\ge c\sqrt L\) and all \(M,\theta^{-1},\delta^{-1}\) are fixed powers of \(J\).

For each threshold \(\lambda\) discard sites with a possible matching diagonal in a bad interval or an interval with \(|u_I-v_I|\le\theta\). The diagonal oscillation on a bad interval is \(O(MB)\); on a good balanced interval it is \(O(\theta B)\) by (5). Include the matching tolerance \(O(K)\), which is \(o(\theta B)\). There are \(O(D/B)\) time intervals per site and only \(O(L)\) threshold logarithms overall. Summing the possible matching integer threshold logs over all these exceptional site-interval pairs gives
\[
          O\big(n_0D(M\cdot k^2M^8/J+\theta)\big)
                   =O(n_0 D\theta),                     \tag{6}
\]
because the necessary smoothing-parameter condition is
\[
                 k^2 M^9/J=o(\theta)
       \quad\Longleftrightarrow\quad
                 k^2 M^{10}/J=o(1),
\]
which holds for every fixed \(\mu<1/10\). Notice that (6) contains \(D\) rather than \(L\). Sampling from the exceptional site sets at rate \(\min(1,C L/r)\) covers all queries carrying a fixed fraction of depth there; polynomial original trace count uses \(L=\log N\), not the number of time steps. Hence their cumulative dyadic-band cost is \(O(n_0 D L\theta)\).

For the remaining hits, group by their good interval and the \(u_I\)-bin of width \(\theta/4\). Since \(U_I\le |I|+O(J)\), there are \(O(1/\theta)\) such bins (no extraneous factor \(M\)). For two hits in a common bin at \(s\le t\), use common-prefix equality to cancel their shared \(G(s,t)\) term, yielding
\[
                         U^p_{[s,t]}-V^q_{[s,t]}=O(K).
\]
The binwidth and unbalanced condition give \(|u_I^p-v_I^q|>3\theta/4\). By (5) these times differ by only \(O((\delta B+K)/\theta)=O(\theta^2 B)\). A query with a fixed fraction of its depth in these good hits has one interval/bin carrying at least \(\Omega(r B\theta/D)\) of them. The corresponding window length has \(h+J=O(\theta^2B)\). The uniform window estimate with \(w=\Omega(r/(D\theta))\) hits all such queries at cost \(O(n_0D\theta/r)\) on this band. Summing over the \(O(L)\) dyadic depth bands gives the remaining \(O(n_0 D L\theta)\). With the cap-loss cost, this proves (2).

Every step in this abstract calculation distinguished the **time length \(D\)** from the **population logarithm and threshold count \(L\)**. No new geometric assumption was inserted.

## 2. Auditing the geometric integration with the variable digital length

We now track the use of \(D\) in the rest of the main proof, rather than supposing its original constants for \(\ln\Delta\le N^C\) are uniform when \(C\) increases. All domain-sensitive steps use the main actual cutoffs and the separately recorded clipped fine-core estimate.

Choose
\[
                         \eta=J^{-\beta},\qquad
                         P=\lceil \eta L\rceil,\qquad K=L^{1/4}
\]
where \(\beta>0\) is fixed and later required to satisfy \(3\beta\le\mu-\sigma\). The normalized increments, degree-dependent corner rectangles, sample origins and dominant powers in the main proof are unaffected by the changed parameters. For a retained origin and monomial power, \(H_*=-\nu\log_2(X-o)\), \(A=-\nu\log_2(v-o)\); a sample-origin coordinate difference and the actual stock span bound imply \(H_*-A\le O_b(\ln\Delta_X)\), while the main corner gap bounds it below by a fixed positive constant. Thus the number of possible integer dyadic step indices \(i=\lfloor\log_2(H_*-A)\rfloor\) lies in an interval of length \(O_b(D)\), after a bounded shift of its lower endpoint. The symmetric direction uses the corresponding Y span. No variable assumption on the query root precision is introduced; actual intervals can first be intersected with the stock coordinate span without changing a trace.

Here are the remaining occurrences of digital time or related parameters in the main calculation.

* The rank tree fanout \(2^P\) has \(O(L/P+1)=O(1/\eta)\) levels. Prefix groups have \(O(N2^P/\eta)\) occurrences and fixed-origin child groups total \(O(N/\eta)\). These are rank—not digital-time—counts. The window of \(h\) consecutive time steps now has \(O_b(D\,2^{2h+8})\) candidate horizontal strings per label rather than \(O(L2^{2h+8})\). Since \(D=O(LJ^\sigma)\), these are still \(L^{O(1)}2^{O(h)}\) occurrences in the uniform window estimate. The bounded initial/branch-endpoint cases and finite cutoff intersections are unaffected.
* The boundary marks use at most \(O(L/K+1)\) large root-population-loss scales per query and \(O(2^K L)\) useful site-loss scales per label; these are population telescoping bounds. Indeed the precision-free boundary grouping proof already verifies this independently. They contribute the same \(O((N/r)(K+J+LJ/K))\) covering cost without any factor \(D\).
* For early interior marks, the population class \(m_*=2^{jP}\) still has \(O(L/P+1)\) possibilities, the nested comparison \(D_i\) contains \(B_{i+9}\) still makes the intermediate transition step count constant, and minimal cells of count at least \(m_*\) still give \(2^P\) possibilities. These, and the early contained three-coordinate tests, have no digital-length multiplicity beyond the already handled polynomial factor. They cost the same \(O((N/r)(P+J))\).
* In the late groups the first low-population cell \(U\) is still uniquely determined by the label and its population class. The stock occurrence total is \(O(N/\eta^2)\), independent of \(D\). The coarse-to-fine log population losses on a query or site path telescope over a bounded number of residues in the step index, so each site still has a total \(O(L/K)\) large-loss steps, not \(O(D/K)\). The special minimizer groups, their loss-size classes, and their integrated bound \(O(n_0 L^2J^2/K)\) are unchanged; the loss sizes themselves are bounded by the population log \(L\).
* The approximate four-corner and horizontal variation counting exceptions use absolute polynomial tail cutoffs such as \(L^{-10}\), with the union over the possible tuples of time indices. There are now \(O(D^4)\) such choices rather than \(O(L^4)\). Because \(D=O(LJ^\sigma)\), \(D^4/L^{10}=O(L^{-6}J^{4\sigma})=O(L^{-5})\); the stated negligible population fraction and logarithmic \(O(J)\) error continue to hold. Horizontal finer-level descendant counts are exactly the same as functions of their step difference; only the number of possible choices increased.
* Discarding very small coarse/fine fractions or ranks has total occurrence \(O(n_0D2^{-K})\), instead of \(O(n_0 L2^{-K})\), over the time steps. Sampling these exceptional labels at the original polynomial-trace-count rate costs negligibly even when summed over all \(O(L)\) bands. The physical fine-cell lower witness, including its explicit actual-cutoff guard previously checked in the supplement, is unchanged. The only additional change in the late regular diagonal matching is to ignore times with fewer than \(c' r/D\) hits, rather than \(c' r/L\), losing only a fixed small fraction of depth over all \(O(D)\) times. Any logarithmic error from this change is \(O(\log D)=O(J)=o(K)\), so the same diagonal tolerance \(F_p(t,t)=\lambda+O(K)\) and the same matching hypotheses hold.
* Apply the variable-length comparison (2) in each active group of size \(n_0\), with its original \(L,J,K,\lambda\) and prefactor \(n_0\). Since their total size is \(O(N/\eta^2)\), the cumulative cost of this step is \(O(N D L/(\eta^2 M))\).

These are the actual digital-time occurrences in the text of `12-separation.tex`: the critical smoothing step distinguishes the increased time span from the unchanged data-population logarithms; elsewhere the digital count either appears inside a polynomial occurrence factor or in negligible exception counts. Combining the previous terms as in the main dyadic-band integration gives
\[
 \sum_{r=1}^{N}\tau_r(P)
   =O_{b,C_0}\left(
      NL(P+J+K+LJ/K)
      +\frac{NL^2J^2}{\eta^2 K}
      +\frac{NDL}{\eta^2 M}
      +o(NL) \right).
                                                        \tag{9}
\]
The final negligible terms can, for example, be bounded by \(O(N\eta^{-2} L^2 D 2^{-K}+N\eta^{-2}L^2 L^{-5})\) using the larger digital span and summing every dyadic band, which are \(o(NL)\). A separate finite constant of proportionality between geometric time range and \(D\) is harmless. The passage from bands to all integer thresholds is the one in main: a band's net contributes to at most \(2r\) thresholds for band \([r,2r)\).

Now \(P=\lceil \eta L\rceil\) gives the first dominant term \(NL^2/J^\beta\); \(K=L^{1/4}\) dominates all fixed powers of \(J\), making the special-loss term and the other early terms smaller. The last main term is
\[
                         O(NL^2 J^{\sigma+2\beta-\mu}).
\]
If \(3\beta\le\mu-\sigma\), this is at most \(O(NL^2/J^\beta)\). For every \(0<\beta<(1/10-\sigma)/3\) one may choose \(\mu\) with \(\sigma+3\beta<\mu<1/10\), proving (1). This does not depend on claiming any of the old fixed-\(C\) implicit constants uniform; the growth in the two-axis digital span was kept through the comparison proof.

## 3. One-axis consequence and local-band consequence

If only the first coordinate satisfies \(\ln\Delta_X\le\exp(O(LJ^\sigma))\), use the earlier far theorem with its actual value width-spread cap \(U_f=C_0(1+2\Delta_X)^b\) and the same fixed gap map on the other stock coordinate. Its compressed logarithmic span obeys
\[
                   \ln\Delta_{Y'}=O(N(\ln N+\ln U_f)),
\]
so the new digital length of this compressed stock is \(O(L+\log_2(2+\ln\Delta_X))=O(L J^\sigma)\) on both axes, even though the other original coordinate had no precision bound. The far contained polynomial/rational subtraces therefore fit (1); the already proved precision-free near theorem contributes only \(O(NL^{3/2}\sqrt J)\). This gives the same (1) for the full original separable family with one-axis digital length controlled. The roles may be exchanged.

Similarly the two-axis arbitrary-precision local far-distance-band theorem uses \(\ln\Delta'_{\rm compressed}=O(N(\ln N+b\ln U))\). Thus its bound holds with \(J^\beta\) instead of \(J^{1/64}\) when the allowed local root-distance band cap obeys \(\ln U\le\exp(O(L J^\sigma))\). Its depth-fraction loss remains \(1/\eta_{\rm band}\) from the separate threshold rescaling; do not confuse this marking fraction with the integration parameter \(\eta=J^{-\beta}\) in (9). In particular one may take \(\eta_{\rm band}=J^{-\beta/2}\) times a fixed constant and still get a strict integrated low-family saving, with the corresponding root-distance dispersion necessary condition.

Both consequences retain the prior limitations: one-axis controlled geometry or distance-concentrated far witnesses, not a universal two-axis arbitrary-precision statement and not arbitrary free 3D balls.

## 4. Synthetic exact digital-time replay

The accompanying `replay.js` checks the changed abstract time algebra on nine synthetic nested additive-partition profiles with value spans \(L=128,256,512\) and actual time length \(D=L,3L,6L\), with end clamping to a power of two. The profiles have sparse first-coordinate population-scale jumps and second-coordinate monotone 1-Lipschitz increments. It uses exact integer cap minimizers and verifies all gap-charging inequalities, including initial-window charges, and sums charged lengths with the correct actual \(D\). A second additive profile with delayed jumps verifies common-prefix equality, preservation under the cap, and exact common-term cancellation. Dyadic slopes are exactly representable binary fractions, and the subinterval error and energy identities are checked directly. The nine banks include 869 matching-threshold families with 44,845 matching times; 1,452 cap-loss times yield 1,115 gap and 337 initial-window checks, 233 distinct window charges, and 8,960 capped states. There are 863 common-prefix cancellation cases, 1,134 exact dyadic slope checks, 18 telescoping energy checks, and 4,896 subinterval comparisons, including 3,672 balanced and 1,224 unbalanced cases.

This is a stress test of the **varying-time algebra**, not a new lower/upper physical ball construction. The geometric containment and actual domain controls supporting (9) are the previously frozen physical boundary replay and clipped fine-core replay. The proof above records why their actual-domain logic does not change under the new parameters; the independent verification still needs to check the asserted complete digital-time bookkeeping rather than infer the new exponent solely from these synthetic banks.
