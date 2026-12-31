# Fractal full-trace pressure: general sharp lower, partition upper, exact binary law

**Scope and theorem.** In the iid positive Bernoulli no-carry circular digit model (alphabet \(D\subset\{0,\ldots,M\}\), \(|D|\ge2\), base \(b>4M+1\), short support arc), let \(T(P_n)\) be the minimum number of real SPD shapes needed to retain **all strictly attainable ellipse traces** on the stock. Every shape may translate and scale freely per trace.

For the four-distinct-cell pressure define
\[
 W_s^{(4)}=\sum_{a_1+a_2+a_3+a_4=s}\prod_{i=1}^4 p_{a_i}^2,\qquad
 \sum_s (W_s^{(4)})^{\alpha_4/8}=1 .            \tag{1}
\]
This root is unique and \(1<\alpha_4<4\). For every integer partition \(\mathbf t=(t_1,\ldots,t_j)\) of 4 define
\[
 W_s^{\mathbf t}=\sum_{\sum_i t_i a_i=s}\prod_{i=1}^j p_{a_i}^{t_i+1},\qquad
 \sum_s (W_s^{\mathbf t})^{\alpha_{\mathbf t}/(4+j)}=1.
 \tag{2}
\]
The partition of four ones gives (1). Then for every exponent slack \(\epsilon>0\), with probability tending to one,
\[
 n^{\alpha_4-\epsilon}\le T(P_n)\le
 n^{\max_{\mathbf t}\alpha_{\mathbf t}+\epsilon},
\]
and the same exponent lower/upper hold for expectation. Both bounds use physical ellipses, and the upper can use one stipulated nonround spectral ratio.

For every **binary** alphabet with arbitrary positive digit probabilities \(p,q=1-p\), the four-ones root strictly dominates every other partition root. Hence here there is an exact exponent
\[
 T(P_n)=n^{\alpha_4+o(1)}\quad\text{in probability and mean},\qquad
 p^{\alpha_4}+q^{\alpha_4}
 +2^{\alpha_4/4}(p^{3\alpha_4/4}q^{\alpha_4/4}
               +p^{\alpha_4/4}q^{3\alpha_4/4})
 +6^{\alpha_4/8}(pq)^{\alpha_4/2}=1.           \tag{3}
\]
For uniform binary digits the root solves
\(2^{\alpha_4}=2+2\,4^{\alpha_4/8}+6^{\alpha_4/8}\), approximately 2.840115450788. This is now a theorem in the binary no-carry class; the earlier broad fractal full-trace pressure conjecture remains open for general alphabets (comparison of repeated-cell partition roots), carry models and correlated measures. The four-distinct pressure lower is independently established for every positive digit alphabet.

## 1. Exact geometry input: four switching gaps

Use the proved full-circle strict trace classification (root archive "Exact complete ellipse trace palette on circular stocks; sharp quartic angular scale", section 1, and its use in c4_cyclic_palette_sumset_final/random-all-traces.md). Traces with zero or one circular selected run can be produced by every fixed shape. Any two-run trace is described by four distinct actual adjacent-sample switching gaps \(I_1,\ldots,I_4\), lifted successively into one turn starting with a miss-to-hit gap. Nonround shapes are feasible exactly for the open major-axis arc
\[
 \phi\in\tfrac14(I_1+I_2+I_3+I_4)-\pi/2 \pmod\pi .
\]
Its length is one quarter of the sum of the actual gap widths. The complementary trace shifts the feasible major axis by \(\pi/2\). More runs are impossible. Any four distinct gaps witness real two-run traces, and their allowable angles are independent of the chosen nonround condition number. In particular their necessary fourfold angle modulo a turn belongs to the sum of the gaps modulo a turn.

The no-carry digit prefix intervals of length k are contained in
\(J_\omega=[a_\omega,a_\omega+\delta M b^{-k}/(b-1)]\).
For any weighted sum of four such intervals, anchors have digits in \(\{a_1+\cdots+a_4:a_i\in D\}\) and width \(4\delta M b^{-k}/(b-1)<\delta b^{-k}\), so distinct sum-prefix strings give disjoint intervals, with no wrap collision in the chosen short support.

## 2. Deterministic hierarchy and repeated-cell upper bound

The circular gap across the unused complement of the support has a uniform positive width; all traces involving it are covered by a fixed constant angular grid by the exact width formula. Handle the other gaps as follows. For each gap between consecutive sample points, let its split level k be the least digit-prefix length at which its two endpoints belong to distinct cells. The gap width is at least \(c b^{-k}\) because of separation at that level, and both endpoints belong to the same parent cell of level k−1. For a two-run trace take k to be the minimum split level of its four gaps. Thus all four gaps are each contained in some parent cell of level k−1, and at least one gap has width \(\ge c b^{-k}\).

If one parent cell contains \(t\) of these distinct gaps, it must contain at least \(t+1\) actual observations: the gaps internal to a cell are edges of the path of its sample points in angular order. So the multiplicities on distinct parent cells give one of the five integer partitions \(\mathbf t=(t_1,\ldots,t_j)\) of four, and its required cells each have at least \(t_i+1\) points. The sum of their four switch positions lies in the corresponding weighted sum-prefix interval, of width \(O(b^{-(k-1)})\). Cover this interval by direction samples for \(4\phi\) of mesh strictly less than \(c b^{-k}/2\), and take both lifts/branches of major-axis directions modulo \(\pi\) to cover the complementary trace too. This costs \(O_b(1)\) directions per represented sum-prefix string and multiplicity partition: each possible four-gap sum interval inside it has length at least \(c b^{-k}\) and is hit by the grid. All sampled directions can have the same fixed nonround aspect.

Thus \(T(P)\) is at most a constant times the sum over levels and partitions of represented sum-prefix strings, for which there exist j distinct prefix cells with the required occupancy counts and the specified weighted sum. For a fixed collection of distinct cells of probabilities \(p_{\omega_i}\), a union bound over \(\sum_i(t_i+1)=4+j\) distinct observation indices bounds their occupancy coincidence probability by \(C n^{4+j}\prod_i p_{\omega_i}^{t_i+1}\). Summing all representations for a fixed weighted sum string, permitting repeated cells for the sake of this upper bound, factorizes by digits to
\[
 \min\big(1,C n^{4+j}\prod_l W^{\mathbf t}_{s_l}\big).
\]
The total mass \(\sum_s W_s^{\mathbf t}=\prod_i(\sum_a p_a^{t_i+1})<1\), so (2) has a unique positive root \(<4+j\) (left side at zero is the size of the weighted digit-sum alphabet, at \(\alpha=4+j\) it is this total mass). With \(q=\alpha_{\mathbf t}/(4+j)\in(0,1)\), use \(\min(1,z)\le z^q\) and (2). The expected number of represented strings per level per partition is at most \(C n^{\alpha_{\mathbf t}}\). Beyond \(O(\log n)\) levels their expectations sum to \(o(1)\) by the geometric tail \(C n^{4+j}(\prod_i\sum_a p_a^{t_i+1})^k\). Thus sum over the five partitions and levels proves the expectation upper \(O(n^{\max\alpha_{\mathbf t}}\log n)\); Markov proves its exponent high-probability form. The calculation explicitly includes repeated-cell traces and does not silently treat every four-gap demand as four distinct cells.

## 3. Four-distinct lower: symmetric conditional entropy controls overlapping representations

At \(\alpha=1\), the left side of (1) exceeds one because diagonal representations contribute \(p_a^8\) for the distinct sum digits \(4a\), and non-diagonal positive contributions strictly increase their eighth-root sum. At \(\alpha=4\), each summand is a two-norm of products \(\prod_i p_{a_i}\) over its representations; summing these norms is strictly below the sum of all products \(1\), because there is a sum with multiple permuted representations. All \(W_s^{(4)}\in(0,1)\). This proves the root interval and uniqueness.

Use natural logarithms. Introduce the Gibbs-tilted sum distribution and conditional joint ordered quadruple distribution
\[
 \pi_s=(W_s^{(4)})^{\alpha_4/8},\qquad
 \rho_{a_1,\ldots,a_4\mid s}=\frac{\prod_i p_{a_i}^2}{W_s^{(4)}}
 \ \ (a_1+\cdots+a_4=s).
\]
Its joint distribution \(\theta=\pi\rho\) is strictly positive and conditional exchangeable under all four coordinates. Set \(P=-\mathbb E_\theta\log p_{a_i}\) (same for all i), \(H_c=H(a_1,\ldots,a_4\mid s)\), and \(H_\pi=H(s)\). The Gibbs identity gives
\[
 H_c=8P+\sum_s\pi_s\log W_s^{(4)},\quad
 H_\pi=\alpha_4(P-H_c/8).
\]
Thus \(8P-H_c>0\) and with \(a_*=8/(8P-H_c)>1/P\), we have \(a_*H_\pi=\alpha_4\). Here \(H_c>0\) because at least one sum has distinct permuted representations of positive probability.

Choose fixed \(a\in(1/P,a_*)\) arbitrarily close to \(a_*\), set \(k=\lfloor a\log n\rfloor\), and approximate \(\theta\) by an integer joint type on ordered digit quadruples, with counts differing by at most a fixed bound from \(k\theta\). Its sum-digit type \(\pi^{(k)}\) approximates \(\pi\). For each fixed sum string \(\mathbf s\) of that type, the number of ordered prefix-cell quadruples of the chosen joint type is
\[
 L_{\mathbf s}=\exp(k H_c+O(\log k)).
\]
This follows from the product of multinomial completion counts by positions of each sum digit. All four prefix cells in such a tuple are distinct because the target joint type is strictly positive, hence every pair of digit positions differs on some coordinates for sufficiently large k. Discarding ordering loses at most \(4!\), so the number of distinct four-cell sets in this type family is comparable to \(L_{\mathbf s}\).

Poissonize the stock at mean \(n/2\). For each cell used in such a representation, the marginal digit counts imply mass \(\exp(-kP+O(1))\), whether it occurs in position 1, 2, 3 or 4; the integer type may not be exactly symmetric but all log-mass errors are bounded. Its mean occupancy \(\lambda=\Theta(n e^{-kP})\to0\) as \(aP>1\). Declare a cell active when it has **exactly two** observations; its active probability is \(\Theta(n^2e^{-2kP})=\Theta(p_*)\), say, with \(p_*=n^2e^{-2kP}\). For each sum string let \(Z_{\mathbf s}\) count its chosen type-family four-cell sets all active. Independence across distinct prefix cells yields
\[
 \mathbb E Z_{\mathbf s} = L_{\mathbf s}\Theta(p_*^4)
             =n^{8-a(8P-H_c)+o(1)}\to\infty,
\]
uniformly over these sum strings.

The representation quadruples are not matchings, so mere mean growth is not enough. For \(j=1,2,3\), write \(H_j=H(a_1,\ldots,a_j\mid s)\) under the exchangeable target. Due to exchangeability, conditional entropy increments \(H_j-H_{j-1}\) are nonincreasing with j: after conditioning on s, adding more previous variables can only reduce the next-variable entropy, and swapping coordinate labels keeps the distribution unchanged. Therefore \(H_j/j\ge H_c/4\).

For two ordered representations sharing j prefix-cell labels (possibly in different coordinate positions), choose the first representation and the finite identification pattern between their shared coordinates. The given j shared prefix strings and sum string determine the required empirical marginal type in those positions for the second representation; if inconsistent, there are zero completions. Otherwise, counting the remaining-coordinate conditional joint completions gives at most
\(\exp(k(H_c-H_j)+O(\log k))\) choices for the second representation. This is the multinomial bound applied separately to each combination of the sum digit and the j fixed digits; the empirical entropies agree with target up to \(O(\log k/k)\), as target probabilities are fixed positive and joint type is rounded by bounded counts. By target exchangeability the entropy \(H_j\) is the same for any j coordinate positions, including crossings between them.

Thus the total ordered-pair count with this overlap is at most
\(\exp(k(2H_c-H_j)+O(\log k))\) times a fixed identification constant. Their joint activity probability is \(O(p_*^{8-j})\) by independence of their \(8-j\) distinct cells. Dividing their second-moment contribution by the square of the mean gives at most
\[
 \exp(-k H_j+O(\log k))p_*^{-j}
 \le n^{\,j[a(2P-H_c/4)-2]+o(1)}\to0
\]
since \(a<a_*=2/(2P-H_c/4)\). Identical unordered four-cell sets (all four shared) contribute only \(O(\mathbb E Z_{\mathbf s})=o((\mathbb E Z_{\mathbf s})^2)\). Disjoint unordered sets have independent activity. Hence \(\operatorname{Var} Z_{\mathbf s}=o((\mathbb E Z_{\mathbf s})^2)\) uniformly over the chosen sum strings, proving that each is represented by four active cells with probability tending to one.

The number of sum strings of type \(\pi^{(k)}\) is
\(\exp(k H_\pi-O(\log k))=n^{aH_\pi-o(1)}\).
The expected fraction not represented tends to zero by the uniform bound, and Markov shows at least half are represented with probability tending to one (no independence between strings required). For each represented string take any successful set of four distinct active cells. The two points in each cell are consecutive and their gap is a real switching gap lying wholly in that cell. The four different gaps define an actual two-run ellipse trace. Necessity of its fourfold angle restricts the shape to the sum-prefix interval of that string modulo one turn. Different strings have disjoint sum intervals, so each shape covers at most one of these demands, even when optimizing all orientations/aspects. Hence \(T(P)\ge n^{aH_\pi-o(1)}\) with high probability.

Choose \(a<a_*\) sufficiently close for \(aH_\pi>\alpha_4-\epsilon\). Couple the Poisson size (mean n/2) to an iid sequence with n observations, using that Poisson size ≤n with high probability. Monotonicity for all attainable traces holds: any trace on a smaller stock has some witnessing ellipse, whose strict signs can also be arranged on the finitely many extra distinct points by arbitrarily small radius perturbation while preserving its original strict signs (avoid finitely many equal-power radii). This yields an attainable trace in the larger stock, and restricting a retaining palette for the larger stock covers the original trace. Thus lower high probability and expectation follow for fixed n. This establishes the general distinct-cell pressure lower.

## 4. Binary exactness: all repeated partitions are strictly subordinate

Let \(D=\{a,b\}\), \(p=\Pr(a),q=1-p\). Translation/dilation of the digits does not change distinct sums or pressure weights, so normalize to \(D=\{0,1\}\). Put \(F(\alpha)\) for the full pressure left side in (3), and \(G_{\mathbf t}(\alpha)\) for partition (2). Explicit digit sums yield
\[
\begin{array}{c|l}
 \mathbf t&G_{\mathbf t}(\alpha)\\\hline
 (4)&p^\alpha+q^\alpha\\
 (3,1)&p^\alpha+q^\alpha+p^{2\alpha/3}q^{\alpha/3}+p^{\alpha/3}q^{2\alpha/3}\\
 (2,2)&p^\alpha+q^\alpha+2^{\alpha/6}(pq)^{\alpha/2}\\
 (2,1,1)&p^\alpha+q^\alpha+2^{\alpha/7}(p^{5\alpha/7}q^{2\alpha/7}+p^{2\alpha/7}q^{5\alpha/7})+(pq)^{3\alpha/7}
\end{array}
\]
The first three are strictly below full pressure for positive p,q and \(\alpha>0\): the full extreme mixed terms have higher imbalanced exponents \(3\alpha/4,\alpha/4\) than \(2\alpha/3,\alpha/3\) and larger coefficients, their symmetric sum is larger by \(\cosh\) monotonicity; the full center coefficient \(6^{\alpha/8}>2^{\alpha/6}\); also all mixed terms are positive.

For \((2,1,1)\), we first show the full root satisfies \(\alpha_4>11/5\). Let \(\alpha_0=11/5\). By \(p^\alpha\ge p^2+(\alpha-2)p^2\log p\) (exponential tangent) and \(-p\log p\le1-p\), and the analogous q bounds,
\[
 1-p^\alpha-q^\alpha\le (2\alpha-2)pq\quad(\alpha\ge2).
\]
For \(2\le\alpha\le3\), putting \(p/q=e^{2u}\) gives
\[
 \frac{p^{3\alpha/4}q^{\alpha/4}+p^{\alpha/4}q^{3\alpha/4}}{pq}
 =2^{3-\alpha}\frac{\cosh(\alpha u/2)}{\cosh(u)^{\alpha-2}}
 \ge 2^{3-\alpha},
\]
since \(\alpha/2\ge1,\ \alpha-2\le1\). The full mixed term at \(\alpha_0\) is thus at least \(2^{3-3\alpha_0/4}pq=2^{27/20}pq>(12/5)pq=(2\alpha_0-2)pq\). Hence \(F(\alpha_0)>1\), so its strictly decreasing root lies above \(\alpha_0\).

For any \(\alpha\in[11/5,4)\), write \(x=p/q\ge1\) (swap if needed), \(z=x^{\alpha/14}+x^{-\alpha/14}\ge2\), and
\(A=2^{\alpha/4},\,C=2^{\alpha/7},\,B=6^{\alpha/8}\).
Dividing the difference of full and repeated mixed pressures by \((pq)^{\alpha/2}\) gives
\[
 \frac{F-G_{(2,1,1)}}{(pq)^{\alpha/2}}
 = A(x^{\alpha/4}+x^{-\alpha/4})
      -C(x^{3\alpha/14}+x^{-3\alpha/14})
      +B-(pq)^{-\alpha/14}.
\]
The symmetric power sum increases with its positive exponent. Also
\[
 (pq)^{-\alpha/14}=(x^{1/2}+x^{-1/2})^{\alpha/7}
 \le x^{\alpha/14}+x^{-\alpha/14}=z
\]
by subadditivity at \(0<\alpha/7<1\). Consequently the difference divided by the factor is at least
\[
 (A-C)(z^3-3z)+B-z.                            \tag{4}
\]
At \(\alpha=11/5\), \(A>29/20,\ C<5/4,\ B>13/8\), as checked exactly by raising to the integer denominators; thus \(A-C>1/5\) and \(2(A-C)+B>2\). The difference \(A-C\) and B are increasing in \(\alpha\) (direct differentiation), so these bounds hold throughout the interval. At \(z=2\), (4) is strictly positive. Its derivative in z for \(z\ge2\) is \((A-C)(3z^2-3)-1>0\). Therefore \(F>G_{(2,1,1)}\) throughout this range. Evaluating every repeated partition at the full root proves all their roots are strictly smaller.

This establishes binary exactness. For \(p\to1\) (or zero), the same equation (3) shows \(\alpha_4\to4\): for every fixed exponent below 4 the mixed term with one rare digit has order \(q^{\alpha/4}\), dominating the deficit \(1-p^\alpha=O(q)\), so the decreasing pressure root eventually exceeds that exponent. Thus concentration along one repeated digit, on unchanged geometric support, makes the full-trace palette approach quartic complexity, even while its pair palette approaches only quadratic.

For general alphabets the proven partition-root upper and distinct-cell pressure lower leave a specific gap: establish or refute that the four-ones pressure root always dominates the other four partitions. We do not infer this comparison from numerical exploration. The hypergraph overlap obstacle for the distinct-representation lower is resolved here by genuine conditional entropy monotonicity and the positive slack below the pressure scale.