# Exact fixed-ratio trace chambers on a finite stock, with finite-bit shape separation

This gives a precise axis-parallel trace-palette version of the earlier precision-collapse results. For every finite planar point stock P, there is a finite set of positive critical ratio-squared inverse parameters r such that the **entire strict ellipse trace palette** is constant on every intervening open interval. Its two extreme tails therefore each have exactly the trace palette of a single actual fixed-ratio ellipse family, not merely a reduction to unions of other geometric ranges. The statement includes all open and closed original traces by finite strictification.

For B-bit rational stock coordinates, every positive critical parameter lies in [1/H,H], H=2^{24B+5}, and distinct critical values have relative separation at least H^(−3). Consequently:
* an arbitrary ratio palette with multiplicative span ≤1+2^{−100(B+1)} occupies at most two relevant trace palettes, and has linear strong nets on that stock;
* an arbitrary very large oriented horizontal/vertical aspect tail, with aspect ≥2^{12B+3}, has exactly one fixed-ratio trace palette per axis direction, including unrestricted translation and scale.

These give linear primal and finite-witness dual strong nets for the stated families, independent of query precision. They apply to axis-parallel ellipses; the separate rank-snap theorem covers ultra-narrow buckets about circular metrics even with varying orientations, and the near-rank-one theorem handles tiny angular clusters. No statement is made about uniform linear nets with unlimited stock precision for nontrivial ratio intervals.

## 1. Exact geometric sign formulation, including the missing direction at infinity

Write the shape parameter r=(b/a)^2>0. An arbitrary axis-parallel ellipse of this ratio has expanded inequality 
   z_i(r)+C x_i+D y_i+E <0 (or ≤0),
   z_i(r)=r x_i²+y_i².
Conversely any strict such sign pattern with at least one negative point gives a real ellipse: the polynomial r x²+y²+Cx+Dy+E has a strictly negative minimum by that point, so completing squares yields positive semiaxes with ratio a/b=1/sqrt(r). An empty trace is realized by a far-away ellipse of any ratio. Thus strict sign patterns are exactly the corresponding fixed-ratio ellipse traces. For a finite stock and either open or closed convention, shift E a sufficiently small amount upwards/downwards to make all desired signs strict while preserving the trace (this only changes the common scale). So the strict palette equals both zero-margin palettes.

Represent each stock point by the homogeneous row
   w_i(r)=(x_i,y_i,1,z_i(r))∈R⁴
and add the extra row e₄=(0,0,0,1). A real linear functional with positive dot product against e₄ is exactly the coefficient vector with positive z coefficient, which can be normalized to one. Thus for a target subset T the exact strict sign feasibility is
   σ_i a⋅w_i>0 for every i,   a⋅e₄>0,
where σ_i=−1 on T, +1 otherwise. The extra row is essential: preserving ordinary unrestricted halfspace trace patterns alone would not guarantee the fixed positive quadratic coefficient required by physical ellipses.

If the stock is noncollinear, the row configuration including e₄ has rank four for every r (use any three noncollinear stock rows and e₄). If stock collinear, each ellipse trace is a consecutive interval of sites along the line and every such interval is realizable with an ellipse of any prescribed positive ratio (choose center along the line and common scale); then the full palette is constant and the rest is unnecessary.

## 2. Four-row minors determine the complete strict palette

For four stock rows,
   det[w_i(r),w_j(r),w_k(r),w_l(r)] = r A+B,
with A the determinant whose last column is x², and B the one with last column y². For three stock rows and e₄, the determinant is a constant signed affine-area minor of their xy coordinates. Include every positive root of a nonidentically-zero four-stock minor among the critical values. Identically-zero minors stay zero and contribute no cuts.

Between distinct consecutive critical values (including extreme intervals), every rank-four minor sign of the augmented configuration is constant. Here is an elementary argument that this preserves the desired strict sign palette without overlooking degeneracies.

For a fixed subset T use the signed row configuration v_i=σ_i w_i, plus v_∞=e₄ with its positive sign. By Gordan's theorem of the alternative, a functional strictly positive on every v exists iff there is no nonzero nonnegative dependence among these labelled rows. Any nonnegative dependence with inclusion-minimal support has all coefficients positive on that support; its support is a minimal linear dependence (a circuit). Indeed if another dependence on the support is independent of this one, choose its sign and subtract a positive multiple until some coefficient first becomes zero while others remain nonnegative; some coefficient remains positive, contradicting minimality. A proper-support dependence would likewise be independent. Thus the support has rank one less than its size and its coefficient signs determine whether it is positive.

The independence of any subset of ≤4 rows is determined by whether it extends to a rank-four nonzero minor, and hence is invariant whenever all rank-four minor signs are invariant. For any such minimal dependent support (of size ≤5), extend all but one of its independent rows to a rank-four basis from the entire configuration. The coordinates of the remaining row in this basis, and therefore the signed dependence coefficients, have signs fixed by Cramer's rule from the same rank-four minors, including the zero signs. Multiplying rows by the target σ_i multiplies the known minor signs correspondingly. Thus all positive-circuit obstructions, and by Gordan all strict sign feasibility conditions with e₄ positive, are identical on that open interval. This proves the whole physical ellipse trace palette is constant on each open interval.

One can also obtain this conclusion immediately from the oriented-matroid determinant sign theorem, but the argument above specifies the physical coefficient orientation and all rank subtleties directly.

## 3. Critical values need no extra palette if an adjacent open cell is represented

Every strict sign pattern realized at a critical r₀ persists for sufficiently small perturbations of r on either side with the same C,D,E: it is a finite set of strict inequalities polynomially continuous in r. Hence the critical trace palette is contained in the palette of both adjacent open cells (using their constant-palette property). Consequently, for a prescribed palette of allowed shape parameters, choose one actual parameter in each of its occupied open cells; any critical parameter whose adjacency is represented can be omitted. A critical-only cell with neither adjacent occupied open cell may need itself.

In particular if a prescribed multiplicative ratio interval crosses at most one critical value, at most TWO actual ratios suffice to capture every trace in its palette (two sides if both occupied, one if only a side and critical are occupied, or the critical alone). For either extreme tail any one allowed parameter in that tail suffices for its entire complete trace palette. This conclusion is stronger in the aligned setting than representing each high-aspect trace as a small union of simpler pieces.

## 4. Finite-bit degree and spacing

Suppose every rational x_i,y_i has numerator and positive denominator of at most B binary bits. Multiply each row of a determinant for A,B by its positive product d_x² d_y², at most 2^(4B). The resulting columns are integral (including x²,y²) and their entries have magnitude at most 2^(6B). Each four-row determinant integer coefficient therefore has magnitude at most
   4! 2^(24B) < H = 2^(24B+5).
For a positive critical r=−Bcoef/Acoef, the numerator and denominator after reduction are integers of magnitude at most H, and both are nonzero. Thus 1/H≤r≤H. Distinct positive critical rationals differ by at least H^(−2), and their relative distance normalized by the larger value is at least H^(−3).

If the oriented ratio ρ=a/b has multiplicative span at most 1+ε with ε≤2^(−100(B+1)), then r=1/ρ² has span at most (1+ε)²≤1+3ε, yielding relative width strictly below H^(−3). It contains at most one positive critical value. By Section 3 its trace palette equals that of at most two actual fixed ratios. If instead the oriented aspect is extreme in either direction, max(ρ,1/ρ)≥2^(12B+3), then the corresponding r is strictly outside [1/H,H], so its entire tail has exactly one actual ratio's complete trace palette.

For the primal nets, a fixed ratio is an affine image of disks and has linear strong nets. A finite union of at most two such trace families is handled by summing their nets at the original relative threshold. For the dual restricted to the same B-bit witness stock, map every actual ellipse trace to one actual fixed-ratio ellipse of the appropriate cell representative, retaining its original incidence exactly. Use the one-ratio linear dual net on each label part at the absolute depth threshold divided by the at most two parts, and map chosen representative ellipses back to original labels. Label multiplicities are harmless, since finite strict signs can be preserved by small separate translations. This proves both stated linear results.

The extreme-tail part also establishes that in the earlier arbitrary-common-scale finite-bit affine upper it suffices to process |s|≤O(B) without any tail scale classification. These precision conclusions make no assumptions on the bit length, center or scale of individual queries and use the original physical zero-margin trace palette.

## 5. Independent exact Fourier–Motzkin controls

The companion checker does not use determinant signs to decide trace feasibility. Instead it independently enumerates every subset of eight rational six-point stocks for multiple rational ratio parameters, and eliminates the three real unknowns C,D,E by exact strict Fourier–Motzkin elimination. Every inequality is strict, every combined inequality uses positive multipliers, and duplicate rows are removed by positive normalization. It verifies equality of full trace palettes at two distinct values in each open cell, equality of the extreme tiny/huge ratio palettes with their adjacent ordinary cell representatives, and containment of every critical palette in both adjacent open palettes. Across 34 positive critical values, 42 open-cell palette comparisons and 16 extreme-tail comparisons, all 12928 exact subset-feasibility checks pass. The bit separation inequalities are likewise checked with exact Fraction operations. This control is independent of the circuit characterization above.
