# Adjacent-two guard contraction and third-occupancy spectral refinement

This is an exact improvement of the prior secondary critical occupancy theorem and a direct **refutation of the original CEP conjecture** (critical narrow occupancy alone determines the polynomial prefactor). All statements are in the ordered iid real Minkowski sum-window model with an arbitrary fixed nonempty finite positive moving-average support S, normalized min S=0, q=1+max S. They do not identify these additive windows with unrestricted multidimensional ellipsoid traces.

Let M_i be the maximum support gap at guard i, normalized weights w_s>0, μ=min w_s, and a_i=Σw_s g_(i+s) its actual positive width; hence μ M_i≤a_i≤M_i. The guards are consecutive open intervals. Write η=η(S)>0 for the maximal narrow run-start frequency under binary support erosion. The previous exact main exponent theorem gives Γ_d≥η^(d−1)/2 and the sharp exponential rate −log η for d→∞, d≥2. Let I=[h_-,h_+] be the previously defined critical narrow occupancy interval and Δ=h_+−h_-.

Define the third occupancy z of a finite binary eroded guard word to be the number of length-three all-narrow consecutive subwords divided by its number of guards. Thus a maximal narrow run of length ℓ contributes exactly (ℓ−2)_+ occurrences. On the enlarged de Bruijn graph (one more bit of memory than for η), let z_* be the maximum third occupancy among cycles attaining the primary run-start rate η. This is a computable rational number.

**Theorem.** There are finite computable constants L,K depending only on S such that for all d≥2,

Γ_d ≤ [1+3K/μ] d Δ η^(d−1) + [2L+12KL/μ] η^d
       +(3z_*/μ)[d(d−1)Δ η^(d−2)+2L d η^(d−1)].        (A)

In particular if z_*=0 and I is a singleton (even a nonisolated occupancy h_*>η), then Γ_d=Θ(η^d). If z_*=0 and I has positive width, then Γ_d=O(dη^d), not merely O(d²η^d).

The exact finite support S={0,1,2,5} has η=2/7 and I={3/7}, but z_*=0. Consequently Γ_d=Θ((2/7)^d) for every fixed positive weighting on this support. This directly **falsifies CEP's proposed exponent 1 in its nonisolated singleton case**. Additionally S={0,1,4} has η=1/3, I=[1/3,1/2], z_*=0, directly falsifying CEP's proposed exponent 2 in the nonsingleton case. S={0,1,2,5,6}, with η=1/4 and I=[1/4,3/8], is another example with the same strict improvement. The historical conjecture should remain marked refuted, not silently replaced.

In fact a complete exact finite census of the 127 supports of span q=2,...,8 (each containing both endpoints) finds z_*=0 for all of them, independently of positive weights. This is a finite combinatorial theorem. It cannot extend universally: S={0,1,2,3,7,8} (span q=9) has η=1/5, I=[1/5,2/5] and **z_*=1/10** exactly, with period 10 consisting of one wide gap and nine narrow gaps. Its eroded guard word has a narrow singleton and a narrow run of length three.

## 1. A geometric contraction more powerful than singleton removal

For a fixed dominant axis/index of support maximum t and width a≥μ t, all other selected indices have M≤t, with strict/weak threshold resolving ties. Their eligible indices form maximal runs, each consisting of consecutive guard intervals of width at most t. Fix one Cartesian product of such runs.

For each nondominant run of length one, choose any point in the closure of its unique guard. For every run of length two, choose the **common endpoint** of its two consecutive open guards. This point lies in the closure of either guard that the tuple could choose along that axis. These choices are fixed across the run product and may be summed to a single fixed real shift p. They are retained simultaneously, regardless of which of the two intervals a tuple uses.

For each selected tuple retain its actual open dominant interval and actual guards on all runs of length ≥3. Translate their Minkowski sum by p. It is an open interval of positive length at least a. It is a subset of the original selected open sum-window: for arbitrary open intervals (L_j,U_j), adding a point in the closure of each deleted interval to the remaining nonempty open sum moves the resulting lower endpoint no left of the original lower endpoint and its upper endpoint no right of the original upper endpoint. Its openness excludes the original extreme endpoints even if equality occurs. In particular no falsely closed endpoint is introduced and simultaneous length-two deletion is valid.

Since the original selected open intervals were pairwise disjoint, these smaller intervals are pairwise disjoint as well. Their enclosing hull has length at most a+tΣ_{ℓ≥3} ℓ (plus an irrelevant fixed translation), since each retained axis ranges within a contiguous run of ℓ eligible consecutive width≤t intervals. Thus the number of requests in this run product is at most
  1+(1/μ)Σ_{ℓ≥3}ℓ ≤ 1+(3/μ)Σ_{all runs}(ℓ−2)_+.

The inequality ℓ≤3(ℓ−2) for integers ℓ≥3 is exact, with equality for ℓ=3. A length-two run has *zero* cost in this refined upper, not a cost proportional to h−r.

Let R_j be the number of eligible runs of axis j and Z_j=Σ(ℓ−2)_+ its count of triple consecutive narrow positions. Summing the preceding bound over all Cartesian run products yields, for assignments to a fixed dominant index on axis j,
  P_j ≤ ∏_{i≠j}R_i +(3/μ)Σ_{u≠j}Z_u ∏_{i≠j,u}R_i.   (1)
If an axis has no eligible run, both sides give zero according to the literal sums (the collapsed empty product convention and Z=0 are harmless). The proof uses true open interval containment, not an abstract graph relaxation.

## 2. Symbolic third-occupancy stability

The enlarged state records q+1 bits, its edge records q+2 bits; offsets 0,1,2 each detect a guard's narrow status by testing all bits at S translated by that offset. The edge rewards are run start r=1 if guard 1 is wide and guard 2 narrow, narrow occupancy h=1 if guard 2 narrow, and h3=1 if all three are narrow. Periodic binary words and directed cycles realize one another exactly. Enlarging memory cannot change η: a cycle read in the enlarged graph gives a periodic word, and every original periodic word has an enlarged cyclic reading. The same applies to h_-,h_+.

As in the preceding secondary theorem, choose an exact potential for the primary weight den(η)r−num(η). All cycles attaining η use only tight edges, and every tight directed cycle attains η. On that finite tight graph optimize mean h3 to get z_*; finite maximum cycle-mean optimization is exact, rational and witnessed by a periodic word.

For a finite path, decompose into simple cycles and a bounded residual path. Each critical cycle's average h3 is at most z_*, while h3∈[0,1] on all edges. A noncritical simple cycle of length ℓ≤N=2^(q+1) loses at least 1/den(η) primary run-start count. Therefore with K≥N den(η) all cycles satisfy
  H3 ≤ z_*ℓ+K(ηℓ−R).
Summation and bounded corrections for the first two guards and residual path give
  Z≤z_* m+K(ηm−R)+O_S(1).                            (2)
The correcting constant is uniform over the binary word and thresholds. This holds also if m small by enlarging that constant. Combined-weight potential h3−z_*−K(η−r) is an equivalent exact certificate. For singleton/interval examples below z_*=0; since h3≥0, one valid potential with z_*=0 and the known η proves every critical cycle has no triple narrow subword. A nonnegative lower equality follows from existence of a primary critical cycle.

Likewise the corrected prior secondary theorem provides a fixed L sufficiently large that, uniformly at each threshold,
  0≤R/m≤η+O_S(1/m),  dist(Narrow/m,I)≤L(η−R/m)+O_S(1/m),
where distances use the two affine inequalities when averaging. Choose L≥1/η+1.

## 3. IID integration and exact upper formula

Work with finite iid k-site motif laws, m=k−q guards. Give each axis an independent uniform auxiliary U and assign each tuple uniquely to its lexicographically largest (M_i,U) axis/index. Condition on one prospective dominant index, drawn uniformly from a random motif, and on its auxiliary U. Each independently drawn other axis has a strict or weak binary threshold according to whether its U′<U; no physical gaps are perturbed. The average fraction h of eligible positions has the randomized probability-integral transform h=F(t^-)+U·Pr(M=t), uniform on [0,1]. Let r,z be the conditional mean fractions R/m,Z/m. By independence in (1), summing over prospective dominant indices and normalizing gives in the large-k variational limit
  Γ_d ≤ d∫ [r^(d−1)+(3/μ)(d−1)z r^(d−2)] dh
with a pointwise upper taken over all limiting feasible r,z. This is the same justified averaging and uniform finite error removal as in the corrected preceding proof; it holds over arbitrary motifs, even atomic gap distributions or exact ties. In the limit r≤R(h):=η−dist(h,I)/L and z≤z_*+K(η−r), and 0≤r≤η. Since the finite errors in both scalar constraints are O_S(1/m) uniformly over motif laws, compactness of the bounded pointwise feasible set and polynomial continuity at fixed d suffice to pass to this envelope. No limiting maximizing motif law is assumed.

With Δ=|I|, for t≥0 one has
  ∫_0^1 R(h)^t dh ≤Δη^t +2Lη^(t+1)/(t+1).            (3)
Indeed R=η on I and is affine of slope magnitude 1/L away from I; extend each nonnegative tail integral down to R=0 if the unit interval ends earlier. L ensures R≥0 on [0,1].

For the part with (η−r)r^(d−2), since 0≤r≤R≤η,
  (η−r)r^(d−2)≤(η−R)R^(d−2)+R^(d−1)/(d−1).         (4)
The second term bounds (R−r)r^(d−2) using the elementary maximization on [0,R]; d=2 is included with exponent zero. On I, the first term vanishes. On either tail, integrate both terms after mapping h to R and extending to R=0:
  ∫_0^η (η−R)R^(d−2)dR = η^d/[d(d−1)],
  ∫_0^η R^(d−1)/(d−1)dR=η^d/[d(d−1)].
Hence
  ∫_0^1 (η−r)r^(d−2) dh ≤ Δη^(d−1)/(d−1)
                          +4Lη^d/[d(d−1)].           (5)
Equations (3)–(5) directly bound the three terms of the iid envelope, yielding (A), including d=2. This is a stronger actual iid upper rather than a new exponent inferred from one motif sample. When z_*=0, Δ=0 the lower η^(d−1)/2 and (A) give the claimed bounded prefactor even if h_*>η. For Δ>0 and z_*=0 we assert the linear upper only.

## 4. Exact examples and finite support census

The standard-library verifier builds exact bit graphs. It computes candidate η by integer max-path-length dynamic programming (cycle mean), then verifies a primary rational potential and one actual tight directed cycle with literal periodic word, thereby independently certifying η without relying merely on that algorithm's output. It constructs the enlarged graph and verifies the combined integer weight den(η)h3−K[num(η)−den(η)r] has an exact feasible potential in all 127 supports with q=2,...,8. This proves z_*=0 in each case since all primary critical cycles have nonnegative h3 sum and zero primary deficit. No sampling is involved in the combinatorial census.

For the highlighted supports it independently verifies exact h endpoints by two combined tight-graph potentials and the literal periodic witnesses; the supports and rational endpoint triples are
  {0,1,2,5}: (η,h_-,h_+)=(2/7,3/7,3/7), period 0000001;
  {0,1,4}: (1/3,1/3,1/2), endpoint periods 001 and 000001;
  {0,1,2,5,6}: (1/4,1/4,3/8), endpoint periods 0001 and 00000001.
The exact potential certificates and these periodic witnesses prove both inequalities, not an extrapolation from observed periodic patterns.

At q=9 the explicit support S={0,1,2,3,7,8} refutes the tentative universal no-three principle. In the enlarged graph verify the primary feasible potential for η=1/5; literal period 5 (one wide gap followed by four narrow gaps) and period 10 (one wide followed by nine narrow gaps) both attain η. Their narrow occupancies are 1/5,2/5 respectively. Tight-graph potentials for rewards 5h−2 and 1−5h show these are the exact h endpoints. The period-ten word has exactly one three-narrow subword, and a feasible tight-graph potential for 10h3−1 shows maximal third occupancy is exactly 1/10. Thus this second new invariant is not universally zero, and the complete smaller census could not by itself support a universal claim.

Native controls additionally form actual rational moving-average intervals on random multi-axis stocks, choose actual dominant thresholds and run products including multiple length-two runs, and verify each shortened interval is contained in its original open window, and that disjoint original packs stay disjoint, the hull and ratio inequalities of §1, and the algebraic bounds (4)–(5). These controls are finite checks of the analytic arguments.

## 5. Revised conjecture policy

The earlier CEP formula assigning exponent 1 to all nonisolated critical singleton occupancies and exponent 2 to every nondegenerate critical occupancy interval is false. The new third-occupancy criterion is a theorem; it does not supply an exact replacement conjecture. The observation z_*=0 for every support through q=8 initially suggested a stronger universal symbolic no-three-run conjecture; the explicit q=9 support above decisively refutes that hypothesis too. Thus a genuine next invariant, not merely narrow occupancy, is necessary for this geometric upper mechanism. We do not propose a new exact polynomial lower law without additional geometric insight.
