# Unconditional sparse horizontal widening: prediction and an opposite-prefix clock

The balance and independent-bit assumptions can **both be removed**, at the price of a very slow asymptotic rate. In the sparse horizontal widening table put D=d+1. Each label of positive weight at level i∈{0,…,d} has a vertical i-bit word Y and a horizontal (d−i)-bit word X, padded on the right with zeros to d bits. Total weight is W. Repeated addresses are allowed. A scale a∈{0,…,d} test chooses d-bit words s,t and a contiguous level interval. At the allowed levels the hits are those with

    Y=t[:i],       X[:l_i]=s[:l_i],        l_i=max(0,d−i−a).

Here [:h] means the first h bits. Write τ(r,a) for the minimum number of original labels hitting every test of mass at least r at this scale.

**Theorem.** Uniformly over every such weighted roster,

    Σ_{r=2^h, h∈ℤ} r max_a τ(r,a) = o(W D²)      as D→∞.

The shift can be chosen separately and adversarially for each dyadic threshold. This is not the transversal number of the **union** over shifts at a fixed threshold. For d=O(log N), unit weights, this rules out simultaneous full logarithms on a polynomial band via any such assignment of shifts. The result concerns the specified tests, not arbitrary geometric realizations with extra available ball queries.

The proof uses constants nested as a tower. First choose ε=1/n≤1/32, hold it fixed, and only then send D to infinity. All O constants below outside subscripts are absolute. We prove an integrated cost O(ε W D²)+O_ε(WD).

## 1. One fixed window and the only information cost paid across shifts

Put σ=ε², n₀=1/σ and

    ρ=σ/(10+2 ceil(log₂ n₀)),   H=ceil(4/(ρ² σ³)),
    L₀=1,     L_{u+1} a multiple of L_u at least 128·2^{L_u} σ^{−5},
    M=L_H,     η=σ⁴ 2^{−2M−6}.

Take the least permitted multiple, for definiteness. Partition the levels consecutively into macroblocks of M, padding the last with empty levels of l_i=0. Assume D≥M. In each macroblock [f,e] and each fixed Y[:f], work with its weight law. At fixed shift further condition on X[:l_e]. Call this a macro-pool. Its pooled law π of the refinement X[l_e:l_f] need not have any regularity.

A node means a full Y (length specifies i) in a macro-pool. A cell is the entire set at the node with a fixed X[:l_i]. These are exactly the all-or-nothing pieces at that scale. Call a node defective if its conditional law of the refinement differs from π in total variation by more than η.

As in the sparse information argument, Σ_a W_def(a)≤M² W/(2η²) with natural logs. Indeed before fixing the horizontal prefix, the mean KL divergence for that shift is I(Y;X[l_e:l_f] | X[:l_e]). Each bit's chain-rule term occurs at most M times across shifts. Given Y[:f], there are fewer than 2^M full vertical words including the length (or at most that many). Use Pinsker and sum over disjoint groups. Buy one representative of every defective cell of weight ≥ε r/D. Even paying for all shifts, a cell of weight w costs at most 2Dw/ε integrated over dyadic r. This is O_ε(WD) for the entire defective step.

## 2. Predicting a multiplicative size class, not a bit pattern

Fix a shift. At level i of each macro-pool define p_i(v)=π[X[:l_i]=v], using the already fixed prefix. On a random pooled word let Z_i=floor(log₂ p_i(X[:l_i])). Zero probabilities are ignored. For each u use the aligned subblock of length L_u containing i within the macroblock; let e_u(i) be its end. Define q_u to be the probability vector of Z_i conditional on X[:l_{e_u(i)}]. These are nested predictions, from exact observation at u=0 to the unconditional law at u=H. By conditional expectation orthogonality,

    Σ_{u=0}^{H−1} E_π ||q_u−q_{u+1}||₂² ≤ 1.

This is just telescoping expected squared norms of probability vectors, even with extremely many possible bins. Average over all macro-pools and nodes with their original weights, still evaluating each expectation under its pool π at the relevant i. Choose one u with weighted sum ≤W/H. Put ℓ=L_u and L=L_{u+1}. In the following, blocks have length L and microblocks length ℓ. **One u works for the whole table at this shift.**

In each block fix z=X[:l_{block end}]. At each level i there, call a bin significant if q_{u+1} on this z gives it probability ≥ρ. Call this forecast bad if

    E_π[ ||q_u−q_{u+1}||₂² | z ] > ρ² σ²/4.

Null z may be treated as bad. Under the original weights, the total mass of nondefective cells with bad forecasts is at most (σ+η)W. Indeed Markov under π, with the chosen weighted expectation, gives 4W/(Hρ²σ²). For each node separately the event depends only on the refinement, so changing to its actual law costs at most η times its weight. This step does not assume uniform distribution of node weights across a block.

For each fixed z and position i define a skip indicator S_i on the queried horizontal prefix v=s[:l_i]. At a bad forecast set S_i=0 (that level will be inactive). Otherwise set S_i=1 if the prefix has zero pooled probability, or if either

* some significant bin has q_u probability <ρ/2 at the microblock's ending prefix, or
* the conditional probability of v given that microblock's ending prefix is below σ²2^{−ℓ}.

If an intermediate prefix has probability zero use S_i=1. Every test of S_i uses only v. Under π given any positive z the skip probability is at most 2σ². Indeed the first nontrivial event forces squared discrepancy at least ρ²/4. The second uses at most 2^ℓ extensions per conditioning prefix. Moreover, when the forecast is good and S_i=0, any significant bin containing a positive p_i(v*) satisfies

    p_i(v) ≥ σ² 2^{−ℓ−1} p_i(v*).                                 (1)

Some extension of the microblock's ending prefix lies in that bin, hence its parent probability is at least p_i(v*)/2. Apply the conditional lower bound in the second skip test. This prediction is deliberately coarse. The huge price 2^ℓ will be paid only at sparse lattice crossings, **not** once per skip.

## 3. Direct purchases at fixed threshold

With the defective step in force, also buy one representative of every cell of mass >r/(εD), costing ≤ε WD/r. Call masses in [εr/D,r/(εD)] moderate. A missed heavy query must have at least (1−ε)εD moderate hits counted in **levels**, as each of its ≤D light hits has mass <εr/D.

Buy all nondefective moderate cells satisfying any of these conditions:

1. A bad forecast, or p_i(v)<σ2^{−M}. The latter class has pooled mass ≤σ at that node by counting extensions, hence actual probability ≤σ+η.
2. After excluding those classes, Z_i is not significant. Indeed if the node has weight w, every remaining moderate cell has pooled probability between εr/(2Dw) and 2r/(εDw), because the absolute atom error is ≤η and thus relative error ≤1/2. This interval meets at most 10+2 ceil(log₂ n) bins. At each z their nonsignificant mass totals ≤σ. Integrate over z and transfer to the actual node at cost η.
3. The number of skips **strictly after i** through the end of this L-block exceeds εL/8. This event is visible on v because all later tested lengths are shorter or equal. Under π it has probability at most 16σ²/ε by the skip bound and Markov, and again the actual probability is at most 16σ²/ε+η.

These discarded classes have actual weight O(σ W). Each purchased cell has weight at least εr/D. Thus their combined cost is O(ε WD/r).

## 4. The opposite-prefix clock

Fix a block, its macro-pool and z. A vertical node there (full y at level i restricted to z) is active, A_i=1, if it has at least one moderate cell not already bought in the preceding steps. Otherwise A_i=0, also at padded levels. Thus A_i is a function of the vertical prefix t[:i] alone once the pool and z are fixed. Every active node has good forecast and a witness v* with significant bin and p_i(v*)≥σ2^{−M}. Consequently on **every** nonskipped prefix v there, (1) and η imply positive actual cell mass at least

    σ² 2^{−ℓ−3} ε r/D.

Indeed p_i(v)≥σ³2^{−M−ℓ−1}, more than 2η, and both probabilities transfer within a factor two at this node.

For an actual query in this block form the integer clock

    C_i = Σ_{j≤i} A_j + Σ_{j>i} S_j ,

where both sums stay within the block. Before its first level the clock is the total number of skips. At each level it changes by A_i−S_i. A positive step occurs only at an active, nonskipped cell. **Both clock endpoints on this step are known at that cell**, since past activations use shorter vertical prefixes and future skips shorter horizontal prefixes. No future vertical choice or past horizontal refinement is needed.

Choose an offset uniformly modulo B=εL/8. Buy a representative in every such positive-step cell for which (C_i−1,C_i] meets the lattice of this offset and period B. All such cells are disjoint over the rosters being tested at this fixed shift: the level, pool, z and both needed prefixes are fixed by the label. Expected cost is bounded by

    (8/(εL))·2^{ℓ+3} WD/(σ² εr) ≤ ε WD/r

by the tower choice. Null z have no active levels requiring purchase. There are no charges per skip.

For any previously missed heavy query, one of the at most ceil(D/L) blocks contains ≥(1−ε)εL/2 moderate hits. Start just before the earliest of these and stop at the end of the allowed interval in that block. That first hit was not bought, so there are at most εL/8 subsequent skips; the initial step may itself skip. Every moderate hit in this segment is active. The net rise is ≥(1−ε)εL/2−εL/8−1>B. A lattice point is crossed upward for every offset, and the cell at this crossing is in the query. This proves correctness even if the path repeatedly moves backward. Taking offsets of at most expected cost gives the desired fixed-threshold bound.

## 5. Integration

Merge duplicates at identical complete addresses and levels; one representative suffices and there are at most D·2^d distinct labels. For r≤W/(D·2^d) simply take all of them, charging ≤2W in total. Above W the cost is zero. Only O(D) dyadic thresholds remain; at each take a maximizing shift. The defective purchases have already been integrated across **all** shifts and thresholds, and the remaining costs contribute O(ε WD²). Sending D to infinity before ε to zero proves the claim. The proof is existential; its scale constants do not imply a practical finite-size savings.
