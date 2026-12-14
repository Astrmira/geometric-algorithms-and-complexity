# Horizontal widening with arbitrarily biased independent refinements

Use [the sparse widening model](../c1-sparse-entropy/README.md): positive weights of total W, D=d+1 levels, each label at j carrying x of length d−j and y of length j; tests choose a contiguous interval of levels and compare x,y against two query words to lengths l_j=max(0,d−j−a) and j. Repetitions are allowed. Write τ(r,a) for the strong net cost at threshold r and shift a. Each positive dyadic r may choose its own a(r) without monotonicity.

Group levels consecutively in blocks of L=max(1,floor((log₂ D)/8)) levels (possibly a short last block). For each block [f,e], common vertical prefix y[:f], shift a, and common horizontal prefix z of length l_e, pool the labels having these prefixes in the block. Use their actual weight probabilities. Replace the balanced-occupancy hypothesis by this different condition:

* In each nonempty such pool X[l_e:l_f] has independent bits, with **arbitrary** biases, including deterministic bits. Here X is x padded with zeros. The biases may depend on the entire pool. There is no requirement that a particular individual vertical node have this law, or even the same support.

Then

    Σ_{r=2^h, h∈ℤ} r τ(r,a(r)) = O(W D² log(2+L)/L^{1/6}).

For d=O(log N) and unit weights this rules out full logarithms on a positive fraction of the polynomial band. There is no bound here for the union of all shifts at each r. The new case allows arbitrarily skewed refinements: for example, give each group a common x law with highly biased independent bits up to d−e and deterministic zeros thereafter, independently of the vertical path and level within that group. The original ratio condition can fail already for a single bit. Conversely a uniform affine subspace may have dependent bits, so the two theorems are complementary.

## Two regimes of horizontal information

Use natural logs in this section. For one pooled bit let p be its minority probability, 0≤p≤1/2. Give it score p for p≤1/4, and (1/2−p)² otherwise. For an independent prefix of score sum v, the probability that minus log of the observed prefix probability lies in any interval of length H≥1 is O(H/√v) when v>0.

Here is a proof to avoid any smoothness or lattice assumptions. The absolute characteristic function of the sum is bounded by

    exp(−Σ p(1−p)(1−cos(t log((1−p)/p)))),

omitting deterministic bits. The concentration is at most a constant times H times the integral of this bound over |t|≤1/H: majorize the indicator by a constant times sinc²((x−midpoint)/(2H)) and use its triangular Fourier transform. By convexity of the exponential the bound is at most the weighted average, weights score/v, of the single-bit exponentials with exponent multiplied by v/score, dropping zero-score bits. For p>1/4 the log odds are ≤ln 3 and ≥4(1/2−p); thus each integral is O(1/√v) by a Gaussian bound. For 0<p≤1/4 the log odds ω are ≥ln 3. On each period the integral is O(1/(ω√v)) by 1−cos u≥2u²/π² for |u|≤π. At most 2+ω/(πH) periods suffice. This proves the claim.

For the local analysis take B=floor(L^{1/6}) and T=L^{1/3}, with D sufficiently large. In a pool call level j deep if the score in the extension to l_j is ≥T. The remaining levels form a suffix, of total distinct bit score <T. Split that suffix consecutively into pieces of ≤B levels (only the last can be shorter). A piece [g,h] is expensive if its bit window X[l_h:l_g] has score >1/(100B). The windows are disjoint; there are at most 100BT expensive pieces, accounting for ≤100B²T levels on this path.

In each other piece retain the majority value at bits with p≤1/4 and both values elsewhere. This preferred support is consistent under taking shorter prefixes. Under the pooled law conditioned further on X[:l_h], its missed mass is ≤1/(100B) by independence and the union bound. At any level within the piece the preferred prefix probabilities have ratio ≤exp(8Σ(1/2−p))≤exp(.8)<3, where the sum is over two-value bits and we used Cauchy–Schwarz. Each preferred probability is therefore ≥1/(4m) and ≤3/m if there are m preferred prefixes there.

## Passing to actual nodes, before choosing any net

For every group with common y[:f], use the conditional information argument of the sparse widening proof with Y the entire vertical node including its length. Compare the law of X[l_h:l_f] after conditioning on X[:l_h] and Y against the one conditioned on X[:l_h] alone, for **each fixed** h in [f,e]. Over a, its expected KL cost is ≤L² ln 2 by the chain rule; summing h gives ≤L³ ln 2. Use total variation tolerance η=2^{−2L−4}. At each shift flag the labels failing this tolerance for **any** h. Thus Σ_a W_flag(a)≤2^{4L+9} L³ W by Pinsker, a bound which includes data-dependent choices of h.

For actually buying flagged cells, use only the needed h: h=e for deep nodes and h the end of the piece for inexpensive nodes; expensive levels need no test. Each used flag is constant within a cell (j,y,X[:l_j]), since l_h≤l_j. In particular we do not remove a finer, invisible subset from that cell. At fixed a and r take one representative in each used flagged cell of weight ≥r/(8D). This covers any test with ≥r/8 such hits by weight. Across all dyadic r the integrated cost even counting all shifts is ≤16D Σ_a W_flag(a), absorbed in the stated bound.

## One chosen shift at each threshold

Put G=ceil(D/L). The following costs are additional to the flags.

1. At expensive levels take a representative of every cell with mass ≥r/(800 G B²T). Along a single test each block has at most one pool, hence at most 100G B²T expensive levels overall. This buys all tests with ≥r/8 expensive hits for O(W G B²T/r), regardless of how weights concentrate on those levels.
2. At unflagged deep levels buy each cell of mass ≥Br/D at cost ≤WD/(Br). Also buy all such deep cells of mass in [r/(8D),Br/D). Within an actual node (j,y,z) of mass w the latter cells have conditional probabilities in [s,8Bs) for s=r/(8Dw). Their total conditional mass is
   O(log(2+B)/√T+2^Lη):
   the pooled probabilities in [s/2,16Bs] have this first bound by concentration. For actual cells in the indicated band whose pooled probability is outside the enlarged band, the actual probability is ≤2η by the additive error, and there are at most 2^L cells. Applying total variation to the first class gives the claim. Thus the second cost is O((WD/r)(log(2+B)/√T+2^Lη)). Unbought deep hits outside the flags carry <r/8.
3. At unflagged inexpensive nodes, now using the finer pool fixing X[:l_h] in the piece, buy every nonpreferred cell of mass ≥r/(8D). Its class has conditional mass ≤1/(100B)+η; the total cost is O(WD/(Br)). The remaining nonpreferred hits at such nodes carry <r/8. At a nonflagged node of mass w after coarse conditioning each of the m preferred prefixes still occurs, with probability ≤4/m, since η<1/(4m).
4. Use vertical offset rounding within each inexpensive piece, separately at fixed X[:l_h] and y[:f]. A nonflagged node there gets length 4w/m, other nodes zero. Along a vertical path concatenate these lengths starting at zero, so each node has a well-defined interval. Mark intervals containing an offset modulo r/(8G ceil(L/B)) and take representatives for all preferred prefixes at each mark. At uniform offset the total expected cost is O(WG ceil(L/B)/r). For each test the preferred prefix condition holds on a suffix of the piece, possibly empty: a disagreement with a required majority bit disappears as the tested length decreases. Thus, within the allowed levels, preferred hits lie on one interval of the path with zero lengths for unusable nodes. Their total weight is bounded by the corresponding sum of lengths. A total ≥r/8 over all pieces guarantees one concatenated segment of at least one period, which is hit for every offset. This rounds actual cell masses without changing the threshold measure.

The paid and residual classes exhaust all hits, with total residual strictly below r on any missed test. The fixed-shift costs in steps 1–4 sum to O((WD/r) log(2+L)/L^{1/6}) by the choices of B and T. Merge identical addresses and levels first. As in the sparse proof, thresholds below W/(D·2^d) cost ≤2W in total by taking all representatives, leaving only O(D) relevant dyadic thresholds for these four costs. This proves the result.
