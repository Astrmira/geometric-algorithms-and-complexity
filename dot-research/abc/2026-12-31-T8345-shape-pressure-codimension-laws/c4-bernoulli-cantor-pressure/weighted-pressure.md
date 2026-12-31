# Weighted Bernoulli extension: a probability-convolution pressure

**Theorem (strict extension).** In the no-carry circular Cantor model of proof.md, allow any positive probabilities \(p_a>0,\ \sum_{a\in D}p_a=1\) for the digits, still independently at each level. Define
\[
 W_s=\sum_{a+c=s}(p_a p_c)^3,\qquad s\in D+D.
\]
Then the typical pair-palette exponent and mean exponent are the unique root \(\alpha\in(1,2)\) of
\[
 \boxed{\sum_s W_s^{\alpha/6}=1.}               \tag{Q}
\]
Explicitly for every \(\epsilon>0\),
\[
 \Pr(n^{\alpha-\epsilon}\le E(P_n)\le n^{\alpha+\epsilon})\to1,
 \qquad \mathbb E E(P_n)=n^{\alpha+o(1)}.
\]
The support must still use base \(b>2\max D+1\) without carry, a short initial circle arc, at least two digits, and independent identically distributed digits. Shape axis ratios remain unrestricted for the lower and fixed nonround for the upper.

The earlier uniform formula is the special case \(p_a=1/m\), hence \(W_s=r_s/m^6\). This supplement uses the exact same prefix separation, deterministic upper (2), exact circle Voronoi criterion and disjoint representation matching established in proof.md.

## 1. Root and weighted representation identity

All \(W_s\in(0,1)\), so the left side of (Q) is strictly decreasing continuous in \(\alpha\). At \(\alpha=1\) it exceeds one: each diagonal representation \(a+a=2a\) contributes \(p_a^6\), and these sum digits are distinct, so the sum of their sixth-root lower bounds is \(\sum_a p_a=1\); at least one off-diagonal positive contribution strictly increases the total. At \(\alpha=2\) the sum is below one, since for each sum digit
\((\sum_{a+c=s}(p_a p_c)^3)^{1/3}\le\sum_{a+c=s}p_a p_c\), strictly if that sum has more than one representation (some off-diagonal pair and its swap supply such a sum). Summing yields \(<(\sum p_a)^2=1\). Thus the root exists uniquely in \((1,2)\).

For a prefix cell \(\omega\), its probability is \(p_\omega=\prod_l p_{\omega_l}\). For any fixed sum digit string \(\mathbf s\) of length \(k\), the exact weighted representation identity is
\[
 \sum_{\omega+\nu=\mathbf s}(p_\omega p_\nu)^3
 =\prod_{l=1}^k W_{s_l}.                         \tag{1}
\]
This follows coordinatewise by finite factorization and the no-carry condition.

## 2. Weighted upper with no saddle-point estimate needed

Use deterministic hierarchy (2) of the main proof: a shape count at most \(C_b(1+\sum_k W_k^{\rm act})\), where \(W_k^{\rm act}\) counts sum-prefix strings with two active prefix cells (each having at least three observations; same-cell representations permitted).

For distinct cells \(\omega,\nu\), their joint activity probability is at most \(C n^6(p_\omega p_\nu)^3\) by a six-distinct-index union bound, and at most one. Use a representation union bound and (1). The probability a fixed sum string is represented by distinct active cells is at most
\[
 \min(1,Cn^6\prod_l W_{s_l}).
\]
With \(q=\alpha/6\in(0,1)\), the elementary inequality \(\min(1,z)\le z^q\) and (Q) give a direct uniform expectation at every level:
\[
 \begin{aligned}
 \mathbb E W_k^{\rm act,dist}
 &\le C^q n^\alpha\sum_{\mathbf s}\prod_l W_{s_l}^{q}\\
 &=C^q n^\alpha(\sum_s W_s^q)^k=C^q n^\alpha.
 \end{aligned}
\]
Diagonal represented strings contribute at most the active-cell count, always \(\le n/3\). It suffices to sum \(O(\log n)\) levels. The remaining levels have negligible expectation: put \(\kappa=\sum_a p_a^3<1\). The expected active-cell count at level \(k\) is at most \(C n^3\kappa^k\), and distinct active-cell-pair counts at most \(C n^6\kappa^{2k}\) by independence of the distinct observation labels in the union bound. For \(k\ge C_0\log n\) with sufficiently large fixed \(C_0\), those geometric tails sum to \(o(1)\). Hence
\(\mathbb E E(P_n)\le O(n^\alpha\log n)\) by the deterministic hierarchy and Markov gives the asserted exponent upper with high probability.

## 3. Gibbs-tilted real prefix representations attain the exponent

All logarithms here are natural. Define a probability distribution on sum digits and conditional ordered digit pairs:
\[
 \pi_s=W_s^{\alpha/6},\qquad
 \rho_{a,c\mid s}=(p_a p_c)^3/W_s\quad(a+c=s).
\]
The joint type target \(\theta_{a,c}=\pi_{a+c}\rho_{a,c\mid a+c}\) is symmetric under swapping \(a,c\), and strictly positive. Set
\[
 P=-\sum_{a,c}\theta_{a,c}\log p_a
   =-\sum_{a,c}\theta_{a,c}\log p_c >0,\qquad
 H_c=-\sum_{a,c}\theta_{a,c}\log \rho_{a,c\mid a+c},
 \quad H_\pi=-\sum_s\pi_s\log\pi_s .
\]
There is an off-diagonal sum with two ordered pair representations, hence \(H_c>0\). The explicit Gibbs weights give the identities
\[
 H_c=6P+\sum_s\pi_s\log W_s,\qquad
 H_\pi=-\frac{\alpha}{6}\sum_s\pi_s\log W_s
       =\alpha(P-H_c/6).                       \tag{2}
\]
In particular \(6P-H_c>0\). Let \(a_*=6/(6P-H_c)>1/P\). Then \(a_* H_\pi=\alpha\).

Choose any fixed \(a\) sufficiently close to \(a_*\) from below, still greater than \(1/P\). For any desired exponent slack one can choose it so \(a H_\pi>\alpha-\epsilon\). Put \(k=\lfloor a\log n\rfloor\). Approximate the joint distribution \(\theta_{a,c}\) by integer counts summing to \(k\), each count within a fixed constant of \(k\theta_{a,c}\); denote the resulting type by \(\theta^{(k)}\) and its sum marginal by \(\pi^{(k)}\). For every sum string of type \(\pi^{(k)}\), the number of ordered prefix-pair representations having exactly that joint type is
\[
 \prod_s \frac{(k\pi_s^{(k)})!}{\prod_{a+c=s}(k\theta_{a,c}^{(k)})!}
 =\exp(k H_c-O(\log k)),
\]
where the equality indicates upper and lower exponential estimates up to powers of \(k\), by the elementary multinomial type-class estimates; the target probabilities are fixed positive. All such pairs use distinct cells for large \(k\) (their joint type contains off-diagonal positions). Complement uniqueness means their unordered cell pairs form a matching, with cardinality at least half the count; no distinct unordered pairs share a cell. Rounding the type need not preserve exact symmetry, because both marginals differ from the symmetric target only by \(O(1/k)\).

Poissonize at mean \(n/2\). For each of the two cells of one such representation, its mass is \(\exp(-kP+O(1))\), uniformly over the representation, by the type marginal identity. Thus its mean occupancy is \(\lambda=\Theta(n e^{-kP})\to0\) since \(aP>1\), and its exact-three-activity probability is \(\Theta(n^3e^{-3kP})\). Different cells are independent. The expected number of active pairs in the representation matching is at least
\[
 n^6\exp(k(H_c-6P)-O(\log k))
 =n^{6-a(6P-H_c)-o(1)}\longrightarrow\infty
\]
because \(a<a_*\). Independent matching edges then imply the probability of no active pair tends to zero, uniformly over all sum strings of this type. The number of those strings is \(\exp(kH_\pi-O(\log k))=n^{aH_\pi-o(1)}\). Their expected fraction not represented tends to zero, so with probability tending to one at least half are represented (Markov; no assumption that different strings' events are independent).

For each represented string pick an active matched cell pair and the middle observation of the three in each cell. The exact circular pair criterion and separated sum-prefix intervals force at least one separate shape per string, just as for the uniform proof. Thus the Poisson sample requires at least \(n^{\alpha-\epsilon-o(1)}\) shapes with probability tending to one. Coupling to iid fixed size \(n\) (the Poisson size is at most \(n\) with high probability) and monotonicity of palette cost under additional points transfer the bound. As the slack was arbitrary, this proves both high-probability and mean lower at exponent \(\alpha\).

## 4. Concentration of sampling can *increase* geometric complexity

For binary digits with probabilities \(p,1-p\), (Q) reduces to
\[
 p^\alpha+(1-p)^\alpha+
 2^{\alpha/6}[p(1-p)]^{\alpha/2}=1.
\]
The support is exactly the same Cantor set for every \(0<p<1\). Yet the root at \(p=1/2\) is approximately \(1.684756955\); at \(p=0.9\) it is approximately \(1.744017333\); at \(p=0.99\) it is approximately \(1.831994612\). More strongly, as \(p\to1\) (or \(0\)) the root tends to \(2\), the worst possible quadratic exponent. For any fixed \(1<\alpha_0<2\), write \(\epsilon=1-p\). The deficit of the first term from one is \(O(\epsilon)\), while the middle mixed term is \(\Theta(\epsilon^{\alpha_0/2})\), dominating this deficit as \(\epsilon\downarrow0\). Thus the pressure evaluated at each fixed \(\alpha_0<2\) eventually exceeds one, implying its strictly decreasing pressure root is above \(\alpha_0\). The upper bound \(2\) was proved already. Therefore concentrating the iid law almost entirely along one repeated digit can force typical palette complexity arbitrarily close to quadratic despite unchanged geometric support.

This rigorous phenomenon, together with the equal-support-and-sumset-dimension alphabets of the uniform proof, shows both representation multiplicity and sampling mass govern the geometry. Non-iid symbolic correlations, overlapping digit constructions, and arbitrary smooth/fractal support are not covered by this theorem; the pressure conjectures for them are separate.