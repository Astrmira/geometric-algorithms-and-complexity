# Inflection-stationary middle switches: no directed two-by-two, and superincreasing time gaps

Use the stationary cubic bank notation \(r_i\), rate \(C_i\), and \(g_i=r_i'+C_i\). Consider a genuine ordinary lower-envelope switch \(H\to R\) at time \(\tau\), assumed stationary and a simple middle root of the cubic comparison. Add the extra restriction that the switch coincides with the inflection of this comparison: \((r_R-r_H)''(\tau)=0\). Such edges are a restricted part of the common-shift retained-donor stationary model.

Since the middle root is a downward crossing of \(q=r_R-r_H\), its leading coefficient is positive. Set \(k=3(A_R-A_H)>0\) and \(d=C_R-C_H=-q'(\tau)>0\). The exact comparison is
\[
 q(x)=\frac{k}{3}(x-\tau)^3-d(x-\tau),\qquad
 g_R-g_H=k(x-\tau)^2 .
\]
Write \(s=d/k>0\) and \(w=\sqrt{3s}>0\). The other two roots are precisely \(\tau-w,\tau+w\). Thus the signs of \(q\) are negative, positive, negative, positive on the four consecutive intervals.

## Source and sink gap laws

Suppose two such actual outgoing switches have the same source \(H\), different sinks \(R_1,R_2\), and times \(\tau_1<\tau_2\). At \(\tau_1\), \(H=R_1<R_2\), so the second comparison \(r_{R_2}-r_H\) is strictly positive there. Since this time is before its central root, it must lie between its left outer root and its central root; hence \(\tau_2-\tau_1<w_2\). At the later \(\tau_2\) the first sink \(R_1\) is strictly above \(H\), so the first comparison is positive after its central root, requiring \(\tau_2-\tau_1>w_1\). Therefore
\[
                w_1<\tau_2-\tau_1<w_2 .                  \tag{1}
\]

For two such switches with the same sink \(R\) and distinct sources \(H_1,H_2\) at \(\tau_1<\tau_2\), use the outsider *source* comparisons at these times to obtain instead
\[
                w_2<\tau_2-\tau_1<w_1 .                  \tag{2}
\]
These are strict consequences of real ordinary envelope ties, not just pair-polynomial information.

In an increasing sequence of actual outgoing edges of one source, (1) applies to every pair (there is only one middle root for a fixed polynomial pair). For \(1<j<m\), use the pair \(1,j\) and the pair \(j,j+1\). It follows that
\[
 \tau_{j+1}-\tau_j>w_j>\tau_j-\tau_1 .
\]
Every successive gap after the first is greater than the entire previous span. The source's times are superincreasing about its first event. Dually, in a sink's time sequence every earlier gap is greater than the entire remaining span to its last event. Thus for any label with \(m\ge2\) outgoing edges,
\[
 \tau_m-\tau_1\ \ge\ 2^{m-2}(\tau_2-\tau_1)
\]
(strict for \(m\ge3\)), and similarly for incoming edges with the chronological reversal. This is a severe scale requirement, though without bounds on the temporal spread alone it does not give an absolute degree bound. For example, if the span of the monitored time window divided by its minimum positive spacing is \(S\ge1\), the out- and indegrees of these edges are each at most \(2+\log_2 S\).

## No complete directed two-by-two of such real switches

Suppose distinct sources \(H_1,H_2\) and distinct sinks \(R_1,R_2\) have all four actual directed edges \(H_i\to R_j\) of the above type. Write their times \(t_{ij}\), positive leading weights \(k_{ij}\), positive rate differences \(d_{ij}=C_{R_j}-C_{H_i}\), and ratios \(s_{ij}=d_{ij}/k_{ij}\). All four times are distinct because an ordinary two-label switch at a given time cannot be two different actual switch events.

The quadratic identity
\[
 (g_{R_1}-g_{H_1})+(g_{R_2}-g_{H_2})
 =(g_{R_2}-g_{H_1})+(g_{R_1}-g_{H_2})
\]
implies that the weighted two-point distributions at times \(t_{11},t_{22}\) and \(t_{12},t_{21}\) have the same total weight, mean and variance. Their total weight is positive, and their variance is strictly positive. If a two-point probability distribution has mean \(\mu\), left endpoint \(l<\mu\), right endpoint \(r>\mu\), its variance is exactly \((\mu-l)(r-\mu)\). Thus when the left endpoint of one distribution is smaller than the other, its right endpoint is also smaller. The four distinct endpoints interleave. Its left-endpoint weight fraction \((r-\mu)/(r-l)\) is strictly smaller as well, since the left distance is larger and the right distance smaller.

Relabel rows and columns if necessary so \(t_{11}\) is earliest. There are two cases.

* If \(t_{11}<t_{12}<t_{22}<t_{21}\), the same-source increasing and same-sink decreasing ratio orders (1),(2) imply
\[
 s_{22}<s_{21}<s_{11}<s_{12}.
\]
The left-endpoint weight comparison gives \(k_{11}<k_{12}\), and total weights are equal. The off-diagonal distribution has larger ratios at its respective left and right endpoints than the diagonal one, and puts strictly more weight at the larger-ratio left endpoint. Explicitly, using \(K=k_{11}+k_{22}=k_{12}+k_{21}\),
\[
 k_{12}s_{12}+k_{21}s_{21}
 > k_{12}s_{11}+k_{21}s_{22}
 > k_{11}s_{11}+k_{22}s_{22}.
\]
* If \(t_{11}<t_{21}<t_{22}<t_{12}\), the orders are
\[
 s_{21}<s_{11}<s_{12}<s_{22}.
\]
Here \(k_{11}<k_{21}\), so the diagonal has larger ratios at both respective endpoints and more weight on its larger-ratio right endpoint. The strictly opposite weighted inequality follows.

Both contradict
\[
 k_{11}s_{11}+k_{22}s_{22}
 = d_{11}+d_{22}=d_{12}+d_{21}
 = k_{12}s_{12}+k_{21}s_{21},
\]
the telescoping of the label rates. Thus a complete directed two-source/two-sink graph of these actual inflection-stationary central switches is impossible. The argument uses the stationary polynomial identity and real outsider signs at every edge; it is not a generic sparsity bound for arbitrary cubic comparisons.

## Negative control: a genuine directed bipartite six-cycle

The six-label integer stationary bank in data.json realizes six distinct directed actual inflection-stationary middle-root switches, all between the three sources \(H_0,H_1,H_2\) and three sinks \(R_0,R_1,R_2\), with edge set
\[
 H_0R_0,\ H_1R_0,\ H_1R_1,\ H_2R_1,\ H_2R_2,\ H_0R_2 .
\]
The event times respectively are \(-1,-3/5,-1/5,1,3/5,1/5\). The direct coefficient identities and all strict outsider and derivative signs are checked exactly. Thus the preceding obstruction cannot be promoted to a forest claim about this subclass; longer cycles are possible. No unrestricted linear upper is inferred from the forbidden four-edge directed graph.

An independent private guard after each event, as in the nonplanar stationarity packet, makes that switch an actual retained entering endpoint of an exact equal-width common-shift forward mark. All six selected inflection comparisons are therefore genuinely used by marked pairs, though the private exiting guard comparison need not be at its own inflection. The stationary midpoint bank itself retains the six exact central-inflection identities. The old/new banks preserve the stationary middle-root edge as a genuine ordinary aligned switch; the added quadratic stationary perturbation need not preserve the old/new difference's inflection time, so the inflection statement is specifically about the stationary midpoint representation.

## Replay

Run python check.py. It constructs the literal integer stationary comparison bank, verifies each pair tie, negative derivative of sink-minus-source, inflection second-derivative zero, precise square identity for the stationary difference, and exact strict outsider signs. Every pair sharing a source or sink is tested against the squared gap inequalities (1),(2). It then constructs physical private guards, chooses a rational common shift from strict Bernstein margins, and verifies each full actual marked run, endpoint donor identity, equal width and disjoint closed combined span in both banks, with no numerical tolerance.
