# C1/v5: dyadic critical-window minimum nets are not necessarily nested

**Physical finite result, not a multi-scale extremal bound.** For two explicit 24-point stocks in ordinary and lifted general position in \(\mathbb R^3\), at both dyadic thresholds 4 and 8 in the v5 window \([24^{1/3},24^{2/3}]\), the independently minimum strong ball nets have **no nested pair**. The first has only one minimum 4-net, while the second has 447 minimum 8-nets: the failure is not caused merely by having a small pool from which to choose.

| stock | optimal size at 4 | number of optima at 4 | optimal size at 8 | number of optima at 8 | max intersection of an optimal pair |
|---|---:|---:|---:|---:|---:|
| seed 9 | 11 | 1 | 5 | 4 | 4 |
| seed 12 | 11 | 2 | 6 | 447 | 5 |

Both stocks have exactly 12,951 distinct ordinary open-ball traces. All coordinates, the complete lists of minimizing masks, and independent counts are in `results.json`; bit \(j\) denotes label \(j\), with labels starting at 0.

The **exact two-threshold minimax price of nesting** is \(12/11\) on both stocks. Indeed, any smaller ratio forces both sets to be separately optimal (the least positive increase at threshold 8 is \(1/5\) or \(1/6\), both exceeding \(1/11\)), which is impossible. For the upper bound each has a 12-mark 4-net containing an optimal 8-net:
- seed 9: masks 3177566 and 2100304, respectively;
- seed 12: masks 991919 and 131756.
Conversely, if the 4-net must remain optimal, the smallest contained 8-net has size 6 (seed 9) or 7 (seed 12). Both options are independently checked. Thus allowing either threshold one extra mark repairs the two-scale conflict.

## A fixed exploratory bank, not a probability law

The generator is specified verbatim in `replay.js` (uniform integer coordinates proposed by a 32-bit linear congruential generator with scale 31, rejecting failures of affine or lifted general position). Across the consecutive seeds 1–30, exactly 8 stocks (8, 9, 12, 14, 15, 16, 17, 18) have no nested optimal 4/8 pair. All 30 entries are reported, including failures to furnish an obstruction. This is not a statistically calibrated estimate of incidence under a distribution, nor a statement about larger configurations. The prior seed-16229 experiment had 49 optimal nested 4/8 pairs, providing a useful contrasting stock.

## All physical ball traces, exact arithmetic

For \(z\in\mathbb R^3\) and \(b=\rho^2-\|z\|^2\), a site is included iff \(\|p\|^2-2z\cdot p-b<0\). Site hyperplanes in \((z,b)\)-space form an essential simple arrangement because any four sites are affinely independent and no five lifted sites are affine dependent. Any actual open-ball trace is a strict pattern: slightly decreasing \(b\) excludes boundary sites while preserving all included finite sites. Conversely a pattern with at least one negative sign has positive squared radius and is physical. The empty trace is physical too.

Every full-dimensional chamber closure is a nonempty pointed polyhedron: an affine line would be annihilated by all normals, contrary to spanning of the four-dimensional space. It therefore has a vertex. Each vertex lies on precisely four site hyperplanes and their four signs can independently be chosen by perturbing these parameters slightly. Enumerating all \(\binom{24}4=10,626\) supporting quadruples, with the sixteen perturbations each, yields every physical trace. Off-support signs use the exact circumcenter formula with differences \(u,v,w\), determinant \(D=u\cdot(v\times w)\) and twice-center numerator \(h=(\|p_b\|^2-\|p_a\|^2)(v\times w)+(\|p_c\|^2-\|p_a\|^2)(w\times u)+(\|p_d\|^2-\|p_a\|^2)(u\times v)\). Since coordinates are integer and absolute values \(\le31\), \(|D|\le 6\cdot62^3<2^{21}\) and all relevant integer arithmetic is exactly representable in binary64 (absolute values below \(2^{36}\)). No approximate circumsphere test is made.

For **both** representative stocks, an independent BigInt Bareiss implementation checks all \(42,504\) five-site lifted determinants, all \(10,626\) ordinary affine determinants, all \(212,520\) signed off-support classifications, and all \(170,016\) vertex-orthant traces. The bank contains \(\sum_{i=0}^4\binom{24}i=12,951\) distinct traces, attaining the general arrangement maximum. For all other seeds the exact integer sphere construction checks every supporting quadruple and nonzero off-support power as well.

## Independent minimum-net enumeration

One implementation explicitly enumerates the uniform depth-\(k\) hitting sets by branching on an unhit edge \(E\). In a fixed label order, a solution must contain the first available label of \(E\) that it selects; branches choose one such label and forbid all earlier choices of that edge. This partitions possible solutions without duplicate complete solutions. A greedy packing of pairwise disjoint residual edges gives a sound integer lower bound, and a greedy cover gives an initial upper bound. If all residual edges have been hit, no optimum requires extra labels. Every larger open-ball trace contains an exact \(k\)-trace (strictify, slightly change the center so distances are distinct, and shrink), so this checks the complete heavy family.

The second implementation computes the maximum missed trace \(h(T)\) over submasks of every omitted set \(T\) using subset maxima over the entire \(2^{24}\) Boolean cube. Hence \(S\) is a \(k\)-net iff \(h(P\setminus S)<k\). Both exact-search implementations agree on all optimal cardinalities, counts, and literally every minimizing mask at 4 and 8 for seeds 9 and 12. Witnesses extending an optimal 8-net at threshold 4, and conversely choosing a minimum 8-net within an optimal 4-net, are checked against this full cube independently. The two sizes can coexist with one extra mark at either threshold.

## Stability against physical site motion

There are uniformly strict trace witnesses. For each supporting quadruple let \(A\) have rows \((-2p_x,-2p_y,-2p_z,-1)\), and perturb its vertex in parameter space by \(2^{-56}A^{-1}\sigma\) for each \(\sigma\in\{-1,1\}^4\). The new on-site absolute powers are \(2^{-56}\), while off-support original powers have absolute values at least \(1/|D|>2^{-21}\). Integer cofactors bounded by \(6\cdot62^3\), nonzero integer determinant, and normal \(\ell^1\) magnitude at most 187 bound the off-site perturbation by \(2^{-56}\cdot187\cdot4\cdot6\cdot62^3<2^{-25}\). Thus all witnesses have absolute squared-power margin at least \(2^{-56}\). Cramer's bound gives parameter coordinates of absolute values \(<2^{35}\). Moving each coordinate of every physical site independently by at most \(2^{-96}\) changes squared power at any fixed witness by at most \(6(31+2^{35})2^{-96}+3\cdot2^{-192}<2^{-56}\). All 12,951 traces survive, and no new traces can appear because the global arrangement bound is attained already. In particular the dyadic non-nesting is robust, rather than an artifact of ties.

**What is still open:** this refutes an automatic exact optimal dyadic-chain assumption even for free three-dimensional point sets. It does not establish a large overhead for C1's all-threshold construction, which permits the choice of different nets at different scales, nor an example sequence with growing extremal \(\tau_k\). In particular the 30 finite stocks give no asymptotic lower bound on the number of expensive thresholds.