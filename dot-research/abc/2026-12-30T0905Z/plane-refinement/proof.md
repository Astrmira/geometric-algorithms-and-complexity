
# Three exceptional radial branches with nongeneric directions at high thresholds

The largest directional magnitude span is the only one requiring unrestricted three-dimensional radial recursion. All lower-span labels lie in one query-dependent plane through the radial origin. We exploit this **without** assuming directional general position, by a common net for all heavy disks in origin planes and a weighted planar incidence bound. At high thresholds this restores the smaller branching cap \(q=3\) even when a query has very many lower-span labels. We then share a sample across both origin-plane configurations and local moving-window lists.

## 1. True subset pieces for arbitrary direction labels

Use the grouped radial-gap stock and single-top-span notation of the preceding direction-rank refinement:
\[
 H_i=h\cdot d_i,\quad g_i=s_i\|d_i\|^2+C/s_i,\quad
 M=\max_i|H_i|,\quad \mathcal L=\{i:|H_i|<M/T\}.
\]
If \(M>0\), the upper labels have magnitudes in one span \([m,M]\) of ratio at most \(T\), and every row of \(\mathcal L\) lies in a common linear subspace of direction rank at most two. Thus their physical sites lie in an actual plane \(\Pi\) through the radial origin. No bound on \(|\mathcal L|\) is assumed.

Use the existing two group-magnitude domains, declaring a group exceptional if its magnitude range meets the single upper span, together with the possible middle group. There are at most three such groups. On the other runs the magnitude range is either everywhere below \(m\) or everywhere above \(M\), with fixed sign of \(g\).
* Above \(M\): if \(g>0\) no label is hit; if \(g<0\) every label is hit. This is either an empty or whole-index-interval halfplane window.
* Below \(m\): all positive upper labels are genuinely hit and all negative upper labels genuinely missed, regardless of the sign of \(g\). Choose a threshold strictly between the largest low magnitude (which is below \(M/T\)) and \(m\), if there are low labels; otherwise any positive threshold below \(m\). The planar halfplane window \(H_i\) greater than this threshold selects exactly the positive upper labels of the whole run, with **all low labels excluded**.

As before there are at most two runs per monotone domain. Thus at most four genuine subset windows capture every upper hit outside the three exceptional groups, without any index splits at low labels. All other hits outside exceptional groups lie in \(\Pi\) and are covered by the one true restricted ball trace \(B\cap P\cap\Pi\). If the low rank is one, choose any origin plane containing its ray; if it is zero or there are no low labels omit this piece. The restricted trace may also contain additional genuine hits in upper labels or exceptional groups, which causes no harm. If all \(H_i=0\), the earlier sign-only case gives at most two windows and a middle group.

In summary,
\[
 \boxed{\text{Every actual free-ball trace is covered by at most four true
 subset windows, three actual child/group ball traces, and one true
 origin-plane-restricted ball trace.}}                              \tag{1}
\]
Every covering piece is a subset of the actual query. Unlike the directional general-position theorem, this cover need not be disjoint; overlaps are allowed. The upper-bound argument below only needs \(|F|\le\sum |\text{pieces}|\).

## 2. A common net for all heavy origin-plane restrictions

A ray is represented by its distinct direction point \(a_i\in\mathbb R^2\); give that direction the positive integer weight \(w_i\) equal to its number of original labels, with total weight \(N\) and maximum \(W=\max_i w_i\). Origin planes containing at least two distinct rays correspond bijectively to affine lines in the direction plane. A plane containing only one ray has at most \(W\) labels. Thus when the desired absolute threshold \(t\ge4W\), every heavy origin plane corresponds to a direction line of total weight at least \(t\), determined by at least two distinct directions (in fact at least four).

The following weighted rich-line incidence estimate holds:
\[
 \boxed{\displaystyle
        \sum_{\ell:\,w(\ell)\ge t} w(\ell)
                            =O(N+W N^2/t^2),\qquad t\ge4W.}         \tag{2}
\]
Here the sum is over the distinct affine lines determined by the finite direction stock.

To prove it, independently retain each **distinct direction** with probability \(w_i/W\), not each original label. Write \(n'\) for the number of retained directions. Then
\(\mathbb E n'=N/W\), and
\(\mathbb E(n')^2\le (N/W)^2+N/W\le 2(N/W)^2\).
For a rich original line of weight \(w(\ell)\), its retained count \(Y_\ell\) has mean \(\mu_\ell=w(\ell)/W\ge4\) and second moment at most \(\mu_\ell^2+\mu_\ell\). Paley--Zygmund, or Cauchy--Schwarz applied to its upper tail, yields
\[
             \Pr(Y_\ell\ge\mu_\ell/2)\ge
                    \frac{\mu_\ell^2}{4(\mu_\ell^2+\mu_\ell)}
                                  \ge1/5 .
\]
Hence
\[
       \mathbb E\bigl[Y_\ell\mathbf1_{\{Y_\ell\ge t/(2W)\}}\bigr]
                                     \ge w(\ell)/(10W).            \tag{3}
\]
For each realized sample keep only original rich lines with \(Y_\ell\ge s=t/(2W)\ge2\). The standard Szemerédi--Trotter planar incidence theorem gives, for any collection of lines each containing at least \(s\ge2\) points of a finite \(n'\)-point stock, total incidences \(O((n')^2/s^2+n')\). To see this form directly, write the usual estimate \(I=O((n')^{2/3}m^{2/3}+n'+m)\) and \(m\le I/s\), absorbing the last term for \(s\) above a fixed constant and rearranging; for bounded \(s\ge2\), elementary pair counting gives \(I=O((n')^2)\). This is the classical theorem on unweighted distinct directions; no weighted incidence theorem is invoked without proof.

Sum (3) and take expectations of the standard incidence bound:
\[
 \frac1{10W}\sum_{\ell:w(\ell)\ge t} w(\ell)
    \lesssim \frac{\mathbb E(n')^2}{(t/(2W))^2}+\mathbb E n'
    \lesssim N^2/t^2+N/W .
\]
This proves (2), including arbitrary repeated-ray multiplicities.

On each rich origin plane take the ordinary planar disk strong net at threshold \(t\) on its entire original label set. A restriction of a three-dimensional open ball to a plane is an open disk or empty: project the center orthogonally and subtract squared normal distance from the squared radius. The ordinary disk net is linear in inverse mass fraction (equivalently lift the plane parabolically to three-dimensional halfspaces). Our union of plane nets therefore has size at most
\[
 \boxed{\displaystyle
     O\left(N/t+W N^2/t^3\right),\qquad t\ge4W.}                    \tag{4}
\]
In particular it is \(O(N/t)\) when \(t^2\ge WN\). All planar restrictions of smaller mass are irrelevant. We have not paid a separate net for all \(O(n^2)\) direction lines: (2) counts their rich incidence mass.

## 3. One-level and hierarchical consequences

For the grouped radial stock, combine (1) with window nets at \(k/8\), the common origin-plane net at \(k/8\), and exceptional-group ordinary-ball nets at \(k/8\). A qualifying original trace must have at least \(k/8\) hits in one covering component because there are at most eight; overlaps only increase the covering sum. Consequently, when \(k\ge32W\),
\[
 \tau_k(P)\le C R[1+\ln\ln(4R)]
             +C\left(N/k+W N^2/k^3\right)
             +\frac Ck\sum_{M_j\ge k/8}M_j\ln(2+M_j/k).           \tag{5}
\]
If also \(k^2\ge64WN\), the extra plane term is linear. No assumptions on collinearities of the direction points occur.

For the independent-frame hierarchy, every active internal node contributes at most five terminal pieces (four windows and one origin-plane restriction) and recurses on at most three exceptional children. Cover pieces can overlap, but their recursive union contains the original trace and every piece is a subset of it. Thus the same threshold-budget argument works with \(p=5,q=3\), provided each node threshold \(t_v\) satisfies \(t_v\ge4W_v\), \(t_v^2\ge W_v n_v\), where \(n_v\) and \(W_v\) are that node's number of labels and maximum ray multiplicity in its own local frame. Its terminal plane cost is then linear in \(n_v/t_v\), in addition to the usual moving-window cost.

For example fix \(1/2<a<b<1\), put \(k\in[N^a,N^b]\), assume all node ray multiplicities are at most a fixed power of \(\ln N\), and maximum depth \(H\le(1-\varepsilon)\ln\ln N/\ln3\). The earlier depth allocation has its smallest threshold at least \(k/(C3^H)\), so both node inequalities hold uniformly for sufficiently large \(N\) since \(n_v\le N\). The earlier \(3^H\) hierarchy bound follows, now **without directional general position**. If terminal stocks have size at most \(N^a\operatorname{polylog}N\), this gives uniformly \(o(R\ln N)\) on the complete high polynomial window. This also excludes full all-threshold hardness on any bigger window containing this high subwindow, for the same restricted hierarchy model.

## 4. Shared uniform sampling across plane and window lists

There is an additional saving when a uniform internal threshold \(t\) suffices. Use an independent Bernoulli sample of original labels at rate
\[
                        p_0=\min(1,A/t),\qquad
                     A=C_0\ln(2+H\ln(2N)).
\]
Assume \(p_0<1\); otherwise choose every label. Suppose all internal nodes meet \(t\ge4W_v\), \(t^2\ge W_v n_v\). By (2), the list of rich origin planes of each node has total **label incidence mass** \(O(n_v)\). Across the tree this is \(O(NH)\), since each level partitions a subset of the original labels. The moving-window reduction on the internal node lists has total prefix-list label incidence \(O(NH\ln(2N))\). No label occurrence bound across plane lists is needed beyond this total, because the sampling rate is uniform.

For window lists use the lifetime-record repair from the shared-window theorem: each conflict of size at least \(t/4\) has probability comparison against half-rate at most eight times \(\exp(-p_0 c/2)\). Expected repair is \(O(e^{-A/16}p_0)\) times the total prefix-list incidence mass.

For every rich origin-plane list (length \(n\ge t\)), lift its actual disk traces to three-dimensional halfspaces and generic-perturb the finite coordinates preserving those traces, exactly as in the earlier joint 3D theorem. If fewer than four labels of this list are sampled, buy a whole-list linear halfspace net at threshold \(t\); its expected cost is \(O((n/t)e^{-p_0 n/8})\) by the elementary lower-tail Chernoff bound for \(p_0 n\ge A\ge8\). Otherwise consider the sampled convex hull facets and their exterior conflict lists. A missed halfspace with at least \(t\) hits has at least \(t/3\) hits in one facet conflict list, by the normal cone and conic Carathéodory in dimension three. For each such potential oriented triple, its event of included vertices and no exterior sample has probability ratio at \(p_0\) versus \(p_0/2\) at most \(8e^{-p_0 c/2}\). Include both oriented triples as pseudo-facets when the sample size is exactly three; then precisely this event defines every potential record, and the number of records is still \(O(s+1)\) for a three-dimensional simplicial hull with \(s\) sampled sites. Repair each realized conflict with \(c\ge t/3\) by an ordinary 3D halfspace net at threshold \(t/3\). The same probability comparison as before bounds the expected repair by \(O(e^{-A/12}p_0 n)\); the extra whole-list rare-event contribution is at most \(O((n/t)e^{-A/8})\). We did not force deterministic seeds on every plane, which would sum unnecessary costs across many plane lists.

Summing these two types of repair costs with their incidence masses, and choosing the large absolute \(C_0\), gives expected total \(O(p_0N)\), including the common original sample. The repair always hits every qualifying window and origin-plane disk trace. Thus one common net of size
\[
                              O((N/t)A)                            \tag{6}
\]
suffices simultaneously for all of these overlapping lists at uniform threshold \(t\).

For example, suppose the maximum number of active internal nodes under child bound three is \(U\), and the maximum potential active terminal mass is at most \(k/2\) labels. Take \(t=k/(10U)\). There are at most \(5U\) terminal window-or-plane pieces in any actual recursive cover, so at least one reaches \(t\) for each heavy ball (otherwise their union together with all terminal leaves has fewer than \(k\) hits). If the node inequalities for \(t\) hold, (6) gives
\[
                          \tau_k(P)\le C R U\ln(2+H\ln(2N)).       \tag{7}
\]
On the previous near-constant-mass spine construction \(U\le H=(\ln N)^{3/4}\), and its active terminal fraction is below the required \(k/2\) budget on the whole window. For every fixed high polynomial window \(1/2<a<b<1\) and polylogarithmically bounded node ray multiplicities, (7) is \(o(R\ln N)\) uniformly. Thus the earlier deep-spine shared-budget obstruction extends to nongeneric directions and repeated rays in this regime. Its corresponding C3 storage lower bound on that high window is again of order at least \((\ln N)^{1/4}/\ln\ln N\).

These remain hierarchy-model statements. In particular \(t^2\ge W_v n_v\) is important; the argument does not assert a linear common origin-plane net at arbitrarily small thresholds on an arbitrary radial stock. The hierarchy is not assumed for unrestricted free spatial inputs.

## 5. Exact independent controls

The weighted-incidence replay first takes three small weighted planar grids of distinct directions with maximum weights 2 or 3, thresholds \(t=4W\), and enumerates every line determined by the directions. It enumerates all positive-probability masks under the independent direction sampling \(w_i/W\) with integer likelihood numerators, and checks the exact sample first and second moments, the expected rich sampled incidence sum and the individual inequality (3). The banks have respectively 75, 136 and 131 distinct lines, 3, 7 and 3 rich lines, and enumerate 64, 64 and 256 masks. These are controls of weighted sampling and the rich-line mass accounting, not a replacement for the classical Szemerédi--Trotter bound in the proof.

A separate actual geometric radial bank has 60 physical sites in 10 grouped bands, many repeated ray directions and many collinear direction points. It generates 290 physical balls. On every ball it verifies the literal signed powers, computes the actual low row set and its plane, and checks the exact normal projection disk-power identity on every site of that plane. It independently assembles the top-only subset windows, exceptional-group subtraces, and plane-restricted true hits; their union agrees label by label with the original real free-ball trace. There are 7,600 low-label rank/plane memberships across the tests, up to 30 low labels in one test, 260 rank-two low planes, 8,380 exact disk-power comparisons, and 17,400 literal global power and union-sign checks each. This explicitly exercises the nongeneric case that cannot be handled by discarding just two low labels.

The shared-sample lifetime and facet reasoning is the analytic extension above, using the earlier independently verified prefix and joint-3D record mechanisms. No numerical lower bound is inferred from these finite geometries.
