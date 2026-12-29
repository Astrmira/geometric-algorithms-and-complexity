# A geometric linear bound via kinetic peak width, and an exact arithmetic-exceptional family

This concerns the v5 closing question on equal-width marked cubic-envelope runs. Let N be the number of distinct score-polynomial classes. An old bounded strict-winner run is paired with a new run of the same owner at separate real offsets and positive displacement; their union spans are pairwise disjoint as in Chapter 4. Let m be the number of pairs. The estimate below uses **only the old score list** and is valid with arbitrary real coefficients and arbitrary new offsets. It actually bounds all disjoint old finite endpoint pairs, even when the new widths are not considered.

## Peak-width theorem

Order the old cubic scores as p₁,…,p_N. Exclude the finite set of times at which two adjacent distinct polynomials tie. For each remaining real t, call i a peak if p_i(t) is greater than the one or two neighbors it has. Let w be the maximum number of such peaks over all these times. w is a property of the actual data, not a probabilistic assumption: it can be obtained by sorting at most 3(N−1) adjacent roots and updating signs. One may use any order and choose the most useful bound. For N≥2,
\[
2m\ \le\ (9w-6)(N-1)+3\binom{w}{2}.
\]
When w=1 this gives m≤3(N−1)/2. No splitting field, genericity, irreducibility, simplicity of ties, or restriction on offset order is needed.

**Proof.** Write J for the distinct adjacent equality times, #J≤3(N−1). In each cell of R minus J the peak labels are fixed. A peak lifetime consists of successive cells on which that label stays a peak; it is counted as one lifetime across a simultaneous or tangent event if the label is a peak on both sides. Initially at most w peaks are active. At a boundary the number of newly activated labels is at most the number of sign flips of adjacent comparisons there. Each new peak must gain at least one incoming comparison (oriented toward the higher label), and a flipped adjacent comparison gains only one head. Summed over all boundaries there are at most 3(N−1) peak births after the initial cell. This includes simultaneous sign changes; a tangency alone need not cause any birth.

Count distinct pairs of lifetimes that coexist on some open cell. Initially at most binom(w,2) exist. At each later birth, charge at most w−1 new pairs to that birth; simultaneous births can be ordered arbitrarily, charging each pair just once to its last birth. The total is at most binom(w,2)+3(N−1)(w−1). A finite endpoint of an old strict-winner interval must be a tie of distinct polynomial classes. At times outside J, all global winners (including ties) are strict *local* peaks, and the two distinct tied classes coexist as peaks on that cell. Their cubics can tie at at most three abscissae per coexisting pair of lifetimes. Adding the abscissae in J yields at most
\[
 3(N-1)+3[\binom w2+3(N-1)(w-1)]
\]
possible old endpoints. Disjoint positive-width marked spans give 2m distinct old endpoints. This proves the inequality. If the original list has duplicate score labels, collapse identical old polynomials for this endpoint count: a label duplicated identically cannot be an old strict winner and every endpoint of a strict run still ties a different polynomial class. The theorem needs no collapsing or relabeling in the **new** score list.

## Polynomial coefficient curves, regardless of affine dimension

Suppose p_i(t)=a₀(s_i)+a₁(s_i)t+a₂(s_i)t²+a₃(s_i)t³ for real parameters s₁<⋯<s_N and polynomials a_j of degree at most d, with d≥1. The coefficient curve may affinely span all four dimensions and the scores can have highly dependent or reducible comparisons. For each t outside J, all sampled forward slopes in the s-variable are nonzero. Each is a derivative value at an intermediate s. Thus the number of changes of sign among consecutive slopes is at most d−1, by the intermediate value theorem for the derivative in the gaps between the mean-value points. If there are w strict discrete local maxima including endpoints, there are at least 2w−3 sign changes (take both endpoints as maxima for the most favorable pattern). Hence
\[
                 w\le \lfloor d/2\rfloor+1.
\]
If the polynomial in s is constant at an isolated t, that t is already in J. For fixed d the theorem yields a linear marked-pair bound **on the entire parametrized class**, including singular and nongeneric members. More generally the proof requires only a bounded number of sampled derivative sign changes in some order of the labels.

## Exact quartic-nearest-position example

For any distinct real sites s₁<⋯<s_N take the genuine cubic scores
\[
             p_i(t)=t^4-(t-s_i)^4
                 =4s_i t^3-6s_i^2t^2+4s_i^3t-s_i^4 .
\]
A common cubic may be added to make every displayed score have degree exactly three. For N≥5 the coefficient points affinely span R⁴ by the Vandermonde determinant. At rational sites every rational pair difference has a rational root; all adjacent switch fields are trivial. Nevertheless the complete, whole-axis optimum, allowing all real offsets, is **exactly floor((N−1)/2)**, attained already with rational offsets when the sites are rational.

Indeed the old envelope chooses the nearest site, thus has precisely the bounded runs with interior labels 2,…,N−1 and switches z_i=(s_i+s_{i+1})/2. Two adjacent bounded runs cannot both be marked: their extended spans necessarily overlap near their shared old boundary. There are at most ceil((N−2)/2)=floor((N−1)/2) nonconsecutive interior labels. Conversely every adjacent difference u_i=p_{i+1}−p_i has derivative 4[(t−s_i)³−(t−s_{i+1})³]>0 on the whole real line. Choose positive h smaller than every interior width, let d₁=0 and set d_{i+1}−d_i=−u_i(z_i+h). Each new adjacent difference changes sign only at z_i+h; those crossings remain in order. Chaining adjacent inequalities shows that the new envelope has every old interval translated by h. Alternating interior runs give disjoint union spans and reach the upper bound. The offsets are strictly decreasing in the site order (relabel and add a common constant if desired), and rational for rational sites and h. This is a high-affine-rank, fully reducible control; it is not evidence for a universal extremal coefficient of 1/2.

The arithmetic generic theorem in the companion package yields a smaller constant for some broad inputs, but does not explain this nearest-site behavior. Conversely, not every input is known to admit an order of bounded peak width. The unrestricted C7 linear upper bound remains open.