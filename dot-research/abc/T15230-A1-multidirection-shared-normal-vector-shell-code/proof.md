# A1 ANN: the geometric price of a shared normal-vector code for all query directions

## Scope and sharp theorem

Previous A1 packets derived extremely small scalar query-conditioned residual-code alphabets and sparse entropy. Those scalar codes need only preserve the favorable endpoint for a particular query direction. Here we address an actual shared multi-direction normal-vector codec, with explicit upper construction and matching lower orders.

Let the projected stock be the q-dimensional h-grid in a fixed cube, q≥1, h→0. The normal residual vectors e_i are independent uniform in the b-dimensional ball σ B^b, with fixed σ>0 and b≥2. Queries are c=(u,δ n), fixed projected center u=0, fixed offset magnitude δ>σ, and any unit normal direction n∈S^{b−1}. Exact squared scores are ||x_i||²+||δn−e_i||² with stable IDs. The index stores each e_i through the SAME finite measurable scalar-or-vector code map E, which is independent of the current query direction and of other residual labels, but may know h,q,b,σ,δ. It also stores the projected positions. Actual residuals are read individually for exact reranking; joint full-vector metadata or graph links are not included. We require a uniform finite expected-read bound for every fixed n, not a simultaneous bound on the maximum random query cost over ALL n.

From A1-ann-normal-noise-extreme-dimension, the fixed-direction excess noise above m=(δ−σ)² has lower-tail exponent ν=(b+1)/2 and fixed coefficient c>0. Let p=q/2+ν, B=(h^q/c)^(1/p), ρ=√B, D=(ρ/h)^q=1/(c B^ν).

**Theorem.** Among such common finite normal-vector encoders permitting bounded expected fixed-k exact reads uniformly for all directions, the sharp alphabet order is
           Θ(B^(−(b−1)/2)) = Θ(D^((b−1)/(b+1))).          (1)
The sharp Shannon entropy per label under the uniform normal residual law is
                   Θ(B (log D)^(1+1/p)).                 (2)
A constructive shell codec attains both orders: one default deep-interior code, radial geometric bins in the thin relevant boundary shell, and progressively coarser spherical angular cells for deeper radial bins. It gives exact top-k labels/scores on every actual input and the bounded expected read property uniformly in n. For b=1 the angular sphere has only two directions and the previous mirrored scalar log-star result applies instead; (1) is explicitly b≥2.

These lower bounds are for a COMMON independent normal-vector code and every-direction expected correctness requirement, not heterogeneous or joint index codes, nor approximate NN or physical IO. This result makes precise why query-conditioned scalar storage savings do not directly extend to a shared vector codec when normal directions vary.

## 1. Geometric noise, score tail, and the independent-code lower semantics

Write d=δ−σ>0. For a residual e=r v (r=||e||, unit v when r>0), depth t=σ−r∈[0,σ], the exact excess normal noise relative to m is
          ξ_n(e)=f(t)+δ r ||n−v||²,     f(t)=2d t+t².    (3)
At r=0 the angular term is zero, so v is immaterial. This is the ordinary Euclidean expansion, with ||n−v|| chord norm on the sphere.

By rotational invariance, for any fixed n the lower-tail distribution F of ξ_n is the same. The prior smooth ball cap theorem gives
                 F(s)~c s^ν,     ν=(b+1)/2,
       c=V_{b−1}/[(b+1)V_b d σ^((b+1)/2) δ^((b−1)/2)].
The normalized y_i=x_i/ρ stock is a grid of density D. The kth true normalized excess score S_{k,h} obeys the finite local upper tail exp(k−c' T^p) as long BT≤s₀ fixed small, and beyond s₀/B an exponentially tiny bound e^{-Ω(h^{−q})}. All constants can be chosen uniformly in n because the residual law is isotropic. Also the event H_T that **no actual score is at most T** has probability
                       Pr(H_T)≥exp(−C(1+T)^p)           (4)
in that local range with each success probability ≤1/2. This is the independent finite product bound from the previous proofs: each site's low-score probability ≤F(BT), and their sum ≤C(1+T)^p by the projected lattice count; log(1−x)≥−2x. In the fixed scale model all T=O((log D)^(1/p)) fall in this range.

For any finite common code fiber F_E and fixed direction n, for the expectation lower we use the essential infimum normalized noise score given that code,
                  l_E(n)=ess inf_{e∈F_E} ξ_n(e)/B,
relative to the actual uniform residual law, ignoring zero-probability fibers. It is a valid lower almost surely. It may be unattained; every strict score inequality above it admits actual positive-probability same-code challengers. This avoids fictitious off-support or isolated null code points; the constructive upper retains its deterministic exact bound. Any exact-ID algorithm knowing the projected stock and codes but requiring individual residual reads must read each non-output label whose lower tuple lies strictly below the actual kth tuple: a same-code residual sufficiently close to its corresponding infimum would make it a genuine winner, changing only that label's hidden actual vector. Since actual scores for fixed n have a continuous distribution (the noise is absolutely continuous in the ball and the sphere-level sets have Lebesgue measure zero), the actual kth score almost surely avoids the finitely many fixed code lower threshold values. Thus the expectation of all labels with lower tuples no greater than the actual kth is bounded by K+k if an always-correct exact-ID algorithm uses at most K expected reads. This rules out a hiding-in-code shortcut with joint metadata; the latter are explicitly excluded. If actual scores are also requested, reading these candidate labels in increasing lower-score order is a valid exact threshold algorithm.

## 2. Alphabet lower: every thin-shell-touching fiber is small

Fix any code fiber F_E with positive-probability intersection with the physical thin shell t≤B (using fixed δ,σ,d, constants in physical units can be absorbed). For small h this shell is near the outer boundary and r>0. Pick e₀ in the measure support of the fiber restricted to that shell (nonempty because the intersection has positive probability); it lies in the closed shell, and each neighborhood has positive fiber measure. Align the query direction n=e₀/||e₀||. By score continuity the essential lower is no greater than the limiting score at e₀, even if e₀ itself is not a member of the measurable fiber. Then by (3), ξ_n(e₀)=f(t₀)≤C B. Consequently that code's normalized possible lower noise l_E(n)≤C. For every projected label with ||y_i||²≤1 bearing this code, its lower tuple score is ≤T with T=C+1 fixed.

Let P_E=Pr(e∈F_E), the uniform normal ball probability of this code. In the chosen n direction, the probability of its subset with ξ_n(e)/B>T is at least P_E−F(BT)≥P_E−C'/D. If label i takes a residual in this subset, its actual score exceeds T whereas its lower score is ≤T; this event also automatically excludes a low true score at i. It is independent of all the other labels' low-score events. On H_T the kth true score is>T, so such a label must be counted by the lower-order candidate procedure. Therefore for each near projected i,
       Pr(i counted and this high-mark fiber witness)
               ≥ (P_E−C'/D)_+ Pr(H_T).
By (4) the last probability is bounded below by a positive constant independent of h, because T is fixed. The normalized projected unit ball has N∼V_q D labels. Summing over them gives
          E candidate count in this n direction ≥ c D(P_E−C'/D)_+.
A uniform bound K+k on that expectation forces
                            P_E≤C_K/D.                    (5)
This argument holds for EVERY fiber with positive shell intersection; the chosen direction can vary with the fiber, precisely because the expected-read guarantee was required uniformly for all n.

The thin radial shell has uniform ball probability 1−(1−B/σ)^b=Θ(B). To cover it with code fibers each of probability ≤C_K/D requires at least Ω(DB)=Ω(B^{1−ν})=Ω(B^{−(b−1)/2}) distinct code values. This is the alphabet lower in (1). No requirement that a fiber be connected, spherical or radial is imposed.

## 3. Entropy lower from a thicker rare shell

Now take a thicker shell
                   t≤λ B (log D)^(1/p)
with λ>0 sufficiently small fixed. For every fiber with positive intersection, choose e₀ in the measure support of that restricted fiber and align n as before, so the essential lower is controlled by its continuous aligned score. Its normalized possible lower noise is ≤C λ (log D)^(1/p), because f(t)=2dt+t² and t→0. Let T=1+C λ (log D)^(1/p). The normalized lattice near-projection count remains at least c D. The probability of the fiber's high-mark part ξ_n/B>T is at least
                 P_E−F(BT) ≥P_E−C' T^ν/D.
By the same independent event argument and (4),
       E candidate count ≥ c D(P_E−C' T^ν/D)_+ exp(−C''(1+T)^p).
Choose λ small so the exponential factor is ≥ D^(−1/2) for all sufficiently large D (absorbing fixed additive terms). Uniform expected reads then imply
                            P_E≤C_K D^(−1/2),
since T^ν grows only polylogarithmically. All constants are uniform across fibers and directions.

The thicker shell has probability Θ(B (log D)^(1/p)). The total probability of fibers touching it is at least that amount. Each of those code probabilities is at most C_K D^(−1/2), hence its information −log₂ P_E≥(1/2)log₂ D−O(1). Summing their entropy contributions gives
          H(E(e)) ≥ c B (log D)^(1+1/p),
which proves the sharp lower in (2). This is directly an entropy lower on common code fibers, not a conversion of a worst-width alphabet bound.

## 4. Upper: an actual shared radial/angular shell codec

Use a fixed large constant K₀ and set R_D=(K₀ log D)^(1/p), t_max=B R_D/(2d). For sufficiently small h, t_max≪σ. All residuals with t≥t_max get ONE default code. Its certified lower excess noise is f(t_max)≥B R_D independent of n, by (3).

For residuals with t<t_max, quantize the normalized radial slack a=2d t/B by geometric bins a_j=2^j−1 clipped at R_D. If the bin lower is a_j, its physical depth lies in [t_a,t_b] with t_a=B a_j/(2d), t_b≤B(2a_j+1)/(2d), and r_min=σ−t_b≥σ/2. In EACH such radial bin assign the residual direction v to a spherical covering cell whose center u_j is within chord radius
                η_j = sqrt(B(a_j+1)/(δσ)).                (6)
These radii are all o(1) because B R_D→0. A sphere S^{b−1} has a covering by O_b(η_j^{−(b−1)}) centers for such chord radius: take a maximal separated set and pack disjoint half-radius caps, or cover by coordinate charts with mesh proportional to η. Assign nearest-center cells with fixed tie, giving measurable shared code (radial bin, angular center). Neither radial nor angular code depends on query direction.

For any query n, from this code compute the certified actual excess lower score
          L_n(e code)= f(t_a)
                + δ r_min ( ||n−u_j||−η_j )_+².           (7)
It is valid because t≥t_a, actual radius r≥r_min, and actual angular chord ||n−v||≥(||n−u_j||−η_j)_+ by triangle inequality; all terms nonnegative. This lower may be less than the exact code infimum, which is harmless for correctness. A square-root-free alternative valid lower is
  L'_n=f(t_a)+δ r_min max(0, (1/2)||n−u_j||²−η_j²),
because ||n−u_j||≤||n−v||+η_j implies ||n−v||²≥(1/2)||n−u_j||²−η_j². This form is especially convenient for squared-score arithmetic.

Crucially, for EVERY residual in the shell and every n, the actual noise score is bounded by a fixed factor of its code lower plus O(B). First,
      f(t)≤(2d+σ)t ≤C B(2a_j+1) ≤C' f(t_a)+C'B
since f(t_a)≥B a_j. For the angular term, write s=||n−u_j||. Then
  ||n−v|| ≤s+η_j ≤(s−η_j)_+ +2η_j,
so
  δ r||n−v||²
       ≤δσ[2(s−η_j)_+²+8η_j²]
       ≤4 δ r_min (s−η_j)_+² +8 B(a_j+1),
using r_min≥σ/2 and (6). Because B a_j≤f(t_a), combining gives the deterministic bound
                     ξ_n(e) ≤ C L_n(e code)+C B.         (8)
The same comparable upper (8), with another fixed constant, holds for L'_n: writing b_0=max(0,s²/2−η_j²) gives s²≤2b_0+2η_j²; hence actual angular chord²≤2s²+2η_j²≤4b_0+6η_j². Multiply by δσ, use r_min≥σ/2 and δσ η_j²=B(a_j+1), and combine with the radial bound. Constants depend only on fixed δ,σ and dimension, not h,n,actual direction. This is the key simultaneous guarantee; merely quantizing the angular coordinate uniformly at coarse resolution would not imply it.

Combine L_n with exact projected squared radius, and run the standard lower-order exact-score scan. It always returns true top-k. Every nondefault read label has code lower tuple ≤true kth, so by (8) its actual normalized score is ≤C(S_{k,h}+1). There are only that many actual low-score labels; use the earlier rare-score count upper/second moment at deterministic t and the local exponential kth-score tail. On shells S_{k,h}∈[j,j+1], take the comparison count at actual score C(j+2). For C(j+2)B≤small fixed s₀ its expected count is bounded by C'(1+j^p) and its second moment by that mean plus its square, as a sum of independent marks. Cauchy–Schwarz with exp(k−c'j^p) yields uniformly summable expected read contributions. Beyond that local cutoff use the full stock count n times the exponentially tiny e^{-Ω(h^{−q})} tail. This proves a uniformly finite expected number of nondefault reads.

A default code can be read only if S_{k,h}≥R_D. There the deterministic projected count is at most C D(1+j^(q/2)) on shell [j,j+1]. The local tail exp(k−c'j^p) from R_D to s₀/B makes the sum o(1) after choosing K₀ large; beyond s₀/B again n e^{-Ω(h^{−q})}. Thus default expected reads are negligible, and the full shared code has the claimed uniform bounded expected exact-read count. All probabilistic constants are direction-uniform by isotropy; inequality (8) itself is pointwise uniform in n.

### Alphabet and entropy upper

Across radial bins, the number of angular centers is
   O_b(Σ_j [δσ/(B(a_j+1))]^((b−1)/2))
      = O(B^{−(b−1)/2} Σ_j 2^{−j(b−1)/2})
      = O(B^{−(b−1)/2})   since b≥2.
Adding the one default code is negligible. This matches the lower (1). Progressively coarser angular precision at larger radial depth is essential for avoiding an unnecessary multiplicative number-of-radial-bins factor. The angular cells are independent of n, so this is a genuine shared codec.

The shell exception probability is
    π=1−(1−t_max/σ)^b = Θ(B (log D)^(1/p)).
The entropy of the shared code is ≤H₂(π)+π log₂(O(B^{−(b−1)/2})), because all deep residuals share the default. Since log D=ν log(1/B)+O(1), this is O(B (log D)^(1+1/p)), matching (2). It is the entropy of the actual common uniform residual law, not fixed-width bits per vector.

As before, store exception label IDs in a known static succinct indexable dictionary with membership/rank and their packed code indices in sorted-member order (Raman–Raman–Rao theorem cited in the previous sparse metadata packet). Since codes are iid for common map, expected storage O(n H₂(π)+nπ log alphabet+loglog n)=O(n B (log D)^(1+1/p))=o(n), with O(1) per-label code lookup in the abstract RAM model. This matches the common-code entropy order. The angular/global table can also be generated using explicit normalized coordinate charts: for each dominant coordinate sign, directions are normalized (±1,z) with z∈[-1,1]^(b−1), and a rational mesh of size proportional to η_j covers them since normalization on vectors of norm≥1 is Lipschitz. This gives centers represented by chart and integer grid indices, O(log(1/B)) bits per center, and O(B^{−(b−1)/2} log(1/B)) table bits, lower order than n B(logD)^(1+1/p) because n≈constant·B^(−p), q≥1, p−1=(q+b−1)/2. Exact physical-scale arithmetic and actual access costs are still implementation questions.

## 5. Proper scope and native controls

For b=1 the sphere consists of two directions; common mirror refinement of the scalar endpoint tower code gives the earlier Θ(log* D) alphabet order (at least one direction forces its scalar bound), and the scalar sparse entropy law is recovered. The geometric-series angular count proof in Section 4 explicitly uses b≥2.

For non-spherical noise supports, varying query directions may probe different faces and different local tail constants; no universal shared code law for all such bodies is claimed. The uniform sphere here is a meaningful exactly defined multi-direction model. All expected read bounds are for each fixed direction with one common code, uniformly in that direction, not a simultaneous supremum of random read costs after seeing all residuals. Arbitrary HNSW or joint residual-dependent graph metadata remain outside the oracle; there are no production latency/recall measurements.

The exact verifier checks radial/angular lower inequality and comparable actual score on rational unit-sphere directions, the integer spherical chart mesh coverage, and actual exact top-k lower-order scans for finite rational flat data and several query directions using one shared shell code. Independent rational shell-probability and angular-count arithmetic controls supplement the analytic proof; they do not simulate the asymptotic iid law.
