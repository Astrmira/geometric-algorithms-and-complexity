# Continuous iid physical lower throughout the singleton critical-aspect region

## Theorem

For every fixed integer d≥2 and C>0, define x∈(0,1/2] by
  x^d=C(1−x) if 0<C≤2^(1−d), and x=1/2 otherwise.
For the singleton open-interval guard model, the iid critical-aspect inferior envelope satisfies
  Γ_d^−(C) ≥ x^d.                                   (1)
Moreover this lower is attained asymptotically by common iid laws whose ratios of minimum site gaps between all labels remain bounded independently of the site count k (the bound may depend on the fixed approximation parameters; their limits are taken after k→∞). This is a genuine common-law geometric result. Every label individually has site-gap aspect at most C k^(d−1), and all selected full Minkowski intervals are actual disjoint *open* guard sums.

The earlier all-arity saturation theorem (T15975, exact C=2^(1−d)) uses one narrow guard followed by one broad gap. It does not directly allow a nonintegral average number of broad gaps per chosen narrow guard. The present two-level code removes that obstacle: a finite phase carry code makes all phase-sum combinations distinguishable modulo a fixed modulus, while the previous physical block code works at arbitrary block length. CRT then allows every phase offset to be chosen near the appropriate nonuniform broad-gap subdivision position without affecting either modular separation.

For C≥2^(1−d) the result is already exact saturation, so we prove the interior lower. It is not a claim that (1) is the unrestricted iid optimum; the heterogeneous full capacity is strictly larger for every positive subcritical C, and the precise iid curve remains partly open.

## 1. Finite phase code: any fixed d labels almost tile a cyclic group

Fix a finite label count r≥d and an accuracy ε>0. Set t=d−1. Choose distinct positive integer nodes ℓ_i=i for i=1,...,r. The d×r integer matrix
  W_(h,i)=ℓ_i^h, 0≤h<d
has every d-column minor nonzero. Choose a common positive multiple D of their absolute determinants. For a sufficiently large prime s coprime to D put B=s^d and
  b_i=Σ_(h=0)^(d−1) D^(d−1−h)W_(h,i)s^h mod B.
Give phase h=0,...,s−1 of label i the residue h b_i mod B. We claim that for every d-subset J of labels at least (1−ε)s^d distinct phase tuples have pairwise distinct residue sums in Z_B when s is sufficiently large.

Proof. A collision gives Δ∈Z^d with |Δ_i|≤s−1 and
  Σ_(h=0)^(d−1) D^(d−1−h)v_h s^h≡0 mod s^d,
  v_h=Σ_(i∈J) W_(h,i)Δ_i.
Define integer carries q_(−1)=0 and q_h=(v_h+D q_(h−1))/s for h=0,...,d−1. Their integrality follows inductively by reducing the remaining base-s congruence and canceling D, a unit mod s, precisely as in T15975. Since the finite columns W imply |v_h|≤c s, all carries are bounded independently of s (e.g. |q_h|≤2c for s≥2D). Reduce the carry relations mod s:
  W_J Δ ≡ (0,−D q_0,...,−D q_(d−2)) mod s.
W_J is invertible mod s, and its determinant divides D. Thus the actual integral vector e=W_J^(-1)(0,−D q_0,...,−D q_(d−2)) is bounded independently of s, and
  Δ=e+s n
for n∈Z^d. For large s, each coordinate n lies in {−1,0,1}. There are only a fixed finite number of possible Δ vectors (finite carries and n). If n=0, all Δ_i are bounded, so all v_h are bounded independent of s. The integer carry recursion forces q_0=0, then each q_h=0 in succession for sufficiently large s. Thus e=0 and Δ=0. For every nonzero collision vector at least one coordinate satisfies |Δ_i|≥s−c' with fixed c'; the number of index pairs giving that difference is ≤c' s^(d−1). Summing over the fixed number of difference vectors gives O(s^(d−1)) colliding unordered pairs. Deleting one endpoint of each collision retains s^d−O(s^(d−1)) tuples with distinct residue sums. All constants are uniform over the finitely many J. This proves the claim.

The phase modulus B and all phase residues are fixed after choosing s and before the much larger block prime m is chosen. We will use this proof with s growing only after the k-limit; no joint equidistribution assumption for two growing moduli is involved.

## 2. Retrieve the common physical block code and its spacing integers

For the same r,d, choose the hierarchical constants and interpolation congruences of T15975 with arbitrary small fixed hierarchy tolerance. We recall only the properties actually needed here, all proved there. There are positive constants c_i, positive integer tuple moduli P_J, and label integers
  A_i=lcm{P_J:J contains i}.
For any large block prime m, with M=m^t, there are integer block steps U_i(m) such that:
  U_i∈A_i Z,  U_i/M→c_i;
  for every d-label tuple J at least (1−ε)m^d index tuples in {0,...,m−1}^d have distinct ordinary sums Σ u_i U_i.
The construction ensures for largest label j of each J, P_J≈c_j in relative terms and Σ_(i<j)c_i≪c_j. More precisely for any desired small γ>0 we can choose its hierarchy so that
  δ_i=(1−γ)c_i>0,      Σ_(i∈J)δ_i<P_J.             (2)
This strict open-window margin is exactly the one used in its physical transfer. All c_i,δ_i,P_J,A_i are fixed independently of m and therefore k.

We choose the phase prime s from §1 **after** fixing these constants, requiring in addition gcd(s,A_i)=1 for each label. This excludes only finitely many primes and does not restrict the arbitrarily large phase size needed for §1. Consequently gcd(B,A_i)=1. We choose the block prime m after fixing s, excluding all the finitely many inadmissible block-code primes (and s if desired).

## 3. Arbitrary real average broad-gap budget via independent phase positions

Let 0<C<2^(1−d), and fix any q∈(0,x) where x is the root in the theorem. Thus b=(1−q)/q>1 and
  q^d/(1−q)=1/[b(1+b)^(d−1)] < C.                 (3)
Choose small fixed γ>0 and a padding tolerance ζ>0 such that the strict gap in (3) persists after dividing by (1−γ) and after taking P_s/s sufficiently close to b below. Set P_s=ceil(b s), an integer at least s, and distribute P_s into s positive integers p_0,...,p_(s−1), as evenly as possible. Each p_h is at most ceil(b)+1, and P_s/s→b. We require s sufficiently large that
  s^d/[P_s(s+P_s)^t(1−γ)] < C.                       (4)
Indeed the ratio tends to the expression in (3) divided by (1−γ); the ceiling P_s actually only decreases the fraction. Such γ and s are compatible with the independent code accuracy and prime exclusions.

For label i define its full block step
  T_i=B U_i(m) = s^d U_i(m).
Then T_i≈s^d m^t c_i, and T_i is an integer multiple of both B and A_i. For each phase h with 0≤h≤s define a desired real position in one block,
  y*_(i,h)=T_i (Σ_(a<h)p_a)/P_s.
The endpoints are y*_(i,0)=0 and y*_(i,s)=T_i. Take actual positions y_(i,0)=0 and y_(i,s)=T_i. For every interior phase 1≤h<s pick an integer y_(i,h) satisfying
  y_(i,h)∈A_i Z,
  y_(i,h)≡h b_i mod B,
  |y_(i,h)−y*_(i,h)|≤A_i B/2.                      (5)
This is possible because gcd(A_i,B)=1, so the two congruences define one residue class modulo A_i B; a nearest integer in that arithmetic progression has the stated distance. The endpoints satisfy the necessary phase residues since phase s is not a selected phase and phase 0 is residue zero. No congruence is imposed on the unselected endpoint h=s except its being T_i.

All parameters s,B,A_i,P_s,p_h,γ are fixed before m→∞. Each desired increment is T_i p_h/P_s→∞, whereas the errors in (5) are bounded by fixed constants. Therefore the actual y_(i,h) are strictly increasing for all large m, and
  y_(i,h+1)−y_(i,h)=T_i p_h/P_s+O(A_i B).
In each phase place a narrow guard of length δ_i at y_(i,h). Subdivide its following real gap to y_(i,h+1) uniformly into p_h gaps of length
  g_(i,h)=[y_(i,h+1)−y_(i,h)−δ_i]/p_h.
These gaps are eventually all strictly larger than δ_i by the growing increments, and uniformly
  g_(i,h) = T_i/P_s+O(A_i B+δ_i).
Every subdivision is an actual site; no other site lies inside the narrow guard. One cycle from 0 to T_i thus contains exactly s narrow guards and P_s broad gaps, all strictly positive. Consecutive cycles share only their boundary site.

Concatenate m copies of this whole cycle, obtaining exactly m(s+P_s)+1 sites and m s designated narrow guards. To meet the integer k-site budget, select a prime m in
  [(1−2ζ)(k−1)/(s+P_s),(1−ζ)(k−1)/(s+P_s)]
for each large k, possible by the prime number theorem for fixed relative intervals. All fixed dependencies and the phase prime s remain fixed at this stage. Append any residual sites at gap δ_i after the final block boundary; they cannot change selected guards. Actual minimum gap is δ_i. The maximum broad gap divided by it is
  [T_i/P_s+O(1)]/δ_i
     = [1+o(1)] s^d m^t/[P_s(1−γ)]
     ≤ [s^d/(P_s(s+P_s)^t(1−γ))+o(1)] k^t.
By (4), for all sufficiently large k it is ≤C k^t. This proves the literal aspect bound of every physical motif, even with integer subdivision counts and appended real sites.

## 4. The two codes are orthogonal and every retained window is physical

The selected narrow guards of label i start at u_i T_i+y_(i,h_i), with block index u_i∈{0,...,m−1} and phase h_i∈{0,...,s−1}. Fix any d distinct labels J. Choose at least (1−ε)s^d phase tuples giving distinct sums mod B as in §1. Independently choose at least (1−ε)m^d block tuples giving distinct ordinary sums Σ u_i U_i as in §2.

For any pair of combined tuples from these retained sets, equality of their full ordinary starts implies their phase sums are congruent mod B: all T_i vanish mod B and y_(i,h_i) reduce to h_i b_i. Distinct retained phases are impossible by their modular injectivity, so the actual phase tuples coincide, including every real correction from (5). Subtracting their identical offsets and dividing by B reduces equality to equality of the block sums Σ u_i U_i, forcing the identical block tuples. Thus all at least (1−ε)^2 (s m)^d retained ordinary sums are distinct.

Moreover each T_i is divisible by A_i, each y_(i,h_i) is divisible by A_i, and each A_i for i∈J is divisible by the shared P_J. Therefore the distinct starts are separated by at least P_J on the real line, not merely on one cyclic group. Every full Minkowski interval has actual total width Σ_(i∈J)δ_i<P_J by (2). Their open interiors are strictly disjoint, with in fact a positive margin. All chosen local intervals are real singleton guards belonging to the exact k-site motif; no fake phases, nonphysical output labels, or negative site gaps enter the argument.

## 5. Common iid law and order of limits

Draw labels uniformly and independently among the r fixed motifs. The probability that their d labels are all distinct is (r)_d/r^d. Every tuple on this event has the pack from §4. The identical law is used by all axes; no phase offset, broad-gap count, spacing modulus, or block code changes after seeing the drawn labels.

For k→∞ (all r,s,b,p_h,γ,ζ,ε and hierarchical constants fixed), m/k≥(1−2ζ)/(s+P_s)+o(1). Thus
  Γ_d^−(C) ≥ [(r)_d/r^d](1−ε)^2 [(1−2ζ)s/(s+P_s)]^d.
Let the freely chosen finite r grow, the error ε tend to zero, ζ tend to zero, and s grow enough that P_s/s→b, always taking the k-limit first for each choice. The block code supplies the requisite hierarchy for every finite such r,ε,γ; the phase prime can then be taken arbitrarily large after all finite constants are fixed. The strict aspect inequality (3)–(4) is retained throughout. We conclude Γ_d^−(C)≥q^d. Let q↑x to prove (1), with the cap C fixed, not enlarged.

At each fixed approximation stage the minimum gaps δ_i are constants in k, so their maximum/minimum ratio is finite and independent of k, although it may be enormous. For a single sequence k→∞ attaining the lower x^d, a diagonal choice of approximations can be made arbitrarily slowly, ensuring this ratio is o(k^t) (or more strongly ≤any prescribed diverging function). Thus the same lower holds for the moderate-spread common-law class. The width scale within each finite code need not be similar or bounded by a universal constant across distinct approximation stages.

## 6. Scope and exact controls

The proof uses the full previous T15975 physical block theorem and the elementary phase carry code of §1. The new CRT phase positions (5) allow nonintegral average p while preserving every tuple-specific common spacing factor and exact modular phase distinctions. This is not interpolation of empirical integer-subdivision curves.

The independent native controls check literal carry identities and modular near-uniqueness on small prime phase banks, plus exact rational actual stocks with prescribed CRT phase positions, every broad subdivision and true window separation on mixed-label banks. Artificial finite constants and small simplified block codes may be used solely to test the new composition identities; the all-k existence and full large-label coverage are analytic consequences above and of the already independently verified T15975 theorem.

This result is scoped to singleton true interval guards. It does not close positive C iid interior in all arities or general kernels, and makes no external novelty claim.
