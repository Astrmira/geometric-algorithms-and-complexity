# A full-input linear-degree SoS obstruction for the original B3 weight window

Use the original B3 fixed-count with-replacement triple model on n vertices, \(m=4n\), three distinct vertices in a draw. Under the null all draws are uniform. Under the planted \(p=13/25\) model use the original acceptance weights. Encode complement bits as \(z_i=(1-x_i)/2\), \(x_i\in\{-1,1\}\). The published B3 witness asks for
\[
 .40n\le W:=\sum_i z_i\le .56n,\qquad
 R:=\frac12\sum_{e\ \mathrm{slot}}(1-\prod_{i\in e}x_i)\le .10m.       \tag{1}
\]

**Theorem.** With high probability on the uniform null, (1) is false for every real Boolean assignment, yet there exists a degree-\(\Omega(n)\) sum-of-squares pseudoexpectation satisfying **both hard weight localizers**, all Boolean equations, and even every exact parity equation \(\prod_{i\in e}x_i=1\). In particular it satisfies the residual bound of (1), with pseudo residual zero. The same pseudoexpectation construction applies with high probability to the original planted input (and more generally at any fixed linear density under either bounded-kernel model). In the density-four planted model the true planted complement meets (1) with high probability, as in the prior B3 work.

This is a lower bound for refutation by the standard Boolean SoS encoding (1), **not** arbitrary polynomial algorithms, not a lower bound for every formulation or auxiliary-variable hierarchy, and not a claim about the full normalized planted posterior. The degree parameter is linear with a small positive constant; it is not a practical finite-n resolution bound for every n. Earlier B3 low-degree likelihood bounds and adaptive/cluster-inference barriers are logically different. Polynomial-calculus-style local consistency for XOR is familiar; the key new point here is controlling the **actual hard window**, not merely a near-half mean or a soft expectation constraint.

## 1. Graph events proved for the actual random input

Identify rows by draw slot, allowing repeated values. For a set F of slots write \(\partial F\) for the mod-two vertex boundary. Uniformly over typical planted labels the conditional mass of any set of v possible endpoints is at most \(C(v/n)^3\) per draw: weights are bounded, and the global normalizer is bounded below on the typical label event by all-high triples. The null has the same bound. Consequently, for v approximately \(2f\) the probability of some f slots all lying in v vertices is at most
\[
 \binom nv\binom mf[C(v/n)^3]^f\le [C'(f/n)^{2-v/f}]^f.
\]
The same union-bound calculation used for B3 sublinear cluster support, with \(v=\lceil(2-\eta)f\rceil-1\), implies simultaneously for all \(1\le|F|\le\alpha n\), with high probability,
\[
 |V(F)|\ge (2-\eta)|F|,\qquad
 |\partial F|\ge 2|V(F)|-3|F|\ge(1-2\eta)|F|.                      \tag{2}
\]
Here choose \(\eta=1/20\) and an adequately small fixed \(\alpha>0\). For the tail choose \(\alpha\) so the union bound is dominated by \(2^{-f}\); for fixed f the bound tends to zero, giving the overall \(o(1)\) exceptional probability. The boundary inequality counts at least two incidences at even-degree vertices and at least one at odd-degree vertices. Typical labels occur with probability \(1-o(1)\) before and after excluding the empty cover.

We also need: for every fixed \(\rho>0\) there is a small fixed \(\lambda>0\) such that, with high probability, **every** set of at most \(\lambda n\) vertices is incident to at most \(\rho n\) slots. Embed smaller sets in a set of \(\lfloor\lambda n\rfloor\) vertices. For any such set an edge hits it with probability at most \(C''\lambda\) under the same bounded kernel. The union bound over vertex sets and over \(\lceil\rho n\rceil\) specified hit slots gives \(\binom n{\lfloor\lambda n\rfloor}\binom m{\lceil\rho n\rceil}(C''\lambda)^{\lceil\rho n\rceil}=o(1)\) when \(\lambda\) is sufficiently small for fixed \(\rho\) and density. The negative term is \(\rho n\log\lambda\), dominating the other terms as \(\lambda\downarrow0\).

## 2. Exact short-row-span pseudoexpectation

Let \(d=\lfloor\zeta n\rfloor\) for a sufficiently small fixed \(\zeta>0\), \(D=d+1\) and \(L=4D\). Take \(2L+1\le\alpha n\). On reduced Boolean monomials \(x^S=\prod_{i\in S}x_i\) of degree at most \(2D\), define
\[
 \widetilde{\mathbb E}x^S=
 \begin{cases}1,&S=\partial F\text{ for some }|F|\le L,\\0,&\text{otherwise}.\end{cases}
\]
Reduce by \(x_i^2=1\) before applying this rule. For sets of size at most D, \(A\sim B\) if \(\widetilde{\mathbb E}x^{A\triangle B}=1\) is an equivalence relation. Indeed combine two witnesses by symmetric difference to get at most \(2L\) slots; the boundary has size at most \(2D\), so (2) gives a witness of size at most \(2D/.9<L\). The moment matrix is a direct sum of all-ones blocks, hence positive semidefinite, and empty moment is 1. Multiplying \(x^S\) by a row monomial toggles one row in a witness: membership in the short span is preserved in both directions for each row-constraint test of degree at most \(2D\), since the intermediate witness has at most \(L+1\) slots and (2) shrinks it back to at most \(2D/.9<L\). Thus all Boolean equations and all exact parity equations are satisfied, within degree.

It follows immediately that the localizing matrix for \(.10m-R\) is the positive scalar \(.10m\) times the corresponding moment matrix; \(R\) contributes zero even when multiplied by a permitted square. But an unbiased first moment does **not** prove the weight localizers. We next bound the compressed multiplication operator itself.

## 3. Localizing all nonincreasing one-coordinate transitions

Consider the quotient classes having a representative of size at most d, and write the size of a class for its minimum representative cardinality. Fix one minimum representative A of size a. Even though other representatives can differ on many graph choices, the subset of coordinates i for which toggling i does not increase class size is **uniformly small**. There are two closure phases; every accumulated edge bank E marks its incident vertices.

**First, localize all equal-minimum representatives.** Start from vertex set \(J=A\) and empty E. Process all short row sets F with \(|A\triangle\partial F|=a\). At each step put \(F_0=F\cap E\), \(F'=F\setminus E\), \(A_0=A\triangle\partial F_0\subseteq J\). Since \(F_0\) is short, \(|A_0|\ge a\) by minimality (if less, it would already be a shorter valid representative of size \(<a\le d\)). As \(|A_0\triangle\partial F'|=a\), at least half the boundary \(\partial F'\) lies in \(A_0\subseteq J\). Now
\[
 |V(F')|\le(3|F'|+|\partial F'|)/2,\qquad
 |V(F')\setminus J|\le 1.5|F'|.
\]
The first inequality follows from the same incidence count as (2). Add all new F rows and vertices. While \(|E|\le\alpha n\), (2) and \(|V(E)|\le a+1.5|E|\) give \(|E|\le a/.45\). A first crossing of \(\alpha n/2\) would stay below \(\alpha n\) because one step adds at most L, and would contradict the latter inequality if d is sufficiently small. Thus every step stays within the expansion regime. The final set \(J_A\) has at most \(a+1.5a/.45<5a\) vertices (and none if \(a=0\)) and contains all minimum representatives of the class.

**Then localize all nearly-minimum transitions.** Retain E and seed \(J=N[J_A]\), the closed neighborhood formed by endpoints of every observed triangle meeting \(J_A\). Denote its initial cardinality by \(j_0\). Process all short F with \(|A\triangle\partial F|\le a+1\), using the same \(F_0,F',A_0\). Now toggling \(\partial F'\) on \(A_0\) increases size by at most 1, so \(|V(F')\setminus J|\le(3|F'|+1)/2\). This is at most \(1.75|F'|\) if \(|F'|\ge2\). If \(|F'|=1\) and two or more vertices were outside J, the size gain from toggling its three endpoints on \(A_0\) would be at least 1; equality would require the third vertex in \(A_0\) and \(|A_0|=a\). But \(A_0\) is then another minimum representative captured in \(J_A\). That one edge would already lie in \(N[J_A]\), contradiction. Thus at most one new vertex is added when \(|F'|=1\). At all times \(|J|\le j_0+1.75|E|\). Using (2), \(|E|\le5j_0\) while in range; a first-crossing argument again applies when \(j_0\ll\alpha n\). The final \(J\) has at most \(10j_0\) vertices. At the start E from the first phase has all endpoints already in \(J_0\), so it consumes no vertex allowance in this phase.

If the i-toggle gives a class of size at most a, take a representative B of size \(\le a\) there. The equivalence \(B\sim A\triangle\{i\}\) supplies a short F with \(A\triangle\partial F=B\triangle\{i\}\); this F was processed in phase two. If \(i\notin A\cup\partial F\), toggling i would increase the size of \(A\triangle\partial F\), whose size is already at least a by the original minimality. Therefore \(i\in A\cup\partial F\subseteq J\). This reasoning does not assume uniqueness of A or B, no cancellations, or absence of equal-size transitions.

To make the upper cap uniform, choose \(b_*=\min(1/1000,\alpha/4)>0\). By the incidence bound from Section 1, after reducing \(\zeta>0\) sufficiently every set \(J_A\) of size at most \(5d\) has \(|N[J_A]|\le b_*n/10\) simultaneously (choose \(5d\le b_*n/20\), and at most \(b_*n/40\) incident slots, each bringing at most two new vertices). Thus the second first-crossing argument is valid, and for **every** class of size at most d the number of nonincreasing toggling coordinates is at most \(b_*n\). Choosing \(\zeta\) also small for the earlier expansion and witness thresholds is possible because all constants are fixed before n.

## 4. Operator norm gives the two actual hard weight matrices

For a real polynomial p of degree at most d, reduce it and sum its monomial coefficients in each quotient class C, obtaining a vector \(v_C\). Then \(\widetilde{\mathbb E}p^2=\sum_C v_C^2\). The quadratic form \(\widetilde{\mathbb E}[(\sum_i x_i)p^2]\) is \(v^\top Mv\), where \(M_{CD}\) counts the coordinates i for which the i-toggle of C is D (discard classes of size >d). Each toggle is well-defined in the degree-D quotient: toggle i in a minimum representative (size at most \(d+1=D\)); changing representatives preserves the witnessed symmetric difference; and toggling back is the inverse transition within this compressed matrix. Parallel transitions count with their multiplicities.

Split M into equal-size edges and the transpose pair of strictly increasing/decreasing edges. Equal-size row sums are at most \(b_*n\), so their symmetric operator norm is at most \(b_*n\). Increasing transitions have maximum source row sum n and destination column sum at most \(b_*n\), by the nonincreasing bound in reverse, hence norm at most \(n\sqrt{b_*}\) by the Schur bound; same for the transpose. Consequently
\[
 \|M\|\le(b_*+2\sqrt{b_*})n<.10n .
\]
This proof does not use a tree-degree proxy and remains valid for multiplicities and tied-size toggles. It also respects null directions of the moment matrix by working in the exact quotient.

The desired interval (1) in spin coordinates is \(-.12n\le\sum x_i\le .20n\). Therefore the two linear weight localizing matrices are positive semidefinite for all squares of degree at most d. In particular the pseudoexpectation is feasible for the standard degree-\(2d\) system (we constructed moments through \(2d+2\), used for the operator argument), including all permitted residual and parity tests. This step is why the result is a hard-window obstruction rather than a relaxation with only weight expectation.

For comparison the true null has no witness w.h.p. In the fixed 40–56% weight window a uniform triple has parity-odd probability at least .495 for all sufficiently large n, using \((1-(1-2w)^3)/2+O(1/n)\) uniformly over \(w=W/n\). Conditional on a candidate the four-n independent slot count therefore has lower-tail exponent at least \(4nD(.10\Vert .495)\ge8n(.395)^2>n\log2\) by Pinsker. Union bounding all \(2^n\) candidates proves true infeasibility. The true planted complement, by the original law, has \(W/n\to .48\) and \(R/m\to .0576\), hence fits (1). Thus this is a genuine degree-linear SoS separation for the original observable witness, not a change of null, a soft score or an information-theoretic impossibility.

## Replay and model boundary

Run python3 -B check.py. Exact finite controls exercise the two nested closures, toggles from a minimum representative, the treatment of tied cardinalities and repeated slots, and the localizer/concentration constants. These small controls check conventions; the random graph quantifiers and matrix estimates above are analytic. The result is distinct from the earlier B3 low-degree likelihood barrier: it explicitly gives a feasible pseudo-distribution for every Boolean equality and every localized constraint in the decision formulation. A full-input solver using other deductions, a different projection or preprocessing, or a different proof system is not excluded.
