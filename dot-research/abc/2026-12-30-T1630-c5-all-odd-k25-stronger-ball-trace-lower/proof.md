# A generic period-four rank construction improves almost every large odd threshold to (k+1/2)/4

The earlier high-threshold packages proved actual lower coefficients (k+1)/4 for all even fixed k≥22 and (k+1/3)/4 for all odd fixed k≥89. The latter is now strengthened on all but two residues of a single finite modulus:

  **For every fixed odd k≥111 with k not congruent to ±1 modulo 810810, there are actual ordinary ball-trace stocks on two fixed parallel planes with b_k≥((k+1/2)/4)n²−O_k(n).**

The two omitted residue classes still have the proved (k+1/3)/4 lower. Also explicit smaller odd thresholds k=10j+3,10j+5,10j+7 (j≥3) are covered by a simple two-gap alignment described below. This is an ordinary physical lower, not a matching upper or a growing-k statement.

## 1. A rational generic perturbation with two useful odd-rank spikes

Start from period-four weights (0,0,W,W), where W≥29 is odd. For fixed W put L=10(W+2), denominator D=100(W+2)L³, and C=(1,L,L²,L³) if W≡1 mod 4, or its reversal if W≡3 mod 4. Use the rational weights

 w_p=base_p+C_p/D, p=0,1,2,3.

They are four distinct weights in (0,W+1), with oscillation less than W+1. The perturbation is positive and tiny.

Recall at a crossing of positive gap d from starting residue p to q=p+d mod 4, the offset h has difference

 h(h−d)+w_{p+h}−(1−h/d)w_p−(h/d)w_q.

All comparisons relevant to ranks of gaps d≤W+1 have |h|≤2W+3: outside the endpoint interval, distance s>oscillation/d gives positive difference by the earlier general quadratic bound. The scaled perturbation of d times the displayed difference is bounded in absolute value by (d+|d−h|+|h|)/(100(W+2))<1, so it preserves the sign of each nonzero base integer comparison. For a zero base comparison at a third distinct offset h, the perturbation numerator is

  d C_{p+h}−(d−h)C_p−h C_q.

This is a nontrivial integer combination of the four powers: if all three residues were equal the base comparison would have been h(h−d)≠0; with two or more distinct residues the corresponding coefficient vector is nonzero (h≠0,d). Every combined coefficient has magnitude less than L/2. The highest nonzero power therefore dominates all smaller ones, so this numerator is nonzero. For larger gaps d≥W+2 the oscillation is smaller than d−1, all interior labels lower and all exterior labels higher, hence no triple ties. Thus the explicit rational perturbation is generic for the infinite periodic table; no existential numerical jitter assumption remains.

The deviations δ_r=v_r−1 vanish beyond W+1 and sum to zero. Indeed for any d≥W+2 rank=d, as just shown. For d≤W+1 count all potential nonpositive base comparisons (the perturbation preserves nonzero signs). For same-weight high endpoints at d≤W−1 every possible lower/tied label is within an interval of length sqrt(d²+4W)≤W+1; the two endpoints are excluded from the lower count. For d=W or W+1 no exterior label is lower/tied and same-weight low endpoints never have exterior lower labels. For mixed endpoints reflect to low→high, put z=W/d; the potentially lower/tied offsets are positive within [0,d+z]. For d≤W, d+W/d≤W+1; for d=W+1 the right endpoint of that interval is less than W+2. After excluding the two endpoints these counts bound the rank by W+1 even when additional base ties are broken downwards. Therefore all d≤W+1 feed ranks≤W+1; four crossings per gap per period give the sum identity.

Every one of the four weight classes is nonempty at any rank

 r>R_0=floor(2 sqrt(W+5))+1,

since the nearest label of each residue has distance ≤2 and score <W+5, and fewer than or equal to R_0 integer labels fit within distance sqrt(W+5) of the center. By the general periodic boundary-flux theorem of the previous odd-proof, δ_r is nonnegative there, with each same-side crossing contributing exactly 1/4 to its normalized rank.

First spike: gap d=1 starting low residue p=1, and its reflection p=3 high→low. In low→high orientation z=W. For W=4t+1, positive low offsets h≡0,3 with h<1+W number 2t; high offsets h≡1,2 with 1<h<W number 2t−1; base rank is W−1, with a unique extra tied high offset h=W (same high residue as q=2). The perturbation numerator there is (1−W)(C_2−C_1)<0. Under the reflected orientation its numerator at h=1−W is h(C_3−C_0)<0. Hence both ranks become W. For W=4t+3 the strictly lower low/high counts are respectively 2t+1 and 2t+1, giving base rank W, with one extra tied low offset h=W+1 (same residue as p=1). The reverse power ordering gives −h(C_2−C_1)>0, retaining rank W; for reflected orientation at h=−W the numerator is (1−h)(C_0−C_3)>0. Both gap-one crossings are same-side (weight difference exceeds 1). As W>R_0, they imply

  δ_W≥1/2.

Second spike: any fixed gap d≡2 mod 4, with W>d². All four starting residues give mixed endpoints, and no third base label ties at such a mixed crossing since z=W/d is not integer (W odd,d even), and the only possible extra mixed roots would be z or d+z. Write d=4a+2 and t=floor z=4b+r. Suppose r is 1 or 2. For low starting residue p=0 the lower offsets consist of low residues h≡0,1 with 0<h<d+z and high offsets h≡2,3 in (d,z). For low p=1 the corresponding classes are low residues 3,0 and high 1,2. If r=1, the first counts at p=0 and p=1 are respectively 2(a+b)+1 and 2(a+b)+1; the latter high counts both equal 2b−2a−1. Hence rank=4b+1=t in either case. If r=2, the first counts both equal 2(a+b+1), the latter both equal 2b−2a, and rank=4b+3=t+1. Reflection of the base period (x-index i→1−i) gives the same counts for high→low orientations. All four ranks are preserved by the perturbation since there were no third ties. They are same-side since weight difference >d² (integer margin at least one survives the perturbation).

Define R^4_d(W)=floor(W/d) if that integer is 1 modulo 4, and floor(W/d)+1 if it is 2 modulo 4, otherwise leave it undefined. For W>d² and R^4_d(W)>R_0, these four actual same-side exchanges give

  δ_{R^4_d(W)}≥1.

For d=2 and W=8j+5 this is rank 4j+3=(W+1)/2; for W=8j+3 it is rank 4j+1=(W−1)/2. Both are odd.

## 2. Align with the alternating even-weight profile

Take alternating even weight A, odd gap e≥3 with A>e² and full positive spikes at A and R_e(A)=2 floor((A+e)/(2e)). Seek

  k=A+R^4_d(W)=W+R_e(A),                    (a)

and require

  R_e(A)−1>sqrt A,       R^4_d(W)>2 sqrt(W+5)+1.       (b)

Together with A≥4,W≥29 and the gap conditions, (b) makes the alternating secondary spike full (not the boundary half-spike), the quaternary secondary above R_0, and prevents negative-product interference: k−(W+1)>floor sqrt A, k−A>R_0. The two profiles have zero deviation sums, and supports≤A and W+1 respectively. Thus their rank convolution is at least

  k−1 + δ^A_A δ^B_{R^4_d(W)} + δ^A_{R_e(A)} δ^B_W
   ≥ k−1+1+1/2 = k+1/2.

As a simple infinite family use d=2,e=3, A=6j+2 or6j+4. For W=8j+5 gives k=10j+5 or10j+7, and W=8j+3 gives k=10j+3 or10j+5. For j≥3 the rank and square-root separation inequalities hold directly, giving the listed smaller thresholds, without any modular coverage search.

## 3. Exact near-universal arithmetic coverage using both odd-weight residues

Use general d≡2 mod 4 and e≥3 odd with periodic residue parameters A_0 even in [0,2e), W_0 odd in [0,4d), retaining W_0 only if floor(W_0/d) mod 4 is 1 or 2. Write A=A_0+2e a,W=W_0+4d b. The formal rank increments are R_e(A)=R_e(A_0)+2a and R^4_d(W)=R^4_d(W_0)+4b. Equation (a) becomes

  A_0−R_e(A_0)+2(e−1)a = W_0−R^4_d(W_0)+4(d−1)b.

Put g=gcd(2(e−1),4(d−1)), p_a=4(d−1)/g,p_b=2(e−1)/g. For each residue choice with g dividing its constant difference, solve p_b a congruence modulo p_a by integer modular inverse, choose 0≤a<p_a and recover b. Shifting a by p_a q and b by p_b q gives all solutions and advances k by

  T=8(de−1)/g.

This formal residue step is valid independently of small-gap conditions; those are imposed at the actual progression start. Every odd k residue yielded by the congruence is an eventual candidate.

Explicit bounded arithmetic certificate: take d=2,6,...,38, e=3,5,...,39, keep T dividing L=810810. The exact replay finds 17 nonempty odd families and 12 moduli, 780 family-residue progressions. Marking their residue classes modulo L covers exactly 405403 of the 405405 odd residues, omitting only 1 and L−1. The 17 pairs (d,e) are

 (2,3),(2,5),(2,7),(2,11),(2,17),(2,23),(2,33),(2,39),
 (6,11),(6,13),(10,19),(14,29),(22,3),(22,29),(26,3),(34,31),(38,5).

This finite coverage is independently reproducible by the explicit arithmetic replay; the list is not a learned prediction.

For each progression compute its actual integer start by first making A>e² and W>d², then increasing by its positive step until A≥4,W≥29, R>1,S>1,(R−1)^2>A,(S−1)^2>4(W+5), with R=R_e(A),S=R^4_d(W). All strict conditions persist along subsequent steps: R increases by ΔA/e while sqrt A increases less than ΔA/(2e), since A>e²; S increases by ΔW/d while 2sqrt(W+5) increases less than ΔW/d, since W>d². The exact replay finds maximum starting k=7653, so every covered odd residue beyond 7653 is valid. Marking each progression only from its proven start up to 7653 leaves 35 covered-residue odd thresholds to check. Five additional explicit solutions (k,A,W,d,e) close the only ones at least 111:

 (181,154,159,6,7),
 (209,110,197,2,9),
 (259,138,243,2,9),
 (261,138,245,2,9),
 (1899,1006,1787,2,9).

Their conditions are directly verified by the same integer formulas. Thus the last unhandled odd value below the general modulus coverage in these tested residues is 109; every k≥111 not congruent to ±1 mod L is proved.

The omitted ±1 residues have a natural arithmetic explanation for any *finite fixed-gap* family of this kind. For a formal solution, R_e(A)=A/e+ε and R^4_d(W)=W/d+η with |ε|,|η|<1 (rounding). Equations (a) imply |A−k e(d−1)/(ed−1)| < (1+1/d)/(1−1/(de))≤1.8. At k=1 the only even A candidates are 0,2; at k=−1 they are −2,0. Both give R_e(A)=0 for e≥3, hence W=±1 and its floor(W/d) modulo four is 0 or 3, disallowed. Thus neither ±1 residue can occur modulo the common period of a finite set of these progressions. This is a restriction of the chosen alignment mechanism, not a general geometric obstruction at the omitted thresholds. The earlier all-odd≥89 trinary +1/3 coefficient remains valid there.

## 4. Actual strict physical ball transfer and exact controls

For fixed k, use the same proven scalar product realization: the exact generic periodic rank counts give strict finite rank catalogs c_j≥v_j N−O_k(1) by retaining interior crossings; all relevant gaps are bounded, and every set has an interval of strict rank ordering with a rational coordinate witness. On planes z=0 and z=1, P_i=(i,H+w_i^A/(2H),0) and Q_i=(H+w_i^B/(2H),i,1), with sufficiently large H linear in N and fixed constants depending on the rational witness grid, preserve all requested projected rank gaps. Select the two actual squared disk thresholds and turn them into the literal sphere center and squared radius by z=(1+v−u)/2 and R²=u+z². Each product set is a distinct strict ordinary k-point ball trace, proving the claimed coefficient in n² for n=2N. Odd size and any fixed distinct parallel planes follow by distant padding and similarity as earlier.

The first profile replay independently checks all literal generic integer-scaled signs for W=29,37,...,205 and the d1/d2 spikes, support, and high nonnegative deviations, as well as small arithmetic progression alignments. The general arithmetic replay independently regenerates all 17 families, counts the full modulo-810810 coverage, verifies the 780 effective starts and five extra solutions, and checks all eight required literal generic crossing spike orientations at each start/extra solution using the explicit perturbation above (not merely modular arithmetic). The direct spike tests count 6,280 actual crossing orientations and 11,750,272 exact integer difference signs.

Seven new physical double-parallel-plane stocks separately check every literal sphere trace witness: four W≡1 mod4 cases at k=35,37,45,57, and three W≡3 mod4 reverse-perturbation cases at k=33,45,53. They realize the simple d2,e3 alignment with independently exact rank and distance calculations. The arithmetic/profile checks at larger d,e are exact scalar crossing verifications; they are not huge physical trace enumerations.

No unrestricted scalar or general two-plane upper, external packing hypothesis, growing-k estimate, or H16 conclusion is asserted. This is an explicit stronger family of actual physical lower coefficients, with a sharp arithmetic description of the finite fixed-gap alignment coverage used to obtain it.

Exact aggregate:
{
  "profiles": {
    "stocks": 23,
    "checks": 3888196,
    "aligned": 196
  },
  "arithmetic": {
    "L": 810810,
    "covered": 405403,
    "oddResidues": 405405,
    "excluded": [
      1,
      810809
    ],
    "moduli": 12,
    "maxStart": 7653,
    "steps": 4863,
    "finalMiss": [
      3,
      5,
      7,
      9,
      11,
      13,
      15,
      17,
      19,
      21,
      23,
      25,
      27,
      29,
      31,
      33,
      39,
      41,
      49,
      51,
      59,
      61,
      71,
      79,
      81,
      89,
      91,
      99,
      101,
      109
    ],
    "offsetChecks": 11750272,
    "spikes": 6280
  },
  "families": 17,
  "progressions": 780,
  "patch": 5,
  "physical": {
    "stocks": 7,
    "n": 768,
    "witnessed": 353265,
    "physicalChecks": 42268368,
    "rankChecks": 1189240,
    "rankWitnessChecks": 36133416,
    "profileChecks": 204078
  }
}
