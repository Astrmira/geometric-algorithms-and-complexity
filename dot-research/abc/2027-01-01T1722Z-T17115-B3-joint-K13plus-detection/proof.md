# B3 — every high-variance 3/K degree spectrum beyond the prior transition is strongly detectable in the original joint law

This is a consequence of the preceding full degree-conditioned prior LDP, strengthened by exact finite certificates. Use the original iid binary prior p=13/25, original raw triple weight \(f_j=1-(-q/p)^j\), m=4n/3 distinct internally generated slots before imposing degrees, and condition the *joint* planted and null laws on named degree classes consisting of degree 3 and degree K, with fractions \(1-1/(K-3)\) and \(1/(K-3)\), respectively (fixed integer K≥13, take compatible n). The null is the corresponding uniform prescribed-degree hypergraph (with slot multiplicities). 

**Theorem.** For every fixed integer K≥13, under the original joint degree-conditioned planted law,
\[
\Pr\{ \text{unweighted fraction of true high labels}<0.18\}\to1,
\]
in fact with an exponential gap. The observation-only test asking whether there exists a vertex cover of cardinality at most 0.18n distinguishes this planted law from the degree-conditioned null with both errors tending to zero. The same holds if requiring a simple hypergraph.

This establishes strong detection throughout the entire region K≥13 of the exact prior-distortion transition, not only an extreme example K=62. It does **not** assert that all K≤12 are statistically indistinguishable: the earlier proof of impossibility covers the 3/K family at K5 and the exactly regular K4 case (and more generally the degree 3–5 mixture at mean four); other K below 13 are not determined by the prior transition.

## 1. Large-deviation potential and monotone comparison

We use the actual joint prior LDP of the preceding packet. Let \(\pi=1/(K-3)\), x be the fraction high in the degree-3 class, and y the fraction in the degree-K class. Put
\[
\theta=(1-\pi)x+\pi y,\qquad t=3\theta/4+y/4,\qquad
J_K=(1-\pi)D_{\rm Ber}(x\Vert p)+\pi D_{\rm Ber}(y\Vert p).
\]
The exact potential of that prior is
\[
F_K(x,y)=-J_K+\frac43[\psi(t)-\log g(\theta)]
\]
on t≥1/3, and −infty otherwise, where \(g(u)=1+((u-p)/p)^3\) and \(\psi\) is the weighted slot-type constrained mean functional in the previous theorem. The LDP already handles internal distinctness, multiplicities, and the optional simple restriction. For any z>0 its explicit upper bound is
\[
\psi(t)\le \ln\left(\sum_{j=1}^3 Q_t(j) f_j z^j\right)-3t\ln z,\qquad Q_t=\operatorname{Bin}(3,t).
\]
The unconditional bound ψ(t)≤ln g(t) follows by setting z=1. Any type law V with V_0=0 and mean 3t supplies the rigorous lower bound \(\sum_j V_j\ln f_j-D(V\Vert Q_t)\).

The degree-family monotonicity is best expressed in (theta,y) coordinates, where t is independent of K. As K increases, pi decreases and the feasible (theta,y) domain expands. For fixed theta,y the entropy cost J_K is nonincreasing in K. Indeed \(x=(\theta-\pi y)/(1-\pi)\), and differentiation of \((1-\pi)D(x||p)+\pi D(y||p)\) with respect to pi gives \(D_{\rm Ber}(y||x)\ge0\) in the interior, with boundary extension by continuity. Thus every feasible (theta,y) point of a smaller K matches one of a larger K with at least as large potential. This comparison preserves any condition depending only on theta,y, in particular theta≥0.18. A lower-bound witness at the left endpoint of an integer K range remains a lower bound for its maximal potential through that entire range.

## 2. Rigorous separation of all maxima from theta≥0.18

Split the integers K≥13 into four ranges. For each, the following table lists a strict certified upper bound U for \(\sup_{\theta\ge0.18}F_K\), and a lower bound L for \(\max F_K\).

| K range | upper source | U | lower witness at left endpoint | L |
|---|---|---:|---|---:|
| 13–15 | degree 15, constrained weighted type bound | .01481006226 | x=.020, y=1 | .02049820258 |
| 16–20 | degree 20, unconditional ψ bound | .08962494747 | x=.042, y=1 | .10525467464 |
| 21–29 | degree 29, unconditional ψ bound | .11998909977 | x=.062, y=1 | .17060754230 |
| ≥30 | degree-independent entropy bound | .19004564765 | x=.080, y=1 | .21966340062 |

The right-endpoint bound for each finite range and left-endpoint witness transfer to all intervening K by the monotonicity just proved. In every row L exceeds U by a fixed strict positive gap.

The three finite-rectangle upper certificates use the exact F constraint theta≥0.18, t≥1/3. They partition the full [0,1]² unit square into 349,126,100 closed rational rectangles respectively (50,15,13 of these are proved disjoint from the constraint domain). For a rectangle lower-bound the entropy by evaluating the two binary KL terms at the interval values nearest p. Bound −ln g(theta) using monotonicity and its minimum feasible rectangle value, at least 0.18. For degree 15 choose a positive rational z independently for each rectangle, and upper-bound the cubic \(\sum Q_t(j)f_j z^j\) by its four Bernstein coefficients on the rectangle's attainable t interval clipped below at 1/3, using endpoint and trisection evaluations. Upper-bound the affine term −3t ln z at its maximizing endpoint. For degree 20 and 29 use ψ(t)≤ln g(t), hence the rectangle's maximum t provides the upper bound. Each rectangle's directed interval computation proves the claimed bound in the table up to the displayed rounding, with exact full values in the native output. No floating-point optimization result is relied upon.

Completeness is checked independently by putting all vertices of the rectangles on the common integer lattice and asserting pairwise disjoint interiors and exact total area equal to that of the unit square; closedness and finite number of rectangles imply full coverage. All arithmetic is outward BigInt intervals of scale 10^24 with the earlier verified logarithm series and geometric tail after scaling to [1,2]. The rectangle proof for degree 15 uses exact rational z witnesses, not approximate extrema.

For the infinite range K≥30 the bound holds without any restriction on K because Jensen gives \(J_K\ge D_{\rm Ber}(\theta||p)\), and t≤3theta/4+1/4. Thus
\[
F_K\le \frac43\ln[g(3\theta/4+1/4)/g(\theta)]-D_{\rm Ber}(\theta||p).
\]
The ten one-dimensional directed intervals on [0.18,1] bound this by .19004564765. This is the same elementary interval method used for the preceding K=62 proof.

For every lower witness in the table, y=1 and the specified x gives t strictly above 1/3 and theta<0.18. Take \(V_2=3t-1,\ V_1=1-V_2,\ V_0=V_3=0\). This admissible slot-type distribution supplies a rationally specified lower bound on psi. Evaluate its entropy and weights and subtract J_K. All four displayed lower bounds are independently verified by the native replay. As in the LDP proof, a witness lying at the y=1 boundary can be approximated by interior class fractions with arbitrarily small potential loss; the actual joint LDP lower bound is valid there, including for the simple restriction. The replay checks the separation each row by comparing its exact upper and lower bound integers.

It follows from the genuine joint-degree-conditioned prior LDP that the planted probability of theta≥0.18 is exponentially small at each fixed K≥13. Indeed the set theta≥0.18 is closed and its potential supremum is separated from the unconstrained maximum by at least L−U. No posterior-typicality assertion for the unconditioned iid prior is used; this is the biased joint law.

## 3. Strong detection from the low-cardinality cover

Every positive-likelihood planted slot has at least one high label because f_0=0. The preceding concentration therefore implies that the observation contains a cover of size at most 0.18n with probability tending to one. 

The rejection under the null is independent of K beyond its stated mean-degree profile. For every proposed vertex subset of unweighted fraction theta≤0.18, its weighted stub fraction satisfies
\[
t=3\theta/4+y/4\le 3(0.18)/4+1/4=0.385,
\]
where y is the fraction of degree K vertices in the subset. Under the relaxed null degree-word law, its high-name stub positions are a uniform subset of the full 4n positions at a fixed total T≤floor(0.385⋅4n). The probability of every slot being hit is monotone in T, by coupling uniform subsets by adding random extra positions. Bound at \(T'=\lfloor0.385\cdot4n\rfloor\), which can be modeled as independent marks of margin T'/(4n) conditioned on their total. The denominator is polynomially bounded below, by the binomial mass at its integer mean. Insert a fixed multiplier z=1/4 per high position in the numerator and divide by its constant value z^(T') under total conditioning. The iid slot probability sum over nonzero high counts is then \(\sum_{j=1}^3\binom3j\rho^j(1-\rho)^{3-j}z^j\) with rho tending to .385. Thus the fixed-subset cover probability is at most
\[
\operatorname{poly}(n)\exp\!\left\{\frac43 n\left[\ln\left(\sum_{j=1}^3\binom3j\rho^j(1-\rho)^{3-j}z^j\right)-3\rho\ln z\right]+o(n)\right\}.
\]
There are at most \(\exp(nH(0.18)+o(n))\) candidate subsets. The replay exactly confirms that the combined exponent is negative with absolute margin 0.1430778371711381... per vertex. Hence the relaxed null has no such cover with probability tending to one exponentially. The unweighted null degree-word distinct event has positive limiting probability for every fixed bounded K by the collision argument in the previous packet; requiring distinct slots and simplicity therefore preserves this rejection. The planted lower success follows directly under the actual distinct/simple LDP proved above. The search for such a subset may be exponential. This completes the entire K≥13 positive detection region without implying a computational or hardness statement.

## 4. Native files

Execute prior-detect-replay.js in Node.js. It rigorously verifies all 575 rectangles with common-lattice coverage, the 10 one-dimensional intervals of the universal bound, all four explicit lower witnesses, and the null cover union bound margin. prior-detect-native.json contains the exact lower/upper endpoints in scale 10^24. These exact controls establish the stated all-K result by monotonicity, not by assuming a limiting numerical picture. Earlier proofs independently establish the complete joint prior LDP and the exact 12/13 prior transition; this is an additional statistical detection consequence on its positive side, not an assertion that the thresholds coincide across all conditional models.
