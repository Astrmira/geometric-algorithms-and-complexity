# Independent aligned thinning is almost surely nonpolytopal (while leaving rare structured targets open)

This addendum distinguishes the sparse rectangle target's proven combinatorial realization, including planar forest links, from actual convex-polytope realization. In fact the **independent random sampling mechanism itself** almost surely produces a family that cannot be realized as actual facets of a labeled convex four-polytope, even after the allowed O(N) cycle deletions. This is not a nonexistence result for every sparse aligned family.

## 1. Counting possible actual facet inventories

Use the balanced aligned template of the previous proof: \(m=k=L=B^H\), \(N=L^2\) labels. By the link planarity argument, every fixed actual simplicial convex four-polytope on these N labeled vertices can contain at most
\[
             \tfrac12 N(m+k-4) < NL
\]
same-index rectangle facets, including aligned ones.

The number of labeled realizable convex four-polytope combinatorial types is at most \(N^{O(N)}\) for fixed dimension. A primary source is Noga Alon, *The number of polytopes, configurations and real matroids*, Mathematika 33 (1986), 62--71, [DOI 10.1112/S0025579300013875](https://doi.org/10.1112/S0025579300013875), [author's paper PDF](https://web.math.princeton.edu/~nalon/PDFS/Publications2/The%20number%20of%20polytopes%2C%20configurations%2C%20and%20real%20matroids.pdf). We can use the following particularly elementary explicit version of the determinant sign count.

For general-position point realizations in R⁴ there are \(\binom N5\) affine determinant polynomials in \(4N\) coordinate variables, each of degree at most four. Their nonzero sign pattern determines every tetrahedral supporting facet. Warren's sign pattern bound for M polynomials of degree at most D in \(\ell\) variables when \(M\ge\ell\) is \((4eDM/\ell)^\ell\); this is the standard real algebraic configuration-count mechanism (also explicitly stated in Alon's published lecture notes, [Proposition 5.4](https://web.math.princeton.edu/~nalon/PDFS/tools1.pdf)). Substituting \(D=4,\ell=4N,M=\binom N5\), for sufficiently large N the number of possible such sign patterns is at most
\[
       (4eN^4)^{4N}\le N^{20N}.
\]
Any tetrahedral facet of a simplicial polytope has four affinely independent contacts and strict outsider inequalities. All its actual tetrahedral facet supports therefore persist under sufficiently small generic perturbation of the labeled vertices in R⁴ (choose the nearby supporting affine functional through the same four contacts). A simultaneous perturbation is possible because only finitely many facets exist. Thus it suffices for a **upper bound on possible rectangle facet inventories** to union over the general-position sign patterns just counted, even if an original simplicial realization has other nonfacetal affine degeneracies. The nearby polytope need not preserve inscribability; allowing it only enlarges the class and strengthens the negative result. In particular we need not count degenerate determinant sign patterns separately.

This produces a list of at most \(N^{20N}\) possible aligned-rectangle facet subsets, each of size ≤NL, covering every hypothetical original physical candidate in the sense of containment after generic perturbation.

## 2. Uniform upper bound on overlap with one random sample

Sample each of the full aligned rectangles independently with
\[
                    p=\frac{1}{4L}
\]
as before. For any fixed possible facet inventory A from §1, the number of sampled rectangles belonging to A is a binomial variable of mean at most \(p NL=N/4\). For integer \(q\le |A|\),
\[
 \Pr\{|A\cap\text{sample}|\ge q\}
      \le \binom{|A|}{q}p^q
      \le \left(\frac{eN}{4q}\right)^q,
\]
by the union bound over sampled q-subsets of A and the elementary binomial estimate. If \(q>|A|\) the probability is zero.

Take
\[
                q_N=\left\lceil\frac{100 N\ln N}{\ln\ln N}\right\rceil
\]
for sufficiently large N. Then \(\ln(4q_N/(eN))\ge\frac12\ln\ln N\). Therefore the last tail bound is at most
\[
          \exp(-50N\ln N).
\]
Union over at most \(N^{20N}\) general-position labeled physical inventories, **all simultaneously**, to get failure probability at most \(\exp(-30N\ln N)\). Consequently with probability tending to one, every possible labeled convex four-polytope contains at most \(q_N\) of the actually sampled aligned rectangles. This includes inscribed four-polytopes and their generic perturbation upper class, and it is simultaneous even when the realizing coordinates/inventory would be chosen adversarially after seeing the sample.

## 3. The sample has many more rectangles, and O(N) deletions cannot help

From the exact aligned count of the main packet, even just the first-level full rectangle stock has size
\[
           R_0=\frac{(B-1)^2}{4B^2}N^2\ge\frac{N^2}{16}
                    \qquad(B\ge2).
\]
Thus the total sampled rectangle count has mean \(\mu\ge pN^2/16=N^{3/2}/64\). The elementary binomial lower tail estimate \(\Pr[X<\mu/2]\le\exp(-\mu/8)\) follows by the same exponential Markov calculation used in the main proof. As a result, with probability at least \(1-\exp(-N^{3/2}/512)\), the independent sample contains at least \(N^{3/2}/128\) rectangles.

On the simultaneous good events of §§2–3, a deletion of at most N arbitrary sampled rectangles leaves at least \(N^{3/2}/128-N\ge N^{3/2}/256\) rectangles for all sufficiently large N. This exceeds \(q_N=O(N\ln N/\ln\ln N)\). But no labeled convex four-polytope could contain even q_N of the original sampled rectangle inventory, so no such deletion can produce a wholly realizable rectangle subfamily. In fact to obtain a subfamily of the sample admitting actual convex-polytope facet realization, one would have to discard all but an \(O(\ln N/(\sqrt N\ln\ln N))\) fraction of its rectangles, which tends to zero.

Thus the independent sparse aligned sampling mechanism almost surely gives a nonpolytopal demand complex after **every** possible deletion of at most N rectangles, not only after the particular forest-link cycle deletion. The positive combinatorial events in the previous theorem (rectangle hitting, sparse size, and possibility of forest-link deletion) have joint probability bounded away from zero, so these nonphysical events are compatible with those good combinatorial properties.

The correct conclusion is that the probabilistic construction supplies an instructive sparse high-chromatic target at the right numerical size but is not a likely path to the final inscribed realization by blindly fitting its sampled faces. A rare **structured** subset with the same polynomial independent-number saving is not ruled out. Nor is the argument an upper bound on the independence number of arbitrary actual four-polytopes: it is a probability statement about the specified independent sampling distribution and the limited number of physical facet inventories.
