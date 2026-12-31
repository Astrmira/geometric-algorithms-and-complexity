# Exact finite external λ-sink plateau at a perfect binary Hamming code

This is a coding-theoretic transfer to the original center-source cube-corner λ-sink condition, not an unrelated Hamming approximation requirement. It sharpens the general cube exponent with exact finite-degree values and an actual external-query obstruction to ordinary radius-one coverage below the transition.

## Statement

Take source 0 and all unit cube corners as in proof.md. Let d=2^m−1, m≥3 (d=7,15,31,...). Put λ_1=d/(d−4); for d≥15 put λ_2=d/(d−8), and for d=7 put λ_2=∞. The Hamming radius demanded by the corner-direction support test is exactly one for λ∈[λ_1,λ_2): floor(d(1−λ^{-1})/4)=1. Consequently every admissible subset then has at least 2^d/(d+1) selected vertices.

Define δ_* and λ_* by

δ_* = 4(√7−1)/7, if d=7;
δ_* = 16(d−3)/(d(d+3)), if d≥15;
λ_* = (1−δ_*)^{-1/2}.

Then **within the entire radius-one regime [λ_1,λ_2), the exact minimum degree equals 2^d/(d+1) if and only if λ≥λ_***. For λ∈[λ_1,λ_*), the true minimum is strictly larger than that corner covering lower bound (at least one extra vertex; no more precise number is claimed there). For λ≥λ_* a binary perfect one-error-correcting code gives a valid external-sink neighbor set, even if λ leaves the radius-one regime (at that point we do not assert optimality).

For d=7 this yields exact degree 16 for every λ≥λ_*≈4.097 and rules out degree 16 for λ∈[7/3,λ_*). For d=15 it yields exact degree 2048 on [sqrt(45/13),15/7), including the left threshold but excluding the right radius change. For d<7 no such threshold claim is made. Below λ_1 the radius-zero corner test forces all 2^d vertices. All endpoint semantics follow from the open bad radius and strict improvement criterion.

## 1. Perfect-code structure follows from degree equality

Represent signs by binary words; Hamming distance is unaffected. If a set of corners satisfies the radius-one corner covering and has exactly 2^d/(d+1) members, its closed Hamming radius-one balls must partition the full binary cube, because each contains d+1 vertices and their summed cardinality equals the full cube size. Therefore it is a binary perfect one-error-correcting code (not assumed linear) and has minimum pairwise Hamming distance at least three. Conversely perfect such codes exist for d=2^m−1: take the kernel of the m×d binary parity-check matrix whose columns list all nonzero vectors of F_2^m. The zero syndrome denotes codewords; every nonzero syndrome is a unique column and corrected by changing that coordinate. Distinct codewords cannot differ in one or two coordinates since columns are distinct nonzero. Hence the radius-one balls partition and the size is 2^{d−m}=2^d/(d+1). This is the classic Hamming code, used here without assuming an external library.

## 2. A local pairing structure valid for any perfect code

Fix a non-code sign word s. Its unique covering codeword c differs in one coordinate i (the pivot). For any j≠i, consider s with coordinate j flipped. This word is at distance two from c, so c does not cover it. It also cannot itself be a codeword because its distance to c is two. Its unique covering codeword therefore differs from it in one coordinate k. We cannot have k=j because that would return to non-code s; nor k=i because then the new codeword is at distance one from c. Thus its codeword differs from s exactly in the pair {j,k}, disjoint from pivot i. That codeword also covers the word obtained from s by flipping only k, so uniqueness pairs k back with j. All d−1 other coordinates are partitioned into (d−1)/2 actual two-change codeword masks. There are no other single-change codeword masks besides {i}. This argument uses only perfectness, so all nonlinear perfect codes have the same local witness architecture relevant to our geometry.

## 3. Reduce the worst weighted score direction to one variable

For unit query direction u, choose its maximizing cube sign s according to signs of the coordinates (arbitrary choice at zero weights), let W=sum |u_j| and normalize w_j=|u_j|/W. Then w_j≥0 and sum w_j=1. The maximum cube support h=W/√d, hence

h²=1/[d sum_j w_j²].

If s is a codeword there is zero score error, so every true bad radius is covered. Otherwise use the pivot i. Put x=w_i. The available single-codeword mask and the matching pairs imply that the minimal codeword mismatch weight m_actual is at most

m(x)=min(x, 2(1−x)/(d−1)),

because the mean total weight of the (d−1)/2 disjoint pairs is 2(1−x)/(d−1). For fixed x, Cauchy-Schwarz gives

h²≤H(x)=(d−1)/[d(d x²−2x+1)],

with equality when all other coordinates have equal normalized weight (1−x)/(d−1). For this equal-other-weights choice, m_actual=m(x) exactly: the pivot and all matching pairs realize both entries of the minimum; any codeword changing the pivot costs at least x, while any codeword avoiding it changes at least two coordinates and costs at least 2(1−x)/(d−1). This remains valid at x=0 or 1 and in the presence of zero-weight ties.

The maximal value of m(x) is 2/(d+1)≤1/4 for d≥7. Let δ=1−λ^{-2}. As in proof.md, for h²>δ the exact support requirement is h_S≥(h+√(h²−δ))/2. Here h_S/h=1−2m_actual. For 0≤m_actual≤1/4, algebraically the sink requirement for this direction is equivalent to

δ ≥ 8h² m_actual(1−2m_actual).

Indeed 1−4m_actual≥0; the inequality is 1−4m_actual≥√(1−δ/h²), which can be squared without sign reversal. If h²≤δ the direction has no bad query and the same displayed scalar inequality is automatically true because 8m(1−2m)≤1 on [0,1/4]. This incorporates tangent/equality directions exactly.

The scalar 8m(1−2m) increases on [0,1/4]. Hence for any direction with pivot weight x its requirement is bounded by F(x)=8H(x)m(x)(1−2m(x)). Conversely for the balanced non-pivot weights at any fixed non-code sign s, both inequalities for m_actual,h² above are equalities, and the resulting real unit query direction is attainable. Therefore **every perfect one-error code is admissible exactly when δ≥max_{0≤x≤1}F(x)**. If δ is below this maximum, the balanced weight direction has h²>δ and fails some genuinely bad external radius; it is not merely an inability to meet an unnecessarily strong centered support surrogate.

## 4. Exact maximum and phase interval

Set x_*=2/(d+1), where the two entries in m(x) meet. For x≥x_*, m(x) decreases, and H(x) also decreases since x_*>1/d; hence F is nonincreasing on that branch. For x≤x_*, m(x)=x and the scalar factor to maximize is

F(x)= [8(d−1)/d] · x(1−2x)/(d x²−2x+1).

The derivative's sign is the sign of (4−d)x²−4x+1. Its sole positive critical point is x_0=1/(√d+2), with positive derivative before it and negative derivative after it. We have x_*≤x_0 iff d≥9, because 2/(d+1)≤1/(√d+2) iff d−2√d−3≥0. Thus d=7 maximizes at x_0; all Hamming lengths d≥15 maximize at x_*. Substitution yields precisely

F(x_0)=4(√d−1)/d  (use only d=7),
F(x_*)=16(d−3)/(d(d+3))  (d≥15).

These are the δ_* in the statement. They lie strictly below one, so the λ threshold is finite. The radius-one onset has δ_1=8(d−2)/d². For d≥15, comparing δ_* vs δ_1 reduces to (d−1)(d−6)>0, so λ_*>λ_1. The radius-two onset has δ_2=16(d−4)/d²; δ_*<δ_2 is equivalent to d>6, hence λ_*<λ_2. For d=7, δ_1=40/49<4(√7−1)/7<1 (verify by elementary positive squaring), and radius two cannot occur for finite λ because d(1−λ^{-1})/4<7/4.

Thus within the radius-one regime, all sets reaching its cardinality lower must be perfect codes by section 1; if λ≥λ_* any such code works by sections 2–4 and existence, whereas if λ<λ_* none does. This proves the exact iff plateau and its strict lower-side obstruction. It neither claims the full optimal degree outside this regime nor solves the unrestricted general spherical-code staircase.
