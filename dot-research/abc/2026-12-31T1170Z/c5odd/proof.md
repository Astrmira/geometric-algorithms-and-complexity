# Odd fixed thresholds: explicit improvement on two parallel Euclidean planes

Together with the preceding even-threshold alternating-score lower bounds, this establishes that for EVERY fixed integer k≥4, the ordinary consecutive-interval coefficient (k−1)/4 is strictly improvable on two fixed parallel planes. For odd thresholds we now prove:

  b5 ≥ (13/12)n²−O(n),
  b_k ≥ [(k−1)/4+1/6] n²−O_k(n) for every fixed odd k≥7.

These are explicit unconditional true ball trace lower bounds, not claims of optimality. The actual k=3 leading coefficient for two surfaces remains 1/2.

## A ternary weighted score profile

Consider integer indices i along the real line, with period-three weights
w_i=0 if i≡0 mod3, and w_i=3 otherwise, and scores

  f_i(x)=(x−i)^2+w_i.

For each starting residue p and positive gap d between a pair of equal scored indices, the crossing occurs at \(x=i+d/2+(w_{i+d}−w_i)/(2d)\). For any relative index h, its score difference from i at the crossing, multiplied by d, is

  F(d,p,h)=d h(h−d)+d(w_{i+h}−w_i)−h(w_{i+d}−w_i).

For d≥5 every intermediate index 0<h<d has strictly smaller score than the tied endpoints, since h(h−d)≤−(d−1)≤−4, while the correction (a weight minus the linear interpolation of endpoint weights) is between −3 and 3. Every exterior index has strictly larger score: writing h=−t<0 or h=d+t>d, the positive quadratic gap is t(t+d), and the adverse weight interpolation is at most 3+3t/d; the former is strictly larger for integers t≥1 and d≥5. Thus the crossing rank equals d and there are only the two tied indices.

For d=1,2,3,4 exact substitution gives the following lists of all relative offsets h with strictly lower scores, with residues p=0,1,2 respectively:

  d=1: [2,3], [-1,2], [-2,-1];
  d=2: [3], [-1], [1];
  d=3: [], [1,2], [1,2];
  d=4: [1,2,3] in each residue.

In every case the only zero offsets are 0,d. This finite calculation suffices: for an exterior offset of distance t≥4 from the endpoint interval, the same inequality t(t+d)>3+3t/d ensures positivity even at d=1. Thus no omitted distant offset can tie or have smaller score. Hence crossing ranks for d=1 are 3,3,3; for d=2 they are all 2; for d=3 they are 1,3,3; and for d≥4 all d. No triple concurrence occurs. Different equal-score pairs at a common x cannot change the same rank unless there were at least a triple tie.

Each gap/residue type has asymptotically N/3 translated interior pairs in an N-label finite table, with only O_k(1) omitted near the ends for fixed thresholds. Exactly as in the preceding even-threshold proof, interior rank-r changes give distinct strict lowest-r sets (the region of a prescribed lowest-r set is an interval, since its comparison inequalities are affine). The resulting leading count profile is

  t_1=1/3, t_2=1, t_3=5/3, t_j=1 for every j≥4.

That is, there are at least t_j N−O_k(1) distinct strict lowest-j sets for each fixed j. The sum t_1+...+t_K=K for every K≥3.

## Product with an alternating even-weight table

Use the previous even-weight table \(g_i(x)=(x−i)^2+W\,1_{i\text{ odd}}\), W=k−3 even positive, for the first group. Use the above period-three table for the second group. The first group's rank profile v satisfies

  Σ_{j≤W} v_j=W,   v_j=1 for j>W,
  v_W≥2 for W≥4; for W=2, v_2=3/2.

All these were proved in the preceding package by explicit parity-gap crossing counts. Since k−1=W+2, the sum of the first profile through k−1 equals k−1. Only ranks1 and3 of the second profile differ from an all-ones vector, by −2/3 and +2/3. Consequently the convolution of complementary group counts has leading coefficient, in units of N²,

  Σ_{i=1}^{k−1} v_i t_{k−i}
    =(k−1)−(2/3)v_{k−1}+(2/3)v_{k−3}
    ≥(k−1)+2/3  for every odd k≥7.

For k=5, W=2 gives the exact convolution 4−(2/3)+(2/3)(3/2)=13/3. Taking two equal groups n=2N yields the claimed coefficients after dividing by four.

## Physical balls and finite witness controls

Use the same explicit rational tensor as in the preceding even-threshold package, now with the two different periodic weight lists:

  P_i=(i,H+[W·1_{i odd}]/(2H),0),
  Q_i=(H+w_i/(2H),i,1).

All relevant rank-K crossings in either group occur at gap d≤M=max(W+1,4,K), with K=k−1; their center x coordinates have denominator at most 2M. Choose witness grid spacing 1/L, L=16(M+1)^2, strictly between consecutive relevant crossings of the finite table. This captures every witnessed lowest-r interval for r≤K, using centers within [0,N−1]. Strict score differences at grid witnesses have gap≥1/L. With H=1000(N+1)(max(W,3)+1)L the error in either group's projected physical score compared to its independent scalar score is \(w_i²/(4H²)−y w_i/H\) (or symmetric x expression), of magnitude <1/(100L). Hence every rank subset persists simultaneously for its partner witness. Choose actual projected squared thresholds u,v in the gaps and take physical ball center \((x,y,(1+v−u)/2)\), squared radius \(u+[(1+v−u)/2]^2\). This realizes precisely their union with strict signs. Each combination gives a distinct k-trace by labeled group membership. Adding an extra distant point on either plane accommodates odd total n without loss.

Eight literal exact stocks k=5,7,9,11,13,15, N=32..64, verify all infinite rank profiles and every finite score-set count independently against exact rank-crossing counts. Every target tensor trace is then verified with the literal rational sphere power inequalities at all 2N points, via the common integer coordinate grid. For N=64, k5 gives 16,976 actual distinct traces > bare baseline 16,384, and k7 gives 25,313 > baseline 24,576. Larger threshold samples at modest N have finite additive losses and are not falsely claimed to exceed their bare baselines at those sample sizes. The proof provides the asymptotic improvement, not an empirically fitted coefficient.

Combining both packages, the new explicit lower coefficient table for two fixed parallel planes is

  k=3: 1/2 (sharp, earlier separate theorem);
  k=4: 13/16;
  k=5: 13/12;
  k=6: 11/8;
  odd k≥7: (k−1)/4+1/6;
  even k≥8: k/4.

Only k=3's entry is claimed sharp. These are fixed-k statements, no uniform growing-k estimate is asserted. The unrestricted finite H16 and general exact-three coefficient are not settled by these results.

Aggregate exact replay: {"stocks":8,"n":768,"witnessed":137438,"physicalChecks":14233472,"crossingChecks":272896,"rankWitnessChecks":1490624}
