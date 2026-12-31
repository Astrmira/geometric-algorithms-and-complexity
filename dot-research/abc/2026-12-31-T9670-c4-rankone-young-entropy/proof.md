# Asymmetric all-exponent small-support Young law and critical entropy-power law (rank one)

## Theorem (uniform over compact connected groups)

Let G_j be arbitrary nontrivial compact connected groups, with probability Haar measures. Ordered convolution is (f*g)(z)=∫f(x)g(x^{-1}z)dx. Fix interior positive Young exponents p,q,r on either of the two ranges 1<p,q,r<∞ or 0<p,q,r<1, with 1/p+1/q=1+1/r. Write p'=p/(p−1), B_p=p^(1/(2p))/|p'|^(1/(2p')), and Y=B_p B_q/B_r. Thus Y is the exact one-dimensional Euclidean Young constant, less than one on the forward range and greater than one on the reverse range.

For nonnegative nonzero integrable f_j,g_j with finite indicated quasi-norms, set R_j=||f_j*g_j||_r/(||f_j||_p||g_j||_q). Then:

1. Forward: if ||f_j||_1/||f_j||_p→0 and ||g_j||_1/||g_j||_q→0, we have limsup R_j≤Y.
2. Reverse: if ||f_j||_p/||f_j||_1→0 and ||g_j||_q/||g_j||_1→0, we have liminf R_j≥Y. No supplementary pointwise or total variation concentration assumption is needed; the effective support ratios suffice.
3. For probability densities f_j,g_j with finite differential Haar entropies h(f_j),h(g_j) both tending to −∞,

       liminf exp(2h(f_j*g_j)) /
                   [exp(2h(f_j)) + exp(2h(g_j))] ≥ 1.

   This assertion requires neither geometric localization, concentration in Haar measure of almost all probability mass, nor equal/comparable entropy scales. Both inputs are independent, as expressed by convolution.

All three constants are sharp, in particular for every fixed compact connected group admitting a continuous surjective homomorphism onto T. In varying groups the bounds are still uniform. They do not assert sharpness on torus-free groups, higher-codimension constants, quantitative inverse theorems, or a simultaneous uniform limit in the Young exponents near one.

## 1. The common mechanism: ordered nonabelian forward rearrangement

Use the established ordered rearrangement comparison of the previous independent rank-one package (obtained from Tao's connected-group min-convolution inequality, including nonabelian groups). If f*,g* are the symmetric decreasing equimeasurable rearrangements on the probability circle T, then for every target set E,

    ∫_E f*g ≤ ∫_(E*) f**g*.

Here f**g* denotes the convolution of the two rearranged functions, not an iterated rearrangement. Equivalently f*g is majorized by f**g* on T, with equal integral. This is a one-dimensional comparison valid for arbitrary connected compact G; it is not an assumed higher-dimensional Riesz rearrangement. The full layer-cake proof, including general measurable inputs, is in nonabelian_rankone_threshold_and_rigidity_final/proof.md §2.

Consequently convex powers x^r for r>1 give the forward norm comparison, concave powers for 0<r<1 give the reversed comparison, and the convex function x log x gives

    h_G(f*g) ≥ h_T(f**g*)

for probability inputs (the entropy negative part of x log x is bounded by 1/e). These implications can also be obtained directly from call inequalities for (u−t)_+, by positive integral representation of powers or a monotone piecewise-linear approximation to x log x after adding its constant lower bound. All input quasi-norms, L1 and input entropies are preserved under rearrangement. Finite convolution entropies in the entropy assertion follow from concavity of entropy (averaging translations gives h(f*g)≥max(h(f),h(g))) and the upper bound h≤0 on probability Haar groups. Jensen/Fubini apply since the positive part of f log f is integrable when h is finite and the negative part is bounded on probability Haar space.

Hence it suffices to prove the asserted bounds on the circle for the rearranged inputs (without any commutative hypothesis on the original G_j).

## 2. Forward Young: norm concentration follows from the given effective supports

Normalize ||f||_p=||g||_q=1, and hence assume ||f||_1,||g||_1→0. Regard the rearranged functions as symmetric nonincreasing on |x|≤1/2. For fixed 0<a<1/4 and every |x|≥a,

    f(x) ≤ ||f||_1/(2a),   g(x) ≤ ||g||_1/(2a)

a.e. by monotonicity. Let f_0=f·1_(|x|≤a), g_0 similarly. Their omitted Lp and Lq tails tend to zero. The ordinary forward Young inequality with constant one on T and the triangle inequality yield

    ||f*g−f_0*g_0||_r
      ≤ ||f−f_0||_p ||g||_q + ||f_0||_p ||g−g_0||_q = o(1).

The support intervals of f_0 and g_0 have Minkowski sum in (−1/2,1/2), so their circle convolution is exactly the real-line convolution of their zero extensions there, with no wrap. Apply the sharp real-line Young inequality:

    ||f_0*g_0||_r ≤ Y ||f_0||_p ||g_0||_q ≤ Y.

This proves the forward claim. No limiting shape or smoothness assumptions are used.

## 3. Reverse Young: bounded output forces both escort measures to localize

Normalize the input quasi-norms again to one. Now ||f||_1,||g||_1→∞. We only need to examine subsequences along which the normalized output is bounded (if there is none the reverse claim is trivial). On each such subsequence the rearranged output is bounded by the original one, since the concave norm comparison is in the reverse direction.

We show that for every fixed 0<a<1/4,

    ∫_(|x|>a) f(x)^p dx → 0,    ∫_(|x|>a) g(x)^q dx → 0.

Suppose that for some a the first tail is at least δ>0 along a further subsequence. Symmetric monotonicity implies f(x)≥δ^(1/p) a.e. on |x|≤a: indeed an outside portion of measure at most one has p-power mass≥δ and all inside values dominate its essential supremum. Similarly, since ||g||_q=1, g(x)≤a^(−1/q) a.e. on |x|≥a/2. Thus the inner L1 mass ∫_(|x|≤a/2)g tends to infinity. For |z|≤a/2, every |y|≤a/2 satisfies |z−y|≤a, and so

    (f*g)(z) ≥ δ^(1/p) ∫_(|y|≤a/2)g(y)dy → ∞

uniformly a.e. on the central interval. The r-quasi-norm would diverge, a contradiction. Interchange the roles of f,g to obtain the other tail statement. Note explicitly that we used the L1 growth of the *other* function; unequal exponents and arbitrary relative concentration speeds are permitted.

For the same f_0,g_0 truncations it follows that their p and q quasi-norms tend to one. Monotonicity of convolution and the positive r-quasi-norm, no wrap, and the sharp reverse real Young inequality now yield

    ||f*g||_r ≥ ||f_0*g_0||_r ≥ Y ||f_0||_p||g_0||_q = Y−o(1).

Taking a subsequence for the liminf proves the claimed uniform reverse result, even if there is no originally given concentration of the escort probability densities f^p and g^q. Peak spikes of small escort mass cannot evade this argument: a diffuse portion of one input turns the growing central L1 mass of the other into diverging output on an interval.

## 4. Shannon entropy power: use concentration *or* a divergent entropy gain

The entropy result is not deduced by interchanging a limit in an exponent with the small-support limit. It has its own direct proof.

Let h_f,h_g tend to −∞. If |h_f−h_g|→∞ along a subsequence, entropy monotonicity immediately implies

    exp(2h(f*g))/(exp(2h_f)+exp(2h_g))
       ≥ 1/(1+exp(−2|h_f−h_g|)) → 1.

To rule out a subsequence violating the theorem, it therefore suffices to consider bounded |h_f−h_g|, with the indicated entropy power ratio bounded (indeed it would be bounded below one). Pass to the circle rearrangements. Their convolution entropy is no larger, and their entropy monotonicity still holds. Thus its entropy increment over each input is bounded above, since the input entropy difference is bounded.

For any fixed 0<a<1/2 suppose the tail mass d=∫_(|x|>a) f(x)dx≥δ>0 along a subsequence of rearranged inputs. In the tail, f≤1/(2a) by monotonicity and normalization. Decompose f=(1−d)f_0+d f_1 into normalized inside/outside parts, omitting f_0 when d=1. Then ||f_1||_∞≤1/(2ad), so h(f_1)≥log(2ad). By concavity and translation-average entropy monotonicity,

    h(f*g) ≥ (1−d) h(f_0*g)+d h(f_1*g)
           ≥ (1−d) h_g+d log(2ad)
           = h_g+d(−h_g+log(2ad)).

The increment diverges because d≥δ and h_g→−∞. This contradicts bounded increment. The same reasoning applies to g. Both rearranged probability laws must therefore localize at the center, in the sense of mass tending to one in every fixed central interval. This conclusion is *not* assumed of the original densities before rearrangement.

Let independent real X,Y have these rearranged densities on (−1/2,1/2], and write S=X+Y, Z=S mod 1 represented in (−1/2,1/2], K=S−Z∈{−1,0,1}. Both real input differential entropies equal their Haar circle entropies. Probability K≠0 tends to zero, since if |X|,|Y|<1/4 then K=0. The exact split-by-integer identity is

    h_R(S) = h_T(Z)+H(K | Z).

It follows by partitioning the real density into its three integer-translated pieces; at each Z, their normalized proportions are the conditional probabilities of K. The integrals are finite: h_R(S)≥max(h_f,h_g) by entropy concavity on R and h_R(S)≤log 2 by its support, while h_T(Z) is finite by the same convolution monotonicity on T. The discrete conditional entropy is between zero and H(K)≤H_binary(Pr[K≠0])+Pr[K≠0]log 2, which tends to zero. Apply the classical one-dimensional real Shannon entropy-power inequality to X,Y (finite entropy and bounded support):

    exp(2 h_T(Z)) ≥ exp(−2H(K)) [exp(2 h_f)+exp(2 h_g)].

This contradicts a subsequence violating the claimed liminf and proves the result. Wide entropy-scale gaps, mixtures carrying a deep small spike, and all possible weak concentration failures are covered by the two earlier alternatives.

## 5. Sharpness and common Gaussian mechanism

For p,q,r in either interior range, take equality real-line Gaussians F(x)=exp(−a x²), D(x)=exp(−b x²), with a=|p'|, b=|q'|. Put

    F_s(x)=Σ_(m∈Z) exp(−a(x+m)²/s²),
    D_s(x)=Σ_(m∈Z) exp(−b(x+m)²/s²).

Their circle convolution is exactly the periodization of the real Gaussian convolution, by Tonelli and unfolding; the real convolution equals s sqrt(π/(a+b)) exp(−ab x²/[(a+b)s²]). For each fixed w>0,

    (1/s)∫_T F_s^w → ∫_R exp(−wa t²)dt.

Indeed in |x|≤1/2 the sum of m≠0 terms is uniformly O_a(exp(−c_a/s²)), negligible after division by s for any w>0 (use the mean-value inequality on bounded values when w≥1, and subadditivity when w<1). The main term follows by scaling and monotone convergence. The same argument applies to the other Gaussian and convolution, keeping its scalar multiplier. Thus the Young sharp ratios converge to the exact Euclidean Y. The L1-to-Lp ratio is asymptotic to a positive constant times s^(1−1/p), giving the required input scales for both ranges.

For entropy, use normalized real Gaussian densities at scale s and periodize. If S is a centered Gaussian of scale O(s), the integer part K=S−(S mod 1) now may have arbitrary integer value, but E|K|→0 by its Gaussian tail. Therefore H(K)→0: for 0<u<1 compare its distribution with the probability proportional to u^|k| on Z, giving

    H(K) ≤ log((1+u)/(1−u)) + E|K| log(1/u);

choose u=sqrt(E|K|) for nonzero sufficiently small mean. The entropy split identity extends by absolute integrability of the Gaussian density logarithm and this finite discrete entropy (or summing finite tails then passing to the limit). Hence each periodization changes entropy by o(1), and real Gaussian entropy power equality transfers to the circle ratio. The input entropies tend to −∞.

Finally any continuous surjective homomorphism χ:G→T pushes Haar to circle Haar. Convolution of pullback functions is exactly the pullback of the circle convolution (integrate over χ(x)), and all displayed norms/entropies are preserved. Thus the constants are sharp on any such G.

## Scope, relation to concentration geometry, and sources

This is a single uniform rank-one law coupling symmetric-decreasing rearrangement, forward and reverse sharp convolution estimates, and the entropy power inequality in a singular regime. In particular it supplies the earlier physical ellipse palette concentration functional as the symmetric reverse-Young specialization (with its own separate inverse theorem), while also covering asymmetric profiles and the independent critical entropy assertion. It formally distinguishes all these from the conjectural higher-codimension law when G has no circle quotient.

Sources:
- Prior nonabelian_rankone_threshold_and_rigidity_final/proof.md §2, ordered rearrangement; Tao, *A variant of Kemperman's theorem*, Theorem 2, https://terrytao.wordpress.com/2011/12/26/a-variant-of-kempermans-theorem/.
- Sharp real Young and reverse Young: Beckner, Brascamp–Lieb, Barthe; Barthe, *Optimal Young's inequality and its converse: a simple proof*, arXiv:math/9704210. The exact constants and Gaussian extremizers are also restated in Wu–Yang arXiv:2612.03250, §2.1, but their global locally compact group formula is not being applied here (a compact group's global dimension obstruction is zero).
- Chirikjian, *Information-theoretic inequalities on unimodular Lie groups*, §7, https://pmc.ncbi.nlm.nih.gov/articles/PMC2990239/: explains why global, unsaturated Euclidean EPI fails on compact groups. Our result is an asymptotic low-entropy statement, not that global claim.
- Classical Shannon–Stam–Blachman real entropy power inequality. 
