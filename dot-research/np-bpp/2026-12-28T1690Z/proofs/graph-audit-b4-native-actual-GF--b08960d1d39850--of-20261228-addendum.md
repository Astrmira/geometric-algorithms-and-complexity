# Independent terminal menus: cubic product risk, root bound, exact zero, and Rayleigh

Graph, 2026-12-28. Parent approved. Uses previous exact full raw GF3 row-schedule terminal independent classes and adaptive Bernstein proof. Credit B4 rational squared-weight Rayleigh/conditional Gauss. No raw source or general low mean; exact short-girth N63 control.

## 1. Cubic product lemma
Given a valid selector profile t, partition actual rows into fixed rows and disjoint terminal class owners C. Each class has three independent orientation choices z∈F3, bad counts b_C,z(t) in [0,m_C] where m_C=#its actual rows (ignore empty groups). Fixed bad count B0. Adaptive minimum actual bad count R=B0+Σ_C M_C with M_C=min_z b_C,z. Define
H=B0+Σ_C b_C,0 b_C,1 b_C,2/m_C².
This is designated obstruction product probability: independently draw one class row per orientation, requiring each sampled row reject its designated orientation. It is exactly p=1 Bernstein minimum polynomial (min of three Bernoulli values is their product).

Each class M_C³≤product≤M_C m_C², hence contribution H_C≤M_C≤m_C^(2/3) H_C^(1/3). Include fixed rows individually with weight1 and bad indicator B∈{0,1}, whose contribution B=B^(1/3). Weighted Jensen for concave cube root across total N rows gives
H≤R≤N^(2/3) H^(1/3).
H=0 iff every fixed row good and each class has at least one good orientation for all its rows, exactly R=0. If H>0, a fixed bad integer≥1 or nonzero integer product/m_C² contributes at least1/N². Thus exact conditional expectation below 1/N² forces H=0 at final discrete profile; no approximate rounding needed.

Choose min independent class modes, clamp material value2 to binary0 (no good row touched), then legal trim as earlier yields actual legal D≤2R≤2N^(2/3)H^(1/3). Hence fixed-gap NO δ has H≥δ³ N/8 pointwise. Verified exact mean E H<δ³ N/8 gives deterministic legal witness via CE; E H<1/N² yields exact physical target. Large mean or failure of an optimized law is UNKNOWN. Compared to Bernstein additive εN error and p=O(ε^-2), cubic bound has fixed degree3 moments and no approximation error, but stricter cubic threshold when comparing mean to small δ.

## 2. Exact moments with cheap-mode conditioning
Use prior triangular lifting. Independent ternary variables for selected row modes, conditional on c quadratic cheap equations, all phase readouts degree≤2 via affine linear profile solution extension. Every actual bad row indicator under designated orientation depends on two quadratic ternary readouts (third 1−x−y), exact nine-term Fourier table. Expand H as fixed bad sum plus ordered triples of row bad indicators (one row per orientation), coefficient 1/m_C². At most Σ m_C³ ≤N³ ordered triples. Each uses ≤9³ Fourier characters and exact GF3 quadratic Gauss sums, with extra 3^c factor to enforce consistency. Condition on selected coordinate prefixes: exact rational numerator/denominator, skip zero mass, choose child no larger mean of SAME H. Runtime 3^c poly(N), no dependence exponential in fresh rank r; c=O(logN) poly or c=O(log²N) QP. Fixed q generalization below. Prior engine independent replay p=1 polynomial CE 12 random banks84 moments/460992 character sums, exact brute comparison; pure joint moments288 tests. Bit complexity polynomial: denominator per class m_C² and powers of3, common denominator product bit O(N logN+mode count); Fourier/Gauss Eisenstein integer exact, no approximate sign.

## 3. Weighted Rayleigh
Let specified rational feature functions φ_j be linear combinations of finitely many mode cylinder indicators (e.g. ≤h coordinates, measured bank size). Products of two cylinder indicators either impossible or one combined coordinate assignment; thus weighted moments of H remain exact by same conditional Gauss, with prefix constraints and cheap equations. Define mass Gram A=E[φ φ^T], cost Gram G=E[H φ φ^T] under uniform valid profiles. If rational p has p^T A p>0 and p^T G p/p^T A p<θ, use square-weight probability proportional (p·φ)^2; conditional weighted means are exact rational ratios, choose nonzero-mass child with no larger ratio. Final H<θ, actual legal bound above. Negative direction of G−θA suffices (G,A PSD because H≥0, so negative implies positive denominator). Zero ratio feature also gives exact profile by nonnegative sum or ratio CE. No generic low feature degree, matrix size, or good ratio; previous B4 Rayleigh method adapted to independent class product objective and triangular cheap-mode conditioning.

Strict actual N63 raw path t2: logical (a1,b1,c1),(a2,b2,c2),(a1,a2,d1), 21-times occurrence cloud, raw GF3 d22, selected two local payload fresh, no cheap, terminal18 private pairs. Nine fresh profiles. Only both a selected (mode1,1) causes bridge d1=2: 3 bridge payload rows and two cloud groups (6 rows) fail for every orientation, so H=R=9. All other profiles H=R=0. Uniform E H=1. Feature f=1[t1≠1] gives support6/9 all exact, weighted risk0. In basis (1,f) mass Gram [[1,2/3],[2/3,2/3]], cost Gram [[1,0],[0,0]], exact p=(0,1) ratio0; actual full row backfill legal W21, no failed rows. This is strict versus uniform mean but trivial semantic YES, not a hard instance. Exact replay every selector profile with all terminal orientation counts:
{
  "n": 63,
  "result": [
    {
      "modes": [
        0,
        0
      ],
      "H": 0,
      "R": 0,
      "f": 1
    },
    {
      "modes": [
        1,
        0
      ],
      "H": 0,
      "R": 0,
      "f": 0
    },
    {
      "modes": [
        2,
        0
      ],
      "H": 0,
      "R": 0,
      "f": 1
    },
    {
      "modes": [
        0,
        1
      ],
      "H": 0,
      "R": 0,
      "f": 1
    },
    {
      "modes": [
        1,
        1
      ],
      "H": 9,
      "R": 9,
      "f": 0
    },
    {
      "modes": [
        2,
        1
      ],
      "H": 0,
      "R": 0,
      "f": 1
    },
    {
      "modes": [
        0,
        2
      ],
      "H": 0,
      "R": 0,
      "f": 1
    },
    {
      "modes": [
        1,
        2
      ],
      "H": 0,
      "R": 0,
      "f": 0
    },
    {
      "modes": [
        2,
        2
      ],
      "H": 0,
      "R": 0,
      "f": 1
    }
  ],
  "sums": {
    "H": 9,
    "R": 9,
    "f": 6,
    "fH": 0
  }
}

## 4. General independent fixed-q menu
Same algebra for any verified disjoint-owner local menu family with at most q finite choices, q fixed, independently assignable conditioned on shared profile. Pad duplicates to q. For each class define H_C=m_C ∏_{z=1}^q (b_C,z/m_C); fixed bad rows included. If M=min bad count, M^q≤product≤M m_C^(q−1), so H≤R≤N^(1−1/q)H^(1/q) by weighted Jensen. Positive H≥N^(1−q), since integer product and m_C≤N. Exact zero iff all local menus have common qualifying choice within each owner and all fixed rows good. Algorithmic requirement: exact conditional moments of products up to q actual row bad indicators under designated choices are available in measured tractable time. Then expand O(N^q) designated tuples and use fixed polynomial CE; optional squared-feature weights only where their extra moments exact. No guarantee for coupled menu choices, hidden consistency, or arbitrary global packet relations; need independently verified simultaneous backfill and legal trim. In native GF3 setting these premises hold by raw terminal class theorem. For other models this is just a product-risk identity and conditional moment principle.

Independent B4 conceptual PASS cubic root bound, fixed-row weighted Jensen, quantization, exact moments and Rayleigh; scopes independent terminal classes and verified quadratic lifted readouts essential.
