# C1: fixed-law sublog uniformly for one stock-dependent radius in any compact positive interval

This generalizes 193 from one prescribed radius to one actual radius which may be selected arbitrarily for each finite stock, including adaptively from that stock. The same radius must be used by every query ball in that net problem; a whole radius interval of simultaneous allowed queries is not included. The compact positive interval can be fixed in advance. All data are physical selectable labels.

## 1. Statement

Let Σ be a fixed compact tame C² embedded center locus with finite definable graph-chart cover as in 186 and 193. Fix 0<a≤b<∞. Let P_N be the prefixes of an iid sequence with an arbitrary Borel probability law μ on R³.

Almost surely, simultaneously for **every** choice of radii \(r_N\in[a,b]\) and thresholds 1≤k_N≤N with \(R_N=N/k_N\to\infty\),
\[
                        \tau_{r_N}(P_N,k_N;\Sigma)
                                   =o(R_N\ln R_N).                 \tag{1}
\]
Any one radius r_N is shared by all balls in that problem. Radii may depend on the sampled stock, and even on the selected thresholds. For any fixed finite palette size M, the same statement holds for the family of all radius-r balls with r in an arbitrary palette of at most M radii in [a,b] (chosen separately for each stock), by taking the union of at most M corresponding nets. M is fixed; no increasing palette upper is asserted.

A deterministic sufficient condition is \(\mu_N\Rightarrow\mu\) and \(\sup_{r\in[a,b]}|\mu_N(Z(r))-\mu(Z(r))|\to0\) for the compact positive-focal images Z(r) defined in 193. In fact it suffices to have the mass convergence separately for every r in the interval on the same deterministic empirical sequence; we use a useful uniform iid control to guarantee that all uncountably many radii are available on one probability-one event.

## 2. Uniform far-data estimate around any limiting radius

Fix r₀∈[a,b] and δ>0. Let
\[
           Z_0=Z(r_0)=\{c+r_0 n:\ I-r_0 S_n(c)\text{ PSD-singular}\}.
\]
By 193 it is compact, definable and dimension≤1. There exists ε>0 and a fixed-order envelope bound
\[
                 O_{\Sigma,r_0,\delta}(R_g[1+\ln B_s(cR_g)])
                        =o(R_g\ln R_g)                             \tag{2}
\]
for any physical stock consisting only of labels dist(p,Z₀)≥δ, with centers on Σ and any **one shared radius** r satisfying |r−r₀|<ε. Its constants are independent of r in that small interval. If Z₀ is empty the restriction on data is vacuous.

Here is the needed uniformity detail beyond 192. Use the local graph c(x)=(x,f(x)) at a fixed anchor 0 of the center surface and actual power
\[
        F_{p,r}(x)=|x|²+f(x)²-2p_T\cdot x-2p_n f(x)+|p|²-r² .
\]
At radius r₀ the two potential tangent data sites p±=(0,0,±r₀) have Hessians 2(I∓r₀ D²f(0)). For each sign choose its positive definite or strict-negative-direction case, as in 191, whenever the Hessian is not PSD-singular. Otherwise its actual p± belongs to Z₀, and its fixed sufficiently small tangent data neighborhood radius η<δ contains no allowed far-data p. Keep these neighborhoods centered at the r₀ tangent sites, not moving replacements that might affect the measure argument.

The derivatives in the graph coordinate x of F_{p,r} are independent of r, since radius only subtracts r². Thus for every nonempty positive/negative tangent class the original strict derivative estimates in a sufficiently large local graph disk and sufficiently small p-neighborhood persist uniformly for r near r₀. The positive-class fact that all nonempty caps are inside the smaller disk also persists: at the outer annular region the reference p±,r₀ has a fixed strictly positive power margin from its positive definite Hessian. After choosing the graph radii, shrink both η and ε to preserve that margin uniformly. Consequently the same true pseudo-disk pair-intersection argument of 186 holds for each radius r in that interval; comparison powers for the two labels have exactly cancelling common r².

For other data, every query in the selected small center patch sees p either in all balls if |p|<r−Δ_c, in none if |p|>r+Δ_c, or in the annulus ||p|−r|≤Δ_c, where Δ_c is the patch's Euclidean displacement bound from the anchor. If p in that annulus is outside the η-neighborhoods of p± for r₀, choose Δ_c and ε ≪η. Then \(\big||p|-r_0\big|\le Δ_c+ε\), so the same dominant tangent-coordinate argument of 186 gives |p_T|≥η/4. With h small enough compared to η and the fixed r₀, the first derivatives have a uniform strict sign in corresponding graph coordinate directions. This gives the same monotone one-sided graph categories. The negative sign classes retain their one-direction concavity.

All graph threshold pieces, including clipped full/empty and endpoint cases, now form definable families with the additional radius parameter r. Definability and uniform finite component bounds give one finite graph-piece count and shifted pairwise crossing bound uniformly in p,q,r (one may even allow different r for the two graph functions when counting equality components, which only enlarges a definable parameter family). The partial-envelope theorem of 186 therefore supplies the same uniform sublog bound for these categories. A finite anchor-chart cover of the compact center locus and minimum of its finitely many admissible radius tolerances ε gives (2). Empty removed tangent classes cause no difficulty. Repeated labels are handled by the same finite-trace perturbation within positive classes and independent graph shifts as in 192. No claim is being made about treating r as an additional *query parameter* within one net problem.

## 3. Uniform exact focal-set empirical masses in one parameter

The family \(\mathcal Z=\{(p,r):a≤r≤b,\ p\in Z(r)\}\) is definable in the same o-minimal structure: use finitely many definable compact center charts, definable unit normal and shape operator, the PSD-singular condition and existential projection through \(p=c+rn\). It is also compact as the image of the closed PSD-singular contact condition in the compact normal cover times [a,b]. Fix p. Its inverse fiber
\[
                         I(p)=\{r\in[a,b]:p\in Z(r)\}
\]
is closed and definable. By uniform component bounds there is a fixed integer C such that every I(p) is a union of at most C pairwise disjoint closed intervals, including degenerate intervals that are singletons. There is no assumption of generic r or p. Enumerate their endpoints in increasing order, extending the list to C pairs by taking absent pairs both equal to b+1. The endpoint functions ℓ_j(p),u_j(p) can be chosen as these uniquely determined sorted component endpoints; they are definable by the ordered-field formulas for membership and connected intervals, using uniform finite bounds to specify the number of preceding components. Equivalently repeatedly choose the minimum remaining point (excluding already removed closed components), then its maximal connected component and endpoints; a nonempty closed finite union remaining after removing finitely many left components has a minimum. Such functions are Borel measurable by definable cell decomposition.

For every p,r∈[a,b] one has exactly
\[
    {\bf1}_{p\in Z(r)}
           =\sum_{j=1}^C
                \big[{\bf1}_{\ell_j(p)\le r}-{\bf1}_{u_j(p)<r}\big].
                                                                    \tag{3}
\]
Closed interval endpoints and singletons are correctly included; absent pairs outside the radius interval contribute zero. For iid p_i, separately for each of these finitely many real endpoint random variables, the ordinary real-line Glivenko–Cantelli theorem gives uniform empirical CDF convergence. Strict < CDFs have the same uniform convergence, by taking left limits of the nonstrict CDFs. Summing (3) over labels and applying the finitely many probability-one uniform convergences gives the single event
\[
       \sup_{r\in[a,b]}|\mu_N(Z(r))-\mu(Z(r))|\longrightarrow0 .       \tag{4}
\]
This direct one-parameter proof avoids any measurability concern about a supremum over an arbitrary VC class. It uses only standard empirical CDF uniform convergence; no smoothness of μ or focal-set boundaries is required.

## 4. Compactness of the allowed radius interval

Work on the event of empirical weak convergence and (4), or any deterministic sequence with the sufficient mass convergence from §1. Suppose (1) fails for some choices r_N,k_N on this sequence. There is a subsequence with R_N→∞, normalized size bounded below by a positive constant, and after taking a further subsequence \(r_N\to r_0\in[a,b]\). The trivial τ≤N ensures k_N→∞ on this subsequence. Fix δ>0 and partition actual labels into exact Z₀, far outside its δ-neighborhood and near-but-not-on Z₀ as in 193. The exact class is a tame one-dimensional carrier, hence uses O(R) labels for arbitrary ball radii. The far class has the uniform bound (2) for all sufficiently late r_N, so its contribution is o(R ln R) for any fixed fraction of the heavy threshold. The near-but-not-on class may use the unrestricted ordinary ball upper.

Assign ceil(k/3) heavy thresholds to all three classes; since 3ceil(k/3)≤k+2, at least one class reaches its threshold in any k-heavy ball. By the sharp ordinary unrestricted estimate, the near-class normalized limsup is at most three times its limiting upper mass (or an absolute constant factor would suffice here). As in 193, weak convergence bounds closed δ-neighborhood mass from above, and the exact mass \(\mu_N(Z_0)\to\mu(Z_0)\) subtracts off its entire limiting focal-set mass:
\[
 \limsup\mu_N(\{0<\operatorname{dist}(p,Z_0)\le\delta\})
       \le\mu(\{\operatorname{dist}(p,Z_0)\le\delta\})-\mu(Z_0)
                        \longrightarrow0\quad(\delta\downarrow0).
\]
Thus every positive normalized-limsup subsequence would have limsup zero, a contradiction. This proof is pathwise; r₀ may itself depend on the empirical sequence and the chosen r_N, but (4) supplies convergence for every such possible r₀ simultaneously.

For a fixed M-radius palette per stock, take the union of M nets. If the palette maxima of the normalized single-radius sizes failed to tend to zero, choose a largest one of the finite palette radii along that subsequence, contrary to the simultaneous property already proved. This yields the palette version without multiplying a nonuniform rate by an unbounded M.

This completes the positive compact-radius interval result. The original variable-radius 177 lower does not contradict it: its hard bank may require a growing number of simultaneously allowed radii. The new conclusion is about one stock-selected radius (or uniformly bounded finite palette), not arbitrary intervals of radii available within a query. A separate small-radius geometric localization handles the limit r_N→0; this packet does not rely on that further claim.

Native controls check closed interval and singleton endpoint identities in exact arithmetic, with direct membership on finite mock focal fibers and actual spherical center focal instances. The inferential role of the empirical CDF identity and compactness is analytical.
