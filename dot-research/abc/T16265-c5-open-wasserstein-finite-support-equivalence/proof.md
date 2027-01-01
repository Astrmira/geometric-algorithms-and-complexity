# Every open subspace of Wasserstein probabilities has the same homotopy type as its finitely supported part

## Exact theorem

Let X be any metric space, not necessarily complete, bounded, or totally bounded. For 1 ≤ p < ∞ let P_p(X) be the Radon Borel probability measures of finite pth moment, with their Wasserstein W_p metric, and let P_fin(X) be the finitely supported measures on X itself, with the induced metric. For *every open subset U* of P_p(X), the actual inclusion

    j: U ∩ P_fin(X) → U

is a homotopy equivalence.

No compactification or completion of X is substituted. The proof moreover constructs a continuous inverse up to homotopy A: U → U ∩ P_fin(X), with both homotopies given by linear mixing of measures. On an initially finitely supported measure, the entire homotopy remains finitely supported. This is not necessarily a strong deformation retraction.

## Proof

The empty case is immediate. Fix x0∈X for moment estimates.

1. Finite measures are W_p-dense in P_p(X). Indeed, given μ and ε>0, first choose R large enough that ∫_{d(x,x0)>R} d(x,x0)^p dμ < ε^p/3. By inner regularity choose a compact K in the closed R-ball with μ(B̄(x0,R) \ K) R^p < ε^p/3 (choose R>0). Partition K into finitely many Borel sets of diameter at most η with a representative in each nonempty member, η^p<ε^p/3; send remaining mass to x0. The transport cost to the resulting finite probability is <ε^p. Completeness is not needed: every representative is in X. This construction is only a density argument, not a claimed continuous choice.

2. For μ∈U define a continuous positive radius b(μ)=min(1, dist_{W_p}(μ,P_p(X)\U))/8, using b=1/8 if the complement is empty. Since U is open, b>0; b is 1/8-Lipschitz. Cover U by V_ν=B(ν,b(ν)), ν∈U; these balls lie in U. Choose any finite probability a_ν with W_p(a_ν,ν)<b(ν). For μ∈V_ν, W_p(a_ν,μ)<2b(ν). Also b(ν) ≤ b(μ)+W_p(μ,ν)/8 < b(μ)+b(ν)/8, hence b(ν)<8b(μ)/7. Thus W_p(μ,a_ν)<16b(μ)/7≤(2/7) dist(μ,P_p(X)\U) when the complement is nonempty.

3. Metric spaces are paracompact. Choose a locally finite continuous partition of unity {φ_i} on U subordinate to the above cover (a locally finite refinement is enough; choose one controlling ν_i for each refined patch). Put A(μ)=∑_i φ_i(μ) a_{ν_i}. Locally this is a mixture of finitely many fixed finitely supported measures. Consequently A(μ) has finite support and finite pth moment. Joint continuity of finite mixtures in W_p for a finite list of fixed measures is elementary: couple common weights identically and transport the vanishing leftover weights using the finite product couplings. Here all a_{ν_i} are finite, so local continuity can even be checked in one finite simplex.

4. For finite mixtures the coupling bound W_p(∑w_i α_i,∑w_i β_i)^p ≤∑w_i W_p(α_i,β_i)^p follows by mixing arbitrarily near-optimal couplings. Applying it to the active a_{ν_i} and α_i=μ gives W_p(μ,A(μ))<16b(μ)/7. (The number of active terms is finite.) In the nonempty-complement case this is strictly less than dist(μ,P_p(X)\U), so A(μ)∈U. If the complement is empty this is automatic.

5. Define H(μ,t)=(1−t)μ+tA(μ). It has finite pth moment and is Radon. Joint Wasserstein continuity of mixtures of varying measures follows from the fixed-weight coupling bound, then from varying weights at fixed endpoints (the latter cost is at most |t−s| W_p(μ,A(μ))^p using a coupling of the transferred mass). Moreover W_p(μ,H(μ,t))^p ≤t W_p(μ,A(μ))^p, so H lies wholly in U. It joins id_U to jA. Restricted to U∩P_fin, it stays finite and joins id to Aj. This proves the theorem.

No infinite convex mixture is used. Local finiteness concerns the parameter space U, so there is no issue if X has no finite nets or if the supports grow without bound near the boundary of U.

## Printed open question and precise contribution

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, 2024, https://arxiv.org/pdf/2109.15061, §9 question 2, PDF page 48 (viewer index 47), asks whether the spaces constructed from all probabilities and their finite-support counterparts are homotopy equivalent for totally bounded X, in each of the p-VR and p-Čech families and for controlled invariants. Their symbols PX and P_fin explicitly use Radon probabilities on X itself (not X's completion), §2 PDF pp.9–10; finite p Wasserstein induces the weak topology on bounded X (PDF p.10). Definition 3.12 (PDF pp.20–21) defines controlled invariants by finite-space pushforward distortion and W_infty stability, and takes STRICT sublevels. Corollary 5.3 (PDF p.28) gives interleaving distance zero previously, not a same-scale homotopy equivalence.

For finite p, define diam_p(μ)=(∫∫d(x,y)^p dμ(x)dμ(y))^{1/p}; rad_p(μ)=inf_{y∈X} (∫d(x,y)^p dμ(x))^{1/p}. The first is 2-Lipschitz and the second 1-Lipschitz under W_p: for diameter take the product of one near-optimal transport coupling with itself and Minkowski; for radius apply Minkowski with each fixed y and infimize. No attained center or compact X is required. Hence their strict sublevels are open, and the theorem gives an affirmative answer to *both full finite-p branches* of printed question 2, indeed beyond total boundedness in W_p topology. It also proves the controlled-invariant branch whenever the particular i_X has open strict sublevels (e.g. is upper semicontinuous in the weak/finite-p topology, in particular weakly continuous). Since the inclusion is the actual natural inclusion at every threshold, this also gives a natural objectwise equivalence of the strict filtrations in the homotopy category, not merely equal barcodes.

This does NOT settle p=∞ or arbitrary controlled invariants. The latter only have W_infty stability, which does not imply weak upper semicontinuity: on {0,1} with distance 1, (1−ε)δ_0+εδ_1 converges weakly to δ_0 while diam_infty is constantly 1 and jumps to 0. This example demonstrates the missing openness, not failure of the proposed equivalence (both spaces are finite-support here).

Strictness matters for the general theorem: with X=[0,1], μ*=Lebesgue probability, i(μ)=W_1(μ,μ*), the closed zero sublevel is {μ*} and contains no finite-support measures. No extension to every closed sublevel is possible. This is a counterexample for arbitrary continuous functionals, not an assertion about the specific VR/Čech closed families.

The argument is an elementary application of metric paracompactness and convexity in optimal transport; no priority claim is made. It addresses only the stated finite-p and open controlled branches, not the full printed Q2 including infinity.
