# Universal fresh-first raw schedule gives degree at most four, but can destroy the low-risk basin

This theorem establishes a universal **degree cap for a chosen actual raw GF3 surrogate schedule**, not a universal solver, and a strict fixed-schedule basin tradeoff. C3 independently conceptual PASS. For positive-basin sampling use the already archived native fixed-degree phase PRG extension of Viola, credited in root/C7 T1720Z proof `dot-research/np-bpp/2026-12-28T1720Z/proofs/root-c7-native-quadratic-convolution-small-bias-tilt-extension.md` (primary Viola report 2007/132). No new generator theorem claimed. No raw external inventories accessed.

## 1. Fresh phase, then all cheap rows

Start full raw consistent GF3 affine chart Ay=1 on the complete original physical inventory. If it is inconsistent, there is no exact binary target; the following construction is for consistent charts. Each actual row has three homogeneous readout normals summing to zero. If rank2, its affine image is exactly the row plane x+y+z=1, so each of its three binary onehot modes extends the current affine chart, and imposing one such mode drops direction rank exactly2. During the fresh phase select any actual rank2 row, postpone every rank1 row, and repeat until no rank2 original row remains. Homogeneous normals and selected-row order do not depend on assigned fresh modes, because imposing actual row readouts of a fixed selected row always imposes the same homogeneous linear constraints. Fresh selectors indexed by difference of first two actual row bits parametrize the three onehot modes (mode1 selects first, mode2 second, mode0 third), independent native F3 coordinates. Every independent fresh assignment has a nonempty raw affine fiber after all these steps; this follows inductively from rank2 surjectivity. No global literal target existence has been assumed.

At the end of the fresh phase let K be the homogeneous residual direction. Every original row now has rank at most1. Rank zero rows are fixed functions of the fresh profile. For rank1, the three normals sum0: if one is zero, the other two are opposite nonzero; if all nonzero, over GF3 all are identical nonzero (three signs summing0 are all the same). Call the latter cheap rows. For a cheap row its first-two readout difference annihilates K. Hence this difference is an affine expression in **only the earlier selected fresh actual bit profiles**, by the affine row chart: its homogeneous normal is in their span. Coefficients found by Gaussian solves; actual offset determined by affine origin. This is the crucial change from an eager schedule. No earlier cheap modes are needed, even if many cheap rows exist.

Choose any independent basis of the cheap row normals in K*. For every chosen cheap row assign the unique binary onehot tuple having its already fixed difference. It lies in exactly that row's current affine line: the three readouts share the same nonzero homogeneous normal and their sum1; for fixed first-two difference, the three F3 row states form a common-shift line, and their three difference values on onehot rows are distinct, so exactly one common shift makes the specified onehot tuple. Independence of the chosen normals ensures that at each step its projected common normal is still nonzero, and all independent fresh tuples extend the selected cheap constraints. Their difference values were already independent of all K directions; subsequent cheap pins cannot change them. After the basis is selected all other originally cheap normals have become zero. Rows with a zero slot remain opposite-pair or become zero; no new rank2 can appear under restriction. This completes a schedule; no failed cheap profile or additional consistency filter is necessary. Unselected rows that become rank0 can be literal bad or nonbinary, and are not silently imposed as extra constraints.

## 2. Exact terminal signed classes and degree cap

Fix any independent fresh tuple and its determined chosen cheap profiles. The remaining direction is exactly the original raw kernel with the selected actual material readouts equal to zero as variations. This follows from the complete raw starting chart and the fact that only selected physical row-bit pins were imposed; no untracked virtual conditions. Every original row's remaining normal triple is all0 or (0,n,−n) permuted, with n nonzero. Partition all actual material IDs with nonzero residual normal into projective normal classes. For a class choose representative n; each actual material in that class has normal c_i n, c_i=±1. The signed physical indicator vector with coordinate c_i on those materials and zero elsewhere has sum0 in every original row (opposite pair or all0), and zero on every selected actual bit. It therefore belongs to the exact residual kernel. Its evaluation on the representative readouts is the unit shift of that class and zero on all other classes. Consequently all class normals are independent coordinate directions and span the remaining direction (actual material evaluation is injective, and each nonzero normal lies in a class). This is the earlier full-raw terminal class argument; it would not follow automatically from an arbitrary externally restricted chart.

Choose an exact affine particular response from the selected actual bit profiles to the complete raw chart; it exists on their consistent affine image by Gaussian basis extension. At each fixed independent fresh mode:
- fresh onehot bits are native quadratics 1−(z−m)^2;
- every selected cheap difference is affine in the fresh bits alone, hence degree≤2 in the independent native fresh coordinates;
- every chosen cheap onehot bit is again 1−(difference−m)^2, therefore degree≤4 after exact GF3 power reduction;
- every actual material particular readout is affine in all these selected bits, hence degree≤4; varying a terminal class at a fixed scalar orientation adds actual constants (signed class indicators).

This proves a universal degree≤4 cap for the **fresh-first schedule**, irrespective of number of cheap rows, depth of an eager cheap dependency circuit, or current raw rank. It does not imply a low number of fresh modes, favorable distribution of fixed rows, good basin, or exact solution. The returned native mode chart is independent, with cheap profiles valid for every tuple. Terminal actual class orientations must still be chosen by literal original row predicates. Any fixed nonbinary coordinate occurs only in bad physical rows and is handled in later actual rounding, not assumed absent.

## 3. Gap-facing risk sampler consequence (conditional on basin only)

Use independent terminal classes and our earlier actual cubic product surrogate. For class h of m_h owned physical rows, let r_{h,z} be actual count of bad rows at fixed scalar z∈F3. Put H_h=r_{h,0} r_{h,1} r_{h,2}/m_h² and R_h=min_z r_{h,z}; fixed rows are singleton contributions. Then total H≤R≤N^{2/3}H^{1/3}. Set q=H/N∈[0,1]. Each actual bad-row indicator uses two readouts on Ay=1, with F3² table Fourier coefficient l1≤3 by Parseval. Its character phases now have native degree≤4 by the universal schedule proof. Each product term involves at most three row factors, so total l1 mass for q≤27, and products of native degree≤4 phases still have degree≤4 (their exponents add, not multiply). No local virtual selector rank is required for this consequence.

For fixed 0≤a<b<1, if uniform independent fresh modes have actual basin Pr(q≤a)≥γ, use positive tilt T=(b−q)(1−q)^k with k satisfying ((1−b)/(1−a))^k≤γ(b−a)/2. Then E T≥γ(b−a)(1−a)^k/2>0 and its degree-four-character expansion l1 mass≤(b+27)28^k. For γ inverse-polynomial and fixed thresholds, k=O(log N), both reciprocal mean margin and coefficient mass polynomial. Apply prior archived native fixed-degree phase PRG extension (Viola theorem as documented in root/C7 T1720Z), which gives explicit polynomial-size sample for inverse-polynomial degree-four phase error, using fixed-degree repeated small-bias convolution with error O(ε^{1/2^{d−1}}). Choose error below half the mean margin divided by l1 mass. Sample has a positive tilt point; enumerate samples, directly evaluate actual selected-row backfill and class bad counts, no need to expand the tilt. For inverse-quasipolynomial γ the same fixed-degree sampler yields QP. This is a conditional deterministic polynomial/QP witness algorithm **solely under the actual low-risk basin premise for this chosen schedule**; the degree cap itself is universal. It is not a new Viola theorem and no need for nonnative group damping here.

Choose actual minimizing residual orientations at a sampled q<b, clamp nonbinary material IDs (all their incident rows already bad), and legal trim if overweight. Earlier physical bound D≤2R gives D≤2N q^{1/3}; choose b below fixed gap δ³/8. Verify actual final legal weight and original parity defect. Upon missing witness return UNKNOWN. This establishes no universal basin bound; the next actual easy-YES family shows even a fixed positive-risk basin can be exponentially small after fresh-first scheduling.

## 4. Strict actual AND-chain scheduling tradeoff

For odd t≥3 independent fresh onehot logical rows (a_i,b_i,c_i), include complements p_i=1−a_i−F via (a_i,p_i,F) and common force triangle (S,F,G),(S,F,H),(S,G,H). At exactness S=1,F=G=H=0. Chain t−1 satellites with inputs x=previous output (a_0 initially), y=a_i, y'=p_i, and rows (U_i,V_i,W_i),(U_i,y',P_i),(V_i,x,P_i). Literal exact when F=0 and inputs binary gives U_i=xy,V_i=(1−x)(1−y),W_i=XOR,P_i=(1−x)y, as previously proved. All original fresh tuples have exact logical completion; final U_{t−1}=prod a_i has reduced degree2t. Logical R=5t, raw logical dimension3t, standard actual 21× connected proper cubic compiler N=105t, full raw dimension3t+6R. Full logical exact count3^t and physical count3^t·2^{4R}.

Use fixed physical row ordering: actual payload replicas first in logical order (force, all independent input rows with their complements, then each satellite triple and its links); cloud rows last.

Eager schedule prioritizes cheap rows over rank2 at every stage. It first chooses the force cheap row, then all t independent input rank2 rows, interleaving chain cheap satellite selections as soon as their raw rank becomes one. Exactly t fresh and t cheap selections; after logical values fixed all remaining cloud directions are opposite-pair private modes. Every eager fresh tuple admits literal all-original exact completion (zero-risk basin 1). Its actual readout U_{t−1} has reduced degree2t, so the degree-four cap fails at growing t.

Fresh-first schedule with same within-kind order postpones force. First all t input rank2 rows selected. Their complements are at most rank1 with zero input normal. First satellite triple is rank2 because force direction F plus its independent common shift remain: relation U_1−V_1=a_0+a_1+F−1. Pinning its onehot mode fixes F and the first satellite shift. Force rows become rank0 and may be bad. Each subsequent even satellite has rank1 common shift after its preceding odd satellite fixed, so is skipped; its link rows are rank1 opposite/zero (known complement and preceding output). The next odd satellite is rank2, its difference depends on preceding even U and it has its own new shift; pinning it fixes both previous even logical shift and its own. Continue. For odd t there are s=(t−1)/2 selected odd satellite triples (1,3,...,t−2), leaving last even U_{t−1} direction unpinned. No remaining logical rank2 payload row. First cloud row with nonzero logical normal is in a U_{t−1} group (ordering by first logical occurrence); that actual row is rank2 from its logical normal and one independent group private direction. Its pin fixes the final logical shift and the selected private scalar. All other logical readouts fixed, all remaining group directions opposite pairs, no cheap row left. Thus fresh count f=t+s+1=(3t+1)/2 and actual readout degree at most2 (no cheap nonlinear substitutions on this source). All fresh choices extend the selected raw affine constraints, but many literal unselected original rows bad.

The number of **exact-compatible fresh-first profiles** is exactly 2·3^t−1. For any exact logical assignment all t selected input modes determine every satellite mode, F=0, so the s additional fresh satellite modes have unique values. The final selected cloud row has its U_{t−1} logical bit fixed by the product of all a_i; if U=0 it has two exact private modes, if U=1 it has one. There is precisely one input mode tuple with U=1. No other selected cloud row exists, and all remaining private group choices can be exact independently. Original selected input modes appear in the profile, so there is no duplication across different logical assignments. A zero adaptive risk fresh profile iff it permits an exact physical target, by terminal independent class exact minimization. Hence fresh-first zero basin (2·3^t−1)/3^f=Theta(3^{-(t+1)/2}), exponentially small even though eager zero basin1 on the **same** easy exact YES inventory.

## 5. Strict positive-risk basin obstruction at a conservative fixed threshold

This obstruction is not merely about exact-zero mass. Condition on all t input modes and the first selected odd-satellite mode. Then F is determined by its raw difference relation, regardless whether force triangle literal exact. The remaining s−1 selected odd satellite modes are still uniform independent ternary values. For each odd i=3,5,...,t−2 form a disjoint logical owner block comprising all three rows of satellite i−1, all three rows of satellite i, and the input complement rows for a_{i−1},a_i. Distinct block row sets are disjoint even when sharing boundary material labels.

Condition further on earlier selected odd modes. The previous odd output U_{i−2} is fixed. If the two complement rows and all six satellite rows in this block are literal exact, both complement values are determined from their known input bits and F (if impossible, the block is automatically bad). For satellite i−1, its onehot difference x−y' is then fixed, forcing its unique literal onehot mode and output. For satellite i, the now determined preceding output and complement fix its own onehot difference. Consequently at most one value of the independent fresh mode at odd i permits all eight block rows to be exact, independent of later modes. Bad-block indicator therefore has conditional probability at least 2/3. This is true even if earlier blocks or force are bad; those states may further restrict possibilities. In this actual raw source, each earlier skipped even logical response is fixed by the next selected odd row, so later choices cannot alter these tested block rows.

Let B be the number of bad blocks. There are s−1=(t−3)/2. Conditional mgf E exp(−λ B_i)≤1/3+(2/3)e^{−λ}; iterating over the selected modes proves the standard binomial lower-tail bound, equivalently stochastic domination by Bin(s−1,2/3) for lower tails. Each bad block gives at least one bad logical payload row, hence its three distinct actual replicas are necessarily bad regardless of private class orientations. Thus adaptive physical R_bad≥3B. By cubic surrogate bound q≥(R_bad/N)^3. For fixed a≤(1/300)^3, q≤a implies B≤N a^{1/3}/3≤(35/300)t, while Bin mean (t−3)/3; for all large t this is a fixed fractional lower deviation. Therefore Pr(q≤a)≤exp(−Ω(t)). Since N=105t, this is an exponential positive-small-risk basin obstruction for this specific fresh-first schedule, not merely zero basin. It does not assert failure of every schedule, every useful threshold, or any arbitrary solver. The eager schedule solves every fresh profile but has high degree, and all targets are easy by known source structure.

## 6. Exact finite physical replay

Three predeclared connected actual AND-chain cases. Build exact raw logical affine chart by Gaussian elimination; lift it to physical raw chart with independent private group coordinates. Two independent homogeneous schedule scans with actual row ordering, exact rank checks; particular response polynomials updated by actual row pins, exact degree recorded. For each schedule derive fresh profile from a real physical target, backfill through remaining raw free coordinates, verify every original actual bit/row and legal weight.
[
  {
    "t": 3,
    "R": 15,
    "N": 315,
    "rawD": 99,
    "eager": {
      "mode": "eager",
      "f": 3,
      "cheap": 3,
      "fInput": 3,
      "fSat": 0,
      "fCloud": 0,
      "maxDegree": 6,
      "remaining": 90,
      "selectedPayloads": [
        3,
        5,
        7
      ],
      "W": 105,
      "D": 0
    },
    "freshFirst": {
      "mode": "fresh",
      "f": 5,
      "cheap": 0,
      "fInput": 3,
      "fSat": 1,
      "fCloud": 1,
      "maxDegree": 2,
      "remaining": 89,
      "selectedPayloads": [
        3,
        5,
        7,
        9,
        -1
      ],
      "W": 105,
      "D": 0
    },
    "exactFreshBasinUpper": "3^(-1)"
  },
  {
    "t": 5,
    "R": 25,
    "N": 525,
    "rawD": 165,
    "eager": {
      "mode": "eager",
      "f": 5,
      "cheap": 5,
      "fInput": 5,
      "fSat": 0,
      "fCloud": 0,
      "maxDegree": 10,
      "remaining": 150,
      "selectedPayloads": [
        3,
        5,
        7,
        9,
        11
      ],
      "W": 175,
      "D": 0
    },
    "freshFirst": {
      "mode": "fresh",
      "f": 8,
      "cheap": 0,
      "fInput": 5,
      "fSat": 2,
      "fCloud": 1,
      "maxDegree": 2,
      "remaining": 149,
      "selectedPayloads": [
        3,
        5,
        7,
        9,
        11,
        13,
        19,
        -1
      ],
      "W": 175,
      "D": 0
    },
    "exactFreshBasinUpper": "3^(-2)"
  },
  {
    "t": 7,
    "R": 35,
    "N": 735,
    "rawD": 231,
    "eager": {
      "mode": "eager",
      "f": 7,
      "cheap": 7,
      "fInput": 7,
      "fSat": 0,
      "fCloud": 0,
      "maxDegree": 14,
      "remaining": 210,
      "selectedPayloads": [
        3,
        5,
        7,
        9,
        11,
        13,
        15
      ],
      "W": 245,
      "D": 0
    },
    "freshFirst": {
      "mode": "fresh",
      "f": 11,
      "cheap": 0,
      "fInput": 7,
      "fSat": 3,
      "fCloud": 1,
      "maxDegree": 2,
      "remaining": 209,
      "selectedPayloads": [
        3,
        5,
        7,
        9,
        11,
        13,
        15,
        17,
        23,
        29,
        -1
      ],
      "W": 245,
      "D": 0
    },
    "exactFreshBasinUpper": "3^(-3)"
  }
]

Independent second homogeneous scan and exact enumeration of original logical input assignments (all 3^t), both final cloud private modes when allowed, verify actual whole physical targets and collect distinct projected fresh profiles.
[
  {
    "t": 3,
    "f": 5,
    "cheap": 0,
    "cloudLabel": "U2",
    "cloudID": 228,
    "exactFreshProfiles": 53,
    "totalFresh": 243,
    "basin": 0.21810699588477367,
    "physicalChecks": 16695
  },
  {
    "t": 5,
    "f": 8,
    "cheap": 0,
    "cloudLabel": "U4",
    "cloudID": 408,
    "exactFreshProfiles": 485,
    "totalFresh": 6561,
    "basin": 0.07392165828379821,
    "physicalChecks": 254625
  },
  {
    "t": 7,
    "f": 11,
    "cheap": 0,
    "cloudLabel": "U6",
    "cloudID": 588,
    "exactFreshProfiles": 4373,
    "totalFresh": 177147,
    "basin": 0.024685712995421882,
    "physicalChecks": 3214155
  }
]

Independent analytical logical raw backfill formula from every fresh-first mode assignment: F fixed by first satellite difference; each selected odd satellite onehot as prescribed; preceding even U fixed from next selected odd difference; final even U fixed by selected cloud mode; all other logical outputs follow affine rows. Enumerate all actual fresh tuples for t3/5/7, compute literal bad logical payload row and every nonbinary cloud group's forced bad rows (all other private groups independently exact). Hence measured full adaptive R=H for this carrier. Verify R≥3B for every profile; independent full physical row checks for first up to 1,000 profiles of each case agree. Exact zero counts, block histogram and normalized mean:
[
  {
    "t": 3,
    "N": 315,
    "f": 5,
    "total": 243,
    "zero": 53,
    "blockHist": [
      243
    ],
    "meanBad": 60.44444444444444,
    "meanNormalized": 0.19188712522045856,
    "minPositive": 9,
    "physicalRowChecks": 76545
  },
  {
    "t": 5,
    "N": 525,
    "f": 8,
    "total": 6561,
    "zero": 485,
    "blockHist": [
      1053,
      5508
    ],
    "meanBad": 103.33333333333333,
    "meanNormalized": 0.19682539682539682,
    "minPositive": 9,
    "physicalRowChecks": 525000
  },
  {
    "t": 7,
    "N": 735,
    "f": 11,
    "total": 177147,
    "zero": 4373,
    "blockHist": [
      7857,
      41148,
      128142
    ],
    "meanBad": 146,
    "meanNormalized": 0.19863945578231293,
    "minPositive": 9,
    "physicalRowChecks": 735000
  }
]

The finite degree/risk tradeoff and asymptotic lower-tail derivation are distinct from the universal degree cap and conditional Viola sampler. No raw external stocks, no universal basin or general NP/QP/BPP conclusion.
