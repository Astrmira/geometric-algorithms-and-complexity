# The pressure theorem survives arithmetic carries

**Theorem (full quasi-Bernoulli extension of the preceding proof).** Let \(b\ge2\) be an integer base and any digit alphabet \(D\subset\{0,\ldots,b-1\}\) of size at least two. Let the cylinder masses of a full-support digit-sequence law satisfy the quasi-Bernoulli condition \(C^{-1}p_up_v\le p_{uv}\le Cp_up_v\) for all finite allowed words. Within a sample observation digits may be arbitrarily correlated subject to this uniform condition; the n infinite sequences are mutually iid. Map each to its ordinary base-b angle in turns on the unit circle. Coding endpoints have probability zero by uniform exponential cylinder decay. There is **no no-carry or support-separation assumption**.

For level k write \(B=b^k\) and regard each prefix u as its integer bin index \(i\in[0,B-1]\), with bin mass \(p_i\) (zero if the word is not allowed). Use actual ordinary integer sums:
\[
 W_k(s)=\sum_{i+j=s}(p_i p_j)^3,\quad
 Z_k(q)=\sum_{s:W_k(s)>0}W_k(s)^q,\quad
 \mathcal P(q)=\lim_{k\to\infty}k^{-1}\log Z_k(q).
\]
Then pressure exists, is continuous and strictly decreasing, with unique zero \(q_*\in[1/6,1/3]\). The minimal physical SPD pair palette satisfies
\[
 E(P_n)=n^{6q_*+o(1)}
\quad\text{in probability and expectation}.
\]
The same pressure root results from using cyclic sums modulo \(b^k\) or from smoothing each prefix mass by its two neighboring bins. In particular this proves the earlier C1 thermodynamic pressure conjecture for this entire quasi-Bernoulli class, including ordinary full-circle positive Markov sampling with carries. General non-quasi-Bernoulli Gibbs/cylinder laws, constrained processes without this uniform full-support property, and nonstandard overlapping geometric codes remain open.

This supplement preserves the original simpler no-carry proof (proof.md) but establishes the stronger result independently of prefix separation. It uses the exact circular pair Voronoi-angle criterion already proved.

## 1. Pressure with a carry

Full support on \(D^\mathbb N\) and quasi-Bernoulli as in the preceding proof give fixed \(0<\delta\le\rho<1\) such that every allowed bin satisfies
\(\delta^k\le p_i\le\rho^k\).
For high length k and low length l, concatenated indices have form \(i_H b^l+i_L\). An actual integer sum S of two concatenated indices can be decomposed as
\[
 S=s_H b^l+s_L,\qquad 0\le s_H\le 2b^k-2,\quad0\le s_L\le 2b^l-2.
\]
There are at most two decompositions because the low block sum has only its residue modulo \(b^l\) and possibly that residue plus \(b^l\). For each such decomposition the high and low ordered pair representations concatenate freely. Quasi-Bernoulli therefore gives
\[
 W_{k+l}(S)\ \asymp_{C^6}\
   \sum_{s_H b^l+s_L=S} W_k(s_H)W_l(s_L).
\]
The right sum has at most two nonzero terms. For \(q>0\) the q-th power of a sum of at most two terms is comparable to the sum of their q-th powers with factor at most \(2^{|q-1|}\); for \(q=0\) the count has the same bounded comparison. Consequently
\[
 |\log Z_{k+l}(q)-\log Z_k(q)-\log Z_l(q)|
 \le K(q):=6q\log C+|q-1|\log2 .
\]
The bounded-defect Fekete argument yields the limit and \(|\log Z_k-k\mathcal P(q)|\le K(q)\). The same exponential bounds on positive W as in the no-carry proof hold: \(W_k(s)\ge\delta^{6k}\) for accessible s, \(W_k(s)\le\rho^{4k}\). Thus pressure is continuous strictly decreasing with nonzero slope bounds. At \(q=0\), there are at least \(|D|^k\) distinct diagonal integer sums \(2i\), so pressure is positive. At \(q=1/6\) the diagonal contributions imply \(Z_k\ge\sum p_i=1\); at \(q=1/3\) the l3 norm in each sum class is at most the total ordered pair mass, so \(Z_k\le1\). Thus a unique zero lies in \([1/6,1/3]\). This includes the possibility that it is an endpoint. For the cyclic analogue \(W_k^{\rm cyc}(s)=W_k(s)+W_k(s+B)\) (out-of-range terms zero), the same finite two-term comparison shows its q-power partition sum differs by at most a constant factor; its pressure is identical.

## 2. Smoothed-bin hierarchy gives a valid physical upper with no prefix gaps

For each level k use cyclic equal bins of angular length \(b^{-k}\) in turns. For a bin i, let its neighborhood be the union of itself and its two immediate neighboring bins (take distinct bins if B is tiny). Write \(m_i\le p_{i-1}+p_i+p_{i+1}\) for its mass and call the neighborhood active if it contains at least three sample observations.

For each sample point take the least level k at which its centered neighborhood (the bin containing the point plus its two neighbors) contains at most two observations. For n≥3 this level is positive and finite because the entire circle is level zero, distinct points are eventually separated, and the bin neighborhoods shrink. At least one immediately adjacent cyclic sample neighbor is outside that neighborhood. To get from the point to an outsider on that side requires passing through an adjacent full bin, so that one-sided angular gap is at least \(b^{-k}\). Its open angular Voronoi interval contains a one-sided angular interval of length at least \(b^{-k}/2\) rooted at the point.

For a nonadjacent pair choose the coarser of their two such levels k. The sum of their Voronoi intervals contains a one-sided interval of length at least \(b^{-k}/2\) from the pair angular sum. At parent level k−1 both centered neighborhoods are active, because neither point yet had a sparse neighborhood. Both points themselves are in the respective central parent bins. Their sum belongs to the corresponding **cyclic central-bin sum interval** of length \(2b^{-(k-1)}\). Lay a uniform mesh of spacing less than \(b^{-k}/4\) on that interval enlarged on both sides by \(b^{-k}/2\); modulo one turn this costs \(O_b(1)\) doubled major-axis directions. If the interval wraps around, the same statement on the angular circle holds. The exact circular Voronoi-sum pair criterion says a direction in the allowed one-sided interval genuinely selects the nonadjacent pair, at any prescribed fixed nonround aspect. Adjacent pairs are selectable by any shape.

Thus the palette count is at most constant times one plus the sum, over parent levels, of distinct cyclic central-bin sums represented by two active neighborhoods. Neighborhood pairs with overlapping bin sets have only a fixed number of choices per active neighborhood (at most five on a cyclic line of bins). Each point belongs to at most three such neighborhoods, so there are at most n active neighborhoods; their expected count also has a fine-level exponential bound below. For pairs of disjoint neighborhoods, simultaneous activity probability is at most \(C n^6 m_i^3m_j^3\) by distinct observation labels. For fixed cyclic sum s, occurrence of one such represented pair is therefore bounded by
\[
 \min(1,Cn^6\widetilde W_k(s)),\qquad
 \widetilde W_k(s)=\sum_{i+j=s\bmod B}m_i^3m_j^3.
\]
Use \((a+b+c)^3\le9(a^3+b^3+c^3)\). It gives
\[
 \widetilde W_k(s)\le81
 \sum_{r,t\in\{-1,0,1\}} W_k^{\rm cyc}(s+r+t).
\]
For \(0<q\le1\), subadditivity of q-th powers on nonnegative entries and cyclic summation bound its power partition sum by a factor \(81^q\cdot9\) times the ordinary pressure partition sum. Conversely \(m_i\ge p_i\) gives the reverse partition inequality up to the cyclic factor. This establishes identical pressure under smoothing, independent of whether neighboring symbolic cells have comparable masses.

At \(q=q_*\), using \(\min(1,z)\le z^{q_*}\) and the bounded-defect pressure estimate, the disjoint-neighborhood expected represented sum count per level is \(O(n^{6q_*})\) uniformly. Overlapping-neighborhood sum count is \(O(n)\) per level. The tail after a sufficiently large constant times \(\log n\) is negligible: expected active-neighborhood count is at most \(C n^3\sum m_i^3\le C' n^3\sum p_i^3\le C' n^3\rho^{2k}\), and disjoint active-pair count is at most \(C n^6(\sum m_i^3)^2\le C'n^6\rho^{4k}\). Geometric sums give the tail bound. Thus the expectation is \(O(n^{6q_*}\log n)\), and Markov supplies the high-probability exponent upper. No artificial separation, metric perturbation or equal-mass requirement was imposed on neighboring bins.

## 3. Long block lower with exponentially bounded carry collisions

Fix a block length L and treat every allowed word u of length L as its ordinary integer block digit \(i\in[0,b^L-1]\) of positive weight \(p_u\). Define \(q_L\) by \(Z_L(q_L)=1\); it lies strictly between \(1/6,1/3\) for a nontrivial alphabet (diagonal and off-diagonal representations give strict inequalities at these endpoints). Pressure comparability gives \(q_L\to q_*\) as L grows. At this one-block level, ordinary integer complements are unique for fixed sum digit, whether that sum exceeds the block radix or not.

As in the weighted no-carry proof, take Gibbs sum distribution \(\pi_s=W_L(s)^{q_L}\) and conditional ordered pair distribution \((p_up_v)^3/W_L(s)\) for block digit pairs adding to s. The resulting target joint block-pair type is symmetric and strictly positive over all pairs. Let \(P_L=-\mathbb E\log p_u=-\mathbb E\log p_v\), \(H_c=H(u,v\mid s)>0\), \(H_\pi=H(s)\), and \(a_L=6/(6P_L-H_c)\). The Gibbs identities give \(a_L H_\pi=6q_L\). As the second block is uniquely determined by the first and the sum, \(H_c=H(u\mid s)\le H(u)\le P_L\), so
\(a_L\le6/(5L|\log\rho|)=O(1/L)\).

Choose small fixed \(\epsilon_0>0\), \(a=(1-\epsilon_0)a_L\), and number of blocks \(k=\lfloor a\log n\rfloor\). Approximate the joint block-pair type by integer counts, with bounded rounding errors. For every block sum sequence of the induced sum type, the prescribed ordered representation class has \(\exp(k H_c-O(\log k))\) elements by conditional multinomial counts and at most a constant factor 2 redundancy when unordered. The two block-prefix sequences are distinct, since the positive type uses off-diagonal block pairs. For this **fixed block sum sequence**, the unordered distinct-cell pairs form a matching: complement is fixed coordinatewise as block integers. This fact does not require its block sum representation of the entire integer sum to be unique.

The product of the auxiliary block masses for each such cell is \(\exp(-kP_L+O(1))\). Its actual correlated cylinder mass is at least \(C^{-(k-1)}\) times that value. Poissonize at mean n/2 and define activity as at least three actual points in a cell. Distinct cell counts are independent Poisson, and the activity probability is at least \(c\min(1,\lambda_0^3)\) with \(\lambda_0=\Theta(n e^{-k(P_L+\log C)})\). Thus each matching has a successful active edge with probability tending to one, uniformly in the block sum strings of the chosen type: if \(\lambda_0\) is bounded below its edge count increases without bound; otherwise its mean active edge count is at least
\[
 n^6 \exp(k(H_c-6P_L-6\log C)-O(\log k))
 =n^{6\epsilon_0-6a\log C-o(1)}\to\infty
\]
for sufficiently large fixed L. The number of block sum sequences of this type is \(\exp(kH_\pi-O(\log k))=n^{(1-\epsilon_0)6q_L-o(1)}\), so their expected fraction failing activity tends to zero. By Markov, with high probability at least half have a real active representation.

Now restore arithmetic carries **across** blocks instead of pretending the block sum strings are one-to-one. Put \(B_L=b^L\). Their final ordinary integer sum is \(\sum_{j=1}^k s_j B_L^{k-j}\), with each block sum \(s_j\in[0,2B_L-2]\). For any fixed final integer, select its least significant block sum: its residue modulo \(B_L\) has at most two possible representatives in that interval. Given this choice divide by \(B_L\) and proceed upwards. Hence each actual integer sum has at most \(2^k\) block-sum string representations. Modulo the full bin count \(b^{kL}\), there are at most two possible ordinary integer sums in the allowed range for each cyclic residue, so each cyclic sum has at most \(2^{k+1}\) such block sequences. Therefore with high probability at least
\[
 n^{aH_\pi-a\log2-o(1)}
\]
distinct cyclic bin-sum indices have a real pair of active distinct cells.

For each index select one witnessing active cell pair and one middle observation in each cell; both of its immediate cyclic neighbors within the cell exist since occupancy is at least three. Thus its angular Voronoi cell is inside its own bin. The two middle observations are nonadjacent. The exact circular pair criterion requires a shape direction inside their cyclic bin-sum interval, of width \(2/b^{kL}\). For distinct cyclic sum indices these intervals need not be disjoint, but because their start positions are equally spaced by \(1/b^{kL}\), any one direction belongs to at most three such intervals (using closed intervals gives the same constant upper). Thus the real shape palette is at least a fixed constant times the number of represented indices. This produces exponent
\((1-\epsilon_0)6q_L-a\log2\).
The carry loss \(a\log2=O(1/L)\), and \(q_L\to q_*\); choosing first \(\epsilon_0\) small and then L large gives arbitrarily small exponent slack. Transfer from Poisson size n/2 to fixed n by monotonicity and the usual iid-prefix coupling. The lower applies with high probability and hence in mean. Combined with section 2, this proves the full extension.

## Scope

Carries cost only bounded multiplicities per long block, and arbitrary touching prefix cells are handled by the physical three-bin neighborhood hierarchy. This is why the pressure identity survives whereas a literal identification of block-sum strings with actual shape directions would have been wrong. The theorem applies to the ordinary base-b coding of a full-support quasi-Bernoulli process; it is not a statement for arbitrary overlapping non-integer iterated systems, correlations between distinct sample observations, or stationary digit systems lacking the assumed cylinder comparison.