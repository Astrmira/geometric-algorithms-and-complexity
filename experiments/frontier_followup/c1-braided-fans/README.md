# Braided exchange tables: two polynomial thresholds with crossing, balanced fibres

For any two fixed exponents 0<α<β<1, every sufficiently large N admits **one** set of N distinct rational sites in three dimensions and two families of open balls, each forcing Ω_{α,β}((N/k)log(N/k)) strong-net size, respectively at

    k_small=ceil(N^α),       k_large=ceil(N^β).

In particular α=1/3 and β=2/3 give both endpoints of the target band.

The distinguishing point is **not** getting two scales by itself (ordinary disjoint allocation or nesting can do that). Every site is participating at both scales, the size is the product of two exchange rosters times a terminal clone count (rounded between consecutive integers), and **every** fine test visits at most one fine label per coarse label. Its heavy rows cross Ω(log N) coarse fibres, rather than living within one. Each coarse fibre in turn is divided among exponentially many fine tables. The geometric labels have O(log³ N) bits per coordinate. The construction does not provide a full polynomial band; it is an explicit interleaving mechanism.

## 1. Two crossing incidence structures

Let d,g be large integers. On a depth p exchange grid a level i has blocks of width 2^i and height 2^{p−i}. Retain only even block indices in both directions; the horizontal and vertical indices have p−i and i bits, respectively, ending in zero on the interior levels used here. A row is a grid cell, taking precisely its retained blocks. By [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md), for **any** selection of labels there are 2^{p−1} avoiding rows partitioning the unselected labels; omitted levels do not affect this. In particular fewer than half of m labels cannot hit every row with at least m/2^p labels.

Use the following two rosters:

* coarse: depth d, levels floor(d/2)+1≤i≤d−1, total m=(d−floor(d/2)−1)2^{d−2};
* fine: depth g, levels g−a₀≤j≤g−1, total n=a₀2^{g−2}, where a₀=min(floor(g/2),floor(d/4)). Hence 2a₀≤i−1.

For each coarse level i and horizontal block beginning at u (a **column**), the coarse labels have free vertical words y of length i−1, followed by a zero. Take one fine table per mask c of i−1 bits. For a fine horizontal block at level j with index word a of length h=g−j, write L(a) for a word of length i−1:

    (a₁,0, a₂,0, …, a_h,1, 0,0,…),

where only the final pair has second bit one. Give this fine label, independently of its vertical index, to the coarse label

    y=c XOR L(a).

Create q distinct copies of each such fine label and optionally one extra copy per label. For every coarse y and fine label there is exactly **one** mask; mnq≤N<mn(q+1) after distributing the remainder, with no extra mask factor. Two different levels of one fine row have distinct final flipped positions, hence different y. Each fine row takes a union of q- or (q+1)-point groups from distinct coarse labels. Each coarse label meets at least 2^{a₀−1} masks by the possible horizontal blocks at j=g−a₀, and in any one mask it has at most 2^{g−2} fine labels: L determines the level and block. Thus at most O(1/a₀) of a coarse fibre can be local to any single fine table.

Coarse tests take entire coarse fibres; fine tests isolate their designated column and mask. Take

    d=floor(log₂(N/k_large))−2,   g=floor(log₂(N/(m k_small)))−2,   q=floor(N/(mn)).

Then d∼(1−β)log₂ N, g∼(β−α)log₂ N, a₀=Θ_{α,β}(log N) and q=Θ(k_small/a₀)→∞. In particular qmn≥N/2. Since 2^d≤N/(4k_large) and 2^g≤N/(4mk_small), the available row thresholds qnm/2^d and qn/2^g exceed k_large and k_small respectively. At k_large projecting a net onto coarse labels gives size at least m/2. At k_small projecting separately within every one of the m disjoint fine tables gives total size at least mn/2. These are the asserted bounds since 2^d>N/(8k_large) and 2^g>N/(8mk_small). Every fine row heavy at k_small meets at least k_small/(q+1)=Ω_{α,β}(log N) coarse labels. Conversely every site occurs in some row of each family. The rest of the proof realizes precisely these two tables.

## 2. Nominal coarse columns

Write [t]_b for the integer obtained by reading the specified binary word in base b. Use

    D=4^g,   B=4096D²,   x(t)=Σ_{a=1}^d t_a B^{−a},
    v(x)=(1−x²,2x)/(1+x²),     H=B^d,    W=4096H²,    R=H W^{2d}.

The nominal coarse label in column (i,u) with y has angular word w=y followed by enough zeros to length d, and position

    P=(X, L v(x(w))),  X=[u]_W+θ(1−B^{-2i}/4),    θ=W^i/16,   L=θ²/(2R).

The coarse test at horizontal and vertical words S,T has center ([S]_W,R v(x(T))) and radius R. This is [note 49 §3](../../../notes/49_congruent_balls_tangent_to_a_line.md) with the following angular code substitution. Chord distances equal 2|x−x'|/√((1+x²)(1+x'²)). A match of the first i digits gives distance ≤2B^{-i}/(B−1); a mismatch gives >3B^{-i}/2. For a horizontal match |([S]_W−[u]_W)/θ|≤16/(W−1), for a mismatch it exceeds 15. The normalized power equals

    v(x(T))·v(x(w))−(1−B^{-2i}/4−([S]_W−[u]_W)/θ)²−θ²/(4R²).

Thus all coarse signs are strict as required: on a horizontal match the mixed and last errors total <B^{-2i}/16, versus gain at least 7B^{-2i}/16 before angular loss, and loss >9B^{-2i}/8 on an angular mismatch. The X of any two columns differ by >1: the larger level contributes a digit between .05 and .063 at that place versus an integer digit with lower tail <2/(W−1) on a smaller level; equal levels with different u are separated by at least W^i. Also L<1/100 since i≤d−1. Thus balls localized within distance 5L of (X,0,0) isolate their column, even after sufficiently small perturbations of all sites.

## 3. Local horizontal addressing with real spare digits

Work in the column translated and scaled by L to a unit circle. Use the finite transfer of [kinetic fan](../c1-kinetic-fan/README.md) (axial coordinate first). Children at meridian x have arbitrary line scores r+b z. Subtract any common quadratic in x. For finite strict tests these are actual ball tests after tiny perturbations, as recalled in §5.

For one mask c and fine query s,t of g bits each, let X_s be the base-B angular fraction with i−1 bits

    c XOR (s₁,0,s₂,0,…,s_{a₀},0,0,…),

padded with zeros. For a label with h=g−j, angular fraction x=x(w) as above, put U=B^{-2h}. If s has prefix a then x and X_s first differ precisely at digit 2h; the relative distance |x−X_s|/U differs from 1 by at most 1/(B−1). Otherwise the first differing digit is at or before 2h−1, so |x−X_s|/U≥B(1−1/(B−1)). This separation holds for every mask, without caring about the signs of its displacements.

Let v₀ be the lower endpoint of the fine vertical block, T_t=D+[t]_4, V=4^{g−j}, and set

    κ=U²/(T_{v₀}²−V²/4),      r₀=κ T_{v₀},    z₀=κ,    β=−T_t/2.

The local score r₀+βz₀−(x−X_s)²/(2T_t), multiplied by 2T_t/κ, equals

    V²/4−(T_t−T_{v₀})² + (T_{v₀}²−V²/4) (1−(x−X_s)²/U²).

On horizontal match the last term has magnitude <1/32. A vertical match gives difference <V/3 and mismatch ≥2V/3 by the first differing base-four digit. On horizontal mismatch the score is strictly negative even before charging vertical mismatch. Hence the displayed expression has absolute value >1/16. Since κ≥U²/(2D²), the unmagnified score has absolute value >B^{-4g}/(100 D³).

## 4. Isolating interleaved masks without a new coordinate

Set δ=B^{-6g}D^{-6} and b_c=integer(c)·δ^{-2}. A label in copy c receives

    r=r₀−b_c z₀−δ b_c²,           z=z₀+2δ b_c.

A test for mask c' uses b=b_{c'}+β, with common quadratic subtraction (x−X_s)²/(2T_t)+δ b². The resulting score is exactly

    r₀+(b−b_c)z₀−(x−X_s)²/(2T_t)−δ(b−b_c)².

If c=c', the penalty ≤δD² preserves every strict sign. Otherwise |b−b_c|≥δ^{-2}/2 and 0<r₀,z₀<1, so the penalty strictly dominates even 1+|b−b_c|. The quadratic dependence on b is a *query constant*, not an additional feature. Now scale all b down by the same positive factor to have |b|≤1 (divide z by the same factor); keep the already computed quadratic subtractions unchanged.

## 5. Physical lift, distinct sites and scope

If the final common additive quadratic is A+Bx+Cx² (B in this sentence is a coefficient), let e=(A+C)/2, u'=(A−C)/2, w'=B/2 and h'=1+x². With local axis first take

    p=(ε z/h', (1−εr/h')v(x)),    c'=(b,εu',εw'),    ρ²=1+||c'||²+2εe.

The normalized power h'(ρ²−||p−c'||²)/(2ε) is the intended score minus ε[(r²+z²)/(2h')+r(u',w')·v(x)]. Use sufficiently small positive ε to preserve all local strict signs. Then ||c'||+ρ<4 and p tends to its required nominal angular point, preserving all coarse signs after translation and scaling back. Other columns are excluded by §2. Different unreplicated labels have different test signatures (different tables are isolated and within one table the blocks are different). Tiny distinct rational perturbations split the q or q+1 copies preserving all signs.

All unperturbed rational expressions above have bit height O(g³): even W^d costs only O(g³), and all arithmetic after digit coding uses boundedly many products and sums per sign. Hence nonzero pre-lift margins are ≥2^{-O(g³)}, all polynomial error coefficients ≤2^{O(g³)}. One dyadic ε with O(g³) bits suffices simultaneously; a further dyadic clone spacing with O(g³+log q) bits suffices by identical bounds on the resulting nonzero squared-distance margins and nonzero point separations. Rational radii themselves are not required; squared radii are rational.

Unlike a lexicographic construction in which every fine test belongs to one coarse label, this reticulates two levels through actual meridian cuts. It does **not** show how to recycle the digit budget through logarithmically many scales. Disjoint copies of the fine test universe are used, but all of them contribute equally to the coarse test universe as well.

Run python3 -B check.py. The masking and physical controls use the more demanding untruncated horizontal encoding with d=4g and j=1,…,g−1; discarding low j and zeroing unused horizontal pairs only changes trailing bits below the first controlled disagreement. The endpoint-budget controls use exactly the stated truncated dimensions.
