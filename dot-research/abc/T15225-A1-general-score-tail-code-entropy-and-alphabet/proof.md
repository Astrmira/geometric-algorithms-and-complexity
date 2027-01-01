# A1: general lower-tail exponent governs optimal exact-reread code entropy

## Scope and theorem

This unifies the A1 normal-noise extreme dimension, log-star alphabet, and sparse entropy results beyond the special uniform scalar residual. Keep the actual flat projected q-grid of mesh h in a fixed cube, fixed k, independent iid scalar **normal score excess** ξ_i≥0 with continuous distribution F. Assume a fixed regular lower tail
                       F(s)~c s^ν,  c,ν>0, s↓0.
The actual scores are ||x_i||²+m+ξ_i, where m is fixed known. Encoders may be query-conditioned independent finite measurable maps of each scalar ξ_i, with exact single-label reads and no joint metadata. This includes normal support distributions whose lower-tail ν was derived in A1-ann-normal-noise-extreme-dimension (smooth convex boundary, normal ball, strict active polytope face).

Put p=q/2+ν, B=(h^q/c)^(1/p), ρ=√B, D=(ρ/h)^q=1/(cB^ν)→∞. Then:

1. The sharp maximal alphabet order for bounded expected fixed-k exact rereads is Θ(log* D), even among arbitrary heterogeneous independent finite scalar encoders. The upper uses a common tower prefix and one default tail bin.
2. The sharp Shannon entropy of a common finite scalar code allowing bounded expected rereads is
                        Θ((log D)^(1+ν/p)/D).             (1)
For heterogeneous codes the same lower holds on all but o(D) of the near projected labels with ||x_i/ρ||≤1, hence their local average, not the global average.
3. The construction's nondefault labels have probability Θ((log D)^(ν/p)/D). The earlier sparse indexed-dictionary construction consequently represents all codes in expected O(n (log D)^(1+ν/p)/D)=o(n) bits with O(1) static RAM code access (known global scale/cutpoint table). No new succinct dictionary algorithm is claimed.

This is a fixed F regular-variation theorem; no growing-tail parameter beyond h is needed. The code is of the scalar score excess for this query condition, not a joint vector residual codec supporting arbitrary normal directions simultaneously. The results are exact individually-read models, not production ANN latency or approximate recall bounds. An atom at zero (ν=0) is outside this statement and can yield qualitatively different behavior.

## 1. Normalized tail and exact read semantics

Let y_i=x_i/ρ, W_i=ξ_i/B. The normalized score is S_i=||y_i||²+W_i, and the normalized lattice mesh h/ρ has density D. Choose small fixed s₀>0 so that for 0≤s≤s₀,
            c₁ s^ν ≤ F(s) ≤ c₂ s^ν,
with c₁,c₂>0 and F(s₀) small. Hence for normalized t with Bt≤s₀,
                C₁ t^ν ≤ D F(Bt) ≤ C₂ t^ν.              (2)
For t≥1 in a possibly smaller local range Bt≤s₀ (also s₀≤L²), the earlier count proof gives
    Pr(S_{k,h}≥t)≤exp(k−c' t^p).
Beyond s₀/B, monotonicity gives an exponentially small tail e^{-Ω(B^{−p})}=e^{-Ω(h^{−q})}. This suffices despite potentially unbounded ξ because the total exact-read count is ≤n=O(h^{−q}). For the no-small-score lower, if Bt≤s₀ and F(Bt)≤1/2, each success probability ≤1/2 and their sum ≤C(1+t)^p by lattice upper counts and (2). Thus the probability H_t that *all* actual scores exceed t obeys
                   Pr(H_t)≥exp(−C(1+t)^p).              (3)
These are independent finite Bernoulli product bounds, not merely asymptotic PPP approximations.

For each label's code fiber, take the infimum of its normalized score noise W as its lower noise value. As in the preceding heterogeneous-code theorem, even if the infimum is not attained, any non-output label with lower tuple strictly below the actual kth score can be changed within that same fiber to become a true winner. There are finitely many predetermined lower score values and the actual score distributions are continuous, so equality with the actual kth score is almost surely absent. An always-correct exact-ID algorithm with bounded expected reads K therefore implies bounded (≤K+k) expected lower-order scan count C (all lower tuples≤true kth tuple). Conversely the lower-order scan always obtains exact scores. This is the independent per-label read oracle assumption.

Sorting each label's distinct code fiber infima and using them as ordered interval cutpoints yields, almost surely, a contiguous interval quantizer with no additional code values and every new lower at least the original lower. If the support is unbounded, the last interval extends to ∞; if there are unattained end values or support gaps, the finite set of cutpoint equalities has zero mass by continuity. Infima are in normalized score units, so no inverse-CDF continuity is assumed. Thus for the alphabet lower we may replace arbitrary finite maps by label-specific ordered score bins while keeping E C bounded. For the entropy lower we work directly with arbitrary fibers.

## 2. Upper: rare-score prefix and one default tail

Choose
                 T_D=(K₀ log D)^(1/p)
with sufficiently large fixed K₀. Because B decays polynomially in h and D grows polynomially, BT_D→0, so all required local estimates hold. Construct initial interval cutpoints in normalized W score units by a fixed start A then tower steps a_{j+1}=exp(ε a_j^p), clipped at T_D, followed by one default bin [T_D,∞). Choose ε ν<c'/4. These cutpoints use O(log* D) values by the earlier elementary tower count. Integer ceilings can be used with harmless constant adjustments; a final cutoff T_D or its integer ceiling is known globally.

For deterministic threshold t<T_D, the upper endpoint Q(t) of bins starting at ≤t obeys Q(t)≤C exp(ε t^p) and Q(t)≤T_D. A read label on S_{k,h}≤t must have projected ||y||²≤t and mark W≤Q(t). By (2) its count's expectation is bounded by C(1+t^(q/2)) Q(t)^ν; its second moment by the mean plus its square, since this comparison count uses independent marks at deterministic t. Apply Cauchy–Schwarz on each shell S_{k,h}∈[j,j+1] below T_D, and the local upper tail exp(k−c'j^p). This yields a summable bound with exponent ε ν(j+1)^p−c'j^p/2, uniformly in h. Dependence of the actual adaptive threshold and the marks is not ignored.

In the default-tail region S≥T_D−1, possible reads are at most the deterministic projected lattice count C D(1+S^(q/2)), or n. For integer j from T_D−1 to s₀/B, sum this count bound times exp(k−c'j^p). Since ∑_{j≥R}(1+j^(q/2)) exp(−c' j^p)≤C exp(−c'R^p/2), taking K₀ large makes the tail multiplied by D tend to zero. Beyond s₀/B the bound n exp(−Ω(h^{−q})) is negligible. Thus the lower-order algorithm has bounded expected exact reads, even with potentially unbounded actual ξ.

The exception probability is
                 π=F(BT_D) ~ T_D^ν/D
                    =Θ((log D)^(ν/p)/D).
Its code entropy is at most H₂(π)+π log₂(O(log*D)), giving the upper (1). Store exceptions in a static indexable dictionary (Raman–Raman–Rao as cited in A1-ann-sparse-tail-residual-metadata), with prefix-code array in member-rank order. The same binomial count argument gives expected O(n H₂(π)+nπ log log*D+loglog n)=O(n(logD)^(1+ν/p)/D) bits, with O(1) code access and high probability same upper since nπ→∞. Here n/D→∞, so global cutoff/lookup overhead is lower order in the same abstract static RAM model. This is an established dictionary application, not a new dictionary implementation.

## 3. Arbitrary independent code entropy lower

Fix a label in the normalized projected unit ball. Let F_i be its most probable code fiber (now a set of actual normalized score-noise values W), probability 1−ε_i, and a_i=inf F_i. Since the W distribution is continuous, its cumulative probability below a_i is exactly F(Ba_i) and hence
                           F(Ba_i)≤ε_i.                  (4)
If ε_i≤ε_* for a sufficiently small fixed constant ε_*, then a_i is in the small-tail range and (2) implies a_i^ν≤C ε_i D. Enlarge/reduce ε_* and take h small so also T_i=2a_i+1 has BT_i≤s₀ and F(BT_i)≤1/2. In particular F(B(2a_i+2)) ≤ C'(a_i+1)^ν/D ≤ C''ε_i+o(1).

Choose ε_* even smaller if needed. The probability of the subset of this largest code fiber with W≥2a_i+2 is at least
           1−ε_i−F(B(2a_i+2)) ≥1/2.
On that good subset its lower score at this near-projection label is at most 1+a_i≤T_i, while its actual score is >T_i. The high-mark event automatically avoids a small score at this label. It is independent of all the other labels' no-small-score events. Consequently by (3),
          Pr(i counted by the lower scan) ≥ (1/2) exp(−C(a_i+1)^p).
No contiguity or attained infimum is needed for this actual-fiber witness.

Choose fixed λ>0 small enough that C(2λ)^p<1/2. Any such near label with ε_i≤ε_* and a_i≤λ(log D)^(1/p) contributes at least (1/2)D^(−1/2) read probability for large D. There are N∼V_q D labels in the unit projected ball. Bounded E C≤K+k implies only O_K(√D) of them can simultaneously have small ε_i and such a small infimum. For every other near label, either ε_i>ε_* giving a positive constant entropy lower by its largest code probability, or a_i≥λ(log D)^(1/p) and hence by (2),(4),
                    ε_i≥C₁ a_i^ν/D
                         ≥c₀ (log D)^(ν/p)/D.
Grouping the dominant code fiber versus the rest gives entropy ≥H₂(ε_i); in the small ε regime this is ≥c (log D)^(1+ν/p)/D. Thus all but o(D) near labels, and their local average, obey this entropy lower. If the independent scalar encoder is common, their entropy is identical at all labels, proving the sharp common-code lower (1). A lossless representation of the full independent code sequence has information entropy nH in that common case; this is not a claim about arbitrary lossy metadata or globally averaged heterogeneous codes.

## 4. Alphabet lower via probability-scale bin endpoints

For each label use the interval replacement of Section 1. In an interval [a,b) of normalized score noise (possibly b=∞) define probability-scale endpoints
                   A=D F(Ba),    Q=D F(Bb) (Q=D if b=∞).
Consider only its start A≤ε_*D with ε_* sufficiently small as above. Equation (2) and continuity give a≤C A^(1/ν) (with a=0 allowed). For a near-projection label, the event W∈[2a+2,b) has probability
      [F(Bb)−F(B(2a+2))]_+ ≥ [Q−C'(A+1)]_+/D.
It forces actual score above T=2a+1, lower score≤T, and is independent of the other labels' no-small-score events. By (3) and a≤C A^(1/ν), its read-probability contribution is therefore at least
       [Q−C'(A+1)]_+/D · exp(−C''(A+1)^(p/ν)).
For each label the witness mark sets from distinct bins are disjoint. Summing bin terms within each i and then over near i repeats the heterogeneous proof: bounded total expected reads guarantees at least any fixed (1−γ) fraction of near labels have their own sum of nonnegative unnormalized terms bounded by a constant depending on K,γ. At each such label EVERY own bin start with A≤ε_*D obeys the recurrence
       Q ≤ C'(A+1)+C_K exp(C_K(A+1)^(p/ν)).
The successive A,Q are ordered probability-scale cutpoints (they can coincide across support gaps, which never helps reach positive probability range). Each application increases log* by at most a fixed constant, as proved for the original tower recurrence. Starting at A=0 and reaching ε_*D therefore takes Ω(log* D) bins. The arbitrary finite encoder has at least as many values as this interval replacement. The upper in Section 2 matches, proving the claimed maximal alphabet order and local fraction lower. This does not rely on strict monotonicity of the CDF or a continuous generalized inverse, only its stated near-zero regular tail and global no-atom continuity.

## 5. Real geometric implications and limits

Recall the preceding normal support geometry:
- query in a smooth b-dimensional normal noise support: ν=b/2;
- query strictly outside a smooth convex support: ν=(b+1)/2;
- strict complementarity at a codim-m face of a b-dimensional polytope: ν=(b+m)/2.

Thus the same face geometry which controls the extreme hazard effective dimension q+2ν also controls the optimal sparse-code entropy logarithm exponent 1+ν/(q/2+ν). This is a structural link between local normal support geometry, exact reranking extremes and compressed normal score metadata. The law is for a fixed query-conditioning scale and scalar score encoding. A real multidimensional normal vector will have different score functions for different query directions; simultaneously encoding them under a shared bit budget is not settled by this theorem.

The native controls verify exact rational instances for ν=1,2,3 of the local tail normalization, default cutoff probabilities, and probability-scale bin lower event arithmetic. They are finite algebraic checks; general fractional ν and arbitrary fixed regular variation are proved analytically above. These are not performance tests on real embeddings.
