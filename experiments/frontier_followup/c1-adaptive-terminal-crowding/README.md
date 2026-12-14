# Adaptive sheets without intermediate crowding control

This independent sharpening of the transversal-split clock trades a logarithm of the **word length** for complete freedom to overlap at all intermediate depths. It uses spatial heavy-cell representatives and a probability-preserving sibling flip. It is most useful on the polynomial threshold band. For infinite words there is **no** crowding term, even with arbitrary rotations depending on the full prefix.

## Setting and result

At every binary-pair prefix w of length i−1 fix an orthonormal pair e_w,f_w in R³. The next independent uniform bit pair b_i,c_i gives displacement 2^{-i}(b_i e_w+c_i f_w). Start at zero. Use all n levels with N=4^n equally weighted labels, or continue infinitely and take the distribution of the limit x. Write μ for the position law. In either model take a horizon l≥1 not exceeding the word length. All labels, including continuations after the horizon, are used.

Fix κ∈(0,1/2], a Euclidean κ/16-net U of unit directions of size O(κ^{-2}), q least positive with 2√2·2^{-q}≤κ/8, p=4^{-q}/2, A=64/κ, B=ceil(4A+3)^3, η=ε/B. Put

    t=ceil(6(q+1) ln(l+2)/p).
    J = maximum length of a contiguous interval in 1,…,l on which
        some ν∈U has fewer than t transverse indices, i.e. fewer than t
        indices with max(|ν·e_w|,|ν·f_w|) ≥ κ.
    Z = log₂⁺(μ(Q_l(x))/η),

where Q_j(x) is the ordinary half-open spatial cube of side 2^{-j}, grid based at zero. Both J and Z depend on the path. Then for all open Euclidean balls

    τ(ε) ≤ C_κ ε^{-1}[ log(l+2) + E J + E Z ].                          (1)

Use ε=k/N for the finite-label threshold. If every G successive splits have a transverse opportunity for each direction on every path, then J≤Gt. The same estimate works pathwise with G varying by label. With l=n, a full logarithm on polynomial thresholds and E Z=o(n) requires a positive fraction of paths admitting a macroscopic interval with only O_κ(log n) transverse indices for some direction. The interval need not terminate at n. The cost E Z charges **only** crowding at final resolution, not exact duplicates alone.

For infinite words choose l=O_κ(log(2/ε)) as in §4 to make Z=0. Thus arbitrary adaptive frames with bounded transverse gap, even without any separation, have O_κ,G(ε^{-1} log log(4/ε)) strong nets. Gaps O(l^α) throughout the first l levels, α<1, still exclude full logarithms. This is a worst-case support-net theorem, not an assertion about iid samples from that law or arbitrary thinning.

## 1. Actual heavy cells and sample cost

Select representatives hitting all spatial cells Q_j of mass ≥η for 0≤j≤l: take one support point in each inclusion-minimal such cell. The cells selected are disjoint, cost ≤1/η, and every heavy ancestor contains one. Use ball radius classes R≥A at j=0, A2^{-j}≤R<2A2^{-j} at 1≤j<l, and 0<R<2A2^{-l} at j=l. For each heavy j-cell Q take the task V consisting of its points in the union of all missed open balls of class j. There are at most (l+1)/η tasks. Every missed ball of mass ≥ε carries ≥η within some task: it meets at most B occupied cells, including the top class by bounded support.

Let W(x) be the maximum of log₂(μ(Q)/η) over tasks containing x, zero if absent. One may cover all tasks using

    O(η^{-1}[ln(l+2)+E W])

additional support points. Indeed sample with density proportional to w=1+ln(l+2)+W and size ceil(C E w/η). In a task of mass aη≥η thin by (1+ln(l+2)+log₂ a)/w. The retained count has mean at least C a(1+ln(l+2)+log₂ a), with iid conditional task law given count. The binomial and usual VC net tails for balls (note 67 §4) give failure probability ≤(l+2)^{-2}/(2a²) for hitting balls of task mass ≥η, increasing C if needed. For measurability use rational balls at half threshold. On failure add a local O(a ln(2a)) net, costing O((l+2)^{-2}) in expectation per task. It remains to bound E W.

## 2. A forbidden flip cannot often escape to light cells

For integer b≥1 put m=floor(b/6). At each j with j+m≤l and m≥q+1 consider all j-cells Q of mass ≥η2^b. Suppose x in such a Q has a missed witness of class j. Let u be the direction from x to the ball center and choose ν∈U within κ/16 of u. The center distance d is at least R−√3·2^{-j}≥R/2, by the representative in Q.

At any transverse i in [j+1,j+m−q] choose a transverse vector deterministically from ν and the prefix. The pattern “its bit is unfavorable (flipping moves toward ν), then q zero pairs” has conditional probability p. If this pattern occurs, flip just that bit and keep the rest of the word unchanged. The alternate path y may use entirely different subsequent frames. Nevertheless the vector z from x to any point of Q_{j+m}(y) differs from the signed step toward ν by at most

    2√2·2^{-i−q} + √3·2^{-j−m} ≤ κ·2^{-i}/4.

The first term accounts for both tails; the second is a whole spatial cell diameter. Thus u·z≥(1−1/16−1/4)κ·2^{-i}, while |z|≤2·2^{-i} and |z|²/(2d)≤(4/A)2^{-i}<u·z. The entire alternate cell is inside the missed ball, so has mass <η. It is within a fixed expansion of Q, say the concentric cube of side 7·2^{-j}.

For fixed b,j,i,ν the flip is measure preserving on path space: the bit is specified by the preceding prefix alone (extend by the identity if not transverse). The original position need not determine a unique path. Each expanded Q meets O(8^m) spatial cells at depth j+m. With at most 1/(η2^b) eligible Q, the probability of such a flip into the light cells is at most C·8^m 2^{-b}≤C·2^{-b/2}. This **aggregate** charge is independent of how many symbolic prefixes crowd any Q.

There is also a single exceptional event of probability O_κ((l+2)^{-4}): on some contiguous interval in 1,…,l and some ν, at least t transverse eligible starts occur (starts whose next q positions lie in the interval) yet none shows the pattern. Greedily take the first eligible transverse index and skip its following q positions; repeat. Each selection is decided before seeing that index's bits, so the probability that at least ceil(t/(q+1)) selected starts exist and all those avoid the pattern is ≤(1−p)^{ceil(t/(q+1))}. Union over O(l²) intervals and U. Outside this event a witness with m>J+q forces a flip as above. We will charge this exceptional event **only when the relevant lengths are O(l)**.

## 3. Short remaining horizons

When j+m>l, the probability of x in any of the eligible Q with Z<b/4 is ≤2^{-b/4}. Indeed each contains at most 8^{l−j}≤8^m terminal cells, each contributing <η2^{b/4} on this event. Multiply by 1/(η2^b). This includes the tiny-radius class. In particular b may greatly exceed the word length.

Consequently with E the single exceptional event of §2,

    Pr[W≥b] ≤ Pr[Z≥b/4] + Pr[J+q≥floor(b/6)]
                + 1_{b<6(l+1)} Pr[E]
                + min(1,C_κ(l+1)^2·2^{-b/4}).

Indeed take the witness task at a maximizing level, use the short-horizon estimate or the flip estimate, and union over possible j,i. When the floor is ≤q the second term suffices. Summing the displayed tail gives E W=O_κ(1+E Z+E J+ln(l+2)), proving (1). No assertion of bounded intermediate overlap enters.

## 4. Why infinite words need no crowding hypothesis

Inside a prefix of length r compare the two continuations with next pair (0,0) or (1,0), followed by four zero pairs. The two resulting cylinders are separated by at least

    2^{-r}(1/2−2√2/32) > 2^{-r}/4.

For any target cell Q_l and r≤l−5, its diameter is <2^{-r}/4. At least one of the two five-pair choices therefore misses the cell entirely, regardless of all later frames. Iterating disjoint five-pair blocks gives

    μ(Q_l) ≤ (1−4^{-5})^{floor(l/5)}.

Thus l=5 ceil(ln(1/η)/(−ln(1−4^{-5}))) suffices, as does any larger horizon. The estimate itself holds also for finite words through any available horizon; it need not set Z=0 when l=n. In particular, the finite polynomial band cannot automatically be treated as the infinite-word regime. The actual infinite support is compact, being the continuous image of the space of words by the uniformly convergent series.
