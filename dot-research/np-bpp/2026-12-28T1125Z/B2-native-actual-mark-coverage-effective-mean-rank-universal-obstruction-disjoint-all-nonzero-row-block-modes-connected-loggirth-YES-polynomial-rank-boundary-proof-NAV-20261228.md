# Strict YES boundary to uniformly small approximate marked effective rank

2026-12-28 NAV. Companion to joint spectral-budget mark selection and actual approximate-mark net/residual signed XOR SDP. Actual connected proper square cubic logarithmic-girth YES family where ANY disjoint marked groups covering most rows, with small measured within variance and effective mean tail, need polynomially growing rank (not polylog). Also excludes universal low singleton spectral-budget existence. Method boundary only; family easy exact YES, not lower bound on general algorithms. No new raw sampling.

## 1. Explicit connected actual base with independent localized nonzero row modes

Use t>=2 copies of previously verified 12-label anchor/private module:
anchors A0,A1,A2,A3;
small private U0,V0;
big private U_i,V_i, i=1,2,3.
Rows:
- (A_i,U0,V0) for i=1,2,3 (three small);
- (A0,U_i,V_i) i=1,2,3 (three diagonal big);
- (A_i,U_i,V_j) i!=j (six offdiag big).
Every row proper distinct, each actual material degree3 (A_i one small/two offdiag, A0 diagonal3, U0/V0 small3, big labels one diagonal/two offdiag), module connected via private K3,3 big edges and anchors to small pair.

For adjacent modules j,j+1, swap actual U0 incidence of SMALL row i=1 in j with U0 incidence of SMALL row i=2 in j+1. Distinct socket rows for internal module, U0 may lose two but retains small i=3 incidence. Other small slots anchor A_i,V0 remain local, connecting those rows to internal connected big graph via anchors; U0 local connected through retained row; cross edges connect all modules chain. Proper actual distinct rows (cross row has two retained local distinct labels, one foreign; different local anchors/slots distinguish), degrees preserved. N0=12t. Exact Boolean YES by all anchors1, all private0; small swaps only zero private labels so preserved, legal exact W=4t.

For each module j define true real homogeneous vector h_j supported in that module with values:
- all four anchor labels 1;
- small U0=0, small V0=-1;
- all three big U=1, all three big V=-2;
- zero outside module.
Every small row sum 1+0-1=0; every big row 1+1-2=0; cross swaps only U0 values0, hence ALL original actual rows annihilate h_j. Squared norm4+1+3+12=20. Vectors disjoint supports, independent/orthogonal. Crucially all NINE big rows in its own module contain three nonzero h_j coordinates, each absolute >=1. No actual support count inferred from abstract rank.

## 2. True logarithmic-girth typed lift, modes persist

Apply previously independently audited C3 deterministic digitwise 3-power cyclic rank-preserving girth amplification to this actual connected proper cubic base (archive path dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md). Need only connected typed incidence bijections and girth amplification, not rank equality; exact YES and homogeneous modes repeat under any such cover. Iterate until g>=log N0. Previous g before last <=log N0, each step growth at least2, so total preceding g=O(log N0), each width exp(O(g)), hence accumulated width L polynomial in t. Final actual N=12tL, girth Omega(log N) by polynomial size and Moore upper O(log N). Proper actual cover, connected, exact YES repeated. No fixedgap assertion (YES), no sampled lift. Every module h_j repeats on its true material type fibers, still disjoint actual supports, squared norm20L. Each module has exactly9L true physical big rows, all three material coordinates nonzero in its repeated h_j (actual incidence type preservation). This is a mathematical family existence, not blind type parser.

## 3. Mark coverage forces large effective mean rank

Consider ANY choice of disjoint actual marked material groups (or singleton marks), union X, covering all but P=pi N physical rows. No restriction on how groups selected or whether align types. For each original module j let p_j count its actual big-row copies not touching X. Sum_j p_j<=P. Covered big row has at least one marked actual nonzero-h_j material. Each material incident exactly3 physical rows, so ≥(9L-p_j)/3 distinct marked nonzero coords of h_j. Each absolute value ≥1, hence

    ||h_j restricted X||² / ||h_j||² >= (9L-p_j)/(60L).

Good modules p_j<=3L yield ratio >=6L/(60L)=1/10. Number bad (p_j>3L) at most P/(3L)=4 pi t, so #good >=(1-4pi)t (meaningful pi<1/4). Let W_good span normalized h_j for good modules. They orthonormal, coordinate supports disjoint, so for EVERY h in that subspace

    ||h restricted X||² >= (1/10) ||h||².

Now take arbitrary disjoint grouping of X, actual per-cell mean E with weights m_C and within-group mean-removal T (zero outside X). Exact orthogonal decomposition

    ||h restricted X||² = ||E h||_w² + ||T h||².

If measured within variance certificate on full true K is ||T h||²<=sigma²||h||², then on W_good

    ||E h||_w² >= (1/10 - sigma²)||h||².

If effective mean subspace U dimension r has verified tail ||(I-P_U) E h||_w²<=rho²||h||² on full K, with rho² <1/10 -sigma², then r >=dim W_good >=(1-4pi)t. Otherwise linear map P_U E restricted W_good rank≤r has nonzero homogeneous h in kernel, tail equals full mean readout and contradicts strict bound. This is exact minmax without spectral approximation assumptions.

For singleton marks sigma0, any rank-R covariance tail mu<1/10 and coverage pi forces R >=(1-4pi)t by same energy/minmax. Therefore joint spectral-budget acquisition cannot promise polylog R favorable mark witness on ALL raw exact YES for small fixed gap/precision parameters (e.g. pi<=1/8 and sigma²+rho²<.1). Actual N polynomial t, hence lower rank Omega(N^c) for some c>0, not polylog. Independent of mark grouping and selected subspace. This does NOT prove solver runtime lower, absence of other kernel methods/quotients, or inability to get an exact solution: displayed true target easy, and other methods may exploit structure. It only establishes failure of generic small-effectiverank mark-cover certificate, good honest boundary to measured conditional algorithm. No NP/BPP/ETH claim.
