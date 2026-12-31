# Fractal pair palettes are governed by additive representation pressure

**Theorem (new).** Let \(D\subset\{0,\ldots,M\}\) be any distinct integer digit alphabet of size \(m\ge2\), with \(b\) an integer base \(b>2M+1\) (no carries in the two-term sum). Take iid uniform digits \(\xi_l\in D\), and let the random point on the unit circle have angle
\[
 \theta=\delta\sum_{l\ge1}\xi_l b^{-l},
\]
for a fixed positive scale \(\delta\) small enough to keep the support in a short open arc (translation of all angles is also immaterial). Let \(P_n\) be \(n\) independent such points, and \(E(P_n)\) the minimum number of actual SPD ellipse shapes, freely translated and expanded per request, needed to strictly select all unordered pairs.

Write \(S=D+D\), and \(r_s=\#\{(a,c)\in D^2:a+c=s\}\) for ordered digit representation counts. There is a unique positive solution \(\alpha\) of
\[
 \boxed{m^\alpha=\sum_{s\in S}r_s^{\alpha/6}.}    \tag{P}
\]
Then, for every \(\epsilon>0\),
\[
 \Pr\{n^{\alpha-\epsilon}\le E(P_n)\le n^{\alpha+\epsilon}\}\to1,
 \quad
 \mathbb E E(P_n)=n^{\alpha+o(1)}.
\]
The lower bound permits adaptive shapes of arbitrarily large or small anisotropy; the upper bound can use any one chosen common nonround spectral ratio. The base \(b\) affects constants and Hausdorff dimensions but not this exponent. In particular \(1<\alpha<2\).

This is a precise additive-multiplicity law, not a function merely of the Hausdorff dimension of the support or even of that dimension together with the dimension of its sumset.

## 1. Geometric input and prefix cells

We use the already proved exact circular pair criterion in c4_cyclic_palette_sumset_final/proof.md, theorem one. For cyclic sample angles \(\theta_i\), let \(V_i\) be the open angular Voronoi cell between adjacent angular midpoints. For a nonadjacent pair, a nonround shape of larger-eigenvalue axis \(\phi\) can strictly select it exactly when
\[
 2\phi\in V_i+V_j\pmod{2\pi}.
\]
Every adjacent pair is selectable by every SPD shape, and the round shape selects no nonadjacent one. The formula is independent of the nonround eigenvalue ratio.

For a length-\(k\) digit prefix \(\omega\in D^k\), write its prefix anchor \(a_\omega=\delta\sum_{l=1}^k\omega_l b^{-l}\). The support in this cell is contained in an interval
\[
 J_\omega=[a_\omega,a_\omega+\delta M b^{-k}/(b-1)].
\]
The anchor differences between distinct prefixes are integral multiples of \(\delta b^{-k}\): no two anchors coincide. Thus the intervals have mutual gaps at least \(\delta(1-M/(b-1))b^{-k}\), strictly positive. A prefix cell has probability exactly \(m^{-k}\). Nonatomicity follows since a single infinite digit string has mass at most \(m^{-k}\to0\) and the coding is injective by separation.

For a sum digit string \(\omega+\nu=\mathbf s\in S^k\), no carries occur; the possible angular sum lies in
\[
 J_{\omega}+J_{\nu}
 = [a_{\mathbf s},\,a_{\mathbf s}+2\delta M b^{-k}/(b-1)].
 \tag{1}
\]
Distinct sum-prefix intervals have strictly positive gaps because \(2M/(b-1)<1\). The short initial support arc prevents wrap collisions for these intervals. Number of ordered prefix pairs realizing a fixed sum string is
\[
 r(\mathbf s)=\prod_{l=1}^k r_{s_l}.
\]
The involution swapping two prefixes fixes at most one diagonal pair for each string (it must be digitwise half the sum). Distinct unordered cell pairs representing that string are disjoint in their cell labels: the other prefix is uniquely the digitwise complement. In particular they form a matching of size \((r(\mathbf s)-\eta_{\mathbf s})/2\), where \(\eta_{\mathbf s}\in\{0,1\}\).

## 2. Hierarchical deterministic upper

Call a level-\(k\) prefix cell active if it contains at least three sample points. Let \(W_k\) count distinct sum-prefix strings represented by two active cells at level \(k\), allowing the same active cell twice. We claim, for finite stocks drawn from the support,
\[
 E(P)\le C_b\left(1+\sum_{k\ge0} W_k\right).   \tag{2}
\]
To prove it, every point \(\theta_i\) has a finite least prefix length \(k_i\) at which its cell contains at most two points, because sample points are distinct. If \(n\ge3\), then \(k_i\ge1\). At least one of its immediately adjacent cyclic neighbors lies outside that level-\(k_i\) cell; its one-sided angular gap is at least \(c b^{-k_i}\) by the prefix separation and the unused large complementary circle arc. (For \(n\le2\) use a single shape.) Thus \(V_i\) contains a one-sided interval of that order emanating from \(\theta_i\). For any nonadjacent pair put \(k=\min(k_i,k_j)\). The open sum \(V_i+V_j\) contains a one-sided interval of length \(\ge c' b^{-k}\) emanating from \(\theta_i+\theta_j\). Both level-\((k-1)\) parent cells are active, since neither point yet has a cell with at most two observations. Their sum prefix \(\mathbf s\) is one of those counted by \(W_{k-1}\).

For every sum prefix counted by \(W_{k-1}\), lay a direction grid for \(2\phi\) of spacing strictly less than \(c'b^{-k}/2\) on its interval (1), enlarged by \(c'b^{-k}\) at each endpoint. This takes \(O_b(1)\) orientations since its length is \(O(b^{-(k-1)})\). It intersects every possible one-sided interval of length \(c'b^{-k}\) rooted at a point of that sum interval; enlarge at both ends and take the directions modulo \(2\pi\). The exact pair criterion now covers every nonadjacent demand; adjacent demands are free. Only finitely many levels have active cells for a finite distinct stock. All direction samples can use the same fixed nonround spectral ratio. This proves (2). No independent shape per pair is assumed in the upper.

## 3. Additive pressure calculation

For a distribution \(\pi=(\pi_s)_{s\in S}\) on the finite digit-sum alphabet write
\[
 H_m(\pi)=-\sum_s\pi_s\log_m\pi_s,\qquad
 R(\pi)=\sum_s\pi_s\log_m r_s.
\]
Use \(0\log0=0\). We have \(0\le R\le1\), \(H_m\le\log_m |S|\le2\). For \(a\ge0\), define the exponent
\[
 F(a,\pi)=aH_m(\pi)+\min(0,6(1-a)+aR(\pi)).
 \tag{3}
\]
For fixed \(\pi\), the maximum in \(a\) occurs at \(a_\pi=6/(6-R(\pi))\): before it the slope is \(H_m\ge0\), after it the slope is \(H_m+R-6<0\). Thus
\[
 \sup_{a,\pi}F(a,\pi)=
 \max_\pi\frac{6 H_m(\pi)}{6-R(\pi)}.          \tag{4}
\]
This value equals the pressure root (P). Indeed the function \(m^{-x}\sum_s r_s^{x/6}\) is strictly decreasing, continuous, and goes from \(|S|>1\) to zero as \(x\to\infty\). Let its unique root be \(\alpha\). The Gibbs/entropy inequality (equivalently nonnegativity of relative entropy against normalized weights \(r_s^{\alpha/6}\)) gives
\[
 H_m(\pi)+(\alpha/6)R(\pi)
 \le \log_m\sum_s r_s^{\alpha/6}=\alpha,
\]
with equality at \(\pi_s^*=r_s^{\alpha/6}/\sum_v r_v^{\alpha/6}\). Rearrangement proves the maximum (4) equals \(\alpha\), attained at this strictly positive \(\pi^*\). Since \(|S|\ge2m-1>m\) (the \(m\) sums of the minimum digit with all digits followed by the \(m-1\) other sums with the maximum digit already give that many), (P) gives \(\alpha>\log_m|S|>1\); strictness uses at least one \(r_s>1\). At \(x=2\), \(\sum_s r_s^{1/3}<\sum_s r_s=m^2\), so \(\alpha<2\). Also \(R(\pi^*)>0\), so its optimal \(a_*>1\).

## 4. Indexed-prefix upper expectation

For iid size \(n\), any cell is active with probability at most \(\min(1,C n^3 m^{-3k})\) by the union bound over three distinct sample indices. Thus the sum across levels of the expected number of active cells (representing diagonal sum pairs) is \(O(n)\): at coarse levels up to \(\log_m n\) sum \(m^k\); at finer levels sum \(C n^3 m^{-2k}\).

For distinct active cells, a designated pair of cells is simultaneously active with probability at most \(\min(1,C n^6 m^{-6k})\), from disjoint groups of three observation indices. For any particular sum string \(\mathbf s\), union over its distinct cell pair representations yields
\[
 \Pr(\mathbf s\text{ represented by distinct active cells})
 \le \min(1,C n^6 m^{-6k} r(\mathbf s)).
 \tag{5}
\]
At coarse levels \(k\le\lfloor\log_m n\rfloor\) the sum of all possible strings is \(O(n^{\log_m|S|})\), below \(n^\alpha\). At very fine levels \(k>2\log_m n\), simply count all distinct pairs of cells, obtaining total expected represented strings at most \(\sum_{k>2\log_m n} C n^6m^{-4k}=O(n^{-2})\).

At intermediate levels use digit-frequency types \(\pi\) of the string: \(\#\text{strings of type }\pi\le m^{kH_m(\pi)}\), \(r(\mathbf s)=m^{kR(\pi)}\). With \(a=k/\log_m n\), (5) bounds the contribution of each type by \(C n^{F(a,\pi)}\le C n^\alpha\). There are at most \((k+1)^{|S|}\) types; there are \(O(\log n)\) intermediate levels. Hence
\[
 \mathbb E\sum_k W_k \le n^{\alpha+o(1)}.
\]
Applying (2) proves the expectation upper; Markov implies the same exponent upper with probability tending to one for any fixed exponent slack. This argument did not replace representation multiplicities by the sumset covering number.

## 5. Matching lower by real triples in a single type

Poissonize the iid observations at mean \(n/2\). Choose \(k=\lfloor a_*\log_m n\rfloor\) with \(a_*=6/(6-R(\pi^*))>1\), and a digit-sum type \(\pi^{(k)}\) whose empirical counts differ from \(k\pi^*\) by a bounded constant in each coordinate (round and distribute the remainder). Each prefix cell now has independent Poisson occupancy of mean \(\lambda=n/(2m^k)\to0\). Declare a cell active when it has exactly three observations. Its independent active probability is \(p=e^{-\lambda}\lambda^3/6=\Theta(\lambda^3)\).

For any sum string of this type, the \(r(\mathbf s)=m^{kR(\pi^{(k)})}\) ordered cell representations yield a matching of \((r(\mathbf s)-\eta_{\mathbf s})/2\) disjoint unordered distinct-cell pairs. Uniformly over this type, \(r(\mathbf s)p^2=\Theta(1)\), since \(6(1-a_*)+a_*R(\pi^*)=0\), and rounding the counts and \(k\) changes the exponent by a fixed constant. Thus \(r(\mathbf s)\to\infty\), and the probability that at least one matched pair consists of two active cells is bounded below by a positive constant (the matched pair events are independent within that sum string).

There are
\[
 N_k=\frac{k!}{\prod_s(k\pi_s^{(k)})!}
     =m^{kH_m(\pi^{(k)})-O(\log k)}
     =n^{\alpha-o(1)}
\]
strings of this type, by the elementary type-class entropy bounds or Stirling. Let \(W\) count those with a matched pair of active cells. We have \(0\le W\le N_k\) and \(\mathbb EW\ge cN_k\), hence \(\Pr(W\ge cN_k/2)\) is bounded below by a fixed positive constant. This last step needs no independence between different sums.

For each represented sum choose one matching pair of active cells. In each of those cells take the middle of its three observations in angular order. Both of its immediate neighbors lie in the same cell, so its open angular Voronoi cell lies inside that cell's interval \(J_\omega\). The two selected middle observations are nonadjacent (each has both neighbors within its own distinct cell). The exact physical shape criterion forces their shape directions into the sum-prefix interval (1). For different represented sum strings these intervals are disjoint. Consequently each shape can cover at most one of these demand pairs and \(E(P)\ge W\). This holds even if the shape palette is chosen after all Poisson points are seen.

Couple the Poisson sample to the first \(N\) points of an infinite iid sequence, where \(N\) is Poisson of mean \(n/2\) independent of the sequence. With probability tending to one \(N\le n\); monotonicity of the minimal palette on adding points transfers the lower scale with constant positive probability to fixed size \(n\), which also suffices for the expectation lower. For high probability at the exponent scale, split \(n\) independent observations into \(\lceil\log n\rceil\) batches of size \(\lfloor n/\lceil\log n\rceil\rfloor\). Each batch has its own lower success probability bounded below by a positive constant for all large sizes; hence with probability tending to one at least one succeeds. The palette of the full stock cannot be smaller than that of this batch. Since division by \(O(\log n)\) changes only the \(o(1)\) exponent, this proves the claimed high-probability lower.

## 6. Exact examples and a dimension-only counterexample

For binary digits \(D=\{0,1\}\), the representation counts are \(1,2,1\), so
\[
 2^\alpha=2+2^{\alpha/6},\qquad
 \alpha\approx1.68475695499762.
\]
With any allowed base, the support Hausdorff dimension is \(\log_b2\), but the exponent remains independent of base. For arithmetic progression alphabets of increasing size \(m\), the pressure counts are \(1,2,\ldots,m-1,m,m-1,\ldots,1\). Uniformly for \(1<\alpha<2\), the pressure sum is \(\Theta(m^{1+\alpha/6})\), so their exponents tend to \(6/5\) as \(m\to\infty\). For Sidon alphabets of increasing size, with all unordered digit sums distinct, the counts are \(m\) copies of \(1\) and \(\binom m2\) copies of \(2\). The pressure sum is \(\Theta(m^2)\), so their exponents tend to \(2\). In either case choose a sufficiently large base for no carries.

Even the **pair of dimensions** of support and its additive sumset is insufficient. Use the same base \(b=12\), and two alphabets
\[
 D_1=\{0,1,2,5\},\qquad D_2=\{0,1,3,4\}.
\]
Both have \(m=4\) and nine distinct digit sums. By strong separation of the digit cells (and no carries for sums), both support dimensions equal \(\log_{12}4\) and both sumset dimensions equal \(\log_{12}9\). Yet their sorted representation multiplicities are respectively
\[
 (1,1,1,2,2,2,2,2,3),\qquad
 (1,1,1,1,2,2,2,2,4).
\]
For \(t=\alpha/6\in(0,1)\), the first pressure sum exceeds the second by
\((2^t-1)-(4^t-3^t)>0\), by strict concavity of \(x^t\). The monotonically decreasing normalized pressure equation consequently gives strictly larger \(\alpha_1>\alpha_2\). Numerical values (illustrative only)
\[
 \alpha_1\approx1.69221601559104,\qquad
 \alpha_2\approx1.68475695499762.
\]
Both are exact theorems via their defining pressure roots; inequality does not rely on numerical rounding.

Thus the iid pair-palette exponent detects the full digit representation spectrum, including differences invisible to the support dimension and sumset dimension. Extensions to unequal digit probabilities, carries, general multifractal measures, or noncircular embeddings remain open.