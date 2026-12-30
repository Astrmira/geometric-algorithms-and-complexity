# Exact finite energy-spectrum acquisition and conditional target backfill via sparse Walsh power Gram/Hankel

2026-12-28, C3. Conditional exact nonlocal optimization/counting in a verified actual affine odd chart when the true energy has few distinct values or its actual character-power supports remain small. The algorithm detects the complete spectrum by first exact positive Gram singularity, not a guessed target or unproved analytic continuation. Then one sparse polynomial indicator gives exact conditional counts under arbitrary affine phase pins and full verified witness backfill. General phase rank may be large. No generic small spectrum/power support bound, no new raw control or NP inclusion. Credit standard finite positive moment/Hankel annihilator, Walsh orthogonality, sparse group algebra multiplication and exact Gaussian/interpolation. B4 overlap check: prior analytic partition Taylor/zero-free and PSD moment realization distinct from exact finite spectrum acquisition; no novelty claim for classical moment theory. Actual application below does not need a sampling law or hidden source.

## 1. True integer energy as sparse character dictionary

Use any actual verified affine odd chart retaining all exact native targets under consideration, with actual homogeneous bits y_i=y0_i XOR φ(t_i), signs ε_i=(-1)^{y0_i}, φ an arbitrary linear functional on measured normal span H rank d. Earlier target-safe arithmetic contractions may supply this chart, possibly necessary only for exact targets. Native count-three Q(φ) of actual rows on a true odd word satisfies

       P(φ)=4 Q(φ)= N + Σ_(actual row r) Σ_(i∈r) ε_i χ_{t_i}(φ),
       χ_t(φ)=(-1)^{φ(t)}, χ_0=1.

Every occurrence counted; aggregate actual equal normal labels with their actual signs, including constant zero normal. This identity on true odd rows holds even with aliases and offsets. Thus P is an integer sparse Walsh/character dictionary, always in {0,4,...,4N} on true phases. Its coefficient l1 norm ≤4N, support size n≤N+1. Every true phase equally likely under uniform H*; all 2^d phases are true chart words (if chart supplied with extra nonlinear restrictions, this exact uniform-cube procedure does NOT apply unless those restrictions already encoded by verified parametrization). In variant, any verified exactly optimized affine signed objective with known actual integer bounded energy and exact backfill can use same theorem, with scaled range and coefficient bit bounds. We state direct Q case fully.

Regard P as an element of the group algebra over Z indexed by actual H. Multiplication uses χ_a χ_b=χ_{a+b}. No independence of evaluation labels assumed; addition on actual normal vectors, aggregate cancellations exactly. Set V_j the sparse integer coefficient dictionary of P^j, computed successively by multiplying V_{j−1} by P, V_0={0→1}. For any actual label t, uniform φ gives Eχ_t=0 except t=0 gives1. So E[P^j]=V_j(0), an exact integer. More usefully, character orthogonality gives directly

       G_(i,j)= E[P^i P^j] = Σ_t V_i(t)V_j(t).                 (1)

Thus Gram/Hankel entries of orders up to 2k are obtained by sparse inner products of ONLY the powers up to k; need not explicitly expand P^{2k}. Exact sparse dictionaries, dot products and arithmetic. Coefficients can be signed but G positive semidefinite by its true expectation identity.

## 2. First singularity detects the COMPLETE true energy spectrum

Let actual DISTINCT values of P on H* be a_1,...,a_s (unknown), each with true positive uniform probability since every phase appears. For k≥0 define (k+1)×(k+1) Gram G_k=(G_(i,j)) for i,j=0..k. For any rational vector c,

       c^T G_k c = E[(Σ_(i=0..k) c_i P^i)^2].

It vanishes precisely when that polynomial vanishes on EVERY actual phase, because a finite true uniform law has no negative or zero-probability phase masses. If k<s, a nonzero real/rational polynomial degree≤k cannot vanish at all s distinct points, hence G_k positive definite, nonsingular. If k=s, polynomial ∏_(a∈spectrum)(X−a) gives a nonzero null vector; rank exactly s by the previous step. Therefore first singular G_k occurs exactly at k=s. This is an exact certificate of the COMPLETE finite spectrum, not a lower bound or a numerical cutoff. Handle constant energy s=1: G_0=1 nonsingular, G_1 first singular as expected; zero-dimensional phase chart similarly valid.

Compute successively sparse V_j and Gram matrices, testing exact rank by rational Gaussian. With a chosen cap k_max, if no singularity through G_(k_max), conclude only s>k_max (or cap/UNKNOWN if power support computation capped earlier). If singularity first at s, solve the unique monic degree-s annihilator

       F(X)=X^s+Σ_(i=0..s−1) c_i X^i

by solving the nonsingular G_(s−1) system

       Σ_(i=0..s−1) c_i G_(i,j) = −G_(s,j),    0≤j<s.

It yields the true monic annihilator: actual ∏(X−a) satisfies these equations since it vanishes identically; uniqueness from positivity. Thus F has exactly the s true distinct integer roots in {0,4,...,4N}. Mechanically scan that polynomial-size range, evaluate exact F, check distinct roots, and optionally verify exact dictionary V_s+Σ c_i V_i=0 (must hold by character uniqueness). No assumption of hypothetical real-only roots. If weighted objective has exponentially large encoded range, replace scan by standard exact rational polynomial factor/root isolation with verified integer roots; direct native range already polynomial.

There is also an equivalent direct test of linear dependence of exact sparse coefficient vectors V_0,...,V_k. Gram positivity ensures precisely the same first dependence; (1) makes the Hankel test cheap when vectors sparse. No false moment vanishing from Fourier cancellations or conditioning; exact finite support probability law crucial.

## 3. Exact counts and conditional min-energy backfill

For each acquired true energy a choose interpolation indicator

       I_a(X)=∏_(b≠a) (X−b)/(a−b).

This rational polynomial degree s−1 is exactly 1 on true energy a and 0 on every other TRUE level. From already computed V_0,...,V_(s−1) form sparse rational dictionary W^a of I_a(P). The unconditional true number of phases with P=a equals

       Count(a)=2^d W^a(0),

an exact nonnegative integer, positive for every acquired level. This does not assert equal counts of physical words if chart not injective; phase count still exact. We use an injectively parametrized actual chart when counting distinct words.

More useful: condition on ANY measured affine phase pins λ on a subspace U≤H (the pins are values of φ on specified actual normals, retain offsets correctly). If inconsistent no phases. Otherwise uniform true φ extending λ exists, exactly 2^(d−dim U) extensions. For any actual character label t,

       E[χ_t | φ|_U=λ] =
          (−1)^λ(t) if t∈U,
          0 otherwise.

Necessity t∈U for nonzero by pairing extensions with a functional zero on U and one on t (exists by Gaussian). Thus exact count in this conditional affine fiber:

       Count(a,U,λ) =
          2^(d−dim U) Σ_(t∈U) W^a(t) (−1)^λ(t).                (2)

All terms from same ORIGINAL true indicator polynomial. One need not recompute spectrum, power dictionary, or analytic phases after each pin. Conditional true energies are automatically a subset of the acquired global levels, so this inherited polynomial remains exact. Evaluate membership t∈U and λ(t) by actual Gaussian. Rational sums yield exact integer count. This can also give full conditional law under uniform true phases, but no sampling assumption needed.

Choose true least root a_min. Since its unconditional count positive, fix an actual basis of H one bit at a time, at each step evaluate (2) on both child fibers (or one and subtract), retain any with positive count. At least one always exists by exact disjoint partition. After d choices obtain actual full φ, true energy a_min. Backfill all actual raw material bits from original affine chart and verify original row counts/odd parity/energy. For native direct P, a_min=0 gives exact W=N/3,D=0; a_min>0 proves no exact target in the accepted chart. If chart necessary for all exact targets, this is true exact NO. On arbitrary restricted subchart make only corresponding conditional claim. Moreover odd word minimum Q=a_min/4 allows legal trim: 3 W=N+2Q, delete exactly 2Q/3 actual selected materials (integer for legal N divisible3), each changes at most three actual row parities, yielding genuine legal D≤2Q; verify. A near result within fixed gap criterion can certify promised YES as usual, but no equality between odd optimum and unrestricted legal approximate optimum claimed.

One can select the largest or any attained energy instead, count all levels, or use (2) to realize arbitrary supplied consistent pins. No probability of finding a rare zero phase enters runtime: exact conditional count handles even a unique word.

## 4. Bit complexity and measured support bounds

Let M_j=|supp V_j|, with actual sparse support after exact cancellation. Multiply each stored V_{j−1} by actual support P in at most n M_{j−1} pairs, XOR actual normal vectors and aggregate in exact dictionary. Coefficient absolute sum≤||P||_1^j≤(4N)^j in direct case, each integer coefficient bit length O(j log(4N)), not exponential in d. Thus total convolution work polynomial per pair, measured sum O(n Σ_(j<k) M_j). Trivial worst cap M_j≤min(2^d,n^j), yielding N^{O(k)} for fixed/max chosen k, with exact integer arithmetic. Dot products in (1) cost polynomial in total measured sparse power size, integer entries bits O(2k log(4N)); using fraction-free rational Gaussian determinants bits polynomial in k and these bits. No hidden exponential moment enumeration. First dependence allows terminate before requested cap.

For s attained, interpolation rational coefficient denominators divide products of s−1 nonzero integer differences each at most4N, so polynomial bit O(s log(4N)) before aggregation; numerators similarly bounded by products/sums of roots, factorial-sized factors still polynomial bit. The dictionary has support in union of preceding powers, not new character multiplication. Counts up to 2^d have O(d) bits; multiplying by 2^(d−dim U) and summing rational coefficients exact polynomial bit. At most d pin steps each uses membership tests on same measured dictionary and Gaussian chart. Hence if number s of distinct actual energies O(log N), full deterministic exact decision/backfill N^{O(log N)}, even when true phase rank not small. If stored supports remain polynomial all the way to first singularity (possibly much larger s≤N+1), then polynomial output-sensitive exact optimization. No generic bound on s or these support sizes.

As a certified early cap from previous scalar Ward/evaluation lattice, if actual energy known congruent a modulo positive gcd g (proved exact across ALL true phases), possible levels in [0,4N] at most 1+floor(4N/g). This can guide a cap when g large, but nonzero residue alone only NO if it excludes zero, and actual s may smaller or same. Exact positive Gram certificate still necessary to assert complete attained spectrum. For weighted exponentially large range, cap based on its valid bit-scaled range likewise conditional.

This is a genuinely exact acquisition of rare target phases from an actual sparse finite-spectrum energy, distinct from Monte Carlo, approximate partition or weak moment bound. It neither asserts original arbitrary highgirth charts have few energy levels nor obtains a general QP/BPP algorithm. No new raw or additional hand-crafted carrier; previous actual signed reduced objective charts are eligible only when they preserve true energy and their spectrum/power support test actually passes.
