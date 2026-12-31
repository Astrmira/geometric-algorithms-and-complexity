# C3: the sharp nested strong-net constant for at most m intervals (even growing m)

This gives a new general combinatorial nested-net theorem. Main A0567 (docs/advances/samples.md) already establishes the limiting 1/ln 2 ratio for the 3D integer moment curve, i.e. this theorem's m=2 special case; that special case is not claimed new. We prove the same sharp limit for every fixed m and more generally for m growing slower than the lowest threshold. Through packet 183's exact odd-dimensional affine moment-curve ball-trace equivalence, it transfers to those ordinary Euclidean stocks and free radii. No unrestricted free 3D common-sample lower, fixed-radius theorem, or arbitrary stock nested theorem is asserted.

## 1. Statement

Fix constants 0<a<b<1. For each N let \(m=m_N\ge1\) be an integer, \(k_-= \lceil N^a\rceil\), \(k_+=\lfloor N^b\rfloor\), and suppose \(m=o(k_-)\) as N→∞ (this includes every fixed m). On N linearly ordered distinct labels consider the range family consisting of **all unions of at most m contiguous intervals**. Let τ_k be the exact minimum cardinality of an unweighted strong net hitting each range with at least k labels. A family of such nets \(S_k\) over the integer window [k_-,k_+] is required to be nested:
\[
              k\le l\quad\Longrightarrow\quad S_l\subseteq S_k .
\]
Let \(C_N=\min_{\{S_k\}\text{ nested}}\max_{k_- \le k\le k_+}|S_k|/\tau_k\). Then
\[
                              C_N\longrightarrow 1/\ln2 .     \tag{T}
\]
All ratios are against the true optimum τ_k at the same threshold, not against an approximate interval sampling scheme. The proof works uniformly for arbitrary sequences m_N=o(k_-); the constants in the estimates can depend on fixed a,b but the limit is absolute.

By exact equality of whole range systems in packet 183, this is also the sharp limiting optimal nested ratio for any finite sample of N distinct parameters of \(x(t)=A p(t)+b_0\) in odd ambient dimension d=2m−1, \(p(t)=(t,\dots,t^d)\), whenever A invertible and h^{(d+1)}≥0 everywhere (in particular within the sharp universal singular-value-ratio cone there). Dimension and A may depend on N in the sequence m_N; no geometric rounding is involved because whole traces coincide. These are free-radius actual balls on those stocks. For d=1 the interval family is immediate; for odd d≥3 the 183 theorem applies.

## 2. Exact gap formulation and uniform pointwise optimum

Set L=N+1. For a selected subset of n labels, its n+1 unselected gaps have lengths g_i≥0 summing N−n. Define associated positive lengths \(\ell_i=g_i+1\), so their sum is always L. Inserting a new selected label into one nonempty gap splits its positive length ℓ into two strictly positive integers ℓ₁,ℓ₂ with sum ℓ. Conversely every integer partition sequence by such splits is realized by inserting the corresponding separating labels.

As verified in 183, maximal missed occupancy equals the sum of the largest min(m,n+1) gaps g_i. Balance them to find the exact τ_k formula. Throughout the present window, for all large N, any valid net has n+1≥m: otherwise its maximal missed size is N−n≫k_+ (because m=o(k_-)≤o(N^a)). With n+1≥m, the condition for a k-net is that the sum of its top m positive lengths is <k+m.

The following uniform asymptotic will be useful:
\[
                 \frac{mL}{k+m}-1<\tau_k
                    \ \le\ \frac{mL}{k},\qquad
                 \tau_k=(1+o(1))\,mL/k.                       \tag{1}
\]
For the lower, the top m lengths have sum at least mL/(n+1). To be < k+m requires n+1>mL/(k+m). For the upper, choose n=\lceil mL/k\rceil-1 and balance the gaps, so each g≤ceil(L/(n+1))−1<L/(n+1); their top m sum <mL/(n+1)≤k. Here n+1≥m and n≤N for all sufficiently large N because R=N/k→∞ uniformly and m/k→0 uniformly. Since ceil(x)−1≤x, this gives the displayed upper. The relative errors O(m/k)+O(k/(mL)) tend uniformly to zero; no fixed-m assumption enters.

## 3. Nested upper: uniform logarithmic phases and integer bisection

We describe a single nested construction for the entire window. Let J=ceil(ln N), and \(w=\lfloor N^{(1+b)/2}\rfloor\). Its scale satisfies \(k_+\ll w\), \(Jw=o(L)\), \(J\to\infty\). For phase index i=0,…,J−1 choose the integer seed length
\[
                       \ell_i=\lfloor w 2^{i/J}\rfloor
\]
and take \(c_i=\lfloor L/(J\ell_i)\rfloor\) copies of that length. Their total ≤L, with leftover E=L−Σ c_iℓ_i between 0 and Σℓ_i≤2Jw=o(L). If E>0 add a single seed gap of positive integer length E. The collection of positive integer lengths sums exactly L, so it describes actual seed separators among the N labels. The seed lengths are all much larger than the largest allowed final gap scale below.

For threshold k set \(s=\lceil k/m\rceil\), an integer tending uniformly to infinity in the window. For every seed length ℓ define depth \(d(\ell,s)=\max(0,\lceil\log_2(\ell/s)\rceil)\). Bisect each seed gap recursively by lengths floor(ℓ/2),ceil(ℓ/2) to that complete binary depth. This respects actual integer labels and nestedness for decreasing s: each seed has one fixed binary splitting tree (left floor/right ceil), and greater depth only adds separators.

Since s≥2 for large N, at positive depth \(2^d<2\ell/s\le\ell\), so all leaves have positive integer lengths, and repeated integer bisection gives each length at most \(\lceil\ell/2^d\rceil\le s\). The last statement follows by induction since repeated ceilings under halving give exactly the ceiling under the corresponding power-of-two division. Thus the unselected gap size is ≤s−1, and the largest m gaps sum to ≤m(s−1)<k. The constructed S_k is a strong k-net. Because s is nondecreasing in k, the family is nested.

Let G(s) be its final number of gaps (selected count G(s)−1). For main seeds \(\ell_i\gg s\) uniformly (since s≤k_++1), depth positive. The normalized count takes the exact form
\[
 \frac{sG(s)}L
 =\sum_{i=0}^{J-1}\frac{c_i\ell_i}{L}\,
        \varphi(\log_2(\ell_i/s))+\text{leftover contribution},
 \quad \varphi(x)=2^{\lceil x\rceil-x}.
\]
The periodic function φ takes values in [1,2), with its integer-point value 1 and one jump per period, and has integral \(\int_0^1 2^{1-u}du=1/\ln2\). Leftover leaf count is ≤max(1,2E/s) if E>0 and zero if E=0, so its contribution to sG/L is ≤2E/L+s/L=o(1) uniformly.

For the main seeds the mass weights satisfy \(\sum_i|c_i\ell_i/L-1/J|\le2Jw/L=o(1)\). Their phases satisfy \(\log_2\ell_i=\log_2 w+i/J+O(1/w)\), uniformly from integer flooring. The uniform Riemann average of φ at equispaced phases plus any shift differs from its integral by O(1/J), since φ is bounded and piecewise smooth with one jump (equivalently use the bounded-variation discrepancy inequality). Perturbing each phase by O(1/w)=o(1/J), on phases farther than that error from the jump, changes its term by O(1/w) due to bounded derivative there. At most O(J/w+1) equispaced terms can be within that distance of the jump under any shift, so those change the average by at most O(1/w+1/J). This proves uniformly over all s in the window,
\[
                         sG(s)/L=1/\ln2+o(1).                 \tag{2}
\]
Since \(s=\lceil k/m\rceil=(1+o(1))k/m\), and τ_k is given by (1), it follows \(|S_k|/\tau_k\le1/\ln2+o(1)\) uniformly. This proves the upper in (T). The seed separators are counted in G(s)−1; none is omitted from the cost.

## 4. Entropy lower, including growing m and jumping nested families

For any nested solution with maximum ratio C_N, we may consider only sequences with uniformly bounded ratio, because the upper just proved supplies one such sequence and any divergent ratio cannot invalidate the lower. Put \(n_0=|S_{k_+}|\), \(n_1=|S_{k_-}|\). From (1),
\[
 n_0\ge(1-o(1))\,mL/k_+,\qquad n_1\le C_N mL/k_-.
\]
Thus n_0→∞, n_1/n_0→∞ (use also n_1≥τ_{k_-} and n_0≤C_N τ_{k_+}), and
\[
 \ln(n_1/n_0)\le \ln(k_+/k_-)+O(1).                            \tag{3}
\]

Any nested chain can be interpolated by an insertion order of individual actual labels from S_{k_+} to S_{k_-}, adding the extra labels in each successive net arbitrarily inside a jump. Every intermediate n-selected state contains any S_k of cardinality ≤n, because the sets are nested and the ordering extends them. We will only use this containment; no assumption that a particular n occurs as a threshold net.

Fix ε>0. At any intermediate n∈[n_0,n_1], put
\[
                    K_n=\left\lceil(C_N+\epsilon)mL/n\right\rceil .
\]
Since n≤n_1≤C_N mL/k_-, we have K_n≥k_-. If K_n≤k_+, its net size is ≤C_N τ_{K_n}≤C_N mL/K_n<n, so the current state contains it. If K_n>k_+ the current state still contains S_{k_+}, and its bound on top m gap lengths is no weaker than K_n's right side. Thus at every intermediate n, the sum of top m positive lengths is <K_n+m. Using K_n≤(C_N+ε)mL/n+1 and \(L/n\ge k_-/(C_N m)\to\infty\) uniformly, for sufficiently large N this yields
\[
 \frac1m\sum_{\text{top }m}\ell_i
                   \le (C_N+2\epsilon)L/n.                    \tag{4}
\]
Write A_N=C_N+2ε.

Let entropy of the present normalized gap length partition be
\[
                       H(n)=-\sum_i(\ell_i/L)\ln(\ell_i/L).
\]
Splitting one parent length ℓ into positive ℓ_1,ℓ_2 increases entropy by \((\ell/L)H_{\rm bin}(\ell_1/\ell)\le(\ell/L)\ln2\). Splits respect the tree of original gap descendants; this is exact for integer label insertions, without continuity approximation.

At the coarse endpoint, \(H(n_0)\le\ln(n_0+1)\le\ln(mL/k_+)+O(1)\) by (1) and bounded C_N. At the fine endpoint top m positive lengths sum to <k_-+m. There are at most m−1 gaps of length > (k_-+m)/m, and their total length is at most the sum of the top m, hence <k_-+m. All other gaps have length ≤(k_-+m)/m. The entropy contribution of those ordinary gaps is at least
\[
 \left(1-\frac{k_-+m}{L}\right)\ln\frac{mL}{k_-+m}
                    =\ln(mL/k_-)-o(1).
\]
Indeed \(\ln(1+m/k_-)=o(1)\), and \((k_-+m)L^{-1}\ln L=o(1)\) since k_-=Θ(N^a), m=o(k_-). The exceptional gaps' entropy is nonnegative. This sharper endpoint bound is important if m_N grows: replacing it by just the largest-gap entropy estimate would lose ln m. We obtain
\[
                            H(n_1)-H(n_0)
                       \ge \ln(k_+/k_-)-O(1).                 \tag{5}
\]

Now control entropy gains along the insertion order. Fix 0<δ<1. Group successive insertions into batches starting at n_i, with n_{i+1}=\min(n_1,\lfloor(1+\delta)n_i\rfloor), beginning n_0. For large n_0 each nonfinal batch grows by a factor at least 1+δ/2, the final truncated batch may be shorter, and Δn_i/n_i≤δ.

At batch start call a gap exceptional if its positive length exceeds A_N L/n_i. There are at most m−1 such gaps by (4), with total normalized length ≤m A_N/n_i (bounded by the top m sum). Other original gaps and **all their descendants** during this batch have length ≤A_N L/n_i, since splitting cannot enlarge lengths. Every insertion into such a lineage gains entropy at most A_N ln2/n_i; there are at most Δn_i of these insertions.

The exceptional initial gaps may be split many times and make unbalanced descendants. Do not charge them by the individual split length bound, which could overcount. Instead the **total** entropy gain from all descendants of one initial gap equals its initial normalized mass times the entropy of its final partition relative to that initial length. This is at most its initial mass times ln L, since it has at most L positive integer descendants. Summing exceptional initial masses gives total exceptional entropy gain in the whole batch at most \(m A_N\ln L/n_i\). This bound requires no information about how long a gap stays exceptional or how unbalanced its splits are. Thus
\[
      H(n_{i+1})-H(n_i)\le A_N\ln2\,\Delta n_i/n_i
                                      +m A_N\ln L/n_i .       \tag{6}
\]
Summing the second terms over the geometric batch starts gives
\[
 \sum_i O(m A_N\ln L/n_i)=O_\delta(m C\ln L/n_0)
       = O_\delta(k_+\ln L/L)=o(1)
\]
using \(n_0\ge(1-o(1))mL/k_+\). This remains small even for growing m. The first terms satisfy
\[
 \sum_i \Delta n_i/n_i\le(1+\delta)\sum_i\ln(n_{i+1}/n_i)
                            =(1+\delta)\ln(n_1/n_0)
\]
because ln(1+x)≥x/(1+x) for x≥0 and x≤δ. Combining (3),(5),(6) yields
\[
 \ln(k_+/k_-)-O(1) \le
   (C_N+2\epsilon)(1+\delta)\ln2\,[\ln(k_+/k_-)+O(1)]+o(1).
\]
The window has growing logarithmic length \((b-a)\ln N+o(1)\). Divide by it and take liminf, then let ε,δ go to zero. Thus \(\liminf C_N\ge1/\ln2\), completing (T) with the constructed upper.

## 5. Consequences, boundary and exact controls

For any fixed m the nested optimal asymptotic constant is strictly greater than one even though every independent threshold optimum can be achieved by a perfectly balanced gap vector. The entropy proof explains the base-two constant despite allowing arbitrary unbalanced splits, skipped threshold states, and a bounded number (or growing m−1) of unusually large gaps. Staggering the initial weighted dyadic phases recovers the constant; simply always bisecting equally sized starting gaps would have a factor oscillation up to two.

The result also holds for m growing with N under m=o(k_-), so odd-dimensional moment-curve stocks of increasing dimension in the affine cone enjoy the same sharp limiting nested overhead. It does **not** apply when m is comparable to k_-; the integer gap sizes then remain bounded, and entropy and rounding may require genuinely different treatment. For m≥k_+ every k-subset is a union of at most m singleton intervals, so τ_k=N−k+1 and a nested family is exactly optimal, ratio one. This shows why the stated small-m/threshold hypothesis matters.

Native controls independently compute the exact finite integer phase construction (integer root floors, no floating rounding of seed lengths), its exact worst ratio over all integer thresholds in large windows by evaluating the finite split-change breakpoints plus endpoints, plus exhaustive small bitmask DP for optimal nested insertion paths. The finite checks illustrate convergence and verify integer/trace semantics; the proof of the asymptotic constant is the analytical entropy/phase argument above.
