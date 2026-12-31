# Quantitative, group-independent low-entropy Shannon EPI

This short independent addendum strengthens the entropy claim of compact_asymptotic_young_entropy_rankone_final/proof.md. For any nontrivial compact connected group G with probability Haar and independent probability densities f,g of finite entropy h(f),h(g), put M=min{−h(f),−h(g)}. For M sufficiently large, define

    a=exp(−M/2), 
    P_M=(log 2+1/e)/M + 2a/(1−2a),
    Φ(P)=−P log P−(1−P)log(1−P)+P log 2.

Then

    exp(2h(f*g))/(exp(2h(f))+exp(2h(g)))
       ≥ exp(−2 Φ(min{P_M,2/3})) = 1−O(log M/M),

with absolute constants, uniformly over all nontrivial compact connected groups and arbitrarily different input entropy scales. When P_M≥2/3 the formula gives a weaker valid bound. The theorem is stated for M large enough that a<1/4; the asymptotic consequence is the main point.

Proof. If the ratio on the left is ≥1 there is nothing to prove. Otherwise its logarithm gives h(f*g)≤max{h(f),h(g)}+(log 2)/2. Pass to the symmetric decreasing rearranged densities on the probability circle using the established ordered compact-connected-group rearrangement: h(arranged convolution)≤h(original convolution), and both input entropies are unchanged. Relabel the inputs in this circle comparison so h(f)≤h(g) (circle convolution commutes even when the original group does not).

Let d be the rearranged f mass outside |x|≤a. As in §4 of the previous packet, monotonicity bounds f≤1/(2a) in its tail, so the normalized tail f_1 has entropy≥log(2ad). Split f into its inner and outer pieces and use concavity of entropy plus monotonicity under independent convolution. We obtain

    h(f*g)−h(g) ≥ d(−h(g)+log(2ad))
                 ≥ (M/2)d + d log(2d).

This holds with d=0 by continuity. The elementary bound d log(2d)≥−1/(2e) now yields d≤(log 2+1/e)/M. Notice that only the lower-entropy rearranged input needed this concentration estimate, so no bound on the input entropy difference is assumed.

For independent real representatives X,Y in (−1/2,1/2], put S=X+Y, Z=S mod 1 and K=S−Z. Except for the event |X|>a, wrap requires |Y|≥1/2−a. By symmetric monotonicity and normalization, g(y)≤1/(1−2a) on this boundary layer of total length 2a. Therefore Pr(K≠0)≤d+2a/(1−2a)≤P_M. As K∈{−1,0,1}, its entropy is bounded by Φ(Pr(K≠0)); Φ increases up to 2/3 and thereafter decreases. Thus H(K)≤Φ(min{P_M,2/3}). The exact entropy identity h_R(S)=h_T(Z)+H(K|Z) and the real one-dimensional Shannon EPI imply the asserted lower bound for the rearranged circle ratio, hence also for the original group ratio. As M→∞, P_M=O(1/M) and Φ(P_M)=O(log M/M). No smoothness, local support, or comparison of exponent limits is used.

Dependencies: compact_asymptotic_young_entropy_rankone_final/proof.md §§1,4; the previous ordered rearrangement theorem and classical real Shannon EPI. This is a quantitative rank-one statement, not the conjectured higher-codimension EPI bound.
