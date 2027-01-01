# B4: fixed-error Gaussian information-spectrum law for minimum histogram menus

**Status: PROVED** final precision refinement of original RAT histogram menu model at m=4n, both uniform and weighted p=13/25 targets. For each fixed 0<δ<1 let S_δ be minimum number of starting shapes giving TV≤δ in the original model with at most12n legal endpoint swaps, equivalently minimum number of degree histograms covering ≥1−δ. Put L=ln n,
 μ_j=n e^−12·12^j/j!,
 A_n=(1/2)Σ_j log⁺ μ_j,
 J_n=# {j≥0 : μ_j≥1}.
Then J_n∼L/log L, and
 log S_δ(n)=A_n−L + (1/2)ln(2πe) J_n
                 + sqrt(J_n/2) Φ^−1(1−δ) + o(sqrt(J_n)).
One common menu for both target laws can attain this precision at error≤δ. For error o(1) there is a common menu with log size A_n−L+(1/2)ln(2πe) J_n+o(J_n) (quantile must diverge rather than fixed δ). No efficient construction, solution preserving transformation, reduction or NP/B2 statements. This packet refines preceding exact sum A_n−L+o(L); it keeps A_n exact, not a coarser Lambert W approximation.

## 1. Transfer from reference allocation: checked exact scope of main theorem

Read original `paper/geometric-transversals/chapters/20-degrees.tex`, Theorem [Degree histories], label `thm:degree-history`. Its unlabelled conclusion: for fixed m/n→c∈(0,∞), if at most ηn original slots lie in bins smaller than fixed M0(c), the slot-bin full named-degree-vector histories of null and weighted alternatives have TV o(1); in particular every fixed partition with number B=o(n) does. This is the actual distinct-within-triple fixed-count experiment, not just a Poissonized or independent-edge model. Taking a single bin of all m=4n slots gives TV o(1) between the named total degree vectors of the two original laws. Mapping named degree vector to unlabeled histogram cannot increase TV. That is precisely our use of the already established main theorem; no use of its labelled recovery or small-bin converse or new claims about other observations. We have independently also derived several lower-precision histogram comparisons earlier, but this exact TV statement is sufficient to transfer the fixed-error information-spectrum quantile below.

Let P_U be reference occupancy histogram law of t=12n IID uniform endpoint IDs on n vertices, allowing within-slot repeats. We additionally verify independently that the actual null (internally distinct slots) degree histogram TV distance to this reference is o(1). Partition the t positions into m triples; E event no equal pair inside any triple. Pr(E)=[(n)_3/n³]^m→e^−12>0. Given the named load vector D, conditional uniformly permute its multiset of t token names; let g(D)=Pr(E|D). We prove Var(g)=O(1/n). Under reference resample one token name. Couple uniform permutations of the old/new multiset by using the same permutation of token positions, marking the one changed token. The E indicator can differ only if this marked position has one of its at-most-two partners matching its old or new name. Given old/new arrays, number of other tokens matching either name O(D_*), so probability over uniform permutations ≤2D_*/(t−1). Under independent uniform draws and one independent replacement, E D_*²=O(1) since counts in t−1 other names for one/two independent specified names have binomial second moments O(1) at t=Θ(n) (if old=new, zero difference but same bound). Efron–Stein independent-coordinate variance inequality thus Var(g)≤O(t/(t−1)²)=O(1/n). Conditional load law given E has likelihood g/Eg relative to reference; expected absolute deviation ≤sqrt Var(g)/Eg=o(1). This proves TV o(1) for named loads, hence histograms. Actual null triple draws are exactly endpoint draws conditioned E, after forgetting within-triple ordering. 
Combining this direct bound and main Degree histories one-bin case, both actual shape histogram laws P_0,P_1 have TV distance o(1) to P_U. We only need this **fixed δ** closeness, not an exponentially accurate pointwise probability comparison. In particular large-deviation or tiny-error menu assertions do not follow from this alone without suitable concentration; below we only claim fixed δ and existence of some o(1) error sequence.

## 2. Exact reference information law and growing threshold count

The reference histogram H=(H_j) distribution equals independent Z_j~Pois(μ_j), conditioned on the exact totals (Σ Z_j,Σ j Z_j)=(n,12n), by the occupancy identity already proved in B4. Let
 p_c = Pr(Pois(n)=n) Pr(Pois(12n)=12n) ∼ [2π n sqrt(12)]^−1 .
Then for any feasible h, 
 P_U(h)=∏_j Poi_{μ_j}(h_j)/p_c,
 I_U(h)=−log P_U(h)=Σ_j I_{μ_j}(h_j)+ln p_c,
 I_μ(k)=−ln Pois_μ(k).
Here logarithms natural, ln p_c=−L+O(1), product well-defined as Σμ_j=n, finitely many nonzero h_j. 
Let K=J_n−1 be largest integer with μ_K≥1. For n sufficiently large, initial μ0→∞, ratios μ_{j+1}/μ_j=12/(j+1) increase then decrease, so μ_j≥1 precisely for j=0,…,K. In previous packet `b4-histogram-menu-additive-log-lambert-law-proof.md` §5 we proved K∼L/log L by Stirling; no finer count needed here. In particular J→∞ and K→∞.

## 3. Conditional distribution of high histogram counts is asymptotically untouched

Let b=b_n=⌊J^{1/8}⌋ (at least2 eventually), so b→∞ and b=o(sqrt J). Split independent Poisson histogram counts into low indices j<b and high indices j≥b, independent. Let S=(Σ_{j<b} Z_j, Σ_{j<b} j Z_j) be low two-total vector, T the corresponding high vector. Total mean E(S+T)=(n,12n). Tail variances of (T−ET)/sqrt n vanish:
 n^-1 Σ_{j≥b} μ_j (1+j)² →0 because μ_j/n=Poi_12(j) and its second moment finite. Thus T−ET=o_P(sqrt n).

We prove a uniform central two-dimensional lattice local limit estimate for S. Covariance per n:
 Σ_n=n^-1 Σ_{j<b} μ_j (1,j)^T(1,j)→Σ=[[1,12],[12,12+12²]], det Σ=12>0.
Fourier inversion for integer vector s:
 Pr(S=s)=(2π)^−2 ∫_{[-π,π]^2} exp(Σ_{j<b} μ_j(e^{i(θ0+jθ1)}−1)−i θ·s) dθ.
The modulus is bounded by exp[−μ0(1−cos θ0)−μ1(1−cos(θ0+θ1))], since both 0,1 bins included for large n, and μ0,μ1=Θ(n). On two-dimensional torus these cosine terms vanish simultaneously only at θ=(0,0) mod2π; away from a fixed small neighborhood of0 their sum has a strictly positive minimum by compactness. In that neighborhood it is at least a constant times ||θ||² because the two linear forms θ0 and θ0+θ1 are independent, and cosine has quadratic behavior. Hence contribution outside negligible exponentially in n, and after rescale θ=u/√n inner modulus dominated by exp(−c||u||²). For bounded u, centered exponent equals
 −(1/2) u^T Σ_n u + O(n^−1/2 (1+||u||³)),
since Taylor bound |e^{ix}−1−ix+x²/2|≤|x|³/6 and Σ_{j<b} μ_j(1+j)³=O(n). If s−ES=o(√n) the additional linear phase exp(−i u·(s−ES)/√n) tends1 uniformly bounded u. Dominated convergence gives
     n Pr(S=s)→1/(2π sqrt(12))
uniform for all integer s with ||s−ES||≤ε_n√n for any deterministic ε_n→0. The integral bound also gives global Pr(S=s)≤C/n (alternatively condition on all low bins except0,1; each required Z0,Z1 atom ≤C/√n, and their values are uniquely fixed by two totals).
Under the unconditioned independent high vector, the conditional-density ratio
       P(S=(n,12n)−T)/p_c
therefore tends1 in probability as T−ET=o_P(√n), and is uniformly bounded by constant. It follows by bounded convergence in L1 that **TV distance between the entire high independent Poisson count family and its marginal conditional on both totals tends to0**. Tiny shift of low mean due truncation is handled by using its exact ES. Choice b→∞ only used for high-tail second moments to vanish; no claim that conditioning all low counts is asymptotically untouched. Crucially the two constraints have matching lattice span one via 0/1 bins, no unidentified periodic factor.

## 4. Independent high-bin information CLT

For μ≥1 put Z~Pois(μ), X=(Z−μ)/√μ. Standard exact central moments E X²=1, E X⁴=3+1/μ, E X⁶=15+25/μ+1/μ² follow by differentiating exp(μ(e^s−1−s)) at 0. In particular fourth/sixth uniformly bounded for μ≥1.
Write Y_μ=I_μ(Z)−.5 ln(2π μ). The elementary Stirling/log bounds from previous correction packet give |Y_μ|≤C(1+X²) for μ≥1: upper via generalized divergence μ−k+k ln(k/μ)≤(k−μ)²/μ and log(k+1) bound; lower via maximal Poisson atom C/√μ. 
On |Z−μ|≤μ/2 with μ≥2, Stirling including O(1/Z) term and expansion of (1+h)ln(1+h) at h=(Z−μ)/μ yield
 Y_μ = X²/2 + O(|X|³/√μ + |X|/√μ +1/μ).
The log√Z/√μ term bounded by C|X|/√μ there, and remaining factorial error O(1/μ). Complement probability small; |Y_μ−X²/2|≤C(1+X²) everywhere. Using fourth moment on complement to bound its first moment O(1/μ), sixth to bound second moment O(1/μ), and sixth on the good event, obtain
 E[Y_μ]=1/2+O(1/√μ),   E|Y_μ−X²/2|²=O(1/μ).
Consequently
 Var(I_μ(Z))→1/2 as μ→∞
 (since Var(X²/2)=1/2+1/(4μ)), and centered third absolute moment uniformly bounded by sixth moment from |Y_μ|≤C(1+X²). All bounds for finite μ∈[1,2] by same uniform bounds. No need to appeal to a local CLT for individual Poisson variables.

For b≤j≤K all μ≥1. Sum µ_j^(-1/2) over these j is O(1), because near cutoff going backwards μ_(j−1)/μ_j=j/12≥2 eventually (b→∞), and μ_K≥1. All but possibly the last have μ_j≥μ_(K−1)≥K/12→∞, by monotone decreasing beyond b. Thus
 sum mean of independent high positive-bin informations 
  = (1/2)Σ_{j=b}^K ln μ_j + (1/2)ln(2πe)(J−b)+O(1),
 sum variance =(1/2+o(1)) J,
 sum centered third absolute moments O(J).
Lyapunov CLT for independent triangular array gives normalized sum tending N(0,1) after centering by the displayed mean up to O(1) and scaling sqrt(J/2). For μ_j<1 (j>K), independent informations nonnegative and
 E I_{μ_j}(Z_j)≤μ_j+μ_j ln(1/μ_j)+E Z_j²=2μ_j+μ_j²+μ_j ln(1/μ_j),
whose sum O(1) because tail ratios≤1/2 and x ln(1/x)≤C sqrt x. Hence all high small-mean tail bins together are O_P(1), negligible at sqrt J. The entire independent high information sum satisfies same CLT. By §3 TV closeness, their joint conditional law in exact total occupancy has the same limiting CLT for that high-information statistic (which may vary with n arbitrarily). This is stronger than bounded-density transfer of a weak limit.

## 5. Low bins are negligible on sqrt J residual; full reference CLT

For j<b, all μ_j≥1 eventually. In exact reference occupancy, load of each vertex Bin(t,1/n), joint two loads j,j probability (t)_(2j)/(j!² n^(2j))(1−2/n)^(t−2j). Ratios to Poi_λ(j) and squared marginals are 1+O((j+1)²/n) uniformly j≤b, by the same explicit falling-factorial/log expansion from previous B4 minus-L proof. Thus
 |E H_j−μ_j|≤C μ_j(j+1)²/n,
 Var H_j≤C(μ_j+μ_j²(j+1)²/n).
Sum expectations Σ_{j<b} E(H_j−μ_j)²/μ_j=O(b+1): the normalized μ_j sums with polynomial moments are bounded Poisson moments, all ratio conditions uniform b=o(sqrt J)≪sqrt n. The earlier universal single-bin information upper/lower then show
 Σ_{j<b} I_{μ_j}(H_j) = .5 Σ_{j<b} ln μ_j + O_P(b+1).
This random residual and mean term .5ln(2πe)b are o_P(sqrt J). We do not need exact low-bin entropy law or independence from high tail. Slutsky combines §4 high-bin CLT and this low information contribution. Finally add ln p_c=−L+O(1). Therefore under exact reference histogram law
 ( I_U(H) − [A_n−L+.5 ln(2πe)J] ) / sqrt(J/2) ⇒ N(0,1).             (CLT)
This is a distribution of information of the histogram **itself**, not of entropy of a guessed generator. Notice two-total conditioning subtracts L while removing only bounded-dimensional fluctuation directions; large high-bin information spectrum remains Gaussian.

## 6. Exact fixed-error menu quantile and transfer

Let a_n=A_n−L+.5 ln(2πe)J, s_n=sqrt(J/2), z=Φ^−1(1−δ). For any ε>0, reference mass of set {h feasible: I_U(h)≤a_n+s_n(z+ε)} tends Φ(z+ε)>1−δ. Its cardinality ≤exp(a_n+s_n(z+ε)) since each member has reference probability at least that reciprocal. By §1 TV o(1), this same set of histograms covers ≥1−δ for each actual law eventually. Remove histograms unrealizable by internally distinct triples (any such h has zero actual mass) and choose one representative shape per remaining; original RAT reachability same histogram with ≤12n swaps supplies menu. Common menu covers both; upper log S≤a_n+s_n(z+ε).

Conversely any set of ≤exp(a_n+s_n(z−ε)) histograms has reference mass at most
 Pr_U(I_U(H)≤a_n+s_n(z−ε/2)) + exp(−s_n ε/2)
 → Φ(z−ε/2)<1−δ,
because above the information threshold each individual atom at most reciprocal exp. Histograms outside reference support have zero mass. TV o(1) means actual law's mass too is eventually <1−δ. No histogram-preserving swap generator from such a menu can attain TV≤δ. Let ε↓0 to deduce
 log S_δ=a_n+s_n Φ^−1(1−δ)+o(s_n),
as claimed for each law and for a common menu requiring both. The fixed δ normal quantile is precise; fluctuations of shape menu size are about sqrt(J) beyond the previous deterministic J term. Earlier result giving simultaneous sharp swap rate and leading/second-order menu remains valid at those scales, but we do NOT claim this much finer CLT menu precision is retained by additional forest fragmentation record. That record may cost more at this scale.

For an o(1) error sequence, choose thresholds a_n+s_n q_n with q_n→∞ slowly and q_n=o(sqrt J) (e.g. J^(1/8)); tightness from CLT gives reference tail mass→0, actual laws similarly via TV. Log menu≤a_n+o(J), and lower for any such menu follows from fixed δ lower, yielding matching leading J term. This is existential vanishing error, not every prescribed speed. No computational time assertion.

## 7. Native controls (finite and exact where appropriate)

replay.js computes individual Poisson self-information expectation, variance and centered third moments numerically by two-sided mode-ratio recurrence at μ=1,…,1e6, to illustrate analytic means/variances; at μ=1e6 expected entropy minus .5 ln(2πeμ)≈−8.33×10^−8 and variance≈.4999999167. It also enumerates all allocation arrays for small N,t, exact integer histogram masses, and computes smallest histogram cover cardinalities for errors .01,.1,.25,.5; checks information-threshold upper bound directly. Independent reference iid endpoint allocation simulations compute exact reference histogram self-information including p_c normalization at n up to100000, produce empirical standardized quantiles for displayed CLT center/scale. Finite sample sizes do not prove the CLT; moderate J=21…29 and very slow asymptotic need honest plot/values, not claim exact normality. The proof is the analytic two-dimensional Fourier LCLT for conditioning and independent Poisson Lyapunov theorem, with exact main degree-history TV transfer checked §1.

Default reference simulations n=1000,10000,100000 with120 independent allocations each, normalized means −.043,−.107,−.358, variances1.303,1.111,1.186 respectively. At n100000 J=29, empirical 5/25/50/75/95% standardized quantiles [−1.996,−1.096,−.543,.306,1.517], no claim exact finite normal law. Exact finite histogram spectra for N=2,3,4,5,t=7 enumerate allocations128,2187,16384,78125. All thresholds/count inequalities exact. 
