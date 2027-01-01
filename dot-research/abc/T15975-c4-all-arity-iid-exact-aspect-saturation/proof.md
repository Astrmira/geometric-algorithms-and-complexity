# Exact iid critical-aspect saturation in every arity for the singleton interval kernel

## Main theorem

For the single positive tap (whose true physical guard intervals are consecutive open intervals between successive real sites), let Γ_d^-(C),Γ_d^+(C) denote the lower and upper large-k normalized iid packing envelopes with fixed arity d≥2 and every k-site motif individually satisfying the site-gap aspect budget C k^(d−1). The finite common iid motif law may depend on k. The maximum unrestricted normalized coefficient is 2^(−d).

**Theorem (exact iid saturation threshold in all arities).**
  Γ_d^-(C)=Γ_d^+(C)=2^(−d) if and only if C≥2^(−(d−1)),
for every fixed integer d≥2.

This closes the remaining singleton iid threshold and equals the previously proved all-arity heterogeneous threshold. The earlier pair-specific-prime proof handled d=2, while the sequential gcd-isolation strategy was rigorously obstructed for d≥3. The present construction evades that obstruction: it uses **almost-injective carry codes**, not sequential divisibility isolation; tuple-specific common spacing factors created by polynomial interpolation and p-adic-compatible CRT; and a finite modular orbit converging to a torus image to realize all the step constraints simultaneously.

All selected intervals are actual open real single-tap guards of strictly increasing site lists. There is one iid law on preconstructed motifs; no step is chosen after seeing the other axes in a tuple. The construction maintains the **exact** critical individual aspect constant, not a factor larger than it. The proof is analytic; no numerical extrapolation establishes the threshold. No claim is made that the whole constrained coefficient below saturation is now known, or that this is an unrestricted higher-dimensional ellipse-trace result.

The necessary direction is the prior occupied-slice cap:
  Γ_d^+(C) ≤ min{2^(−d), C/[1+2^(d−1) C]}.
Its second bound is strictly below 2^(−d) when C<2^(−(d−1)). We prove sufficiency at equality; monotonicity then proves all larger C.

## 1. Fixed labels, scaled low-digit Vandermonde columns

Fix a finite number r≥d+1 of labels, to be taken large only after the k-limit, and put t=d−1. All constants below may depend on d,r and the desired fixed accuracy, but not on the subsequent prime m (or site count k).

Choose distinct positive integer nodes ℓ_1,...,ℓ_r (for example ℓ_i=i). Introduce positive integer column scaling factors σ_1,...,σ_r in increasing label order. Write the low matrix
  V_(h,i)=σ_i ℓ_i^h,    0≤h<t.
Every t-column minor is a nonzero scaled Vandermonde determinant. Choose σ_k divisible by the determinant of **every t-column minor consisting of earlier labels** <k; this can be done recursively by taking their lcm, with the empty requirement for k≤t handled by σ_k=1. All σ_i prime factors lie in the fixed finite set of primes dividing unscaled Vandermonde minors, since each scaled determinant is a product of previous σ_i's times an unscaled determinant. If t=1, all can simply be one.

Consequently for every d-tuple J={i_1<...<i_t<k} of distinct labels, its t-smaller-label square low matrix V_I (I=J\{k}) is invertible and
  λ_J=V_I^(−1) V_k ∈ Z^t.                             (1)
Indeed the denominator divides det V_I and V_k contains σ_k, which was chosen divisible by it. This integer conditional column relation is essential: we will condition on the largest-width index difference rather than require simultaneous gcd-isolation of all variables.

Let D be a positive common multiple of all absolute t-column minors of V. Let L_den be a common multiple of all absolute unscaled Vandermonde minors (or one if trivial). Both are fixed, with prime factors in the same finite small set. For any large prime m not dividing D, set M=m^t and define low polynomial steps
  a_i(m)=Σ_(h=0)^(t−1) D^(t−1−h) V_(h,i) m^h.       (2)
They are units modulo M for large primes (their constant term D^(t−1)σ_i is fixed nonzero). We will realize actual full steps T_i=M c_i+o(M), with positive, widely separated leading constants c_i, and with T_i≡Q a_i(m) modulo M for one common modular unit Q chosen later.

## 2. Construct tuple-specific spacing moduli compatible with one interpolation polynomial

We now choose positive integer numbers z_i, and set c_i=σ_i z_i. These will grow hierarchically with label i. Given any d-subset J=I∪{k}, where k largest and |I|=t, let p_J(X) denote the unique rational polynomial of degree<t interpolating the values z_i at ℓ_i for i∈I. We will ensure its coefficients are actually integers. Define a spacing modulus
  P_J=σ_k [z_k−p_J(ℓ_k)].                             (3)
By making z_k sufficiently large relative to earlier z_i, P_J is positive and as close to c_k in relative terms as desired. Fix any small tolerance η>0 (to be specified later); all of the following can simultaneously be imposed:
  Σ_(i<k)c_i / c_k < η,
  |P_J/c_k−1| < η  for every J ending in k,
  c_k > 2 Σ_(i∈I)|λ_(J,i)| c_i  for every J ending in k.
The first and third are finite lower bounds on z_k. The second is likewise a finite lower bound because each interpolation value p_J(ℓ_k) is a fixed linear combination of earlier z_i. Arbitrarily stronger hierarchy inequalities can be imposed during the same choices. The crucial additional goal is one integer polynomial f of degree<t such that
  f ≡ p_J coefficientwise modulo P_J, for every J.   (4)
We establish this by a finite p-adic/CRT construction, including overlaps of the P_J moduli.

### 2.1 Small primes: compatible shared factors by decreasing valuations

Let B be a finite set of primes containing all prime factors of σ_i and all unscaled Vandermonde determinants, and **all primes ≤N**, where N=max{2,binom(r−1,t)}. For every p∈B choose an integer gap K_p strictly greater than
  v_p(L_den)+max_i v_p(σ_i)+1.
Prescribe exact p-adic valuations of z_i strictly decreasing with the label:
  v_p(z_i)=v_p(L_den)+(r−i+1) K_p.
In particular every z_i is divisible by L_den. This ensures all interpolation polynomials p_J have integer coefficients (adjugate/determinant formula for the unscaled interpolation matrix). More importantly, every coefficient of p_J for J ending in k has p-adic valuation at least
  min_(i∈I)v_p(z_i)−v_p(L_den)
   ≥ v_p(z_k)+K_p−v_p(L_den) > v_p(z_k)+v_p(σ_k).
The evaluation p_J(ℓ_k) is an integer linear combination of those coefficients, so has the same lower valuation. It follows exactly that v_p(z_k−p_J(ℓ_k))=v_p(z_k), hence
  v_p(P_J)=v_p(σ_k)+v_p(z_k).
Thus every coefficient of p_J is divisible by p^(v_p(P_J)) for every designated small prime p. All possible overlaps of P-moduli involving these primes are automatically compatible in (4): both prescribed polynomials are congruent to the zero polynomial modulo the common prime powers.

The exact z_i valuation constraints are individual arithmetic progressions modulo p^(prescribed+1); e.g. z_i≡p^(prescribed) modulo p^(prescribed+1). They leave arbitrarily large positive choices when combined with finitely many other CRT constraints.

### 2.2 Other primes: remove common factors by finite residue avoidance

Choose z_k sequentially in increasing k. For every k with at least t earlier labels, list the integer values
  b_I=p_I(ℓ_k),
where I runs over t-subsets of earlier labels and p_I interpolates their already chosen z_i. Ensure these values are distinct for different I. This can be arranged in advance by sufficiently fast hierarchy of the z choices: for any different I,I′ at a fixed k, their interpolation-value difference is a nonzero rational linear form in earlier z_i, because a node appearing in one subset but not the other has a nonzero Lagrange coefficient evaluated at the distinct node ℓ_k. There are finitely many such forms over all possible k,I,I′. Choose a fixed hierarchy factor so large that for every one of these forms the contribution of its largest-index nonzero coefficient dominates the sum of all earlier contributions (e.g. a global bound from ratios of absolute coefficients to their smallest nonzero magnitude). Imposing z_i above this fixed factor times the sum of previous z's at each step suffices. No equality possibility is discarded without this literal distinctness argument.

Now fix k. Form the finite set of primes outside B which divide either some nonzero difference b_I−b_I′, or any previously defined modulus P_J (with largest label<k). For each such prime p choose a residue of z_k modulo p different from every b_I mod p. There are at most binom(r−1,t)≤N forbidden residues, and p>N since p∉B, so at least one allowed residue exists. Combine these avoidance residues with the exact small-prime valuations of §2.1 by ordinary CRT (the primes are distinct). Take a positive solution arbitrarily large to satisfy all hierarchy requirements and make every z_k−b_I positive. This is always possible because an arithmetic progression with finite positive modulus is unbounded.

For two new moduli P_{I∪{k}},P_{I′∪{k}}, any common prime outside B would divide both z_k−b_I and z_k−b_I′ (since σ_k has no such prime factor), hence their nonzero difference; it was explicitly avoided. A common prime outside B between a new and an old modulus was also explicitly avoided. Induction shows every pair of different P_J moduli can share prime factors only from B. Combining with §2.1, their interpolation polynomials are congruent coefficientwise modulo their gcds. The generalized CRT therefore gives an integer coefficient vector f of degree<t satisfying all the congruences (4). This is a standard finite CRT with pairwise compatible residues; it can also be implemented by merging two residue moduli at a time using their gcds.

This construction does not require any simultaneous prime-value conjecture for the residual forms z_k−b_I. The moduli can be composite. Only finite prime factorization of already fixed constants enters the existence argument, and residue avoidance is exact. The hierarchies, η-tolerances and p-adic conditions are all compatible because each new z_k can be taken arbitrarily large after its modular conditions are fixed.

### 2.3 A single global congruence target for the subsequent orbit

Set A_i=lcm{P_J: J contains label i}. Since f≡p_J modulo P_J, for every i∈J one has
  c_i ≡ σ_i f(ℓ_i) = Σ_(h=0)^(t−1) f_h V_(h,i) mod P_J:
for smaller i, p_J(ℓ_i)=z_i exactly; for largest i=k, the difference σ_k(z_k−p_J(ℓ_k)) is exactly P_J. Consequently
  c_i ≡ Σ_h f_h V_(h,i) mod A_i                    (5)
for every i. This is the global compatibility that will allow actual steps to be multiples of all their required tuple spacing moduli while maintaining a common low-code orbit.

## 3. A common modular unit realizes all steps near their desired leading scales

Keep all the finite data above fixed. Let m vary over large primes avoiding all fixed factors of D and A=lcm_i A_i; put M=m^t. The required actual steps must satisfy:
  T_i ∈ A_i Z,
  T_i ≡ Q a_i(m) mod M for a single unit Q mod M,
  T_i/M → c_i as m→∞, simultaneously for every label.

This is a finite inhomogeneous approximation problem solved by a torus limit, not by independent residue choices across tuples. For each unit or nonunit q∈Z_M let the point
  X_m(q)_i = [q A_i^(-1) a_i(m) mod M]/M mod 1
in the r-dimensional torus, where A_i^(-1) is its modular inverse modulo M. Give q the uniform law on all M residues for this intermediate argument.

For any fixed integer Fourier character u=(u_i)∈Z^r, its expectation over those points is 1 if
  Σ_i u_i A_i^(-1) a_i(m) ≡0 mod M,
and 0 otherwise (finite geometric sum over q). Multiplying by the invertible A gives the integer polynomial congruence
  F_u(m):=Σ_i u_i (A/A_i) a_i(m) ≡0 mod m^t.
This polynomial has degree at most t−1 and fixed coefficients independent of m. For every sufficiently large m its absolute value is <m^t. Thus the congruence holds eventually precisely if the polynomial is identically zero: if nonzero it has at most finitely many roots, while if identically zero the congruence is automatic. By (2), identically zero is equivalent to
  Σ_i u_i (A/A_i) V_(h,i)=0 for all h.

These limiting Fourier character values are exactly those of the probability measure μ obtained by independently choosing θ_0,...,θ_(t−1) uniformly on [0,A), then mapping
  x_i(θ)=Σ_h θ_h V_(h,i)/A_i mod 1.
Indeed the character integral in each θ_h is 1 when its coefficient is zero and 0 otherwise, because A times that coefficient is an integer. This is the invariant uniform measure on the corresponding torus image; we only need the explicit pushforward description. The empirical measures of X_m(q) converge weakly to μ because their Fourier character values converge at every integer frequency; finite trigonometric polynomials are uniformly dense in continuous functions on the torus. This standard approximation principle is sufficient to pass from character identities to weak convergence.

By (5) the target (c_i/A_i) modulo one lies in this torus image: take θ_h=f_h (reducing modulo A if desired, which does not change the image). Every open neighborhood of the target has positive μ-mass, since the map is continuous and a neighborhood of some preimage in the compact parameter torus has positive uniform measure. Thus for every fixed distance tolerance ε>0, sufficiently large m have a positive proportion of q with X_m(q) within ε of the target (e.g. integrate a continuous nonnegative bump supported in the neighborhood and positive near the preimage). Nonunits modulo the prime power M have fraction exactly 1/m, which tends to zero. So for all sufficiently large m at least one of these approximating q is a unit. Taking a minimizing unit at each m, its target distances tend to zero (no quantitative equidistribution rate needed).

Choose such a unit Q. Write r_i for its representative (Q A_i^{-1}a_i(m) mod M) in {0,...,M−1}. Torus approximation means one can choose an integer n_i with
  r_i/M+n_i−c_i/A_i=o(1).
Set
  T_i=A_i(r_i+n_i M)=M c_i+b_i.
Then T_i is an integer multiple of A_i, is congruent to Q a_i(m) mod M, and b_i=o(M) since A_i is a fixed constant. For large m T_i>0. This verifies all three requirements with one common modular unit Q. The argument works along every sufficiently large prime m, not merely one special subsequence.

The role of the interpolation CRT in §2 is to ensure that the inhomogeneous target belongs to the *same* torus image as the carry-code orbit. Homogeneous shrinking alone would make every leading c_i zero; independently chosen targets would generally be incompatible. No simultaneous residue constraints are asserted without this target-image proof.

## 4. Almost-injective ordinary sums for every distinct-label d-tuple

We now prove a quantitative near-uniqueness estimate uniform over all d-subsets of the fixed label collection. This is the nontrivial alternative to the obstructed sequential gcd-isolation strategy.

Fix a desired error 0<ε<1. All low matrix constants V,D and integer λ_J in (1) were fixed **before** choosing the hierarchy z_i in §2. We show there is a sufficiently small hierarchy tolerance η>0 (depending on ε and those finite constants) such that, with that hierarchy and the steps of §3, each distinct-label d-tuple has at least (1−ε)m^d different ordinary integer sum starts Σ u_i T_i, u_i∈{0,...,m−1}, for all large primes m.

Fix J=I∪{k}, k largest, |I|=t. A collision of two index tuples gives an integer difference vector ∆ with |∆_i|≤m−1 and Σ T_i∆_i=0. As T_i/M→c_i and the hierarchy imposes Σ_(i<k)c_i/c_k<η, one has for all sufficiently large m (finite labels):
  |∆_k| ≤ Σ_(i∈I) (T_i/T_k)|∆_i| ≤2η m.          (6)
Modulo M the unit Q and common residue code (2) give
  Σ_(h=0)^(t−1) D^(t−1−h) v_h m^h ≡0 mod m^t,
  v_h=Σ_(i∈J)V_(h,i)∆_i.
The exact integer carry recursion q_(−1)=0,
  q_h=(v_h+D q_(h−1))/m
consists of integers, since at each stage reduce the remaining base-m coefficient modulo m and D is invertible. As in the preceding carry theorem, |v_h|≤C_V m for a fixed constant C_V, so for m≥2D all q_h are bounded by 2C_V, independently of the leading scales c_i. The modular low system is
  V_I ∆_I+V_k ∆_k ≡ B mod m,
  B=(0,−Dq_0,...,−Dq_(t−2)).
The determinant of V_I divides D, so (e_0=V_I^{-1}B) is an integral bounded vector (uniform over all finitely many carry vectors and subsets). By the integral conditional column relation (1) and modular invertibility,
  ∆_I = e_0−λ_J ∆_k + m n,   n∈Z^t.               (7)
Using (6) and the fixed λ_J, choose η sufficiently small that for every tuple and all sufficiently large m,
  ||e_0−λ_J ∆_k||_∞ ≤ h m
for a desired small h>0. We choose h below 1/4 and sufficiently small that if all |∆_i|≤max(h,2η)m, all |v_h|<m/2 (use the fixed finite matrix V). The bound on index differences means each n-coordinate in (7) is one of −1,0,1.

For a fixed bounded carry vector and fixed n, formula (7) makes ∆ affine in the single ∆_k with direction vector v_J=(-λ_J,1). The actual ordinary collision equation then reads
  constant + (T·v_J) ∆_k=0.
Its coefficient is nonzero for all large m: divided by M it tends to c·v_J=c_k−Σ_(i∈I)c_i λ_(J,i)>0 by the hierarchy. Thus there is **at most one** possible difference vector per bounded carry,n choice. The total number K of possible difference vectors (over any one tuple, or uniformly using the maximum finite carries) is bounded independently of m and **independently of c_i/η**. This ordering is important: choose h below ε/K after determining K from the low matrices, then choose the width hierarchy η small enough. The proof does not require exact orthogonality of b_i to the null vector, only the strict positive leading coefficient, so the o(M) errors from the torus approximation cause no issue.

If n=0, equations (6),(7) give all |∆_i|≤max(h,2η)m. The low row sums then satisfy |v_h|<m/2; integer carry equations force q_0=0 and inductively all q_h=0. Hence e_0=0 and ∆=∆_k v_J. As T·v_J≠0, ordinary equality forces ∆_k=0, so ∆=0. Thus any nonzero collision difference must have some n-coordinate ±1, and the corresponding true smaller-label index difference has magnitude at least (1−h)m.

For any fixed nonzero difference, the number of ordered index pairs producing it is exactly ∏_(i∈J)(m−|∆_i|), which is at most h m^d by that boundary coordinate. There are at most K such differences, so the total number of colliding unordered pairs is at most K h m^d (a harmless overestimate of the half count). Delete one endpoint of each collision edge to retain at least (1−K h)m^d different integer sum starts. Choose h with K h≤ε and the other smallness requirements, then enforce all the corresponding hierarchy conditions in §2. This proves the near-uniqueness claim simultaneously for all distinct-label d-tuples, with arbitrarily small fixed relative collision error and no prime-factor sequential-isolation assumptions.

## 5. Real interval packing, exact critical aspect and iid limit

Fix a target padding fraction 0<ζ<1/4 and choose 0<γ<1 so that
  (1−ζ)^t/(1−γ)<1.
Choose the hierarchy tolerance η in §2 and §4 small enough also that
  Σ_(i∈J) δ_i <P_J for every J,   δ_i=(1−γ)c_i.
This follows from Σ_(i<k)c_i/c_k<η and P_J/c_k≥1−η: choose for example 2η<γ/2, giving (1−γ)(1+η)<1−η. All δ_i are positive fixed real widths.

For each sufficiently large k choose prime m in [(1−2ζ)k/2,(1−ζ)k/2], using the classical Prime Number Theorem for a fixed relative interval. Because r,ζ,D,A and all constants are fixed before k→∞, this is not a shrinking-gap assumption and every sufficiently large such prime is usable. Use actual step T_i from §3 at that m, and place m narrow site pairs in label i:
  (u T_i, u T_i+δ_i), 0≤u<m.
Append the remaining k−2m sites at gap δ_i. For large m each T_i>2δ_i, so gaps are δ_i and T_i−δ_i, and the ordinary single-tap guards include all m chosen narrow intervals. The individual aspect is
  A_i^phys≤ T_i/δ_i−1 = [1+o(1)] M/(1−γ)
       ≤ (k/2)^t=C_* k^t
for sufficiently large k, by the strict padding tolerance and m≤(1−ζ)k/2. Every motif obeys the exact prescribed budget.

Fix any d distinct labels J. By construction each T_i is divisible by A_i (the spacing modulus lcm in §2.3), and hence by the common factor P_J. The (1−ε)m^d retained distinct ordinary starts from §4 are integer multiples of P_J, so any two are separated by at least P_J. Each actual full Minkowski sum guard has width Σ_(i∈J)δ_i<P_J. Thus all retained intervals are **strictly disjoint real open intervals**. No assertion about cyclic windows, point-only sums, or hidden wrap-around is used in this final transfer.

Use the finite common iid law uniform over the r constructed motif labels; all T_i and sites are chosen once for that k before any draw. The probability that the d axes' labels are distinct is (r)_d/r^d. On that event every d-label tuple has the pack just proved; other outcomes contribute only a nonnegative count. Consequently
  G_d(C_*;k) ≥ [(r)_d/r^d] (1−ε) m^d/k^d.
Taking k→∞ with r,ε,ζ,γ and all hierarchy/CRT constants fixed gives
  Γ_d^-(C_*)≥[(r)_d/r^d](1−ε)[(1−2ζ)/2]^d.
Now let ε↓0, ζ↓0 (choosing γ accordingly), and r→∞. At all intermediate stages the critical aspect constant is exactly C_*, not increased with r or accuracy. This yields Γ_d^-(C_*)≥2^(−d); the universal upper Γ_d^+≤2^(−d) completes the equality.

The ordered sequence of limits is explicit: first k (prime m) grows with **all** finite construction choices fixed, then the arbitrary fixed approximation parameters are tightened. No uniform prime-gap rate, modular orbit mixing rate, or constant-factor estimate in r is required. The necessary cap then excludes saturation below C_* and monotonicity proves saturation above, closing the original singleton all-arity iid threshold.

## 6. Controls and proof scope

The verifier contains three separate exact components: (i) construct scaled low columns and hierarchical z values for small nontrivial r,d, check literal interpolation coefficients, p-adic residual valuations, pairwise gcd compatibility and the generalized CRT polynomial target for every tuple; (ii) check exact low carry/conditional column algebra and boundary collision counts on finite integer step examples with hierarchical leading coefficients; (iii) verify Fourier character polynomial identities, target membership and actual residue/step lift whenever a finite orbit point is tested. The extremely large constants allowed by the analytic hierarchy mean small finite controls need not realize a numerical near-saturation at this budget; the all-size theorem rests on the proved analytic torus limit and collision counting. Native controls are reproducibility checks of those exact mechanisms, not an empirical substitute.

We make no claim about the exact capacity curve below C_*, non-singleton kernels, or full higher-dimensional ellipse palettes. The theorem explains why the earlier exact-modulus and sequential-gcd strategy obstructions were genuine but not global: here the tuple spacing factors arise compatibly from interpolation, while ordinary sum uniqueness uses bounded low-digit carries and near-boundary collision loss rather than isolating each variable by a full modulus of size m.
