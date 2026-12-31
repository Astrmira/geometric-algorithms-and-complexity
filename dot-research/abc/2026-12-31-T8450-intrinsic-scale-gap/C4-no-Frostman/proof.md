# Scale accumulation defeats the maximum occupancy spectrum without a mass-decay bound

**Theorem (counterexample).** There exists a fixed nonatomic probability measure \(\mu\) on the circle, in fact absolutely continuous with respect to arclength, and a sequence \(n_j\to\infty\), such that its saturated geometric scale spectrum \(S_\mu(n)=n+\sup_k F_k(n)\) from c4_geometric_occupancy_spectrum_final/proof.md obeys
\[
 S_\mu(n_j)\le n_j^{4/3+o(1)},
\]
but for \(n_j\) iid points from \(\mu\),
\[
 \Pr\{E(P_{n_j})\ge n_j^{5/3-o(1)}\}\to1,\qquad
 \mathbb E E(P_{n_j})\ge n_j^{5/3-o(1)} .
\]
Thus the universal supremum-of-single-scale saturated occupancy theorem **cannot** extend as an exponent equality to all nonatomic circle measures without a positive uniform mass-decay condition or a genuinely multiscale invariant. The counterexample is fixed in advance, not a sampling law that changes with n. Every lower witness is a real strict pair demand.

This does not contradict the proved Frostman theorem: the constructed measure violates every positive uniform Frostman mass bound. It has finite total mass and no atoms, but density spikes at arbitrarily extreme and separated scales.

## 1. Some useful elementary spectrum bounds

At any fixed bin width \(h=b^{-k}\), for a finite nonnegative submeasure \(\nu\) of mass bounded by a constant, put
\[
 A_\nu(h)=\sum_i\min(1,(n\nu(I_i))^3),\qquad
 F_\nu(h)=\sum_s\min\left(1,\sum_{i<j,\ i+j=s\bmod b^k}
 a_i^\nu a_j^\nu\right),
\quad a_i^\nu=\min(1,(n\nu(I_i))^3).
\]
Then \(A_\nu(h)\le n\nu(S^1)\) by \(\min(1,x^3)\le x\), while
\(F_\nu(h)\le\min(h^{-1},A_\nu(h)^2)\). If \(\nu\) has arclength density bounded by D,
\[
 A_\nu(h)\le n^3\sum_i\nu(I_i)^3
           \le C n^3 D^2 h^2 .
\]
Consequently \(F_\nu(h)\le \min(h^{-1}, C n^6 D^4 h^4)\le C' D^{4/5} n^{6/5}\), enlarging constants for D bounded below or the degenerate zero measure.

For a sum of three submeasures \(\nu_1+\nu_2+\nu_3\), saturation and the cube inequality give \(a_i\le9\sum_t a_i^{\nu_t}\). It follows by expanding pair products and saturating their sums that the total \(F\) is at most a constant times
\[
 \sum_t F_{\nu_t}(h)+\sum_{t<t'} A_{\nu_t}(h) A_{\nu_{t'}}(h).
 \tag{1}
\]
This deliberately overcounts cross-component sum collisions. Normalizing a bounded-total mixture downward only decreases its \(a_i\) and F, so we can use raw unnormalized component masses.

## 2. Recursive fixed measure construction

Take a unit-mass uniform-arclength base measure \(\lambda\). Choose positive stage weights \(w_j\) geometrically decreasing at least by factor four, with total \(\sum_jw_j<1\). Define the final probability law
\[
 \mu=\frac{\lambda+\sum_{j\ge1} w_j\nu_j}{1+\sum_{j\ge1}w_j}.
 \tag{2}
\]
Each \(\nu_j\) will be a finite union of tiny intervals with constant densities. Thus \(\mu\) is absolutely continuous (countable sum of integrable densities); its denominator \(M_*=1+\sum w_j\) lies in \([1,2]\).

For clarity choose in advance pairwise disjoint short outer stage arcs \(J_j\) tending toward one point in a small circle sector, for example intervals \((2^{-j-3},2^{-j-3}+2^{-j-4})\) in turns. The contributions of the uniform base can overlap all of them; lower bounds use only labeled stage-j observations.

Proceed recursively. At stage j the earlier stage densities are finite sums of bounded interval densities, so their raw aggregate with the base has some finite bound \(D_j\). The weight \(w_j>0\) is already fixed. Choose an integer \(n_j\) arbitrarily large, strictly increasing, such that
\[
 w_j\ge n_j^{-1/j},\qquad D_j\le n_j^{1/j},
\]
and all forthcoming size roundings are harmless. Let
\[
 m_j=\lfloor n_j^{1/3}\rfloor,\qquad
 r_j=\left\lfloor\frac{n_j w_j}{8m_j}\right\rfloor .
\]
For large j these satisfy \(m_j=n_j^{1/3+o(1)}\),
\(r_j=n_j^{2/3-o(1)}\) and \(r_j\gg m_j\). In the stage arc choose \(m_j\) group anchors at evenly spaced positions \(c_1,\ldots,c_{m_j}\), with gaps \(\Delta_j>0\). Each group has \(r_j\) microintervals of equal raw mass \(w_j/(m_jr_j)\). Fix its support lengths \(s_i\) recursively as follows.

First choose \(s_1<\min(\Delta_j/100,n_j^{-j})\) so small that \(C n_j^3 D_j^2 s_1^2\le1\) for the old-density activity bound in section 1. For a group of length \(s_i\) at anchor \(c_i\), place its core positions at scaled integers
\[
 \beta_\ell=M_r \ell+\ell^2,\quad \ell=0,\ldots,r_j-1,
 \qquad M_r=4r_j^2.
\]
All distinct-index unordered pair sums of these integers are distinct: if the linear sums \(\ell+\ell'\) differ, the \(M_r\) term dominates the possible differences of the quadratic sums (each at most \(2r_j^2\)); if they are equal, equality of sum of squares determines the product and hence the unordered pair. Scale these anchors to positions in the first half of the support arc \([c_i,c_i+s_i]\), with spacing unit \(s_i/(2L_r)\) for fixed integer \(L_r>\max_\ell\beta_\ell\). Put a small interval starting at each such anchor, of common width \(\delta_i=s_i/(100L_r)\); distinct microinterval pair-sum intervals are disjoint since their widths \(2\delta_i\) are smaller than the integer-scale sum separations. They all lie within \([2c_i,2c_i+2s_i]\), and these group-sum neighborhoods are disjoint for different i due to anchor separation and \(s_i<\Delta_j/100\). Each microinterval carries uniform arclength density of its announced mass.

After this group's density has been set, let \(D_{j,i}\) be a finite bound on the raw sum of the first i group densities of this stage. Choose a **fade scale** \(f_i\in(0,s_i/10)\) so small that
\(C n_j^3 D_{j,i}^2 f_i^2\le1\), using their at-most-unit total mass and the activity bound of section 1. Choose the next support length
\(s_{i+1}<f_i/10\).
All \(s_i\) are therefore small enough for their disjoint group geometry, and form the strictly interleaved sequence
\[
 s_1>f_1>s_2>f_2>\cdots>s_{m_j}>f_{m_j}>0.
\]
This completes stage j as a finite bounded-density measure of raw mass \(w_j\); divide by \(w_j\) to define \(\nu_j\).

After choosing stage j set \(w_{j+1}\le\min(w_j/4,n_j^{-30})\), strictly positive, so the total future mass after j is at most \(2n_j^{-30}\). Continue forever. All choices are finite at each step and define the single probability law (2) independently of actual samples. Positive \(\delta_i\) ensure no atoms.

## 3. Hidden cross-scale demands: true palette lower

Poissonize at mean \(n_j/2\) under (2), and use the independent mixture labels to retain only stage-j observations (ignoring all other sample points strengthens the needed palette lower by monotonicity). The Poisson counts of those observations in its distinct microintervals are independent with mean
\[
 \lambda_j=\frac{n_j w_j}{2 M_* m_j r_j},
\]
bounded above and below by positive constants (approximately 4 divided by \(M_*\), with bounded rounding factors). Thus each microinterval has exactly three stage observations with probability bounded below by a constant, independently across intervals. Call it active if so.

For each group, with probability at least \(1-e^{-c r_j}\) it has \(\Omega(r_j)\) active intervals, by binomial Chernoff. As \(r_j\gg\log m_j\), a union bound gives that property in every group with probability tending to one. For each active microinterval choose the middle observation of its three; its immediate cyclic neighbors in the stage substock lie inside that microinterval, so its angular Voronoi interval is contained in it. Any pair of these middle observations from distinct active microintervals is nonadjacent. The exact circle pair criterion forces its doubled physical shape axis into the corresponding microinterval sum interval. For all distinct-index pairs within one group these intervals are disjoint by the integer Sidon construction, and across groups they are disjoint by the separated doubled anchors. Thus a shape can cover at most one of this collection of demands. There are at least
\[
 c m_j r_j^2=n_j^{5/3-o(1)}
\]
such actual requests. Hence this many shapes are needed by the stage-j substock, by the full Poisson mixture, and by the fixed iid \(n_j\) stock on the event that total Poisson count \(\le n_j\) in the iid-sequence coupling (probability tending to one). The mean lower follows by nonnegativity.

This lower uses actual observations and actual elliptical interval directions, not formal point-core labels or a proxy union count.

## 4. Yet every single scale has small saturated occupancy

Fix stage j and sample-size parameter \(n=n_j\). Separate the raw mixture into old (uniform base and stages before j), current (stage j), and future. Normalize downward only at the end.

Old density is bounded by \(D_j\le n^{1/j}\), so from section 1
\[
 \sup_h F_{\rm old}(h)\le C D_j^{4/5} n^{6/5}
 =n^{6/5+o(1)}.
\]
Its active weight sum is always \(O(n)\). Future raw mass is at most \(2n^{-30}\), so its active weight sum is \(O(n^{-29})\) uniformly over scales, and its contributions and cross products are negligible.

At every bin width h, the current-stage active weight sum is at most \(C(m_j+r_j)\). To see this, the interleaved sequence of supports/fade scales partitions groups into three categories:
* all groups of width \(s_i\le h\) fit each in at most two bins, hence their entire combined support is contained in at most \(2m_j\) bins (each contributes saturated weight at most one, even if other groups share it);
* at most one transition group has \(f_i<h<s_i\); its total active weight is at most n times its total mass, namely \(n w_j/m_j=O(r_j)\);
* the remaining larger groups form a prefix of the ordered groups, say through i, with \(h\le f_i\). Their aggregate density and the definition of \(f_i\) give total active weight at most one. If no such group, this part is zero.

Outside the coarse-group support bins, use \(\min(1,(x+y)^3)\le4(\min(1,x^3)+\min(1,y^3))\) on the transition and fine-prefix masses. Endpoints exactly at a scale can be assigned to either adjacent valid category. Thus the asserted total bound holds. It follows that \(\sup_h F_{\rm cur}(h)\le C(m_j+r_j)^2=O(r_j^2)\le O(n^{4/3})\).

Finally the old/current cross products in (1) are bounded by \(C n m_j\): if \(h\ge s_1\), all current groups are small enough to lie each in at most two bins, so \(A_{\rm cur}\le2m_j\). If \(h<s_1\), the initial scale choice gives \(A_{\rm old}\le1\), and \(A_{\rm cur}\le n\). Therefore, uniformly across every bin width included in the spectrum,
\[
 F_\mu(h)\le C[n^{6/5+o(1)}+r_j^2+n m_j+n+o(1)]
          \le n^{4/3+o(1)}.
\]
Adding the baseline n and maximizing over k proves the announced spectrum gap.

## 5. Why a mass bound really matters

The construction creates long scale-separated stage-group chains. At a chosen geometric scale, most smaller groups behave as single active coarse cells; most larger groups have already faded. At most one group contributes its full fine-scale representation repertoire. But different groups' genuine pair-angle windows are disjoint in the circle, so the actual minimal shape palette must pay all their within-group costs at once.

The measure cannot satisfy any positive-exponent Frostman bound: the construction explicitly chooses \(s_1<n_j^{-j}\) at each stage. A group of mass \(\Theta(w_j/m_j)\ge n_j^{-1/3-o(1)}\) then sits inside an interval shorter than \(n_j^{-j}\), incompatible with \(\mu(I)\le C|I|^\sigma\) for any fixed \(\sigma>0\).

A further natural invariant would have to record additive demands born at many independent scales, not just the largest single-scale occupancy count. A precise chain-compressed multiscale packing conjecture is stated separately; it is not assumed here.