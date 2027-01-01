# Diophantine residue controllability of overlapping locality patterns and a strict counterexample to periodic free-run homogenization

## Main theorem and scientific scope

Let S be any fixed finite positive moving-average locality support, min S=0, with normalized positive real weights w_s that are **linearly independent over Q**: Σ_s n_s w_s=0 for integers n_s implies every n_s=0. Such weights are generic (the exceptions in the positive weight simplex lie in countably many proper rational hyperplanes). The normalization Σ w_s=1 does not itself give a homogeneous zero relation; for example normalization of finitely many powers of a positive transcendental number gives admissible weights.

Let a periodic binary narrow-gap pattern B_0⊂Z_h be arbitrary, not necessarily satisfying the previous free-original-gap condition. Its periodic erosion is J_0={i:i+S⊂B_0 mod h}. Let A_0 be its run starts (eligible i with previous cyclic index not eligible), with p=|A_0|>0, n=|B_0|. The new result is a true physical lower
  Γ^-_(d,S,w)(C) ≥ sup_(ν on [0,p/h])
                      E min(∏ Q_i,C(1−(n/p) min Q_i)),       (1)
for every fixed d≥2 and C>0, realized by common iid laws moderately spread on original gap minima. The selected guards are the erosion run starts, not full consecutive runs; their widths are exact δ. It does not require one independently adjustable free original gap between consecutive starts, or even real full row rank of the broad-gap-to-start map.

The mechanism is a *torus density* inverse rather than a real linear inverse: even a rank-deficient real map whose integer annihilator is trivial can approximate every phase residue vector modulo a lattice. Bounded actual real gap corrections achieve arbitrarily small fixed absolute error in the desired CRT residue classes. With the strict physical spacing margin, this suffices to preserve all real disjoint full intervals. Rational independence of the positive kernel weights and noneligible gaps between erosion runs force exactly that trivial integer annihilator.

Consequently, using a maximizing periodic word of the exact morphological run-density ρ(S) from the preceding automaton theorem, the unrestricted small-C coefficient of every such kernel satisfies
  ρ(S)^(-(d−1)/d) ≤ liminf deficit coefficient
                   ≤ limsup deficit coefficient ≤1/ρ(S),  (2)
where the first constant is the previously proved general converse, and the last is new for arbitrary S under generic weights. Thus taking the small-C coefficient bounds first and then d→∞, their common limit is exactly 1/ρ(S) for **all finite positive supports with rationally independent weights**, even where no independent-start real full-rank pattern attains this overhead.

We also give a sharp refutation of the earlier conjecture that the finite-d small-C coefficient always equals the infimum over periodic equal-run *free-original-gap* patterns. For S={0,3,5,7}, the exact eroded run density is 3/5 but the maximum independently-free one-run ratio p/n is only 1/2 (finite-state exact certificate below). Any equal-run free-pattern overhead for fixed d≥4 is then strictly >5/3, whereas (1) gives actual physical deficit coefficient limsup≤5/3 for generic weights. This refutes that particular homogenization conjecture. It does not establish that the actual optimum is different for rational and irrational weights; rational weights may have other arithmetic coding mechanisms not yet found.

No claim of exact finite-d unrestricted interior capacity, or exact finite-d general small-C coefficient, is made.

## 1. Local geometry of an arbitrary erosion-run pattern

Rotate a periodic pattern B_0 and its run starts A_0 so one member of A_0 is residue 0; assume p>0, so there is at least one eligible and at least one noneligible residue. Form a group containing m0 full periods of selected guard indices jh+a, a∈A_0, 0≤j<m0, together with sufficiently many complete tail periods to contain all taps of those guards. For example with u=floor(max S/h), take m0+u+1 periods of original site gaps. Every required tapped original gap for a selected guard is in B_0 modulo h. Set all such narrow residues to gap δ>0; every other residue is a freely adjustable broad gap of base length G.

Enumerate the selected guard indices as i_1<...<i_v, v=p m0. Each has exact actual width δ because all its taps are narrow. Its real averaged start is
  Y_i = o + Σ_s w_s Σ_(0≤t<i+s) a_t,              (3)
where o is the group's original first site coordinate, and a_t its actual site gaps. This equation follows by expanding the real original site coordinates in the weighted average. In a fixed finite group, the map from changes of all free broad gaps and of o to changes of the chosen starts is a real linear map L into R^v. The coefficient of the origin coordinate in every row is one, and the coefficient of a free gap t in row i is
  L_(i,t)=Σ_(s∈S:t<i+s) w_s.                      (4)

Because A_0 consists of starts of consecutive runs of the periodic eligible pattern J_0, between every two consecutive chosen run starts (including those in neighboring periods within the finite group) there is a guard index r∈[i_j,i_(j+1)−1] which is **not** eligible. By noneligibility some tap s∈S has original gap index t=r+s outside B_0 modulo h, so this t is a free adjustable broad variable. It lies within the chosen finite group, since r is below the next selected start and the group includes all possible tails through max S. Notice that t may lie after the next chosen start: this is exactly the case the earlier free-original-gap pattern could not handle.

## 2. Trivial integer annihilator from rational independence

**Lemma.** The only integer row relation u∈Z^v with u^T L=0 is u=0.

The origin column immediately gives Σ_i u_i=0. For each free gap t, equation (4) gives
  0=Σ_i u_i L_(i,t)
    =Σ_s w_s [Σ_(i:t<i+s) u_i].
The bracketed sums are integers, so rational independence of the w_s implies
  Σ_(i:t<i+s)u_i=0
separately for every tap s (not only their weighted combination).

Now fix consecutive chosen indices i_j and i_(j+1). By the previous paragraph there is a noneligible r in their half-open inter-start interval and a tap s with free index t=r+s. Applying the preceding identity to that free t and that tap s gives
  Σ_(i:t<i+s)u_i = Σ_(i:r<i) u_i
                 = Σ_(l≥j+1)u_(i_l)=0.
Thus every proper suffix sum of the ordered integer vector is zero. Along with its total sum zero, all entries must vanish. This proves the lemma.

The lemma proves triviality of integer relations, *not* that L has real full row rank. For example a group with p run starts per period but fewer than p free gap variables per period can have fewer free columns than rows. Its real image then has lower dimension, yet for these weights that image is not contained in any proper rational torus subgroup. We exploit that exact distinction.

## 3. Uniformly bounded approximation of arbitrary phase residues

Fix a positive integer modulus H, to be the product of the relevant phase CRT moduli for one label. We show that L(R^n) modulo H is dense in the v-dimensional torus, and more precisely arbitrary target residues can be approximated to a prescribed tolerance by parameters in a fixed bounded set, independent of the original base start vector.

Here is a self-contained Fourier proof. Let t uniformly distributed on the parameter cube [−M,M]^n. For any nonzero u∈Z^v the expected character of Lt mod H is
  E exp(2π i u·Lt/H).
It factors into one-dimensional bounded sinc-type integrals over coordinates of t. At least one coefficient of u^T L is nonzero by the lemma, so at least one factor tends to zero as M→∞; all other factors have magnitude at most one. Thus every nontrivial integer Fourier character tends to zero, while the trivial character is one. By the uniform density of finite trigonometric polynomials among continuous functions on the torus, the pushforward probability measures converge weakly to its uniform measure. Every nonempty open torus neighborhood contains a positive continuous bump of positive uniform integral; eventually the measures assign it positive mass. This proves density.

For any chosen absolute tolerance ε>0, by compactness choose a finite subset of accessible points (L t_l mod H) whose ε-neighborhoods cover the torus (e.g. first use density and then a finite subcover). Their parameter vectors t_l have a finite maximum norm M0 depending only on L,H,ε. For any actual base start vector Y^0∈R^v and any desired vector of integer residues a mod H, take an accessible shift approximating a−Y^0 mod H. The result is a parameter vector t_l with all coordinate changes bounded by M0, and integers n_j such that
  |Y^0_j+(L t_l)_j − (a_j+H n_j)| < ε
for every chosen start. This is a uniform approximation by a bounded perturbation, even if the base starts Y^0 themselves grow arbitrarily large later. We never need exact integer representatives near prescribed base coordinates or a quantitative mixing rate in H.

Interpreting t_l as changes of free broad gaps and group origin gives actual real original gap changes bounded by M0. For sufficiently large base broad gap G, all broad gaps stay positive and >δ. Narrow gaps unchanged. All selected actual starts are within ε of the corresponding integer representatives of their prescribed residue classes; their literal guard widths remain δ. This is the physical use of Diophantine density.

## 4. Actual global arithmetic packing with approximate CRT starts

We now reproduce the preceding residue-pattern/tuple-reserved block construction, explaining exactly where the bounded residue approximation enters.

Fix finitely many labels with desired selected-run-start densities v_i strictly between 0 and p/h, sorted nonincreasing, and a finite group repeat count m0 sufficiently large. Its number of chosen eligible starts is p m0; its narrow original gap count is n(m0+u+1); hence narrow overhead β=n(m0+u+1)/(p m0)→n/p. Choose a large fixed block gap count L and per-label group counts so s_i chosen starts satisfy s_i/L→v_i along stages, with N_i narrow gaps and P_i=L−N_i broad gaps. There is enough space for all groups' internal free gaps and at least one outside broad gap per group because v_i<p/h strictly. Thus P_i/L→1−β v_i.

Choose reserved tuple primes B_J in fixed-relative intervals near C P_k L^(d−1), with k=max J, using the previous exact reserved-prime lemma (largest label has min requested density). It gives c_i hierarchy, P_J^space=P'_J/B_J, integers A_i^phase coprime to all reserved primes, and T_i≈c_i m^(d−1) divisible by P'_J for every J containing i. For every sufficiently large admissible block prime m there are at least (1−η)m^d distinct ordinary block tuples simultaneously for all J. Choose δ_i=(1−γ)c_i/B_i^max with γ smaller than the fixed reservation slack; the hierarchy ensures the strict margin
  Σ_(i∈J) δ_i < P_J^space.
All hierarchical constants, prime moduli and δ_i are fixed before m grows, exactly as before.

Use per-tuple mixed-radix phase residues with digit ranges s_i, giving Q_J=min(∏s_i,B_J) retained distinct residue-sum choices. The CRT prescriptions for each run-start phase of label i together with divisibility by A_i^phase give one integer residue class modulo H_i=A_i^phase∏_{J∋i}B_J. These are desired residues of the rounded representatives of actual selected starts.

Choose ε_i>0 for each label, fixed sufficiently small that for every tuple
  Σ δ_i+2 Σ ε_i < P_J^space,                     (5)
and ε_i<δ_i/4 if desired. This is possible since there are finitely many strict positive margins. Create the base block with all broad gaps G_i=(T_i−N_iδ_i)/P_i→∞ and all narrow gaps δ_i, arranged in the periodic groups of §1 and their fixed positive external broad subdivision counts. In each group independently apply §3 to the vector of its actual base chosen guard starts and their desired CRT residue classes modulo H_i, at tolerance ε_i. The broad gap values and origin shift by bounded amounts independent of m. Reconnect consecutive groups with their allocated positive number of equal outside broad gaps, including last-to-next-block wrap, just as in the previous exact controllability construction. This keeps all broad gaps G_i+O(1)>δ_i, with exactly L original gaps and total block length T_i. Every designated chosen guard depends only on its own group's sites and has exact width δ_i, with actual start within ε_i of an integer representative of its required residue class. Repeating the block periodically adds T_i to both actual and representative starts and does not amplify errors.

Concatenate m blocks and pad to k original sites with δ_i gaps, choosing m prime in the usual fixed padding interval relative to (k−1)/L. Original aspect satisfies the actual bound
  [T_i/P_i+O(1)]/δ_i < C k^(d−1)
for all sufficiently large k, by the same strict reservation margin and m≤k/L. The finite torus approximation effects are additive bounded perturbations and therefore cannot change this strict asymptotic aspect inequality.

For any distinct-label J, form full tuples of phases and block indices using the retained Q_J phase sums and (1−η)m^d ordinary block tuples. Their integer representative start sums are distinct: reduction modulo reserved B_J distinguishes retained phase tuples, and subtracting equal phase representatives gives distinct ordinary block sums. Each representative sum is a multiple of P_J^space (phase representatives are divisible by A_i^phase and block steps by P'_J). Thus any two such representative sums are separated by at least P_J^space. Their actual full starts differ from the representatives by at most Σ ε_i. By (5), any two actual starts are separated by more than their common full width Σδ_i. Hence all these actual open sum intervals are strictly disjoint. The integer representatives are an auxiliary proof of spacing only; the output pack is the original real physical guards. A possibly nonzero absolute representative shift of each phase has no other effect.

The normalized packed coefficient is consequently at least (1−η)m^d Q_J/k^d. Passing limits as in the previous tuple-reserved theorem (fixed data k-limit first, then padding/prime/accuracy limits and m0,L growth), and using the ordering of requested densities so v_k=min v, gives
  min(∏ v_i,C(1−(n/p) min v_i)).
Arbitrary finite common iid density multisets and arbitrarily many labels then give (1); endpoints of the density interval follow by limits. At each stage δ_i are fixed independent of k, hence slow diagonal gives moderate-spread realizing laws. All local torus nets and tolerances are fixed before the large-m limit; no assertion of quantitative fast Diophantine convergence as labels grow is made.

## 5. Morphology-optimal realization and exact ordered high-arity coefficient

The prior de Bruijn cycle theorem proves that ρ(S) is attained as the ratio p/n of erosion run births to narrow bits of a finite periodic word B_0. Its eligible run starts A_0 have p>0; rotate to include 0. The density bound (1) is applicable to this word even if there is no independently adjustable free gap in the unshifted interval between certain starts. At small C its homogeneous run-start density v solving
  v^d=C(1−(n/p)v)
is eventually less than p/h (a fixed positive constant), so this actual physical lower gives
  Γ^-_(d,S,w)(C) ≥ C−(1/ρ(S))(1+o(1)) C^(1+1/d).
Together with the prior universal morphological run-span converse we obtain the rigorous bounds (2). In particular for every fixed such S and weights, taking the large-k envelope, then the small-C deficit bounds at fixed d, and then d→∞,
  lim_{d→∞} liminf_(C↓0) deficit coefficient
  =lim_{d→∞} limsup_(C↓0) deficit coefficient=1/ρ(S),
for either envelope. This holds even if the coefficient at an individual finite arity has no exact identified limit.

The support-only result is at this ordered high-arity scale for generic weights. It does not state that every kernel weight list has the same finite-d or high-arity coefficient: non-generic weights could still attain this value through other arithmetic or correlated mechanisms, which remain to analyze.

## 6. Exact periodic-free-pattern counterexample to equal-run conjecture

The previous correlated equal-run packet proposed, explicitly as a conjecture, that the exact small-C coefficient for arbitrary fixed S,w,d equals
  R_d(S)=inf_{period h, selected run-start residues A, equal run length ℓ,
             one free original gap between every consecutive run starts}
          |(A+[0,ℓ−1]+S) mod h|/(|A| ℓ^(1/d)).
We now refute this formula for S={0,3,5,7} and any rationally independent positive weights, d≥4.

The already exact morphology automaton for this support gives ρ(S)=3/5. Its periodic word, for instance B={0,2,3,4,5} mod7 (binary 1011110), has erosion J={0,2,4} with all three isolated run starts, so p/n=3/5. It fails the former free-original-gap condition: between starts 2 and 4 both original indices 2,3 are narrow in B. But index 3 is not eligible, because its shifted tap 3+3=6 is free. This is precisely the deficiency the torus lemma resolves.

We need a rigorous upper on all possible single-run free patterns, not just the preceding word. Define θ(S) as the maximum ratio |A|/|B| for periodic chosen single-guard starts A and narrow gaps B=A+S, with at least one free original gap between consecutive starts. We prove θ({0,3,5,7})=1/2 by an independently replayable finite automaton.

For general finite S with max offset q0, encode periodic bits a_i=1 iff index i is a chosen start. The smallest required narrow bit at original gap i is
  b_i = OR_{s∈S} a_(i−s).
Using additional narrow bits can only lower the ratio and make the free-gap condition harder, so restrict to this minimal b. A finite directed graph records the last q0 chosen bits and a flag f indicating whether a free original gap has occurred since the previous chosen start. On appending one new chosen bit a:
- if a=1, require f=1 (there was a free gap before this start since the previous), then reset flag to 0;
- if a=0 and the new b=0, set flag to 1;
- otherwise retain the flag.
The new b is determined by the appended bit and stored trailing bits because all offsets are ≤q0 and 0∈S. Shift the memory window. The edge numerator is a and denominator b.

Any nonempty valid cyclic chosen pattern is exactly a periodic cycle walk in this graph (choose the consistent flag values around the period). Conversely a cycle walk with positive number of selected starts yields a valid cyclic pattern: a start requires a free flag since the previous, which can only have arisen from an intervening b=0 (unless no starts, not this case), and b is exactly its required tap union by the cyclic trailing memory. Decompose closed walks into simple cycles. Zero-denominator cycles have numerator zero because a≤b. Thus the desired maximum ratio is precisely the maximum simple directed cycle ratio; cycles with no starts and positive denominator cannot increase it. This establishes a finite exact automaton without requiring empirical periodic enumeration up to an arbitrary period bound.

For S={0,3,5,7} this graph has 2^(7+1)=256 states (7 trailing bits and one flag). The native checker certifies the ratio upper 1/2 using exact integral longest-path potentials for edge weight 2a−b: a finite vector of potentials satisfying potential[v]≥potential[u]+(2a−b) for every directed edge proves all cycle weights ≤0 by summing around the cycle. We recompute and verify those inequalities directly, not infer the bound from an approximate solver. The periodic selected pattern A={4,6} mod7 (word 0000101) has B={0,2,4,6} (word 1010101) and valid free gaps between its consecutive chosen starts both within and across periods. Its ratio 2/4=1/2 matches the upper. Thus θ=1/2 exactly.

For any equal-run pattern in the conjecture with ℓ=1, its overhead n/p≥1/θ=2. For ℓ≥2, its p chosen runs are cyclically disjoint and all ℓp selected indices lie in required gap set B because 0∈S. Thus n≥pℓ and overhead
  n/(p ℓ^(1/d)) ≥ ℓ^(1−1/d) ≥2^(1−1/d).
Hence for every d≥4,
  R_d({0,3,5,7}) ≥ min(2,2^(1−1/d))=2^(1−1/d)>5/3.
The final strict inequality follows already at d=4 by 2^3>(5/3)^4, and increases with d.

But the generic positive-weight physical lower (1) using its morphology-optimal word gives
  limsup_(C↓0) [C−Γ^-_(d,S,w)(C)]/C^(1+1/d) ≤5/3.
Thus the asserted equality to R_d(S) is impossible for these fixed S,w,d, regardless of whether the true limit coefficient exists. This is a strict counterexample to the exact formula in the earlier conjecture, and we preserve the original conjecture statement as historically falsified. The discrepancy comes from a real Diophantine control mechanism outside the earlier free-original-gap class, not from a numerical optimization of periodic patterns.

The more ambitious idea that the actual coefficient depends only on S, irrespective of all positive weights, remains a separate conjectural direction. This example proves a larger pattern realization class for generic weights but does not prove a different optimal value for any rational weight list.

## 7. Exact native controls

The standard-library checker verifies the expanded tap-threshold column identities behind the integer-annihilator lemma on finite periodic erosion groups, including groups whose number of selected starts exceeds their number of free broad gaps plus origin (so ordinary real full rank is impossible). For rationally independent weights those threshold identities force all integer coefficients to vanish exactly; the analytic Fourier argument, rather than a numerical search, gives uniform torus density.

It also independently builds the 256-state free-pattern automaton, checks the exact potential inequalities at ratio 1/2 and the explicit periodic witness; and similarly reproduces the exact morphology ratio 3/5 for S={0,3,5,7} using its signed-weight potential and periodic erosion witness. Both certificate comparisons are exact integer arithmetic. Finally it tests the error-to-spacing inequalities for rounded starts on rational examples. All these are controls of the exact mechanisms; no numerical torus approximation is used as a replacement for the analytic proof or as an empirical claim of universal irrational-weight performance.
