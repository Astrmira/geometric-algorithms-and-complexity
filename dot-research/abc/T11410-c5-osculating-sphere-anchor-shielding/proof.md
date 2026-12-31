# Osculating-sphere anchor shielding for real local curve ball nets

## Theorem and interpretation

Let γ(t) be a C⁴ curve in R³ near t=0 with Taylor coefficients
γ(t)=r+t d+t² e+t³ f+t⁴ g+o(t⁴).
Require d,e,f independent. Let β be the unique vector solving
β·d=0, β·e=||d||², β·f=2d·e,
and require a₄=||e||²+2d·f−β·g ≠0. The osculating sphere at r has center r+β/2 and radius squared ||β||²/4>0. Fix any finite set of M distinct anchor points, distinct from r, all strictly off this sphere. Define I as the subset inside its sphere, i.e.
π(a)=||a−r||²−β·(a−r)<0.

There is a fixed δ>0 such that for ANY number s and distinct ordered parameters 0<t₁<...<t_s<δ, the actual Euclidean free-radius ball traces of the curve stock C_s={γ(t_i)} plus the M anchors satisfy:

1. If a₄>0, their restriction to the curve consists exactly of unions of at most two consecutive runs. If a₄<0, the restrictions are exactly complements of unions of at most two runs. Every such restriction is attainable with old-anchor signature exactly I. Moreover EVERY actual ball having four sign transitions on the curve stock has old-anchor signature I (not just the particular balls produced by interpolation).
2. Every contiguous block of curve labels is also attainable by a small ordinary ball that contains no anchor. This is independent of the sign of a₄ or I.
3. Let τ_k be the minimum size of a strong net chosen from the full stock to hit every ordinary ball with at least k stock labels. For 1≤k≤s:
   - if a₄>0 and I=∅, T₂(s,k) ≤ τ_k ≤ T₂(s,k)+M, where T₂ is the exact two-run strong net number stated below;
   - if a₄>0 and I≠∅, or a₄<0, floor(s/k) ≤ τ_k ≤ floor(s/k)+M+2.
   Thus for fixed M and 1≪k≪s the leading coefficient of s/k is exactly 2 in the first regime and 1 in the second. This is an actual finite-anchor shielding phase transition driven by the osculating sphere, not an abstract set-system assumption.
4. For a SINGLE anchor a with the additional nondegeneracy det(d,e,a−r)≠0, the entire full-stock trace language and τ_k have exact finite formulas (§5–6), for either sign and either osculating sphere side.

These are local curve/finite-anchor results, independent of free H(16,3) and not universal arbitrary-surface or fixed-radius net statements. They also give a concrete C1/C3-style net consequence of our C5 common-link family: its osculating sphere contains none of the eight anchors, so its arbitrarily long nonplanar common link coexists with the full unshielded two-run range/net system.

## 1. Short-arc orientation and actual four-root spheres

Translate r to the origin and put p(t)=γ(t)−r, h(t)=||p(t)||². Subtract the affine function β·p(t) from the lift height: its Taylor coefficients through order3 vanish, and order4 is a₄. Take matrices of rows (1,p(t)) for four nodes or (1,p(t),h(t)) for five nodes. Factoring out the positive Vandermonde of the ordered nodes, Newton's divided-difference row operation replaces successive rows by their divided differences of orders 0,1,2,3 (and4 for lift). For a C⁴ function, these converge uniformly to the Taylor coefficients at 0 as all nodes approach 0, even when nodes have arbitrarily small relative separations (use the divided-difference integral/mean-value identity). Consequently for all increasing distinct nodes in one sufficiently short fixed arc:
   original 4-point det sign = σ=sign det(d,e,f);
   lifted 5-point det sign = σ sign(a₄).
In particular these signs are nonzero, uniformly for all finite stocks in that arc. This is not a bound relying on a minimum gap.

Given four distinct cuts z₁<...<z₄ in the arc, solve for a unique affine h-interpolant b·p+λ at these cuts (det₄ nonzero). For any other node t, the ball residual h(t)−b·p(t)−λ equals the appended fifth determinant divided by the four-cut determinant. By the above signs, its sign is exactly sign(a₄)·sign(∏_i(t−z_i)). The interpolating coefficients b,λ converge uniformly to β,0 as the four cuts approach 0: apply Newton divided-difference row operations also to the interpolation right-hand side, obtaining a matrix tending to the nonsingular jet matrix and right-hand side tending to its h-jets. Therefore the residual specifies a genuine ordinary sphere of positive squared radius ||b||²/4+λ near ||β||²/4; all old-anchor signs equal π(a) and remain strict for all cut choices in a sufficiently short fixed arc. No abstract affine trace without a physical sphere is used. The osculating β cannot be zero since β·e=||d||²>0.

Shrink the curve-stock interval to (0,δ) inside this interpolation arc, e.g. use a larger arc (0,2δ). For a₄>0, any chosen one or two consecutive runs are bracketed by pairs of cuts between consecutive sampled nodes; for a run reaching the first/last sample put cuts strictly before/after it inside the interpolation arc. If fewer than two runs, add enough pairs of distinct cuts before the first sample and earlier than existing cuts, so the product signs on stock do not change. Zero runs are obtained with all four cuts before the stock. This is possible even with arbitrarily close parameters, since there are open intervals before/after the finite sequence. The residual is strict at every sampled node and realizes exactly the chosen runs, together with the old signature I. If a₄<0, the same construction realizes the complement of the chosen (at most two) runs, with signature I; this also handles empty or full traces since the interpolating sphere has positive radius independently of the number of selected points.

Conversely no other curve restrictions are possible. For five increasing curve labels, the coefficients c_i=(-1)^i det₄(omit i) of their physical affine circuit alternate in sign globally as σ(+,−,+,−,+). For any ball residual F=h−b·p−λ, Σc_i F(t_i)=det₅ with sign σ sign(a₄). If a₄>0 and there were at least three runs of inside labels, one could select five labels with residual signs (−,+,−,+,−), giving all terms of that sum sign −σ, a contradiction. If a₄<0, apply the same reasoning to three runs of outside labels (opposite pattern). This proves precisely the claimed restriction for either sign.

Finally take ANY ball whose strict curve sign word has four transitions. Between consecutive samples of different sign, continuity gives four distinct roots of its residual in the interpolation arc. Its coefficients must be the unique four-root h-interpolating affine function from above. Its old signs are therefore necessarily I. For a positive orientation two interior runs not touching either end provide exactly four transitions (outside, inside, outside, inside, outside). Endpoint-containing runs need not force that signature, and are treated separately below.

Strict/open/closed convention: on a finite stock any open-ball trace can be made strict at all included and excluded labels by a sufficiently small decrease in positive radius, since inside labels have finite positive margin. For a closed ball use small increase with outside margins. Empty/full cases pose no issue; a radius-zero singleton can be made a tiny positive ball. Thus all statements refer to actual ordinary ball traces under either boundary convention. Four-transition argument applies after strictification without changing old or curve labels.

## 2. Anchor-free contiguous blocks

Because d≠0 and γ is C², shrink the arc so for any a,b,t throughout the arc and c=(γ(a)+γ(b))/2, the function Φ(t)=||γ(t)−c||² has
Φ''(t)=2||γ'(t)||²+2(γ(t)−c)·γ''(t)>0.
Indeed the first term is uniformly bounded below and the second tends uniformly to zero as the arc shrinks. For a<b, Φ(a)=Φ(b), so strict convexity implies strict smaller values for a<t<b and strict larger values outside [a,b] within the arc (apply convexity to express the closer endpoint as a strict combination of the farther point and opposite endpoint). The ball centered at that c of radius half the chord length therefore picks exactly the contiguous block from sampled a to sampled b, after an arbitrarily small enlargement for strict inclusion of endpoints. Anchor distances from r have positive fixed minimum; make the whole arc and these chord-midpoint balls small enough so no anchor is touched, uniformly in a,b. A singleton uses a sufficiently small positive ball. This proves anchor exclusion with no collateral labels.

## 3. General strong-net consequences and exact two-run baseline

With b selected curve points, there are b+1 gaps of unselected labels. The largest (two-run) range avoiding them consists of the two largest gaps, or the sole gap if b=0. This is attained by taking those whole consecutive gaps. Write q=floor((s−b)/(b+1)), r₂=(s−b) mod(b+1), j=min(2,b+1). Balancing gaps minimizes the sum of j largest (by transferring one from a strictly larger gap to a smaller gap until all differ by at most one). Hence
T₂(s,k)=min{b∈[0,s] : j q+min(j,r₂)<k}.
In the positive empty-signature regime, every pure two-run subset is realized with no anchor, so any full-stock strong net must have a two-run strong net among its curve labels. Conversely take an optimal curve net and all anchors, hitting any range with an anchor and any anchor-free curve range. This proves the lower/upper with +M.

In the positive nonempty-signature regime take all M anchors, the first and last curve labels, and every kth curve label (floor(s/k) labels in the grid). A missed ball has no anchor (else hit), no endpoints, and hence no boundary run. Two runs would both be interior, yield four transitions, and force the nonempty anchor signature I, contradiction. It therefore has at most one run, of <k labels if the kth grid is avoided. Thus the displayed upper is valid. No assumption about endpoint-containing two-runs was made. In negative orientation, outside labels consist of at most two runs; if both endpoints are outside (as they must be in a missed ball), an inside trace can have at most one run. The same upper works without regard to I. The lower floor(s/k) for both regimes follows from floor(s/k) disjoint contiguous k-blocks of curve realized anchor-free by §2.

For 1≪k≪s, in the positive empty regime T₂(s,k)~2s/k: its lower bound follows from largest-two sum≥2(s−b)/(b+1) (b≥1) and upper via all gaps ≤floor((k−1)/2). In the other regimes the floor(s/k) lower differs from the upper by at most fixed M+2. Thus the leading coefficients are sharply different.

## 4. Concrete same-curve positive shielding and negative examples

Take γ(t)=(t,t²,t³). Here β=(0,1,0), a₄=1>0, and sphere center (0,1/2,0), R=1/2. The single anchor (1/20,1/2,1/20) has power −49/200 strictly interior, while replacing it by (1/20,2,1/20) has power +401/200 strictly exterior. Both are fixed rational physical anchors; the curve is identical. Hence these two stocks with one different anchor attain the two distinct leading coefficients, and each added curve point can be rational. The negative-orientation control γ(t)=(7t−t³,2t²,t³) has β=(0,49/2,0), a₄=−10, and anchors (1/20,12,1/20), (1/20,30,1/20) are respectively interior/exterior. For our C5 common-link curve the exact β, R² and eight anchor powers are output by verifier; all eight are strictly positive and a₄>0. This ties the common-link topology and two-run net combinatorics in one true family.

## 5. Exact single-anchor full-stock language

Assume one fixed anchor a, π(a)≠0 and σ_a=sign det(d,e,a−r) nonzero; σ=sign det(d,e,f). The short arc may be further shrunk so all mixed physical and lift determinants have constant signs. Specifically a physical 4-set of three curve nodes and a has sign σ_a in this order (Vandermonde-reduced jet determinant). A lifted 5-set of four curve nodes and a has sign σ sign π(a): shear away the osculating affine height, whose first three curve jet coefficients vanish. This also gives full stock GP for any s≥4.

Use the exact physical signed-circuit ball obstruction from the preceding gap-profiles theorem. Again for five sorted labels, bad inside side has sign(c_i) sign(det₅)>0 where c_i=(-1)^i det₄(omit i); the other labels must be outside. Every relevant obstruction is either five curve nodes or four curve nodes plus a. The first type is exactly the pure restriction P (at most two runs, positive orientation) or N (complement of at most two runs, negative orientation) as already proved. For the mixed type order four curve nodes before a. The four curve cofactors have signs σ_a(+,−,+,−), and the anchor cofactor has sign σ. Thus the mixed bad side contains a iff π(a)>0. The required curve bit pattern is either 0101 or1010, depending on σ_aσ and π sign.

Define L=words avoiding 0101 as a subsequence: these are precisely any single run, empty/full, or two runs of which the first is a prefix (no earlier outside label). R=words avoiding 1010, the reversed counterpart. Both are subsets of P and N, because at most two inside runs of that endpoint-restricted form also have at most two outside runs. If σ_aσ=+1:
   interior anchor: no-anchor trace words exactly L; with-anchor trace words exactly pure P or N;
   exterior anchor: no-anchor exactly pure P or N; with-anchor exactly R.
If σ_aσ=−1 swap L,R. The characterization follows from the necessary-and-sufficient signed original five-circuit criterion; all patterns that do not contain one of these forbidden subsequences genuinely have ordinary balls, not just formal restrictions. No missing geometry for the converse. The empty curve word and full curve word follow from the same criterion (or trivial balls if full stock empty/full). General multi-anchor stocks can have additional constraints; this exact single-anchor result is scoped.

## 6. Exact single-anchor strong-net formulas

For b chosen curve labels, gaps g₀,...,g_b sum s−b. A missed curve range of type P has maximal size M_P=top two gaps (one if b=0). For L, M_L=g₀+max of other gaps (sole gap if b=0); the entire prefix gap and any one other interval attain this, and if the first gap is empty the second interval alone suffices. R is reversed. For N, M_N=g₀+g_b+max of interior gaps (b≥2), sum of both gaps when b=1, sole gap when b=0: a word with at most two outside runs can include at most one interior run if both endpoint runs included, or at most two total if one endpoint included; taking both endpoint gaps and one largest interior gap attains the bound. These statements remain true for zero gaps.

Write C_X(b,K) for maximal sum of nonnegative integer gaps under M_X≤K (K≥0). For b=0 all three capacities equal K; for b≥1
  C_P=(b+1) floor(K/2)+(K mod2);
  C_L=C_R=bK;
  C_N=K when b=1, and (b−1)K when b≥2.
Proof: for P if maximum M≤floor(K/2), fill all gaps to that value; otherwise all others ≤K−M, maximizing by the smallest possible larger M; a balanced construction with at most one ceil entry attains stated maximum. For L, given prefix gap a, others ≤K−a, so total ≤a+b(K−a)≤bK, attained at a=0. For N with b≥2, if M=max interior and boundary sum S≤K−M, then total ≤S+(b−1)M≤K+(b−2)M≤(b−1)K, attained at both boundaries zero and all interior K; b=1 direct.

If the anchor is exterior and NOT selected, require M_X≤K and the restricted M_L or M_R≤K−1 (where X=P or N; K=k−1). Denote maximum total gap sum by C_PL or C_NL (orientation reversal unchanged). For K=0 these capacities are infeasible (anchor-only trace would be missed), denote −1. For K≥1:
  C_PL(b,K)=K−1 for b=0, and C_P(b,K)−1 for b≥1;
  C_NL(b,K)=K−1 for b≤1, 0 for b≥2,K=1, and (b−1)(K−1)+1 for b≥2,K≥2.
For mixed P, b=1 direct. For b≥2 let a=g₀, M=max other b gaps, q=floor(K/2). If M≤q then sum≤(b−1)M+K−1, maximized at q. Otherwise among other gaps all but one ≤K−M and a≤K−1−M, so total≤bK−1−(b−1)M, maximized at q+1 and never larger. Attain with other b gaps all q and a=K−1−q. For mixed N, b≤1 direct, K=1 forces all gaps zero by M_L≤0. If b≥2,K≥2, M=max interior ≤K−1 due mixed L bound, S=boundary sum≤K−M, hence total≤K+(b−2)M≤(b−1)(K−1)+1. Attain with all interior K−1, g₀=0 and g_b=1 (reverse for R). All integer totals below any feasible maximum are attainable by decreasing some coordinates; inequalities monotone.

Let B_X(s,K) be the minimum b∈{0,...,s} with s−b≤C_X(b,K), or ∞ for infeasible K (including K<0). Let X=P for a₄>0, X=N otherwise. For 1≤k≤s+1, K=k−1:
  interior anchor: τ_k=min{1+B_L(s,K), B_X(s,K−1)};
  exterior anchor: τ_k=min{1+B_X(s,K), B_XL(s,K)}.
If k>s+1, τ_k=0. Explanation: choosing the anchor costs one and leaves only anchor-free trace obligations; not choosing it requires bounding anchor-included missed curve words by k−2, since the anchor adds one label. For interior anchor the unrestricted included language contains the restricted excluded language, so the stricter former constraint alone suffices. For exterior anchor both constraints are exactly the mixed capacities above. This gives exact finite integers, not just asymptotic.

## 7. Exact independent controls and reproduction

verify.py reads the same rational base stock input from prior common-link construction. It constructs 24 rational physical stocks: pure positive/negative moment curves with no anchor, one interior or exterior anchor, and three samples of the actual C5 polynomial common-link curve with all eight anchors. Sizes up to 22 points. It computes osculating β, radius squared, fourth residual, every old power by exact Fraction arithmetic; computes all GP determinants and enumerates the complete ordinary-ball trace family by the 4-boundary sphere arrangement method (not the sign-word criterion). It verifies the expected simple arrangement trace count Σ_{i=0}^4 binom(n,i), all allowed restrictions with anchor signature I, every four-transition label word's unique signature, and all possible anchor-free contiguous blocks. It checks explicit general net upper constructions. On stocks of n≤18, it independently obtains the exact full-stock minimum for every threshold ≤s via subset max propagation from the full actual trace family. For single-anchor stocks, it additionally checks the complete word-language characterization and exact capacity formula against actual range families and exact minima, with no reliance on the interpolation proof. Independent exhaustive gap controls test all five capacities over b≤5, K≤6 (219456 vectors). Results all pass. There are 50154 actual ordinary trace masks across the controls, 31986 projected curve masks, 17550 actual four-transition traces, and 1897 anchor-free contiguous block checks; original4/lift5 determinant checks total37563/111570. Full rational coordinates in expected.json.

Run python3 verify.py < input.json > replay.json; compare expected.json. Sample parameters are direct exact controls, outside the existential short arc where necessary; proof does not infer them from numeric closeness.

Dependencies: our uniform curve-jet/physical common-link package and exact original signed-affine-circuit gap-profiles package. The general short-curve proof does not depend on that specific construction; its physical example verifies the old signatures explicitly.
