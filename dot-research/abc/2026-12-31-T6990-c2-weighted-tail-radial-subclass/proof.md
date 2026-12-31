# C2: weighted overlap-tail entropy on shared mark groups, and loss of the full logarithm on a radial-block subclass

## 1. Tail law and exact conditional theorem

Fix constants \(a,b,\ell>0\), and C≥0. Let a finite family of actual ordinary-ball traces on N distinct physical real labels all have size \(k\in[a\ln N,b\ln N]\), and have a law \(\pi\) satisfying the actual overlap tail
\[
    \pi\{I:|I\cap A|\ge t\}
          \le N^{-1}(\ln N)^C e^{-\ell t}
                 \qquad(1\le t\le k)                            \tag{1}
\]
for every family member A. This is exactly the type of law in main 11-concentration.tex for an expensive threshold family. No point-pair codegree bound is assumed.

Here is a conditional impossibility/concentration theorem for such a law. Suppose a subclass can be assigned shared mark groups for each sufficiently small fixed \(\eta>0\), with a sufficiently large fixed mark count \(m_c=m_c(\eta)\). The following conditions must hold with a fixed \(c>0\) **independent of η and of m_c**.

(A) In each row the average of its \(m_c\) mark-pool probability distributions is a probability measure on its actual hit labels, with each physical label atom at most \(1/(ck)\). Mark pools may differ by color. In particular the expected uniform-color overlap fraction against another actual row A is at most \(|I\cap A|/(ck)\). A selected mark is an actual physical hit. There is a deterministic selection of one mark per color in each row such that simultaneously for all family members A,
\[
 \frac1{m_c}\#\{g:p_{I,g}\in A\}\le |I\cap A|/(ck)+\eta .       \tag{2}
\]
The aggregate atom premise alone supplies (2) by stratified double sampling, proved below; additional projected-dispersion sample bounds can be imposed as before if desired.

(B) The group key J (possibly determined after selecting the sample) has at most \(N^{o(1)}\) possible values for any fixed actual marked label P. The little-o is for fixed η and m_c as \(N\to\infty\). We require this upper bound on multiplicity, not merely that each row chooses one key.

(C) Within every group the true pair-exclusive hit sets are strictly affinely separated in one common real feature triple \((X,H)\), with 2D projection X and scalar height H. There is a common projection point o in every row's projected sample hull interior after any ≤\(2h\) marked-index deletions, where \(h=\lfloor m_c/8\rfloor\). Every nonzero affine test in X has at most \(\eta_0 m_c\) exceptional colors, where \(\eta_0\le\eta\): a color with a zero value or both strict signs among any of the group's sampled marks is exceptional. Thus strict signs transfer between all marks of any other color. These conditions are precisely the common small-projection-disk or ordered radial-convex-color mechanisms from the relative-overlap packet; here no uniform pairwise overlap premise is built into C, and heights themselves are unrestricted real numbers.

Then for sufficiently small fixed \(\gamma>0\) (depending on a,b,\(\ell,c,C\) and the constants of the mechanisms), the law mass of such a subclass is less than \(N^{-\gamma}\) for sufficiently large N. In particular it cannot carry a fixed positive mass. This is a weighted result using (1) directly, not a greedy separation followed by the \(\zeta(\epsilon)\) incidence bound. The mark density c must remain fixed as we choose η arbitrarily small; if it tends to zero with the group-code exponent or color count, this proof does not establish the conclusion. Similarly replacing the \(o(\log N)\) group code by a fixed positive exponent whose choice affects c can invalidate the argument.

## 2. Additive stratified sampling

Independently draw one mark per fixed pool. For a fixed actual row A, its mean number of selected hits is ≤\(m_c |I\cap A|/(ck)\) by aggregate density, even if in some color the hit probability is one and in others zero. On a combined independent pair of samples, condition on each unordered pair of choices in its own color, then independently swap the two choices with probability 1/2. For any fixed pattern of A on the combined sample, the difference of its two sample hit counts is a sum of independent mean-zero variables in [-1,1], with one-sided tail at threshold \(\eta m_c/2\) at most \(\exp(-\eta^2m_c/8)\). If the first sample violates (2) for a chosen A, the independent second sample has count at most its mean plus \(\eta m_c/2\) with probability at least 1/2 for sufficiently large fixed \(m_c\), by the ordinary Hoeffding bound. So a violating first sample implies with conditional probability ≥1/2 a hit-count difference ≥\(\eta m_c/2\). The actual ball trace family has polynomially many membership patterns on the 2m_c combined labels (four-dimensional true power parameter arrangement), hence the union bound in the random-swapped representation is \(O(m_c^{O(1)}e^{-\eta^2m_c/8})<1/2\) for large fixed \(m_c\). This proves existence of (2). The same proof handles any other fixed-format trace class needed for uniform strip bounds. No union bound over the N-dependent entire bank is used; no per-color small-overlap hypothesis was assumed.

## 3. Robust heights, their ties, and a weighted balanced tree

Suppose the qualifying subclass has mass \(w\ge N^{-\gamma}\); condition on it, writing \(\pi'\). Its tail is still bounded:
\[
           \pi'\{I:|I\cap A|\ge t\}
                \le N^{-1+\gamma}(\ln N)^C e^{-\ell t}
\tag{4}
\]
for every fixed A. Choose η,m_c and the groups satisfying (A)–(C), with m_c large enough that all following marked deletion fractions are safely within h. The order of choosing η is specified in §5. All entropies in the rest of this proof use natural logarithms.

Define each row's common robust feature height \(H_i\) at o by intersecting its vertical convex-hull slices after deleting ≤h selected indices. Nonempty slices and pairwise intersections follow by C (delete a union ≤2h). Finite closed intervals have a common height. If a pair of rows shares fewer than \(ck/16\) actual labels, then by (2) each sample has overlap fraction \(<1/16+\eta<h/m_c\) (take η<1/64 and m_c large). Their robust points survive deleting all marked labels in the other's actual trace, so true exclusive affine separation puts the two heights in strict order, as in the balanced sign-transfer proof. Thus same-height rows in one group must overlap in at least \(ck/16\) actual labels. Fix any representative of a tie class and use (4) (rounding the threshold by at most one costs a fixed factor). Each group-height tie class has \(\pi'\)-mass at most
\[
                    N^{-1+\gamma}(\ln N)^C e^{-\ell ck/16+O(1)}.
\]
Set
\[
              \delta=\min\{1/10,\ell c a/10^4\},
\]
and choose \(\gamma\le\delta/4\). Since \(k\ge a\ln N\), for sufficiently large N each tie class has mass at most \(N^{-1-4\delta}\).

Define a binary tree of intervals in each group's ordered robust heights, starting with the group and always preserving ties. Let \(p_v\) mean a node's *global probability under \(\pi'\)*, not its conditional probability within its group. Stop a node as soon as \(p_v\le N^{-1-\delta}\). In a nonterminal node the relative mass of any tie atom is ≤\(N^{-3\delta}\). Split at a height cut nearest its conditional weighted median, never splitting a tie. For all large N each resulting child has mass between 0.4 and 0.6 of its parent. Thus all nodes are terminal after \(D\le C_0\ln N\) steps, with an absolute C_0 (δ≤1/10); terminal nodes at earlier depths are simply carried forward. Let \(V_d\) be the resulting group-and-tree-node index at depth d, with initial \(V_0=J\). Each final leaf has mass ≤\(N^{-1-\delta}\), so
\[
 H(V_D)\ge(1+\delta)\ln N,\qquad
 H(V_D\mid Pmark,G)\ge\delta\ln N-\ln m_c.                     \tag{5}
\]
Here row I is sampled by \(\pi'\), G is independently uniform in its chosen color indices and Pmark is its selected actual label. The conditional row law at a deterministic node is the normalized restriction of \(\pi'\), and its G remains uniform independent of row; no height-coordinate bits are used to bound tree depth.

## 4. Six-reference comparison inside a weighted node

In an active node v define
\[
 t_v=\max\!\left(1,\left\lceil
   \frac{(\ln(1/p_v)-(1-\gamma)\ln N+(C+5)\ln\ln N)_+}{\ell}
                         \right\rceil\right),\qquad
 u_v=t_v/(ck)+\eta .                                            \tag{6}
\]
For each fixed comparison member A, the conditional mass in node v with intersection \(\ge t_v\) against A is at most \((\ln N)^{-5}\), by (4) divided by \(p_v\). Call a pair good if its overlap is <\(t_v\). Good pairs have both sampled marked-overlap fractions ≤\(u_v\) by (2). Since active \(p_v>N^{-1-\delta}\),
\[
       t_v/(ck)\le(\gamma+\delta)/(\ell c a)+o(1)\le1/5000
\]
for large N by the above choices (loosening to 1/1000 is harmless). With η sufficiently small, all good-pair marked overlaps are less than h, so each of their actual exclusive affine separators can be written as a height graph ordered by their distinct robust heights.

At a weighted median cut, take two slices on each side nearest the cut, each of conditional mass between \(\eta\) and \(2\eta\), preserving tie classes as before. Existence follows from balanced child mass ≥0.4 and relative maximum tie mass \(N^{-3\delta}\ll\eta\). Choose ordered reference rows \(B'<C'<D'<E'\) one per slice, mutually good by greedy choice: the all-pair bad mass bound \((\ln N)^{-5}\) for each previously fixed row costs at most three times that, smaller than a slice's mass. Other endpoints within these slices (conditional mass≤8η) or bad with some reference (≤4(\ln N)^{-5}) are ignored. The same coordinate comparison as c2_global_precision_free_relative_row_overlap applies to any remaining opposite endpoint draws \(L'<B'<C'<D'<E'<R'\) with the same actual color label p. We do not require the pair L',R' to be good; only their good comparisons to the fixed references, which are already guaranteed. All involved strict separators exist.

If p misses B',E' then \(A_{L'B'}(X_p)>H_p>A_{E'R'}(X_p)\). If B's mark is exclusive of L',C' and E's exclusive of D',R', sign transfer for their consecutive affine differences gives \(A_{B'C'}(X_p)>A_{D'E'}(X_p)\). If C's mark is exclusive of B',D' and D's exclusive of C',E', sign transfer gives the opposite. Each forbidden actual-overlap color set has fraction ≤u_v for its good pair, and each of the four nonzero affine difference tests has exceptional color fraction at most η₀. The first and last transfer exceptions depend only on one endpoint plus references; others on fixed references. Under independent posterior draws of rows given \(Pmark,G,V_d=v\), the marginal law of an endpoint and its color is still the original node law and uniform color. Thus a bounded union of these exceptions implies posterior side-disagreement probability at most
\[
                                   C_1(u_v+\eta+\eta_0+(\ln N)^{-5})
\tag{7}
\]
for an absolute constant C₁. This is an actual strict-sign implication; no metric closeness of heights is inferred. Conditional binary child entropy is bounded by the entropy of its mean Bayes error, at most the disagreement bound, with the trivial \(\ln2\) cap.

## 5. Information-tail recurrence and contradiction

Write \(Z_d=H(V_d\mid Pmark,G)\), \(z_d=Z_d/\ln N\). Initially \(Z_0=o(\ln N)\) by (B), even under conditioning on the subclass. For a node law p_v, the expectation of
\((\ln(1/p_v)-(1-\gamma)\ln N)_+\) is ≤
\[
               H(V_d\mid Pmark)+\gamma\ln N+1
                                \le Z_d+\ln m_c+\gamma\ln N+1.   \tag{8}
\]
Here is the elementary information-tail justification. Since
\(p_v\ge \Pr(Pmark=p)\Pr(V_d=v\mid Pmark=p)\),
\(\ln(1/p_v)\le \ln(1/\Pr(V_d=v\mid Pmark=p))+\ln(1/\Pr(Pmark=p))\).
Take positive part after subtracting \((1-\gamma)\ln N\) and expectation. The conditional surprisal is nonnegative and has mean \(H(V_d\mid Pmark)\). For a variable Pmark with at most N possible labels, \(\Pr(\ln(1/\Pr(Pmark))-\ln N>t)\le e^{-t}\) for t≥0 by summing at most N atom probabilities smaller than \(e^{-t}/N\); its positive-excess mean is at most one. The additional γ ln N gives (8).

Using (6) and (8), the average \(u_v\) over active nodes, weighted by their global probabilities under \(\pi'\), is at most
\[
             \eta+\frac{Z_d+\ln m_c+\gamma\ln N+
                                      O(\ln\ln N)}{\ell ck}
                      \le\eta+C_2(z_d+\gamma)+o(1),
\]
where C₂ depends on \(a,c,\ell\) but not η or \(m_c\), since \(k\ge a\ln N\) and \(m_c\) is fixed before N. Terminal nodes have zero child-entropy increment. For all sufficiently small \(z_d+\eta\), choose \(\gamma\le\eta,\ \eta_0\le\eta\), use (7), concavity of binary entropy, and \(h(x)\le x\ln(e/x)\). For some constant C₃ depending on \(a,c,\ell\) but independent of η, this yields
\[
 z_{d+1}\le z_d+\frac{C_3}{\ln N}(z_d+\eta)
                                  \ln\frac{e}{z_d+\eta}.         \tag{9}
\]
All fixed polylog terms are absorbed into η for large N. The chain rule for V_d refines by one child bit justifies the increment; the tree depends on rows/heights, not on sampled observations after these have been fixed.

Choose η sufficiently small depending only on \(c,a,\ell,\delta,C_0,C_3\), *before* choosing \(m_c\) and after the density c has already been fixed. For \(y_d=z_d+\eta\), (9) implies whenever y is in its small applicable regime
\[
 \ln(e/y_{d+1})\ge
  \ln(e/y_d)-\ln(1+C_3\ln(e/y_d)/\ln N)
       \ge(1-C_3/\ln N)\ln(e/y_d).
\]
Since \(z_0=o(1)\), \(y_0\le2\eta\) for large N. Over at most \(C_0\ln N\) steps the multiplicative factor on log is bounded below by \(e^{-2C_0 C_3}\). Make η so small that this times \(\ln(e/(2\eta))\) exceeds the log corresponding to both the small applicable regime and δ/4. Induction then gives \(z_D+\eta<\delta/4\), contradicting (5). Finally choose \(\gamma\le\min(\delta/4,\eta)\). This proves that qualifying mass is <\(N^{-\gamma}\) for large N. The order of these choices is why the aggregate density c must not shrink when η is decreased or m_c grown.

This weighted median argument uses neither bounded height representation nor a fixed metric step depth. It is the overlap-tail analogue of the balanced affine sign-transfer argument; the information recurrence is comparable to the main 11-concentration proof, with tree depth controlled by actual probability and tie classes rather than by numerical bits.

## 6. Actual radial-block application: bounded apex/scale-group complexity, arbitrary angles

Use a prescribed stock-apex library whose per-label membership is \(N^{o(1)}\). At any apex/chart/parity under consideration suppose the number of nonempty geometric radial annuli of base 16 is \(N^{o(1)}\), uniformly for the library. This holds, for example, for a polylogarithmic-membership library with stock apices of polynomial ratio of nonzero radial distances (including log-bit rational stock and stock apices); no conditioning of angular directions is imposed.

Call an actual row qualifying if there is a group, dominant-coordinate chart and parity in which it has a selected subset of ≥\(c_0 k\) true hits, for fixed \(c_0>0\), with at most \(\omega_N k\) selected hits in any one radial block, where \(\omega_N\to0\) uniformly. For any desired fixed large \(m_c\), eventually every such block mass is ≤\(c_0k/(4m_c)\). Greedily partition the increasing radial-block order of that selected subset into \(m_c\) disjoint contiguous color intervals each containing at least \(c_0 k/(2m_c)\) selected labels (round with a slightly smaller constant if needed). Indeed accumulate blocks until passing the target, overshoot by at most one block, and each chosen interval uses at most \(3c_0k/(4m_c)\) plus harmless rounding; hence there is enough total selected mass for all m_c choices. Their pools are disjoint. Uniform selection within each pool, with uniform color, has aggregate atom bound \(1/(ck)\) for e.g. \(c=c_0/4\) independent of m_c. In particular (2) follows from the *aggregate* sampling lemma even if some individual pool is almost fully hit by another row. This balancing of pool sizes avoids sacrificing density as the entropy color count grows.

Encode group J by the stock-apex chart/parity, the coefficient-normalization flag and the list of \(2m_c\) radial block interval endpoints. For every marked physical label its possible group-key count is \(N^{o(1)}\) by the library and nonempty-block hypotheses, since \(m_c\) is fixed. The chosen row's mark subsets need not be known from that key. The exact convex radial projection \((T,U)\) and sign-transfer law of c2_radial_block_convex_sign_transfer_entropy give at most five exceptional colors for each nonzero affine test, and common robust projection o as in that theorem. Take \(m_c\ge5/\eta\). Divide true ball power by positive x, and normalize a nonzero angular coefficient to a shared sign exactly as there; same-flag pair-exclusive score separation is affine in \((T,U)\) and the other angular height. Cases with both angular coefficients zero are separately negligible under (1): the true chart trace is a halfplane in \((T,U)\) with ≤k labels, at least \(c_0 k\) of these true marks. Its possible traces are bounded by \(O(|S|(1+k)^2)\). Every identical chart-trace class has actual overlap at least \(c_0 k\), hence mass \(\le N^{-1}(\ln N)^C e^{-\ell c_0 k+O(1)}\) by one representative and the tail law. Summing across library total mass \(N^{1+o(1)}\) and fixed flags gives polynomially small total mass for this zero-angular branch.

Thus for the nonzero-angular qualifying rows the weighted theorem of §§1–5 applies, with fixed aggregate density independent of η,m_c, and both branches combined show that qualifying mass under (1) is polynomially small. This is a genuine angular-condition-free necessary concentration result for such known-apex bounded-scale-code radial blocks.

As a consequence, any family **all** of whose \(k\asymp\ln N\) traces satisfy this qualifying geometry has transversal \(o(N)\). Indeed if its minimum hitting set were ≥\(c_{\rm net}N\) along a sequence, the overlap-tail law (1) exists by the standard argument of main 11-concentration.tex: cover the family by groups \(\{I:|I\cap A|\ge t\}\) priced \(e^{-c_{\rm net}t/2}\). An independent \(c_{\rm net}/2\) label sample leaves such a group unhit with probability at most \((\ln N)^{O(1)} e^{-c_{\rm net}t/2}\), by polynomially many restrictions of actual ball traces on the k-label stock A; repair an unfinished group by adding A. Therefore every integral group cover costs at least \(N/(\ln N)^{O(1)}\). Fractional set cover loses only a factor \(O(\ln N)\) by standard independent rounding/greedy integrality-gap bound on the polynomial-sized distinct trace universe. Normalize its nonnegative dual weights to get (1). This law would put its full mass on qualifying traces, contradicting the weighted theorem.

The conclusion holds for the stated radial-block *row dispersion* subclass even when exact angular-window representation fails. It is not a claim that arbitrary log-bit stock rows meet the premise: many actual hits may concentrate in a single radial block at every accessible apex. In free three-dimensional coordinates the number of occupied radial annuli and the cost of encoding an unknown row-tip apex can also be large. The previous arbitrary-real relative-overlap extraction is not automatically usable here: its retained marked fraction can decay steeply with the group-code exponent and its heavy interval count, so a fixed aggregate density independent of η and of an \(o(\ln N)\) group code has not been proved in the unrestricted case. Thus the original full C2 and C1 questions remain open.

## 7. Replay

The companion checks the new aggregate mark-density sampling and actual stratified overlaps (which may be concentrated entirely in one color), actual projective radial color pools, and the weighted height-tree/information-tail probability bookeeping on finite rational laws. The actual geometry and exact common projected height mechanisms are already audited in c2_radial_block_convex_sign_transfer_entropy and c2_global_precision_free_relative_row_overlap; the entropy recurrence here is analytic. No finite replay asserts that a qualifying stock attains a hard overlap-tail law; it verifies the interfaces used to rule one out.
