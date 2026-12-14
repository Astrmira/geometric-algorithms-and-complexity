# One compact three-dimensional odometer: all intervals, all thresholds, common-core unit balls

Fix 0<η<1. There exist a bounded injective sequence of **rational** sites in three dimensions, a compactly supported atomless probability μ on the closure of this sequence, and a countable family of open unit balls with rational centers, all containing B(0,1−η), with the following properties. Write

    L(R)=1+log₂(1+log₂ R)   (R≥1).

* Every consecutive block of N terms, at **every** integer 1≤k≤N, requires a strong net of size Ω(min{N,(N/k)L(N/k)}) for the balls containing at least k terms. In fact for k≤(log₂ N)^4 one has Ω(min{N,(N/k)log₂ N}) for large N.
* At every real R≥1, hitting all those balls of μ-mass at least 1/R by points in supp μ costs Ω(R L(R)).
* For iid sampling from μ, almost surely all sufficiently long prefixes simultaneously obey Ω((N/k)L(N/k)) for (log₂ N)^4≤k≤N. The iid assertion here does **not** reach the smallest thresholds.

No bit bound or odd-stride assertion is made. This obtains the **double** logarithm uniformly, not the single logarithm asked for in unrestricted C1 in the polynomial band. It strengthens the threshold range and quantifiers of the [prefix common-core construction](../c1-common-core/README.md). There are two distinct parts: the large-threshold assembly uses low-digit cylinders with enough mass per label; near saturation there is not enough mass for that argument, and the order of the visits **inside** a parent is essential.

## 1. The local table with isolated subaddresses

We use the exchange lemma in [note 117 §§1–3](../../../notes/117_shared_polylog_thresholds.md), recording the uniformity needed here. For a large integer D put H=D⁶, b=8log₂ H, κ=1/24. A round has one permutation digit of radix H³ followed by identity digits of radices H,H³,H. A q-round table has n=H^{8q} possible input words, low digits first. Independently retain inputs with probability 1/H, and independently choose all uniform line permutations as there. A path follows the line permutation at each permutation digit, and a choice α→y at an identity digit takes the retained inputs in (α,y] on that line.

For q between D/(6b) and D/b, there exists a realization with m∈[n/(2H),2n/H] retained inputs such that simultaneously for integer 1≤h≤D⁵,

    τ_h ≥ c m min{1,D/h}.                                           (1)

For a path taking h inputs this counts **distinct** inputs, by the highest differing input digit. To check the parameter substitution: in note 117 use the auxiliary integer max{ceil(ln H),ceil(h/(c₁q))}≤H, where c₁ is its score constant. Then q ln H=Θ(D), and q/(H^κ(ln H)²) tends to infinity. The same light-box exponent and union bound apply. Specifically the nonnormality probability is ≤2qn exp(−Ω(H²)); the remaining failure bound after summing over nets and auxiliary integers is at most H exp(−Ω(q n/H^{2+κ})), since the conditioning cost O(n ln H/H³) and log net count O(n(ln H)²/(Hk')) in the notation k' for the auxiliary integer are absorbed as in that proof. The choice κ is the one for exponent 6. The constants are uniform throughout this fixed-factor range of q.

For q=floor(D/b), require additionally that **every** subtable with the higher q−q₀ input rounds fixed, q₀=floor(q/4), satisfies (1) at its own retained size m₀∈[H^{8q₀}/(2H),2H^{8q₀}/H]. This holds simultaneously: lower-round switches in such a subtable use the fixed higher input digits as part of their line addresses, so the marginal law is the q₀-round law. For large D this q₀ lies in the displayed range. There are at most 2^D subtables, and even this union bound tends to zero with the stated failure probabilities. No independence of the events is needed.

Every subtable query extends to an isolated query of the parent table: take the fixed upper inputs and follow the permutation of one's position, or stay put at an identity digit, on all upper rounds. Those rounds collect nothing. Lower-round hits require the entire higher input prefix, so no other subtable contributes. The fixed upper **outputs** in a permutation need not equal the upper inputs. This closure is the reason to organize by high **input** rounds.

## 2. Rational private tangencies and nested copies

Here are details permitting arbitrarily deep recursion with the same unit radius. In any finite patch we need a disjoint union of finite exchange tables, possibly replacing inputs by finitely many copies. Use a first (lowest) identity digit naming the table, unchanged by its queries. This excludes other tables. Pad shorter tables by high zero digits; use a common radix per position large enough for the alphabets in use, extending each line permutation on unused symbols. One-point tables or extra copies can fill unused slots. Only the original queries on their own table are required.

For completeness the cylinder formulas of [the common-core packet](../c1-common-core/README.md) can place the whole patch arbitrarily close to e=(0,1,0), with test centers arbitrarily close to 0. At identity digits put D_i(z)=3^z and at permutation digits put D_i(z)=z+1. Set B₁=1, B_{i+1}=16 B_i max_z D_i(z). For a word w and an output v let

    G(w)=1+Σ_i D_i(w_i)B_i,
    T(v)=Σ_{identity i} C^(−3D_i(v_i)B_i) + Σ_{permutation i} v_i C^(−B_i)
    V(y)=((1−y²)/(1+y²), 2y/(1+y²)).

Take sufficiently large integer C. A retained input w with output v gets site (x,V(T(v))) where x=f C^(−4G(w)), with distinct rational f∈[1,2) on copies. For path input a and output t use u=C^(−4G(a))/16, A=2u/(1+u²), ρ=2u²/(1+u²) and center (A,ρ V(T(t))). Membership is precisely

    (1+u²)(1−V(T(v))·V(T(t))) < 2z−z²,     z=x/A.

If w≤a in high-digit order then z>2. Otherwise let i be their highest difference. The left side has order |T(v)−T(t)|² and the right side order C^(−4(G(w)−G(a))). Lower digit tails contribute at most B_i/15 to the exponent difference G(w)−G(a). Thus that difference is at least (14/15)B_i, at most (16/15)B_i max D_i, and for identity i it is between 0.6 D_i(w_i)B_i and 1.1 D_i(w_i)B_i. The first output difference j from the low end gives squared-difference exponent 2B_j at permutation digits or 6D_j(min(v_j,t_j))B_j at identity digits. Hence j<i misses and j>i or identical outputs hit. At j=i a permutation misses; at a highest differing permutation input with matching earlier outputs, identical output at i is impossible by injectivity on that line. At j=i identity the test hits precisely when t_i≥w_i. These strict comparisons give exactly the path rule including the table digit. All x values are distinct.

Every site has an additional **private tangent unit sphere**, centered at (x,0,0): squared distance to any sibling is 1 plus the squared difference in first coordinates. Thus there is strict slack on all siblings even if multiple copies of one input are present. This is needed for recursion, not just isolation of the original tests.

Start with finitely many rational root sites near e of the same cylindrical form, all with distinct small x and private centers near 0. At a parent site p with private center c₀, apply a rational orthogonal map sending e to p−c₀ (a Householder reflection or the identity). Translate so that the child with digit zero lands exactly at p. Since the original patch can be made arbitrarily small near e, the translated children can be arbitrarily close to p and all test and private centers arbitrarily close to c₀. At each depth retain pairwise disjoint closed neighborhoods of the new sites inside the parent neighborhoods; shrink patches and neighborhoods so that prior test signs persist on descendants, and each private center excludes every other neighborhood of that depth strictly. This is possible by finite strict margins: private centers at the preceding depth exclude the other parent neighborhoods, new centers retain these exclusions by continuity, and within their own patch private centers exclude siblings. Reserve summable bounds on center changes to keep all centers of norm <η, and let site neighborhood diameters tend uniformly to zero. Add one rational unit ball covering the whole support, for example by choosing all roots and their neighborhoods sufficiently close to e and using a small positive rational multiple of e as center (norm <η). All actual sequence sites are rational because their addresses end in zeros. No bound on the required C is used.

## 3. Two banks of trees and the odometer

Take 16 roots, eight in each bank. In each bank tree j=0,…,7 has successive bit lengths

    D_i=(8+j)2^i,   i=0,1,2,…
    p_i=Σ_{a<i}D_a=D_i−(8+j).

At this generation each of the P=2^{p_i} parents in the tree has 2^{D_i} children. Use any allowed cylindrical placeholders for the finitely many small generations. The sequence index (starting at zero) chooses its root by its residue modulo 16 and then its child indices by the consecutive low-order digit blocks of the quotient, least significant end first. Digits within a node specify the child by its assigned integer slot. At parent count P, the indices reaching any given parent form a residue class modulo 16P. During an interval of N indices the parent is visited floor(N/(16P)) or ceil(N/(16P)) times, and the next slots occur **consecutively cyclically**. A child is itself one residue class modulo 16P·2^D. Distinct full indices eventually separate. Uniform independent digits define μ; finite cylinders have the displayed reciprocal moduli as masses. The nested neighborhoods give a continuous injection from the compact address space, eventually zero strings are dense there, and cylinder masses tend to zero. This verifies the support, atomlessness and compactness assertions.

For either bank and every sufficiently large real z, there is a tree and generation with

    p+0.4D ≤ z ≤ p+0.8D.                                            (2)

Indeed successive available D's have ratio ≤9/8 (including the wrap to the next octave), and 1.4·9/8<1.8; the offsets p−D are bounded. Thus D=Θ(z) uniformly. Throughout, implicit constants can absorb the 16 roots.

## 4. Near bank: consecutive intervals at small thresholds

Apply (2) with z=log₂ N. At every such generation use the q-round table with all high-prefix subtables from §1. Fit floor(2^D/m) isolated copies at each parent. Fill the remainder by duplicating at most one extra child per retained input in the existing copies (there are enough since m≤2·2^D/H). Order the slots by table copy, then by the fixed upper q−q₀ input rounds, then arbitrarily. This orders each full subtable in a consecutive group of size between m₀ and 2m₀, at most 4·2^{D/4}. A subtable is isolated by §1 even against other groups in its own copy.

Each parent receives v=Θ(2^{z−p}) visits, hence v≤2^D and v≫2^{D/4}. There is no repeated slot in these visits. Even after dropping the two possible cut groups of this cyclic interval, the complete groups cover at least v/2 visits. Every complete group contains all its m₀ inputs with one or two actual descendants apiece. A net for k-heavy tests, projected to the inputs it uses there, must hit every k-heavy subtable test because it has no hits outside that group. Thus (1) requires Ω(m₀ min{1,D/k}) choices there for k≤(log₂ N)^4≤D⁵. Summing over disjoint complete groups and parents gives Ω(N min{1,(log₂ N)/k}). This argument uses arbitrary starting index, not a prefix reset. It would be invalid for independently scattered visits into a parent.

## 5. Far bank: simultaneous mass windows

For (2) take z=log₂ R. At **every** generation with D large, divide the integer t values from floor(0.4D) through ceil(0.8D) into consecutive windows of length w=floor(log₂ D), allowing a short last one. Let J=Θ(D/log D) be their count. Give each window either floor(2^D/J) or ceil(2^D/J) slots at each parent. For a window with right endpoint T, create

    M_T=2^T w

retained-input positions up to a factor of two, by taking floor(M_T/m) isolated copies of (1) with q=floor(T/b). Indeed q is in range and m≤2·2^T/H=o(M_T). Divide the window's slots among these positions as evenly as possible. Consequently each position has

    Θ(2^D/(D·2^T))

children, tending uniformly to infinity; choose distinct rational clone factors as in §2. The slot order in this bank is immaterial for μ. A position means one input of one particular table copy, not one child.

For the target z take t=floor(z−p) in its window. Each position thus has mass ≥c/(P D·2^T) for an absolute c>0. Set

    h=ceil(C D·2^{T−t})

with a sufficiently large fixed C. Then h≤O(D²)≤D⁵. Every h-heavy local test has mass ≥1/R, since P·2^t≤R. A strong net on the support projects in each isolated copy to a net for these tests. Summing (1) over copies and parents costs at least

    Ω(P M_T D/h) = Ω(P·2^t w) = Ω(R L(R)).                          (3)

There is no summation of lower bounds across competing windows. The 1/J dilution of each window has already been included in the mass per input. For bounded R use the common covering ball, adjusting constants.

For an actual interval of N terms put R=N/k and suppose k≥(log₂ N)^4. We need the same bound on counts, **not** an unjustified relative-error estimate for each microscopic child. To ensure this, make one additional slot-order convention in the far bank, specified next.

List the children contiguously by window and position. Assign slots by **reversing the D bits** of this list index. Each position's list interval contains an aligned dyadic interval of at least a quarter of its length: the largest power of two at most half its length works. Thus its addresses include one residue class of global indices of density ≥c/(4P D·2^T), since the fixed high bits of the list index become fixed low slot bits. Every consecutive N terms contain at least the floor of N times that density. As R≥P·2^t, this floor is at least

    floor(c k/(4D·2^{T−t})),

and the argument of the floor tends uniformly to infinity for unbounded z since 2^{T−t}≤D and k≥(log₂ N)^4. Thus every position has at least cN/(8P D·2^T) visits. Choosing C≥8/c in the same h above gives ≥k hits per h-heavy test. Equation (3) now holds for the finite interval as well. Together with §4 this proves the deterministic statement; for bounded R or N again use the covering ball.

For iid prefixes use the same positions with their full μ-masses. Each position in the required window has expected occupancy ≥c k/(D·2^{T−t})≥c' (log₂ N)² for sufficiently large N and unbounded z. A binomial lower-tail estimate gives failure probability exp(−Ω((log N)²)) for falling below half that mean. At most N positions are relevant for each k (they are disjoint and each has expected occupancy ≥1). A union bound over positions and integer k and Borel–Cantelli give (3) eventually almost surely in this stated range. Bounded R uses only the covering ball.

## 6. A stationary version (not independent samples)

The address map identifies the compact ring of 2-adic integers with the support of μ: the first four bits specify a root, further bits are read as above, and every cylinder has positive mass. Thus the support is exactly the closure of the nonnegative integer orbit, and μ is the image of Haar probability. Start at a Haar-distributed 2-adic integer Z and read the addresses Z+j for j in the ordinary integers. Translation by one preserves Haar probability and is ergodic: an invariant event has equal intersection measure with every residue class of a fixed power of two because translation cycles the classes, so it is independent of every cylinder and hence of itself. The resulting stationary ergodic process has marginal μ. Every starting address satisfies the deterministic consecutive-block bounds, since all counting arguments require only a starting residue modulo a finite power of two. These sites need not be rational. They are not iid (for example the root advances cyclically). The mass conclusion for every real R≥1 uses the actual cylinder probabilities and mutually excluding local tests in §5, not a subadditivity or placement assumption for unrelated configurations.

## Checks and scope

Run python3 -B check.py for exact finite controls. These check two-round isolation, private tangencies and recursion, interval addressing and the scale calendar. The quantitative existence argument uses note 117, not these toy sizes. In particular the two banks need **different** within-parent orders: packing high-input groups consecutively in the near bank, but bit-reversing contiguous allocation in the far bank. The construction has no claimed feasible coordinate complexity.
