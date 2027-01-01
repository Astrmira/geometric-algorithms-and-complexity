# Even-dimensional extension of finite-jet anchored ball phases

## Statement

All the finite-jet determinant/alternating affine-circuit trace-language results of the previous C5 packages hold for every spatial dimension d≥2: the ECT/Schur stability, minimal-support affine-circuit criterion, exact fixed-anchor-signature forbidden alternating length thresholds, and exact finite strong-net gap formula are dimension-independent. This packet gives the even-dimensional parity and realizes every integer phase for even d.

Let d=2m. Let γ be a C^(d+1) physical curve with independent first d spatial Taylor jets v₁,...,v_d and nonzero top norm-lift height residual a_top=h_(d+1)−b_top·v_(d+1), as previously defined. On a sufficiently short one-sided positive arc its pure ordinary-ball trace language is:
 - if a_top>0: all binary words avoiding (01)^(m+1) as a subsequence, equivalently ≤m inside runs or m+1 inside runs with prefix;
 - if a_top<0: all words avoiding (10)^(m+1), equivalently ≤m inside runs or m+1 inside runs with suffix.
Both have at most m INTERIOR runs. Thus for arbitrary finite anchors (even dependent, with all mixed minor signs determined by finite jets), the anchor-free integer phase R defined by the two forbidden alternating lengths satisfies 1≤R≤m. Its genuine Euclidean strong net number is between T_R(s,k) and T_R(s,k)+M+2, as proved in the earlier full analytic/finite-jet trace-language theorem. Here M finite anchor count and T_R exact R-run net. This includes nongeneric anchors, without conflating weak cone and realizability.

Every integer R=1,...,m occurs on the SAME fixed sheared moment curve in R^(2m), changing only finitely many rational generic anchors, for either top orientation. Exact pure even net number (no anchors) is
  τ_k(s)=1+T_m(s−1,k)  for 1≤k≤s,
where T_m(N,k)=0 if k>N. The extra endpoint reflects the prefix/suffix asymmetry. This is local ordered curve geometry, not arbitrary d-dimensional ball-net closure.

## 1. Even pure orientation and exact nets

For d+2=2m+2 increasing pure-curve labels, the original (d+1)-row homogeneous determinant sign is σ=sign det(v₁,...,v_d), and lifted (d+2)-row determinant sign is σ sign(a_top), by finite-jet uniform stability. The physical affine dependence coefficients are c_i=(-1)^i det_(d+1)(omit i), using zero-based index. Crucially its signed squared-height sum equals (−1)^(d+1) times lifted determinant, which is minus for d even. Therefore the unique bad side (inside labels) is c_i times height-sum sign >0, namely bit pattern (01)^(m+1) if a_top>0 and (10)^(m+1) if a_top<0. All smaller subsets independent; the strict signed-circuit ball alternative is necessary and sufficient, so there are no other pure obstructions. Nonempty feasible trace always has positive true radius; empty realizable separately. Finite open/closed traces strictify by small radius adjustment without changing labels.

An inside word with r runs and endpoint bits x,y has total runs=2r+1−x−y; its maximum alternating subsequence starting0 has length total−x, and starting1 has length total−(1−x). For the positive forbidden word length2m+2 start0, words with ≤m inside runs always allowed; with m+1 runs allowed iff x=1 (prefix), independent of suffix y; more runs impossible. Negative reversed. In particular any interior word (x=y=0) with >m runs forbidden. In anchored situation additional forbidden types may shorten the thresholds, but pure type supplies R≤m. All cases and arbitrary fixed anchor signatures follow the previous dimension-independent finite-jet circuit argument, including min-support size k<d+2 and H=0 both bad orientations when anchors dependent.

For pure positive curve language, with b selected labels and gaps g₀,...,g_b (total s−b), largest missed range takes the prefix gap g₀ and up to m largest other gaps. If g₀=0 this is simply a union of at most m intervals. Any range with ≤m runs cannot exceed that maximum (adding prefix gap cannot reduce available largest sum), and m+1 runs requires prefix. Negative is reversed. For K=k−1 and b≥1, put j=min(m,b). Maximum total unselected gap length with top j of b other gaps summing ≤K is
  C(b,j,K)=b floor(K/j)+(K mod j);
when freeing a prefix gap of length a≥0, remaining bound K−a, so total ≤a+C(b,j,K−a)≤C(b,j,K), because C increases by at least1 per unit of integer K (b≥j). Achieve with prefix gap0, other gaps as equally balanced as possible. Thus an optimal net can include the first endpoint (last for negative), with remaining b−1 labels an optimal m-run net on s−1 labels. Since k≤s demands at least one net point, exact τ=1+T_m(s−1,k). If no anchors and k>s, τ=0.

## 2. Every even phase actual sheath construction

Let p_c(t)=(t+c t^d,t²,t³,...,t^d), with c=+1 or−1. It is an invertible linear shear of standard moment curve; original jets v_j=e_j for j<d and v_d=e_d+c e₁. Squared-height coefficients h_j through j=d equal those of standard moment curve (1 for even j≥2, 0 for odd), and h_(d+1)=2c, v_(d+1)=0. Thus a_top=2c nonzero. This works also d=2. Standard even unsheared moment c=0 has vanishing top coefficient at d+1; its pure lift determinant still positive on t>0 by positive (d+1)-st derivative of h, or analytic greedy next coefficient h_(d+2)>0. It is included as separate convenience control, not treated as a nondegenerate C^(d+1) example.

The earlier homogeneous osculating cones C_ℓ and strict/trivial proof use only jets through 2ℓ for ℓ≤m. For sheared curve all earlier constraints same as standard, and at ℓ=m the leading jet v_d=e_d+c e₁ has b₁=0 from the first-jet equality, so its effect is also identical. Thus the earlier exact cone algebra and generic projected-row independence proof apply.

Fix target r∈{1,...,m}. For r=m no anchors: set ρ=1, b_j=h_j for j≤d−1 and b_d=0. The lead h_d−b·v_d=1>0, so strict max phase. For r<m use a=1/2, δ₀=1/4, anchors for every j=2r+2,...,d:
  w_(j,+/−)=a e_(2r) ± δ₀ e_j.
Here at least one free axis since d even. At level r choose ρ=1, b_j=h_j for j≤2r−1 and b later zero. Lead=1, all anchor powers a²+δ₀²>0. At level r+1, b_(2r)=ρ, each paired anchor inequality sums 2ρ(a²+δ₀²−a)≥0 forcing rho=0. Then previous constrained coordinates zero and ± anchors force all free coordinates b_j=0. Thus next cone trivial. Strict/trivial open conditions permit small rational generic perturbations without changing phase, exactly as odd proof. Since any missed trace after adding all anchors/endpoints cannot have r+1 interior runs, and all ≤r-run patterns anchor-free via strict interpolation, the phase is exactly r for either shear orientation. This is actual Euclidean anchor construction, not arbitrary abstract LP normals.

## 3. Controls

verify.py independently checks 30 rational physical stocks for dimensions 2,4,6,8, every r=1,...,m, orientations c=−1,+1,0. Same deterministic rational generic anchor perturb/certificate as odd-dimensional package; exact strict margins, positive weights plus rho-row for zero next cone, and all-level generic row independence. Then full direct anchor-free ordinary-ball trace enumeration from every original d+1-boundary sphere and arbitrary choices of boundary curve labels with anchors outside (all original/lift GP signs verified). Required all ≤r-run ranges and exclusion of r+1 interior alternating word validated in true sphere family. For pure top r=m, the full positive/negative forbidden language is checked and every threshold's exact pure even net computed by independent subset-max DP; equality to the above capacity formula checked. Standard c=0 separate analytic-degenerate control.

All 30 PASS: 6801 exact generic normal rank checks; 18852 original determinants, 10539 lifted determinants; 1905 anchor-free sphere boundary vertices and 10389 actual anchor-free trace masks. Raw rational data split for replay. See manifest.

Dependencies: odd-dimensional osculating cone phases; Schur/greedy anchored trace-language theorem and C^(d+1) ECT refinement. No changes to original unrestricted C5 H16 status.
