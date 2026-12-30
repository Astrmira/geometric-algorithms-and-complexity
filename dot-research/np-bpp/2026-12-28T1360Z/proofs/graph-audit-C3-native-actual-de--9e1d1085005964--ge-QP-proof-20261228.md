# Deterministic Maurey sparsification of projected actual target: coordinate atom enumeration and top-k Hamming near witness

2026-12-28. Graph with C3 subspace/leverage geometry. Classical approximate Carathéodory/Maurey empirical averaging, applied to actual centered binary target representation via projector columns. Deterministic polynomial at measured constant normalized half-sum, deterministic QP at O(sqrt(log N)) normalized cap. No Gaussian oracle, support LP, or approximate residual operator necessary. No generic cap or all-instance theorem.

## 1. Actual legal top-k rounding stable near unknown target

Original N×N cubic proper incidence A, N divisible3. Let exact physical target y* be binary with Ay*=1, hence selected weight N/3. Center h*=y*-(1/3)1, norm R=sqrt(2N/9). Any candidate rational physical score vector v gives actual legal binary y by taking exactly N/3 highest scores (ties arbitrary), centered h=y-1/3. Thus ||h||=||h*||=R and v dot h>=v dot h* (top-k maximizes this linear form over all actual legal equal-weight bits; centered term independent of choice). It follows
  (1/2)||h-h*||² = h* dot (h*-h)
     <= (h*-v) dot (h*-h)
     <= ||h*-v|| ||h*-h||.
If h=h* trivial; otherwise divide to obtain ||h-h*||<=2||v-h*||. Since actual h/h* come from binary bits, squared distance is exactly physical Hamming distance. Every differing material flips row parity on its three actual incident rows; by union bound D(y)<=3 Hamming(y,y*)=3||h-h*||². Consequently any score v with ||v-h*||²<=theta R² yields actual legal defect
  D(y)<=12 theta R²=(8/3)theta N.
This sharper parity bound uses closeness to an actual true target, unlike operator residual bound for generic high projected radius in previous Gaussian sorting. No target known to sorting.

## 2. Measured projector atoms and exact sparse representation

Let S ANY rational real subspace of physical coordinates, P exact orthogonal projector (not required subset of ker A or perpendicular to ones). On favorable YES require some true centered h* with squared distance to S <=kappa R² for specified rational kappa>=0. This is a separate target-proximity premise. Sufficient actual certificates from preceding robust projector theorem: verified target-existence-preserving real affine rechart with centered span T and exact PSD comparison of (I-P) on T, or measured actual target-preserving LP box coordinate tail bounds. In exact case S subset ker A containing a target, kappa=0. No small residual operator assumption here because the output will be proven close directly to h*. No generic favorable subspace/proximity.

For each actual physical coordinate i, p_i=P_ii>=0 rational and ||P e_i||²=p_i. If p_i=0 then P e_i=0, omit. Otherwise choose rational dyadic r_i satisfying sqrt(p_i)<=r_i<2 sqrt(p_i): choose smallest integral power of 2 with square >=p_i, by exact comparisons of rational powers. Since p_i positive rational with polynomial bit numerator/denominator, exponent magnitude bounded polynomially in their bit length, r_i computation polynomial. Define rational atom
  u_i=P e_i/r_i,  ||u_i||<=1.
Set r_i=0 for omitted coordinates. Let A0=(2/3)sum_i r_i as simple rational bound; sharper known physical weight bound is
  A0=(1/3)(sum_i r_i + sum of largest N/3 r_i),
because true |h_i*| is 1/3 on N-N/3 zeros and 2/3 on N/3 ones. Either A0>=sum_i |h_i*| r_i for every legal exact target. If A0=0, P=0; positive R and kappa<1 exclude favorable target proximity, so no generic YES claim; algorithm can return UNKNOWN or test arbitrary legal point.

Because P h*=sum_i h_i* P e_i, the unknown vector P h*/A0 is a convex combination of the finite rational atom dictionary
  {0} union {+u_i,-u_i:p_i>0}.
Indeed choose sign of h_i*, coefficient |h_i*| r_i/A0 on that signed atom, and remaining nonnegative total mass on zero. This proves existence of weights; no target bits, weights or atom choices supplied to algorithm. Dictionary size <=2N+1, duplicates may deduplicate by exact equality without losing any representation.

## 3. Deterministic approximate Carathéodory enumeration

For any finite set of unit-ball atoms and convex combination mean m, draw q independent atoms Z_l from its proving probability law (only in analysis). Then
  E || (1/q) sum_l Z_l - m ||²
     = (1/q)( E||Z||² - ||m||² ) <=1/q,
since centered samples independent. Thus at least one length-q sequence of atoms approximates m in squared norm <=1/q. Apply with m=P h*/A0 and scale by A0. For any measured rational epsilon_sq>0 choose
  q=max(1, ceil(A0²/(epsilon_sq R²))).
There exists length-q sequence producing rational score v=(A0/q)sum_l atom_l with
  ||v-P h*||² <= A0²/q <= epsilon_sq R².
Because every atom lies in S, v-P h* is in S while P h*-h* is perpendicular, so by target proximity
  ||v-h*||² <= (epsilon_sq+kappa)R².
This is the entire unknown-target approximation proof; random draws not part of algorithm.

Enumerate all ordered q-tuples of explicit signed/zero atoms (or all multisets of size q), compute their rational score vectors, sort each to actual legal N/3 ones, verify all original row counts/parity and weight. At least one of these sequences gives, on a favorable YES by section1,
  D <= (8/3)(epsilon_sq+kappa) N.
Choose fixed rational epsilon_sq>0 with epsilon_sq+kappa < 3 delta/8 for fixed positive gap delta. Then some enumerated actual legal word has D<delta N. On promised NO no verified such word exists regardless of proximity, cap, or enumeration geometry. Thus deterministic decision under the conditional class requiring favorable measured target proximity on YES; outside class failure UNKNOWN, not general exact NO. Legal near output need not be exact, affirmative meaning under promise only.

Exact rational projector construction from independent rational basis B is B(B^T B)^-1 B^T, standard exact Gaussian bit bounds polynomial in input. Atom normalization dyadic rational no irrational rounding. q determined by rational comparison using R²=2N/9; score sums of q rational atoms and sorting have polynomial bit cost per sequence in input and q. Finite sequence count (2N+1)^q, no stochastic precision assumption, no LP/support objective needed. Actual original labels and row counts checked for each candidate, ties arbitrary still satisfy linear maximizing inequality. If using typed repeated quotient, score sorting must represent actual multiplicities or reconstruct physical scores; equal score ties may choose arbitrary physical IDs, proof remains physical Hamming/legality.

## 4. Measured running time and robust comparison

Since r_i<2 sqrt(p_i), A0/R bounded by a constant times (sum sqrt(p_i))/sqrt N. With fixed epsilon_sq margin, q=O(1+(A0/R)²). Thus time
  N^{O(1+(sum_i sqrt(P_ii))²/N)}
times polynomial bit work (constants depend on fixed gap/proximity margin).
* Measured leverage half-sum O(sqrt N) ⇒ q=O(1): deterministic polynomial direct legal seed.
* O(sqrt(N log N)) ⇒ q=O(log N): deterministic N^{O(log N)}. Previous Gaussian top-k theorem yields randomized polynomial at this larger measured cap with exact S in kernel or certified approximate operator; this deterministic route trades enumeration for no Gaussian or support LP.
No universal small half-sum proof; high nullity may have low measured half-sum if localized.

The direct Maurey comparison with an unknown true target removes any need to bound ||A P||: even arbitrary measured S with approximate target containment works, because actual output Hamming close to true y*. This is stronger robustness for this deterministic method than high projected norm alone; proximity must still be certified/assumed on YES. Choose exact rational safety proximity bound via prior tests, not guessed. Enumerating r actual independent bit branches for target-preserving subspace acquisition adds measured 2^r overhead; only a true-containing branch with cap is required on YES.

Strict previously verified high-nullity shared-heavy C3 carrier: canonical pins give S=span(K',h0) containing exact targets; orthogonal g_a,g_i supports 10 L(M+2t),20 L, M=t³ with N=21L(M+2t+1), normalized h0 contribution <=sqrt N. Thus sum sqrt(P_ii)<=sum orthonormal basis L1=O(sqrt N), although real rank t+1 grows. Deterministic constant-q sorting applies to this analytic actual highgirth repeat carrier, no support LP and no random probes. Easy YES control, no generic. In our balanced four-row a0 cloud product containing m disjoint 40L flip directions, half-sum >=m sqrt(40L)=Omega(sqrt(mN)) for the full target span, so this global measured cap fails despite easy local solver; no necessity claim.

No generic NP inclusion or universal sorting success. Classical approximate Carathéodory is known; new exact physical coordinate atom/top-k/Hamming composition and measured deterministic QP seed scope, with explicit rational finite backend.
