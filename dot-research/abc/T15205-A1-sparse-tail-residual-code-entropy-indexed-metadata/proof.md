# A1 ANN: sparse tail codes attain sharp vanishing entropy, with constant-time indexed residual metadata

## Scope and sharper result

This is a variable-storage complement to the fixed-width alphabet lower in A1-ann-endpoint-nonuniform-logstar-codes and its heterogeneous extension. We use the same iid flat scalar normal-residual, query-scale-conditioned, fixed-k exact per-label reread model. In that model even the sharp log-star alphabet count does **not** imply a large average storage bit budget: almost all residuals are uninteresting, far from the favorable endpoint.

We prove a sharp Shannon entropy order for common independent scalar codes under bounded expected exact rereads in the usual bounded/local-scale regime, and give a succinct random-access construction with sublinear metadata bits across the stored labels.

With the previous notation D=(ρ_h/h)^q→∞, p=q/2+1, assume additionally
                    B_h (log D)^(1/p) → 0.               (1)
This ensures the relevant polylogarithmic normalized extreme window lies within the fixed physical grid domain. It holds, for example, at fixed query offset and bounded noise, including σ_h≈h. Under that condition:

- There exists an endpoint-adapted interval code with a single default bin of probability 1−Θ((log D)^(1/p)/D), a tower-refined rare prefix, and **bounded expected exact rereads** for fixed k.
- Any common measurable finite scalar code with bounded expected always-correct exact-ID rereads has Shannon entropy at least Θ((log D)^(1+1/p)/D) in the uniform residual law. Our default-bin construction has matching entropy order. For heterogeneous independent encoders the same lower holds on all but o(D) labels in the normalized projected unit ball, hence on its local average entropy; not globally across all n.
- Store only rare nondefault label IDs and their codes, using a succinct indexable dictionary for membership and rank. The resulting exact code metadata has expected
                  O(n (log D)^(1+1/p)/D) bits            (2)
matching the common-code lossless information entropy order, which is o(n), and O(1) per-label code lookup in the standard static word RAM model. Global known scale/cutpoint arithmetic and the main projected-vector data are separate. A simpler geometric unary-code option yields O(n) bits without the more restrictive local tail cutoff.

This is not an implementation in the user's database, nor an arbitrary graph-index space lower. The lower applies to lossless representation of the chosen independent scalar codes, not general lossy joint metadata or unmodeled query directions. The iid uniform normal model and known query-scale are essential; the preceding adversarial exact-read lower remains.

## 1. Strong local tail and a rare-prefix/default quantizer

Recall W_i=2d_h t_i/B_h iid uniform on [0,D], κ=B_h/(4d_h²), κD=σ_h/d_h≤1, normalized score S_i=||y_i||²+W_i+κW_i², kth true score S_{k,h}. The prior theorem proved a global actual tail
                 Pr(S_{k,h}≥t)≤exp(k-c t^a),
where a=min(q/2,1)>0, including saturation. In the local range 1≤t with B_h t≤c₀L² and t≤c₀D, the same proof gives the stronger exponent p=q/2+1:
                 Pr(S_{k,h}≥t)≤exp(k-c' t^p).             (3)
Indeed sites with ||y||²≤t/2 number ≥c D t^(q/2) in this range, and each succeeds if W≤t/4 (since κW²≤W), with probability t/(4D). Independent Chernoff gives (3). Under (1), every t up to a fixed multiple of (log D)^(1/p) lies in this range for sufficiently small h. The cutpoint scale is sufficiently local even if the full possible normalized-score range is much larger.

Let
                  T_D=ceil((K₀ log D)^(1/p)),
with a sufficiently large fixed constant K₀, so T_D<D for large D. Construct initial cutpoints 0,A, then tower growth a_{j+1}=ceil(exp(ε a_j^p)) with ε<c'/4, clipping the last prefix interval at T_D (A fixed sufficiently large for growth). Add a single final default bin [T_D,D]. All prefix cutpoints may be integer; rounding only contributes a fixed factor to exponent bounds. Number of prefix bins is O(log* D) as before (a p>0 tower dominates ordinary iterated exponential after fixed starting value). The code lower at each label is its actual bin's lower slack score as in the preceding exact procedure.

For t<T_D, the maximum upper endpoint Q_D(t) of bins starting at ≤t satisfies Q_D(t)≤C exp(ε t^p), by tower monotonicity and clipping. On score shells where S_{k,h}∈[j,j+1] and j+1<T_D, the previous second-moment/Cauchy argument uses the stronger local bound (3), giving a convergent expected-read sum, uniformly in D. In detail the deterministic-argument label count Z(j+1) with projected radius²≤j+1 and W≤Q_D(j+1) has mean ≤C (1+(j+1)^(q/2))Q_D(j+1) and second moment ≤mean+mean². Thus Cauchy gives a summable exp(ε(j+1)^p−c' j^p/2).

Now handle the actual default bin, whose upper endpoint D is enormous relative to T_D. For a score shell [j,j+1], all read labels have projected ||y||²≤j+1, so their count is bounded deterministically by C D(1+(j+1)^(q/2)), regardless of residuals. For j≥T_D−1, (3) at T_D−1 and monotonicity give
      Pr(S_{k,h}≥j) ≤ exp(k−c'(T_D−1)^p) ≤ C D^(−c'K₀/2)
for large D. Also use the global tail exp(k−c j^a). Split the shell sum at
                     J_D=ceil((K₁ log D)^(1/a))
with K₁ sufficiently large. From T_D−1 to J_D, the deterministic count bound times the first probability gives at most
                   O(D J_D^(q/2+1) D^(−c'K₀/2))=o(1)
by choosing c'K₀/2≥3. From J_D onwards, the global tail yields
   O(D Σ_{j≥J_D}(1+j^(q/2)) e^(−c j^a))=o(1)
by using e^(−c j^a)≤e^(−c J_D^a/2)e^(−c j^a/2) and taking c K₁/2≥3. This handles dependence of true stop score and code marks without assuming them independent. Hence the rare-prefix/default quantizer has bounded expected exact-score reads, with a negligible tail cost from the coarse default.

Only those labels with W<T_D are exceptions, of probability
                       π_D=T_D/D = Θ((log D)^(1/p)/D).
There are O(log* D) exception code choices. The scalar code entropy is therefore at most
     H₂(π_D)+π_D log₂(O(log* D))
                  = O((log D)^(1+1/p)/D),                (4)
where H₂ is binary entropy in bits and H₂(x)≤x log₂(e/x) for small x. The final default code is implicit for virtually every label. This is a storage rather than a worst-width alphabet bound.

## 2. Entropy lower without assuming contiguous or common code fibers

The lower works even for arbitrary heterogeneous independent finite measurable scalar encoders, using the actual finite no-small-score witness from our preceding proofs. Let code E_i(W_i) have most probable fiber F_i of probability 1−ε_i and infimum a_i. Since F_i⊂[a_i,D] and W uniform, a_i≤ε_i D. The lower tuple given this code uses the infimum in the strictly increasing scalar score, whether or not attained.

As established in the heterogeneous log-star supplement, an always-correct exact-ID algorithm must read every non-output label with code lower strictly below the actual kth score (a sufficiently close same-fiber value below the threshold is a genuine challenger); the kth score almost surely cannot equal any of the finitely many fixed code infimum thresholds. Thus if its expected reads are bounded by K, the expected lower-order candidate read count C is ≤K+k. This is independent of the geometry of the code fiber.

Take a label i with normalized projected ||y_i||²≤1, and suppose ε_i≤1/8. Then a_i≤D/8. Its largest fiber contains a subset of scalar values W≥2a_i+2 of Lebesgue length at least
          (1−ε_i)D−2a_i−2 ≥(1−3ε_i)D−2 ≥D/2
for large D. On this high-mark subset its actual score is >2a_i+1, whereas its lower code score is at most ||y_i||²+a_i+κa_i²≤1+2a_i. Let H_a be the event no actual true score≤2a_i+1. As proved in the earlier finite-event lower, uniformly for a_i≤D/8,
                      Pr(H_a)≥exp(−C(a_i+1)^p).
The high-mark fiber event avoids low score at its own label and is independent of all other labels' no-low-score events. It has probability at least 1/2. On H_a the lower scan must count this label. Thus
                  Pr(i counted in C)≥(1/2) exp(−C(a_i+1)^p).    (5)
This lower applies even if F_i is a noncontiguous measurable set.

Choose a small fixed λ>0 with C(2λ)^p<1/2. If a_i≤λ(log D)^(1/p), then for large D (5) gives probability at least (1/2)D^(−1/2). There are N∼V_q D near labels. Summing and using E C≤K+k shows only O_K(D^(1/2)) of the near labels can satisfy BOTH ε_i≤1/8 and such a small a_i. Hence, for all but o(N) near labels, either ε_i>1/8 or
                 ε_i≥a_i/D ≥λ(log D)^(1/p)/D.
If ε_i>1/8, the code entropy is bounded below by a positive constant using its largest probability (min-entropy bound). If ε_i≤1/8, grouping the most probable fiber versus the rest gives the Shannon entropy lower H₂(ε_i), which is increasing on this range. Consequently in both cases for these near labels,
                    H(E_i(W_i)) ≥ c₀ (log D)^(1+1/p)/D.   (6)
If the encoder is common across all labels, all these entropies are identical, so (6) applies to its actual per-label entropy everywhere. Combined with (4) it proves the sharp common-code entropy order. For heterogeneous maps, the near-label average obeys the same lower order, but extrapolation to all n would be invalid.

For a common deterministic scalar encoder the iid residuals induce iid codes; any lossless representation of that code sequence has information entropy nH. This is a lower on representing these correct codes, not a lower on arbitrary alternative joint metadata or on compression of only a selected subset of labels.

## 3. A concrete sparse random-access metadata representation

Fix the preceding common default-bin quantizer and a fixed order of n actual projected labels, relabeled 0,…,n−1. Let S be the random set of exception label indices whose residual W<T_D, and m=|S|. The remaining labels all have the same known default code. Store:

1. a static succinct indexable dictionary for S⊂{0,…,n−1};
2. the exception code indices in its sorted-member order, packed in ceil(log₂ M') bits per exception, where M'=O(log* D) is the prefix alphabet.

We may use the established Raman–Raman–Rao indexable dictionary theorem, *Succinct Indexable Dictionaries with Applications to Encoding k-ary Trees, Prefix Sums and Multisets* (SODA 2002, expanded ACM Transactions on Algorithms 2007), primary https://arxiv.org/abs/0705.0552 and https://www.imsc.res.in/~vraman/pub/soda02 . It stores an m-element subset of universe size n in ceil(log₂ binom(n,m))+o(m)+O(log log n) bits and supports in O(1) standard word-RAM time member-rank (returns the rank when the queried label is present, −1 otherwise) and select. Full predecessor/rank on nonmembers is unnecessary here: a single member-rank lookup tells whether the label is an exception and, if present, its packed array index. If not present return the default bin. Thus code lookup is O(1) RAM operations (not a physical IO timing claim). The established dictionary is used, not re-invented. An empty exception set needs just the empty-case representation.

Because each exception event is independent with probability π_D, m~Binomial(n,π_D). Expected space is bounded by
   E log₂ binom(n,m)+O(E m)+O(log log n)+E m ceil(log₂ M')
     ≤ n H₂(π_D)+O(nπ_D log M')+O(log log n)
     = O(n (log D)^(1+1/p)/D + log log n),
using log binomial≤nH₂(m/n) and entropy concavity. Since D=o(n) in the fixed physical-domain mesh (ρ_h→0, n/D≈constant·ρ_h^(−q)), the log-log overhead is negligible compared with n(log D)^(1+1/p)/D: for n≥D large, loglog(n)/(n/D)≤O(loglog D), whereas the latter polylog factor diverges faster. The lower information entropy nH from Section 2 matches this expected upper order (and gives the usual expected-length lower for prefix/uniquely decodable lossless representations), giving (2). With high probability m≤2nπ_D by binomial concentration since nπ_D→∞, so actual storage has the same asymptotic upper with high probability. Both expected and high-probability storage are o(n).

The cutpoint table is global, not stored per vector. Our normalized tower prefix and T_D may be integer cutpoints≤D, so their indices can be represented using O(log D) bits per cut (the final D and physical-to-normal scale are global model parameters). The extra O(log* D · log D) table bits are lower order than the main n(log D)^(1+1/p)/D term as D→∞ with n≥D. Exact arithmetic on physical scale parameters is part of the stated abstract model; real implementation must conservatively round score bounds and measure costs. No actual production data structure benchmark is supplied.

## 4. A simpler robust geometric variable-length code

For the more robust prior geometric bins a_j=2^j−1 clipped at D, let M be their count and write the reverse depth of a label as d_i=M−1−j_i. Under uniform W, for integer l≥1,
           Pr(d_i≥l)≤ min(1,2^(2−l)),
because D>2^(M−1)−1 for M≥2 and depth at least l means W<a_{M−l}. Thus
        E d_i=Σ_{l≥1}Pr(d_i≥l)≤1+1+Σ_{l≥3}2^(2−l)=3.
Encoding as unary 0^{d_i}1 uses at most 4 expected bits per label. Exponential tails give a uniform finite positive exponential moment of its length, so independent labels' total length is O(n) with high probability by the usual exponential Markov/Chernoff bound. This does not require the sharper local-scale condition (1).

For static random access, concatenate these unary codes and index the n delimiter-one positions. The difference of two consecutive select positions minus one returns the reverse depth of a label. An established succinct select/indexable-dictionary representation costs O(total bit length)+o(n)+O(loglog(total length)) bits in the word RAM, hence O(n) overall as above, with O(1) lookup. The sparse default quantizer is more space-frugal for a known local query scale; the simpler geometric code is robust to decreasing query scale and can be mirrored for opposite scalar directions as in the preceding theorem.

## 5. Exact controls and proper interpretation

Native controls verify integer geometric bin probabilities and unary length expectation bounds exactly; explicit sparse exception coding and member-rank reconstruction on finite rational examples; and the underlying large-bin high-mark/domain arithmetic. The succinct dictionary theorem itself is a cited established result, not a claim that our exact Python control implements its constant-time low-redundancy construction.

There are now three distinct storage notions: fixed/worst-width per-label bit alphabet (prior log-star theorem), Shannon entropy of the actual independent code distribution (this sharper vanishing entropy theorem), and a static sparse random-access representation of those code labels using a known dictionary. They must not be interchanged. The normal iid model and precise exact oracle semantics are explicit; testing whether actual ANN residuals have the required tails, scale stability and independent-code behavior is future engineering work.
