# Explicit higher fixed even-threshold lower coefficients on two parallel planes

For fixed even k, the two-line interval lower (k−1)n²/4 is not the strongest available on two parallel planes. The exact scalar-score-to-physical-ball tensor construction extends the preceding alternating-weight b4 result to the following unconditional actual lower bounds on two fixed parallel planes:

- k=4: b4≥(13/16)n²−O(n) (previous package, with explicit linear term).
- k=6: b6≥(11/8)n²−O(n).
- every fixed even k≥8: b_k≥(k/4)n²−O_k(n).

These strictly improve the unweighted interval construction at every listed even threshold, and neither prove sharpness nor concern unrestricted upper bounds. All geometry is ordinary finite Euclidean balls; the additive constant may depend on the fixed threshold.

## 1. Alternating weighted lattices: exact asymptotic rank-transition profile

Let an N-label score table be f_i(x)=(x−i)^2+W·1_{i odd}, i=0,...,N−1, where W is a fixed positive EVEN integer. Subtracting the common x² gives affine scores. At a crossing of i and i+d, d>0, write p=i mod 2 and q=(i+d) mod 2. The crossing lies at

  x=i+d/2+W(q−p)/(2d).

For another index i+h, the score difference from i there is

  h(h−d)+W[(p+h mod 2)−p]−W(q−p)h/d.

In the infinite integer lattice, let r(d,p) be one plus the number of other indices with strictly smaller scores at this crossing. This crossing changes the lowest-r(d,p) set.

There are no triple ties for even W: if two same-parity integer indices tie, their midpoint x is integral, and the squared distances of any opposite-parity index at that x have the opposite parity, not equalized by even W. Within each parity at most two distinct indices can have the same squared distance. Any triple tie would include a same-parity pair, impossible by these observations.

We claim:

  (i) if d>W, then r(d,p)=d for either parity;
  (ii) if 1≤d≤W, then r(d,p)≤W;
  (iii) for W≥4, rank W is attained by both parities at d=1, and by odd starting parity at d=W and d=W−2.

**Odd gap.** By symmetry of reversing indices it suffices to take p=0, q=1. Put z=W/d; since W is even and d odd, z is not an odd integer. For even h the difference factors as h(h−d−z), and for odd h as (h−d)(h−z). Let d=2s+1 and t=floor((z+1)/2), the number of positive odd integers strictly below z. If z<d, there are s+t strictly lower even labels and s−t strictly lower odd labels, hence r=d. If z>d, there are s+t lower even labels and t−(s+1) lower odd labels, hence r=2t≤W (as z≤W and W even). Equality z=d would require W=d² odd, impossible. This gives (i),(ii) for odd gaps. At d=1, z=W is even, giving r=W in both parities.

**Even gap.** Write d=2s, W=2t. Same-parity endpoint scores tie at integral midpoint and there are s−1 lower same-parity labels. If d>W, then s>t and the nearest interior opposite-parity squared distance has gap d−1>W from the endpoint distance², while the nearest exterior has gap d+1>W. Thus all d−1 intermediate indices, no exterior indices, have lower scores, giving r=d.

If d≤W, s≤t. For even endpoints, opposite-parity lower labels can only be interior (high weight), at most s of them, hence r≤2s=d≤W. For odd endpoints, opposite-parity lower labels have midpoint offsets h of parity opposite to s, satisfying h²<s²+2t. If s=t, the radius is strictly between t and t+1, so exactly t such integer offsets and r=s+t=W. If s≤t−1, radius at most sqrt(t²+1)<t+1, giving at most t+1 such offsets and r≤s+t+1≤W. At s=t−1≥1 the radius sqrt(t²+1)>t and offset parity is that of t, so exactly t+1 opposite-parity offsets occur and r=W. This proves all claims.

For fixed rank r, define

  v_r(W) = (1/2) × # {(d,p) : d≥1, p∈{0,1}, r(d,p)=r}.

It is finite by (i). From (i),(ii), all 2W pairs with d=1,...,W map inside ranks 1..W, while for every r>W exactly the two pairs with d=r map there. Thus

  Σ_{j=1}^W v_j(W)=W,     v_r(W)=1 for all r>W.

By (iii), v_W(W)≥2 when W≥4 (four parity-gap contributions of weight 1/2 each). The two small profiles follow by direct substitution of d=1..W into the above rank formulas:

  W=2: v=(1/2,3/2,1,1,...),
  W=4: v=(1/2,1/2,1,2,1,1,...).

## 2. Finite distinct score tables have these leading counts

Fix W and K, with N→∞. For every gap d and parity p contributing to one of ranks 1..K, we have d≤M=max(W,K). Restrict to pairs whose indices lie a sufficiently large constant B from both ends of the finite interval [0,N−1], e.g. B=4(W+K+1). At that crossing all labels that would have lower scores in the infinite lattice lie within constant distance of endpoints: |x−i|≤(d+W)/2, and any lower-scored label has |h−(x−i)|≤sqrt((x−i)²+W)≤|x−i|+sqrt(W), so |h|≤d+W+sqrt(W). Thus the finite crossing has exactly the same rank as the infinite one. There are N/2−O_{W,K}(1) such pairs of each (d,p). No two distinct pair crossings at a common x can both change the same rank r, because no triple tie occurs and two disjoint equal-score pairs have different score values (otherwise a triple tie would occur). Each crossing thus gives a distinct change of the lowest-r set.

A fixed lowest-r subset occurs on an interval of x, since its strict comparisons are linear inequalities after subtracting x². The subset cannot disappear and reappear in disjoint intervals. Therefore the number of distinct strict lowest-r sets is at least

  c_r(N,W) ≥ v_r(W) N − O_{W,K}(1),   1≤r≤K.

The witnessed intervals may all be chosen within x∈[0,N−1], using the interior crossing positions. To make the physical realization uniform and rational, note all rank≤K crossings of the finite table have d≤M: if d>W and d>K, every intermediate label is present in the finite stock and lower, while no exterior label is lower, so the rank is d>K. Their rational x coordinates have denominators≤2M; distinct coordinates differ by at least 1/(4M²). Use projected center witnesses on the rational grid of step 1/L with L=16(M+1)^2: a point strictly between each two distinct relevant crossing positions (and endpoints of the interior interval) is available. At such a point every strict score difference is an integer multiple of 1/L (the common x² cancels), giving gap≥1/L. These grid choices suffice for every witnessed top-r set simultaneously. No near-tie assumption is used.

## 3. Tensor two profiles by actual distances

For desired fixed threshold k, choose even weights W_A,W_B (possibly different), K=k−1 and M=max(W_A,W_B,K). Let L=16(M+1)^2 and H=1000(N+1)(max(W_A,W_B)+1)L. Put the first N labels in plane z=0:

  P_i=(i,H+[W_A·1_{i odd}]/(2H),0),

and second N labels in plane z=1:

  Q_i=(H+[W_B·1_{i odd}]/(2H),i,1).

At a projected center (x,y), the first group squared distances differ from f_i(x) for W_A by the common (y−H)² and error \(w_i²/(4H²)−yw_i/H\); the second has the symmetric expression in y. At all witnessed grid coordinates x,y∈[0,N−1] each absolute error is <1/(100L), far smaller than half the strict score margin. Thus every witnessed rank set in either group remains exact at the simultaneous independent coordinate of the other.

For any such top-i and top-(k−i) pair of subsets, choose squared projected disk thresholds u,v strictly within their actual gaps. The true ball center is (x,y,z) with z=(1+v−u)/2 and R²=u+z²=v+(z−1)², a positive squared radius. This realizes their union of exactly k labels. Different choices and group sizes give distinct traces. With n=2N,

  b_k ≥ Σ_{i=1}^{k−1} c_i(N,W_A)c_{k−i}(N,W_B)
      ≥ (n²/4) Σ_{i=1}^{k−1} v_i(W_A)v_{k−i}(W_B) − O_k(n).

All constructions are rational, on the same two fixed parallel planes for every n. Append an arbitrarily distant label to either plane if odd n is desired without losing the finitely many witnesses.

For k=4 choose W_A=W_B=2: the profile convolution is 2(1/2)·1+(3/2)^2=13/4, coefficient 13/16, agreeing with the preceding direct witness result. For k=6 choose W_A=2,W_B=4. The W_A profile differs from all-ones by −1/2 at rank1,+1/2 at rank2. The W_B profile sums to 5 over ranks1..5, with v_5=1 and v_4=2, so convolution=5−(1/2)·1+(1/2)·2=11/2, giving 11/8.

For any even k≥8 choose W_A=4,W_B=k−4 (even≥4). The W_A profile differs from all-ones by −1/2 at rank1,−1/2 at rank2,+1 at rank4. Since the W_B profile sums to k−1 across ranks1..k−1, and v_{k−1}=v_{k−2}=1, v_{k−4}≥2, the convolution is at least

  (k−1)−1/2−1/2+2 = k.

This gives b_k≥(k/4)n²−O_k(n), strictly improving the unweighted interval coefficient (k−1)/4 by at least 1/4.

## Scope

These are explicit lower coefficients only; the additive loss depends on the fixed k and no growing-k uniformity is claimed. Odd k>3 is not covered by this improvement (the unweighted interval lower remains applicable). The two-surface k=3 leading theorem is unchanged, and the C5 unrestricted and finite H16 questions remain open. The score ranking mechanism is independent of external packing hypothesis (P).

## Exact replay

The replay first computes the infinite-lattice rank counts using exact integer differences, then every actual rank-change crossing of the finite table. It constructs strict grid witnesses between successive relevant crossing x coordinates and checks the distinct rank-set counts agree exactly with their number of rank-change crossings plus one. The finite lower from the interior rank counts is verified. It then independently checks both actual projected distance ranks for every tensor pair and every physical three-dimensional ball-power sign against all 2N labels, by a common integer grid D=2HL as in the previous b4 controls.

Eight physical stocks at k=6,8,10,12,14,16, N=32..64, verify the stated infinite profiles and finite true ball witnesses. The N=64 stocks for k=6 and k=8 already realize 21,072 and 29,689 true traces respectively, exceeding the bare unweighted leading expressions 20,480 and 28,672 at those sizes. Higher k controls at modest sizes have finite additive losses and are not claimed to exceed their bare baseline until sufficiently large N. The proof gives the asymptotic improvement. Exact coordinate grids, selected actual radii/centers, and replay code/results accompany this theorem.

Aggregate exact replay: {"stocks":8,"n":768,"witnessed":155182,"physicalChecks":16150848,"crossingChecks":304896,"rankWitnessChecks":1926160}
