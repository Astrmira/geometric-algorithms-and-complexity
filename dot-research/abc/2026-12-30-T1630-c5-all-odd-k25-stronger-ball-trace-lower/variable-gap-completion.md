# Removing the last arithmetic exceptions: variable-gap alignment proves the stronger odd lower for every odd k≥111

This addendum strengthens the conclusion of the period-four improved odd package from all odd k≥111 except k≡±1 modulo 810810 to **every odd fixed k≥111, with no exceptions**:

   b_k ≥ ((k+1/2)/4)n² − O_k(n)

for actual ordinary exact-k ball-trace stocks on two fixed distinct parallel planes. It is a lower theorem, not a matching upper. The newly variable gap is allowed to depend on the fixed threshold k, not on the stock size n. Hence the existing fixed-k physical realization and linear remainder are unaffected.

## 1. Explicit variable-gap choice for every odd k≥4096

Let k be odd and at least 4096, q=sqrt k≥64. We use the main period-four theorem with mixed gap d=2 and choose alternating odd gap e in the interval

  13q/25 ≤ e ≤ 16q/25,       e odd.

For any such e put t_e=k/[2(2e−1)]. As e increases through the odd integers in this interval, t_e strictly decreases. For neighboring e,e+2 the difference is

  t_e−t_{e+2}=2k/((2e−1)(2e+3))<2,

because (2e−1)(2e+3)≥(26q/25−1)(26q/25+3)>q²=k for q≥64.

The total span of the sequence is >2. Indeed the first odd e is less than 13q/25+2 and the last is greater than 16q/25−2. Therefore the span is at least

  k/[2(26q/25+3)] − k/[2(32q/25−5)]
  = (q²/2)*((6q/25)−8)/((26q/25+3)(32q/25−5))
  ≥ ((6q/25)−8)/(2*(11/10)*(32/25)) > 2

for q≥64. All denominators here are positive. This also verifies the interval is nonempty with distinct endpoints.

Set α=(k−5)/2 mod 4. Choose a sign σ∈{−1,+1} and integer u with

 u≡α mod4 if σ=−1,       u≡α+1 mod4 if σ=+1,

and satisfying the strict rounding condition

  |u − (k+σ)/(2(2e−1))| < e/(2e−1).                    (1)

Such e,u,σ always exist. To see this put δ=1/[2(2e−1)]. For u≡α and σ=−1, condition (1) is the open interval restriction

  u−1/2 < t_e < u+1/2+2δ.

For the adjacent integer u+1 congruent α+1 and σ=+1 the condition is

  u+1/2−2δ < t_e < u+3/2.

Their union contains the entire open interval (u−1/2,u+3/2), of length two, including their overlapping midpoint. These intervals repeat with period four. If no t_e hit one of them, the monotone sequence would stay in the complementary closed intervals of length two, separated by an open length-two gap. A consecutive step strictly smaller than two cannot cross between distinct complement components; therefore the full span would be at most two, contradicting the inequality just proved. This rigorous open-interval argument handles all rounding ties; in particular no premise on divisibility of k is needed.

Now define integer weights and spike ranks by

  A=(k+σ)/2+u,     S=k−A,     W=2S+σ,     R=2u.

When σ=−1 the residue restriction makes A even, S≡3 mod4 and W=2S−1≡5 mod8. Thus floor(W/2)=S−1≡2 mod4 and R^4_2(W)=S. When σ=+1, it makes A even, S≡1 mod4 and W=2S+1≡3 mod8, so floor(W/2)=S≡1 mod4 and again R^4_2(W)=S. In both cases W odd and k=A+S=W+R. Furthermore (1) multiplied by 2e−1 says

  |A−2eu|<e.

Hence the alternating nearest-even secondary spike formula gives R_e(A)=2u=R exactly.

All geometric side conditions follow from elementary uniform bounds. From (1), |u−t_e|<1. The chosen e satisfies t_e>25q/64 and t_e<q/2 (since 2e−1≥26q/25−1>q). Thus

  25q/64−1 < u < q/2+1,
  k/2 < A < k/2+q/2+3/2.

In particular e²≤256k/625<A. Also

  R−1=2u−1 > 25q/32−3 ≥47q/64>18q/25>sqrt A,

where the final inequality uses q≥64 and the upper bound on A. This is the strict negative-support separation and full alternating spike condition of the main theorem. Next S>k/2−q/2−3/2>0.49k>3q for q≥64. Since W=k−R<k and W=2S+σ>29, one has

  S>3q>2 sqrt(W+5)+1.

Thus d²=4<W and the period-four secondary spike lies above its nonempty-weight-class cutoff. A≥4,W≥29 also hold. Every condition of Sections 1–2 of the main period-four proof is now established. Its literal rational score perturbation, two aligned full spikes and true 3D tensor transfer give the asserted lower at each such odd k. This argument covers all formerly problematic congruence classes, using e allowed to grow with the fixed threshold.

## 2. The finite remaining interval

The main period-four arithmetic certificate proves every odd k≥111 with k not congruent to ±1 modulo 810810. In the range 111≤k<4096 there is no such exceptional residue. Hence that exact certificate covers this finite remaining range, while Section 1 covers every odd k≥4096. The conclusion is therefore all odd k≥111 with no progression exceptions. The earlier arithmetic obstruction remains valid for a *fixed finite* gap family, but is no obstruction to the above variable-gap construction.

The preceding even theorem gives b_k≥((k+1)/4)n²−O_k(n) for every even fixed k≥22 (and the separate k20 improvement). The odd theorem here improves the all-odd≥89 bound by an additional 1/24 of n² for odd k≥111. Smaller explicit physical coefficient improvements remain as already stated. This is not an assertion that either large-threshold family is globally optimal.

## 3. Exact independent controls

The companion integer replay implements the constructive choice of e,u,σ with exact squared interval bounds and strict integer rounding inequalities, and checks the actual parity, exact rank alignments and strict square-root cutoff inequalities. It tests all odd k=4097..50001, both former exceptional residues around 100 multiples of 810810, and 1000 deterministically selected much larger odd thresholds. All choices succeed. The inequality proof, not finite testing, ensures the arbitrary threshold claim.

For four representative values including the former exceptional k=810809, the replay also constructs the exact period-four generic rational weights and verifies all eight required actual scalar spike orientations by literal BigInt crossing difference signs. This independently tests the variable alternating gap, both quartary spikes and the full generic perturbation at the selected large parameters. These very high-threshold checks are scalar rank controls, not giant physical n-point trace enumerations. The ordinary 3D realization follows from the already proved explicit true tensor formula, whose physical finite controls include both W parity perturbation orders in the main package.

The entire result remains within ordinary fixed-threshold Euclidean ball geometry. No unrelated complexity-theory claim, external packing statement, or unproved global upper is used.

Exact controls: {"tests":24153,"integerChoices":215331,"spikeOrientations":32,"spikeComparisons":6948824}
