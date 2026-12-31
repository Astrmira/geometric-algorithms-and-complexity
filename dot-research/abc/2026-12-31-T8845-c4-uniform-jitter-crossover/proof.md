# Uniform one-spacing crossover for deterministic and iid-jitter circle palettes

The previous fixed-amplitude stochastic theorem separated \(\delta=1\) from fixed \(\delta>1\). Here the amplitude may vary with n, and we identify the actual crossover rates with uniform constants. All angles below are measured in units of the regular spacing (circle period n); actual turns are obtained by division by n. Stocks are distinct, \(n\ge4\), and each original point is bijectively assigned to anchor i with \(|X_i-i|\le\delta\) in its periodic lift. As before \(F,E,\nu\) are the fractional strict SPD pair palette, integer palette, and packing of disjoint true nonadjacent-pair doubled-axis windows. These are physical circles, not arbitrary interval inventories.

**Theorem 1 (uniform deterministic worst).** For any \(0\le\delta<1\), put \(\epsilon=1-\delta\). The worst possible values over all admissible stocks satisfy, with absolute two-sided constants valid uniformly in n and δ,
\[
 \sup_P F(P)\asymp\sup_P E(P)\asymp\sup_P\nu(P)
          \asymp n\min\{n,\ 1+\log(1/\epsilon)\}.         \tag{1}
\]
At \(\delta=1\) the worst is \(\Theta(n^2)\), also for any allowed \(\delta>1\). Thus an exponentially small residual distance to the one-spacing threshold can already permit the deterministic quadratic rate; the fixed-\(\delta\) linear asymptotics are not uniform as \(\delta\uparrow1\).

**Theorem 2 (uniform iid crossover).** Now sample independent uniform offsets \(\xi_i\in[-\delta_n,\delta_n]\) with \(\delta_n\) allowed to depend on n. For \(\delta_n=0\) use the regular stock. Write \(\log(1/0)=\infty\) in the expressions below.

- For every sequence \(0\le\delta_n\le1\), all three quantities are
\[
   \Theta\!\left(n\left[1+\min\left\{\log\frac1{1-\delta_n},
                                               \log n\right\}\right]\right)
   \tag{2}
\]
with probability tending to one and in expectation.
- For every sequence \(1\le\delta_n\le 11/10\), put \(\epsilon_n=\delta_n-1\). With probability tending to one and in expectation, all three are
\[
             \Theta\!\left(n\log n+n^{6/5}\epsilon_n^{6/5}\right).
                                                               \tag{3}
\]
Here too the implicit constants are absolute and uniform for the entire amplitude range. Consequently the supercritical power contribution first exceeds the critical logarithmic size at amplitudes of order
\[
                  \delta_n-1\ \asymp\
                      n^{-1/6}(\log n)^{5/6}.
\]
This is a rate comparison, not a claim about a limiting scaling distribution or its exact leading constant at the crossover. Fixed \(\delta>1\) outside \([1,11/10]\) was handled by the earlier theorem with a δ-dependent \(n^{6/5}\) constant.

For the random statements, distinctness holds almost surely and no physical sorting assumption on the original labels is made. We will explicitly use the earlier adjacent-swap lemma only when \(\delta\le1\), and otherwise reconstruct narrow cells from their actual sorted triples.

## 1. Physical bounds for narrow cells near one spacing

Recall the established exact circle model: the middle point of any three consecutive **actual sorted** circle points has open angular Voronoi interval bounded by their two midpoints. For a nonadjacent pair, the actual allowed doubled-axis window is the open sum modulo period n of its two true Voronoi intervals. It has width equal to the sum of their cell widths. Strict nonround SPD shapes of any fixed common aspect can realize exactly these directions for pair selection, and adjacent pairs are free. Thus disjoint real windows give packing lower bounds and genuine stabbing grids give upper bounds; \(\nu\le F\le E\).

For a distinct stock with \(\delta\le1\), any cell of width \(w<1/2\) uses a triple of actual positions with span \(2w<1\). Their original label lifts have integer span at most \(2\delta+2w<3\), so must be \(i-1,i,i+1\). The left original label is physically at or before i, and the right at or after i, even if the actual three labels were rearranged. Therefore the triple span contains i, and the true cell lies inside \([i-2w,i+2w]\). If either cell of a pair is not narrow, a uniform direction mesh of spacing less than \(1/2\) stabs its sum. Otherwise the pair window of width \(W<1\) lies within distance \(2W\) of integer anchor sum s. At each dyadic scale \(r\le W<2r\), a constant-size grid of spacing \(r/2\) near every integer residue s covers all those windows, since the entire allowed location is within \([s-4r,s+4r]\). Including wrap gives the deterministic bound
\[
               E(P)\le Cn(1+\log_+(1/w_{\min})),        \tag{4}
\]
where \(w_{\min}\) is the smallest actual Voronoi width in scaled units. By the adjacent-swap ordering lemma, for \(\delta\le1\) the original matching can be made cyclic-order-preserving with the same amplitude. Under that sorted labeling the true cell width is \(1+(\xi_{i+1}-\xi_{i-1})/2\ge1-\delta=\epsilon\). Hence (4), together with the trivial at most one direction per true pair bound \(E\le\binom n2\), proves the deterministic upper in (1).

In the slightly supercritical range \(\delta=1+\epsilon\le11/10\), use a fixed narrow cutoff \(w_0=1/10\). A real cell of width \(w<w_0\) still has its triple of original labels in an integer span \(2\delta+2w<3\); they are exactly \(i-1,i,i+1\). Their actual triple span now intersects \([i-\epsilon,i+\epsilon]\), since the left original label has position \(\le i+\epsilon\) and the right original label position \(\ge i-\epsilon\). Thus its real Voronoi cell lies inside
\[
                 [i-\epsilon-2w,\ i+\epsilon+2w].       \tag{5}
\]
The sum window of two such cells of total width W is within \(2\epsilon+2W\) of its integer residue sum s. Uniform coarse mesh covers all pairs having a cell of width at least \(w_0\). For remaining pairs of width \(W\ge h\) (with \(h\ll w_0\)), at every dyadic scale \(r\le W<2r\) use a grid at spacing \(r/2\) across \([s-2\epsilon-4r,s+2\epsilon+4r]\), extending slightly at the endpoints if needed. There are \(O(1+\epsilon/r)\) directions per residue. Sum over the scales down to h (round down to the closest dyadic scale at most h and more than h/2). If \(W_h\) counts actual cells narrower than h, all uncovered requests are among pairs of those cells. We obtain the uniform deterministic upper
\[
       E(P)\le C\{n[1+\log(1/h)+\epsilon/h]+W_h^2\}.
                                                               \tag{6}
\]
This inequality is sharper than a full-circle uniform mesh of spacing h when \(\epsilon\) is small: it retains the location constraints on all narrow physical cells, not only their counts.

## 2. Deterministic uniform lower by ordered geometric annuli

For a large stock, let \(m=\lfloor n/3\rfloor\), and use anchors \(a_i=3i+1\), \(0\le i<m\), in period n. The labels \(a_i-1,a_i,a_i+1\) form disjoint triples; keep leftover regular points as filler. Fix \(\alpha=3/2\), \(h_0=1/100\), and ratio \(R=16\). Assign a selected scale \(h_i\le h_0\) to each anchor and use real positions
\[
 L_i=a_i+(\alpha-2)h_i,\qquad C_i=a_i+\alpha h_i,\qquad
 R_i=a_i+(\alpha+2)h_i.
\]
For \(\epsilon=1-\delta>0\) sufficiently small, take every \(h_i\ge2\epsilon\). Their offsets from the assigned original labels are \(1-h_i/2,\ 3h_i/2,\ -1+7h_i/2\), all within \([-(1-\epsilon),1-\epsilon]\). Indeed the left upper bound requires \(h_i\ge2\epsilon\), the right lower requires only \(7h_i/2\ge\epsilon\), and all other bounds are immediate at these small scales and small \(\epsilon\). Groups stay disjoint in actual cyclic order, and the center's true Voronoi interval is \((a_i+h_i/2,a_i+5h_i/2)\). Filler points cannot change its immediate guard neighbors.

When \(\epsilon\le h_0/2\), choose
\[
    L=\min\{m,\ 1+\lfloor\log_R(h_0/(2\epsilon))\rfloor\}
\]
nonempty scale classes, with class \(\ell\) using \(h_\ell=h_0 R^{-\ell}\), \(0\le\ell<L\). Distribute the m anchors as evenly as possible among the classes, putting surplus anchors in the later classes (so the first \(\lfloor L/2\rfloor\) contain at most m/2 anchors). If \(L\ge2\), select one representative center from each of those first classes, and pair it with every center in the later half. These are actual nonadjacent center pairs, including at cyclic wrap. For a class-\(\ell\) representative, all partners have strictly smaller scale, so their true pair windows lie in a short positive annulus \((h_\ell/2,5h_\ell)\) relative to their integer anchor sum. For a fixed representative, the integer residues \(a_i+a_j\bmod n\) for distinct partners are distinct. Across different representatives the classes are different; at the same residue their annuli are disjoint because R=16>10. Across distinct residues all annuli are disjoint because their width and positive displacement are much less than one original spacing. Thus all the chosen \(\lfloor L/2\rfloor\cdot(m/2)\) requests give pairwise disjoint actual windows. This is \(\Omega(nL)\) with absolute constants for \(n\) and \(L\) large. It does not require the residue sums to cover every possible residue, nor any random class distribution.

If \(L<2\) or \(\epsilon\) is not sufficiently small, the universal packing \(\nu\ge\lfloor n/2\rfloor\) already supplies the required \(cn\) lower; in these cases \(1+\log(1/\epsilon)\) is bounded by an absolute constant. The displayed L is comparable, up to absolute constants and the additive base phase, to \(\min\{n,1+\log(1/\epsilon)\}\). This proves the matching lower in (1) for all large n; small \(n\ge4\) can be absorbed by absolute constants. At \(\epsilon=0\) take m geometric scales arbitrarily small, one center per class, giving \(\Omega(n^2)\) without coincident physical points. For \(\delta>1\) this same stock is allowed, so the deterministic quadratic worst-case extends. This proves Theorem 1.

## 3. Uniform stochastic crossover from below

Assume \(0\le\delta_n\le1\), write \(\epsilon=1-\delta_n\). When \(\delta_n\le1/2\) the earlier deterministic upper \(E\le n\) and universal lower \(\nu\ge\lfloor n/2\rfloor\) already give (2) uniformly, since \(1+\log(1/\epsilon)\) is then bounded. Otherwise the original offset density \(1/(2\delta_n)\) is bounded above and below by absolute positive constants. If two actual physical positions have circular distance \(<h<1\), their original cyclic label distance is at most two since \(\delta_n\le1\); there are just \(O(n)\) candidate pairs. Conditioning on either offset, the probability that the other actual position is that close is \(O(h)\), uniformly in \(\delta_n\). Thus if \(g_{\min}\) is the true minimum circular gap in scaled units,
\[
          \Pr(g_{\min}<h)\le C n h,\qquad 0<h<1 .
\]
We have \(w_{\min}\ge g_{\min}\) and deterministically \(w_{\min}\ge\epsilon\) by ordering. It follows by integration of the gap probability bound that \(\mathbb E\log_+(1/w_{\min})\le\log(Cn)+1\), and also \(w_{\min}\ge n^{-3}\) with probability \(1-O(n^{-2})\). Combining with (4) proves the desired upper in expectation and with probability tending to one, taking the minimum of the deterministic and random scale limits. This argument still works at \(\epsilon=0\).

For the lower use the same real critical three-point motif as in the fixed-\(\delta\) theorem. Choose scales \(h=h_0\,16^{-r}\) with \(h_0<1/100\), and retain those satisfying
\[
                          h\ge\max(10\epsilon,n^{-1/12}).
\]
For a selected center original label i, require the positions of \(i-1,i,i+1\) to satisfy
\[
 L\in[i-h/5,i-h/10],\quad
 C\in[i+h,i+11h/10],\quad
 R\in[i+3h,i+31h/10].
\]
Because \(h\ge10\epsilon\), every prescribed interval of offsets lies in the actual interval \([-(1-\epsilon),1-\epsilon]\) (for any retained scale), so the motif probability is uniformly \(\Theta(h^3)\). All farther labels cannot interfere with these three consecutive actual neighbors because \(\delta_n\le1\). Its center's true Voronoi cell is wholly in \((i+0.4h,i+2.1h)\) up to these harmless closed comparison endpoints, and the true sum window of any separated pair of such centers at a fixed scale has positive location inside \((s+0.7h,s+4.3h)\), at their integer residue sum s modulo n.

For each s and each retained scale, the independent matching bank of the earlier theorem (radius one) supplies \(c n\) disjoint opportunities; each success has probability at least \(c'h^6\), so failure is \(e^{-\Omega(n h^6)}\le e^{-\Omega(n^{1/2})}\), uniformly. With probability tending to one every such residue-scale bin has a true pair window. Geometric disjointness across scales and integer residues gives \(\Omega(n)\) times the number of retained scales in actual packing.

The number of retained scales plus one is at least a constant times \(1+\min\{\log(1/\epsilon),\log n\}\): this follows from
\(\log(h_0/\max(10\epsilon,n^{-1/12}))\ge\frac1{12}\min\{\log(1/\epsilon),\log n\}-O(1)\), truncating at zero and dividing by \(\log16\). If no scales are retained, or only a bounded number, the universal \(\nu\ge\lfloor n/2\rfloor\) supplies the base term. This gives the required probability and expectation lower in (2), uniformly for all amplitude sequences below or at the threshold. In particular no extreme-value assumption on a limiting amplitude was substituted for the actual bound on finite samples.

## 4. Supercritical stochastic upper with the freed phase width

Assume \(1\le\delta_n=1+\epsilon\le11/10\). For \(h<1/10\), every actual cell narrower than h yields a close physical three-point span \(<2h\). By (5) their original labels are three consecutive integers \(i-1,i,i+1\), and their physical span intersects \([i-\epsilon,i+\epsilon]\). Thus in particular the middle **original** label point \(X_i\) lies in \([i-\epsilon-2h,i+\epsilon+2h]\). Conditional on its offset in this interval, the other two independent positions each must be within circular distance \(2h\). Since uniform densities are bounded absolutely, the probability for this close triple of labels is
\[
                            O(h^2(\epsilon+h)).
\]
This retains the small freed coordinate phase width. A generic \(O(h^2)\) bound without it would lose the near-critical rate. There are only n consecutive cyclic triples. Let Z count those close occurrences. Indicators for disjoint triples are independent, and each triple shares a label with at most an absolute constant number of other triples. Consequently
\[
 \mathbb E Z\le C\mu,\quad
 \operatorname{Var}(Z)\le C\mu,\quad
 \mathbb E Z^2=O(\mu^2+\mu),\qquad
                      \mu=n h^2(\epsilon+h).
 \tag{7}
\]
Every real short cell yields such a triple, and the same true unordered triple can witness at most one middle cell since \(n\ge4\). Hence \(W_h\le Z\).

Choose
\[
 h=
 \begin{cases}
 n^{-1/6},&\epsilon\le n^{-1/6},\\
 (n\epsilon)^{-1/5},&\epsilon>n^{-1/6}.
 \end{cases}
\]
Then \(h\to0\) uniformly and \(\mu\ge n^{1/2}\), so Chebyshev with (7) gives \(W_h=O(\mu)\) with uniform probability tending to one (failure \(O(1/\mu)\)). In the first case \(\epsilon/h\le1,\ \mu=O(\sqrt n)\), while in the second \(h<\epsilon\), \(\mu=O((n\epsilon)^{3/5})\). In both cases \(\log(1/h)=O(\log n)\). Substituting into (6) gives
\[
                 E=O(n\log n+n^{6/5}\epsilon^{6/5})
\]
with probability tending to one, and in expectation by the second moment of Z in (7). The constants are absolute over the stated amplitude range; in particular no fixed-amplitude constant diverging as \(\epsilon\downarrow0\) was used.

## 5. Supercritical lower in the actual crossover range

The full critical lower \(\Omega(n\log n)\) remains valid for every \(0\le\epsilon\le1/10\), using the motifs from section 3 with its \(\epsilon\)-constraint removed: the offsets were inside \([-1,1]\), which is still allowed for \(\delta_n\ge1\). They remain isolated even though the farther labels can move slightly past their one-spacing bounds, because they stay at least \(1-\epsilon\ge0.9\) away from the integer center while the motif lies very near it. Uniform densities keep the motif probability \(\Theta(h^3)\) and the same matching-bank failure bounds. Thus the logarithmic lower is uniform.

It remains to prove the second term in (3) in the only regime where it matters. Suppose
\[
             (n\epsilon)^{6/5}> n\log n .
\]
Then
\[
             n\epsilon^6>(\log n)^5,\qquad
             h=(n\epsilon)^{-1/5}<\epsilon/\log n.
 \tag{8}
\]
We can now exploit the freed phase interval at scale h, even though epsilon may tend to zero. Put \(T=\lfloor\epsilon/(32h)\rfloor\), and \(z_t=8ht\) for \(|t|\le T\). By (8), \(T=\Theta(\epsilon/h)\) for large n. At an original center i define a good motif of phase t by prescribing
\[
 \begin{array}{ll}
 X_{i-1}\in i+z_t-h+[-h/10,h/10],\\
 X_i\in i+z_t+[-h/10,h/10],\\
 X_{i+1}\in i+z_t+h+[-h/10,h/10].
 \end{array}
\]
All offsets fit uniformly inside \([-1-\epsilon,1+\epsilon]\) since \(|z_t|\le\epsilon/4\) and \(h=o(\epsilon)\). Require as before that all other offsets of labels within fixed radius five of i have absolute value at most \(1/10\). These guard events make the triple realized and isolated, uniformly for \(\delta_n\le11/10\); farther labels cannot intrude. The uniform-density probability of each phase event is \(\Theta(h^3)\) with absolute constants, and the events are disjoint across phases of the same center, so that center is good at some phase with probability \(\Theta(\epsilon h^2)\).

For each integer residue s and \(|v|\le T\), create target window \((s+8hv-2h,s+8hv+2h)\pmod n\). These \(\Theta(n\epsilon/h)\) bins are disjoint. Two eligible separated good centers whose original labels sum to s and phases sum to v have an actual nonadjacent-pair axis window strictly inside the target, because their true individual cell windows lie within \(0.6h\) of the motif phase position. The radius-five independent matching bank gives \(c n\) independent opportunities per s. For each target v there are at least \(T+1=\Theta(\epsilon/h)\) disjoint phase assignments across its two centers, each of probability \(\Theta(h^6)\); the resulting per-opportunity success probability is at least \(c\epsilon h^5\). Since \(n\epsilon h^5=1\), every bin has a fixed positive occupancy probability. The number X of occupied bins has expectation \(\Omega(n\epsilon/h)\) and lower-bounds actual packing (one real window per bin).

For concentration, let W count good centers of any phase. Local radius-five dependence gives
\(\mathbb E W^2=O(n^2\epsilon^2 h^4+n\epsilon h^2)\).
Upon resampling any one independent offset, only a bounded number of original motif labels can change good status or phase; all other pair-bin memberships remain the same because isolation is certified locally. The number of changed occupied bins is bounded by \(C(W+W')\) for the old/new good counts, as every changed bin has an old or new pair using an affected center. Efron–Stein gives
\[
             \operatorname{Var}X=
                   O(n^3\epsilon^2h^4+n^2\epsilon h^2).
\]
Relative to the square of its expected lower scale \((n\epsilon/h)^2\) this is
\[
               O(nh^6+h^4/\epsilon)
               =O((n\epsilon^6)^{-1/5}+h^4/\epsilon).
\]
By (8) the first tends to zero uniformly (at most \(1/\log n\)), and \(h\ll\epsilon\), \(h\to0\) make the second tend to zero as well (indeed \(h^4/\epsilon\le h^3\)). Therefore actual packing is \(\Omega(n\epsilon/h)=\Omega((n\epsilon)^{6/5})\) with probability tending to one; the same lower in expectation follows directly from occupancy.

If the power term does not exceed \(n\log n\), the already proved critical-log lower alone is comparable to the whole sum in (3). If it does exceed it, inequality (8) gives the preceding uniform probability/concentration lower, as well as log lower if needed. This proves (3) for every sequence of amplitudes in the stated range, including sequences oscillating between the regimes. The two lower mechanisms exploit different actual geometry (integer-anchor annuli versus freed continuous phase bins); neither is an extrapolation of a fixed-amplitude asymptotic constant.
