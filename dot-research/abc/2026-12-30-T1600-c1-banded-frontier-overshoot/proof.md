# Log-overshoot bands for heterogeneous antichain hierarchies

This is another actual all-ball scale profile for arbitrary unequal hierarchies satisfying the genuine fixed antichain partial-width hypothesis. Unlike the trimmed entropy-tail bound, it need not put all unusually small frontier children into one generic bad stock. It localizes those leaves into bands based on the mass of their parent, then assigns threshold shares using the actual band densities. The result gives a mass-square-entropy bound up to a doubly logarithmic factor, complementary to the trimmed tail bound.

## 1. Frontier, log overshoot, and antichains of band roots

Use the same arbitrary hierarchy of $N$ distinct actual labels in three-dimensional space, with every antichain cut partially met by at most $p$ nodes for any ordinary open ball. Here $p\ge1$ is a fixed integer. For integer $r>2p$ put $t=r/(2p)>1$. On every root-to-leaf path there is exactly one crossing edge $e=(v,c)$ with $w=S_c<t\le S_v=S$. The crossing children partition the leaves. Assign all leaves of such a child the overshoot
\[
                       z=\log_2(S/t)\ge0.
\]
This is a log of the **parent** mass relative to the threshold scale, not the possibly very small child mass.

Take bands indexed by $j=0,1,\ldots$, with $b_j=2^j$, $a_0=0$, and $a_j=2^{j-1}$ for $j\ge1$. A leaf is in band $P_j$ when its crossing-edge overshoot satisfies $a_j\le z<b_j$. Only $m=O(1+\ln\ln(2+N))$ bands are possible, since $S/t\le N$. Let $p_j=|P_j|/N$, so the $p_j$ sum to one.

For each band take the maximal-by-ancestry hierarchy nodes whose mass lies in the interval $[t2^{a_j},t2^{b_j})$. All these nodes are pairwise incomparable. Every parent of a crossing edge assigned to this band is contained in one of the band's maximal nodes, so these nodes cover $P_j$. Nodes with no band leaves can be omitted. Call the remaining maximal nodes band roots. Their mass upper bound is $t2^{b_j}$ and their number at most $N/(t2^{a_j})$. Choose one actual representative from each band root. The total number of such representatives over all bands is
\[
 \frac Nt\sum_j2^{-a_j}=O_p(N/r),
\]
because the series has bounded sum (after terms 1 and $1/2$ its exponents double). This cost does not depend on the number of leaves below small crossing children.

A band-root family need not itself cover every leaf, but because it is an antichain it can be extended to a cut by adding the singleton leaves outside it. Therefore the fixed partial-width condition bounds the number of partially met band roots by $p$, separately for each band. No assumption about width of multiple different bands simultaneously is made.

## 2. Threshold allocation and weighted bound

Choose positive shares $\beta_j$ for the finitely many bands with $\sum_j\beta_j=1$. Consider any band root $v$ and its actual leaf subset $P_j\cap v$. Use an ordinary-ball strong net on this subset at the absolute threshold $k_j=\lceil\beta_j r/p\rceil$ (an empty set suffices if this stock is smaller than $k_j$). If an actual ball of mass at least $r$ avoids every band-root representative, it has no full band root. At least one band contains at least $\beta_j r$ of its hits, since the $P_j$ partition the labels. In that band the ball hits leaves in at most $p$ partial band roots. Some one root's subset $P_j\cap v$ consequently contains at least $\lceil\beta_j r/p\rceil$ actual hits. Its local true ball net then hits the ball. This argument keeps positive and negative actual memberships, and does not equate a partial child with its representative.

Summing the local net bounds over the disjoint band-root subsets gives, using original threshold $r$ and $\lceil\beta_j r/p\rceil\ge\beta_j r/p$,
\[
 \tau_r(P)\le C_p R\left[
       1+\sum_j \frac{p_j}{\beta_j}
                       \ln\left(2+\frac{2^{b_j}}{\beta_j}\right)\right],
                   \quad R=N/r. \tag{1}
\]
The factor $2^{b_j}/\beta_j$ follows because every root stock is at most $t2^{b_j}$, while the share threshold is at least $\beta_j r/p=2\beta_j t$. This estimate is valid even for shares smaller than $1/r$, due to the integer ceiling. If a band has zero mass, its local cost is zero.

Let $Z_*=\sum_j\sqrt{p_j b_j}>0$. Choose
\[
 \beta_j=\frac12\frac{2^{-b_j}}{\sum_\ell2^{-b_\ell}}
                +\frac12\frac{\sqrt{p_j b_j}}{Z_*}.
\]
The first component gives $\ln(1/\beta_j)=O(b_j)$ since the series $\sum_j2^{-b_j}$ has bounded sum. The second component gives
\[
 \sum_{p_j>0}\frac{p_jb_j}{\beta_j}
                  \le 2 Z_* \sum_j\sqrt{p_jb_j}=2Z_*^2.
\]
Consequently the profile sharpens to
\[
 \boxed{\quad \tau_r(P)\le C_p R
                      \left[1+\left(\sum_j\sqrt{p_j b_j}\right)^2\right].\quad}
                       \tag{2}
\]
For exact rational weights the square roots in the threshold allocation may be rounded up to dyadic powers within factor two and their sum used in the second denominator, changing the constants only by a fixed factor.

Since $b_j\le2(1+z)$ for every assigned leaf, $\sum p_jb_j\le2(1+\mathbb Ez)$. Cauchy-Schwarz also yields
\[
 \tau_r(P)\le O_p\big(R m_r(1+\mathbb Ez)\big), \tag{3}
\]
where $m_r$ is the number of occupied bands, at most $O(1+\ln\ln(2+N))$. The exact squared-root sum in (2) can be substantially smaller than (3) when high bands have little mass. This is not the entropy-tail bound with its generic $\ln R$ term on a combined bad stock.

## 3. Integrated band moments

For each band put $I_j=\sum_{r>2p} p_j(r)/r$ for the actual discrete thresholds $r\le N$. The cumulative profile has the explicit sharper bound
\[
 \frac1N\sum_{r=1}^N\tau_r(P)
   \le C_p\left[1+\ln N+
               \left(\sum_j\sqrt{b_j I_j}\right)^2\right]. \tag{4}
\]
Indeed expanding the square from (2), and applying Cauchy-Schwarz in the discrete measure of weights $1/r$, bounds each cross term by $\sqrt{b_jb_k I_j I_k}$. The initial thresholds $r\le2p$ simply use all labels.

For a more compact estimate, sum $\sum_j p_jb_j\le2(1+\mathbb Ez)$ over thresholds with weights $1/r$. The overshoot average decomposes by crossing edges exactly:
\[
 \sum_{r>2p}\frac{\mathbb E z_r}{r}
   = \frac1N\sum_{e=(v,c)} w
       \sum_{\substack{r>2p w\\r\le2p S,\ r\le N}}
             \frac1r\log_2\frac{2pS}{r}.
\]
For each edge the inner nonnegative function decreases with $r$ up to $2pS$. Since its lower endpoint is integer, the sum is at most its integral from $2pw$ to $2pS$, namely $(2\ln2)^{-1}\ln^2(S/w)$. Therefore, with the earlier mass-square moment $M_2=N^{-1}\sum_e w\ln^2(S/w)$,
\[
 \sum_j b_j I_j\le O(\ln(2+N)+M_2).
\]
Combining this with Cauchy-Schwarz in (4), with at most $m=O(1+\ln\ln(2+N))$ possible bands, proves
\[
 \boxed{\quad
 \frac1N\sum_{r=1}^N\tau_r(P)
  \le O_p\big((1+\ln\ln(2+N))(\ln(2+N)+M_2)\big).
                    \quad} \tag{5}
\]
The finer formula (4) automatically pays fewer occupied bands or less cross-band mass. Use the minimum of this result and the earlier trimmed tail estimate $O_p(\ln(2+N)(1+\sqrt{M_2}))$; neither always dominates the other. For example (5) can be much stronger when $M_2$ is only slightly above order $\ln N$, while the trimmed result still proves non-full-log behavior when $M_2=o((\ln N)^2)$ without the extra doubly logarithmic factor.

For any antichain-width class with a uniform value of these integral upper bounds smaller than $(\ln N)^2$, the existing C3 integral comparison gives a divergent number of stored samples needed against the free pointwise optimum on a fixed polynomial window. As always this is a statement under the explicit hierarchical width restriction. It handles all actual ball traces on that class, unlike the earlier Shannon budget for designated complete-child witnesses alone.

The independent replay checks exact crossing-edge partition, band-root antichains, mass/representative bounds, dyadic square-root share allocation, true local subset nets, every actual heavy ball, and the discrete band harmonic identities on complete physical ball-trace stocks. A finite comb controls the worst imbalance, and a singleton-root exception plus balanced remainder controls low-mass extreme ratios.
