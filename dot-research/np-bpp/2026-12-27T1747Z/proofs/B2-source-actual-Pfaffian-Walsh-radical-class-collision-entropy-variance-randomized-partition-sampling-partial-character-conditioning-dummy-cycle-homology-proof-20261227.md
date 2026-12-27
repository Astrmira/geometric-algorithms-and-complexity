# Actual source Pfaffian/Walsh partition sampling: collision entropy, sign ratio, partial conditioning, and a protected homological rank

2026-12-27. This is a randomized complement to C3's exact fermionic pairing/Pfaffian/Walsh source partition identity, not a substitute conditional on an unproved favorable estimator. It connects finite-field alternating topology to the **participation ratio of actual signed radical-class matching sums**, gives exact sampling/variance and amplification, and a homological obstruction to washing out all variance by independent dummy chords. A genuine connected proper bounded-occurrence high-rank example has zero variance, demonstrating the variance condition is strictly distinct from small rank (not a hard/new source solver). No generic small variance, NP inclusion, or new numerical experiment.

## 1. Precisely which actual partition sum is being sampled

Use C3's independently checked proof `c3-image-Petrank-source-Fourier-even-star-fermionic-Pfaffian-global-crossing-Walsh-exact-solver-bounded-erasure-rank-completion-target-free-acquisition-20261227-proof.md`. Let the actual source have nonempty proper rows of width≤3. Put independent uniform truth spins s_v∈{−1,+1} on actual variables, and an independent witness choice in each actual row with rational probabilities q_{rv} summing to one (uniform over all row literals in C3's main result). Let X be the number of selected false literal witnesses. For rational t≥0,

  Z(t)=E[t^X]=a^m H,      a=(1+t)/2.

The exact per-row factor after witness averaging is a[1+Σ_{v in r} u_{rv} σ_{rv} s_v], where σ is actual literal sign and u_{rv}=(1−t)q_{rv}/(1+t). Expansion/averaging truth spins retains at most one actual incidence per row and even number per root. C3's pairing step thus constructs the actual row-pair multigraph: a root-labelled edge e joining distinct rows sharing root v has signed rational weight w_e=u_{rv}u_{sv}σ_{rv}σ_{sv}. If unused witness probabilities are zero, edges of zero weight can be discarded before rank analysis. The truth averaging is still exact. Every matching M consists of actual vertex-disjoint row-pair edges. Its global Pfaffian sign ε_glob(M) and root-local desired pairing sign ε_loc(M) differ by (-1)^Q(M), for the actual quadratic crossing correction Q of C3 (different-root disjoint endpoint crossings, free shared-endpoint entries vanish). Write w(M)=Π_e w_e and h(M)=ε_loc(M) w(M). C3 proved

  H=Σ_{actual matchings M} h(M).

The local sign cancellation inside a fixed even root-star pairing has sum 1, not guessed independence. Every actual matching indicator is a vector in K=GF2^p where p is the number of actual pair-edge IDs. Parallel actual root-labelled edges are retained separately.

Let B be the alternating polar matrix of the chosen completion of Q, rank r even, radical R=ker B. Fix a0 whose restriction to R agrees with Q|R. C3 proved the Walsh support is precisely A=a0+im B, of size 2^r, each fhat(a)=2^(-r/2) s(a), s(a)=±1 computed by rational symplectic Gaussian elimination. Here f(z)=(-1)^Q(z), transform normalized by 2^(-p). Define the polynomial-time exact rational twisted Pfaffian evaluation

  P(a)=Pf(J−D A_a D)
      =Σ_M ε_glob(M) w(M) (-1)^(a·M).

The actual A_a sums signs of parallel choices and J,D, possible isolated algebraic dummy row use the precise C3 minor-expansion identity. The dummy row is not a physical witness. Fourier inversion gives H=Σ_{a∈A} fhat(a)P(a).

With strictly positive q per actual row-literal, Z(0)>0 iff the original source is SAT, since the genuine law has positive probability on every truth/witness word. With restricted q (some zeros) it tests satisfaction with supported witnesses; equivalence to original SAT then requires an independent actual argument, as in §6's explicit control. No silent zero-witness substitution in arbitrary source formulas.

## 2. Exact random estimator and the radical collision identity

Sample a uniformly from A by independent fair coefficients on a basis of im B, shifted by a0 (no need enumerate the support). Compute its exact sign s(a) and P(a). Define

  Y(a)=2^(r/2) s(a) P(a).

Its expectation is exactly H since averaging over 2^r characters cancels the scaling. All sample arithmetic is rational: r even, Walsh sign ±1, C3 rational Pfaffian, t and q rational. The bit size of a sample is polynomial in actual input bits and matrix size, including the factor 2^(r/2).

For every coset c of R in K define its actual signed radical sum

  h_c = Σ_{actual matchings M : M+R=c} h(M).

No assumption h_c≥0: both local Pfaffian signs and signed literal edge weights are real signs. The zero class includes the empty matching with contribution 1, possibly other terms. These classes are determined by the actual completed polar matrix, not by hidden source assignments. We prove the exact second moment

  E[P(a)^2]=Σ_c h_c²,
  E[Y²]=2^r Σ_c h_c².                                                   (1)

Expand P². The average of (-1)^(a·(M+N)) over a∈a0+im B vanishes unless M+N∈(im B)^⊥=R (B symmetric over GF2), when it equals (-1)^(a0·(M+N)). For such radical difference d=M+N,
 
  Q(M)+Q(N)=Q(d)

because the polar product B(d,N)=0, and a0·d=Q(d). Convert both global signs to local ones; the extra product exponent Q(M)+Q(N)+a0·d vanishes. Each surviving term is exactly h(M)h(N). Group the pairs by radical coset. This proves (1) with no probabilistic independence among matching choices.

For H≠0, let A_abs=Σ_c |h_c|, κ=A_abs/|H|≥1, and define p_c=|h_c|/A_abs and Rényi collision entropy H_2(p)=−log_2 Σ_c p_c². Then the exact **relative second moment** is

  V = E[Y²]/H² = 2^(r−H_2(p)) κ²,
  Var(Y)/H²=V−1.                                                        (2)

Thus high polar rank itself is not the needed complexity parameter for random sampling. The two quantitative issues are the collision entropy deficit r−H_2 and cancellation ratio κ. If the true signed radical contributions are uniform positive then V=1 even if r is huge, and if concentrated on few classes or sign cancel heavily, V can be exponential. Cauchy-Schwarz gives V≥1. Equality means all 2^r real class sums are equal (including sign), by ordinary equality in Cauchy-Schwarz. Formula (2) is an exact structural identity; it does not claim one can evaluate its right side efficiently in general.

For comparison using only absolute matching weights, let Z_abs=Σ_M |w(M)| (nonnegative ordinary matching partition), and draw two independent ordinary matchings from probabilities |w(M)|/Z_abs (if Z_abs>0, always here because empty). Then

  Σ_c h_c² ≤ Z_abs² Pr[M+N∈R],

because |h_c|≤Σ_{M∈c}|w(M)| and the last equality for absolute class squares is the exact syndrome collision probability. Hence a sufficient second-moment bound is 2^r(Z_abs/|H|)² times this collision probability. Even estimating the relevant relative sign ratio or syndrome collision at the required scale may be difficult; no generic favorable bound. The inequality separates two actual tasks rather than replacing signs by absolute values in the desired partition.

## 3. Conditional randomized algorithm, true error gap, and honest acquisition limits

If a verified analysis supplies a relative bound V≤V0 with H>0, average O(V0 ε^(-2)) independent Y samples. Chebyshev gives relative error ≤ε with constant success probability (e.g. ≥3/4). Median of O(log(1/δ_fail)) independent such batch means amplifies to 1−δ_fail by the elementary binomial tail bound (batches can be an odd count). Counts use V0, not the unknown H, so a verified bound of polynomial size gives polynomial time and quasipolynomial size gives quasipolynomial time, including exact rational sample arithmetic. This uses independent finite-field random bits and polynomial exact Pfaffians; it does not require computing all 2^r signatures.

A genuine constant-gap source decision can use t>0 to avoid H=0. For proper uniform-witness source with n actually occurring variables, m clauses, n≤3m, suppose NO every truth word violates at least δ m real clauses (δ fixed). For any truth/witness word at least those unsatisfied rows have false witnesses. At 0<t<1 this gives Z_NO(t)≤t^(δm). On YES one satisfying truth word and one true witness per row have probability ≥L_yes=2^(-n)3^(-m), giving Z_YES(t)≥L_yes. Choose rational t=2^(-K) with fixed integer K such that Kδ≥3+log_2 3+2; then NO≤L_yes/4 for every m≥1. Relative error ≤1/4 on the actual positive partition distinguishes these by a threshold between (5/4)L_yes/4 and (3/4)L_yes. Multiplication by the known positive a^m transfers the same relative error on H. Thus a uniform (in fixed source inputs) polynomial/quasipoly bound on V at this t would give the corresponding randomized source gap algorithm. Such a bound is not supplied here. This is genuinely the fixed gap decision, not assuming a gap in all intermediate word costs.

At t=0, self-reduction is possible under additional measured bounds accounting for zero partition branches: e.g. every tested prefix with true H>0 has a known lower bound from the positive truth/witness law and a certified relative V bound, and prefixes with H=0 have a certified absolute E[Y²] bound on the same lower-bound squared scale. Estimate each partition to the needed threshold with the corresponding independent batches and union failure probability, preserve a true YES branch, and finally verify all actual source rows. After pinning one may use uniform witnesses on shortened rows (still same SAT test); C3's inherited rank proof applies to each actual residual. Without a zero-mean false-positive control, a favorable relative variance only on true-positive branches is not enough to claim this self-reduction. An actual verified final satisfying word remains a valid certificate whenever found.

**Measurement limitation.** Merely observing small empirical variance of sampled Y is not a rigorous polynomial certificate of the true V: rare very large Pfaffian amplitudes may be missed. A deterministic rational |Y| bound follows from 2^(r/2)Π_edges(1+|w_e|), or determinant/Hadamard bounds; it is often exponential. It supports standard finite-sample additive estimates of E Y or E Y² but may imply exponential sample sizes relative to the source threshold. Thus the conditional algorithm requires actual a priori bounds, or a separately verified useful concentration certificate. No hidden success guarantee from measuring a few samples.

## 4. Partial character conditioning, exact variance spectrum and its limitation

Identify the affine support with the additive group L=im B via a=a0+l, l uniform. Its dual is K/R with pairing l·t (representative t∈K). Write the exact Fourier coefficient of the estimator as

  Yhat(t)=E_l [Y(a0+l) (-1)^(l·t)].

There is another exact actual identity:

  Yhat(t)=(-1)^(a0·t+Q(t)) Σ_M h(M) (-1)^(M^T B t).                     (3)

Indeed Y(a)=2^r fhat(a)P(a), so averaging over 2^r characters cancels the factor. Inserting the actual matching expansion and Fourier inversion yields (-1)^(a0·t)Σ_M ε_glob(M)w(M)(-1)^Q(M+t). Polarizing Q(M+t) and converting global to local gives (3). It is independent of representative t modulo R since a0|R=Q|R and B kills R. The mean coefficient at zero is H. This exhibits the estimator's variance spectrum as **twisted actual local-sign matching partitions**, not artificial independent noises; Parseval recovers (1)–(2).

For any actual chosen character subspace U≤L of dimension q, sample l uniformly from L/U (equivalently uniform l), and average over the 2^q actual characters in l+U. The resulting random variable Y_U has mean H and Fourier coefficients retained exactly on the annihilator U^⊥⊆K/R. Thus

  Var(Y_U)=Σ_{t∈U^⊥\{0}} |Yhat(t)|².                                   (4)

Cost per sample 2^q actual Pfaffians, still rational. If a measured/proved subspace of large nonzero variance Fourier modes has dimension≤q, choose U whose pairing on that subspace separates every nonzero mode (extend a dual basis); all those modes vanish and only explicit tail variance remains. This is a meaningful partial-conditioning backend if high variance is concentrated in a small true frequency space. It does not assume arbitrary high-rank topology has this property.

An arbitrary random q-dimensional U has expected remaining variance [(2^(r−q)−1)/(2^r−1)] Var(Y), because a nonzero character lies in its annihilator with exactly that probability. Hence just random partial enumeration has no automatic asymptotic gain in the total work/variance product: the cost 2^q compensates its typical factor 2^(-q). To get better, use actual signed structure in (3), not generic hashing. Exact Fourier coefficients (3) may themselves be hard to compute; a structural or independently certified tail is needed. The identity does not promise efficient heavy-mode acquisition.

## 5. Independent dummy pairs: exact smoothing and a cycle-space polar obstruction

This section isolates a possible padding tactic and its precise topological limitation. Add d independent dummy row-pair edges whose actual row endpoints are fresh and disjoint from original endpoints and each other. Their root labels distinct from original roots, each other. At t=0 take unit positive clauses on each dummy variable twice (or the connected proper3 witnessed realization in §6). With witness coefficient1, each edge weight is exactly1, each can independently be selected or absent, and its local pairing sign is +1. The normalized local partition factor per dummy pair is 1+1=2, while the two row factors a=.5 make its probability factor 1/2, exactly the independent dummy truth forced true. Arbitrary interleaving of dummy and original row endpoints is permitted (keep relative original order). No other actual nonzero dummy pair choices. We can restrict the full quadratic completion to any given valid original fixed-order completion B0; new original/dummy entries have disjoint endpoints and distinct roots, so their prescribed cross entries cannot be freely altered.

Write extended polar

  B_ext = [[B0,C],[C^T,D]],

where D is the dummy crossing matrix. Let G=GF2^(p+d)/ker B_ext, symplectic quotient of dimension r_ext. Let W be the span in G of the dummy unit coordinate vectors; w=dim W. Denote by bar(M) the image of an original matching M in G/W, and define its grouped signed sums h'_q for q∈G/W, using its original actual local weights/signs.

For any original matching M the uniform optional dummy subsets map onto its additive coset of W, each image exactly 2^(d−w) times by elementary linear algebra. No other weights/signs enter (dummy local signs +, independent row endpoints). Thus each extended radical-class sum is constant on its W coset, equal to 2^(d−w) h'_q, and H_ext=2^d H_core. Applying (1) gives the **exact padded relative second moment**

  V_ext = 2^(r_ext−w) Σ_q (h'_q)² / H_core².                             (5)

So independent unit dummies really can erase certain variance dimensions, but the remaining quotient dimension r_eff=r_ext−w, and its actual signed class imbalance, matter. The characters of the quotient that remain can still have severe cancellation. Symplectic rank of the entire padded matrix is not the true stochastic cost on this special product.

Now a protected cycle-space lower bound on r_eff. Let P0 be the actual GF2 endpoint incidence of the original row-pair graph (one column with two distinct actual row endpoints), and Z0=ker P0 its binary cycle space, counting parallel edges actual. A dummy chord f cuts the linearly ordered original row vertices into the interval strictly between its fresh endpoints and outside. For every original edge e, the crossing indicator cross(e,f) is exactly the parity of e's two endpoints inside that interval. This equality uses disjoint endpoints and the row order; dummy roots distinct so Q's cross entry is exactly that indicator. Thus C=P0^T L_int for the actual interval membership column vectors, and
 
  C^T x=0 for every x∈Z0.                                               (6)

If x∈Z0 maps to zero in G/W, there exists a dummy vector y such that (x,y) is in ker B_ext: the image of x equals an image of a dummy combination. Its original block equation gives B0 x+C y=0. For every x'∈Z0, multiply by (x')^T and use (6), obtaining (x')^T B0 x=0. Therefore the kernel of the actual linear map Z0→G/W is contained in the radical of the restriction of the original polar form to Z0. By rank-nullity,

  r_eff ≥ dim image(Z0→G/W) ≥ rank(B0 restricted to Z0).                 (7)

This requires no nondegeneracy of D, arbitrary interleaving, any number of such independent dummy chords, or stipulation on the signs of original local sum. It is the actual endpoint-cycle homological polar rank (the linear cycle subspace restriction), fixed by the chosen original completion; one may still improve it by different allowed original shared-endpoint completion/order. Do not confuse this fixed-matrix invariant with a general topology lower bound independent of all original choices. Equation (7) says that this type of dummy smoothing cannot flatten a surviving nonzero cycle-space polar form **at the level of representation**. It does not by itself force high variance for every particular weight evaluation, since h'_q may fortuitously be uniform.

For a concrete concentration consequence at weights with total original edge absolute weight W_abs=Σ_e|w_e| small, note that the sum of absolute contributions of all nonempty original matchings is ≤Π_e(1+|w_e|)−1≤e^(W_abs)−1. If this is ≤1/2, the effective zero class h'_0 contains empty contribution1 and total other absolute contribution≤1/2, so |h'_0|≥1/2, while 1/2≤|H_core|≤3/2. From (5),

  V_ext ≥ 2^(r_eff)/9.

Thus if the protected rank is large, high-temperature small edge weights give exponentially high variance on this uncompensated estimator even after arbitrary unit dummy smoothing of this kind. There are easy caveats: exact H_core may then be approximated directly by a high-temperature cluster method, and a particular t=0 source may have different radical spread. This is only a scoped representation/sampling limitation, not arbitrary partition or source algorithm impossibility.

## 6. Genuine proper connected source where rank grows but variance is zero

The following analytic carrier shows why rank alone is unnecessarily strong for the randomized estimator. It is deliberately an easy YES, not a benchmark or gap source.

Take even d≥6, variables a_i cyclic mod d. For each i use two proper actual OR3 rows

  (a_i OR a_{i+1} OR a_{i+2}),
  (a_i OR NOT a_{i+1} OR NOT a_{i+2}).

All signed rows distinct (their unsigned consecutive triples are distinct for d≥6, and the pair signs differ); actual incidence connected. Each variable has six total occurrences: two designated in its own pair, two in each of its two preceding pairs. This is bounded-occurrence width3, not exact-five. Choose supported witness deterministically to be the designated positive a_i in both its own rows. This restriction is SAT-equivalent on this family because all a_i=1 is a true satisfying assignment, and any draw having all supported literals true is a true satisfying assignment. More generally these gadgets can be attached by their two unused literals to other existing source labels without constraining them (choose designated fresh a_i=1); arbitrary other source clauses retain their true full witness law. Zero probabilities are used only for these verified harmless completion rows, not arbitrary source alternatives.

At t=0, every designated row has factor (1+s_{a_i})/2. The nonzero pair-edge graph has exactly one edge e_i per designated variable joining its two own rows, weight1, and all such edges disjoint. The actual pair edges from nondesignated occurrences have zero weight and are explicitly dropped, as allowed in §1. Order the physical rows first the initial row of each pair in order i, then the second row of each pair in the same order. Thus all distinct actual e_i,e_j cross and have distinct root labels. The polar matrix of Q on these d actual nonzero edges has diagonal0 and all offdiagonal entries1; over GF2 it is invertible for even d, since Bx=0 implies x=(Σ x)1 and even d then Σ x=0. Precisely r=d growing. Every subset of the d edges is a matching, local sign+ and weight1. Radical zero, hence every one of 2^d classes has h_c=1, H=2^d. Formula (1) gives E Y²=2^(2d)=H² and zero variance: one arbitrary supported Pfaffian character evaluated with the correct sign returns H exactly (Z(0)=2^(-d) after the 2d row factors). This strict high-rank zero-variance instance is not an appeal to low-rank completion. It is verified by exact actual physical patterns, no empirical run. Because all e_i endpoints disjoint, none of these prescribed crossings is a free erased entry.

For an independent core partition, place all original core rows before these added row pairs (preserve within-core order). All cross-block corrections vanish, so the padding has arbitrarily growing rank yet contributes zero variance multiplicatively, faithfully leaving the core variance. This is a concrete separation of topological rank from the stochastic parameter, not a generic way to make a difficult core favorable. If gadgets interleave, the homological quotient analysis of §5 applies.

## 7. Honest acquisition frontier

The exact estimator, its collision-entropy/sign ratio, and partial character grouping show a genuinely different parameter from rank. They also display what would solve a source gap: construct or mechanically certify actual witness partition radical-class spread or a low-variance Fourier tail at a sufficiently small positive t, while preserving the source's true YES support. Independent unit completion rows can absorb some modes but cannot erase the protected endpoint-cycle rank (and may leave signed cancellation). The easy strict high-rank example demonstrates that the parameter is not vacuous. I do not have a general positive spread bound on the actual adversarial Petrank/Feige sources, an efficient variance certification independent of such structure, or a universal randomized solver. No complexity-class inclusion follows.


**Weight-scope clarification for §5.** The unit smoothing identity requires the dummy edge weights exactly 1. The small-original-absolute-weights lower bound is an algebraic statement for any original edge weights satisfying the displayed sum bound. If implementing it with a common witness temperature t>0 on the core and t=0 on independent unit dummy pairs, use separate row temperatures (the factor/pairing/Pfaffian identities still hold row by row with their own a_r,u_r). It is not an assertion that unit dummy pairs retain weight 1 when every row is moved to the same t>0. The t=0 proper3 control in §6 uses one common t and verified supported witnesses exactly as stated.