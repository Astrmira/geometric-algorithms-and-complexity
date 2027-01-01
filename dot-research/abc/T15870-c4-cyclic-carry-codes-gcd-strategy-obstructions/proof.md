# Exact cyclic factorization obstruction and simultaneous primitive almost-tilings by carry codes

The pair-specific prime gcd theorem closed the singleton iid critical-aspect saturation threshold in arity two. Extending the same modular sum idea to more axes naturally asks for near-complete direct factorizations of cyclic groups by finite arithmetic progressions. Two separate results are relevant: exact factorizations obey a strong subgroup principle, but **near-factorizations simultaneously for arbitrarily many label subsets need not have any subgroup-type factor at all**. The latter quantitative construction is new within this research line and may be useful far beyond the original interval palettes. It is a purely finite additive arithmetic result; we do not assert that its full higher-arity physical aspect transfer is already solved.

For a positive integer M and a step a modulo M, write AP_m(a)={u a mod M:0≤u<m}. A direct factorization of a finite group means the map from the Cartesian product of the factors to the group by addition is bijective (every element has exactly one factor representation).

**Theorem A (exact arithmetic-progression factorization, classical-type structural principle).** If arithmetic progressions of lengths m_1,...,m_t factor the cyclic group Z_M directly with M=∏m_i, then one AP is the unique subgroup of size m_i, and after quotienting by that subgroup the remaining progressions directly factor the quotient. In particular an inductive subgroup-chain description is necessary and sufficient. We give a short independent proof via a primitive character; we make no external priority claim for this familiar structural principle.

**Theorem B (restricted exact code obstruction).** Fix d≥3,m≥2 and r>d positive integer step labels T_1<...<T_r. Suppose for every d-subset of labels with largest j, after dividing all its steps by their common gcd the largest reduced step equals M=m^(d−1), and the lower d−1 steps' sum span with indices 0,...,m−1 is strictly below m M. It is impossible that every such distinct-label d-subset has all m^d integer sums unique. This is an obstruction for the specific exact mixed-radix-like modular design. It is not a general proof that higher-arity iid aspect saturation fails: in particular neither exact quotient modulus nor exact uniqueness is necessary for an asymptotic capacity theorem.

**Theorem C (simultaneous primitive almost-factorizations).** Fix arbitrary t≥2 and r≥t. There is an explicit positive integer D depending only on t,r such that for every sufficiently large m coprime to D one can construct r APs of length m in Z_(m^t), every step primitive (of full order m^t), with the following strong common-label property:

For **every** t-subset of the r labels, its m^t ordered additive tuples yield at least
  m^t − O_(t,r)(m^(t−1))
distinct residues. Indeed the number of unordered colliding pairs of tuples is O_(t,r)(m^(t−1)), uniformly over the chosen t-subset. All t factors are primitive and none is a subgroup of size m.

Thus the exact subgroup-factor theorem has no naive “almost factor implies one factor has small order” analogue, even when the near-factorization occurs simultaneously for arbitrarily many label subsets. This distinction is crucial when applying cyclic arithmetic to asymptotic iid geometric capacity. A possible physical higher-arity application still needs to realize the required common modulus and absolute-scale widths across every label subset; that transfer is not part of this theorem.

**Theorem D (finite gap for sequential gcd-isolation codes).** Let d≥3, r≥d+1 labels ordered by their positive narrow widths δ_i. Let each label's step T_i be a positive integer. Suppose for each d-label subset J:
1. its common integer gcd G_J is at least the sum of its chosen widths (a sufficient physical separation condition);
2. in the order from smaller to larger label, deleting one label at a time multiplies the gcd of the remaining suffix by at least m (the sequential gcd-isolation strategy for forcing every integer difference of magnitude<m to vanish).

If all steps satisfy T_i/δ_i≤c m^(d−1), these conditions are impossible for 1≤c<√2. This is an exact finite obstruction, strictly stronger than the exact cyclic-modulus obstruction for this different restricted strategy. It rules out approaching the sharp geometric aspect constant by this sequential divisibility method across sufficiently many iid labels. It does **not** rule out real near-perfect packs, other arithmetic codes, or singleton iid saturation at the threshold.

A simultaneous all-label isolation variant needs T_i/δ_i≥d m^(d−1) for at least one label of each tuple; it cannot approach the critical constant either. Both statements and a general prime membership mass counting inequality are given below. The latter is a combinatorial restriction on absolute log-prime mass, not silently a bound on aspect.

## 1. Exact direct factorization via a primitive character

Let M=∏m_i and assume AP_(m_i)(a_i) directly factor Z_M. A primitive character is χ(x)=exp(2π i x/M). Because representations are unique,
  ∏_i [Σ_(u=0)^(m_i−1) χ(a_i u)] = Σ_(x∈Z_M)χ(x)=0
for M>1. Thus at least one geometric series on the left vanishes. If χ(a_i)=1 its series equals m_i≠0, so a vanishing factor must have χ(a_i)≠1 and χ(a_i)^(m_i)=1. Equivalently the additive order of a_i modulo M divides m_i and is >1. On the other hand directness implies the m_i terms of each factor are distinct, hence that order is at least m_i. It is therefore exactly m_i. That AP equals the subgroup H generated by a_i, the unique cyclic subgroup of size m_i.

After quotienting by H, the remaining factors still directly cover Z_M/H: all cosets are covered since the original factorization covered the group. If two different tuples of remaining factors give the same coset, their difference lies in H and could be canceled by two elements of the subgroup factor, contradicting original directness. The individual remaining factors are also injective upon projection by this same argument. They remain arithmetic progressions under quotient. Induct to obtain the subgroup-chain description. Conversely exact factorization in a quotient lifts uniquely after adding the full subgroup; induction proves sufficiency. Factors of length one are trivial subgroups and can simply be discarded throughout.

At equal lengths m≥2, direct factorization of Z_(m^t) therefore requires at least one factor of order exactly m (equivalently gcd(a_i,m^t)=m^(t−1)). Moreover at most one can have that order: two such APs would be the identical subgroup of size m and their sum representations are not unique.

## 2. Restricted exact multi-label obstruction

Fix the largest label j=r in Theorem B. By hypothesis, for every choice J of d−1 smaller labels the gcd of their steps together with T_j equals G=T_j/M, since the largest reduced step is exactly M. As every smaller label occurs in some such choice, G divides all their T_i. Define integers a_i=T_i/G for i<j, independent of subset.

For a fixed lower subset J, suppose two distinct lower index tuples among 0,...,m−1 in its d−1 coordinates give equal sums modulo M. Their actual difference is q M for an integer q. By the stipulated lower sum span<m M, one has |q|≤m−1. If q=0, this is already an exact integer collision of the lower tuple. If q≠0, choose two allowed largest-axis indices with difference canceling q; then the two full d-tuples have equal integer sum. Both contradict full uniqueness. Thus the m^(d−1)=M lower tuples give all residues in Z_M exactly once.

By §1 every lower subset of d−1 labels must therefore have exactly one index i for which a_i has order m modulo this same M. These are fixed zero/one subgroup-type indicators attached to each of the j−1 lower labels. When r>d, there are at least d lower labels. For any two lower labels i,i′ choose d−2 other lower labels distinct from both (possible because there are ≥d). The two size-(d−1) subsets obtained by adding i or i′ each contain exactly one subgroup type, so their indicators are equal. This forces all lower labels' indicators equal, but for d−1≥2 an equal list has either zero or d−1 subgroup types, never exactly one. Contradiction.

The same argument can count how many lower subsets could satisfy the exact directness property: if s out of R lower labels have subgroup type, the number is at most s·binom(R−s,d−2) out of binom(R,d−1); for large R with fixed d the maximum fraction approaches ((d−2)/(d−1))^(d−2) by the binomial density expression. This is only a bound on exact-direct subsets; the others could still have density tending to one, as the next theorem cautions.

The assumptions matter. At the true physical saturation threshold one could use aspect constants at the same critical order, integer gcd ratios asymptotic to m^(d−1) rather than exactly equal, near-injective instead of exactly bijective, or layouts other than arithmetic progression starts. This obstruction therefore does not imply a positive asymptotic capacity gap for d≥3.

## 3. Explicit carry code for r primitive almost-factorizations

Fix t≥2 and r≥t. For each t-subset J={i_1,...,i_t} of labels in {1,...,r}, form the t-by-t Vandermonde matrix
  V_J = (i_j^h)_(0≤h<t,1≤j≤t).
Its determinant is the nonzero product of all pair differences in J. Choose D a positive common multiple of every |det V_J|. For all m coprime to D define the integer step (then reduce modulo m^t)
  a_i(m)=Σ_(h=0)^(t−1) D^(t−1−h) i^h m^h,   1≤i≤r. (1)
Its residue modulo m is D^(t−1), coprime to m. Hence gcd(a_i,m^t)=1 and its additive order modulo m^t is exactly m^t. No individual AP factor is a nontrivial proper subgroup; its first m elements are distinct. This simultaneous primitivity holds for every label and every allowed m.

Fix any t-subset J. Suppose two distinct ordered index tuples u,u′∈{0,...,m−1}^t give equal residues in their sum of APs. Let ∆_j=u_j−u′_j, so |∆_j|≤m−1, and set
  v_h=Σ_j i_j^h ∆_j, 0≤h<t.
The collision identity is
  Σ_(h=0)^(t−1) D^(t−1−h) v_h m^h ≡0 (mod m^t).    (2)

Define integer carries q_h recursively by q_(−1)=0 and
  q_h=(v_h+D q_(h−1))/m,  0≤h<t.                    (3)
These divisions are exact. For h=0, reduce (2) modulo m: D^(t−1)v_0≡0 and D invertible modulo m, so v_0/m is an integer. The term D^(t−1)v_0 carries to D^(t−1)q_0 m. Inductively, after treating all smaller powers, the coefficient at m^h is D^(t−1−h)(v_h+D q_(h−1)); this must be divisible by m, giving (3) using coprimality. Its carry to the next power is precisely D^(t−1−h)q_h. At h=t−1 the final integer carry is a multiple of the modulus and imposes no further restriction. This is an exact finite integer carry argument, including negative differences and negative carries.

Since |v_h|≤t r^h(m−1), for m≥2D equation (3) gives |q_h|≤t r^h+(1/2)|q_(h−1)|. Thus all carries satisfy the fixed uniform bound
  |q_h|≤2t r^(t−1).
The modular equations resulting from (3) are
  V_J ∆ ≡ b mod m, ∀ h,
  b=(0,−D q_0,−D q_1,...,−D q_(t−2)).                (4)
The integer determinant of V_J divides D and is coprime to m, so V_J is invertible modulo m. The rational vector
  e=V_J^(-1) b
is in fact integral: each entry of b is a multiple of D, and the adjugate identity divides by det V_J, which divides D. There are only finitely many possible J and bounded carry vectors, so a single constant E(t,r,D) bounds all |e_j|. Equation (4) then implies
  ∆_j≡e_j mod m,  |e_j|≤E.
For m>2E, each admissible difference ∆_j∈[−m+1,m−1] is either e_j itself or e_j±m (at most two choices); a nonzero shift by m has magnitude at least m−E.

If in a collision every |∆_j|≤E, the integer expression in (2) has absolute value O_(t,r,D,E)(m^(t−1)), strictly less than m^t for all sufficiently large m. Its congruence forces exact integer zero. Furthermore the coefficients D^(t−1−h)v_h are now bounded constants, so successive reduction modulo m and division yields each coefficient exactly zero once m is larger than all these constants. Vandermonde invertibility over the rationals then gives ∆=0, contrary to distinct tuples. Thus every **nonzero collision difference** has at least one coordinate satisfying
  |∆_j|≥m−E.                                        (5)

There are only O_(t,r,D)(1) possible such difference vectors, because e has bounded integral coordinates and each coordinate permits at most two translates. For any prescribed ∆, the number of ordered pairs u,u′ in the m-box realizing it is exactly ∏_j (m−|∆_j|). By (5) this is at most E m^(t−1). Summing over the finitely many nonzero collision differences bounds all ordered (and hence unordered) colliding pairs by O_(t,r)(m^(t−1)). Removing one endpoint of every collision edge is sufficient to leave at least m^t−O(m^(t−1)) tuples mapping to distinct residues. This proves Theorem C uniformly over all t-subsets. The implied constants may be extremely large in r,t, but these are held fixed before the limit in m. There is no hidden simultaneous limit assumption.

Because one can take for example m≡1 mod D, infinitely many valid m exist and indeed the statement holds for all sufficiently large coprime m. The code steps in (1) have ordinary integer magnitude O_(t,r)(m^(t−1)), another useful aspect-scale feature; however the cyclic injectivity is a statement after reduction modulo m^t and should not be confused with exact uniqueness of all ordinary sums. The theorem also does not require unrelated random choices of factors; one deterministic code works for every subset.

## 4. Sequential gcd isolation: a strict restricted critical-factor obstruction

Here all arithmetic steps T_i are positive integers, widths δ_i>0, and each tuple has m choices on each label. For an ordered d-subset J={i_1<...<i_d}, define
  G_h=gcd(T_(i_h),...,T_(i_d)), 1≤h≤d.
The maximal modulus available after factoring G_h to isolate the first remaining coordinate using only a gcd division is G_(h+1)/G_h: it divides all later steps after common normalization and is coprime to the normalized first step because G_h is exactly their common gcd. If this ratio is≥m, reducing modulo it forces that coordinate's difference in {−m+1,...,m−1} to vanish. The stated sequential strategy requires all d−1 such ratios≥m, from smaller-label width toward larger.

Assume every tuple also has G_1≥Σ_(i∈J)δ_i and all T_i≤c m^(d−1)δ_i, 1≤c<√2. Telescoping yields
  m^(d−1) ≤ T_(i_d)/G_1 ≤ c m^(d−1) δ_(i_d)/G_1 ≤ c m^(d−1).
All the d−1 ratios, and any product of a selected number a of them, therefore lie between m^a and c m^a (all omitted ratios have lower m). Also G_1≤c δ_(i_d), so the width of every smaller label in such a tuple is at most (c−1)δ_(i_d). This quantitative consequence is essential: near critical aspect requires the largest width to dominate the sum of the others.

Choose labels i=d−1, j=d, k=d+1 (one-indexed). There are d−2 earlier labels available below i and hence all pairs (i,k),(j,k),(i,j) can occur as the last two positions of some d-subset. The triple (i,j,k) can occur as the last three using d−3 earlier labels. Define
  A_i=T_k/gcd(T_i,T_k), A_j=T_k/gcd(T_j,T_k).
They each lie in [m,cm] by the last-ratio condition. The product of the last two ratios for the triple shows
  lcm(A_i,A_j)=T_k/gcd(T_i,T_j,T_k)≥m².
Thus gcd(A_i,A_j)=A_i A_j/lcm(A_i,A_j)≤c²<2, and since it is a positive integer it equals one. Let H=T_k/(A_i A_j), an integer since the A_i,A_j are coprime divisors. Then
  T_i=H A_j U_i,   T_j=H A_i U_j,
with positive integers U_i,U_j and gcd(U_i,A_i)=gcd(U_j,A_j)=1 by their exact pair gcd definitions.

It follows gcd(T_i,T_j)=H gcd(U_i,U_j). Indeed any prime dividing A_i cannot divide A_j U_i (the two stated coprimalities) and conversely any prime dividing A_j cannot divide A_i U_j; all other common prime factors come precisely from U_i,U_j. Hence the last-ratio condition for the pair (i,j) gives
  T_j/gcd(T_i,T_j)=A_i [U_j/gcd(U_i,U_j)]≤c m.
Since A_i≥m and c<2, the bracketed positive integer must equal one. Consequently U_j divides U_i, implying
  T_i/T_j=(A_j/A_i)(U_i/U_j)≥1/c.                    (6)
But the tuple ending with labels i,j forces δ_i≤(c−1)δ_j, and T_j≥m^(d−1)δ_j from its common-gcd bound. The original step cap then yields
  T_i/T_j≤c δ_i/δ_j≤c(c−1).                          (7)
For every c<√2, c²(c−1)≤2(√2−1)<1, so (6) and (7) contradict each other. This proves Theorem D. The labels can have arbitrary absolute scales; no comparability or prime choice assumption was used. If an aspect bound is written T_i/δ_i−1 instead, the added one is negligible when m→∞, so the same fixed positive-factor obstruction excludes convergence to the exact geometric threshold within this strategy.

Notice this obstruction disappears in arity two (no triple suffix of size three is tested), fully consistent with the successful pair-specific prime gcd construction. It does not obstruct general integer relation avoidance: uniqueness modulo a box does not require sequential gcd isolation, and the near-factorization theorem in §3 explicitly uses carries instead of such ratios. Nor is the geometric sufficient separation condition G≥sum widths necessary for every possible real interval packing. These are stated restrictions on the method, not properties assumed of all optimal stocks.

## 5. Simultaneous isolators and log-prime membership designs

For a d-tuple let G=gcd of all steps. Suppose it uses separate isolation moduli M_j≥m for *every* label j, each dividing all other normalized steps T_i/G and coprime to the j-th normalized step. For i≠j, a common prime of M_i,M_j would divide T_i/G (by M_j) and be coprime to it (by M_i); hence the M_j are pairwise coprime. This implies
  T_i/G ≥ ∏_(j≠i)M_j ≥ m^(d−1)
for every i, not solely the last one. Under the separation condition G≥Σδ_i, choose a smallest width δ_i≤G/d. Its ratio T_i/δ_i≥d m^(d−1). Thus the all-index modular method incurs a factor d over the sharp geometric critical step-to-width constant, regardless of absolute scale variation. That factor does not apply to unrestricted sum uniqueness. For illustration the all-missing-label prime product design T_i=∏_(j≠i)p_j with r distinct primes near m realizes simultaneous isolation for any d-subset after common gcd removal, and widths around m^(r−d)/d give exactly this higher aspect constant asymptotically; it is not the optimal iid construction in d2.

There is also a direct combinatorial bound for any prime-membership design, independent of geometric normalization. For r integer steps, expand each prime p into level atoms (p,e), 1≤e≤max_i v_p(T_i), of nonnegative mass log_m p, with membership set A={(i):v_p(T_i)≥e}. Let M_A be the aggregate masses of atoms of that set. Then
  Σ_i log_m T_i=Σ_A |A| M_A.
For each pair (J,j) of a size-d label subset and a distinguished member, the maximum simultaneous isolation mass after dividing its common gcd is exactly
  s_(J,j)=Σ_(A: J∩A=J\{j}) M_A.
Indeed prime p contributes max{min_(i∈J\{j})v_p(T_i)−v_p(T_j),0} levels, which is exactly the p-adic valuation of gcd(other steps)/gcd(all steps). This ratio is the largest modulus dividing all other normalized steps and coprime to j.

An atom with size a=|A| contributes to (r−a)·binom(a,d−1) distinguished subset-pairs. Let \bar L=(Σ_i log_m T_i)/r. By counting the contributions,
  (1/[d binom(r,d)])Σ_(J,j) s_(J,j)
     ≤ f_(r,d) · \bar L,
  f_(r,d)=max_(1≤a≤r) (r−a)binom(a,d−1)/[a binom(r−1,d−1)].
If every pair is isolated by a modulus≥m then every s_(J,j)≥1, so \bar L≥1/f_(r,d). For fixed d≥3 as r→∞, the factor has limit
  max_(0≤u≤1) (1−u)u^(d−2) = (d−2)^(d−2)/(d−1)^(d−1).
To see this uniformly, simplify the binomial quotient to (r−a)/(r−1) times binom(a−1,d−2)/binom(r−2,d−2) for a≥d−1 (else zero); this converges uniformly to the displayed polynomial in a/r with error O_d(1/r). Endpoint a or u zero causes no issue since d≥3. The maximum follows by elementary differentiation. Thus the necessary mean *absolute* prime-step mass tends to ≥(d−1)((d−1)/(d−2))^(d−2), asymptotic to e(d−1) as d grows. For d=2 the exact combinatorial factor is 1 (a=1 maximizes). These are pure incidence-design inequalities and do not themselves translate to aspect bounds because absolute step masses can be shifted by shared factors and the physical widths may be huge. That limitation is why the prior two geometric strategy obstructions were proved separately.

## 6. Relation to the geometric aspect threshold

The exact d2 singleton saturation theorem used different label scales and pair-specific gcd to make real sum-window separation possible. For d≥3 one tempting extension is to use larger-label step moduli exactly m^(d−1) after dividing gcd, and require every set of d−1 smaller steps to tile that modulus. Theorem B rules out that *exact* universal design for more than d labels. Theorem C shows why this exact obstruction cannot settle the asymptotic question: even with exact modulus and no subgroup-type factors, almost-complete cyclic coverage exists simultaneously across arbitrary finite collections of label subsets. Boundary carry collisions cost only a vanishing fraction. One would still need a physically consistent assignment of absolute scales and integer factorizations so that each larger-label modulus and the relevant smaller normalized coefficients realize such approximate tilings, with aspect≤the critical constant and genuine real window separation. That is the nontrivial remaining transfer, not silently established by the arithmetic theorem alone.

This also suggests a standalone stability question for progression factorizations: classical exact subgroup-chain rigidity does not have any stability statement forcing low-order factors from near-maximal cardinality alone, because here all factors stay primitive. Stronger metrics on tiling, such as interior collision geometry, may reveal stable arithmetic structure elsewhere. No external novelty claim is made for the exact character lemma.

## 7. Controls

The native exact checker constructs the step code for several t,r and coprime m, computes all residues for every relevant label subset, verifies primitivity, checks histogram collision counts and actual carry congruences on collision differences, and validates the Vandermonde determinant and bounded modular inverse relation. It also enumerates representative exact subgroup factorizations and small indicator families for the restricted obstruction. The asymptotic O(m^(t−1)) statement is proved analytically by the bounded differences above; finite m tests are not used to infer it. The checker additionally validates the finite gcd obstruction algebra on synthetic integers, actual all-missing-label prime designs and membership mass counting, with small finite enumeration of exact indicator contradictions. All mathematical restrictions are stated on the corresponding method alone. No unrestricted C4 or higher-dimensional ellipse claim is made.
