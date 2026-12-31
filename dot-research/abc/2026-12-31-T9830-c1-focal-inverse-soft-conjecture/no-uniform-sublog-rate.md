# C1: On one fixed analytic cylinder the area-law little-o bound admits no universal improving rate

This is a sharp quantitative caution accompanying the smooth focal-rank conjecture and the fixed-law area theorems. A single arbitrary area-density law can approach the full logarithmic scale as slowly as prescribed while still having leading coefficient zero. The construction uses ordinary actual balls with strict whole-support traces, not abstract weak hitting sets.

## 1. Statement

Fix once and for all an arbitrarily small nondegenerate angular/vertical patch of the unit circular cylinder in R³. Let g:[1,∞)→(0,∞) be any function with g(R)→∞ (monotonicity not required). There exists one compactly supported probability μ absolutely continuous relative to the area of this fixed analytic cylinder such that
\[
 h(\mu)=h_{\rm iid}(\mu)=0,
 \qquad
 \limsup_{R\to\infty}
 \frac{g(R)\,\tau^\mu(R)}{R\ln(2+R)}=\infty, \tag{1}
\]
and on one iid sequence almost surely there are increasing prefixes and thresholds with R=N/k→∞ for which the same latter quotient for τ_k(P_N) tends to infinity.

The law depends on g; no one law is claimed to defeat every possible g simultaneously. Its density is integrable, without boundedness, smoothness or full-support assertions. It can be chosen so that both the deterministic and eventual iid leading **logarithmic exponent** are one, i.e. the limsup of log(max{1,τ/R})/log ln(2+R) is one, despite the leading coefficient in (1) being zero. The exponent assertion uses the corresponding directed iid limsup; universal O(Rln R) supplies the upper.

The input is main's sharp finite axis-parallel ellipse profile (paper/geometric-transversals/chapters/09-switch.tex, label thm:profile, b=1), and the exact physical cylinder transfer of packet 78; the weaker finite Ω(Lln L) lower suffices for (1). The zero leading coefficient on the same cylinder for arbitrary area density is already the analytic separated-chart theorem and also the smooth channel theorem 114 (both principal self-derivatives are identically zero).

## 2. Private finite hard banks with positive area rather than point masses

Take disjoint open vertical intervals I_j in the allowed patch, with lengths tending to zero and converging toward a single limiting vertical coordinate v_* outside all I_j. Pick interior angular/vertical centers (E_j,v_j) in the patch converging to one point (E_*,v_*). At every j restrict all bank angular coordinates to a short interval about E_j of diameter at most 2^(-j) and all bank heights within I_j. This ensures the actual banks form a compact union of closed rectangles plus the one limiting point. Choose weights w_j=2^(-j) for j≥1, so sum one.

Choose integers L_j→∞ as large as needed, imposing
\[
 \ln L_j\ge j^2+ j|\ln w_j|,\qquad
 \ln\ln L_j\ge j^2,\qquad
 g(t)\ge j/w_j\quad\text{for every }t\ge L_j/w_j. \tag{2}
\]
All these conditions are possible because g(t)→∞. Make R_j=L_j/w_j strictly increasing. Choose one finite stock of m_j planar actual sites and a finite family of actual axis-parallel ellipses of threshold 1/L_j whose strong hitting cost on that stock is at least (1−ε_j)L_j ln L_j, ε_j→0. As in 78 choose finite witnesses with all strict signs, by shrinking any open witness slightly preserving inside labels, and perturb to rational distinct x coordinates and distinct y coordinates if desired. Preserve all chosen signs simultaneously.

Use stereographic circular coordinate E(t)=((1−t²)/(1+t²),2t/(1+t²)), rotations of horizontal unit circle vectors denoted by multiplication. Map each site to
\[
 P_i=(E_j E(\lambda x_i),v_j+H y_i).
\]
For ellipse center (a,b), radii A,B, choose s=H²B²/(4\lambda² A²), actual ball center c=(s E_j E(\lambda a),v_j+Hb), squared radius r²=(1−s)²+H²B². As established directly in 78, the true power on a mapped representative divided by H² is
\[
 (y_i-b)^2-B^2+\frac{B^2}{A^2}\,
 \frac{(x_i-a)^2}{(1+\lambda^2x_i^2)(1+\lambda^2a^2)}. \tag{3}
\]
Take one sufficiently small positive λ to preserve every strict sign in this finite bank and keep its angular locations inside the allowed short interval. Then H can be arbitrarily small, independently of (3). For any cylinder point (E,v) the corresponding true ball power is exactly
\[
 (v-v_j-Hb)^2+2s[1-E\cdot (E_j E(\lambda a))]-H^2 B^2. \tag{4}
\]
Thus its entire cylinder trace lies within the interval v_j+H(b−B,b+B). Choose H so those finitely many witness intervals have their closures strictly inside I_j, and all representatives in I_j. This means every bank ball strictly excludes every other bank and the limiting point, independent of its pointwise angular geometry.

For bank j, shrink a closed parameter rectangle about each of its m_j actual representatives, disjoint with positive diameter/area (distinct representative coordinates), wholly contained in the short angular band and I_j. By finite continuity, ensure every one of the chosen local true ball powers has its prescribed strict sign at **every physical surface point of every such closed rectangle**. This is possible with arbitrarily small positive rectangles, not merely zero-area points. No other bank imposes further sign conditions, by the exact vertical exclusion (4). Give each rectangle uniform area density normalized to mass w_j/m_j. The sum of all these densities is nonnegative integrable with mass ∑w_j=1, defining μ. Its support is exactly the union of these closed positive-area rectangles and the single limiting point. The limiting point has zero mass and is strictly outside all witness intervals.

Every local bank ball whose ellipse trace contains at least m_j/L_j representatives therefore has true mass≥w_j/L_j=1/R_j. Any finite support strong net hitting all these bank balls must use at least (1−ε_j)L_j ln L_j labels/points in that bank's rectangles: project each selected support point to the rectangle slot containing it; only such slots can hit these balls, with exactly the original finite stock's incidence. Multiple selected points in a slot cannot reduce the original number of distinct demanded slots. Points outside the bank cannot help. Thus
\[
 \tau^\mu(R_j)\ge (1-\epsilon_j)w_j R_j\ln L_j. \tag{5}
\]
By (2), ln L_j/ln(2+R_j)→1 and g(R_j)w_j≥j. This proves the divergence in (1), with h(μ)=0 from the analytic-cylinder/channel upper. The additional condition ln ln L_j≥j² and ln w_j=−j ln2 give log(w_j ln L_j)/log ln(2+R_j)→1, proving the exponent claim.

## 3. Iid actual-label transfer

Choose η_j↓0, and a deterministic increasing sequence N_j sufficiently large that N_j/R_j→∞ and
\[
 m_j\exp[-\eta_j^2 N_j w_j/(2m_j)]\le 2^{-j}.
\]
By the binomial lower-tail inequality and union bound, except on a summable failure event every rectangle of bank j contains at least (1−η_j)N_j w_j/m_j actual sampled labels. Borel–Cantelli gives all these desired bank events for sufficiently large j on the one iid sequence; independence of these events is unnecessary. Set k_j=floor((1−η_j)N_j/R_j), positive eventually. Every saved threshold-heavy local ball contains at least (m_j/L_j)(1−η_j)N_j w_j/m_j≥k_j labels in that bank. Labels outside the actual bank cannot hit the ball; no boundary ambiguity because all actual closed rectangles had strict signs. Any genuine strong net of the actual prefix must therefore occupy at least the original hitting count of distinct bank slots, so τ_{k_j}(P_{N_j})≥(1−ε_j)L_j ln L_j.

With R'_j=N_j/k_j, we have R'_j≥R_j and R'_j/R_j→1 by η_j→0 and N_j/R_j→∞. In particular (2) gives g(R'_j)w_j≥j even for g nonmonotone. Dividing the lower by R'_j ln(2+R'_j) establishes the asserted iid divergence and the same exponent lower. The channel/analytic area theorem gives h_iid(μ)=0 almost surely on the same sequence, including at every other prefix and threshold in the directed limsup.

This proves that no rate g(R)→∞ uniformly improves Rln R for all fixed arbitrary area densities on even this one fixed smooth analytic cylinder, although each individual law has little-o leading cost. In particular the putative focal-soft-dimension principle should predict vanishing leading coefficient, not a uniform logarithmic-exponent gain or a constant depending only on the underlying smooth carrier. A bounded-density or quantitative-density-regularity version requires separate geometric analysis and is not addressed by this construction.
