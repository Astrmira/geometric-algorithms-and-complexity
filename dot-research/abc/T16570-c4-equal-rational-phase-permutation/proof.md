# Exact rational phase permutation for the overlapping support {0,3,5,7}

## Theorem

For the four-tap locality kernel S={0,3,5,7} with **all weights exactly 1/4**, and every fixed arity d≥2, the real common-iid lower envelope satisfies
  Γ⁻_(d,S)(C) ≥ sup_(ν on [0,3/7]) E min(∏ Q_i, C(1−(5/3)min_i Q_i)).
Here the physical aspect is at most C k^(d−1), all selected guard widths are the actual moving-average widths, and all packed full open sum intervals are strictly disjoint on the line. In particular its unrestricted small-C deficit coefficient has upper limsup ≤5/3. Combined with the preceding general morphology converse and the exact ρ(S)=3/5, the ordered high-arity deficit coefficient is exactly 5/3 (take k→∞, then C↓0, then d→∞). Also for d≥4 this **refutes the earlier periodic equal-run free-original-gap formula even for equal rational weights**: that formula is strictly >5/3 by the previous exact θ(S)=1/2 certificate. The generic irrational-weight theorem did not establish this rational case.

The proof uses a rank-deficient rational moving-average map, but its image contains a special permutation of a finite consecutive digit alphabet. A local ordinal drift, reset separately in each group, and reserved congruence P≡1 mod B repair true spacing without needing arbitrary phase controllability.

## 1. Exact local phase image

Repeat the period-seven gap word whose narrow residues are B={0,2,3,4,5}; broad residues 1,6 have free lengths a_j,b_j in period j. Select eligible guard starts at indices 7j+0,7j+2,7j+4. All four taps of each selected guard are narrow, hence its averaged width is exactly δ if narrow gaps equal δ. Denote the three actual averaged starts in period j by Y_(j,0),Y_(j,1),Y_(j,2). Put
  D_(j,0)=Y_(j,1)−Y_(j,0),
  D_(j,1)=Y_(j,2)−Y_(j,1),
  D_(j,2)=Y_(j+1,0)−Y_(j,2).
Expanding the quarter-weight moving average of actual site coordinates gives exactly
  4 D_(j,0)=a_j+b_j+a_(j+1)+5δ,
  4 D_(j,1)=b_j+a_(j+1)+6δ,
  4 D_(j,2)=b_j+a_(j+1)+b_(j+1)+9δ.              (1)
Each free variable coefficient in an averaged start is an integer multiple of 1/4, and origin coefficient one.

These equations have a convenient exact compatibility criterion. The necessary identities
  a_j=4(D_(j,0)−D_(j,1))+δ,
  b_(j+1)=4(D_(j,2)−D_(j,1))−3δ
give a real solution of (1) whenever
  D_(j,1)−D_(j−1,2)+D_(j−1,1)−D_(j+1,0)+D_(j+1,1)=δ        (2)
for all relevant j. Indeed substituting the expressions for b_j and a_(j+1) into the second equation of (1) reduces it to (2); the first and third then follow by subtraction. Origin can match the first start. For a finite group it suffices to construct such a bi-infinite reference sequence and restrict its free variables through all tapped tail periods. The references used here need not be physically positive; they certify membership in an affine image. The real final gaps will be strictly positive.

Fix m0 a positive multiple of four. Each group consists of m0 chosen periods and two full tail periods, so all taps of its 3m0 selected starts lie in the group. Let h=3j+a be the local ordinal from 0 to H0=3m0−1. The evenly spaced affine target δh belongs to the image with these narrow gaps: set all a_j=δ,b_j=−3δ formally. Then every D=δ in (1), and shift origin to set Y_(0,0)=0. This proves that the difference of any base vector of starts with δh belongs to the homogeneous broad-gap-and-origin image L.

The following four-period integer table gives a different exact target with δ=0:
     j=0:    5, 8,10
     j=1:    1, 3, 0
     j=2:    6, 9, 4
     j=3:    7, 2,11.
Extend with drift 12 every four periods, including negative j. Its consecutive difference triples are (3,2,−9),(2,−3,6),(3,−5,3),(−5,9,6), repeating. Direct substitution in (2) gives zero at each of the four j. Thus the broad-variable formulas above with δ=0 and suitable origin realize these exact starts. Over m0 periods this gives a permutation π of 0,...,3m0−1 because every four-period block uses each of its twelve consecutive integers exactly once. It belongs to L; any integer scalar multiple of π plus any common translation also belongs to L.

## 2. Bounded exact modular placement through the deficient rational map

Take an arbitrary positive integer modulus H, a base physical group with narrow length δ, broad length G, and arbitrary group origin. Write its start vector as Y⁰. Let π_global(h) be π(h) plus an integer group offset (a common translation). For any integer Q, choose homogeneous parameters t_1 for target Q π_global in L, from §1. Choose homogeneous parameters t_0 for Y⁰−δh, by subtracting the explicit affine δh reference. Set t=t_1−t_0 and reduce each parameter coordinate modulo 4H to [−2H,2H] (either endpoint tie is harmless). The change to the resulting vector L t caused by this reduction is in H Z^(3m0), because all matrix entries are multiples of 1/4. Therefore after the bounded parameter correction the actual starts Y have the exact form
  Y_h = Z_h+δh,   Z_h∈Z,   Z_h≡Q π_global(h) (mod H).         (3)
This is exact residue realization, not approximate irrational torus density. After G→∞ all resulting broad lengths are G+O(H)>δ and origin shift is bounded. Inter-group positive broad subdivisions reconnect shifted origins and endpoints exactly as in the earlier generic morphology construction. Absolute physical phase starts may use any representatives of the residue classes; no arbitrary target vector realization is claimed.

## 3. Global tuple-reserved phase code with local ordinal reset

We invoke the proved T15975 common block arithmetic theorem and its tuple-reserved modification (the preceding exact moderate pressure and generic-weight torus packets). We change one congruence as follows. For each distinct reserved prime B_J, largest label k of tuple J, instead of setting residual R_J(z)≡B_J mod B_J², set
  R_J(z)≡σ_k^(−1)B_J mod B_J².
Such a lift is possible by the same unit coefficient at z_k, and changes none of the other hyperplane avoidance conditions modulo B_J. Hence its P'_J=σ_k R_J(z) has valuation one at B_J and no other reserved prime divisor, and moreover
  P_J=P'_J/B_J ≡1 mod B_J.                         (4)
All original interpolation, small-prime generalized CRT, hierarchies and large-block uniqueness carry conditions are unchanged. As before A_i^phase=lcm_{J∋i}P_J is coprime to every reserved prime; U_i(m) is divisible by every incident P'_J and U_i(m)/m^(d−1)→c_i, with ≥(1−ε)m^d distinct ordinary block tuples for every J. These properties are those of the existing theorem, not a new unproved arithmetic claim.

Choose any finite family of positive target densities v_i<3/7, sorted nonincreasing. Choose m0 large fixed first. In each large fixed L-gap block, choose group counts so s_i selected starts satisfy s_i/L→v_i as L→∞. Each group has exactly 3m0 selected starts and 5(m0+2) narrow gaps; narrow overhead β=5(m0+2)/(3m0)→5/3. All groups plus at least one broad connector per group fit for sufficiently large m0 because v_i<3/7 strictly. The remaining positive integer broad subdivisions can be distributed arbitrarily amongst the outside connectors. Put N_i for the number of narrow gaps and p_i=L−N_i, the true count of broad gaps including all internal broad ones and connectors.

Fix a small γ>0, much less than 1/(100(H0+1)). This is fixed after m0, **before L→∞**. Reserve distinct primes B_J, with k=max J, in the fixed-relative interval
  [(1−3γ−γ/100) C p_k L^(d−1), (1−3γ) C p_k L^(d−1)].
The prime number theorem on fixed-relative intervals from the previous proof applies; no shrinking interval prime theorem is needed. Set B_i^max=max_{J:max J=i}B_J, or (1−3γ) C p_i L^(d−1) when that set is empty. Give label i narrow width
  δ_i=(1−γ)c_i/B_i^max.
Choose the already allowed relative interpolation errors and scale hierarchy so strong that, for every tuple J with largest label k, writing P=P_J and e=P−δ_k,
  (γ/2)P<e<2γP,
  Σ_(i<k,i∈J) δ_i (H0+2) < e/4.                     (5)
Indeed P'_J/c_k can be made within γ/100 of one, B_J/B_k^max within γ/50 of one, and every earlier c_i can be made arbitrarily small relative to c_k (all fixed B and H0 already chosen). Thus (5) follows directly. In particular Σ δ_i<P−3e/4 and e H0<P/20 by decreasing γ if necessary.

For each label, enumerate all its s_i selected phases group by group. Use π_global(h)=group number·3m0+π(h) so this is a permutation of the full label alphabet [0,s_i−1]. Hereafter h denotes the *local ordinal* in each group, never a global ordinal. For J let R_(J,i)=∏_(l∈J,l<i)s_l. Choose by CRT an integer Q_i congruent 0 mod A_i^phase and R_(J,i) mod every incident B_J. Use §2 independently on each group with modulus H_i=A_i^phase∏_(J∋i)B_J and this Q_i. Every physical selected phase start is exactly
  Y_(i,z)=Z_(i,z)+δ_i h_(i,z),
  Z_(i,z)≡0 mod A_i^phase,
  Z_(i,z)≡R_(J,i) π_global(z) mod B_J.               (6)
The integers Z are actual rounded-reference starts after bounded physical broad and origin corrections. Original minimum gap remains δ_i, all unselected and selected original gaps are real; each designated averaged guard has width δ_i. Choose base G_i=(U_i(m)−N_iδ_i)/p_i, make all bounded corrections, and reconnect groups using their prescribed positive number of broad subdivisions. Total block length is U_i(m), all broad lengths G_i+O(1), and exactly L original gaps. Repeating m blocks adds u U_i to each Y and Z, with no drift accumulation. Pad to k sites as in the earlier proved construction. Since B_i^max≤(1−3γ) C p_i L^(d−1), the aspect divided by k^(d−1) is at most (1−3γ)C/(1−γ)+o(1)<C. All parameters including H_i are fixed before the large-k limit.

## 4. Retained phase residue intervals and actual strict spacing

Fix distinct-label J, largest label k, reserved B=B_J, integer P=P_J (so P≡1 mod B). Let R=∏_(i∈J,i<k) s_i, and s=s_k. For each full tuple of phases z_i and blocks u_i use the auxiliary integer start
  W = Σ_(i∈J)(u_i U_i+Z_(i,z_i)) + P h_(k,z_k).      (7)
Its physical counterpart is W+D where
  D=−e h_(k,z_k)+Σ_(i<k,i∈J)δ_i h_(i,z_i),           (8)
and the actual full width is w=Σ δ_i<P−3e/4. Every W is divisible by P. Mod B, its phase representative is
  R π_global(z_k)+h_(k,z_k)+ Σ_(i<k)R_(J,i)π_global(z_i).
For a fixed highest phase z_k the lower sum runs exactly through 0,...,R−1 by mixed radix, even though the physical order of its digits is permuted. The raw residue integers for that highest phase fill exactly
  [R π_global(z_k)+h_(k,z_k), R(π_global(z_k)+1)−1+h_(k,z_k)].

For large L, R>2H0+4. Within each ideal block [R a,R(a+1)−1] of highest phase digit a=π_global(z_k), retain only integers
  [R a+H0+1,R(a+1)−2] ∩ [1,min(Rs,B)−2].
This entire interval lies in the corresponding actual shifted block, since 0≤h≤H0. Its residue integers are distinct in [1,B−2] and each specifies a unique phase tuple. The number Q_J of retained choices satisfies
  Q_J≥min(Rs,B)−(H0+3)s−2.
Thus the lost fraction after L^d normalization tends to zero, since H0 is fixed and s=O(L) while d≥2. Moreover any two such residue classes differing +1 or −1 modulo B must lie in the **same highest phase digit block**: consecutive ideal blocks have an omitted margin, and residues 0,B−1 are omitted so no modular wrap adjacency is possible. Therefore they have the same highest phase z_k and same local ordinal.

Now take all retained phase tuples times the ≥(1−ε)m^d distinct ordinary block tuples of the earlier arithmetic theorem. Their W are distinct: reduce modulo B to identify the unique phase tuple (U_i multiples B), then subtract its identical offsets to identify the ordinary block sum. Two distinct W differ by at least P. If exactly P in absolute difference, their residues differ by ±1 modulo B by (4), so the highest phase is the same. The drift difference in (8) then has absolute value at most H0 Σ_(i<k)δ_i<e/4. Actual start distance is ≥P−e/4>w. If their auxiliary difference is at least 2P, drift difference is at most eH0+H0Σ_(i<k)δ_i<P/10 (by (5) and γ bound), so actual distance again exceeds w. Thus **all physical full intervals are strictly disjoint**. This applies to every chosen block combination, including different block indices; no claim that residue count alone ensures interval disjointness is used.

Because local ordinal resets for every group, maximum drift stays H0 independent of L and number of phases. This is why the reserved prime intervals can have fixed relative width and the boundary loss remains O(L), including arity two.

## 5. Limits and comparison

Normalize packing count by k^d, take k→∞ first for fixed all construction data, then let L grow, using original fixed relative padding and block-code accuracy. By §4 the phase term divided by L^d tends from below to
  min(∏ v_i,(1−3γ−γ/100) C(1−β min v_i)).
Now choose m0 arbitrarily large, and γ arbitrarily small in its allowed interval, as well as padding and block-code error tending to zero, obtaining the stated lower for every distinct-label tuple simultaneously. All constructions at each stage are finite prescribed labels, not chosen after seeing tuple outcomes. Uniform iid on a sufficiently large finite multiset of label densities approximates any probability ν on [0,3/7], with collisions incurring O(d²/r) error as previously proved. Endpoints zero and 3/7 follow from continuity and density of interior positive target values. Narrow scales remain fixed at every k-limit and can diagonalize slowly to stay moderately spread.

For small C take constant v solving v^d=C(1−5v/3), which lies in the density interval for sufficiently small C. The actual lower equals C−(5/3)(1+o(1)) C^(1+1/d). The universal morphological run bound gives deficit coefficient at least (5/3)^((d−1)/d). Taking d→∞ after small-C bounds squeezes both to 5/3. The previous exact θ(S)=1/2 and equality-run free-gap overhead bound prove the old conjecture value ≥min(2,2^(1−1/d))>5/3 for d≥4. Our actual rational construction has ≤5/3. This is a strict counterexample, not a claimed exact finite-d unrestricted coefficient.

## Dependencies and controls

Uses the already proved common-block arithmetic theorem T15975 and reserved-prime extension, the previous physical group joining argument, and exact morphology ρ=3/5 and free one-run θ=1/2 certificates. New modular congruence verification is explicit in §3. New exact rational phase image, parameter reduction, safe digit repair and full physical spacing are proved here. The native finite controls check all table identities, virtual ordinal reference, actual group starts with exact reduced broad corrections, CRT on multiple tuples, and literal full physical intervals with rational widths and block steps. Finite superincreasing block steps are only controls, not substitute for the asymptotic common-block theorem. No external novelty claim.