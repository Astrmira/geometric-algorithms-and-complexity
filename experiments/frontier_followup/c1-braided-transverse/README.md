# Three transverse powers: each deeper heavy row crosses both earlier partitions

One N-point rational sample in three dimensions, for every sufficiently large N, admits strong-net lower bounds Ω((N/k)log(N/k)) at the three prescribed thresholds

    k₁=ceil(N^{2/3}),    k₂=ceil(N^{4/9}),    k₃=ceil(N^{1/3}).

Every final site lies on heavy tests in all three banks. **Inside any deeper table, the map from its labels to each earlier bank's labels is injective**. Thus every heavy row of the third bank visits Ω(log N) different labels of the first bank as well as Ω(log N) labels of the second. This is not automatic in [the successive circle lift](../c1-braided-triple/README.md); there each third row stays inside one first label. We do not claim a full band. Three thresholds alone without crossing or shared-support conditions can be obtained by much simpler means.

The key is to expose a *whole tilted column* for an interval of kinetic times via a sign reversal of its quadratic curvature. No circle is needed after the first physical placement. All later refinements stay in the same rank-five chart.

## 1. Addresses and capacities

Use the sizes and exchange labels of [the adjacent-chain proof §1](../c1-braided-triple/README.md), except take every a_i=floor(p_i/8). Explicitly M₀=1,

    p_i=floor(log₂(N/(M_{i−1} k_i)))−7,   m_i=a_i 2^{p_i−2},   M_i=M_{i−1}m_i.

Writing L=log₂ N, we have p₁∼L/3 and p₂∼2L/9, p₃∼L/9. Each bank-i table has m_i even-index labels at levels j=p_i−a_i,…,p_i−1; both horizontal index A (length h=p_i−j) and vertical index (length j) end in zero. Its vertical address w means the j-bit vertical index padded by zeros out to p_i bits. A column fixes A including its length. Write L_i(A)=(A₁,0,…,A_h,1,0,…) padded to exactly 2a_i bits, with the final pair using 1 instead of 0. A query at horizontal word s uses S_i(s)=(s₁,0,…,s_{a_i},0) with no guard flipped.

In one bank-one column let P=j₁−1 be the number of free bits of a first label y. Use one second table for each P-bit mask c. Assign each second label (A,w) to

    y=c XOR (L₂(A), w, 0,…,0).

This fits since P≥p₁−a₁−1>2a₂+p₂ for large N. For fixed c the entire assignment is injective: L₂ recovers h and A, after which w determines the vertical index. For each y and each second address there is exactly one c. In a second column let P'=j₂−1 and use one third table per P'-bit mask c'. Assign each third label (A',w') to the free second vertical bits

    y'=c' XOR (L₃(A'), w', 0,…)

since P'≥p₂−a₂−1>2a₃+p₃. This is again injective within each table. As one third table lives in one second column, the composition is injective to the first bank as well. Every bank-i label has M₃/M_i descendant groups, before pruning, without any overhead for the masks.

## 2. Mixed angular address

Choose E=4096·4^{2p₃}, B=4096 E^{2p₂}, d=2a₂ and λ=B^{−d−1}. For the first bank use the unit-direction chart in [braided fans §2](../c1-braided-fans/README.md), but for any word y of length at least d use

    x(y)=Σ_{l=1}^d y_l B^{−l} + λ Σ_{l>d} y_l E^{−(l−d)}.

Zeros may be appended. Each successive place value is at most 1/16 the previous. Thus the first differing bit gives chord distance >1.8 times its place value, and a match through j gives chord distance ≤2/15 times the jth place value. Use H=B^{d+1} E^{p₁}, W=4096H², R=H W^{2p₁}. At level j use (1−s_j²/4) in place of (1−B^{-2j}/4) in the axial position, where s_j is the jth place value (≥1/H). Explicitly the column center along its axis is [u]_W+(W^j/16)(1−s_j²/4) for horizontal lower endpoint u, its radius (W^j/16)²/(2R), and the angular direction is v(x(y))=(1−x²,2x)/(1+x²). A row (s,t) uses center ([s]_W,Rv(x(t))) and radius R. The same two error estimates (<s_j²/32 each), gain ≥7s_j²/16 and angular losses ≤.01s_j² versus >1.6s_j² give strict signs. The five-radius column neighborhoods are disjoint as there. All further scores are local in such a column.

Split the mask c=(c_H,c_L) at position d. Let f be the base-E binary fraction of length P−d. Then each second label has

    x=x_A+λ(T_w−1),    x_A=base-B fraction of c_H XOR L₂(A),
    T_w=1+f(c_L XOR (w,0,…,0)).

Use T_t analogously with query vertical word t; use X_s the base-B fraction of c_H XOR S₂(s). Write U=B^{-2h} and V=E^{-j₂}. Horizontal match implies ||x−X_s|/U−1|≤1/(B−1); horizontal mismatch gives |x−X_s|/U≥B(1−1/(B−1)). A vertical match gives |T_t−T_w|≤V/(E−1); otherwise the difference is ≥V(1−1/(E−1)). The XOR signs cannot disturb these leading-place bounds.

## 3. One kinetic chart for both banks

A label at first fraction x has two free coordinates r,z, hence affine score r+bz. Tests add an arbitrary quadratic in x. Use the [finite meridian lift](../c1-kinetic-fan/README.md) just once at the end. For each second mask c put δ=B^{-8p₁}, b_c=integer(c)δ^{-2}. Give each second label the affine score

    F(b)=H_c(b)+U² [2T_w−β(T_w²−V²/4)],
    H_c(b)=δ(2bb_c−b_c²),     β=b−b_c.

For a second test use b=b_c+1/T_t and subtract δb²+T_t(x−X_s)². In its own mask, after multiplying by T_t/U² the result is

    V²/4−(T_w−T_t)² + T_t²[1−(x−X_s)²/U²] − δ/(T_t U²).

On horizontal match, the last two error terms have total magnitude <V²/16 by the choices of B and δ; horizontal mismatch makes the score negative. Foreign masks are excluded since H_{c'}(b)=δ b²−δ(b−b_{c'})²; when |b−b_{c'}|≥δ^{-2}/2, this negative penalty dominates 10+4|b−b_{c'}|, while the bracketed label contribution is at most 4+4|b−b_{c'}|.

Now fix one second column (c,A), and choose **any** β∈[−2,−1]. Subtract the quadratic continuation

    G_{c,A}(b,x)=H_c(b)+U² [2T(x)−β(T(x)²−V²/4)],    T(x)=1+(x−x_A)/λ.

It gives exactly zero on the entire designated column. It excludes every foreign mask because the bracket for any real T is bounded below by −2 by completing the square, and H_c≥δ b²−4δ. For a different A' in this mask, the first differing bit of L₂(A),L₂(A') occurs by position min(2h,2h'), so

    |x−x_A|≥max(U,U')/2,     |T(x)|≥max(U,U')/(3λ)≥B/3.

Thus the bracket in G is at least T(x)²/2, and its contribution exceeds U'² B²/18 up to equality (use U≥Bλ). The actual contribution of A' above H_c is ≤12U'², so the exclusion is strict. This last inequality is the crucial reason for leaving an extra factor B between the two digit chunks. It is not a separation assumption about subsequent test rows.

## 4. Third addressing inside the exposed column

Within the chosen second column,

    x=x_A+λ f(c_L XOR (y',0,…)),

since its free bits y' have length P' and all remaining w digits are zero. Consequently the variable Y=(x−x_A)/λ, up to a fixed additive tail, is the base-E fraction of y' XOR the first P' bits of c_L. A third query at horizontal s' uses the fraction Y_s with its own mask c' XOR those same bits XOR (S₃(s'),0,…), plus the identical additive tail. For the corresponding label Y, its first difference on horizontal match is exactly at position 2h' from the flipped guard. The third vertical bits encoded **after** position 2a₃ can change the horizontal error only within the usual tail 1/(E−1).

For clarity the third scores can be generated from scratch as follows. Put V'=4^{g−j₃}, D=4^g, g=p₃, U'=E^{-2h'}, T'_t=D+[t']_4 and T'_w=D+[w']_4, where brackets read the full g-bit strings as base four integers. Set κ=U'²/(T'_w²−V'²/4), δ'=E^{-8(P'+g)}, t_{c'}=integer(c')δ'^{-2}. For a label in its own mask c' use

    F'(t)=κ(T'_w+t−t_{c'}) + δ'(2tt_{c'}−t_{c'}²).

For a query in c' use t=t_{c'}−T'_t/2 and subtract Q'(t,Y)=δ't²+(Y−Y_s)²/(2T'_t). These are precisely the [horizontal and vertical estimate of §§3–4](../c1-braided-fans/README.md) with a still smaller penalty: the normalized horizontal error is <1/32, vertical differences <V'/3 versus ≥2V'/3, and all foreign masks are excluded by δ'(t−t_{other})². In particular, all desired signs are strict.

Choose one positive affine rescaling t↔β sending the finite third query times into [−2,−1] (use a rational interval larger than their range). Replace each second label by its third descendants, leaving x fixed and replacing F(b) by

    F(b)+ε F'(t(b−b_c)).

Here t is the inverse affine map, and F' uses the descendant's own mask inside its own column. The result is still affine in b. A third test for the column now subtracts

    G_{c,A}(b,x)+ε Q'(t,Y(x)).

On its designated column the sign is exactly that of the third test. On every other column the zeroth-order exclusion is strict. Likewise all second tests were strict before this perturbation. Thus sufficiently small positive ε preserves every required sign. This works with overlapping b-intervals for different columns: the subtracted quadratic, not a time assignment, selects the column.

## 5. Physical sites, common core and the midpoint variant

Scale b into [−1,1] by dividing it by a common positive bound and multiplying every label slope by that bound. Keep the computed test quadratics. In each first circle use the exact lift of [braided fans §5](../c1-braided-fans/README.md) with a fresh positive parameter small enough to preserve all signs and first positions' tests. The local balls lie in the four-radius neighborhood, disjoint from the other columns. E and B have O(log N) and O(log² N) bits respectively. The full angular addresses, H, W and phase offsets have O(log³ N) bits; the first-bank radii have O(log⁴ N) bits. All remaining rational operations have bounded depth apart from digit strings and powers already costed. Both perturbations can be chosen dyadic of O(log⁴ N) bits successively, since nonzero rational margins and polynomial error coefficients at each step have this height. Distinct terminal labels differ on the third tests. Cloning to N points costs O(log N) additional bits.

Apply exactly [the three-bank peeling and projection proof §5](../c1-braided-triple/README.md): degrees per site are 2^{p_i} over M_{i−1} tables, pre-pruning subtree sizes M₃/M_i, and M_{i−1}2^{p_i}k_i≤N/128. With q=floor(N/M₃) it retains >3M₃/4 groups and after refilling every site belongs to ≥2^{p_i−1} indexed heavy rows in each bank. Each bank requires at least M_i/4 net points. Since each label has at most 2(q+1)M₃/M_i sites, every heavy bank-i row takes Ω(a_i) labels, and these have distinct images in each earlier bank by injectivity. Every occupied parent label meets exponentially many distinct child masks since it retains >1/16 of its groups and each mask contributes at most one child label to it.

If the middle exponent is instead **1/2**, keep the same a_i. The first capacity P>2a₂+p₂ still holds, but P'>2a₃+p₃ need not. In this case discard w' from the assignment of y', using c' XOR (L₃(A'),0,…). All third estimates still hold. Injection into earlier labels holds on **each third row**, since different levels have different last guards; it is no longer asserted on an entire third table. For the second-to-third mask count use the level argument in the adjacent-chain proof instead of table-wide injectivity. This gives the same full-log lower, common heavy participation and pairwise heavy-row crossing at 1/3, 1/2 and 2/3.


## 6. Symbolic capacities

Put γ₀=1 and Δ_i=γ_{i−1}−γ_i for any fixed 1>γ₁>γ₂>γ₃>0. Then p_i∼Δ_i log₂ N regardless of any sufficiently small fixed positive choices a_i=floor(νp_i), 0<ν≤1/8. Whenever Δ₁>Δ₂>Δ₃, choose ν so (1−ν)Δ_{i−1}>(1+2ν)Δ_i for i=2,3. These are precisely sufficient for both full addresses above. Whenever only Δ₁>Δ₂ is known, impose the i=2 inequality and (1−ν)Δ₂>2νΔ₃ instead; this suffices for the row-injective variant with unused third vertical bits. No general exponents outside these inequalities are inferred from this particular encoding.

Run python3 -B check.py for rational bank-two predicates, both curvature endpoints, third address and threshold checks. Run python3 -B physical.py for actual three-dimensional squared powers in a smaller row-injective chart, including foreign second and third masks. This small control uses less conservative phase-separation exponents and does not stand in for the asymptotic perturbation proof.
