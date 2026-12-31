# C3: full nested interval phase law when the allowed number of runs grows — exact harmonic constants

Packet184 proved optimal nested ratio 1/ln2 for all unions of at most m ordered intervals on a polynomial threshold window when \(m=o(k_-)\), and main A0567 had the m=2 special case. Here settle the entire relation between m and the window, including m comparable to or exceeding its upper threshold. The intermediate finite phases have a closed harmonic formula, not merely an LP or numerical values. This is a result for the ordered-interval range system; the exact odd-dimensional affine moment-curve transfer (183) gives actual ball-stock instances, not unrestricted free 3D balls. Restricted sample and free radii only.

## 1. The theorem

Fix 0<a<b<1, \(k_-=\lceil N^a\rceil,\ k_+=\lfloor N^b\rfloor\). Let \(m=m_N\ge1\) be **arbitrary**, allowed to vary with N. On N ordered labels take all unions of at most m contiguous intervals. At each k∈[k_-,k_+] take a strong k-net \(S_k\), required nested: \(k\le l\Rightarrow S_l\subseteq S_k\). Let τ_k denote independent exact optimum and \(C_N\) the optimum over nested systems of \(\max_k|S_k|/\tau_k\).

Put \(S_N=\lceil k_+/m_N\rceil\), a positive integer (do not confuse S_N with a particular selected net). For any positive integer s define
\[
    J_s=\lceil s/2\rceil,\qquad
             c_s=\left(\sum_{j=J_s}^{2J_s-1}\frac1j\right)^{-1}.       \tag{1}
\]
Then the full asymptotic phase law is
\[
                              C_N=c_{S_N}+o(1).                 \tag{2}
\]
This is valid along all sequences m_N, including unbounded or oscillating S_N. In particular:
- if m_N≥k_+, exact C_N=1 (all k-subsets are realizable as k singleton runs, τ_k=N−k+1 with a nested optimal family);
- if S_N is eventually a fixed s, limit c_s is rational: \(c_1=c_2=1\), \(c_3=c_4=6/5\), \(c_5=c_6=60/47\), \(c_7=c_8=420/319\), and so on;
- \(c_s\) is nondecreasing and tends to 1/ln 2, since its denominator is a harmonic block from J_s to 2J_s−1. Thus whenever \(m=o(k_+)\), even if m≥k_- or m≫k_-, the limiting optimal nested ratio is 1/ln 2. This extends the former m=o(k_-) regime.

All estimates are against the exact independent optimum at the same threshold. In odd ambient dimension 2m−1, the actual free-radius affine-moment-curve stocks with condition 183's derivative positivity have precisely this entire range system, so (2) transfers to them even with growing dimension and m. The theorem does not impose any metric precision, and it does not solve general C3 sample-stock existence.

## 2. Uniform independent threshold estimate at every run count

Use the gap notation L=N+1 and positive lengths ℓ=g+1 as in 184. A net selecting n labels has n+1 such lengths summing L. Its worst missed count is sum of the largest min(m,n+1) unselected gap lengths g (183).

If \(m\ge k_+\) we already have exact C_N=1, so for remaining sequences assume m<k_+=o(N). For every k in the window put \(s(k)=\lceil k/m\rceil\), with 1≤s≤k_++1. We claim uniformly
\[
                              \tau_k=(1+o(1))L/s(k).           \tag{3}
\]
For the upper, partition L into ceil(L/s) positive integer lengths all ≤s (balanced if needed), select their separating labels. Each gap g≤s−1, so the top m missed occupancy is ≤m(s−1)<k; cost ceil(L/s)−1≤L/s. For the lower, if selected n has n+1<m and is a k-net, all unselected labels are realizable as the union of its gaps, hence N−n<k and n≥N−k+1≥(1−o(1))L/s. In fact since m,k=o(N), this first case cannot occur for sufficiently large N. Otherwise n+1≥m. Top m positive lengths of a true k-net sum to <k+m. Since k≤ms, there cannot be m gaps with positive length >s, else their sum≥m(s+1)≥k+m. Thus the exceptional lengths exceeding s are among the top m, so their total length is <k+m. All ordinary lengths ≤s:
\[
                  L<(n+1)s+k+m,\qquad
           n>(L-k-m)/s-1.
\]
Since k+m≤2k_+=o(L) and s/L=o(1), this proves the uniform lower in (3). This estimate holds even if m comparable to k at some thresholds, unlike the former mL/k approximation requiring m=o(k).

## 3. Reduction of finite occupied integer capacities to an exact gap hierarchy

Suppose along a subsequence \(S_N=s_0\) is a fixed positive integer. If s₀=1 then m≥k_+, trivial as above. Otherwise m=Θ(k_+) and \(k_-/m\to0\), so all capacities s=1,…,s₀ occur in the window for all sufficiently large N. We analyze nested nets across these levels.

For each integer s choose one representative k_s in its nonempty bin \(\{k\in[k_-,k_+]:\lceil k/m\rceil=s\}\), for example its least k. From any nested solution take the corresponding selected sets; they are nested in descending capacities. By §2, at level s all gaps of positive length >s have total length <k_s+m=O(k_+). Add to **all** these selected sets every unselected label lying in any of their exceptional gaps over these finitely many s levels. At most \(\sum_s(k_s+m)=O_{s_0}(k_+)=o(N)\) new labels are added. Nestedness is preserved by union with the same label set. For each level s, its formerly exceptional gaps are broken into unit positive lengths by selecting every unselected label in them; extra insertions in ordinary gaps only reduce their lengths. Thus the modified solution has exactly positive lengths ≤s at each capacity level, not just the former top-m-sum condition.

If its original worst ratio is bounded (our upper construction below supplies one), (3) shows its modified gap counts G_s satisfy \(sG_s/L\le C_N+o(1)\) uniformly in this finite set of s. The extra labels o(N) contribute only o(1) since s₀ fixed. Thus a lower for exact capacity hierarchies of L positive units applies to nested strong nets.

Conversely any nested integer gap partition of L with positive lengths at most s at each capacity level is a true valid nested strong net at every k whose capacity is s: selecting the separating labels gives gap g≤s−1, so no missed union exceeds k−1. By (3) its worst ratio is its maximum normalized gap count \(sG_s/L\) up to o(1). Therefore the limit problem for finite s₀ is exactly:

Given integer total length L→∞, choose a nested refinement of positive integer gap lengths at capacities s=s₀,s₀−1,…,1, with all lengths≤s at level s and cost \(\max_s sG_s/L\). Later levels only split existing gaps. Determine the infimum limiting cost.

This is a purely one-dimensional integer partition problem. One can formulate a finite rational LP by decomposing the initial gaps into types (a type of length ℓ≤s₀ consists of its full integer split hierarchy with numbers \(\nu_s\) of pieces at each capacity). Mass weights x_type have sum one and cost \(\max_s s\sum x_{\rm type}\nu_s/\ell\). Conversely finite mixtures are realized by rounding seed multiplicities and filling a bounded remainder with unit gaps. We give an explicit harmonic solution valid for every s₀, without relying on solving that LP.

## 4. Sharp finite capacity constants — lower harmonic bound

For odd largest capacity \(s_0=2J-1\), every initial seed has positive integer length \(\ell\le2J-1\). At each capacity s∈[J,2J−1], its descendant partition has at least one piece. If ℓ>s, it must have been split into at least two. Therefore, for this seed,
\[
          \sum_{s=J}^{2J-1}\nu_s(\ell)
                   \ge J+\max(0,\ell-J)=\max(J,\ell)\ge \ell.
\]
Summing over all initial seeds in any actual hierarchy yields \(\sum_{s=J}^{2J-1}G_s\ge L\). If its cost is C, then \(G_s\le CL/s\), so
\[
                        1\le C\sum_{s=J}^{2J-1}\frac1s ,
               \qquad C\ge c_{2J-1}.                         \tag{4}
\]
This is an exact finite L lower, not an entropy approximation. For even largest 2J, restrict the hierarchy to capacities ≤2J−1 (start with its partition at 2J−1); the same lower gives \(C\ge c_{2J-1}=c_{2J}\). Thus the explicit sequence of constants is a lower for every hierarchy. J=1 covers s₀=1 or 2.

## 5. Sharp finite capacity constants — explicit fractional seed proportions and balanced splitting

It suffices first to solve odd \(S=2J-1\), J≥2. Let \(H=\sum_{s=J}^{2J-1}1/s\), \(C=1/H\), and consider fractional counts of seed lengths ℓ between J and S as follows:
\[
  \frac{n_J}{CL}=\frac1{J(2J-1)},\qquad
  \frac{n_\ell}{CL}=\frac1{\ell(\ell-1)}\quad(J<\ell\le2J-1).   \tag{5}
\]
These counts will later be rounded. Their total mass is exactly L:
\[
 \sum_\ell \ell n_\ell
    =CL\left[\frac1{2J-1}+\sum_{\ell=J+1}^{2J-1}\frac1{\ell-1}\right]
    =CLH=L .
\]
Their total count at capacity S is \(CL/S\), by telescoping the other \(\ell^{-1}(\ell-1)^{-1}\) terms:
\(1/(JS)+(1/J-1/S)=1/S\) because S=2J−1.

As capacity decreases by one at each step, whenever a piece's length exceeds the new capacity, split it into floor/ceil halves. From S down to J, each split of a seed length ℓ>s (and ℓ≤2J−1) gives two children of length ≤J, so these children never split again before J. Consequently for all s=J,…,S the gap count is exactly
\[
                     G_s=\frac{CL}{S}
                           + \sum_{\ell=s+1}^{S} n_\ell
                         =\frac{CL}{s}.
\]
It remains to check smaller capacities, where balanced sub-splitting is essential; no generic claim about arbitrary splits suffices.

Write \(b_k=1/[k(k-1)]\) for k≥2. We claim that the total number of pieces of size k present when they themselves must split (as capacity drops from k to k−1) is at most \(CL b_k\). For k>J this is exactly the initial seed count. For k=J, all occurrences are its own smaller initial count in (5) plus the one J-sized child from each (2J−1)-seed (no parents 2J or 2J+1 exist in this odd construction). Their normalized count is at most
\[
  \frac1{J(2J-1)}+\frac1{(2J-1)(2J-2)}\le b_J .
\]
For smaller k≥2, there are no k-sized initial seeds. A piece of length k produced by a balanced split can arise only from parent length 2k−1 (one such child), 2k (two), or 2k+1 (one). All parent lengths greater than k have been processed earlier; using descending induction on k, their processed counts are at most the corresponding \(CL b_\ell\) when present. Thus total normalized count of k-sized pieces is bounded by
\[
 \begin{aligned}
 b_{2k-1}+2b_{2k}+b_{2k+1}
 &=\left(\frac1{2k-2}-\frac1{2k}\right)
      +\left(\frac1{2k-1}-\frac1{2k+1}\right)\\
 &\le 2\left(\frac1{2k-2}-\frac1{2k}\right)=b_k .
 \end{aligned}
\]
The inequality is just the decreasing consecutive reciprocal differences. Missing oversized parents contribute zero and may be bounded by the displayed positive numbers. This proves the multiplicity claim. Reducing capacity from k to k−1 splits exactly these k-sized active pieces once; children smaller than k fit the new capacity, and each split adds one to the gap count. Hence
\[
  G_{k-1}\le G_k+CL/[k(k-1)]\le CL/(k-1)
\]
by descending induction from G_J=CL/J. This continues to capacity 1 by splitting k=2; unit pieces are final, and their total is L≤CL. Thus all lower levels meet the same cost upper C. We have obtained the sharp harmonic solution without an optimization search.

For even largest S=2J, take the previous odd fractional seed scheme but group all its J-length seeds in pairs into seeds of length 2J, halving that particular seed count. Their mass is unchanged; initial count becomes
\[
          \frac{CL}{2J-1}-\frac{CL}{2J(2J-1)}=\frac{CL}{2J}.
\]
At the first capacity drop 2J→2J−1 split each such 2J seed into J,J; the entire odd scheme is recovered exactly. All subsequent levels have the same optimal bound. Thus the even upper meets the same lower. For J=1, simply use units for capacity 1, or pairs split into units for capacity2, giving exact limiting cost one.

These fractional counts are a valid limit construction with **actual integer gaps**. For each fixed S, round all nonzero seed counts down to integers, losing at most \(\sum_{\ell=1}^S\ell=O(S^2)\) units of total length, and add the leftover as unit gaps. Each rounded-down seed is of legitimate integer length and uses the prescribed deterministic balanced split cut hierarchy (even-case first split exact halves). At every capacity, normalized \(sG_s/L\) differs upwards from the fractional bound by at most \(s\cdot O(S²)/L=o(1)\) for fixed S. Arrange the positive integer seed lengths consecutively to obtain actual ordered label separators; the splits give genuine nested subsets. Hence the exact limiting cost is c_S. Combining with §3 proves (2) whenever S_N is eventually fixed.

Note this proof also explains the finite LP certificates: for odd S, dual weights \(1/s\) at capacities J≤s≤S yield the harmonic denominator (4), and (5) with balanced splits directly provides an optimal primal mixture. It is not a numerical extrapolation or a claim only verified for small S.

## 6. Unbounded occupied capacities: extending the 1/ln2 phase beyond m=o(k_-)

Now suppose \(S_N\to\infty\), i.e. \(m/k_+\to0\). We do not require \(m=o(k_-)\), so capacities at lower thresholds can be 1 or another bounded integer.

The phase-seed construction of 184 gives one nested family with uniform \(s G(s)/L=1/\ln2+o(1)\) at every s≥2 up to \(k_++1\): use J'≈lnN seed phases, seed scale \(w=\lfloor N^{(1+b)/2}\rfloor\gg k_+\), approximately equal mass per phase, and complete integer bisection to depth ceil log₂(ℓ/s). Its proof of uniform phase averaging and leftover contribution uses only s≥2 and s≤k_++1, not that s itself grows; integer leaves are positive because \(2^d<2\ell/s\le\ell\). For any actual threshold choose s=ceil(k/m); if s≥2 the construction is a true k-net with top m gaps ≤m(s−1)<k. Since optimum given by (3) is \((1+o)L/s\) uniformly, the resulting ratios are ≤1/ln2+o. At thresholds with s=1 (k≤m), selecting all labels is nested with all others and has ratio 1+o by (3) (or exact optimum N−k+1); thus the overall upper remains 1/ln2+o even when many low thresholds have bounded capacities.

For the lower choose a subwindow
\[
                 k_1=\max(k_-,\lceil\sqrt{m k_+}\rceil),\quad
                            [k_1,k_+].
\]
Then m=o(k_1), \(k_+/k_1\to\infty\), k₁→∞, k_+lnN/N→0, and m=o(N). The entropy lower proof in 184 applies on this subwindow; we clarify that it used only these hypotheses, not fixed polynomial endpoints. Uniform independent optimum τ_k~mL/k holds on this subwindow as in 184. Start/end entropy gap ≥ln(k_+/k_1)−O(1); exceptional mass error fine endpoint ≤\((k_1+m)\ln L/L=o(1)\), geometric-batch exceptional total ≤O(k_+\ln L/L)=o(1), and all gap average rounding errors absorbed since L/n≥k_1/(Cm)→∞. The window log ratio tends to infinity. Thus the existing entropy argument proves lower ratio ≥1/ln 2−o(1) for that subwindow, hence for the whole requested nested family. (If ratios are unbounded no lower issue; otherwise the same bounded-ratio argument applies.)

Therefore \(C_N\to1/\ln2\) whenever \(S_N\to\infty\). From (1), \(c_s\to1/\ln 2\) as s→∞ by ordinary harmonic/integral comparison, so \(C_N-c_{S_N}\to0\) in this regime. For a general oscillating sequence, if convergence of this difference failed, choose a subsequence witnessing a gap; either its integer S_N has a further subsequence constant finite or tends to infinity. The fixed and unbounded cases just proved contradict either. This establishes (2) for all m_N.

## 7. Consequences and controls

The nondecreasing paired rational constants come from a discrete integer capacity phase, not a new continuous geometric restriction. For small occupied integer capacities the optimum can be strictly below 1/ln2; s=1,2 have no multiplicative asymptotic cost, s=3,4 give 6/5, s=5,6 give 60/47, etc. The harmonic limit tends to the earlier entropy constant. This completely resolves the nested ratio for the abstract ≤m interval family over these threshold windows, including all growth rates of m. It transfers via the exact C3 interval geometry (183), not automatically to arbitrary 3D ball stocks or to even-dimensional unanchored traces when m fixed. When even-d one-sided stocks have one extra anchored run as in 188, adding the anchor changes cost and optimum by at most a uniform one; whenever the relevant independent interval optima tend to infinity uniformly, the same phase asymptotics transfer.

Native controls independently enumerate split-tree Pareto leaf-count vectors and solve exact rational primal/dual finite LPs for capacities 1…16, all coinciding with the harmonic formula above. Further checks of the explicit balanced seed-count induction over many capacities verify its sharp upper and the simple harmonic dual lower. The analytic formulas in §§4–6, not numerical pattern extrapolation, are the proof for all capacities.
