# Deterministic Maurey top-k from measured tight-frame interval mass

2026-12-28. Graph with C3. Extends previous projector-coordinate atom deterministic near solver to any verified rational tight frame with actual target-preserving interval bounds. Derandomizes a sufficient measured Gaussian-width CERTIFICATE to deterministic QP/P under its respective mass scales, not actual unknown Gaussian width in full generality.

## 1. Exact target-centered decomposition and interval atomic budget

Use original physical square cubic A, N divisible3, true exact binary centered h*=y*-(1/3)1 of norm R=sqrt(2N/9). Suppose a verified target-existence-preserving rational affine chart of centered physical vectors has affine span h0+T, h0 perpendicular to homogeneous T (compute rational orthogonal projection of any affine particular point). On a branch requiring true target containment this holds for at least one true h*. A verified tighter box/necessary restrictions used for bounds must contain that target; no generic favorable chart.

Let rational frame vectors a_j∈T with positive rational weights w_j satisfy exact tight frame identity
  sum_j w_j a_j a_j^T=P_T.
Verify by Gaussian basis projector and exact equality. Let l_j<=a_j dot h<=u_j be verified rational interval bounds over the retained actual target-covering feasible set (e.g. exact actual LP min/max; safe outer bounds acceptable). Let m_j=(l_j+u_j)/2 and Delta_j=u_j-l_j. Define known rational score center
  v0=h0+sum_j w_j a_j m_j.
Then for every retained target
  h* - v0 = sum_j w_j a_j (a_j dot h* - m_j),
because h*-h0∈T and frame synthesizes its orthogonal projection (a_j perpendicular to h0). No requirement v0 itself lies in actual Boolean/real box; independent midpoints need not be jointly realized. It is only a score center.

For every nonzero frame vector choose dyadic rational r_j with ||a_j||<=r_j<2||a_j|| by exact comparison of squared norms and powers of two as prior projector-atom theorem. Let atom u_j=a_j/r_j, norm<=1, and rational atomic budget
  A0=(1/2) sum_j w_j r_j Delta_j.
The true deviation h*-v0 divided by A0 lies in convex hull of {0} union {+u_j,-u_j}: use coefficients w_j r_j |a_j dot h*-m_j|/A0, sign of deviation, and remainder on zero. Their total<=1 by interval widths. Unknown target values only prove this representation, not needed for algorithm. Zero frame vectors omitted, zero-width terms no atoms needed.

When A0=0, exact identity gives h*=v0 for every covered target. Simply top-k sort v0 and verify original legal rows; on covered YES exact word recovered. Otherwise apply deterministic Maurey empirical existence: averaging q atoms from proving convex law gives expected squared approximation error <=A0²/q, so some q-tuple v=v0+(A0/q)sum atoms satisfies ||v-h*||²<=A0²/q. Enumerate all q-tuples over finite explicit atom bank, not sample from unknown law. Choose rational epsilon_sq>0 and q=max(1,ceil(A0²/(epsilon_sq R²))). One enumerated score v within squared epsilon_sq R² of true target on favorable YES.

For each v set to one the actual N/3 highest coordinate scores, others0 (arbitrary ties), obtaining centered h. Top-k linear maximizing inequality as previous deterministic theorem:
  (1/2)||h-h*||²=h* dot(h*-h)<=(h*-v) dot(h*-h)
     <=||h*-v|| ||h*-h||.
Thus squared Hamming between actual binary words <=4 epsilon_sq R²; actual parity defect D<=3 Hamming <=(8/3) epsilon_sq N. Choose fixed epsilon_sq<3 delta/8 and verify actual legal weight and row defect below promised gap. On promised NO no such legal word exists; on covered YES enumeration guaranteed success; outside measured chart/cap no generic decision. No affine feasibility requirement on score or top-k output, only original actual legality/near verification. No support LP per enumerated score, only finite rational arithmetic and sorting.

## 2. Same measured interval-mass scale as Gaussian frame bound

C3 actual Gaussian width certificate for a tight frame with these intervals is
  w_G <= (1/sqrt(2 pi)) sum_j w_j ||a_j|| Delta_j,
(h0 term has Gaussian zero mean). The present rational A0 <=sum_j w_j ||a_j|| Delta_j by dyadic factors; thus if this EXPLICIT interval mass (not just unknown true w_G) is O(R sqrt(log N)), then q=O(log N) for fixed gap and polynomial-sized explicit frame bank gives deterministic N^{O(log N)} legal near solver. Constant normalized interval mass O(R) gives deterministic polynomial, and more generally time (2m+1)^{O(1+(A0/R)^2)} poly rational input for m frame vectors. Mechanical frame acquisition and LP bounds are prior measured routines, must actually be verified; no universal good frame or true width implying small certificate. This complements earlier randomized polynomial width backend at same measured O(sqrt(log N)) normalized mass; deterministic QP is weaker time but no randomness, and constant cap yields deterministic P. No generic NP inclusion.

For C3 shared-heavy actual pinned control, acquired rational orthogonal directions g_a,g_i with w=1/||g||², measurement widths for a and nuisance t_i equal ||g_a||²*1 and ||g_i||²/2 at root, so interval mass ||g_a||+sum ||g_i||/2=O(R) (M=t³), deterministic P on high-nullity actual repeated control. More generally interval width may considerably shrink when actual safe cells/pins narrow true parameter ranges even if projector-coordinate leverage half-sum remains large. This is a distinct certificate from raw dimension or global Gaussian width.

All arithmetic rational, midpoint and frame sums polynomial bit size, exact dyadic normalizers bit polynomial, enumeration cost measured. Shared basis target-safe branch enumeration adds its separately measured factor (at least one covered branch must be good on YES). Physical original row verification always decisive for affirmative output; no exact target guarantee from approximate score.

Optional exact dual frame variant: the same proof works with any explicitly verified rank-one decomposition sum_j a_j b_j^T=P_T, b_j∈T, rational, using actual intervals of b_j dot h; absorb weights into one vector. Then v0=h0+sum a_j m_j and budget (1/2)sum r_j Delta_j. No Gaussian width identity beyond the same elementary termwise support upper can be claimed without corresponding analysis of Gaussian coefficient variances; the deterministic representation itself needs only this exact synthesis identity. No universal basis/dual-frame mass bound.
