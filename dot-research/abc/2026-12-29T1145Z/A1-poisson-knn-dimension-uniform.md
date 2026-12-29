# A1 | Dimension-uniform kNN jitter law: the missing sqrt(d) in both adjacency precision scales

Strengthens the preceding two homogeneous-Poisson A1 results. The first gave matching dependence on k, local density and jitter with constants allowed to depend on fixed d; the second obtained the exact fixed-d small-jitter derivative and a sequential large-d coefficient. Here the two-scale law is uniform in **all d,k,δ with absolute constants**, not only separate limits. Model still fixed exactly: typical-source homogeneous PPP, labels preserved, all site and source displacements independent uniform in a Euclidean δ-ball. Not a claim about learned embeddings or correlated lattice quantization.

Let λ be intensity, v_d unit-ball volume, k≥1. Let R=(k/(λv_d))^(1/d) and D=number of old k-neighbor labels replaced in the new list. Define
y = sqrt(d) k δ / R.
There exist absolute constants 0<c<C<∞, independent of every d≥1,k,λ,δ, such that
c min(1,y) ≤ Pr(D>0) ≤ C min(1,y),
c min(k,y) ≤ E D ≤ C min(k,y).
At δ=0 both sides are zero. Hence the any-neighbor-change precision scale is R/(k sqrt(d)), and the constant-fraction-replacement scale is R/sqrt(d), with no growing-dimensional constant concealed in Θ. This agrees with the preceding exact derivative's d c_d∼sqrt(2d/π). The constants established here are not intended as practical numerical thresholds. The nonuniform adversarial-radius upper bound still holds separately under arbitrary bounded correlated perturbations; **the uniform improvement uses the iid isotropic jitter model**.

As before rescale λv_d=1, use Δ for scaled δ, R=k^(1/d), r=r_k, T_k=r^d~Gamma(k,1), and y=sqrt(d) k Δ/R. Conditional on r, prior k−1 radial volumes are iid uniform in [0,r^d] ordered, subsequent radial volumes independent rate-one Poisson process. Directions of all original labels are independent uniform on the sphere, independent of radial volumes, and source unit jitter J and other unit jitters V_i are independent uniform unit-ball. The displaced process remains homogeneous by the standard displacement theorem, used again for the final large-scale argument. These PPP facts and references are in the all-scale precursor.

## 1. Two elementary uniform directional facts

For any unit direction U independent of an isotropic unit-ball vector V, the even moments of UᵀV are bounded by (2m−1)!!/d^m. Indeed a uniform sphere point is G/||G|| for standard Gaussian G, with independent length and direction. Thus the directional sphere moment is (2m−1)!!/[d(d+2)...(d+2m−2)] by Gaussian and chi-square moments; multiplying by independent radius≤1 gives the ball bound. By symmetry and the exponential power series,
E exp(t sqrt(d) UᵀV)≤exp(t²/2).
For fixed unit directions U,W the independent-jitter relative radial difference
A=UᵀV−WᵀV'+(W−U)ᵀJ
therefore satisfies Pr(A≥s)≤exp(−d s²/12) for s≥0: the squared coefficient-norm sum is ≤1+1+4=6, and independent moment bounds yield exp(3t²) for sqrt(d)A; Chernoff gives the claim. This is uniform even after conditioning on the two original positions. The two relative errors themselves are not independent because of J.

For d≥2 two lower-probability facts are also uniform:
- for any fixed vector j with ||j||≤1 and any fixed a>0, a uniform sphere point U satisfies Pr(|Uᵀj|≤a/sqrt(d))≥c(a)>0;
- for a fixed unit u, a uniform ball V has Pr(uᵀV≥1/(2sqrt(d)))≥1/24; by symmetry the same for ≤negative threshold. A uniform sphere point has analogous sign-projection lower bounds (at a threshold 1/(2sqrt(d))).

For the small-ball fact choose j direction as first axis and write U=G/||G||. Independent events |G₁|≤a/2 and sum_{i=2}^d G_i²≥d/4 imply |U₁|≤a/sqrt(d). The chi-square event has probability bounded below by Paley–Zygmund: its mean d−1 and second moment (d−1)(d+1) give probability at least 1/12 of exceeding (d−1)/2≥d/4. If ||j||<1 the event is no harder. For the sign-projection facts, use E V₁²=1/(d+2) and E V₁⁴≤3(E V₁²)²; for d≥2, d E V₁²≥1/2, so Paley–Zygmund at half this mean yields probability ≥1/12 of |V₁|≥1/(2sqrt(d)), and symmetry divides by two. For sphere use its analogous moments (stronger). These are uniform constants without appealing to an asymptotic central limit theorem.

## 2. Uniform upper via the moved kth-label threshold

The deterministic outer shell r+4Δ is too wide by about sqrt(d) for a uniform high-dimensional bound. Instead use the **new distance t of the original kth label**, not the old numeric r. Let I count old neighbors other than kth now at distance >t; let O count old outsiders now at distance <t. Ties have probability zero. The number of points at new distance ≤t is k−I+O. If O≥I then only labels within this threshold can enter, so D≤O. If O<I everything within it enters and at most I−O additional labels enter above it, so D≤I. Thus
D≤max(I,O)≤I+O.
There is no spurious constant charge for the kth label itself moving across its old numeric radius.

Condition on r and the original positions. A distance change is no greater than 2Δ, so any candidate reversed relative to the old kth must have radial gap g≤4Δ. On the good event r≥16 sqrt(d) Δ, any such candidate radius r_i is at least r−4Δ≥r/2 and ≥4Δ. For direction U_i and relative vector η_i=Δ(V_i−J), ||η_i||≤2Δ:
0≤||r_i U_i+η_i||−r_i−U_iᵀη_i
=(||η_i||²−(U_iᵀη_i)²)/(||r_i U_i+η_i||+r_i+U_iᵀη_i) ≤4Δ²/r_i.
The denominator is at least r_i because r_i+U_iᵀη_i≥r_i/2. Two radial corrections differ by at most 8Δ²/r on these candidates. Hence reversal requires g≤Δ A+8Δ²/r with the appropriate fixed-direction shared-jitter expression A above, and has probability bounded by
exp[-((sqrt(d)g/Δ−1/2)_+)²/12]
on good r. Extend this upper bound to all g≥0 (actual reversal impossible beyond 4Δ).

Conditional on r, inner prior points have radial density d r_i^(d−1)/r^d ≤d/r. Using the tail bound and the variable s=sqrt(d)g/Δ, their expected reversed count is at most
C (k−1) sqrt(d) Δ /r
by integration of exp[-((s−1/2)_+)²/12] on [0,∞), an absolute constant. For outsiders the independent radial Poisson intensity is d(r+g)^(d−1). The relative growth (1+g/r)^(d−1)≤exp(d g/r)≤exp(s/16) on good r. Its product with the same Gaussian tail integrates to an absolute constant. Thus the expected outside-reversed count is ≤ C sqrt(d) Δ r^(d−1). Shared source dependence across candidates does not affect these first moments.

On bad r, use D≤k and Markov:
Pr(r<16 sqrt(d)Δ)≤16 sqrt(d)Δ E(1/r).
For k≥2, with α=1/d≤1, E T_k^(-α)≤[E T_k^(-1)]^α=(k−1)^(-α)≤2 k^(-α) by concavity. For k=1,d≥2, E T_1^(-1/d)≤∫_0^1 t^(-1/2)dt+∫_1^∞ exp(−t)dt≤3. Thus E(1/r)≤3/R uniformly except d=k=1, which is covered directly by the old bounded outer-volume mean 4Δ. Also E r^(d−1)≤k^((d−1)/d) by nonnegative concavity. Summing good and bad contributions gives E D≤C sqrt(d) Δ k/R=C y for an absolute C. Together with D≤k and Pr(D>0)≤E D, this proves both uniform upper bounds for all parameters.

## 3. Uniform lower at the small precision scale

Assume d≥2 for the moment, and 0<Δ≤c₀ R/sqrt(d), choose c₀=1/128. As in the precursor, the radial event
(k/2)^(1/d)≤r≤(16k)^(1/d)
has probability ≥1/16 by Paley–Zygmund and Markov, hence R/2≤r≤16R, and r is well above Δ. Work conditional on r in that event and any fixed source unit jitter J (||J||≤1). Choose thin shell width w=Δ/(32 sqrt(d)). Old inner shell (r−w,r] includes kth; outer shell (r,r+w] excludes it.

A label qualifies outward if |U_iᵀJ|≤1/(8sqrt(d)) and U_iᵀV_i≥1/(2sqrt(d)); qualifies inward for the same source-direction condition and U_iᵀV_i≤−1/(2sqrt(d)). These events have probability at least an **absolute positive constant** conditional on J, by Section 1 and direction independence of V_i. This avoids conditioning the whole high-dimensional source jitter to lie in a tiny ball. They are independent across different labels conditional on J and radii. For qualifying inner label relative radial change is ≥3Δ/(8sqrt(d)) because the radial correction is nonnegative. A qualifying outer label has change ≤−3Δ/(8sqrt(d))+4Δ²/r ≤−5Δ/(16sqrt(d)), since Δ/r≤2c₀/sqrt(d). Thus strictly all qualifying inner distances after movement exceed all qualifying outer distances, even allowing their old shell widths.

Let I_q,O_q be the respective qualifying counts (different from I,O in upper bound). Exactly as in the precursor min-count proof, D≥min(I_q,O_q). Conditional shell probability among k−1 old inner volumes is 1−(1−w/r)^d≥d w/(2r) when d w/r≤1, which holds here (use 1−exp(−z)≥z/2 on z∈[0,1]). Independent outward qualifications thin with absolute positive probability; for k≥2 the inner binomial mean is at least c k d w/r≥c' y (using r≤16R). The kth independently qualifies with constant probability. Outer Poisson thinned mean is ≥c d w r^(d−1)≥c' y (because r^(d−1)≥(k/2)^((d−1)/d)). All constants absolute. For y≤1, kth qualification times probability of any qualifying outer gives Pr(D>0),E D≥c y. For y≥1 in this small-scale regime k≥128, so both binomial/Poisson means ≥c y. Their second moments ≤mean+mean² and Paley–Zygmund plus conditional independence give constant probability that both counts are ≥c y, yielding E D≥c y and Pr(D>0)≥c. Conditioning radial event and then averaging over J preserves these absolute bounds.

## 4. Moderate jitter: use common squared-distance drift instead of a shrinking-radial-ball event

The old proof restricted all vectors to a small sub-ball in the medium regime, whose probability went to zero with d. We avoid that. Let c₀R/sqrt(d)≤Δ≤256R, d≥2. Condition on the same typical r event and arbitrary J. Then C₀=512 bounds Δ/r above, and Δ r/sqrt(d)≥ c₀ r²/(16d). Choose absolute small constants ξ=1/(128 C₀), a=c₀/1024, and use shell width w=a r/d. For r_i in either old shell, consider the common squared-distance threshold
B=r²+Δ²(1+||J||²).
Direct squared new distance is
r_i²+Δ²(1+||J||²)
+2Δ r_i U_iᵀ(V_i−J)−2Δ² V_iᵀJ+Δ²(||V_i||²−1).
For each label first qualify its V_i by
||V_i||²≥1−ξ/d,   |V_iᵀJ|≤ξ/sqrt(d).
The uniform ball radius is independent of its sphere direction, and the radius-squared event has probability 1−(1−ξ/d)^(d/2)≥1−exp(−ξ/2)>0; the directional small-ball fact in Section 1 gives an absolute lower probability for the second simultaneously. Thus the joint V event has absolute positive probability, albeit small. It implies ||V_i−J||≥1/2. Now condition on V_i,J; the independent uniform original direction U_i is qualified for an old insider if U_iᵀ(V_i−J)≥||V_i−J||/(2sqrt(d)), and for an old outsider if the opposite. The sphere projection fact supplies an additional absolute positive probability. All these events independent across labels conditional J and radii.

The leading normal term in the squared-distance expression has magnitude at least Δ r/(4sqrt(d)) (since r_i≥r/2). It dominates **all other differences from the common threshold**:
|r_i²−r²| ≤3 a r²/d ≤(48a/c₀) Δ r/sqrt(d) < (1/16) Δ r/sqrt(d);
2Δ²|V_iᵀJ|≤2 C₀ ξ Δ r/sqrt(d)= (1/64) Δ r/sqrt(d);
Δ²| ||V_i||²−1 | ≤Δ² ξ/d≤ (1/128) Δ r/sqrt(d).
Sum <1/4 of Δ r/sqrt(d), as required. Therefore all qualifying old insiders have new squared distance >B and all qualifying old outsiders <B. The large common Δ² drift is not mistaken for a discriminatory radial fluctuation.

Again D≥minimum of the qualifying counts. The inner shell radial-volume probability 1−(1−a/d)^d≥a/2; the outer shell mean (r+w)^d−r^d≥a r^d≥a k/2. Qualification has an absolute positive probability. Conditional mean counts ≥c k for k≥2, with kth contributor for k=1, yield E D≥c k and Pr(D>0)≥c by the same min-count Paley–Zygmund argument (k=1 directly require its qualification and at least one qualifying outsider, both constant probability). Because y≥c₀k in this regime, these are stronger than the needed capped lower bounds. No large-dimensional normal approximation and no vanishing-probability tiny-source-ball event have been used.

## 5. Large jitter and dimension one

For Δ≥256R apply the independent-label-overlap argument from the precursor with M=8^(1/d), b=M R. Marginal new process is PPP of same intensity independent of source shift. Pr(max(old r_k,new r'_k)>b)≤1/4 via Gamma mean. Off that event a retained label must be originally in B(0,b) and land in B(s,b); Campbell expectation ≤b^d(b/Δ)^d=M^(2d) k(R/Δ)^d=64 k(R/Δ)^d≤k/4. Therefore E retained≤k/2, E D≥k/2 and Pr(D>0)≥1/2. All constants are dimension-uniform (the bound is stronger than required for d≥2). 

For d=1 the previous all-scale theorem's proof already applies with its fixed numerical d=1 constants and y=x. These are absolute because no dimension varies. Alternatively the source's jitter may be conditioned to a small relative interval at constant probability 1D, then the same shell and medium effective-radius construction works. Combine the d=1 bounds, the small/moderate d≥2 construction, large jitter and uniform upper to obtain the theorem.

## 6. Exact independent arithmetic controls

Companion JS contains exact BigInt rational checks, not an empirical proof of the uniform probability bounds. It enumerates 316,646 permutations/k choices up to eight labels and verifies the new moved-kth-threshold charging D≤max(I,O) (independent of geometry). For 13 tested dimensions up to 4096, 208 exact even sphere moment coefficient comparisons verify the subgaussian moment majorant. Eleven perfect-square dimensions permit rational sqrt(d) for the exact inequality replay: 132 small-scale radial-shell separation inequalities, 176 medium-scale common squared-distance worst-error inequalities, 352 exact actual directional squared-distance checks, 256 exact radial-shell mass bounds. The shell inequalities explicitly include the endpoint precision scales, varying typical-radius extremities, and the upper medium Δ/R up to 256. Conditional projection probability proofs are analytical; the prior PPP synthetic traces and high-dimensional projection traces remain separate numerical observations.

New result: a dimension-uniform rebuilt-kNN perturbation law with absolute constants and high-dimensional sqrt(d) precision scaling. It is for independent isotropic uniform-ball jitter on homogeneous PPP data; adversarial/shared-correlated jitter, data clusters, finite window edge effects, and actual terminal recall loss remain separate. The two-scale phenomenon persists with the sharper dimension dependence.
