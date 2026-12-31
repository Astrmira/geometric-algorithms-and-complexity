# A4: quantitative positive-fraction obstruction for arbitrary partial cluster geometry

This strengthens the preceding diffuse-rarity theorem from vanishing partial-cluster auxiliary mass to a fixed explicit strictly positive threshold depending on the finite generic base geometry (and optionally on the target cost cap).

## 1. Base quantities and statement

Use the same finite generic base p_i and actual microclusters C_i tending to them, auxiliary probability measures μ_i with max atom η_i→0, and actual cost weights with cluster masses tending to w_i>0. Let m=n−1 (if n≤1 there is no cross pair).

For each tail, the projective angle circle has denominator-zero events v perpendicular to d_j=p_j−p_i, and equal-entry events v perpendicular to ||d_j||² d_k−||d_k||² d_j. Assume their distinctness and the noncollinear/noncocircular genericity as before. Let α>0 lower-bound the minimum adjacent angular spacing around each projective event circle; use α=1 if a tail has fewer than two events. Let β>0 lower-bound the **normalized positive head dot products** of both heads at every finite equal-entry event, i.e.

    abs(v·d_j)/(||v|| ||d_j||), abs(v·d_k)/(||v|| ||d_k||).

They are nonzero by genericity. Choose a rational

    0 < γ ≤ min(α/16, β/16, 1/100).
    Bo = ceil(16/γ), Bp = ceil(4/γ).
    ε* = min{ 1/[4(200m+5Bo)], 1/[4(2m+1)Bp] }.

If every admissible nonwhole cluster part in every affordable disk has μ_i mass ≤ε* (not necessarily vanishing!), and every cross-cluster copy pair is covered at cost H+o(1), then the base admits the same coherent ordinary-pair/common-generic-normal tangent-mask certificate of mass cap H.

Thus if H is strictly below the finite coherent optimum, some partial cluster must contain an auxiliary fraction > ε* in every sufficiently large failing stock along any purported covering sequence. The statement applies to arbitrary number of partial clusters and arbitrary shapes, offsets, scales and actual cost distribution as in the previous theorem. We do not obtain a universal geometry-independent ε*, nor claim general A4 optimality.

## 2. Weighted packing at a fixed angular tolerance

Use the predecessor proof verbatim until its angular tolerance choice. Fix our constant γ. For large N, η_i≤ε* and δ_i small enough that 4 arcsin(K'δ_i)<γ/2. The rare bipartite argument shows that for each base pair with no ordinary cheap mask, one endpoint unavailable mass is at most 100(ε*+η_i)≤200ε*. Pass to a subsequence of stabilized orientations, obtaining for every tail a common available set G with μ(G)≥1−200m ε*.

For each dispersed copy, use its oriented length-γ subarc from two head normals, with exceptional included-tail measure ≤2ε*. Partition its center directions into Bo equally long bins. Since 2π/Bo < γ/2, the predecessor weighted overlap proof gives mass per dispersed bin ≤η_i+4ε*≤5ε*. Remove at most 5Bo ε* dispersed mass. The remaining available nondispersed mass is therefore at least

    1−(200m+5Bo) ε* ≥ 3/4.

Partition their reference projective directions into Bp bins of width <γ (π<4). Some bin has mass b≥3/(4 Bp). The union of chosen head-disk exceptions for any copy has μ mass ≤m ε*. The probability that two IID samples from the bin coincide or fail mutual exclusion is at most

    (η_i+2m ε*)/b ≤ (2m+1) ε*/b ≤ 1/3 < 1.

Consequently two distinct actual mutually excluded copies p,q exist, and all their chosen head normal lines lie within a closed projective interval of width at most 3γ (expand their shared reference bin by γ to both sides). Extract a subsequence of their head-disk directions and reference bins so that the limiting lines also lie in such an interval I. There is no need for their normals to converge to exactly the same line.

## 3. An interval spanning at most one event still permits a common generic normal

The choice 3γ<α ensures I contains at most one event. If none, every head mask is constant on the interval, and the predecessor tangent-limit argument shows it affordable for each required head. If there is a denominator-zero event, only one head's mask differs, and one adjacent cell is affordable (including the appropriate limiting oriented halfplane when its disk direction is precisely the boundary). If there is an equal-entry event, only its two tied heads j,k can change their masks.

As before the only conflict is the case where j and k are both required, with their affordable generic cells on opposite sides of the event. A selected disk for j containing k whole would make both sides of j's mask affordable: all strictly earlier head labels in the neighboring cells are included whole (the interval has no other event), and the j,k tied labels are therefore both included. The symmetric observation applies to k. Thus to obtain a contradiction suppose both j-head disks on p,q exclude all but at most ε* auxiliary mass of cluster k, and symmetrically the k-head disks exclude all but at most ε* of j. Because 2ε*<1, choose J∈C_j and K∈C_k outside the two opposite-head disks, as in the predecessor.

Let v* be the oriented unit vector at this equal-entry event pointing towards the two tied heads. For head j on each selected p,q, the oriented limiting inward normal lies within angle 3γ of v*: the projective normal is in I and both rays have strictly positive head dot because the normalized event dot is at least β and 3γ≤3β/16. The actual disk limit cannot use the wrong orientation; otherwise its head cannot be included in the limiting tangent disk or halfplane.

By the mutual-exclusion approximate support inequalities for p,q, every subsequential limit t of the normalized q−p direction is such that the limiting p-normal has dot with t ≤0 and the limiting q-normal has dot with t ≥0. Each of those normals is within Euclidean distance at most 3γ of v*. Hence

    |v*·t| ≤ 3γ.

Let u be the unit perpendicular to t with u·v*≥0. Then ||u−v*||≤2|v*·t|≤6γ, so for the two head vectors

    u·d_j/||d_j|| ≥ β−6γ > 0,   u·d_k/||d_k|| ≥ β−6γ > 0.

Therefore the actual two head reps J,K eventually lie strictly on the same side of pq, and the macro noncollinear triangle keeps them both extreme. The actual convex quad p,q,J,K is strict and p,q adjacent. All four named bipartite pair disks include designated endpoints and exclude the other two; both crossing diagonals have strict-empty disks, impossible by the same real quadratic-lift proof. This resolves the common-normal conflict and completes the quantitative theorem.

## 4. Stronger cap-specific angular margins: only affordability-changing events matter

For a fixed actual mass vector and a fixed target cap H, define f_j(v)∈{0,1} at generic normals as whether the minimum tangent-entry mask for head j costs ≤H. Call an event *critical* if any f_j differs across its adjacent generic cells. All events changing no f_j can be ignored in defining α: choose a positive lower bound on adjacent **critical** event spacings; use α=1 for fewer than two events. For β, only events that switch exactly their two tied heads j,k in opposite directions matter (if none, take β=1). Every event changes at most its declared heads by genericity; a denominator event can change just one. The same ε* formula applies.

Justification of this reduction: at any limiting direction inside I, a chosen disk containing j wholly shows at least one adjacent generic tangent j-mask affordable by the predecessor limiting argument. If the direction is generic, this is its own cell. If it is a noncritical boundary, both sides have the same affordability, so both are affordable. Hence a whole region between consecutive critical events is uniform in the f_j. Interval I now may contain many ordinary geometric events, but at most one critical event. If there is no critical event, one generic normal works for every required head. Otherwise each required head has an affordable region among the two sides (at limiting critical boundary, at least one side). The only possible incompatible assignments are the two tied heads j,k switching affordability in opposite directions at that critical event.

We must check the rare-opposite-head conclusion even if other membership-changing but affordability-preserving events lie in I. Suppose the selected j-head disk also contains k whole and its limiting normal is on one side of the unique critical event. Then the limiting tangent-mask argument separately for k yields an affordable adjacent k-mask; if this limit is at a noncritical event, both adjacent k-signs agree. The same region is already affordable for j, contradicting their strictly opposite affordability signs on that side. If the limiting direction is the critical event itself, containing both tied heads whole forces the two adjacent minimal masks for each head to be affordable: strict earlier labels and the two tied heads are included whole. Again contradiction. Consequently the chosen j-head disks cannot contain k wholly, and vice versa. The same strict adjacent-tail quad argument applies, since all selected head normal limits lie within angle 3γ of the critical event. This proves the cap-specific threshold.

If base masses are discrete rational multiples 1/W, a cap just below integer c/W has unchanged affordability from cost threshold c−1 in integer units. All the above angular quantities can therefore be computed on these exact rational event banks.

## 5. Exact X28 fractions and controls

For any generic integer event vectors a,b, |cross(a,b)|/(||a||₁ ||b||₁) is an exact rational lower bound for their projective angular separation; the smallest separation is attained at adjacent directions in cyclic projective order. For any event normal v and head d, |v·d|/(||v||₁ ||d||₁) is an exact rational lower bound on its normalized head dot. Use these formulas to avoid a trigonometric floating-point claim.

The first verifier uses the actual 28 integer base coordinates, computes 10,584 adjacent event pairs and 19,656 head dots, with 20,445 exact assertions. It finds conservative α≈3.3816220e−20, β≈4.0584999e−10, γ≈2.1135138e−21, and

    ε* = 1/416368238116108763812800 ≈ 2.4017202e−24.

This extremely small but rigorously positive bound holds for **every** actual weight vector on X28. The tiny value arises from nearly coincident projective angle events, not from an observed approach to this threshold.

The second verifier enumerates all 10,584 generic directions and all their actual tangent-entry masses for two target caps. For uniform X28 weights and any cap H<6/28, critical affordability uses integer threshold 5:
- 705 critical directions (1,320 individual head transitions), 615 opposite double switches;
- α≥4.9343457e−9, β≥1.0492905e−9;
- ε* = 1/13418591288520 ≈ 7.4523471e−14.

For the previous explicit positive weight vector /1228 and cap H<357/1228, use integer threshold 356:
- 1,292 critical directions (1,628 individual head transitions), 336 opposite double switches;
- α≥1.4875876e−19, β≥9.5921656e−10;
- ε* = 1/94649885432213763651120 ≈ 1.0565253e−23.

The exact event and mass controls total 16,005,009 assertions MATCH. The small constants are deliberately conservative and not asserted sharp. The significance is that an explicit strictly positive auxiliary fraction is necessary to escape the common-normal lower bounds even with infinitely many arbitrarily shaped microclusters. This does not constrain arbitrary disks outside the rarity conditions or non-generic-base architectures.
