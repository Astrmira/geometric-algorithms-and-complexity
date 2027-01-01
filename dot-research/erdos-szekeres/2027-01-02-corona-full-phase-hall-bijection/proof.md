# Exact phase-Hall code injection for the full corona family with all macro anchors present

**Status: proved for the whole valid corona construction with p_i≥0 for every macro anchor, including arbitrary nonuniform parameter tables and stocks with unused code holes.** Not a proof of general Erdős–Szekeres or arbitrary planar phase Hall. It strengthens the separately proved p=0 and p=1 corona cases and the global local-corner formula.

The actual Euclidean coordinate construction, admissible table conditions, and established convex-position bound are the previously existing main research in `experiments/erdos_szekeres_20261231/corona.py`, `corona_points.py`, `fan.py`, `fan_points.py` and `corona.md`. We use their actual valid stocks with full macro hull H of K present anchors and largest convex subset K. The new result is a precise grade-compatible virtual odd code for each actual root, injective over the entire corona stock, and compatible with the **existing periodic word** of that root by a new nonlinear periodic run-start bijection. The geometry of the center part uses a genuine local-turn neighbor or an actual macro-anchor witness for every turn.

Indices i for macro hull labels H_i are read mod K. The admissible parameters here satisfy
  0≤p_i≤floor(K/2)−1,  p_i≤p_(i−1)+1.
Missing macro anchors (p_i=−1) are outside this theorem. No claim about all arbitrary GP stocks follows from these construction-specific coordinates.

## 1. The outer code and its exact uniqueness

An outer leaf at macro anchor i is given by its allowed nonempty downset/Ferrers diagram D=(D_1,...,D_d). Each row has a positive width, weakly decreasing as row number grows. Denote its maximal corners by pairs (x,r) consisting of the row end x=D_r at the bottom row of each constant-positive-width plateau. Let c be the number of corners. The exact outer-corner theorem already proved
  m_P(x_D)=2c+1.
Define the following hull code:
  S(D,i)={H_i} ∪ {H_(i+x):(x,r) a maximal corner of D}
                    ∪ {H_(i−r):(x,r) a maximal corner of D}.

The row cap d≤p_i follows from the origin cut (a,b)=(0,p_i). The actual macro cut of cyclic distance K−1 has b=0, a=K−2−p_(i−1); thus D_1≤K−2−p_(i−1) even after normalization. Hence
  max corner x + max corner r ≤ K−2−p_(i−1)+p_i ≤K−1.
The two sets of corner labels are therefore disjoint in the cyclic lift from i (all successor offsets x smaller than all predecessor offsets K−r), and distinct within each list because maximal corners have distinct widths and distinct row indices. None equals H_i. Thus |S|=2c+1, exactly its copoint grade.

Every corner pair H_(i+x), H_(i−r) belongs to distinct actual phase classes at the root. For the first macro label the cyclic distance is d'=x, and its original cut bound a=max(0,x−1−p_(i+x)) is strictly less than x; suffix normalization only decreases a. Thus its macro angle is strictly before the direction of column x. For the second label the cyclic distance is K−r; the original cut has b=r−1, because r≤p_i. Its normalized b is at most r−1, so the allowed shape width at row r enforces x≤its normalized a. Hence its macro angle is strictly after this column direction. There is an actual L-neighbor obtained by removing the maximal corner (x,r), whose slope is in this column's direction gap. The two macro hull labels are R-neighbors, with actual slope comparisons to the local secant exactly as in the proved outer-corner orientation argument. Their hull loss events are separated by the intervening opposite gain of this L-neighbor. Thus they cannot be in the same maximal loss-run and are in distinct phases. All direction comparisons are strict and survive macro scaling.

The root's own hull anchor H_i is an L-neighbor. Every other hull anchor is an R-neighbor; the entire half-turn slope-sign sequence begins and ends with actual external R events, as proved in the outer-corner argument. In its doubled circular event order, the two half-turns have opposite seam types, so no loss-run crosses a half-turn boundary. The L-label loss for H_i in the opposite half-turn is thus not grouped with any R-label hull loss. It is a singleton phase class among the hull labels, even if other inner labels share its loss-run. Consequently the code consists of its own singleton plus c pairs, each pair using two distinct classes. Every class different from H_i's receives at most c code labels, and H_i's class exactly one. This is the exact phase-majority condition. No physical triangle-enclosure assumption is made.

For a fixed macro anchor i, recover the maximal corners from the code: the c successor offsets are the distinct widths x_j in increasing order, the c predecessor offsets are K−r_j in increasing order, hence r_j in decreasing order. The antichain pairs correspond in those respective orders. A downset is uniquely determined by its maximal corners. Thus the code is injective within this cluster.

There is also no collision across different macro anchors, even nonuniform p. Write the selected odd set of a code cyclically as s_0=i,s_1,...,s_(2c), with a lift extending by s_(k+2c+1)=s_k+K. The c successors s_1,...,s_c are column labels, the c predecessors s_(c+1),...,s_(2c) are row labels. At its own anchor:
  D_i:=s_0−s_(-c)≤p_i
by the row height. For each paired successor/predecessor s_j,s_(c+j), j=1,...,c, the actual local shape at row r_j, using the raw cut d=K−r_j, gives
  s_(c+j)−s_j=K−r_j−x_j≥p_(s_(c+j))+1.
In other words, every predecessor label b in the last c selected positions has its own c-step preceding selected distance D_b strictly larger than p_b.

Suppose the same S arose from another anchor s_k. If c+1≤k≤2c, its required own preceding c-step gap D_(s_k)≤p_(s_k) contradicts the last displayed inequality with endpoint s_k. If 1≤k≤c, the candidate's c successor positions include s_(c+1); one of its paired constraints is thus the c-step forward gap from s_(c+1) to s_(2c+1)=s_0+K, its paired predecessor in that new cyclic order. That gap equals D_i≤p_i, but the candidate's paired constraint would demand it >p_i. Again a contradiction. This proves unique anchor and complete cross-cluster injectivity of the outer codes for any admissible p table with all anchors present.

## 2. Odd subsets and periodic lattice paths: the correct nonlinear bijection

Use the main periodic path convention: a length-K binary word w with an even number of horizontal steps, extended by its complementary word and periodically repeated. Start at time x+y=0 at (−q,q), where 2q is its number of horizontal steps. The path P is invariant under
  T(x,y)=(y,x+K).
The first half-period has K steps, the second exchanges step types, and T² translates by (K,K). There is exactly one horizontal step starting at each integer x=i; let F(i) be its height. This is a nondecreasing integer function with F(i+K)=F(i)+K.

Let S be the cyclic set of horizontal-run start x-coordinates: the jumps of F, namely i mod K such that F(i)>F(i−1). Let its positive cardinality be l and lift the starts by s_(k+l)=s_k+K. The horizontal run from x=s_k to x=s_(k+1) lies at F(s_k). By T invariance, its image is a vertical run at x=F(s_k), so F(s_k) is another run-start position s_(k+d). The order is preserved, and T maps all horizontal runs bijectively to all vertical runs; hence d is a fixed integer index shift. At that vertical run, the lower height is F(s_(k+d−1))=s_(k+2d−1), and the upper height is F(s_(k+d))=s_(k+2d). T's image has exactly heights K+s_k=s_(k+l) and K+s_(k+1)=s_(k+l+1). Thus 2d−1=l. In particular l is odd, write l=2c+1, d=c+1, and
  F_S(i)=K+s_(k−c)  for s_k≤i<s_(k+1).

Conversely any nonempty odd subset S yields this nondecreasing periodic height function. Its horizontal run maps by T to the vertical jump at x=s_(k+c+1)=K+s_(k−c), whose lower and upper heights are just the two required translated endpoints; hence its monotone path is T-invariant. There is a unique vertex on coordinate-sum zero (all unit steps increase the sum by one, and the path extends in both directions). If its coordinates are (a,−a), after K steps its image is (−a,a+K). Thus the horizontal increment −2a is even, producing the required even binary word. This proves a bijection between the full periodic-word universe and all odd hull subsets, by **horizontal-run start positions**, not bit-transition time positions.

This is also exactly the existing outer word's new code, not only an abstract bijection. For a local diagram D with width w=D_1 and height d, main's `fan.code(K,i,D)` starts its half-period word at time 2i+w, hence position (i,i+w). It first goes vertically K−w−d steps to (i,K+i−d), then reads the reversed rows of D as successive horizontal stretches and one vertical step per row. Its horizontal-run starts in this half are i and i+x for the distinct positive row widths x (the last such start coincides with the next half's first horizontal start, since K−w−d≥1). A vertical run associated to a constant-width plateau with bottom row r begins at y=K+i−r; its image under T is a horizontal run starting at x=K+i−r. The initial empty vertical stretch's image starts at x=i+w, already counted. Thus all starts modulo K are exactly i, i+x, i−r for maximal corners, as in §1. This analytic correspondence can also be verified directly from the periodic word code.

## 3. Center words are exactly the no-active odd subsets

In the main corona center, with all macro anchors present, the periodic condition is
  F(i)<K+i−p_i  for every integer i.
For completeness this is exactly the original center bound in time coordinates, not a new assumption. The horizontal step at x=i is completed by time s+K, s=2i−p_i, iff F(i)≤K+i−p_i−1. This is equivalent to X_(s+K)≥i+1. The T relation in time coordinates is X_(s+K)=s−X_s, so this is equivalent to
  X_s≤i−p_i−1.
Reducing s modulo 2K gives precisely the main cap rule, including its +K wrap adjustment. Taking all such upper constraints over the full period yields the lower/upper bounds used on the first K time coordinates. The default 0≤d_t=t−2X_t≤K bounds are automatic for any even periodic word: if its first half has 2q ones, then d_t=2q+zeros_prefix−ones_prefix∈[0,K] on that half, and reflection gives the other half.

By the valid table condition (p_{i+1}≤p_i+1), the lift i−p_i is nondecreasing. On every horizontal run [s_k,s_(k+1)), with height F=K+s_(k−c), the strict center inequality is therefore most restrictive at i=s_k. Substituting §2 gives exactly
  s_k−s_(k−c)>p_(s_k)   for all selected labels.
Call an odd S with these conditions inactive. Center words correspond bijectively to inactive S. A singleton would have c=0 and left side zero, impossible since p_i≥0, so each center code has size s=2c+1≥3. An outer code necessarily has an active own anchor by §1, so center codes and outer codes are disjoint. For center word distinctness the periodic-word/run-start correspondence already suffices.

## 4. Every periodic turn has an actual angular event witness at its prescribed time

We now prove the distinctive geometric fact giving each center root its actual phase-compatible code.

The central root coordinates are generated from the allowed X_t values at t=0,...,K−1 by nested thresholds in each time slot, as in the established corona construction. A threshold in time slot t has unit direction ray((t+δ)/K), where δ is its index divided by K+2. For all even periodic words, 0≤d_t≤K implies the X_t range at fixed t is at most K/2, so
  0<δ≤K/[2(K+2)]<1/2.
Each chosen threshold vector is positively integer-scaled and multiplied by its power of the base.

Take a vertical→horizontal (VH) corner at time τ mod 2K of the periodic path of a center word. Swap its immediately preceding vertical step and following horizontal step from 01 to 10. Apply the complementary swap at τ+K, preserving T invariance. This creates another legitimate even periodic path, changing only the coordinate X_τ by +1 and X_(τ+K) by −1. For a nonseam pair this is the ordinary swap of adjacent unequal word bits. When τ mod K=0, the previous step is the complement of the last bit: a VH corner at time zero means both first and last bits are 1. Flip both to zero, increasing X_0 by one; after the first step all other X_t within 1..K−1 are unchanged. For a VH corner in the second half with t mod K=0, perform the reverse flip, decreasing the original X_0 by one. The number of horizontal steps remains even. Thus the same exact one-coordinate-difference statement holds at the seam. All default band 0≤d_t≤K constraints remain automatic for the new even word.

Two cases:
- The swapped path is also an allowed central word. Then it is an actual distinct center neighbor y. Its first K coordinate vector differs in exactly one time slot by one unit, so y−x is **exactly the signed single threshold vector** of that slot. If the VH corner lies in the first half-period the sign is positive; if it lies in the second half-period its reflected HV corner gives a negative vector in the first half, equivalently the opposite ray. In both cases its ray parameter near x is (τ+δ)/K modulo 2 with 0<δ<1/2. No dominant-vector approximation is needed here.
- The swapped path is not an allowed central word. The only changed full-period coordinates are the increase at τ and the decrease at τ+K. All center restrictions are upper bounds at macro times s_i=(2i−p_i) mod2K, and the other default conditions are automatic. A violation is therefore possible only at the positive-changed time τ. Hence there is an actual macro hull label H_i with τ≡2i−p_i mod2K at which the upper constraint is saturated in the original path. Such label is present by the hypothesis p_i≥0. It provides a real neighbor ray at x with direction approximately ray((τ+ε_i)/K), where ε_i=(i+1)/(4(K+2)²) is in (0,1/4). Its role is exactly the blocked-turn witness, not an inferred nonexistent point.

For rigor of the angular ordering even when the center set is very small, use the common integer radius D≥1 of all macro vectors C_i (all rational unit vectors were cleared with one common denominator). They give K distinct integer points on the circle of radius D. Since each integer horizontal coordinate from −D to D gives at most two such points, K≤4D+2, and it follows for every K≥3 that D²>K/8 (for K≤7 use D≥1; for K≥8 use the stated bound). The macro scale is 128·size·rad² with size>D/√2, rad≥1, and |x|<√2 rad for every center root. The relative perturbation of the ray from the origin to a scaled H_i when viewed from x is strictly less than 1/(64D² rad); hence its angular perturbation is <1/(32D² rad)<1/(4K). This requires no lower bound on the number of central words.

The ray parameter map is strictly increasing around the cyclic order, with derivative of angle at least 1 between integer parameter jumps (and positive jumps as explained in the preceding corona proof). A witness in time slot τ has parameter within the first half of that unit slot: threshold offset <1/2, macro offset <1/4 with angular perturbation <1/(4K). Comparing two distinct integer slots preserves their order, including across seams: a pair of threshold rays is ordered exactly; a mixed pair has pre-perturbation angular gap >1/(2K), and only one perturbation <1/(4K); a pair of macro rays has pre-perturbation gap >3/(4K) and two perturbations of total <1/(2K). The same comparisons apply between witnesses and actual hull rays at their integer macro times.

Identify each such ray with its **loss** event (all normal directions are rotated by the same right angle relative to the ray), so the antipode is a **gain** event. We have produced a real loss event in the slot of every VH turn, and a real gain event at its antipodal HV turn τ+K. Since the full periodic boundary has alternating VH/HV turns, and all these distinct time slots retain their cyclic order, these events form an alternating cyclic subsequence of the actual rotating-line gain/loss sequence. The number of VH turns equals |S| (one per horizontal-run start modulo the translation period (K,K)); there are equally many HV turns. Adding further events cannot reduce the count of cyclic sign changes. Therefore the true copoint number of this center root satisfies m_x≥|S|. This verifies the exact grade cap required for its virtual code.

Note that these witnesses are actual neighbors from the given same stock: either a real center coordinate obtained by the allowed one-corner word swap, or a present outer hull label whose actual center-bound time blocks that swap. No extra physical points are inserted to increase the copoint count.

## 5. No phase class of the center root can contain a majority of its code

Let the selected hull code be S=(s_k) with |S|=2c+1≥3, using its cyclic lift. The horizontal run starting at x=s_(j−1) ends at x=s_j with height F(s_(j−1))=K+s_(j−1−c). Its horizontal→vertical turn therefore occurs at time
  γ_j=s_j+K+s_(j−1−c)=s_j+s_(j+c),
using the lift period 2c+1.

By §4 there is an actual gain event in this integer time slot. Consider the two hull labels with indices a=s_j and b=s_(j+c), so a<b<a+K. Their actual loss rays are near integer macro times
  A=2a−p_a,   B=2b−p_b,
with the small positive ε offsets and angular perturbations already controlled. Inactivity from §3 gives b−a>p_b. Thus
  A < a+b=γ_j < B,
since γ_j−A=(b−a)+p_a≥1, and B−γ_j=(b−a)−p_b≥1 (integer strict). The hull-macro times themselves are strictly increasing in index by the valid parameter condition. The actual angular slot-order control from §4 proves the gain witness lies strictly between these two real hull losses in the correct lifted cyclic arc. The gain is genuine even at a blocked-turn slot because its macro source label is present.

If one phase class contained c+1 or more labels of S, choose c+1 consecutive selected labels inside that cyclic phase interval. Their first and last labels are some a=s_j and b=s_(j+c) in the above lift. But they belong to the same maximal loss-run, so no gain event occurs in their intervening arc. This contradicts the witnessed gain at γ_j. Therefore every phase class contains at most c selected labels. Together with m_x≥2c+1, the center root's horizontal-run-start code is a permitted virtual phase-majority code.

## 6. Conclusion and exact controls

Every hull label receives its singleton. Every outer root receives the permitted code of §1. Every inner center root receives its permitted code of §2–5. The codes are all distinct: outer injectivity is proved directly; center injectivity follows from their distinct periodic words; outer codes have an active anchor while center codes are inactive; and hull singleton codes are disjoint from all root codes of size at least three. Thus the full phase Hall matching is proved for the actual entire corona family with all macro anchors present, **uniform or nonuniform, gap-zero or positive-hole cases**. Where the original stock has cardinality 2^(K−1), this matches exactly every odd hull subset; with a positive hole count, the remaining code slots are unused.

This is a narrowly specified but broad construction-family theorem and a concrete compatibility of the old periodic-word coding with the new physical copoint-phase and exterior-algebra view. It does not generalize to arbitrary planar stocks merely because a periodic path can be assigned; the center proof depends specifically on actual one-corner swaps producing real neighboring points or on the saturated actual-hull upper constraints, and the outer proof depends on the existing threshold-coordinate clusters.

Run `node check.js`. It independently reconstructs the main exact rational/integer corona coordinates and periodic word of each outer and center root. It verifies GP, actual full hull K and maximum convex size K, exact angular copoints and each chosen code's grade/majority mask, complete code distinctness, the outer corner pair formula versus periodic run-start positions, the full center one-corner swap or actual hull blocker for each VH turn, the cyclic angular order of all witnessed turns (including their antipodes), and the real strict gain between the two selected hull labels of each c-step pair. It tests uniform and nonuniform admissible parameter tables, both full-extremal and positive-hole cases. See control.json.

