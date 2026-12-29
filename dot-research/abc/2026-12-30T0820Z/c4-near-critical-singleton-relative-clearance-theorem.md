# Uniform quadratic relative-clearance threshold near the outer affine slope

This is a sharper quantitative singleton implication than the relative approximate-all-traces chain lemma. At slopes λ approaching the outer threshold 3, the precise robust singleton error is quadratic in 3−λ, **uniformly over arbitrarily long parameter separation**. It uses the actual opening support formula, not a local linearized conjecture. Swapping axes gives the symmetric negative-slope statement.

Recall the opening of ellipse L of normalized semiaxes 1≤A≤B by the unit disk K, U=(L⊖K)+K. In the non-summand case B>A², let y0=sqrt((B²−A²)(A²−1))/A, u_c=A sqrt(A²−1)/sqrt(B²−A²), H(u)=sqrt(A²+(B²−A²)u²), u=|n_y|. Its support is H on 0≤u≤u_c and 1+y0u on u_c≤u≤1.

## Exact homothetic opening deficit

The largest relative support loss is
    d_rel = max_n [1 − h_U(n)/h_L(n)] = (B−1−y0)/B
          = (B−A²)²/[A²B(B−1+y0)].                             (1)
It is achieved at the long-axis normal. Indeed on the tip branch the derivative of 1−(1+y0u)/H(u) is
    [(B²−A²)u−y0 A²]/H(u)³,
nonnegative for u≥u_c because y0 A²=(B²−A²)u_c. On the other branch relative loss is zero. The A=1 case has U=K and the same result directly. Thus (1−d_rel)L⊆U, exactly, and no larger centered homothetic copy of L is in U. This relative defect is smaller than the earlier crude absolute Hausdorff gap divided by the short semiaxis.

For any comparison shape pair normalized as above, if a strict L singleton witness has its target in (1−δ)L and outsiders beyond (1+δ)L, with δ>d_rel, then it gives a strict K singleton witness with inside relative clearance at least
    δ'=(δ−d_rel)/(1−d_rel) ≥ δ−d_rel,
and outside clearance at least δ. Indeed p∈θU, θ=(1−δ)/(1−d_rel)<1. Decompose p=θx+θy with x∈K, y∈D=L⊖K; symmetry and convexity imply θy∈D. The unit disk centered at θy lies inside L and contains the target with the stated gauge slack. Moreover its (1+δ)-expansion about θy is contained in (1+δ)L: for each normal n its support is θy·n+(1+δ)h_K(n)≤h_L(n)+δ h_K(n)≤(1+δ)h_L(n), since K⊂L at their common origin. Thus all originally relatively excluded sites remain relatively excluded. If only an interior clearance is given, strict outside signs are still preserved by containment. This quantitative comparison is a direct pairwise transfer, not a stepwise shrink causing cumulative error.

## Uniform near-3 error, independent of shape span

Take fixed 2≤λ<3 and E=3−λ∈(0,1]. Normalize any smaller parameter shape to K, and let the larger parameter differ by T≥0. After swapping normalized axes,
    A=e^{(λ−1)T}, B=e^{(λ+1)T}=A²e^{E T}.
For T=0 the deficit is zero. Otherwise formula (1) gives
    d_rel(T) = B(1−e^(−ET))²/[A²(B−1+y0)].

If B<2, use A≥1, B−1≥(λ+1)T, 1−e^(−ET)≤ET, and T<ln2/(λ+1). Then
    d_rel(T) ≤ 2 E² T/(λ+1) ≤ 2 ln2 E²/(λ+1)² < E²/3.
If B≥2, B/(B−1+y0)≤2. Thus
    d_rel(T) ≤ 2 E² T² e^(−2(λ−1)T)
              ≤ 2 E²/(e²(λ−1)²) < E²/3.
So **sup over all T≥0 d_rel(T) ≤ E²/3**, with no bound on the parameter span. Conversely take T=1. Since B−1+y0≤2B, A²=e^{2(λ−1)}≤e⁴ and 1−e^(−E)≥E/2, we have d_rel(1)≥E²/(8e⁴). The supremum is Θ(E²) with absolute constants.

It follows that under the near-outer law, any later singleton witness with robust two-sided relative clearance δ>E²/3 transfers directly to each earlier shape with relative clearance at least δ−E²/3. In particular the ordinary strict singleton support cannot have an earlier gap preceding such a robust witness. We do not claim the δ-robust support itself is monotone at the same δ: the guaranteed clearance degrades by the stated quadratic amount.

## A four-point robust obstruction at the same quadratic scale

The quadratic order cannot be replaced by o(E²). At T=1 the normalized axes A,B lie in a fixed bounded range and the curvature at the long-axis contact is κ=B/A²=e^E, with d=κ−1≈E. Use the four-site construction of c4-four-site-singleton-order-witness-theorem.md at that contact. Set κ'=(κ+1)/2, γ=d/8, β=κ'/2−γ=1/2+d/8 and choose local t with t²=c d for a sufficiently small absolute constant (or a rational t with t² between c d/4 and c d). The target p=(0,−γt²) and q0=(0,+γt²) have L-normalized radial gaps γt²/B=Ω(d²). The other two outsiders at (±t,−κ't²/2) have normalized *squared* score
    1+(κ−κ')t²/B + κ'^2 t⁴/(4B²) = 1+Ω(d²).
Since their norms are uniformly bounded, their ordinary relative outside margin is Ω(d²) too. Thus all sites have actual relative two-sided L clearance Ω(E²).

The K-center covering argument is also uniform: lower-half-circle projection slack
    βt²−(t²+β²t⁴)/2 = (d/8)t²−β²t⁴/2 = Ω(d²).
On the upper half, for y≥1/4 use the small upward outsider of height h=2γt², whose projection slack is at least h/4−h²/2=Ω(d²); for 0≤y<1/4 the matching-sign q± projection is Ω(t), dominating its squared-radius threshold. The origin lies strictly in every outsider unit disk, so convexity extends the uniform cover slack to the closed center disk. Consequently the K singleton trace is impossible, robustly, while the larger L realizes it with relative clearance ≥c0 E². This proves the quadratic order sharp for universal robust singleton transfer across the near-outer affine slopes. It does not claim a quadratic chain repair for arbitrary multi-site traces or a new primal strong-net lower bound.

## Exact rational control family

Take E=1/m, λ=3−1/m and parameter q=e^T=(1+1/m)^m, so A=(1+1/m)^{2m−1}, B=(1+1/m)^{4m−1}, κ=1+1/m. All these are rational for integer m. The replay checks the exact rational lower/upper envelopes
    (1−1/κ)²/(2A²) <= d_rel <= B(1−1/κ)²/[A²(B−1)]
and verifies the latter ≤E²/3 and the former ≥E²/648 (A≤e²<9, 1−1/κ≥E/2). It constructs the actual four rational sites with t² in (E/400,E/100], and directly verifies L-relative clearance ≥E²/10^6 and the uniform K-cover inequalities at m=1,2,4,8,16,32,64. All comparisons are exact Fractions.
