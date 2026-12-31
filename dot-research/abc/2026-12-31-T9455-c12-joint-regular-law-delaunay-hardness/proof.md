# Very large genuine iid Delaunay complexity on Fourier/linearly slab-regular fixed hard laws

This combines the deterministic high-dimensional random-placement construction in 86–87 with a second physical finite bank whose Euclidean Delaunay graph is complete. We establish a robust pair-edge transfer through arbitrary small descendants and then count distinct actual edges on iid prefixes. The result is much stronger than merely deriving a Delaunay lower from strong-net cost. It is a geometric packing/navigation warning, not a production graph-index runtime claim, and does not solve critical C2.

## 1. Statements

For any prescribed \(s<3\) and \(s_F<3\), there is one compact atomless singular law μ in R³ satisfying the ambient s-Frostman bound, the uniform **linear** normalized sphere/plane slab bound (86), and Fourier decay \(|\widehat\mu(\xi)|\le C(1+|\xi|)^{-s_F/2}\) (87), such that on one iid sequence, along infinitely many deterministic prefix sizes N_i, simultaneously:

* the actual ordinary-ball strong-net cost at a deterministic integer threshold \(k_i\) is at least \(cR_i\sqrt{\ln R_i}\), \(R_i=N_i/k_i\);
* the genuine Euclidean Delaunay graph of that same actual prefix has at least \(cN_i^{1+\theta}\) distinct edges, for some fixed \(\theta>0\).

These statements hold eventually along that subsequence with probability one, and the corresponding expected Delaunay counts have the same lower order. The constants can depend on the prescribed regularity exponents. The construction uses the prior unit-aperture short-bit sqrt-log lower, not a new full-log finite lower.

More strongly, given any two prescribed positive functions \(g_H(x),g_D(x)\to\infty\), there exists one compact singular law of local dimension exactly 3 at **every** support point and Fourier dimension 3, with the same exact linear sphere/plane power slab bound, such that on deterministic sparse iid prefixes, eventually almost surely,
\[
 \tau_{k_i}(P_{N_i})\ge c R_i\sqrt{\ln R_i}/g_H(R_i),
 \qquad
 e(P_{N_i})\ge c N_i\exp(c'\ln N_i/g_D(N_i)).
 \tag{1}
\]
Here the second count is of actual Euclidean Delaunay edges, not a surrogate graph or combinatorial facets that were never realized. Expected counts inherit this bound. The ambient full-information-dimension coefficient upper (prior main 67 + empirical consequence 90, alternate proof 92) still gives leading \(h=h_{\rm iid}=0\). There is no contradiction: for slowly divergent \(g_H\) the first expression is still super-double-logarithmic but sub-full-log, and the two notions of graph complexity and strong-net hardness are not interchangeable.

For example choose \(g_D(N)=\ln\ln(16+N)\); expected and realized sparse-prefix Delaunay counts exceed \(N(\ln N)^a\) for every fixed a despite full lower local dimension, full Fourier dimension, and exact linear normalized power regularity. The law can also have the previously stated hard-net lower on those same prefixes. This concerns one fixed actual law and its own prefixes, not a changing adversarial distribution at each N.

## 2. A genuine strictly witnessed all-pair moment-curve bank

The moment-curve all-pair Delaunay phenomenon is classical; the following elementary polynomial gives an explicit bounded, polynomial-bit bank and the strict power margin needed for robustness. Put
\[
 p(t)=(t,t^2,t^3), \qquad t_j=j/n,\quad j=1,\ldots,n.
\]
For any distinct parameters u,v from this stock, set S=u+v and P=uv, and form
\[
 f_{u,v}(t)=(t-u)^2(t-v)^2
      [t^2+2St+1+3S^2-2P].
 \tag{2}
\]
The bracket is \((t+S)^2+1+2(u^2+uv+v^2)>0\). The monic polynomial has t⁶ coefficient 1, t⁵ coefficient 0 and t⁴ coefficient 1, by direct multiplication. If its other coefficients are \(\gamma_3,\gamma_2,\gamma_1,\gamma_0\) in descending order, take
\[
 c=(-\gamma_1/2,(1-\gamma_2)/2,-\gamma_3/2),
 \qquad r^2=|c|^2-\gamma_0 .
\]
Then \(|p(t)-c|^2-r^2=f_{u,v}(t)\) exactly, since the squared moment-curve norm is \(t^6+t^4+t^2\). The squared radius is positive: both distinct p(u),p(v) are on its sphere, impossible at radius zero. All centers and radii are bounded by absolute constants since u,v∈[0,1], and all site and query coefficients have O(ln n) rational bits. Every other parameter \(t_j\) has strictly positive power at least \(n^{-4}\) (the two distinct-parameter gaps are at least 1/n and the bracket at least 1). The sites have pairwise distances at least 1/n by their first coordinates. Thus every pair has a separate actual empty sphere strictly excluding all other old sites and with a uniform polynomial gap.

A fixed sufficiently small similarity puts this whole bank and all whole witness balls strictly inside a small cube. Distances between sites still exceed \(c/n\), and outsider power gaps still exceed \(c n^{-4}\). The cube can have a positive fixed margin between its boundary and all the witness balls.

## 3. Robust actual Delaunay edge between any two occupied small slots

Fix one such old strict pair \(p_i,p_j\), its true witness center c and squared radius. Around every old site put an original closed child cube of half side λ≤n^{-A} for a sufficiently large fixed A; its labels can be arbitrary actual points in that cube. Suppose the i and j slots are nonempty, with finite actual label sets \(X_i,X_j\). Other slots may contain any number or no labels. We will show there is a genuine empty sphere with at least one label from each of X_i and X_j on its boundary, excluding all other slots. This step is independent of how many labels were selected in each slot.

Write \(d_{ij}=|p_i-p_j|\ge c/n\) and \(e=(p_j-p_i)/d_{ij}\). Consider moving the center along z=c+ηe, |η|≤1. For t=i,j, define the continuous functions
\[
 g_t(z)=\min_{x\in X_t}|z-x|^2 .
\]
Since all old sites and centers are bounded and \(|x-p_t|\le\sqrt3\lambda\), uniformly for these z,
\[
 |g_t(z)-|z-p_t|^2|\le C_0\lambda.
 \tag{3}
\]
The old difference \(|z-p_i|^2-|z-p_j|^2=2\eta d_{ij}\). Choose \(\eta_0=4C_0\lambda/d_{ij}\), which is ≤C nλ and smaller than 1 for large n. At \(\eta=\pm\eta_0\), the actual difference \(g_i(z)-g_j(z)\) has opposite strict signs by (3). The intermediate value theorem gives z on this segment with both nearest squared distances equal, attained by some actual labels \(x_i,x_j\).

For any other occupied moment slot k and any \(y\in X_k\), subtract the i-slot squared minimum, using the old strict outside power gap and the same bounded-coordinate variation:
\[
 |y-z|^2-g_i(z)\ge c n^{-4}-C_1|\eta|-C_2\lambda
                 \ge c n^{-4}-C_3 n\lambda>0
\]
once A is chosen large enough, e.g. any sufficiently large constant A≥6 after discarding bounded sizes. Thus no label in another moment slot is inside or on the new sphere. By definition every label in i,j itself is outside or on it. Its radius \(\sqrt{g_i(z)}\) is positive, since it is attained at two distinct actual labels in separated cubes. Moreover the radius differs from the old radius by at most \(|z-c|+\sqrt3\lambda\) by triangle inequality at any chosen nearest label; center change is O(nλ). Hence the whole new witness sphere and ball remain in the fixed-margin containing cube when n is large enough. All other parent components and the separate hard-net subbank described below are physically outside that cube.

This proves a true empty-sphere pair certificate for some pair of actual labels from the two occupied slots. In the GP iid situation below such a pair is a genuine Delaunay edge: an empty sphere with these boundary labels witnesses their adjacency, with at most four affinely independent simultaneous boundary sites. In particular different unordered slot pairs give different actual graph edges, since the slot ownership of both endpoints is unique. The argument does not suppose that the old representatives themselves survive sampling or that a sample chooses exactly one label per slot.

## 4. A joint hard and complete-pair bank compatible with 86–87

For every sufficiently large available n take one n-site polynomial-bit ordinary-ball hard bank from prior main unit-aperture (11-aperture.tex thm:unit-aperture), with threshold \(k=\Theta(\ln n)\) and
\[
 \tau_k\ge c(n/k)\sqrt{\ln(n/k)} .
\]
Normalize this bank with all its selected strict real witness balls as in 81 Section 2/86. In a second disjoint small cube place the n-site moment bank of Section 2, including its whole pair witnesses with a strict margin to the cube's boundary. By translations and common similarities the two subbanks and all their whole witnesses fit in the ordinary small normalized parent region with positive separation. There are exactly 2n child slots (n from each bank). Choose their common half side at most \((2n)^{-A}\) for a fixed A large enough to satisfy all the strict hard-bank signs and disjoint-child conditions of 86 and the robust moment-pair argument of Section 3. The moment sphere may touch its two original representatives rather than having strict signs there; the proof of 86 imposes strict signs only on the designated hard-net witnesses, while Section 3 provides the independently robust pair property. All strict hard-net witnesses miss the entirety of the separate moment subbank. Conversely every moving moment witness is confined to its own separated cube.

Use these joint banks in the random-translation high-dimensional hierarchy of 86; if desired simultaneously impose the harmonic-mesh events of 87. The placements remain exactly those constructions' permitted translations and similarities (no need for a different parent layout). Strict inherited signs of all old hard-net witnesses and unique actual child ownership are unchanged. The robust pair argument is valid for *arbitrary* final descendants within the child cubes, and physical parent-to-parent exclusion is unchanged. All ambient compactness, atomlessness, linear normalized power pushforward densities and Fourier bounds from those constructions therefore hold. They imply iid GP almost surely: a fixed plane or sphere has zero μ mass by the uniform slab estimate, and conditioning successively gives distinctness, no three collinear, no four coplanar, no five cospherical, simultaneously over the countably many samples.

At hard phase i let P be the pre-existing parent count. There are \(M=2Pn\) equal-mass hard child slots, half of them moment slots. Each has full final mass 1/M; future arbitrary benign and hard descendants stay inside their own child. All saved hard-net designated local balls have final μ-mass at least \(k/M\), since they lie in one parent and hit at least k local hard slots. Thus the measure lower is at \(R_{\rm glob}=M/k\), with cost at least \(P\tau_k\); log scale control below transfers the desired sqrt-log lower.

## 5. One deterministic iid prefix with both properties

Use the hard-padding schedule of 86 with its parameter δ fixed for the first version, or \(0<\delta_i\downarrow0\) for the full-dimensional version. Its minimal benign padding estimate for the available n gives
\[
 \ln P\le C\delta_i^{-1}\ln n
 \tag{4}
\]
once n is selected sufficiently large relative to the earlier schedule, the current δ_i, and their finite geometric constants. Here and below with fixed δ interpret δ_i=δ. Replacing n by 2n in the hard stage changes constants only. In the variable schedule require also \(\ln n\) to dominate \(\ln(1/\delta_i)\), as in 86 Section 6. All success-size choices are possible because the input short-bit hard banks exist along an unbounded sequence.

Define one deterministic prefix size and its threshold by
\[
 N_i=\lceil C_i M\rceil,\qquad k'_i=\lfloor C_i k/2\rfloor,
\]
where \(C_i\) is a sufficiently large integer multiple of \(1+\delta_i^{-1}\) (constants chosen uniformly using the local threshold k=Θ(ln n) and (4)). Make N_i strictly increasing and n large enough that all these thresholds are positive. Each saved heavy witness has expected actual sample count at least \(C_i k\). The number of distinct chosen strict ball traces per hard local bank is at most \(C n^5\) by polynomial VC shatter growth, and there are P parents. A binomial Chernoff lower tail and union bound give probability at most
\[
 C P n^5 \exp(-c C_i k)
\]
that any saved designated ball fails to reach the actual threshold k'_i. By (4) and k≥c₀ ln n, this is at most \(n^{-2}\), after fixing the large coefficient in C_i and taking n large. Choose the available n_i so fast that these probabilities are summable. Borel–Cantelli then makes all saved witnesses heavy at their corresponding actual prefixes eventually almost surely. Importantly, this argument does **not** require every individual hard slot to be occupied. Any actual chosen sample label hitting a designated hard ball is still in its precise hard child slot, and projecting all hits back gives a finite net for the original hard bank in every parent. Hence the sample strong-net lower is at least \(P\tau_k\). Its empirical inverse threshold \(R_i=N_i/k'_i\) is \(\Theta(M/k)\), so the lower normalization changes only absolute constants.

At the very same prefix, let Z be the number of occupied moment slots (among M/2 such slots of equal mass 1/M). For each of those slots the occupation probability is \(1-(1-1/M)^{N_i}\ge1-e^{-1}\), since \(N_i\ge M\). Pairwise covariances of their occupation indicators are nonpositive: the covariance for distinct slots equals
\((1-2/M)^{N_i}-(1-1/M)^{2N_i}\le0\).
Thus \(\mathbb EZ\ge cM,\operatorname{Var}Z\le M\). The probability Z<c'M is O(1/M) by Chebyshev with fixed small c', also summable by the hard-size choices. For each parent p let Z_p count its occupied moment slots. Section 3 implies a distinct genuine Delaunay edge for every pair of those slots in that parent; edges involving different parents/slot pairs cannot coincide. Therefore on the same probability-one eventual event,
\[
 e(P_{N_i})\ge\sum_{p=1}^P {Z_p\choose2}
 \ge \tfrac12(Z^2/P-Z)
 \ge c P n^2
 \ge c' N_i\, n/C_i .
 \tag{5}
\]
The last two estimates use Z≥c'M=2c'Pn, Z≤2Pn, large n, and \(N_i\le2 C_i M\). This is an actual Delaunay-edge lower, not an expected count of possible witness pairs. Since each event has probability tending to one, expected edge counts also have the same lower order at the deterministic sizes.

With fixed δ, (4) gives \(\ln N_i\le C_\delta\ln n\) and C_i bounded. Thus for a fixed \(\theta>0\), \(n/C_i\ge N_i^\theta\) eventually. The logarithm of \(n/k\) is likewise a positive fixed fraction of \(\ln R_i\). These yield both fixed-exponent assertions in Section 1.

## 6. Full-dimensional and slow-loss version

Use the variable hard-padding construction of 86B with δ_i→0, and the variable Fourier tolerances of 87 Section 5. These give full local dimension and Fourier dimension simultaneously, zero Lebesgue volume, and the uniform linear slab bound. The joint-bank alteration does not change any hypothesis of these proofs. By (4) and \(C_i=O(1+\delta_i^{-1})\),
\[
 \ln(n/k)\ge c\delta_i\ln R_i,\qquad
 \ln(n/C_i)\ge c'\delta_i\ln N_i
\]
after choosing \(\ln n\gg\ln(1/\delta_i)\). The first uses k=Θ(ln n) and R_i comparable to \(N_i/(C_i k)\); the second uses \(\ln C_i=o(\ln n)\) and the same total log estimate. The actual hard-net lower becomes \(\Omega(R_i\sqrt{\delta_i\ln R_i})\), and (5) gives \(e(P_{N_i})\ge cN_i\exp(c'\delta_i\ln N_i)\).

Given the prescribed diverging functions g_H,g_D, choose the available n_i so large that \(g_H(x)\ge\delta_i^{-1/2}\) and \(g_D(x)\ge\delta_i^{-1}\) for all x≥n_i/k_i^{loc}/2, in addition to every preceding size requirement. This is possible by their divergence and unbounded available bank sizes (with k_i^{loc}=Θ(ln n_i)). Both actual N_i and R_i eventually exceed that cutoff. Substitution yields (1) on the same prefixes. As before the expected Delaunay lower follows from the high-probability occupation event.

Full local dimension implies full lower occupied information dimension by Fatou; the prior main 67 entropy upper and the uniform empirical consequence of 90 yield \(h=h_{\rm iid}=0\) for this full-dimensional law. That upper is wholly compatible with the sub-full-log sparse lower and the almost superpolynomial-in-log graph growth. The moment pair witnesses concern actual Delaunay graph complexity and do not supply a converse equating it with hitting hardness.

## Independent exact controls

The accompanying check.js constructs rational moment banks at n=6,10,16,25 and verifies the polynomial's fixed high coefficients, true positive squared radii, both exact site-boundary equalities and every other site's explicit n^-4 outside margin. It replaces each old slot by three small actual rational perturbed labels, then finds an exact moving-center crossing along the old pair chord (the difference between the two chosen squared distances is affine in the center parameter), and checks the nearest-label conditions, all same-slot nonnegative powers and every other slot's strictly positive exterior power. The resulting 480 actual cross-slot empty spheres and the 45,124 exact integer/rational assertions are physical checks of the robust geometry, not a simulation of the infinite singular law, Fourier construction or iid event. Those statements follow from the analytical proofs above. The exact moment curve bank and old all-pair phenomenon are prior geometry; the novelty sought here is its robust arbitrary-slot transfer into the same high-dimensional linearly slab/Fourier-regular fixed law that also retains the independent hard-net lower.

No assumption that an arbitrary ANN auxiliary graph must be Delaunay is made, and no actual database throughput, build time or memory benchmark is claimed. This result quantifies why common geometric dimension and power regularity assumptions alone cannot justify near-linear genuine Delaunay graph storage in dimension three.
