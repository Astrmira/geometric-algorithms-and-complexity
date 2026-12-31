# IID near-grid angular jitter: a stochastic staircase, critical n log n, and return to n^(6/5)

**Theorem.** For fixed \(\delta\ge0\), place \(n\ge4\) independent uniformly jittered circle points at angles \((i+\xi_i)/n\pmod1\), \(i=0,\ldots,n-1\), with \(\xi_i\) iid uniform on \([-\delta,\delta]\) (for \(\delta=0\) use the exact regular stock). Points are distinct almost surely for \(\delta>0\), and their physical circular order need not equal the original anchor labeling. Let \(F,E,\nu\) be the true fractional SPD pair palette, integer strict SPD pair palette, and disjoint packing of actual nonadjacent-pair axis windows, respectively. Then the stochastic growth law is:

1. **Subcritical jitter \(0\le\delta<1\).** All three normalized quantities converge in probability and mean to a deterministic coefficient \(c_{\rm typ}(\delta)\).
   - For \(0<\delta<1/2\), let \(\delta_j=(j-1)/(2j)\) for positive integers j. Set \(k=\max\{j\ge1:\delta>\delta_j\}\). Then \(c_{\rm typ}=k/(k+1)\). At \(\delta=0\) the coefficient is \(1/2\). Thus the stochastic staircase uses the *left-hand coefficient* at each nonzero exactly critical amplitude \(\delta_j\), while its deterministic worst-case counterpart jumps at that amplitude itself. For every fixed \(\delta<1/2\) the lower/upper normalized convergence is within \(O_\delta(1/n)\) with failure exponentially small in n (the exact first phase is even simpler).
   - At \(\delta=1/2\), \(c_{\rm typ}=1\). In fact \(\nu\ge n-O(n^{5/6}(\log n)^{1/6})\) with probability tending to one for uniform jitter, while \(E\le n\).
   - For \(1/2<\delta<1\), the coefficient is exactly \(1/v_w\) from the previously established deterministic ordered-displacement rotation law: \(w=2-2\delta\), \(\beta=1-w\), and \(v_w\) is the speed of the continuous comparison lift \(H_w\) recalled below. Thus the almost-sure local sampling of full-support jitter asymptotically saturates its worst coefficient, including the attributed reciprocal-slope rotation spectrum.

2. **Exactly one-spacing jitter \(\delta=1\).** All three quantities are \(\Theta(n\log n)\) with probability tending to one and in expectation. This is strictly smaller than the deterministic quadratic worst case at the same amplitude.

3. **Supercritical jitter \(\delta>1\).** All three quantities are \(\Theta_\delta(n^{6/5})\) with probability tending to one and in expectation, recovering the exponent of iid circle sampling despite the underlying regular lattice. No exponent assertion is made for an amplitude tending to one with n; the theorem takes each \(\delta\) fixed.

This concerns true physical circle pairs and arbitrary unrestricted SPD shapes. It uses the exact circle pair-window criterion, the earlier deterministic perturbation theorems, and actual local-neighbor reconstruction from the original jitter samples. The proof does not substitute a formal random graph for the physically realized windows. The \(\Theta\) statements use constants independent of n, depending on the fixed amplitude. The subcritical result also holds for continuous full-support iid displacement laws with appropriate positive interval mass; the quantitative critical/supercritical estimates here are stated and proved for uniform jitter.

## 1. Physical window model and independent matching opportunities

Work in units of regular angular spacing, with period n. Let \(X_i=i+\xi_i\) denote the original labeled lifted positions, continued by integer-period copies. Distinctness holds almost surely by the continuous independent distributions. After physically sorting them, each point's open angular Voronoi interval \(V\) runs from the midpoint to its actual predecessor to the midpoint to its actual successor. Its width is half the distance between those two neighboring points in a local lift.

For a true nonadjacent pair the exact admissible doubled-axis window is the open circular sum of its two \(V\)'s, modulo period n. Its width is the sum of the two cell widths (less than n for distinct nonadjacent points). Every direction in that window physically selects the pair for any fixed common nonround SPD aspect, by the established physical criterion. Adjacent pairs are free. Thus a disjoint family of these actual open windows lower-bounds \(\nu\), and \(\nu\le F\le E\), while actual hitting grids upper-bound E.

We will repeatedly use one elementary independence fact. For fixed integer residue \(s\pmod n\), the unordered distinct index pairs \(\{i,j\}\) with \(i+j=s\pmod n\) form a matching of size at least \((n-2)/2\). For a fixed local-neighborhood radius R in the index cycle, discard pairs whose endpoints have cyclic index distance at most \(2R\); only \(O_R(1)\) are discarded, since any fixed signed difference d entails \(2i=s-d\pmod n\) with at most two solutions. Greedily select pair opportunities whose two radius-R neighborhoods are mutually disjoint across selected pairs. Each retained opportunity conflicts with at most \(O_R(1)\) other matching pairs, because every conflicting pair has an endpoint within distance \(2R\) of one of its two centers, and each index belongs to at most one matching pair. Therefore at least \(c_R n\) independent pair opportunities remain for large n, uniformly in s. Any specified local restrictions of probability p at a center can thus be realized simultaneously at two centers of each desired sum residue with failure at most \((1-p^2)^{c_R n}\le e^{-c_R n p^2}\), provided the restrictions involve only their local index neighborhoods. The geometry of each restriction will ensure that the two designated centers are physical nonadjacent points. We will union-bound over finitely many types/residues or over polynomially many scale bins.

## 2. Jitter below half a spacing: stochastic left-hand staircase

At \(0\le\delta<1/2\) all \(X_i\) are already in strict physical order. Recall the deterministic result: for maximum displacement at most δ, the fractional coefficient is bounded above by \(k/(k+1)\), where \(k=\lfloor1/(1-2\delta)\rfloor\), and E and \(\nu\) obey its integer rounding. Below \(1/4\) all stocks have exact \(F=n/2,\ E=\lceil n/2\rceil,\ \nu=\lfloor n/2\rfloor\). Under uniform continuous jitter at any \(\delta>0\), the effective maximum \(\delta_{\rm eff}=\max_i|\xi_i|\) is *strictly* less than δ almost surely. Consequently at the deterministic critical amplitude \(\delta=\delta_j\), the deterministic upper applicable to the actual finite stock is the lower phase \((j-1)/j\) (or smaller if the effective amplitude falls even further). Away from exact thresholds, the same deterministic bound gives the stated \(k/(k+1)\) upper directly. For \(\delta=0\) regularity is exact.

To prove the matching stochastic lower, the \(k=1\) case follows from the universal \(n/2\) lower or exact first-phase identity. For \(k\ge2\) with \(\delta>\delta_k\), choose a fixed intermediate amplitude
\[
                    \delta_k<\delta'<\delta .
\]
Let \(w=1+1/k=2(1-\delta_k)\) and \(w'=2(1-\delta')<w\). For each phase \(j/k,\ 0\le j<k\), prescribe a local triple of offsets at a center i:
\[
 (\xi_{i-1},\xi_i,\xi_{i+1})
            =(\delta',\,j/k-\delta',\,-\delta').
\]
All target offsets lie strictly inside the larger available interval \([-\delta,\delta]\), because \(j/k\le2\delta_k<2\delta'\). The true middle Voronoi cell for the exact local pattern has lower endpoint \(i-1/2+j/(2k)\), width \(1-\delta'\). Two distinct same-type centers with anchor sum s thus have an exact target window from \(s-1+j/k\) to \(s-1+j/k+w'\).

Impose a sufficiently small fixed positive tolerance \(\eta\) on each of the three displacements, with \(\eta<(\delta-\delta')/2\) and \(4\eta<w-w'\). The positive gap and fixed type probability follow from \(\delta<1/2\) and interior support. Both Voronoi pair endpoints deviate from their target by at most \(2\eta\). By section 1, with probability at least \(1-O(k n e^{-c n})\), for every integer sum residue and every type j some actual nonadjacent pair realizes the tolerance window. Here k,\(\eta,c>0\) are fixed for the given δ. All \(1/k\)-lattice starts are thus available periodically with actual endpoints within \(2\eta\) of the prescribed width-\(w'\) interval. Choose successive target starts separated by exactly \(w\) within a line segment \([1,n-2w-1]\), so that all perturbed physical windows stay inside \([0,n)\). The strict slack \(w-w'>4\eta\) makes their actual open windows pairwise disjoint. Their number is at least \(n/w-O_\delta(1)\). This gives \(\nu\ge n k/(k+1)-O_\delta(1)\) on the same event. Combined with the deterministic upper (including at thresholds via \(\delta_{\rm eff}\)), this proves the left-hand stochastic staircase with exponentially small failure and bounded rounding error.

For \(\delta=1/2\), order is still strict almost surely and the deterministic upper is \(E\le n\). The same proof for any fixed k gives lower density \(k/(k+1)\). To get the asserted rate, take \(k\) an integer of order \((n/(C\log n))^{1/6}\) for a sufficiently large absolute constant C, \(\delta'=1/2-1/(4k)\), and \(\eta=1/(100k)\). This leaves all targets strictly inside \([-1/2,1/2]\) and supplies \(w-w'=1/(2k)>4\eta\). Each local three-offset event has probability \(\Theta(k^{-3})\) under uniform jitter, so the independent matching pair failure is at most \(e^{-c n/k^6}\). The union over nk bins tends to zero with the stated choice of C. Hence
\[
             \nu\ge n k/(k+1)-O(1)
                 = n-O(n^{5/6}(\log n)^{1/6})
\]
with probability tending to one. Fixed-\(\delta\) mean convergence throughout this regime follows because deterministic \(E=O_\delta(n)\) and \(\nu\le F\le E\).

Note the exact-threshold distinction: the deterministic jump constructions used endpoint displacements \(\pm\delta_j\) exactly. Continuous iid samples never attain those amplitudes at finite n; we did not silently transfer a closed amplitude bound into a stochastic lower at its jump.

## 3. Between half and one spacing: the continuous rotation law is typically attained

For \(1/2<\delta<1\), arbitrary original labeling can be sorted with the same amplitude bound by the adjacent-swap lemma, so the deterministic physical upper and comparison lift still apply. In scaled units recall \(w=2-2\delta\), \(\beta=1-w\), and the continuous increasing degree-one lift
\[
 H_w(a+u)=a+
 \begin{cases}
 2u+w,&0\le u\le\beta/3,\\
 (u+1+w)/2,&\beta/3\le u\le\beta,\\
 u+w,&\beta\le u<1 .
 \end{cases}
\]
The established deterministic argument relaxed local ordered displacement patterns to
\(D_\delta=\{(a,b,c)\in[-\delta,\delta]^3:b-a\ge-1,c-b\ge-1\}\). For integer sum label s, a same-type actual pair realizes lower/upper endpoints \(s-1+a+b,s+1+b+c\). The relaxation's minimum upper among lower endpoints at least x is exactly \(H_w(x)\), attained by a triple in compact \(D_\delta\) with \(s=\lfloor x\rfloor\) or \(\lfloor x\rfloor+1\). The true greedy lift \(f\) satisfies \(f\ge H_w\). Its physical palette is \(F=n/v_f\), where \(v_f\) is its scaled mean displacement. The comparison bound is \(F\le n/v_w\), \(v_w=r(H_w)\). We will show that the random stock, not just the separated deterministic templates, approaches the same relaxation.

Fix a small tolerance \(\epsilon>0\). Choose a finite net of strictly ordered *interior* local triples that approximates \(D_\delta\) within sup norm \(\epsilon/8\): first scale all offsets slightly by a common factor below one, then use a sufficiently fine finite grid from that scaled domain. This gives strictly positive neighbor gaps and strictly interior amplitude for every type. For a designated center i, impose each of its three local offset restrictions to within a fixed tiny tolerance below \(\epsilon/8\), also imposing its two outer offsets \(\xi_{i-2},\xi_{i+2}\) sufficiently close to zero. The tolerance can be chosen separately by type and minimized over finitely many. Because \(\delta<1\) and all chosen local triple gaps are strict, these conditions ensure that the three actual points at labels \(i-1,i,i+1\) appear in their specified order, remain consecutive in the **physically sorted stock**, and the middle one has exactly the desired two immediate neighbors. Indeed the two protected outer points at labels \(i\pm2\) are near those integer anchors, separated from the triple using the strict bound \(\delta<1\); all farther labels lie even farther away by that bound. This holds in cyclic lifts and is independent of the behavior or ordering of all other labels.

The five-coordinate restrictions have fixed positive probability for each type; section 1 with radius two shows that, with failure at most \(C_{\delta,\epsilon}n e^{-c_{\delta,\epsilon}n}\), every type and integer sum label has a pair of such physical middle points. Their index neighborhoods are disjoint and separated, hence their middle points are actual nonadjacent. The resulting pair's lower/upper endpoints approximate those of any desired relaxed same-type pair to within \(\epsilon/2\).

For arbitrary real x, choose a relaxed minimizer at \(x+\epsilon\). Its lower endpoint is at least \(x+\epsilon\) and upper exactly \(H_w(x+\epsilon)\). The corresponding approximate type pair exists by the preceding event, and has actual lower at least \(x+\epsilon/2\), actual upper at most \(H_w(x+\epsilon)+\epsilon/2\le H_w(x)+3\epsilon\), using the 2-Lipschitz property. Thus on the same event the full physical greedy map satisfies
\[
                 H_w\le f\le H_w+3\epsilon .
\]
Periodicity and monotonicity compare mean displacements; the established elementary continuity from above \(r(H_w+3\epsilon)\to v_w\) for this continuous lift (fixed number of iterates followed by a long-time bound) gives
\(n/r(H_w+3\epsilon)\le F\le n/v_w\).
First let n grow at fixed tolerance, then let tolerance tend to zero. This proves convergence in probability of all three normalized quantities, since E and \(\nu\) round F. Deterministic \(E=O_\delta(n)\) proves mean convergence. This is not a claim of an exact finite-n coefficient at irrational rotation values.

## 4. Exactly one spacing: actual narrow windows anchored on integer residues

### Deterministic scale-sensitive upper

Let \(\delta=1\), and write \(w_{\min}\) for the minimum true physical Voronoi width in scaled units. Consider any actual cell of width \(w<1/2\), with its own point and actual predecessor/successor in a local lift. These three positions have total span \(2w<1\). Their original anchor labels are three distinct integers modulo n; choose consistent integer lifts using \(|X_i-i|\le1\). The labels have span at most \(2w+2<3\), so they are exactly three consecutive integers \(i-1,i,i+1\). The left label's physical position is at most i and the right label's is at least i, irrespective of the actual sorted order among the three. Thus the span of the real three points contains integer i. Every point in their middle Voronoi cell lies within distance \(2w\) of i, because the cell is contained in that span. This is a **physical** constraint on cells reconstructed after sorting.

If either of a pair's actual cell widths is at least \(1/2\), a uniform direction grid of spacing less than \(1/2\) in scaled units covers the true pair arc, costing \(O(n)\) directions. Otherwise the pair window has width \(W\), \(2w_{\min}\le W<1\), and lies within distance \(2W\) of an integer anchor sum s modulo n. At a dyadic scale \(h\le W<2h\) it is contained in \([s-4h,s+4h]\). Add a fixed constant-size grid of spacing \(h/2\) across that interval for each integer residue s. Every such open window of width at least h contains a grid point strictly. Over all dyadic scales down to \(2w_{\min}\), this proves the deterministic bound
\[
                         E(P)\le C n(1+\log_+(1/w_{\min})).
                         \tag{1}
\]
Circular wrap uses periodic grid copies and no stock-specific precision assumption; this is not a bound of \(O(n\log n)\) for arbitrary deterministic stocks, as exponentially thin windows may occur.

For the random stock at \(\delta=1\), let \(g_{\min}\) be its actual minimum scaled circular adjacent gap. If \(0<h<1\), two positions within h must have original cyclic label distance at most two. For large n there are only \(O(n)\) candidate pairs. Conditional on one independent uniform offset, the other lies in an interval (or periodic copies) of total length \(O(h)\) to make their physical distance less than h. Thus \(\Pr(g_{\min}<h)\le C n h\). Since \(w_{\min}\ge g_{\min}\), this gives \(E=O(n\log n)\) with failure \(O(n^{-2})\) by taking \(h=n^{-3}\), and in expectation since
\[
 \mathbb E\log_+(1/w_{\min})
 \le\int_0^\infty \min(1,C n e^{-t})\,dt=O(\log n).
\]

### Actual disjoint windows at logarithmically many scales

Choose fixed \(h_0<1/100\) and scales \(h=h_0\,16^{-r}\) down to \(h\ge n^{-1/12}\). There are \(\Theta(\log n)\) such scales. For a given center label i at scale h, require the original positions of labels \(i-1,i,i+1\) to lie respectively in
\[
 L\in[i-h/5,i-h/10],\quad
 C\in[i+h,i+11h/10],\quad
 R\in[i+3h,i+31h/10].
 \tag{2}
\]
All are possible under \(\delta=1\): the left offset is near +1 from below, the right near −1 from above, and the middle near zero. Their probability is \(\Theta(h^3)\) by independence. Other labels cannot interfere: \(i-2\) or earlier has position at most \(i-1\), \(i+2\) or later at least \(i+1\) locally (with cyclic lifts), and the whole triple is strictly inside \((i-1,i+1)\). Thus its middle's true immediate neighbors are exactly the designated L,R.

The positive middle Voronoi cell in (2) has both endpoints between \(i+0.4h\) and \(i+2.1h\). For two such triples at distinct separated labels with index sum residue s, the true nonadjacent center-pair window therefore lies in \((s+0.7h,s+4.3h)\pmod n\). Across distinct integer residues these annuli are disjoint because \(h\le h_0\); across successive scales at a residue they are disjoint because the geometric ratio 16 exceeds \(4.3/0.7\).

For each residue and scale, apply section 1 with radius one. A pair opportunity succeeds with probability \(\Theta(h^6)\), and there are \(c n\) independent opportunities. Its failure probability is at most \(e^{-c' n h^6}\le e^{-c' n^{1/2}}\). Union bound over \(O(n\log n)\) residue-scale bins proves all of them contain an actual pair window with probability tending to one. Selecting one per bin gives \(\nu=\Omega(n\log n)\) physical pair windows mutually disjoint. This also lower-bounds expected fractional and integer palettes. In conjunction with (1) the critical result follows. It uses the fact that cluster centers at exactly one-spacing jitter are anchored to the integer lattice; replacing the scale bins by an unstructured two-dimensional number of windows would be the wrong model.

## 5. Jitter strictly beyond one spacing: the exponent 6/5 is restored

Fix \(\delta>1\). Take \(h=n^{-1/5}\) in scaled units (eventually much smaller than every fixed constant depending on δ).

### Upper: locally dependent triple counts

As before, a uniform angular grid with spacing less than h stabs all actual pair windows having at least one cell width at least h. Its size is \(O(n/h)\). Write \(W_h\) for the number of actual cells of width less than h; the remaining pairs need at most \(\binom{W_h}2\) arbitrary actual directions. Whenever such a cell exists, its own point and two real immediate neighbors form a triple of positions within a circular interval of length \(2h\). Their original anchor labels must lie (in appropriate cyclic lifts) in an index interval of length at most \(2\delta+2h=O_\delta(1)\), as each point is displaced by at most δ. There are only \(O_\delta(n)\) such candidate unordered triples. For each triple of distinct indices, independent continuous uniform offsets imply probability \(O_\delta(h^2)\) of its positions being contained in such a short interval: condition on one position, then both others must be within circular distance \(2h\) of it. For large n the periodic offset law has bounded density in scaled units since δ is fixed.

Let \(Z_h\) count these actual close-triple occurrences among the candidate labels. Distinct triples with disjoint label sets are independent; any candidate has at most \(O_\delta(1)\) other candidates sharing a label. Therefore \(\mathbb E Z_h\le C_\delta n h^2\), \(\operatorname{Var}Z_h=O_\delta(n h^2)\) (each dependent covariance is bounded in magnitude by a constant times its individual event probability), and \(W_h\le Z_h\). In particular at \(h=n^{-1/5}\), \(Z_h=O_\delta(n h^2)\) with probability tending to one by Chebyshev, and \(\mathbb E W_h^2=O_\delta(n^2h^4+n h^2)\). The deterministic grid-plus-pairs bound is consequently \(E=O_\delta(n^{6/5})\) with probability tending to one and in expectation.

### Lower: free phase bins and independent local triples

Let \(a_0=\min\{(\delta-1)/4,1/10\}>0\) and \(T=\lfloor a_0/(8h)\rfloor\). For each \(|t|\le T\), put \(z_t=8ht\). For any original center label i define a local good motif of phase t by requiring:
\[
 \begin{array}{ll}
 X_{i-1}\in i+z_t-h+[-h/10,h/10],\\
 X_i\in i+z_t+[-h/10,h/10],\\
 X_{i+1}\in i+z_t+h+[-h/10,h/10].
 \end{array}                                           \tag{3}
\]
The required offsets are near \(1+z_t-h,z_t,-1+z_t+h\), strictly inside \([-\delta,\delta]\) for large n. Additionally, require all other offsets within cyclic label radius \(R_\delta=\lceil\delta\rceil+3\) of i to have absolute value at most \(1/10\). This fixed finite guard condition has probability bounded below by a positive constant depending only on δ. It ensures no other physical position enters the tiny motif: these guard labels are at least two integer spacing units from i and stay near their anchors; farther labels cannot intrude because their displacement is bounded by δ. Thus (3) is a real sorted isolated triple, with middle point's actual Voronoi interval within \(i+z_t+[-0.6h,0.6h]\). The interval is positive length and its two true boundaries are computed from the specified L,R. No local geometric adjacency is being presumed without the guard condition.

For fixed i, the different phase events are mutually exclusive (their middle coordinate intervals are disjoint) with probability \(\Theta_\delta(h^3)\) each, and the probability of being good at some phase is \(\Theta_\delta(h^2)\). For each integer residue s and phase index \(|v|\le T\), let the target window
\[
                  B_{s,v}=(s+8h v-2h,s+8h v+2h)\pmod n .
\]
These \(n(2T+1)=\Theta_\delta(n/h)\) target bins are pairwise disjoint, both within each residue and across distinct residues (since \(a_0\le1/10\) and h small). Two separated good centers of labels i,j and phases t,u with \(i+j\equiv s\pmod n,\ t+u=v\) have a **true** physical nonadjacent-pair axis window lying strictly inside \(B_{s,v}\). This follows by adding their actual Voronoi intervals; separation of index neighborhoods ensures the different isolated triples give distinct nonadjacent center points.

For each s choose the independent pair bank of section 1 with radius \(R_\delta\). For any \(|v|\le T\), at least \(T+1=\Theta_\delta(1/h)\) ordered phase combinations \(t,u\in[-T,T]\) satisfy \(t+u=v\). On a fixed independent pair their corresponding good events are disjoint across phase classes; each two-motif success has probability \(\Theta_\delta(h^6)\). Thus per opportunity the probability of some successful combination is at least \(c_\delta h^5\). At \(h=n^{-1/5}\), every target bin has occupancy probability bounded below by a positive constant, by using the \(c_\delta n\) independent opportunities and \(n h^5=1\).

Let X be the number of occupied target bins, using all eligible separated good-center pairs for the above bin assignment. The expectation is \(\mathbb E X=\Omega_\delta(n/h)\), and \(X\le\nu\), since actual pair arcs inside distinct target bins are mutually disjoint. To show concentration despite reuse of good triples, let W be the total number of good centers at any phase. It is a sum of local indicators depending on at most \(2R_\delta+1\) original coordinates, each with probability \(O_\delta(h^2)\). Bounded local dependence gives
\[
                   \mathbb E W^2=O_\delta(n^2h^4+n h^2).
\]
Resample one independent offset. It may change existence or phase of good motifs only for \(O_\delta(1)\) center labels (their guards and triples have finite index radius). All other good motifs and their integer bin labels remain exactly the same; isolation was certified by their own guard restrictions. Any occupied bin that changes must have held or now hold a pair using one of the affected centers. Each pair contributes only one integer-residue/phase-sum bin, so the number of changed bins is at most \(C_\delta(W+W')\), where W' is the good count after the resampling. The Efron–Stein inequality then yields
\[
 \operatorname{Var}X\le C_\delta n\,\mathbb E(W+W')^2
                      =O_\delta(n^3 h^4+n^2h^2).
\]
At \(h=n^{-1/5}\), this is \(O(n^{11/5})\), whereas \((\mathbb E X)^2=\Omega(n^{12/5})\). Chebyshev proves \(\nu\ge X=\Omega_\delta(n^{6/5})\) with probability tending to one, and the expectation bound follows already from occupancy probability. Together with the upper this proves the fixed-supercritical-amplitude stochastic result for all three quantities.

## 6. Interpretation and scope

The critical amplitude of exactly one spacing is not a generic iid-circle small-gap model: it pins any short physical three-point cluster to its integer label midpoint, and turns independent angular phase opportunities into a logarithmic multiscale family. The deterministic worst case can exploit arbitrary geometric scales exponentially separated and is already quadratic there; under iid bounded-density jitter only logarithmically many scales are needed, and also forced. Any fixed additional amplitude past that threshold frees the local three-point center to move in a positive phase interval independent of n, restoring the \(6/5\) exponent by genuine physical pair occupancy.

Below the threshold, full-support local jitter samples the finite geometric type templates, explaining why the sharp *worst* linear coefficient is also typical away from exact small-amplitude resonances. At those resonances continuous iid samples do not attain extreme amplitude values; the left-hand coefficient rather than the larger closed-bound deterministic coefficient is typical. This theorem does not assert the same coefficients for atoms at the boundary, dependent perturbations, radius noise off the circle, or amplitude thresholds depending on n. Such settings may have different critical laws.
