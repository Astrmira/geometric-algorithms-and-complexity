# Uniform k/4 leading lower bound for every fixed threshold k≥8 on two parallel planes

The preceding even-threshold package proves b_k≥(k/4)n²−O_k(n) for every fixed even k≥8. This short exact construction extends the same lower coefficient to all fixed ODD k≥9. Consequently the two-parallel-plane leading lower coefficients now established are

  k=3: 1/2 (sharp, earlier separate upper theorem);
  k=4: 13/16;
  k=5: 13/12;
  k=6: 11/8;
  k=7: 5/3;
  every fixed k≥8: k/4.

Only the k=3 entry is claimed sharp. These strictly improve the usual two-line interval lower coefficient (k−1)/4 at every k≥4. No conclusion is asserted about growing k, free finite H16, or unrestricted asymptotic upper bounds.

## Exact period-four scalar profile

Take the periodic rational weights

  w=(0, 503/100, 1007/100, 609/100)

on integer indices modulo 4, and scores f_i(x)=(x−i)^2+w_i. At the crossing of indices i,i+d, use starting residue p=i mod 4 and q=(p+d) mod 4. The sign of the difference of index i+h from the tied score is the sign of the integer

  100d h(h−d) + d(W_{p+h}−W_p) − h(W_q−W_p),

where W=(0,503,1007,609) is the integer period-four array. The rank is one plus the number of strictly negative differences; only h=0,d may tie in this construction.

For all d≥12 the rank is d: every interior h has base squared gap magnitude at least d−1≥11, while the interpolation correction between weights has absolute value at most 10.07. For an exterior h at integer distance t≥1 from the endpoint interval, its positive quadratic gap is t(t+d), while the interpolation weight can lower it by at most 10.07(1+t/d). The former is strictly larger for d≥12, even at t=1, and the gap only increases with t. All these crossing ties are exactly two labels.

For d=1,...,11, direct integer evaluation of the displayed expression yields the following rank table (columns residues 0,1,2,3):

  d= 1: 4,5,5,5
  d= 2: 5,3,4,2
  d= 3: 2,2,5,5
  d= 4: 1,4,5,4
  d= 5: 3,4,5,3
  d= 6: 6,6,6,6
  d= 7: 7,7,7,7
  d= 8: 8,8,8,8
  d= 9: 9,9,9,9
  d=10: 10,10,10,10
  d=11: 11,11,11,11.

There are exactly two tied labels at all 44 cases. To verify completeness of this finite arithmetic table, h outside [-12,d+12] has exterior distance t>12; the quadratic gap t(t+d)≥t(t+1)>10.07(1+t)≥10.07(1+t/d), so no further lower-score or tying index can be omitted. The companion exact replay explicitly checks the formula and all ties.

Each gap/residue type has frequency 1/4 per original label asymptotically in a large finite table. As in the preceding ranking-profile lemma, relevant crossings with finitely many boundary labels excluded retain their infinite index rank. Every change of a strict lowest-r subset gives a new subset (its valid x-set is an interval of affine inequalities, and no crossing at rank r is repeated by another pair at the same x without a triple tie). We obtain the exact leading rank-change profile

  b=(1/4,3/4,3/4,5/4,2,1,1,1,...),

with cumulative sum K through every K≥5. Here the b_j denote scalar profile coefficients only, not the full stock's ball trace counts.

## Product with the even alternating profile

Fix odd k≥9. Use the even alternating weight W=k−5 in the first scalar table, and the above period-four weights in the second. The first profile a has sum k−1 through ranks1..k−1, a_{k−5}≥2 and a_j=1 whenever j>k−5, as proved in the even-threshold package. All deviations of the period-four profile b from an all-ones profile are at ranks1..5, respectively −3/4,−1/4,−1/4,+1/4,+1. Therefore their complementary-degree convolution satisfies

  Σ_{i=1}^{k−1} a_i b_{k−i}
    = (k−1)−(3/4)a_{k−1}−(1/4)a_{k−2}−(1/4)a_{k−3}
              +(1/4)a_{k−4}+a_{k−5}
    ≥ k.

Use the same exact score-table-to-Euclidean ball product proved in the preceding packages. In detail choose rational witness x,y from the finitely many strict rank intervals of each score table independently. The weight-denominator-100 crossing coordinates have denominator ≤200M for fixed M covering all relevant gaps, since d>M already forces rank d>K. A grid spacing 1/L with L=16(200(M+1))² supplies a strict witness between any two distinct interior rank-change positions; the strict score gaps are at least 1/(100L). Embed the two label sets in z=0 and z=1 with coordinates (i,H+weight_i/(2H),0) and (H+weight_i/(2H),i,1), H chosen large enough that all score errors in the bounded witness range are <1/(1000L). Then every independently chosen pair of rank subsets persists physically. Actual squared projected disk thresholds u,v yield true ball center (x,y,(1+v−u)/2), squared radius u+[(1+v−u)/2]². Each product yields exactly k distinct labels and all different labeled products are distinct traces.

For n=2N this gives b_k≥(k/4)n²−O_k(n). Append a sufficiently distant label on either fixed plane if needed. The proof is an exact constructive lower result, not a search-based extrapolation and not an assertion that the chosen period-four profile is optimal.

## Exact controls

The replay checks the exact infinite rank table and the entire finite rank-change table by integer score comparisons; it uses common rational grid witnesses and then verifies every actual 3D ball power at every label for every requested tensor k-trace. Seven literal stocks for k=9,11,13,15,17 and N=32,48,64 exercise this profile. The N=64 k=9 stock already exhibits 32,823 true distinct nine-traces, exceeding the bare interval leading expression 32,768 despite finite boundary losses. At other small sizes no such finite comparison is claimed. All exact lower asymptotic coefficients come from the proof.

Aggregate exact replay: {"stocks":7,"n":672,"witnessed":163961,"physicalChecks":17538400,"crossingChecks":354240,"rankWitnessChecks":2683072}
