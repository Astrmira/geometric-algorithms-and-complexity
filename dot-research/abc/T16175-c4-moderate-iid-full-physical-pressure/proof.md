# Tuple-reserved arithmetic codes realize the complete moderate-spread iid scalar pressure

## 1. Main theorem and precise scope

For the singleton kernel (actual consecutive open guards between sites), fix integer d≥2 and 0<C<C_*=2^(1−d). Consider common iid k-site motif laws with individual aspect ≤C k^(d−1), and with moderately spread minimum-gap scales: for some B_k=o(k^(d−1)), the ratio of the largest to smallest minimum gap among d iid draws is ≤B_k with probability tending to one. Define the variational pressure from the previous packet
  M_d(C)=max_(ν on [0,1/2]) E_(Q_i iid ν) min{∏ Q_i, C(1−min_i Q_i)}.      (1)

**Theorem.** The superior and inferior asymptotic physical iid packing envelopes in this moderately-spread class both equal M_d(C), in every fixed arity d≥2. More precisely, every finitely supported ν can be approximated arbitrarily accurately from below by actual common iid laws satisfying the same exact aspect constant C, whose individual minimum-gap ratios are bounded independently of k at each fixed approximation stage. A slow diagonal attains the optimum M_d(C) while its ratio grows less than any prescribed diverging function of k.

The upper inequality is the preceding scalar-pressure reduction. The new result is its complete physical realization, using independently reserved tuple-specific cyclic moduli. The earlier two-layer common-phase code obtained the homogeneous lower x^d, but could not vary the density budget across labels. Here every d-label tuple has its own prime modulus B_J and its own mixed-radix phase code; all those independently prescribed phase residues are realized simultaneously in a finite common law via CRT. There is no selection of sites or phase codes after seeing a tuple.

Consequently the previously proved nonconstant optimizers of M_d(C) for d≥4 (in particular sufficiently close to saturation) imply genuine physical iid symmetry-breaking of the density-budget ansatz *within the moderate-spread class*. The variational formula is exact there, even if its numerical value for d≥3 is not yet explicit. This theorem does **not** claim that arbitrary extreme scale hierarchies outside moderation cannot do better. For C≥C_* exact saturation is already proved for all iid laws.

All windows below are real open sum intervals, with strictly positive gaps and literal site-count budget. No cyclic-only point model is substituted for the physical packing.

## 2. Reserve a different prime for every label tuple

Fix a finite r≥d labels, with target densities q_i∈[0,1/2], ordered in nonincreasing order q_1≥...≥q_r. We will choose minimum-gap scales in strictly increasing label hierarchy, so for every d-subset J the largest label i=max J has the minimum target density of that tuple. This is a fixed ordering of the law, not a choice based on actual random draws.

Fix a small tolerance 0<ζ<1/4. Choose a large integer L (the eventual total number of gaps in each physical block). Set
  s_i=max{1,floor(L q_i)},   p_i=L−s_i.
For L≥2 these satisfy 1≤s_i≤L/2 and p_i≥s_i, and s_i/L→q_i, p_i/L→1−q_i as L→∞. Distribute the p_i broad gaps into s_i positive integer counts p_(i,h), 0≤h<s_i, e.g. as equally as possible. The values are fixed when L is fixed; if q_i=0, the single chosen narrow phase simply has p_i large.

Use the scaled Vandermonde low matrix V from T15975 with t=d−1:
  V_(h,i)=σ_i ℓ_i^h, 0≤h<t,
where nodes ℓ_i=i and positive integer scalings σ_i ensure the conditional low-column relations for every tuple. All these constants depend only on finite r,d and are fixed before L. Let D and L_den be its common determinant/denominator multiples. Let S_small be the finite set of small primes used in that theorem (§2.1 there), containing all primes dividing σ_i, unscaled Vandermonde determinants, and all primes up to the maximum finite subset count required in its later residue avoidance. We can enlarge this finite set to contain every prime factor of any nonzero Lagrange evaluation numerator or denominator for the fixed nodes, and all primes ≤binom(r,d)+1, without changing that theorem's proof; the p-adic valuation gaps are chosen for every prime of that enlarged set.

For each d-label set J with largest label i, reserve a different prime B_J in the interval
  [(1−2ζ) C p_i L^t, (1−ζ) C p_i L^t].               (2)
The intervals have fixed relative width and grow at least as constants times L^d (because p_i≥L/2). By the prime number theorem, for sufficiently large L each interval contains more primes than the total finite number of J plus all the primes in S_small. We can therefore choose all B_J pairwise distinct, outside S_small and the finite exceptional factors already fixed. No shrinking-prime-gap assertion is used.

Set a per-label positive integer or real scale number
  B_i^max=max_{J:max J=i} B_J
when the set is nonempty. For the initial labels i<d, which never serve as a largest label, simply set B_i^max=(1−ζ) C p_i L^t (a positive real scale parameter; integrality is unnecessary). In all cases
  B_i^max ≤ (1−ζ) C p_i L^t.                       (3)
The lower bound in (2) will control realized phase count from below; the upper bound in (3) gives the exact physical aspect budget.

## 3. Reserved-prime interpolation lemma

We need a modification of the common physical block code's interpolation step. We state it explicitly to isolate the only new arithmetic issue.

**Lemma.** With the nodes and low matrix fixed above and with these distinct reserved primes, the T15975 construction of hierarchical integers z_i and common polynomial congruences can be performed so that its residual moduli
  P'_J=σ_k[z_k−p_J(ℓ_k)], J=I∪{k}, |I|=t, k=max J,        (4)
where p_J interpolates z_i at the smaller nodes i∈I with degree<t, satisfy
  v_(B_J)(P'_J)=1,  v_(B_H)(P'_J)=0 for every H≠J.        (5)
Its other properties are unchanged: each p_J is an integer coefficient polynomial; the moduli P'_J are positive and can be as close to c_k=σ_k z_k as desired relatively; the hierarchy Σ_(i<k)c_i/c_k can be arbitrarily strong; and one integral polynomial f of degree<t satisfies f≡p_J coefficientwise modulo P'_J for all J. Hence the same torus approximation and conditional carry code of T15975 produce for every sufficiently large admissible block prime m steps U_i with
  U_i∈A_i^block Z,   A_i^block=lcm{P'_J:i∈J},
  U_i/m^t→c_i,
and each d-label tuple has at least (1−ε)m^d distinct ordinary block starts Σ u_i U_i, 0≤u_i<m, for arbitrary fixed ε>0.

Proof of the modification. Write the rational linear functional
  R_J(z)=z_k−p_J(ℓ_k)                              (6)
on all r coordinates z. Its support is exactly the index set J: the largest-coordinate coefficient is 1, and each smaller coefficient is the negative of a nonzero Lagrange interpolation evaluation at a distinct node. Reserved primes are outside all numerator and denominator factors of these coefficients, so modulo any B_H the support of R_J remains exactly J. Distinct J give nonproportional linear forms over that field (their supports differ).

For one reserved prime B_J, choose an r-coordinate vector modulo B_J in the hyperplane R_J=0 but outside every other hyperplane R_H=0, H≠J. This is possible because each other form restricts nontrivially to that hyperplane: number of forbidden points per other hyperplane ≤B_J^(r−2), whereas the hyperplane contains B_J^(r−1) points, and B_J>#other forms. For r=d there is only one form and no avoidance is needed. Now lift the chosen vector modulo B_J² so that
  R_J(z)≡B_J mod B_J²;   R_H(z) is a unit mod B_J for H≠J.
The rational coefficients here are interpreted modulo the prime powers via their invertible denominators. Take any lift, and adjust the largest-index coordinate k by a multiple of B_J; its coefficient in R_J is exactly one, so the wanted residual is always realized. The modulo-B_J restrictions of every other form are preserved. Because σ_k is a unit at B_J, these constraints exactly imply (5) for (4).

Do this separately for every B_J. Since these primes are pairwise distinct, we obtain one fixed list of permitted residues for each z_i modulo the product of all B_J². This is a fixed finite CRT requirement before sequentially choosing the actual z_i. It is compatible with their small-prime exact valuation requirements of T15975, on disjoint prime sets.

We spell out that no original compatibility step is lost. In T15975 one chooses the small-prime exact valuations of z_i strictly decreasing in the index with sufficiently large gaps. These ensure L_den divides z_i, so each p_J is integral, and every small prime's contribution to shared gcds of the residual moduli is compatible because the coefficients of p_J vanish modulo the relevant prime powers. These are unchanged, on the enlarged fixed S_small. At step k, after choosing all previous z_i, the interpolation values p_I(ℓ_k) over t-subsets of earlier labels are distinct by choosing the earlier hierarchy to dominate every nonzero rational difference linear form (a coordinate in just one subset has nonzero coefficient). This is the original finite hierarchy condition and is compatible with arbitrary congruences. The next z_k must avoid, for every non-small prime dividing a previous residual modulus or a nonzero difference of the new interpolation values, all residues that would make a new residual vanish mod that prime. Exclude the reserved primes from this avoidance list: their fixed coordinate residues already guarantee that each divides exactly the designated residual with valuation one and never any other, regardless of the selection order. At nonreserved primes in the list, the exact same finite forbidden-residue argument of T15975 applies, since all such primes are larger than the bounded number of forbidden values. Combine these avoidance residues with the small-prime exact valuations and the reserved prime-square constraints on z_k by ordinary CRT. The resulting arithmetic progression is unbounded above, hence allows every desired positivity and hierarchy inequality. This proves inductively that any prime shared by distinct P'_J is a small prime, and the small-prime polynomial residues are compatible as in the original.

Consequently generalized CRT gives the same common polynomial f modulo every P'_J. The remaining torus proof of T15975 uses only this congruence target, A_i^block=lcm P'_J, and eventual block primes m coprime to fixed constants. We retained all its hypotheses. The conditional carry uniqueness proof requires the same fixed low matrix and sufficiently strong hierarchy so that the largest difference is small and its coefficient is nonzero. We can impose those hierarchy bounds in addition to any new finite geometric hierarchy inequality. Thus both U_i approximation and (1−ε)m^d distinct ordinary sums follow unchanged. The extra prime constraints do not require concurrent prime residual values; each B_J was chosen first and its own residual is allowed to be composite with valuation one at B_J. This completes the lemma.

## 4. The phase moduli, physical spacing, and arbitrary density capacities

After applying the lemma define
  P_J=P'_J/B_J ∈Z_(>0),   A_i^phase=lcm{P_J:i∈J}.
By (5), every P_J, and hence every A_i^phase, is coprime to every reserved prime B_H. Also U_i is divisible by P'_J=B_J P_J for every J containing i. In particular every U_i is divisible by A_i^phase and all reserved primes incident to it.

For a tuple J, order its labels by their fixed index, and give label i∈J a mixed radix residue multiplier
  R_(J,i)=∏_(l∈J,l<i)s_l.
Its phase digit h∈{0,...,s_i−1} then has desired residue h R_(J,i) mod B_J. The ordinary mixed-radix sums over all tuple phase choices run exactly once through the consecutive integers 0,...,∏_(i∈J)s_i−1. Thus among these phase tuples there is a subset of exactly
  Q_J=min{∏_(i∈J)s_i, B_J}                          (7)
with mutually distinct residue sums mod B_J. This is a complete explicit cardinality, not a near-injectivity conjecture about varying digit ranges. The different tuples have completely independent residue prescriptions; their compatibility follows from the pairwise distinct reserved primes and A_i^phase being coprime to all of them.

Choose a fixed 0<γ<ζ. Give label i actual narrow width
  δ_i=(1−γ)c_i/B_i^max.                             (8)
The hierarchy of c_i in the lemma can be made sufficiently strong, and P'_J/c_k sufficiently close to one, so for every J largest k
  Σ_(i∈J)δ_i < P_J= P'_J/B_J.                      (9)
To see it explicitly, δ_k≤(1−γ)c_k/B_J since B_k^max≥B_J. The other widths are positive fixed multiples of earlier c_i, and the B_J are fixed before choosing the hierarchy. Impose for every such tuple Σ_(i∈I)c_i/B_i^max < (γ/4)c_k/B_J, and P'_J/c_k>1−γ/4. Then the sum in (8) is at most [(1−γ)+(γ/4)]c_k/B_J<(1−γ/4)c_k/B_J<P_J. All these inequalities are finite lower bounds in the hierarchical choices, since interpolation values involve only prior c_i. They are compatible with all reserved-prime conditions by the lemma.

The coefficients B_i^max are allowed to be real for initial labels, but actual block step and phase position integrality are governed by the integer P_J, A_i^phase and B_J. Widths δ_i may be any positive real lengths; no rationality assumption on the given q or C is required.

## 5. Real phase placement by a single CRT per label phase

Fix all construction data above, now let m→∞ over admissible large block primes and use U_i(m) from the lemma. Put T_i=U_i. A single block in label i will have total length T_i, exactly s_i designated narrow guards, and p_i actual broad gaps. Its ideal phase starts are
  y*_(i,h)=T_i [Σ_(a<h)p_(i,a)]/p_i, 0≤h≤s_i.
Set the actual endpoints y_(i,0)=0 and y_(i,s_i)=T_i. For each interior phase h choose an integer y_(i,h) such that
  y_(i,h) ≡ 0 mod A_i^phase,
  y_(i,h) ≡ h R_(J,i) mod B_J for every J containing i.             (10)
All moduli in (10) are pairwise coprime, as proved above, so these are one simultaneous CRT residue class with fixed modulus
  H_i=A_i^phase ∏_{J:i∈J} B_J.
Choose its member nearest to y*_(i,h), within H_i/2. H_i and all p_(i,h) are fixed independently of m. The phase 0 endpoint satisfies (10) with h=0; the unselected boundary h=s_i need only equal T_i, which is divisible by all those moduli. Therefore for all sufficiently large m every actual increment is strictly positive and
  y_(i,h+1)−y_(i,h)=T_i p_(i,h)/p_i+O(H_i).
At phase start y_(i,h) place a genuine narrow interval of width δ_i, followed by the p_(i,h) equally subdivided broad gaps of length
  g_(i,h)=[y_(i,h+1)−y_(i,h)−δ_i]/p_(i,h).
These are eventually >δ_i, since T_i grows like m^t and all errors are fixed, and uniformly
  g_(i,h)=T_i/p_i+O(H_i+δ_i).
Every new subdivision location is a true site. The block contains s_i chosen narrow guards and p_i broad gaps, hence exactly L=s_i+p_i consecutive gaps and L+1 sites including both endpoints.

Concatenate m blocks of length T_i, sharing their consecutive block boundary site. The motif now has mL+1 sites, and its chosen narrow starts are
  u_i T_i+y_(i,h_i), 0≤u_i<m, 0≤h_i<s_i.             (11)
The widths are all δ_i. To realize every sufficiently large k, take a prime m in [(1−2ξ)(k−1)/L,(1−ξ)(k−1)/L] for a fixed small padding ξ>0, possible by the prime number theorem for a fixed relative interval; avoid the fixed finitely many forbidden block primes. All other construction data including L and all B_J remain fixed in this k-limit. Append any residual sites at gap δ_i. Every selected guard remains a consecutive real pair. Its true minimum gap is δ_i, with maximum gap ratio
  max gap/δ_i = [1+o(1)] m^t c_i/(p_i δ_i)
             = [1+o(1)] m^t B_i^max/[p_i(1−γ)].
Dividing by k^t and using (3) and m≤k/L gives
  aspect/k^t ≤ (1−ζ) C/(1−γ)+o(1) < C
for all sufficiently large k since γ<ζ. Hence the exact prescribed aspect constant is respected, not merely an enlarged asymptotic budget. All appendages and phase-specific gap counts are actual physical sites.

## 6. Simultaneous packing for each distinct-label tuple

Fix any J with d distinct labels. Choose the Q_J phase tuples of (7) with mutually distinct sums mod B_J, and independently choose the (1−ε)m^d block tuples from the lemma with distinct ordinary sums of U_i. For every product choice form the real full guard sum using (11).

If two such full starts coincide, reduce modulo B_J: all u_i T_i vanish mod B_J and the phase positions reduce to their prescribed independent mixed-radix residues by (10). Thus their retained phase tuples coincide. Subtracting the actual identical phase offsets then forces equal block tuples by ordinary block-code injectivity. We obtain at least (1−ε)m^d Q_J distinct real starts. All are multiples of P_J: T_i is a multiple of P'_J and every phase offset y_(i,h) is a multiple of A_i^phase, itself divisible by P_J. Thus distinct starts are at distance ≥P_J, and each full actual sum interval has width Σ_(i∈J)δ_i<P_J by (9). They are strictly disjoint real open intervals. The construction really packs the whole product of two independent retained choices, and never assumes that a bare count of residues equals a physical interval packing without checking widths.

After normalization by k^d, taking k→∞ with all finite data fixed yields at least
  (1−ε)(1−2ξ)^d Q_J/L^d
for each such tuple. By (2),(7) and largest-label ordering,
  Q_J/L^d
   =min(∏_(i∈J) s_i/L, B_J/L^d)
   ≥min(∏ s_i/L,(1−2ζ)C p_k/L)
   →min(∏ q_i,(1−2ζ)C(1−min q_i))
as L becomes arbitrarily large across fixed approximation stages. Letting ζ,ξ,ε→0 (with the k-limit taken first and all hierarchy parameters fixed at each stage) realizes the target kernel (1) to arbitrary accuracy for all the finitely many tuples simultaneously.

## 7. Common iid law and full pressure equality

Use the uniform iid law on the r preconstructed motifs. For each tuple of distinct labels we have the lower proved in §6. Repeated-label outcomes may contribute nothing; their probability is at most binom(d,2)/r by the elementary birthday bound. The true normalized capacity is bounded by 2^-d on all outcomes, and the target kernel in (1) is also bounded by 2^-d. Thus discarding repeated labels incurs at most 2^-d binom(d,2)/r in expected normalized target.

Any probability law on [0,1/2] can be weakly approximated by finite uniform multisets of values (repeat labels of the same density value as needed); the fixed d continuous kernel's iid expectation converges under this approximation. Arrange the labels in nonincreasing order of their q_i, choose r large, then all other finite data as above. The aspect constants never change: every motif obeys the original fixed C. We obtain normalized expected lower arbitrarily close to M_d(C). This is a single common iid law at each finite stage, not a mix of independently specialized axes; all tuple-specific choices are built into fixed residue constraints shared by each individual label.

For each fixed approximation stage δ_i from (8) is independent of k, so its max/min ratio over the finite law is finite. A diagonal sequence of increasingly accurate stages can be chosen slowly enough to grow this ratio arbitrarily slowly compared with k, while ensuring each stage's all-large-k capacity bound applies. More explicitly, choose successively stage n with target error ≤1/n, then a threshold K_n so every k≥K_n has its construction and the specified desired diverging ratio bound exceeds that finite stage ratio, increasing K_n if necessary. For k∈[K_n,K_(n+1)) use stage n. The ratio condition and normalized limit then hold together. This proves achievable inferior asymptotic coefficient M_d(C) within the moderate-spread class. The already proved upper gives equality.

Combining this theorem with the exact abstract symmetry-breaking examples and derivative results in the previous packet shows that heterogeneous density roles genuinely improve over every homogeneous point-mass density budget in d≥4 in the proved ranges, even using moderately spread physical iid laws. This is a statement comparing the exact moderate-pressure optimum to the homogeneous scalar ansatz: a physical law with a constant intrinsic narrow-density statistic is bounded by x^d by the earlier upper, and the new nonconstant-capacity construction beats that value. At each fixed stage the true broad gaps have g/(Aδ_i) bounded below by a positive constant for all sufficiently large k, because m/k stays in a fixed positive interval and g≈m^t c_i/p_i. Thus under the previous pressure reduction's threshold ε_k Aδ_i with ε_k→0, precisely the s_i m designated narrow guards and the appended minimum-gap padding are relatively narrow, eventually. Their capped count divided by k differs from q_i by O(ξ+1/L), uniformly over the finitely many labels, since the padding fraction is ≤2ξ+O(1/k). This verifies the intended intrinsic density law in the limiting stages rather than only a chosen subset of windows.

The unrestricted common-law geometry remains a distinct question: can laws with probability mass on scale ratios at least of order k^(d−1) exceed M_d(C)? Our earlier strict iid gap to heterogeneous F(C) holds even for them, but the present proof does not establish the scalar upper on that class.

## 8. Replay controls and dependencies

This proof uses the independently audited T15975 common block theorem, specifically its fixed low-column matrix, decreasing small-prime valuations, residual interpolation and torus criterion. Section 3 verifies that all of those hypotheses persist under the newly reserved prime-square congruences. The new finite mixed-radix phase code of §4, the simultaneous CRT of §5 and the all-label physical transfer of §§6–7 are proved directly. No external novelty claim.

The native control uses standard-library rational/integer arithmetic. Its primary checks:
- build the actual nonproportional interpolation residual forms of small r,d and distinct reserved primes; choose hyperplane vectors and lift modulo B_J², then construct strongly hierarchical integer z with exact small-prime valuation constraints and residual gcd compatibility;
- check (5) literally for every reserved prime against every residual, the integral interpolation coefficients, common polynomial CRT f, and that all phase A_i^phase are coprime to all reserved primes;
- build actual rational site banks with variable s_i and p_i, true phase positions satisfying all the simultaneous tuple-prescribed residues, all real broad subdivisions, shared P_J divisibility, and exact physical disjointness of retained mixed-radix phase/block combinations.
Finite block steps in the physical controls can be simple superincreasing multiples of A_i^block, to isolate replay of the new phase/CRT composition. The near-aspect-optimal asymptotic U_i are furnished by T15975 and the preserved lemma hypotheses. These controls do not replace the above proof or treat a finite artificial superincreasing bank as attaining the asymptotic optimum.
