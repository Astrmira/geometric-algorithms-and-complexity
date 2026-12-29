# Four concurrent rays: exact finite-state safety guarantee 4/11 and a 1/88 linear-constant gap

For N distinct sites on at most four concurrent rays, at threshold three,
\[
\boxed{\lceil4N/11\rceil\le N-H_{\mathrm{ray4}}(N,3),\qquad
(5/8)N-O(1)\le H_{\mathrm{ray4}}(N,3)\le(7/11)N.}
\]
If the origin is a site, the omission guarantee is ceil((4N+1)/11). Thus the worst linear hitting coefficient lies in [5/8,7/11], interval width 1/88. The prior concurrent-ray theorem proved exact H_ray4(16,3)=10. Here its general omission constant 1/3 is improved to 4/11 by optimizing the sufficient interval-selection condition exactly, with a 180-state max-plus certificate. Three rays yield 3/7 (28 states). This is a restricted-ray result, not the unrestricted C5 asymptotic.

## 1. Sufficient geometric condition

Order positive distances t_{ij} on each ray. As in the prior concurrent-ray proof, monic ball score along the ray is t²−2a_i t+b. If b>0, a strict trace containing only its jth label requires
\[
b\in I_{ij}=(t_{i,j-1}t_{ij},\ t_{ij}t_{i,j+1}),
\]
with t_{i0}=0,t_{i,m_i+1}=infty. These singleton intervals partition the positive b-axis per ray except endpoints. If b<=0, a nonempty ray trace begins with its first label. Closed finite traces can be made strict by slight enlargement.

A subset is safe if (i) no two adjacent labels on a ray are selected; (ii) at any positive b away from breakpoints, at most two active intervals correspond to selected labels; (iii) if the origin itself is selected, at most one first ray label is selected, otherwise at most two first ray labels. Indeed any trace lying entirely in this subset contains at most one positive label on each ray by contiguity. It cannot contain three singleton active labels at b>0, or three first labels/origin at b<=0. These are sufficient conditions, not necessary: some truly safe subsets can include adjacent labels. Tied breakpoints can be processed in any order, since at an actual tie a strictly singleton transitioning ray is impossible, and any strict common interval has a nonempty open cell.

## 2. Exact active-mask DP and dominance

Let k=3 or 4 nonempty rays, M a subset of rays with |M|<=2 indicating which currently active labels are selected. F(M) is the maximum total number selected among prefixes with that active mask. At a breakpoint of ray i, old M can always move to M minus {i} with increment zero. If i was absent from M and capacity remains, it can also move to (M minus {i}) union {i} with increment one. This is exactly the no-adjacent and cap-two condition. The initial values are F(M)=|M| without origin or F(M)=|M|+1_{|M|<=1} with origin (select origin whenever allowed).

Discard any state M if a proper subset M' has F(M')>=F(M). Every future feasible continuation from M is feasible from M': fewer currently selected labels only ease adjacency and capacity, and after their transitions the masks coincide where needed. The future score increments are identical. Thus discarding dominated states preserves the best final value; it also preserves the exact optimum F(empty) at any step because a simulated subset of the final empty mask must be empty. Nested dominance is transitive.

If a nonempty M is retained then F(M)>F(empty). Dropping the currently selected labels from any optimal history ending at M loses at most |M| and cannot create any violation, so F(M)<=F(empty)+|M|. This remains true in the reduced DP: the histories are feasible and the optimum empty score is preserved under dominance. Therefore after subtracting F(empty), the retained normalized values are exactly integers 1 or 2; empty is zero and other masks may be absent. Record the increment w of the absolute empty score on each transition and renormalize. The finite-state enumeration from the no-origin initial state gives exactly 28 profiles for k=3 and 180 for k=4. The normalized origin initial profile has empty 0, all singles 1, other masks absent, and absolute empty score g_0=1; it is respectively state 24 or 132 in those same graphs.

## 3. Integer potential certificates

Let (a,b)=(3,7) for k=3 and (a,b)=(4,11) for k=4. Write h(s) for the maximum normalized score retained in profile s. The literal potential arrays d(s) in certificate.json satisfy, for every transition s to t of empty-score increment w,
\[
 b w-a+d(s)-d(t)\ge0.
\]
Also d(no-origin initial)=0, min_s(d(s)+b h(s))=a k (9 or 16), and d(origin initial)=3 or 6. These are checked by regenerating every transition and doing exact integer inequalities. No floating minimum-cycle inference is needed.

For m breakpoint events, summing the edge inequalities gives
\[
 b\max_M F_{\mathrm{end}}(M)\ge
 a m+b g_0-d(s_0)+\min_s[d(s)+b h(s)].
\]
Without origin m=N−k and g_0=d(s_0)=0, giving omission >=ceil(a N/b). With origin m=N−k−1 and the specified origin initial constants, this is >=ceil((a N+1)/b) in both cases. For one or two rays simple alternating selections achieve >=ceil(N/2), with or without origin (if origin present, alternate from it). Thus the four-ray bound stated above covers <=4 rays.

The certificates also contain reachable cycles of exactly length 7 and increment 3 or length 11 and increment 4. The four-ray cycle word is (3,0,1,2,0,3,1,0,2,1,0) in zero-based ray labels. Each listed transition is verified and total reduced cost is zero. Since normalized final gains are at most two, repeating such a reachable cycle shows these are the exact worst asymptotic rates **of the sufficient interval-selection condition**, not automatically actual maximum safe omission.

Every finite total order of product breakpoints is realizable by positive rational ray distances: initialize each ray with a positive distance and follow the event word, choosing each next distance strictly greater than both the prior same-ray distance and (last global product)/(prior same-ray distance). Its product then enters the desired increasing global order. Thus these cycle orders need not be unrealizable; what is unproved is whether extra adjacent-label-safe choices enlarge actual omissions.

The supplied replay compares normalized profiles and absolute empty values to a separate unreduced exact DP for every event word through length seven, with and without origin. Counts: 6,560 prefix words/6,558 steps for k=3; 43,690 prefix words/43,688 steps for k=4. The potential checks cover all 84 and 720 transitions; 57 and 324 are tight. The literal arrays, cycles and exact results are included.

## 4. Physical lower coefficient 5/8 by separated copies

The actual sixteen-point tetrahedral-ray witness in abc-c5-concurrent-rays-exact16 has exactly 120 strict triple traces and maximum safe omission six. All 120 explicit realizing balls have b'>0, hence strictly exclude the origin. Let delta>0 be the minimum over those finitely many balls of distance from the origin to the closed ball and M<infty the maximum norm of any point within any such ball. Let rho_min>0,rho_max be the minimum and maximum site norms of the witness. Choose an integer L>max(M/rho_min,rho_max/delta,1).

Place m scaled copies along the SAME four rays, multiplying the jth copy by L^j. Each displayed strict triple in a copy remains an exact true triple of the entire union: its realizing ball lies within annular bounds [delta L^j, M L^j], while earlier copy sites have norm <=rho_max L^(j−1)<delta L^j, and later sites have norm >=rho_min L^(j+1)>M L^j. Thus safe subsets retain at most six labels per block, so tau_3>=10m. For arbitrary N, take m=floor(N/16) whole blocks and place the at most 15 extra distinct sites farther out on one ray, preserving all block triples. Therefore H_ray4(N,3)>=10 floor(N/16)=(5/8)N-O(1).

Combined with the exact 4/11 omission guarantee this leaves only 1/88 in the worst linear hitting coefficient **within the concurrent-four-ray family**. The finite exact H_ray4(16,3)=10 remains unchanged.
