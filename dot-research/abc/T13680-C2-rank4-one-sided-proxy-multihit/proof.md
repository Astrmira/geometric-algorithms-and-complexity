# 264. One-sided approximate sign-rank-four proxies for strong nets

This is a general finite-hypergraph transfer, and applies without any geometric or coordinate-precision assumption on the true range family. Its application to the critical reverse-bit band is a robustness lower bound on proxies, not a lower bound on actual ordinary balls.

## Theorem

Let X be a ground set of N labelled points, A_q true ranges, and fix k>=1. Suppose for every true range with |A_q|>=k there is an associated proxy B_q⊂X satisfying

    |B_q| >= m,     |B_q \ A_q| <= t,

where m>=1 and 0<=t<m are integers uniform over these heavy queries. Assume the proxy incidence matrix on all these rows and all N labels has real sign rank at most four (strict positive entries define proxy membership). Then the true strong-net minimum obeys

    tau_k(A) <= min{N, C (t+1)N/(m-t)},                        (1)

with an absolute constant C. More generally if the proxy rows are partitioned into s fixed families each of sign rank at most four, the same bound holds with factor s. No condition is imposed on the number of true labels missed by a proxy except the explicit mass lower bound m (e.g. m>=c k). The false-positive condition is one-sided.

## Proof

Use the general result of packet 262: any finite labelled sign-rank-at-most-four incidence system has a strong net of size at most C N/h at any positive integer threshold h. Its proof uses a generic nonvanishing homogeneous coordinate, two affine charts in dimension at most three and the classical linear strong-net theorem for affine 3D halfspaces. Restricting a sign matrix to any remaining substock cannot increase its sign rank; repeated label values are handled by strict perturbation as in 262.

Start with no selected labels. Repeat t+1 times: on the currently unselected substock, choose a strong net for all residual proxy ranges containing at least m-t labels, at cost at most C N/(m-t) in that round. If this threshold exceeds the current substock size there are no such ranges; do not add labels in that round. All round nets consist of labels not previously selected.

For a given original proxy B_q of size at least m, if its currently selected count is at most t, its residual size is at least m-t, so the next round gives it a new selected label. After t+1 rounds its total selected count is at least t+1, whether or not it ever crossed the target earlier. At most t of these labels lie outside the true range A_q, hence at least one lies inside A_q. Every heavy true query is therefore hit by the union. Its size is bounded by the sum of the round costs and cannot exceed N. This proves (1). For s separate proxy families apply the same theorem to each and unite their nets; every true heavy query belongs to one of them.

## Consequence: critical digital bands cannot have a nearly lossless rank-four proxy

Use the isolated reverse-bit critical band on N=2^n labels. At k_n=ceil((n-1)/4), 254 theorem (3) gives tau_(k_n)>=N/8; the exact restricted sign matrices themselves have VC dimension three for n>=4 (259) and sign rank at least five for n sufficiently large (262).

Suppose a sign-rank-at-most-four proxy family on these same labels retains at least m>=c k_n labels for every k_n-heavy true band, for a fixed c>0. Here retaining mass means specifically |B_q|>=m; the proxy need not be an inner range and may omit arbitrary true points. Let t be its maximum number of false-positive labels over the heavy queries. If t>=m the claimed leakage lower already holds. Otherwise (1) and the critical hitting lower give

    1/8 <= C (t+1)/(m-t),
    (8C+1)t >= m-8C.

Hence t=Omega(k_n) as n→infinity. In particular no rank-four proxy which maintains this mass and has uniformly o(k_n) false positives can preserve the relevant critical hitting geometry. This also holds for a fixed finite number of such proxy families, with constant depending on that number.

More generally on a true range family with tau_k >= c' (N/k) ln(N/k) and m>=c k, the same inequality implies that a uniformly o(ln(N/k)) false-positive proxy is impossible whenever t<=m/2: (1) would give O((t+1)N/k)=o((N/k)ln(N/k)). If t>m/2 then the proxy leakage is already a substantial fraction of its mass. These are necessary lower bounds on approximate sign-rank-four representations, including arbitrary nonlinear feature maps followed by a rank-four sign factorization; they are not statements about a given coordinate approximation or sphere centers.

The mass assumption is essential: taking every B_q empty would have no false positives and would convey no hitting information. Likewise the t<m condition is needed for the iteration. The proof does not replace a false-positive bound with a symmetric-difference percentage unless that percentage yields the required one-sided count and explicit mass. It gives no obstruction to sign-rank-five proxies or to genuine R³ balls, whose homogeneous lift dimension is five. It does not claim a bound when only the average over rows satisfies the leakage condition.

## Native control

The independent script generates finite integer rank-four strict proxy signs, removes at most t proxy positives per row, and iterates exact finite minimum nets on the residual labelled stock. It checks t+1 distinct selected proxy hits and at least one true hit per heavy row. The proof uses the general linear strong-net theorem, not a finite maximum inferred from the control.
