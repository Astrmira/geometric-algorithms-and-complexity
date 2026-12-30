# Uniform all-word fiber-majority proximity in typed iid cubic lifts, and nonlinear base-to-lift integer retraction

NAV, 2026-12-28 (continuing Dec27), independently algebra-audited by Graph. Strengthens the earlier iid all-word integer-gap entropy transfer to a quantitative Hamming proximity of EVERY near word to its repeated majority assignment, without a supplied target, and combines this with a verified nonlinear integer recourse on the base chart. This is on an explicit typed random lift (and typed repaired lifts) with known/recovered actual fiber partition, not an unrestricted raw parser or a solver producing a near word.

## 1. Exact iid typed lift and uniform entropy event

Let the actual base be any proper square cubic positive exact-one incidence inventory A0 with n0 material labels and n0 actual row IDs, each of degree three. It need not be connected for this theorem. For each base material and row take L labeled sheets. For every actual base incidence independently choose a uniform permutation matching the L row sheets to the L sheets of that incident material. This is EXACTLY the independent typed iid law: not a conditioned high-girth law, not independently resampled actual rows, not correlated cover permutations. The resulting actual inventory has N=n0 L rows and materials, each degree three; since base row slots distinct, each actual row has three distinct fiber types. All original typed IDs and sheet sets are retained as data.

For any fixed physical binary word x, let p_v=k_v/L be its proportion of ones in base material fiber v. For each base row r, let P_r be the distribution on {0,1}^3 of the actual bit triples across its L sheets. Its actual marginal proportions are exactly the three corresponding p_v, because each incidence is a permutation. Write natural-log entropy H(P_r), binary entropy h(p_v). Define

    J_r = (2/3) sum_(v incident r) h(p_v) - H(P_r).

For fixed column proportions and a collection of consistent row triple-count profiles n_{r,sigma} (eight counts summing L), the expected number of words with those profiles over the iid lift law is

    prod_r Multinomial(L; n_{r,sigma}) / prod_v Binomial(L,k_v)^2.

Proof: number of physical words with prescribed fiber counts is prod_v Binomial(L,k_v). For each row type r and a fixed word of these counts, its three independently permuted bit columns are independent uniform binary sequences of the prescribed marginals. The probability of the indicated joint row-type count profile is exactly its multinomial count divided by the three binomial counts. Different base row types use disjoint independent incidence permutations, so these probabilities multiply. Every material appears three times, leaving the displayed square denominator. Inconsistent profiles have probability zero.

Use standard entropy estimates Multinomial<=exp(L H(P_r)) and Binomial(L,k)>=exp(L h(k/L))/(L+1) (from a maximum-probability binomial type at its own proportion). The expected count above is therefore at most

    (L+1)^(2n0) exp(-L sum_r J_r).

Number of possible column count profiles at most (L+1)^n0; number of row eight-count profiles at most (L+1)^(8n0). Thus for

    tau=12 ln(L+1)/L,

the expected number of physical words anywhere in the iid inventory with (1/n0) sum_r J_r > tau is at most

    (L+1)^(11 n0) exp(-L tau n0) = (L+1)^(-n0).

By Markov, except with that probability there are NONE. This is a UNIFORM event for ALL physical binary words on the sampled iid lift, not merely a fixed input word, a random independent word, or an algorithm's queried words. Subsequent word choice can be arbitrary/adversarial. Entropies throughout this proof refer to the ORIGINAL iid incidence arrangement.

## 2. Parity entropy controls all pair mutual informations

For a base row's triple law P, let X_1,X_2,X_3 be the three bits, and let E=1 when their sum is even (parity error relative to exact count one). Given any pair of bits, the third is determined by E; hence H(triple)=H(pair)+H(E|pair). Denote by I_ij the actual pair mutual information under P, and by delta_r=Pr(E=1) the row-type parity defect proportion. By elementary entropy identities,

    sum_pairs I_ij = 2 sum_i H(X_i) - sum_pairs H(X_i,X_j)
                   = 2 sum_i H(X_i)-3H(triple)+sum_pairs H(E|pair)
                   = 3 J_r + sum_pairs H(E|pair).

Conditional entropy H(E|pair)<=h(delta_r). Let delta=D_orig/N be the actual even-parity defect fraction of the binary word in the original iid inventory; this is the average of delta_r. On the uniform entropy event in Section 1, summing and Jensen concavity give

    (1/n0) sum_(r,pairs) I_ij <=3 tau+3 h(delta).

For later upper bounds on delta, use h_+(d)=h(min(d,1/2)) for d>=0, which is nondecreasing and bounds h(delta) whenever delta<=d. In particular the exact inequality also implies the bound 3(tau+h_+(d)). This avoids unjustified monotonicity of binary entropy above one half. If d>1 one may retain the harmless clamp. No sign of individual J_r is assumed; the uniform sum event is what is used.

## 3. Local count-one Hellinger lemma: sharper small-defect majority estimate

For any triple law P define q=Pr(X_1+X_2+X_3 !=1), p_i=Pr(X_i=1), and ambiguity m(p)=min(p,1-p). For a pair i,j let a=P(X_i=X_j=1), b=p_i p_j. Since both bits one forces the integer row count to differ from one, a<=q.

Write Q for the product of the two Bernoulli marginals. The pair KL divergence is its mutual information I_ij=D(P_pair||Q). Jensen applied to -log in the Bhattacharyya affinity gives the standard elementary Hellinger inequality

    D(P||Q) >= -2 ln sum_z sqrt(P(z)Q(z))
             >= 2(1-sum_z sqrt(P(z)Q(z)))
             = sum_z (sqrt(P(z))-sqrt(Q(z)))^2.

Terms of zero probability are handled by continuity; here the product marginal never has zero on an event of positive pair probability. Keeping the event 11 term,

    (sqrt(a)-sqrt(b))^2 <= I_ij,
    b <= (sqrt(a)+sqrt(I_ij))^2 <=2a+2I_ij <=2q+2I_ij.

Now suppose q<=1/4. Let p_1 be a largest marginal after relabeling. As the true count equals one with probability 1-q and is nonnegative otherwise, sum p_i>=1-q, hence p_1>=1/4. For j=2,3,

    p_j <= (2q+2I_1j)/p_1 <=8(q+I_1j).

Also 1-p_1<=q+p_2+p_3, so

    sum_i m(p_i) <= (1-p_1)+p_2+p_3
                 <= q+2(p_2+p_3)
                 <=33q+16(I_12+I_13)
                 <=33q+16 sum_pairs I_ij.

If q>1/4, sum m(p_i)<=3/2<=6q, so the same last bound holds. No assumption p_1>1/2, no row-triple independence, no connectedness or global structural classification. This is stronger for small q than the earlier Pinsker square-root estimate.

For comparison a second valid variance bound is useful for moderate defects. For T=X_1+X_2+X_3,

    sum_i p_i(1-p_i)=Var(T)-2 sum_pairs Cov(X_i,X_j)
                  <= E[(T-1)^2]+2 sum_pairs sqrt(I_ij/2),

using Var(T)<=E[(T-1)^2] and the ordinary pair Pinsker event-probability bound. Since min(p,1-p)<=2p(1-p),

    sum_i m(p_i) <=2 E[(T-1)^2]+4 sum_pairs sqrt(I_ij/2).

These are actual local count-one lemmas, not a pairwise independence approximation. The Hellinger bound is the preferred asymptotic small-error estimate.

## 4. All-word proximity to an actual repeated base majority word

For any physical binary word x choose the actual majority bit z_v in each base material fiber, with deterministic ties. Let z^up be its repeated word on the L sheets. Its physical Hamming distance from x is exactly

    h_x = L sum_v m(p_v),       a_x=h_x/N=(1/n0)sum_v m(p_v).

Every base material incidence appears three times across the base rows, so total row marginal ambiguity is exactly 3 sum_v m(p_v). Let eta=Q_orig/N be actual original integer defect fraction (non-onehot count). Combining Sections 2--3 and the uniform entropy event yields the exact quantitative all-word bound

    a_x <= 11 eta +16(tau+h(delta))
        <= 11 eta+16(tau+h_+(delta)).

The division by three uses actual cubic multiplicity. Also using the variance estimate and Cauchy over exactly 3n0 pair slots,

    a_x <= (2/(3N)) ||A_orig x-1||_2^2
             + 2 sqrt(2) sqrt(tau+h(delta)).

Indeed sum sqrt(I/2)/n0 <=sqrt((3/2)(sum I/n0))<=sqrt((9/2)(tau+h)), multiplied by 4/3 gives 2 sqrt(2). For arbitrary word the squared row residual norm is <=4Q_orig, giving the alternate bound (8/3)eta+2sqrt(2) sqrt(tau+h). Always a_x<=1/2; use the minimum of the valid bounds.

For an actual LEGAL word (weight W<=N/3), its integer counts satisfy q_2+2q_3<=q_0, so Q_orig<=3D_orig/2 and ||A_orig x-1||_2^2=q_0+q_2+4q_3<=3D_orig. Therefore a particularly useful explicit physical parity bound is

    a_x <= min(1/2,
                (33/2) delta + 16(tau+h_+(delta)),
                2 delta + 2 sqrt(2) sqrt(tau+h_+(delta))).

For small delta this is O(delta log(1/delta)+tau), substantially sharper than the square-root/Cauchy estimate alone. At delta=0 the bound is O(tau), not exact equality of all fibers; the theorem does not assert a separate exact-only rank-light result. Majority is computed on the actual word without knowing any true Boolean target, and no need for the base source signs/clauses. These estimates hold simultaneously for all physical binary words on the event in Section 1.

## 5. Adaptive typed switching, majority defect transfer, and legality

Suppose the sampled original iid lift is next repaired by ANY sequence of K typed incidence switches. A switch exchanges endpoints of edges of the SAME base incidence type, so at most two actual rows change their material membership, every material and row fiber sheet set is unchanged, and all actual typed permutations remain permutations of that incidence. This includes adaptive choices after seeing the graph (and even the binary word, as the all-word event is uniform). Require an actual bound K on the number of switches; no assumption on the distribution of the repaired graph. In particular the previous verified highgirth repairs can be applied if they meet these hypotheses. For any fixed actual word, at most 2K row failure/parity statuses can change (sum bound over switches); its binary weight and material fiber proportions are identical before/after. Hence

    Q_orig <= Q_final+2K,     D_orig <= D_final+2K.

Use the preceding entropy bounds on the ORIGINAL graph for the SAME final word, with h_+ evaluated at these upper fractions. For a legal final word it was also legal on the original graph (same material weight). Put d_+=min(1,(D_final+2K)/N). Then one valid uniform upper bound on its actual majority Hamming fraction is

    a(d_+) = min(1/2,
                (33/2)d_+ +16(tau+h_+(d_+)),
                2 d_+ +2 sqrt(2) sqrt(tau+h_+(d_+))).

The monotonic upper function h_+ is deliberately used, not h evaluated at a possibly larger >1/2 value. For unrestricted words use the analogous Q_orig upper and actual parity upper in Section 4.

Because the final repaired graph is still an exact typed lift, the repeated base majority word z^up has EXACTLY L times the integer defect of z on the true base A0. Changing h_x physical material bits touches at most 3h_x actual physical rows, including all repeated or overlapping incidences counted at most once per changed row failure:

    Q_base(z)/n0 = Q_final(z^up)/N <= eta_final + 3 a_x.

This majority defect comparison is directly on the FINAL physical inventory; its justification is the actual retained typed ownership, not an assertion that entropy itself holds on arbitrary repaired row permutations. If a switching step does not preserve typed lift structure, this equality need not hold; it is not covered by this theorem.

If one requires the rounded BASE word to be legal, it may have gained weight. Suppose n0 divisible by3 (the usual native legal target case). For legal physical x,

    L W(z)=W(z^up) <= W(x)+h_x <= N/3+h_x.

Thus at most k=max(0,W(z)-n0/3)<=h_x/L=a_x n0 selected base bits need to be deleted. Make any such deletions to form legal base z'. The true repeated Hamming distance from x is <=h_x+Lk<=2h_x. Every deleted base bit touches at most three actual base rows, hence

    Q_base(z')/n0 <= eta_final +6 a_x.

No claim that the trimmed majority is odd or exact; it is a true legal near word given the measured small bounds.

## 6. Target-free nonlinear composition with a verified base INTEGER chart recourse

Assume the actual base has an integer affine chart L0 contained in {y in Z^{n0}: A0 y=1} and an independently verified nonlinear recourse procedure for the relevant binary base inputs. Namely, for every binary base word with at most q actual failed rows in its stated domain, it returns an actual integer chart vector Y in L0 at squared physical distance <=F(q), with a certified nondecreasing function F. If its domain is all binary words use z; if only legal words use z' after the above actual trim. The chart may have necessary extra pins/congruences, but their robust recourse must genuinely be part of that base theorem; we do not assume a near majority word satisfies exact-only constraints. Examples of such distinct measured base recourse mechanisms were proved in the preceding median/box-integral/isoperimetric flow work. No generic base recourse promised.

Obtain Y from that procedure and repeat its actual integer values across the same typed material fibers, forming Y^up. This is a true INTEGER exact physical word in the final typed lift: each physical row sees precisely the three incident base integer material values, and A0 Y=1. It need not be binary. It lies in the specified repeated chart, independently of whether other exact lift targets exist. No ranklight/nonrepeat-target assertion is needed.

In the all-binary base-recourse case,

    ||x-Y^up||_2 <= sqrt(a_x N)+sqrt(L F(n0(eta_final+3a_x))).

Here binary Hamming from x to z^up equals its squared Euclidean distance, and repetition multiplies base squared Euclidean distances by exactly L. Thus this is the true physical norm triangle inequality. In the legal-only base-recourse case the corresponding bound is

    ||x-Y^up||_2 <= sqrt(2a_x N)+sqrt(L F(n0(eta_final+6a_x))).

Use ceilings for integer q bounds if necessary, or compute actual q directly (at most those bounds). These maps are nonlinear: compute actual fiber majorities, optional legal base trim, actual base recourse, then repeat. They do not use fixed linear row-transfer directions on the highgirth full lift. In particular a highgirth exponential support lower for each individual unit row-transfer proof does not block this simultaneous majority/base correction of the entire actual residual. Neither map finds a near input word; it is a robust retraction of near words once available.

For a concrete value implication, suppose the exact integer base chart has a certified energy lower L_min>=0 relative to c0=(1/3)1 (e.g. an actual C7 dual lattice frame or exact base optimization). Its repeated integer chart has squared norm at least L L_min relative to the physical center. Any legal physical x has norm<=sqrt(2N/9), so in the legal-only recourse case

    sqrt(L_min/n0) - sqrt(2/9)
        <= sqrt(2a_x) + sqrt(F(n0(eta_final+6a_x))/n0).

In the all-binary recourse case replace 2a_x by a_x and 6a_x by 3a_x. This is an exact physical lower constraint on the possible defect of an arbitrary legal word in the final typed inventory. If a growing BASE family has L_min/n0 >=2/9+c for some verified c>0 and a UNIFORM recourse modulus F(q)/n0 ->0 as q/n0->0 (with any stated structural/load conditions), and the actual lift parameters satisfy tau->0 and K/N->0, then the above inequality excludes sufficiently small fixed positive physical defect fractions with high probability over the iid lift. This is conditional robust-gap transfer from actual integer lattice energy and nonlinear base recourse, not a proof that every base has such an acquired energy frame. Original iid gap transfer by majority count may be easier when a direct Boolean base gap already known; here the new conclusion is actual physical proximity to repeated base integer chart, preserving quantitative geometric/energy certificates. One need not assume the repaired full lift's entire integer kernel is a repeated base chart.

## 7. Scope, independent audit, and no hidden raw recognition

The uniform probability is over the exact independent uniform per-incidence typed lift law. It is not automatically true for arbitrary correlated covers, conditioning on an event of tiny probability, or arbitrary switches that change base ownership. If a separate acceptance/repair procedure has acceptance probability bounded below, the failure probability under that conditioning is at most the original failure probability divided by the acceptance probability, and typed switching load must still satisfy its actual K bound. No claim that a particular accepted ranklight word verifies the entropy event deterministically.

The typed fiber partition is genuine construction data, or must be separately recovered and verified by a raw parser. Majority itself uses no target labels or solution, but knowledge of the partition is required. Pure raw normal aliases can group multiple different true fiber types; no claim that such alias classes automatically equal these fibers or that arbitrary native inputs admit a typed lift presentation. The theorem is particularly relevant to explicitly randomized reductions which may retain their own typed construction data.

Graph independently audited the exact iid type-count prefactor and entropy identity, the variance-based proximity bound, and the sharper local Hellinger estimate (all PASS); emphasized the original versus final typed repair bookkeeping now retained above. The result is an all-word proximity/retraction refinement, not merely a restatement of previous fixed-gap preservation, and not a generic near-word algorithm. No new raw lift run, no general favorable base recourse, no universal fixedgap claim, and no NP inclusion conclusion.
