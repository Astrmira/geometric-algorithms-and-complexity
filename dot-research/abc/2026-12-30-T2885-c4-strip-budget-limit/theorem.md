# Sharp asymptotic period-coset strip-budget constant

Let σ_N be the minimum physical point density of a union of at most N distinct cosets of a planar full-rank period lattice meeting every translated and rotated closed infinite strip of halfwidth one. Then

    **lim_(N→∞) N σ_N = √3/8.**

This is the exact asymptotic constant, not only order Θ(1/N). It closes the preceding interval [√3/8, 1/3] for the strip-budget asymptote. More quantitatively there are actual degree-p periodic stocks, for every sufficiently large prime p, with

    n_p = p+O(√p log p) distinct cosets,
    density = n_p/(p² D_0),    D_0=8/√3,
    n_p σ_(n_p) ≤ √3/8 [1+O(log p/√p)].             (1)

The construction uses one actual finite-field projective line with carefully excluded short integer directions and a much smaller supplement on a second line. All needed cyclic projection gaps are certified via an elementary greedy hitting argument, not probabilistic reliance on informal uniformity. Combined with the already proved CRT period-budget amplification (which proves existence of the full N limit), it gives the exact constant without using prime-distribution results beyond infinitude of primes. Open-strip density infima agree too by contraction. This theorem concerns the period-coset **infinite-strip** optimization, not a claim about the unrestricted thin limit of finite rotating ellipses when N grows with aspect.

## 1. Matching universal lower and an actual equilateral base

For a stock with n≤N distinct cosets and period lattice covolume D, let e be a shortest primitive vector of length X. Its true row period D/X has n or fewer row phases, so some consecutive projected row gap is at least D/(nX). Width-two strip cover implies D≤2nX. A Euclidean Gauss basis has angle≥60° and its second vector length≥X, giving D≥√3 X²/2. Combine to get D≤8n²/√3, or density≥√3/(8n)≥√3/(8N). This is the prior row lower, repeated here for self-containment of the matching constant.

Take now the literal equilateral triangular period lattice Λ with generators

    e=(ℓ,0),  f=(ℓ/2,√3 ℓ/2),  ℓ=4/√3,
    D_0=det(e,f)=8/√3.

Its shortest period is ℓ because the Euclidean length squared of (m,l) is ℓ²(m²+ml+l²), positive at every nonzero integer pair and at least ℓ². Therefore every primitive row period H_v=D_0/|v|≤2. Its one-coset stock meets all primitive-direction strips and hence all real strips by the previous bounded-witness lemma. Its density equals the lower √3/8, but a single Bravais class cannot by itself be diluted and still meet every strip. The next construction changes the coset pattern substantially while preserving the asymptotically sharp period budget.

## 2. Choose a main projective line that has no short degenerate direction

Fix a prime p≥7. In coefficient coordinates of the fixed real lattice Λ, choose a projective line W⊂F_p² such that no nonzero coefficient pair (m,l) with |m|,|l|≤floor(√p/3) reduces into W. Such a direction exists: the number of these nonzero pairs is at most (2√p/3+1)²−1 = 4p/9+4√p/3 < p for p≥7, while there are p+1 projective directions. Their reductions are nonzero since the coordinate bound is less than p. Each pair forbids at most one line. Choose an integer vector w of Λ representing a nonzero point of W.

For any primitive actual lattice vector v=m e+l f, the reduction of (m,l) is nonzero modulo p (by gcd=1). Call v degenerate if det(v,w)/D_0 ≡0 mod p, equivalently its coefficient reduction belongs to W. Any such vector has

    |v| > √p/2.                                      (2)

Indeed |v|²=ℓ²(m²+ml+l²)≥(ℓ²/2)(m²+l²)=(8/3)(m²+l²). If |v|≤√p/2 then m²+l²≤3p/32, so both |m|,|l|≤sqrt(3p/32)<√p/3 and the projective line would have been forbidden. This strict lower bound is sufficient; no estimate on the distribution of short lattice vectors is needed.

The new period lattice will be pΛ. Put into its stock all p genuine cosets represented by j w, j=0,...,p−1. For the primitive period pv of pΛ the new row period is p D_0/|v|. If v is nondegenerate, the p actual phases det(pv,jw)/(p²D_0) are the complete grid j'/p mod1, so physical maximum gap remains D_0/|v|≤2. Only the one degenerate projective class needs help. But (2) implies that every such primitive row period is strictly smaller than 2D_0√p, much less than the unconstrained period scale p.

## 3. A small deterministic simultaneous residue-gap supplement

Take a second line W'≠W with integer representative w' in original Λ. For every degenerate v the integer det(v,w')/D_0 is a unit mod p. Let L=floor(√p/5), positive for primes p≥29. We construct S⊂F_p with size O(√p log p) such that for every nonzero scalar t∈F_p, the **actual integer circular gaps** of tS modulo p are at most L.

Consider the p(p−1) requirements indexed by t≠0 and z∈F_p: S must contain some residue s with ts in {z,z+1,...,z+L−1} mod p. The corresponding subsets of possible s are actual scalar inverse images of a length-L cyclic interval, each of size exactly L. Apply greedy set cover in this literal finite incidence system. If U requirements are uncovered, total incidences of all p residues with them equal LU, so some residue hits at least LU/p. Select it and repeat; after at most s selections remaining U is at most p²(1−L/p)^s≤p²exp(−Ls/p). Thus at most ceil[(p/L)(2 ln p+1)] greedy selections suffice (or simply all p residues for small p). This bound is O(√p log p) as p→∞. Once every cyclic length-L interval is hit by tS, two consecutive occupied residues in its cyclic order are at distance at most L: a gap >L would contain L consecutive empty residues. This proves precisely the required maximum gap property for every actual scalar multiplier, including wraparound.

Supplement the stock of §2 by the genuine cosets s w' mod pΛ, s∈S. The two distinct projective lines meet only at zero modulo pΛ, so the actual number n_p of distinct cosets is p+|S\{0}|, hence n_p/p→1. There are no other coincidences, since nonzero representatives on each line have order p. The actual density is n_p/(p²D_0).

For any primitive degenerate v, its projection scalar t=det(v,w')/D_0 mod p is nonzero. The added cosets give exactly its actual residues tS/p on the row circle, so the maximum real normalized gap is at most L/p (the primary line can only reduce the gap by its zero phase). The physical gap is therefore bounded by

    (pD_0/|v|)(L/p) < (2D_0√p)(L/p)
                        ≤ 2D_0/5 < 2,

using D_0=8/√3<5. Nondegenerate directions were already covered by the primary line, and the supplement cannot spoil them. Thus **every primitive direction** has true maximum row gap ≤2, including arbitrarily large coefficients in the degenerate direction class. By the elementary uniform bounded strip witness lemma this is a literal closed all-real infinite-strip cover. For completeness that lemma says: for any unit u, the rectangle {|u·v|≤D, |det(u,v)|≤1} contains a nonzero period vector by Minkowski's area argument, take it primitive, select the nearest actual row (normal displacement ≤1), and pick an actual point on that row with signed axis displacement in either interval [0,|v|] or [−|v|,0] so the two contributions to u-normal displacement oppose; their magnitudes are ≤1 each, so the chosen actual point is inside the requested strip. Here D=p²D_0 is the actual enlarged period covolume. This verifies sufficiency without an unproved interchange of rational and irrational directions.

## 4. Exact matching asymptote for all budgets

The lower in §1 gives Nσ_N≥1/D_0 for every N. The actual family of §3 yields

    n_p σ_(n_p) ≤ n_p²/(p² D_0) = (1/D_0)(1+O(log p/√p)),

so along an unbounded sequence n_p the product tends to 1/D_0. This already closes the liminf constant with a real sequence of periodic stocks.

The preceding prime/CRT amplification theorem independently established that lim_(N→∞) Nσ_N exists and equals inf_(k≥2) kσ_k: for any fixed actual n≥2 strip stock, amplify its phases along distinct finite-field lines avoiding the finite critical directions to multiply budget by a prime while dividing density by the prime; if n≥3, select compatible directions via CRT at two fixed sufficiently large primes P,Q and use moduli P^a Q^b, since at most two classes degenerate and one intact complete grid survives at all noncritical directions. Critical projection gaps are preserved exactly. The positive semigroup of these two primes is relatively dense multiplicatively by irrationality of log P/log Q; if the fixed stock has two classes first amplify once to reach at least three. Thus all large N can approach the budget-density product of any fixed n≥2 stock. This proves the full limit existence without any prime-distribution theorem. Apply it to the present n_p stocks (each fixed before using secondary amplification) and let p increase: combined with the universal lower it gives exactly

    lim_(N→∞) Nσ_N = 1/D_0 = √3/8.

The quantitative bound in (1) is asserted along the explicit prime-indexed budgets only; the general limit need not inherit that particular rate. There is no claim of exact finite-N equality (indeed N=2 and N=3 have strict larger products), or of the optimal rate of the supplemental residue set.

## 5. Actual finite-ellipse corollary in a simultaneous growing-budget regime

Recall the uniform fixed-period-budget comparison for physical ellipses of aspect κ≥1 and minor semiaxis one:

    σ_N ≤ ρ_N(κ,1) ≤ σ_N [1+(64N⁴/3+2)/κ²].

The new exact strip-budget asymptote therefore gives an actual finite-ellipse simultaneous limit: if N=N(κ)→∞ and N=o(√κ) as κ→∞, then

    lim N ρ_N(κ,1)=√3/8.

Indeed the multiplicative upper error is o(1), and Nσ_N has the now-established exact limit. In general physical units this is lim N b²ρ_N(a,b)=√3/8. It covers a growing number of cosets, not just fixed N, while requiring the explicit sub-square-root growth restriction.

## 6. Scope and actual control

This proves the sharp asymptotic number of representatives needed for weak periodic strip piercing. It does not yield a bounded-density full finite-ellipse cover with N around κ: the general finite-ellipse conversion uses period covolume squared, which here grows as p⁴, and is only relatively small when κ is much larger than p². The original full-rotation thin problem without a period-budget constraint remains distinct. The earlier fixed-N theorem continues to give the exact finite-ellipse limit for each fixed N.

The independent replay builds real finite-field line stocks over several actual primes (including exact greedy supplements), checks every scalar-multiplier interval requirement, checks the exclusion of actual short integer vectors, verifies true row phases and squared actual Euclidean metric gaps for numerous critical/noncritical primitive vectors—including coefficient ranges beyond p—and reconstructs real points in selected strip rows using actual lattice coordinate extension. All modular arithmetic uses exact integers, and physical metric comparisons use the exact equilateral Gram form in units ℓ²=16/3. Random initial subsets in larger controls are only a way to obtain a finite witness; every scalar gap is exhaustively checked and greedily repaired, while the universal theorem uses the deterministic incidence bound above. No asymptotic conclusion is inferred from small finite samples.
