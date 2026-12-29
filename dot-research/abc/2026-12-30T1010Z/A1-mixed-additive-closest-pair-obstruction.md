# A1 mixed-error method obstruction: closest possible-winner probes are not universally optimal

The pure relative planar threshold proof uses the pair of closest actual possible winners as its two exact probes. It is natural to try to prove the same algorithm optimal all the way up to the mixed-error lower line \((2\sin50^\circ+1)\varepsilon+2\delta/h=2\sin50^\circ-1\). The following exact counterexample refutes that extension already with pure additive noise.

This is **not** an unrestricted three-exact-call lower bound. It says precisely that an always-choose-the-closest-pair probe policy cannot achieve the entire mixed lower line; another pair or adaptive first/second choice might succeed on this transcript.

## Exact physical bank

Use \(h=1,\varepsilon=0,\delta=13/50=0.26\). The three rational sites are
\[
 A=(-.5,0),\qquad B=(.5,0),\qquad C=(1.0786,.8157).
\]
All decimals here denote exact finite rationals. Their pair squared separations are
\[
 |AB|^2=1,\quad
 |AC|^2={63146889\over20000000}>1,\quad
 |BC|^2={20002889\over20000000}=1.00014445>1.
\]
Thus the stock is 1-separated and \(A,B\) is its **unique** closest pair; no tie-breaking between candidate pairs can fix the policy.

Use three actual hidden-query possibilities
\[
 q=(.9964,.2610),\qquad q'=(.9964,-.2610),\qquad q_A=(-.0002,.8658).
\]
Let \(\Omega=\operatorname{conv}\{A,B,C,q,q',q_A\}\). The unique winning labels of \(q,q',q_A\) are respectively \(C,B,A\). Exact squared-distance comparison suffices:
\[
\begin{array}{c|rrr}
 &A&B&C\\\hline
 q&2.30733396&.31453396&.31444893\\
 q'&2.30733396&.31453396&1.16603973\\
 q_A&.99940968&.99980968&1.16631945
\end{array}
\]
In particular \(q\) and \(q'\) have exactly the same exact distances to the closest pair \(A,B\) and different unique winners.

The actual convex region is completely covered to distance one, not just the three listed queries. For example, an exact certificate is obtained by clipping its convex hull by each site's two linear nearer-than halfspaces, and maximizing the site's squared distance over the resulting polygon vertices (the squared norm is convex, so a maximum is attained at a vertex). The companion rational replay lists all 12 cell vertices and their distances and obtains
\[
 \max_{x\in\Omega}\min_{p\in\{A,B,C\}}\|x-p\|^2
 =\frac{323149004884889}{323280400000000}<1.
\]

## One common additive transcript and failure of the probe policy

For pure additive error \(\delta\), a finite set of possible distances to a site has a common admissible report iff its largest minus smallest distance is at most \(2\delta\). Here \(2\delta=13/25=.52\).

Let \(m,M\) be the smallest and largest squared distance at a site. To check \(\sqrt M-\sqrt m<13/25\) exactly, first consider \(M-m-b^2\le0\) for \(b=13/25\); otherwise squaring the positive sides gives the equivalent \(4b^2m-(M-m-b^2)^2>0\). The latter strict slack in the order \(A,B,C\) is:
\[
 \frac{2815548936551}{625000000000000},\quad
 \frac{105048792556551}{625000000000000},\quad
 \frac{1249998161831}{625000000000000}.
\]
All are positive. Therefore all three possible query positions can share the exact same noisy reports at every site, repeated consistently under any noisy rereading.

Each site is the unique winner at one of these compatible queries in the true convex covered region \(\Omega\), hence the actual possible-winner set (not merely an overly large filter) contains all three sites and no others. Its unique closest pair is therefore \(A,B\). Whichever order a policy probes those two sites, it receives identical pairs of exact distances on \(q,q'\); since their unique winning labels differ, that policy cannot solve every query with just those exact probes. This remains a direct method obstruction even when the entire feasible query set is computed perfectly.

Notice
\[
 0.26<\sin50^\circ-\tfrac12=0.2660444431\ldots .
\]
Thus this is below the currently established unrestricted three-call lower threshold for pure additive noise. The mixed sufficient region previously proved reaches \(\delta/h=.248\). The closest-pair method itself cannot be extended all the way to the lower line, even if its distance inequalities are sharpened. To solve the remaining mixed interval, at minimum we need a more flexible second-probe or alternative first-probe selection, or a stronger fully adaptive lower construction.

## Replay

The companion BigInt rational code checks the three literal separation values, all nine squared distances and strict nearest labels, exact probe equalities, all three additive common-report interval inequalities, and 12 exact clipped Voronoi polygon vertices covering the full convex hull. It retains the rational hull vertices, squared-distance table, interval slacks, and the coverage maximum. The complete stock and queries are literal Euclidean coordinates; no independent score-report model or numerical sign acceptance is used.
