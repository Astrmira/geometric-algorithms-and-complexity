# Width-debt guillotine separators give the sharper conic palette upper C≤1/10

**Theorem.** Let A_1,...,A_m and B_1,...,B_n be two contiguous positive-width interval partitions, with widths a_i=g_{i−1}+g_i and b_j=h_{j−1}+h_j for strictly positive site gaps g_0,...,g_m and h_0,...,h_n. These are exactly the physical consecutive-neighbor guard widths, up to a positive common scale. If m,n≥2, any disjoint open sum-window subfamily has cardinality P satisfying
                         5P ≤ (m+2)(n+2)−5.       (1)
The following also holds for m=1 or n=1, except the trivial 1-by-1 rectangle, whose optimum is one.

Consequently the common parabola/hyperbola/circle and microscopic analytic generic worst metric palette coefficient C obeys
1/12 ≤ C ≤ 1/10.
This strictly improves the earlier 3/25 upper by a different mechanism: a recursive guillotine separator derived from actual metric interval lengths and the positivity of site gaps. The 1/12 lower is the independent nested triple-type construction, not introduced in this proof. No exact value is asserted.

## 1. Width debt on every contiguous subrectangle

Let s_0<...<s_m and t_0<...<t_n be the partition breakpoints, a_i=s_i−s_{i−1}, b_j=t_j−t_{j−1}. A selected request (i,j) corresponds to the exact open sum window
W_ij=(s_{i−1}+t_{j−1}, s_i+t_j)
of positive width a_i+b_j. Consider any disjoint selected family S.

Restrict to an arbitrary nonempty contiguous subrectangle I×J, with I={p,...,q}, J={u,...,v}. Let r_i count selected requests in row i of this restriction, and c_j count those in column j. All the selected windows of the restriction are disjoint and lie within
(s_{p−1}+t_{u−1}, s_q+t_v),
of total length Σ_{i∈I}a_i+Σ_{j∈J}b_j. Therefore summing their lengths gives the exact inequality
Σ_{i∈I}(r_i−1)a_i + Σ_{j∈J}(c_j−1)b_j ≤ 0.         (2)
Open interval touching causes no problem; length is additive on disjoint open intervals. This holds independently for every contiguous subrectangle of the same original selected family.

Substitute the physical consecutive-gap form a_i=g_{i−1}+g_i. On the row side the coefficients of the original positive g variables are
r_p−1,   r_i+r_{i+1}−2 for p≤i<q,   r_q−1,
corresponding respectively to the two boundary gaps and the internal adjacent-row gaps. On the column side there is the analogous list in positive h. This is the **width-debt** expression in (2); every gap variable involved is strictly positive.

If all these integer coefficients are nonnegative, (2) forces every coefficient to be zero. The boundary row condition r_p=1 and each recurrence r_i+r_{i+1}=2 imply every row count equals 1. Similarly every column count equals 1. Thus the selected family in that rectangle is a perfect matching, of size equal to both side lengths.

Otherwise a negative coefficient gives one of the following actual **guillotine separators**:
- an empty first or last row, or an empty first or last column;
- two consecutive rows with at most one selected request in total within this rectangle, or two consecutive columns with at most one such selected request.

This dichotomy applies recursively to all contiguous subrectangles, including those obtained by cutting a previously selected family. It depends essentially on the positive site-gap decomposition of widths, not merely positive arbitrary partition widths.

## 2. Exact finite induction

For nonnegative dimensions m,n define
F(m,n)=(m+2)(n+2)/5−1.
We prove P≤F(m,n) for all actual disjoint families in rectangles with positive dimensions except (1,1), and for empty-axis rectangles whenever the other dimension is at least 1. We only invoke empty-axis rectangles with the other dimension at least 2 in the main induction.

If one dimension is zero, P=0 and F≥0 whenever the other dimension is at least 1. If m=1 and n≥2, any two selected windows in adjacent columns overlap strictly: their B intervals touch, and their common A interval has positive length. Thus at most every other column can be selected, so P≤ceil(n/2). Directly,
ceil(n/2)≤(3n+1)/5=F(1,n)
for n≥2 (odd n=2l+1 uses l≥1; even n trivial). Symmetric for n=1,m≥2. The 1×1 maximum is one and is not fed into a larger two-axis cut below.

Now m,n≥2. By the width-debt dichotomy one of three cases applies.
1. The selected pattern is a perfect matching. Here m=n≥2 and P=m≤(m+2)²/5−1, since m²−m−1≥0.
2. An outer boundary row or column is empty. Delete it; the same selected requests remain in a smaller contiguous rectangle. Apply induction (the remaining other dimension is still at least 2) and monotonicity of F in each argument.
3. There is a two-consecutive-row separator with at most one selected request, or symmetrically two columns. For rows, delete those two rows and separate the rectangle into the upper m_1×n and lower m_2×n contiguous subrectangles, with m_1+m_2=m−2, each individually still a disjoint family. Then
P≤P_1+P_2+1≤F(m_1,n)+F(m_2,n)+1
 = [(m_1+2)+(m_2+2)](n+2)/5−2+1
 = F(m,n).
Both smaller rectangles have n≥2, so none is the excluded 1×1, and empty child rectangles are legitimate. The symmetric column split has exactly the same identity.

Induction proves (1) for every actual disjoint pack. This is a finite analytic upper, not a recurrence whose asymptotic behavior is inferred numerically.

## 3. Consequences for the common C coefficient

For two k-site consecutive motifs from the previous finite-block variational law, m=n=k−2 interior guard intervals have exactly the consecutive-gap widths used here. For k≥4,
b(U,V)≤k²/5−1.
Take expectations over any finite motif mixture and divide by 2k². Then C_k≤1/10−1/(2k²). The prior theorem C=lim C_k gives C≤1/10, as claimed. The nested triple-type theorem gives C≥1/12.

The same C governs circle/affine ellipse and both noncompact conic models, as previously established; exact finite genericification yields C_gen=C, and all analytic local microscopic generic palette types share it by the local universality theorem. Thus all those bounds improve simultaneously.

This also sharpens the previously proved **balanced-mass distribution upper for global arbitrary positively curved ovals**. On the unbalanced two-arc local patch of that theorem, exact tuned SPD threshold order equals some weighted physical additive model. All such models still satisfy (1). For padded size-k cores (k interior requests per axis), their cross-cover upper becomes (k+2)²/5−1 instead of the prior weaker square-packing expression. Balanced-pair patches still use the general monotone-grid bound (k+1)²/4. Repeating the same compact-cover/empirical-measure argument, first n→∞ then k→∞ and shrinking the balanced-neighborhood threshold, gives
limsup E(P_n)/n² ≤ (1/10)(1−b)+(1/8)b
                 = 1/10+b/40,
where b=(μ⊗μ)(B) for the limiting empirical measure and balanced relation of that theorem. Hence nonatomic limiting measures on a nonellipse real-analytic positive-curvature oval have upper 1/10. The earlier near-1/8 atomic balanced-clique concentration consequence persists. We do not use this to claim the arbitrary global oval coefficient is C; concentrated balanced cases remain.

## 4. Exact controls

The standalone rational checker constructs 160 physical consecutive-gap partition pairs, with both equal-order and strongly different gap scales, and computes maximum interval packing by exact greedy. It verifies the total width debt inequality and its literal expansion in the positive site-gap basis on 82,290 sampled/exhaustively small contiguous subrectangles of those real packed families. It checks the negative-coefficient separator dichotomy, including 81,497 separator cases and 793 nonnegative perfect matchings, and the finite bound (1). It then explicitly reconstructs valid guillotine decomposition trees of all full-stock packs (3,385 visited nonempty nodes, 1,276 empty-boundary cuts, 1,114 adjacent-two-axis cuts), verifying all selected-request accounting. These are exact controls of the analytic induction.

The bound does not apply to arbitrary unlinked positive interval widths: the earlier example with alternating narrow/large widths and separated sum centers gives asymptotic b-density 1/4 there, exceeding the 1/5 physical density upper. No external priority claim is made.

The remaining sharp conjecture C=1/12 is unproved. This theorem reduces the gap to [0.083333...,0.1].
