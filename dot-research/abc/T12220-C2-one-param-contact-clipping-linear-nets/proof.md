# C1/C2: linear strong nets for one-parameter activity with interval clipping, and for exact double-contact curve traces of five-function polynomial systems

This gives a genuine net-theoretic consequence of 217's dimension-one bound for moving repeated algebraic curve factors. It is deliberately about exact contact incidence, not about arbitrarily narrow *near*-contact bands or unrestricted ordinary ball traces. The main independent combinatorial theorem is an O(N/k) strong net for labels active over a bounded number of intervals of one parameter and queries that may additionally clip any interval in a fixed order of the labels. Its proof uses a canonical stable gap decomposition with O(sample size) cells, capturing an entire missed clipped trace in a single conflict list.

## 1. Combinatorial model and result

Let P be N distinct labels in a fixed total order. The query parameter t ranges over a real interval (or any subset with the induced order). Each label i is active for t in a union of at most s intervals or isolated points, with arbitrary endpoint conventions. Each query selects exactly the active labels at its chosen t lying within an arbitrary contiguous interval of the fixed label order. Then every such finite system has a strong k-net of size
\[
                              \tau_k=O_s(N/k),\qquad 1≤k≤N.      \tag{1}
\]
The label order can be any fixed order; if clipping is by a coordinate value, ties may be assigned arbitrary total-order positions and the family enlarged to all contiguous rank intervals. A query may instead choose a union of at most B contiguous intervals, with bound O_{s,B}(N/k) by taking the lower threshold \(\lceil k/B\rceil\) for the single-interval family.

An additional quantitative extension: if there are M such activity systems on the same labels (possibly different fixed orders per system, common bound s), the shared-label net satisfies
\[
     \tau_k \le (1+o(1))\,N(1-e^{-\ln M/k})
                     \quad(M,N\to\infty),                        \tag{2}
\]
uniformly in the finite systems and k≤N. This is a leading **upper** analogous to 209, not a claim of matching sharp lower here. A union of finitely many fixed systems has linear nets by (1) or the bounded-M form of the proof. We state (2) separately because the same canonical conflict argument retains the entire heavy range and hence the full Bernoulli exponent.

## 2. Reduce to discrete time and count canonical gap states

Since P is finite, split the time axis using every interval endpoint of every label into endpoint singletons and open intervals between them. Restrict to portions meeting the allowed query set (choose one abstract ordered time state per distinct piece). All labels have constant activity on each state; the finite resulting ordered state list J captures all original traces, and each label's active states have at most s contiguous nonempty runs (delete states never used; this cannot increase runs). Include sentinels \(-\infty,+\infty\) of the label order, active at every time and not actual selectable labels.

For a sample subset S of P, at any time j∈J list its active labels in their fixed total order with the sentinels. For each consecutive pair a,b in that active list define the **gap** between a,b, containing all original label indices strictly between them. For a fixed endpoint pair a,b its adjacency condition (both active if real and no active S-label strictly between) has maximal contiguous runs I in the time list. The cells are these maximal gap runs (a,b,I), with the auxiliary canonical data defined next.

The total number of such cells on one sample is O(s|S|+1). At the first time there are ≤|S|+1 gaps. Each label of S changes activity at most 2s times. One insertion into the ordered active list creates at most two new gaps, and one deletion at most one. When many changes occur at the same time transition, process removals/insertions hypothetically one at a time: every finally new gap is created by some change, and any transient gaps only enlarge the count. A new maximal run starts exactly when a gap newly occurs after being absent. Thus at most \(|S|+1+4s|S|\) runs occur, including the empty sample's one perpetual sentinel gap. This does not use any geometry of the actual labels and holds also for coincident interval endpoints and isolated-time activity.

For a gap run, at the time state immediately preceding I (if it exists), the run's adjacency must fail. If one of its real endpoints is inactive there, that failure is intrinsic and needs no sample witness. Otherwise at least one active sampled label strictly between a,b exists there. In this latter case record the least such label in a fixed global priority order as the **preceding blocker**. Use the same rule at the succeeding state immediately after I. If outside time does not exist, there is no blocker. The priority order for blockers may simply be the fixed label order. This adds at most two canonical blocker labels to the cell record, uniquely determined on each sample. Distinguish potential cells with different recorded blockers even if their unmarked (a,b,I) geometry agrees.

## 3. Exact appearance iff and whole missed-range conflicts

Define the universe of potential cells as the union of all these marked records over all sample subsets S; it is finite. For any such record T=(a,b,I,...), define:
- \(D(T)\) consists of its real endpoint labels a,b and its recorded blockers when they exist, so \(|D(T)|≤4\);
- \(C_{\rm geom}(T)\) consists of every original label strictly between a,b active at any time state in I;
- \(C(T)\) is \(C_{\rm geom}(T)\) together with, at each recorded blocker time, every interior label active there of strictly earlier priority than that recorded blocker.

All of these are intrinsic to the finite input and the cell record. They are label sets, not query parameter ranges. Because a potential record occurred for some sample, D and C are disjoint. In particular any blocker was absent as an active interior label throughout I, and another recorded blocker cannot be an earlier-priority competitor at its opposite time without contradicting the old canonical choice. The exact appearance rule is
\[
            T\text{ occurs for }S
                \quad\Longleftrightarrow\quad
                       D(T)\subset S,\quad C(T)\cap S=\varnothing. \tag{3}
\]
If a record occurs, the definition gives both conditions. Conversely suppose both conditions hold. Its real endpoint labels are sampled and intrinsically active throughout I, and no sampled interior label is active anywhere in I, so adjacency holds throughout I. At each existing neighbor time outside I, either an endpoint is intrinsically inactive (so adjacency necessarily fails), or its recorded blocker is sampled and active there (so adjacency fails). Its earlier-priority competitors are excluded by C, so the same blocker is canonical. Thus I is exactly the same maximal gap run with the same marked endpoints/blockers. This proves (3); no assumptions about events at other times are needed.

Now suppose a query at time t selects active labels within a contiguous label-order interval and misses the sample. Its whole selected set lies in the gap between two consecutive active sample labels at that time, using sentinels if needed. Indeed all selected labels are active, and the query's rank interval cannot cross an active sample label without hitting it. Inactive sample labels in the interval are irrelevant. This gap belongs to a unique marked maximal run containing t. Every selected label is therefore in \(C_{\rm geom}(T)\subset C(T)\). In particular a missed k-heavy query provides one actual sample cell with |C|≥k; there is no splitting of k among several conflict sets.

## 4. Shared sampling and linear repair

The initial range family has bounded VC dimension depending only on s. On a restriction of m labels there are at most O(s m+1) active-set patterns over times (at most 2s changes per label), and an arbitrary rank interval has at most (m+1)² possible distinct label restrictions. Hence at most \(O((s m+1)(m+1)^2)\) traces over the m labels. This polynomial bound proves finite VC dimension bounded in terms of s. Standard finite VC sampling gives for each conflict set C of at least k labels a strong net at absolute threshold k of size
\[
                           C_s\,(|C|/k)(1+\ln(|C|/k)).
\]
One may take all labels when the bound exceeds |C|. The chosen labels are actual original labels of C; no query geometry surrogate is selected.

Independently sample every original label with probability p. For each occurring marked gap cell having |C|≥k, add one repaired net of its conflict list as above. By §3 every originally missed k-heavy range is repaired by at least one of these nets, returning a valid strong k-net.

For k≤4 simply take all labels. Otherwise set p=4/k<1, \(p'=p/2\). For any potential record with d=|D|≤4, c=|C|, exact occurrence rule (3) yields
\[
    \frac{\Pr_p(T)}{\Pr_{p'}(T)}
         =2^d\left(\frac{1-p}{1-p/2}\right)^c
                        ≤16e^{-pc/2} .
\]
For c≥k the repair cost factor \((c/k)(1+\ln(c/k))\) times this ratio is bounded by an absolute constant depending on s, since \(pc/2=2c/k\). Summing \(\Pr_{p'}(T)\) over all potential records gives exactly the expected number of marked gap cells at sample p', at most \(O(s(p'N+1))\) by §2. Thus expected total repair cost is \(O_s(p'N+1)\), while the original sample has mean pN. Since \(N/k≥1\), an outcome with total size O_s(N/k) exists, proving (1).

For M systems use the same sample on the N labels, and repair every realized cell in each of the systems. Put \(p=1-e^{-b/k}\), \(p'=p/(b+1)\), b≥4. Just as in 209, \(kp≤b,\ kp'≤1\), so for c=|C|,
\[
               \frac{\Pr_p(T)}{\Pr_{p'}(T)}
              ≤(b+1)^4\exp(-(b-2)c/k).
\]
For x=c/k≥1, the factor \(x(1+\ln x)e^{-(b-2)x}\) is at most \(C e^{-(b-2)}\) with absolute C, uniformly for b≥4 (e.g. \(1+\ln x≤x\), and \(x²e^{-2x}\) decreases for x≥1). Hence total expected repair over M systems is at most
\[
                        C'_s M (b+1)^4 e^{-b}(p'N+1).
\]
Choose \(b=\ln M+8\ln(2+\ln M)+C_0\), fixed C₀ sufficient for b≥4. As M,N→∞, repair is \(O_s((p'N+1)/(2+\ln M)^4)=o(pN)\) since \(pN≥N(1-e^{-b/N})\to\infty\). Concavity of \(1-e^{-x}\) and b/ln M→1 give (2). For bounded M the same proof with fixed b gives O_{s,M}(N/k), or just union the individual linear nets. All labels remain original, and no independence between different system conflicts is assumed.

## 5. Exact double-contact curves in a five-function polynomial linear system

Now let \(V⊂\mathbb R[x,y]\) be any **fixed** polynomial linear system of dimension at most five with some finite degree bound D. By 217, for each d≤D/2 the projective coefficient parameter set of irreducible real degree-d polynomials g having at least one real regular point and capable of appearing as a square factor of a nonzero f∈V has semialgebraic dimension at most one. The finite union over degrees/projective charts therefore admits a finite semialgebraic decomposition into points and one-dimensional cells with semialgebraic one-to-one parameterizations \(t\mapsto g_t\) by real intervals. Fixed coefficient charts and parameterizations are used throughout; their complexity may depend on V,D, but not on the input stock.

For any finite planar label stock, define exact contact incidence \(i\text{ active at }t\iff g_t(p_i)=0\). This is a fixed semialgebraic predicate in t and p under each parameterization. By uniform semialgebraic cell decomposition / quantifier elimination, the fibre sets in t have a uniformly bounded number of intervals and points, say s depending on that fixed family. For example, after a fixed quantifier-free description, specialize p; its finitely many univariate polynomial sign changes in t produce only boundedly many pieces, including identically zero specialized polynomials (constant signs). Apply (1) to each of the finitely many parameter charts, with the label order chosen by x-coordinate (breaking ties consistently). A zero-dimensional cell is just one possible curve, for which a single contiguous order query system is a special case. Taking the union gives:

**Exact repeated-curve theorem.** For every fixed polynomial V of dimension at most five, the family of all sets
\[
                   \{i:g(p_i)=0,\ x(p_i)\in J\},
\]
where \(g\) is an irreducible real polynomial with regular real points such that \(g²\) divides a nonzero member of V, and J any interval, has strong k-net size \(O_V(N/k)\), uniformly over the finite planar label stock. One can choose y clipping instead by changing the fixed order, or include both clipping types as separate systems. This is an exact contact result, irrespective of how many label points lie on each curve. It allows the repeated factor and clipping interval to vary arbitrarily with the query.

A bounded-complexity semialgebraic clipping on curve branches gives the same conclusion. Indeed by fixed semialgebraic cell decomposition in (t,x,y), refine every parameter chart into a finite number of branch charts so that, for each t, the curve branches are graphs over x intervals together with isolated points (for vertical line components, instead graphs over y). One may simply include the finitely many required coordinate-order systems. Each branch's membership is again a fixed semialgebraic predicate in t,p, so its per-label activity has uniformly bounded components. A clipping intersection that gives at most B subintervals or singleton pieces of each branch selects contiguous x-order (or y-order) subsets on that branch. More generally fixed bounded-complexity semialgebraic clipping on these 1D branches has a uniform such piece bound by cell decomposition; include its endpoints as interval boundaries, not as extra shape parameters. A heavy range given by a union of at most this fixed number of branch intervals forces one piece of at least the ceiling of k divided by that number, so the union of the linear nets is still \(O_{V,B}(N/k)\). Ties and isolated graph endpoints fall under the finite state/order convention, so boundary labels are not lost.

We may also allow the union of the zero sets of all repeated factors of one nonzero polynomial f∈V, with such bounded arc clipping: there are at most D/2 distinct repeated factors (degrees≥1), and using the threshold divided by this fixed constant preserves linear cost. Irreducible factors with no regular real points can contribute only finitely many real zeros at isolated singular points, bounded in terms of D by the standard algebraic singular-point bound (an irreducible real nonconstant factor with real smooth zero absent has its real zeros in the singular locus; a nonzero partial derivative coprime to it gives a degree-bounded intersection). Singular points of the regular factors are likewise bounded in number per query. These can be ignored at k larger than twice the fixed bound and handled by taking the entire stock at bounded k. If multiple labels occur at the same source point, the exact curve theorem for the regular factors remains valid, but for ignoring exceptional isolated zeros assume distinct source label sites; otherwise a single singular source point could carry large multiplicity, and should be handled separately by singleton nets.

## 6. Interpretation for actual sphere contacts; limits

For a fixed rational planar label map into true R³, the genuine ball powers multiplied by the positive squared denominator lie in a fixed V of dimension at most five, by 214's exact algebraic formula. If an attempted incidence source uses **exact contact curves** of such actual powers on the domain, and these contact curves correspond to repeated factors with regular real arcs, a mere union of their exact point incidences (even with freely changing interval or bounded-complexity arc clipping) cannot force the full logarithmic strong-net lower, by Section 5.

For example if a nonzero actual multiplied ball power is nonnegative in a real open region of the source plane and vanishes along a regular irreducible real curve there, the corresponding factor has even multiplicity at its generic smooth zeros in that region: an odd power changes sign across a regular zero where the other factors/quotient are nonzero. Such exact empty-interior contact along curve arcs is therefore governed by the repeated-factor theorem. This interpretation assumes nonnegativity on a two-dimensional region, not merely on the finite stock. Exact closed-ball contacts on that region can have extra isolated zeros as noted; true strictly interior points or simple-factor transverse intersections are not covered.

In contrast, a ball that selects points in a thin finite band **near** a contact curve need not select any of the net sites lying exactly on the limiting curve, and an N-dependent rational map may have increasingly singular coefficients. We have not proved a robust transfer from near-double factors or arbitrary positive-area ball traces to this exact contact model. Therefore the free C2 short-bit hard problem and the C1 all-scale stock problem remain open. The result shows which natural exact one-parameter contact-curve sources cannot suffice, and why a limiting double-factor dimension restriction is an actionable net-theoretic obstacle rather than merely a dimension count.

## 7. Independent controls

Native controls enumerate finite activity interval systems with isolated and simultaneous time events, construct all canonical marked gap records over all sample subsets, verify (3) exhaustively even when opposite boundary blockers compete, and check that every missed clipped range lies in one conflict list. Exact Bernoulli occurrence weights and the linear cell count are checked separately. The asymptotic sampling/repair and semialgebraic double-factor reduction are mathematical arguments using 217 and the standard VC repair theorem.
