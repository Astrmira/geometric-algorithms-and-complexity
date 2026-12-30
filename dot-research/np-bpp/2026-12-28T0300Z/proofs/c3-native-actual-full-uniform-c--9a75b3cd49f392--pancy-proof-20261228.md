# Full-uniform cyclic shifts: fixed-base asymptotic legal gap collapse via harmonic character discrepancy

2026-12-28. Stronger but carefully limited complement to earlier deliberate small-jitter gap-collapse distribution. Here actual cyclic prime-lift incidence shifts are independently UNIFORM over all p residues; for any FIXED base (number of actual incidence types m=3n fixed), with probability→1 as p→∞ a nonzero character multiplier k simultaneously moves all actual shift phases close to desired three interval slots, yielding actual LEGAL material word with parity defect fraction→0. Elementary Fourier tent-product discrepancy proof with exact normalization and tail. Compatible with exact kernel retention/girth doubling w.h.p for fixed base, so exact NO remains NO but uniform cyclic lifts in fixed-base large-p limit lose fixedgap. Explicit dimension dependence requires p superexponential in growing m² for this bound, NOT polynomial blowup in growing base. No claim independent uniform FULL PERMUTATIONS fail, no general reduction impossibility, no loggirth guarantee in this asymptotic size scaling. Fixed actual uniform p1009 N6 control modest legal ratio improvement (0.284 vs base1/3), honest asymptotic theorem not numerically sharp at that size. Credit prior C3 interval legal word and prime cyclic Fourier rank; harmonic Fourier/Schwartz-Zippel standard, new application to uniform cyclic cover and exact dimension scope.

## 1. Actual setup and sufficient character-phase alignment

Fixed connected proper native base n rows/materials, each degree3; actual incidences m=3n. Base binary A. For odd prime p>3, cyclic lift size N=np with each true incidence e independent uniform shift σ_e∈Z_p. Actual lifted rows indexed i∈Z_p at each base row; slot e=(r,c) reads material fiber c at i+σ_e. All actual degrees preserved, native physical row labels. This is full-uniform CYCLIC shift distribution, NOT independent uniform permutation of p labels per incidence. For every base row choose any deterministic ordering k_e=0,1,2 of its three actual slots; desired continuous center θ_e=k_e/3 mod1. Let q=floor(p/3), h=p−3q∈{1,2}.

For any nonzero character multiplier k∈Z_p, define actual material selection on EVERY material fiber:
     x_{c,i}=1 iff k i mod p ∈ I={0,...,q−1}.
Multiplication k is bijective because p prime, so actual legal W=n q≤N/3. Row coordinate t=k i, likewise bijective within row fiber. Slot e selected iff t+kσ_e∈I. If circular distance between kσ_e/p and θ_e is <δ (real circle unit period), its actual integer effective shift kσ_e modp differs from target k_e q by some integer jitter t_e (mod p) with |t_e|≤δ p+2 (rounding of k_e p/3 to k_e floor(p/3) at most4/3). Desired ideal shifts 0,q,2q give pairwise disjoint selected intervals I,I−q,I−2q, cover all but h actual row indices. Changing shift by t changes membership at ≤2|t| actual indices (single-step endpoint argument). Thus true even-row count in each physical row fiber ≤h+2Σ_{its3slots}|t_e| ≤2+6 δ p+12. Summing real native rows gives
     D(x)/N ≤ 6 δ + 14/p.                                  (1)
All true parity failures, not expected defect or arbitrary rounding of LP. No assumption exact-one anywhere except ideal tiling; actual overlaps conservatively counted. Hence if ONE nonzero k aligns all m actual incidence phases, legal gap collapses as δ→0. We will prove existence with high probability for full uniform cyclic σ, fixed m.

## 2. Exact finite-dimensional harmonic discrepancy bound

Let δ∈(0,1/6) and positive integer T<p. View σ as uniformly random vector of m independent residues in F_p^m. For any nonzero integer vector h=(h_1,...,h_m) with max |h_e|≤T, it is not zero mod p. Thus h·σ ≡0 modp probability exactly1/p. Union bound gives event
     E(T): no such nonzero bounded h with h·σ=0 mod p
of probability ≥1−(((2T+1)^m−1)/p). This is simple independent full uniform residues, no independence assumed among different character multipliers k. 

Define on real circle ℝ/ℤ the continuous nonnegative tent
     f_δ(t)=max(1−dist(t,0)/δ,0).
For δ≤1/2 this supported on radius δ. Its exact Fourier coefficients in convention
   f(t)=Σ_{h∈Z} ^h f(h) exp(2π i h t),   ^h f(h)=∫_0^1 f(t) exp(−2π i h t) dt
are
     ^h f_δ(h)=δ (sin(πδ h)/(πδ h))², with h=0 valueδ.
Proof convolution: normalized indicator of centered interval lengthδ, convolve two copies of its unnormalized indicator and divide by δ, yielding triangle f_δ; Fourier of centered indicator is sin(πhδ)/(πh) (h0 δ), product /δ gives expression. All coefficients nonnegative and decay O(1/(δh²)), absolutely summable. Fourier series equals continuous tent (e.g. convolution/absolute Fourier uniqueness), and at t=0 value1 hence Σ_h |^h f_δ(h)|=1 exactly. Tail for |h|>T,
     Σ_{|h|>T} |^h f_δ(h)| ≤ 2/(π² δ) Σ_{h>T} 1/h² ≤ 2/(π² δ T).   (2)
Translation by desired θ_e multiplies coeff by exp(−2π i h θ_e), same abs/tail, constant unchanged δ.

Product bump on m-dimensional torus
     F(x_1,...,x_m)=Π_{e=1}^m f_δ(x_e−θ_e).
Nonnegative, strictly positive iff every circular coordinate distance to θ_e<δ. Fourier expansion tensor product, absolutely summable and total absolute coefficient sum1; constant coefficient δ^m. Absolute sum outside box max |h_e|≤T bounded by union bound choosing a coordinate with |h_e|>T, product ℓ1 norms of other coordinates1:
     Σ_{||h||∞>T} |^h F(h)| ≤ 2m/(π² δ T).                (3)
Exact line average over k∈Z_p (include k0):
     (1/p) Σ_{k=0}^{p−1} F(kσ/p)
         = Σ_{h∈Z^m : h·σ≡0 (modp)} ^h F(h).               (4)
Because absolute convergence permits interchange and average of each cyclic character exp(2π i k h·σ/p) exactly1 if exponent sum0 modp and0 else. No unproved equidistribution approximation. On E(T), all contributing nonzero frequencies outside bounded box, so real nonnegative average at least
     δ^m − 2 m/(π² δ T).
If T δ^{m+1}>2m/π², this strictly positive. Hence some k has F(kσ/p)>0 and every actual incidence gain near desired center. It cannot be k=0: every actual base row supplies incidences with centers 1/3 and2/3, δ<1/6, and zero point outside those tents, so F(0)=0. Thus k nonzero, inverse exists mod prime p, valid physical interval word §1. This is a deterministic existence statement on verified event E(T), not independence assumption about sample line points or character search. If desired enumerate all p−1 possible multipliers and directly compute true legal row defects, polynomial in actual lift size (fixed base or even growing p count).

## 3. Fixed-base asymptotic, exact dimension dependence and rank/girth co-events

Choose
     T = floor(p^{1/(2m)}),
     δ = p^{−1/(4m(m+1))}.
For any FIXED m and sufficiently large p, δ<1/6, T≥1 and T<p. Probability E(T) failure ≤(2T+1)^m/p ≤3^m / sqrt(p). Also
     T δ^{m+1} ≥ (1/2) p^{1/(2m)} p^{−1/(4m)} = (1/2)p^{1/(4m)}
for large p, which exceeds 2m/π². Thus high probability existence and by (1)
      min LEGAL actual D/N ≤ 6 p^{−1/(4m(m+1))} + 14/p →0
as prime p→∞ with m fixed. All actual words constructed true legal W=n q, not odd target. This is stronger than previous deliberately jittered distribution in THIS asymptotic regime: full uniform CYCLIC shifts need not preserve fixed positive gap when base fixed and lift size growing. If m also grows, need explicit conditions (3^m/sqrt p	o0), (p^{1/(4m)}≫m), and (log p/(m(m+1))	o∞) for δ→0. In particular sufficient log p≫m² (superexponential in base size). Does NOT give vanishing δ for polynomial p in growing n. No claim about relevant RAL polynomial blowup from this theorem. If base fixed and exact NO/fixedgap (e.g. nontrivial N6), this is actual failure of cyclic uniform distribution asymptotically, not original iid uniform permutations. 

Compatibility with original rank/girth: fixed base square support perfect matching and g0 fixed. Prior prime rank proof gives rank failure ≤n/ord_p2; ord_p2→∞ as prime p→∞ (for bounded order only finitely many primes divide finite product ∏(2^j−1)). Thus with probability→1 full parity kernel base-fiberconstant. Prior voltage union for all NB closed walks length<2g0 nonneutral gives failure O(n2^{2g0}/p)→0, actual girth≥2g0 and connected (nonzero base simple cycle gain). Event E(T) high prob simultaneously by union bound, no independence needed. Hence actual connected rank-preserving true exact NO lifts of base exact NO, girth at least doubled, legal gap tends0. Starting FIXED base does NOT give log(final N) girth from doubled fixed value; even if actual base small short cycles cannot infer final loggirth. Growing base with log p≫m² also doesn't ensure inherited g0~log final N. Do not claim target RAL promise broken for full uniform shifts at polynomial blowup from highgirth base (our previous small-jitter obstruction did give separate polynomial-size gap collapse for its own deliberately nonuniform distribution). 

## 4. Fixed actual uniform-cyclic finite diagnostic, honest modest effect

Use same N6 true native cyclic base rows {i,i+1,i+3 mod6}, rank6 and base legal Dmin2/6 proven by exhaustive22 legal words in previous jitter note. Predeclared one uniform p1009 shift generator (fixed pseudorandom seed 0x1237ab5d, rejection sampling residues; finite deterministic replay only), cap20 verified rank and girth-doubling accept as earlier; first actual sample accepted, no retune. Actual ord2=504, N6054, rank6054, kernel0, connected, true incidence girth8, exact NO. Shift table in accompanying output. Independently scan ALL1008 nonzero character multipliers k for the true same-interval legal word on actual rows (q=336), select least actual D (not search for new base/seed or different parameters). Best k157, actual W2016≤legal2018, true physical row counts [n0,n1,n2,n3]=[863,4334,857,0], D1720, ratio0.28410968 (<base1/3 but modest). Re-evaluate every one of6054 original lifted physical rows using actual material fiber indices, not only abstract expected coordinate distances. This is an upper bound on legal minimum; no global minimization across all words. Finite p1009 is FAR below scales where m=18 discrepancy bound yields useful vanishing δ, so this is honest near-word illustration, not claimed validation of asymptotic rate or strong gap collapse at small polynomial lift. The proof above exact asymptotic. 

## 5. Scope
Full-uniform CYCLIC (one translation per base incidence), fixed-base p→∞ harmonic discrepancy yields explicit legal interval witness with true small D while exact rank/NO can persist. Explicit dependence on actual number of base types m prohibits claiming polynomial-size gap failure for growing NP inputs from this bound. Small-jitter prior counter stronger in polynomial blowup but different distribution. Original iid full permutation lift entropy proof not touched. No generic loggirth/fixedgap source reduction or NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP.
