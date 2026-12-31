# C2: a weighted center-bisector oscillation obstruction and exact line-incidence endpoint

## 1. Model and weighted statement

Let P be N distinct physical real labels, and M indexed actual ordinary open-ball traces \(H_i\subseteq P\), ordered in **any** prescribed sequence \(i=1,\ldots,M\). Radius and center may vary without restriction. Each label-pair occurs together in at most λ rows. Duplicate rows are counted by index in λ. Fix a nonnegative integer s, and define a pair of distinct labels p,q to be bad if the sequence of rows containing exactly one of them, with other rows discarded, has more than s sign changes between p-only and q-only. Write \(d_p=|\{i:p\in H_i\}|\) for the original actual degree, and
\[
 W=\sum_{\{p,q\}\ {\rm bad}}\min(d_p,d_q),\qquad
 E_2=\sum_i {|H_i|\choose 2}.
\]
Let \(\Lambda_t(N)\) be the maximum ordinary Davenport–Schinzel sequence length with at most N symbols, no consecutive equal symbols and no alternating subsequence of length \(t+2\). Put \(\Phi_t(N)=\max_{1\le n\le N}\Lambda_t(n)/n\), and \(\Lambda_t(0)=0\). For \(t=s+4\lambda\) we have the weighted inequality
\[
                         W\ \ge\ \tfrac12 E_2-2KN\Phi_t(N)
\tag{1}
\]
whenever \(K\ge\max_i |H_i|\) and \(K\ge2\). More precisely, for arbitrary rational or real sampling probabilities \(u_p\in[0,1]\) with \(\sum_{p\in H_i}u_p\le1/2\) in every original row,
\[
 \sum_{\{p,q\}\ {\rm bad}}u_pu_q\min(d_p,d_q)
 \ \ge\ \frac12 \sum_i\sum_{\{p,q\}\subset H_i}u_pu_q
              -\Phi_t(N)\sum_{p\in P}u_p .                       \tag{2}
\]
No actual label co-occurrence or center score sign is rounded.

In particular, if no bad pairs exist, then the simpler exact combinatorial bound is
\[
               \sum_i (|H_i|-1)_+\le\Lambda_t(N).
\tag{3}
\]
Every ball trace with ≥k≥2 hits in this ordered bank therefore gives \(M\le\Lambda_t(N)/(k-1)\). For fixed s,λ, \(\Phi_t(N)=N^{o(1)}\), by the classical fixed-order Davenport–Schinzel bounds (primary source: Seth Pettie, *Sharp Bounds on Davenport–Schinzel Sequences of Every Order*, arXiv:1204.1086; this is also the convention used in main chapter 02-center-paths.tex).

## 2. True physical significance of the bad pairs

For ball center \(c_i\) and radius \(R_i\), the actual positive power is \(g_i(p)=R_i^2-\|p-c_i\|^2\). Thus
\[
         g_i(p)-g_i(q)=2c_i\cdot(p-q)-(\|p\|^2-\|q\|^2).
\tag{4}
\]
For p-only rows this value is strictly positive, and q-only rows it is strictly negative, also when an excluded label has zero power. Consequently actual bad pairs force more than s **strict bisector side changes in their exclusive center subsequence**; after inserting all remaining centers and ignoring exact zero signs there are at least as many side changes. Repeated center locations cannot create an opposite exclusive sign. Radius cancels exactly, not approximately.

Thus if centers in the prescribed order form a path on which each affine bisector function has at most s strict sign changes after discarding zeros, there are no bad pairs. One sufficient case is a real polynomial center path of degree at most s, sampled in parameter order; another is a rational coordinate path with common denominator nonzero and of degree at most s on the sampled connected interval (multiply (4) by its fixed-sign denominator). An identically zero difference produces no exclusive rows at all. The same count applies to any path satisfying that sign variation condition, whatever its metric precision or absolute coordinate magnitudes. A bank on a union of g such paths can be assigned to paths and counted by (3) in each, independently of any radius catalogue. This is a low-codegree incidence count, distinct from the main center-path hitting-net bound.

Conversely, suppose fixed λ and constants C,γ>0 with \(M\ge N^{1+\gamma}\), and all row sizes in \([k,K]\) where \(k\ge2,\ K\le Ck\). For every fixed s and every ordering of the centers, (1) implies
\[
                           W\ge(1/2-o(1))E_2 .
\tag{5}
\]
Indeed \(E_2\ge Mk(k-1)/2\) and the subtracted term is \(O(N K N^{o(1)})\). Thus a putative precision-free superlinear rich low-codegree bank has a large weighted mass of actual widely oscillating bisector pairs in **every** center order. Even a suitably slowly increasing \(s=s(N)\to\infty\) can be used along any such sequence by a diagonal choice from the fixed-order bounds. If additionally \(\max d_p\le C' E/N\), where \(E=\sum_i |H_i|\), then \(E_2\ge(k-1)E/2\); each bad pair's weight is at most \(C'E/N\), so (5) forces \(\Omega(N(k-1))\) distinct physically bad pairs. This is a necessary condition on free centers, not an assertion that every free center stock has some low-oscillation ordering.

## 3. Exact word argument with common-hit rows and thinning

For any retained subset T of physical labels with no bad pair, concatenate the lists \(H_i\cap T\) in row order, listing each actual label at most once in each row block in any fixed order (e.g. increasing immutable label index), skipping empty blocks. Compress each consecutive run of identical symbols to one.

The word length is at least \(\sum_i (|H_i\cap T|-1)_+\): within blocks all symbols are distinct, and compression can delete at most one symbol per boundary between consecutive nonempty original blocks (each deleted adjacent-repeat relation originates at such a boundary, including a chain of singleton equal blocks). For either of two retained labels p,q, project this word onto them. Before adjacent-repeat compression, drop the rows where both p,q were hit. The resulting two-letter sequence consists exactly of the exclusive rows, in their original order, and has at most s+1 runs. At most λ common-hit rows had been removed by the physical pair codegree, each contributes two symbols (p,q adjacent in the pair projection, in one of the two orders). Inserting a character can increase two-letter run count by at most two. Thus reinserting these rows adds at most \(4\lambda\) runs. Compressing consecutive equal symbols of the full word can only take a subsequence and cannot increase maximum alternating subsequence length for any pair. Since maximum alternating subsequence length equals the number of runs in a two-letter projection, no pair has an alternating subsequence of length \(s+4\lambda+2\). The compressed word is an order-t DS sequence, including all zeros/ties handled only through actual exclusive rows. Hence
\[
                L(T):=\sum_i (|H_i\cap T|-1)_+
                    \le\Lambda_t(|T|)\le\Phi_t(N)|T|.
\tag{6}
\]
This proves (3) directly.

Now sample each actual label p independently with probability \(u_p\), resulting in S. For each bad pair with both endpoints sampled, designate for deletion its endpoint with lower original degree (break ties deterministically). Delete the union of all designated labels simultaneously, resulting in T⊆S. Every bad pair has lost an endpoint, so (6) holds. Dropping one label p can decrease L by at most its original degree \(d_p\); count all designated endpoints with repetitions for an upper bound on the loss. Hence
\[
           \mathbb E[L(S)-L(T)]
             \le\sum_{\{p,q\}\ {\rm bad}}u_pu_q\min(d_p,d_q).
\]
For a row whose expected sample size is \(\sum_{p\in H_i}u_p\le1/2\), the probability of sampling exactly pair \(\{p,q\}\subset H_i\) and none of its other labels is
\[
 u_pu_q\prod_{r\in H_i\setminus\{p,q\}}(1-u_r)\ge\tfrac12 u_pu_q
\]
by the union bound. These exactly-two events are mutually disjoint in the row. Each gives one unit of its \((|H_i\cap S|-1)_+\). Therefore
\[
 \mathbb E L(S)\ge\tfrac12\sum_i\sum_{\{p,q\}\subset H_i}u_pu_q,\qquad
 \mathbb E L(T)\le\Phi_t(N)\mathbb E|T|\le\Phi_t(N)\sum_p u_p.
\]
Combining proves (2). Set each \(u_p=1/(2K)\) to obtain (1). The requirement to delete only *one* lower-degree endpoint of each sampled bad pair is important in the irregular degree case, and bad pairs may share arbitrary endpoints.

## 4. A sharper exact incidence law for a single center line

For this special geometry one can avoid even the DS subpower factor. Suppose all actual ball centers lie on one physical affine line, and every row has at least k contacts in its actual open trace. If λ=1 and k≥3 then
\[
                         M\le\frac{N-1}{k-1},                  \tag{7}
\]
with the empty bank trivial. This is attained whenever \(N=M(k-1)+1\) by actual strict interval traces on evenly spaced collinear sites, consecutive windows of k labels meeting in one endpoint. All these are ordinary balls centered on the same line.

Proof: λ=1 implies any two distinct rows intersect in at most one label. Repeated centers would give nested balls and an intersection of ≥k labels, impossible. Write the centers in their strict line order as \(c_i=o+t_i v\). Put \(b_i=R_i^2-\|c_i\|^2\). For any i<j<l, if \(b_j\le(1-\theta)b_i+\theta b_l\) with \(\theta=(t_j-t_i)/(t_l-t_i)\), then \(g_j(p)\le(1-\theta)g_i(p)+\theta g_l(p)\) on every real label. Every j-hit must then be an actual hit of i or l, but the two overlaps total at most two <k. Thus all such chord inequalities are strict in the opposite direction: the intercepts along this ordered center set are strictly concave. Whenever a label is hit by rows i and l, it is hit by every intervening j by strict concavity and the affine center term in its power.

Therefore its actual hit row indices form a contiguous interval (or empty). For nonempty bank, summing adjacent overlaps gives
\[
 \sum_{j=1}^{M-1}|H_j\cap H_{j+1}|=\sum_{p:d_p>0}(d_p-1)
           = E-N_{\rm hit}\ge kM-N.
\]
Each overlap ≤1, yielding (7). All statements use actual ball signs, not assumed interval traces when radius varies.

For general λ and \(K/k\) bounded, \(k\ge4\), color a conflict graph of row pairs with ≥\(\lceil k/3\rceil\) shared labels. Its max degree is ≤\((\lambda-1){K\choose2}/{\lceil k/3\rceil\choose2}\) by actual pair counting, so \(O(\lambda(K/k)^2)\) colors suffice. Within each color all pair overlaps are <k/3, repeated centers are impossible, and the same concavity proof holds because their two overlaps cannot cover k marks. Contiguous label intervals now give \(kM_{\rm color}-N\le(k/3)(M_{\rm color}-1)\), hence \(M_{\rm color}\le3N/(2k)\). Thus the variable-radius single-line bank satisfies \(M=O(\lambda(K/k)^2 N/k)\), a precision-free incidence endpoint even at arbitrary height or interval overlap. The exact equality claim (7) is for λ=1.

## 5. Replay, scope, sources

The exact replay uses actual physical center-line balls achieving (7) with variable radii and additionally repeated rows for codegree>1; rational polynomial-path balls with arbitrary radii; and two disjoint real empty-sphere-star families expanded slightly to ordinary open balls, whose center row order is deliberately interleaved to produce real bad pairs. It checks actual completed-square powers and difference identity (4), strict exclusive sign alternations, true pair codegree, word compression and two-letter run accounting. On the small actual star it enumerates every label sample mask, for uniform and nonuniform probabilities satisfying the exact row-sum constraint, and checks the deletion cost and expectations in (2) independently. None of these finite controls is a superlinear free-bank construction.

The only external combinatorial bound used is the fixed-order ordinary DS near-linearity from Pettie cited above; the weighted obstruction (1)–(2), actual score identity, and sharp single-line interval bound have the explicit elementary proofs here. Main 02-center-paths.tex concerns net costs and closure of separating center regions, while the present lemma counts a bank with point-pair codegree and gives a necessary lower bound on actual oscillation for arbitrary prescribed center order. It does not extend fixed-order DS estimates to arbitrary free center stocks with unbounded bisector crossings. In particular (5) alone does not close C2/103 or give an all-scale strong-net bound.
