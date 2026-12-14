# C1: a transversal-split clock for adaptive digital sheets

A terminal information rate of two, poor off-plane dispersion and long missing runs on two axes need not suffice for C1. This result allows the normal plane of a four-way split to depend on the entire branch history. It bounds the mass visible to missed balls by the *number* of transverse splits in a terminal window, even if almost all splits are planar in the same frame. The general free-site problem is not settled.

## 1. Statement

Take a complete four-child tree of depth n and the uniform probability on its N=4^n labels. At each prefix w of length i−1 choose arbitrary orthonormal vectors e_w,f_w in R³. Append bits b_i,c_i in {0,1}, displacing by

    2^{-i}(b_i e_w + c_i f_w).

The initial position is zero. Repeated positions count as labels. For coordinate choices e_w,f_w distinct **positive** coordinate axes, all sites are distinct: the first differing pair gives different ordinary binary digits. Any assignment of the free pair depending on the preceding word is allowed.

Fix 0<κ≤1/2 and a finite Euclidean κ/16-net U of unit directions. Take A=64/κ, B=ceil(4A+3)^3. For ε=k/N, 1≤k≤N, use H=ceil(log₄(B/ε)). If H>n, use all labels at cost <4B/ε; suppose henceforth H≤n. Let q be the least positive integer with 2√2·2^{-q}≤κ/8. Write Q_j(x) for the half-open ordinary spatial grid cube of side 2^{-j} containing the final site x, with the grid based at zero; μ denotes the position law. Define the crowding surcharge

    F(x) = max_{0≤j≤H} log₂⁺(4^j μ(Q_j(x))).

For a label path and ν∈U let T_ν(h) count the indices

    H−h+1 ≤ i ≤ H−q,     max(|ν·e_w|,|ν·f_w|) ≥ κ,

using the prefix w immediately before i; an empty window has count zero. Put T(h)=min_{ν∈U} T_ν(h). For arbitrary integers m_h≥0 there are strong nets for all Euclidean balls of size

    τ_k ≤ C_κ (N/k) [1 + E F + Σ_{h=1}^H ( Pr[T(h)<m_h] + exp(−c_κ m_h) )].   (1)

Constants do not depend on the frame schedule. The probability is over a uniform path, not over a random frame or random perturbation. The same constants work at every k, though the net may depend on k. In particular F=0 identically for the coordinate model: each depth-j prefix occupies its own spatial j-cell of mass 4^{-j}. In general overlap is **not** assumed away; if E F is large the bound can be uninformative.

With E F=o(H), full-log cost ≥c (N/k) log₂(N/k) along growing N/k requires, for some constants α,β>0 and M finite depending on c,κ, at least β mass of paths with T(floor(αH))≤M. One direction ν can be fixed on a further fraction β/|U|. In the coordinate model one literal axis must then be free at most M times throughout that terminal window (use an axis with |ν_i|≥1/√3). To see the inverse take m_h=M constant in (1), M sufficiently large, and use monotonicity of T in h, bounding the first αH summands trivially. Thus a sparse but diverging number of transverse opportunities on typical paths can already prevent full logarithms.

## 2. A forbidden subword from one fixed direction

Select a representative label of every H-prefix, cost 4^H≤4B/ε. For a missed open ball of radius R and center a and any site x, d=|a−x|≥R−2√2·2^{-H}, since every path's tail beyond H has length ≤√2·2^{-H}. For 1≤h≤H let E_h consist of labels in *some* missed ball with R≥A·2^{−(H−h)}.

Fix x in E_h and one witness ball. We have d≥R/2. Take ν∈U within κ/16 of u=(a−x)/d. At a counted index i for ν choose a free vector with absolute scalar product ≥κ, breaking ties deterministically. The bit on that vector is called unfavorable if flipping it moves toward ν. The following subword is impossible on the path to x:

* the bit is unfavorable (the other bit arbitrary);
* the next q pairs are (0,0).

Indeed flip that bit, keep the other, and follow with q zero pairs. Since i+q≤H, choose any marked H-prefix representative y below this alternate word. The two tails after i+q contribute a total error at most 2√2·2^{-i−q}≤κ·2^{-i}/8. Adaptivity of later frames cannot change this. Hence z=y−x satisfies

    u·z ≥ (1−1/16−1/8)κ·2^{-i},    |z|≤2·2^{-i},
    |z|²/(2d) ≤ 4·2^{-2i}/R ≤ (4/A)·2^{-i} < u·z.

Consequently |a−y|²<d²<R², a contradiction. Importantly the direction determined at x is **one** direction through the entire window.

For each fixed ν, greedily take the first counted index, skip its q following pairs, and repeat. Whether an index is selected is determined before reading its own bits. Given the past at a selected index the forbidden word occurs with probability p=4^{-q}/2. If T_ν(h)≥m there are at least ceil(m/(q+1)) selected indices. The probability those selections exist and all avoid the forbidden word is at most (1−p)^{ceil(m/(q+1))}: condition successively at each selected start, treating nonexistence as failure of the event. No conditioning on the final value of T_ν is used. Taking the finite union over ν yields

    Pr[E_h] ≤ Pr[T(h)<m] + |U| exp(−pm/(q+1)).                         (2)

## 3. From exposure to strong nets

Group balls by radii R≥A at j=0, A2^{-j}≤R<2A2^{-j} at 1≤j<H, and 0<R<2A2^{-H} at j=H. These classes partition the positive radii. At j=0 use one task containing all labels in missed balls of that class. At each j≥1 use one task per occupied spatial j-cell Q, comprising labels of Q in some missed ball of that class. Each depth-j symbolic prefix lies within √2·2^{-j} of its prefix point, meeting O(1) grid cells. Thus there are O(4^H) tasks **without** separation. Every missed ball of mass ≥ε places ≥η=ε/B mass inside some task, since it meets ≤B such cells or belongs to the single top task.

For a task V use a_V=μ(V)/η (equivalently use uniform label mass). Give each label weight

    w=1+max({0}∪{log₂ a_V : V contains the label}).

The term for a j-task is at most 2(H−j)+F, since η≥4^{-H}; at j=0 it is ≤2H. Membership for j<H implies membership in E_{H−j} and all E_h with h≤H−j. Therefore E w≤1+E F+2Σ Pr[E_h].

For completeness, draw ceil(C E w/η) independent labels with probability proportional to w. Within each task a=a_V≥1 thin by probability (1+log₂ a)/w. The count has mean ≥Ca(1+log₂ a), and conditionally the retained labels are iid uniform in V. By the binomial tail and ordinary VC net tail for balls (note 67 §4), the probability of missing any ball carrying ≥η in V is at most 1/(2a²) for a large absolute C. Repair failure with a deterministic local net of size O(a log(2a)). This costs O(1) in expectation per task. The initial representatives plus this sample and repairs prove (1) by (2). Finite closed-ball traces are obtained by slight enlargement.

## 4. A critical adaptive family beyond complete products

Take the free pair XY except at levels i=m², m≥2, where the immediately preceding X bit chooses XZ if zero, YZ if one. This is genuinely branch-dependent. All occupied j-cells have mass 4^{-j}. For every path and every direction an axis with |ν_i|≥1/√3 is free at all nonsquares if it is X or Y, and at all squares if it is Z. With G=2ceil(√H)+5, every interval of G consecutive levels within 1,…,H has both a nonsquare and a square ≥4. Hence T(h)≥floor(max(0,h−q)/G) and summing (1) gives

    τ_k=O((N/k)√(1+log(N/k)))          simultaneously in threshold bounds.

Long stretches of entirely planar splits prevent uniform off-plane dispersion. Indeed between m² and (m+1)² the z-values in one z-prefix lie in a slab of thickness ≤2^{-((m+1)²−1)}, while distinct z-prefix slabs are separated by ≥2^{-m²} minus this thickness. A ball of radius 2^{-m²−2} sees only its own slab; take n≥(m+1)².

Nor does the two-axis pivot-gap test in these coordinates give a sublogarithmic guarantee. On a fibre fixing Y with fourth bit 1 and Z=0, the X bit at position 3 must be one. All projected X values with initial bits 000 are therefore forbidden; there are at least 2^{n−3−floor(√n)} of them by freely varying the later nonsquare digits and setting the square X digits to zero. The fibre is nonempty by taking X with third bit one and otherwise zero. On the fibre X=Z=0 every Y square bit must be zero. The projection of Y contains every word (choose X bits preceding squares to be one), so the interval with prefix 0001 alone gives 2^{n−4} consecutive missing values. These holes and the mass clock condition coexist but the directional clock still excludes full logarithms. No exclusion is asserted for arbitrary thinning, or for paths with long effectively fixed normals.
