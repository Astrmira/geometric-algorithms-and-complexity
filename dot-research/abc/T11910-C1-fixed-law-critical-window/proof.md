# C1: one fixed variable-radius law supporting simultaneous sharp critical-window empirical profiles

This strengthens 206's dense/high-threshold fixed-law lower to **one fixed nonatomic zero-dimensional law with a growing critical window at deterministic sample prefixes**. The new ingredient is retaining the full sparse switch tables in the recursive support, letting iid occupancy itself supply the random retained set, and transferring a Poissonized sparse-table lower back to deterministic prefixes without conditioning losses. All geometry, exposing anchors and recursive isolation are from 206; the sparse combinatorial estimates are existing main Chapter 9. No new switch lemma is claimed beyond explicitly extracting its high-probability quantifier from the existing proof.

## 1. Statement

Let Σ contain a nonflat regular C² surface patch at c₀, let U be any open neighborhood bound for allowed centers in that patch, and let J be any open positive-radius interval. Use 206's oblique root data point near which to localize the data. Then there is one fixed nonatomic compactly supported Borel probability law μ with Hausdorff dimension zero, and deterministic increasing integers N_j→∞, such that for a single iid sample sequence from μ, almost surely the following holds uniformly over integer k satisfying
\[
                       \frac1j\ \le\ \frac{k}{\ln N_j}\ \le\ j :
\]
writing R=N_j/k,
\[
              \tau(P_{N_j},k;\Sigma\cap U,J)
                 =(1+o(1))N_j(1-e^{-\ln R/k}).                    \tag{1}
\]
In particular along those same prefixes the full sharp b=1 profile holds simultaneously on **every fixed compact positive critical k/ln R window**, as well as sequences taking k/ln R slowly to zero or infinity in the stated widening window. For thresholds below its lower endpoint, τ/N_j→1 by monotonicity, compatible with the profile. No all-threshold extension above the growing upper endpoint or uniformity at every intermediate sample size is claimed.

All balls are genuine actual round balls with allowed centers and radii; all selected labels come from the actual iid prefix. The law is independent of j, k and sample outcome. The same finite witness set at level j has at most \(R^{2+o(1)}\) distinct actual radii throughout this k-window, so the lower (1) is witnessed by finite polynomial-size palettes; exact minimal palette growth not proved.

## 2. High-probability sparse table quantifier from the source

We use main paper/geometric-transversals/chapters/09-switch.tex, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, lemma "Two switch estimates", especially the sparse part and its proof headings "Regularity of the retained set", "Simultaneity" and "Taking the leading term", "Choosing groups at the critical scale".

For any finite nonempty tangent list \(\mathcal S\subset(0,1)\), error ξ>0 and desired failure probability γ>0, there exist a sufficiently large radix m and sufficiently large d, \(n=m^d\), and one **deterministically chosen full n-label switch table**, with the following property. If \(P\subset[n]\) is obtained by independent retention with \(\rho=(\ln m)^3/m\), then with probability ≥1−γ:

- its retained size satisfies \(|\,|P|/(\rho n)-1\,|\le\epsilon_{\rm count}\), for any chosen positive \(\epsilon_{\rm count}\) (by taking d sufficiently large);
- simultaneously for every subset \(S\subset P\) and every \(s\in\mathcal S\), its maximum no-bad-label collectible gain \(F_S(a)\) satisfies the source inequality
\[
       \sum_{a\in S}F_S(a)
          \ge |P|\,\ln n\,\big[L_s(|S|/|P|)-\xi\big],
       \quad v(s)=1/\ln(1/s),\quad
              L_s(p)=p\,v(s)+(p-s)v(s)^2 .                         \tag{2}
\]
Here labels in S are good (omitted), P∖S are bad (selected), and labels outside P are empty. The gains count only good retained labels; avoiding all bad labels is compulsory.

The source's lemma states existence of a table and retained set, but its probability proof supplies arbitrarily small γ for the random-retention formulation just given. We spell out why, rather than infer it merely from existence. In its retained-set regularity paragraph, with fixed radix and block parameters, the bad-block fraction at most δρ fails with probability at most \(4/(\delta\rho^2 M_0)\), where \(M_0=m^L\). The printed proof chooses L making this bound ≤1/4. For a prescribed γ simply choose L larger so it is ≤γ/3; this is allowed at that stage, after the lower bound on L for expected gain and before selecting u,W and d. The estimates coupling block inputs and controlling exceptional blocks continue to hold for such larger L (choose u smaller and W larger as the proof prescribes). In the simultaneity paragraph, the Azuma failure after union over all S and clipped starting score guesses tends to zero as d→∞ with earlier parameters fixed: its exponential term in nd dominates \((md+2)^n\), since ln(md+2)=o(d). That estimate is uniform in the fixed retained set, then averaged over random P. Choose d large to make this second failure probability ≤γ/3 and to make the ordinary retained count deviation fail with probability ≤γ/3 as well. The choice of finite tangent list and ξ was already accommodated by the proof's uniform constants. Thus under joint randomness of the source table moves and the independent Bernoulli P, simultaneous success has probability ≥1−γ. Averaging over table moves gives at least one deterministic table whose probability of success over the fresh independent P alone is ≥1−γ, as claimed. One may increase d arbitrarily after the other choices. Likewise m can be taken arbitrarily large so that ρ→0 with any prescribed required accuracy. We do not assume the same table works for every possible retained set, which is not what the source proves.

The important consequence on a successful retained table, also from the source critical proof, is this. If \(|S|/|P|=p\ge s\), there is a query avoiding all labels in P∖S and containing at least
\[
                           (v(s)-2\xi/s)\ln n
\]
good retained labels, whenever the threshold is positive. Indeed if every start had smaller collectible score on S, summing their gains is strictly smaller than \(p|P|(v(s)-2\xi/s)\ln n\), while (2) exceeds this by
\[
          |P|\ln n\,\big[(p-s)v(s)^2+(2p/s-1)\xi\big]
                                      \ge \xi |P|\ln n .
\]
This contradiction requires only one successful parent's bank in b=1, not shared starts across groups.

## 3. Deterministic full sparse-table recursion

Construct the same geometric exposure tree as in 206, but at level j use the **full** n_j-label table from §2, not a particular retained set. Every label of the full table is an actual distinct cylinder site and has its own strict actual exposing center by 206 §2. No label is discarded when building the support. Every local bank is realized near its inherited oblique data-anchor pair, with actual radii in J and actual modified centers inside U. Retention will arise later from the iid sample, not from geometry.

As in 206, if there are \(P_{j-1}\) parent labels at level j−1, choose the same full abstract table for all parents at this level (geometric constants and scales may differ). Inherit global strict nearest-center exposure, disjoint compact child neighborhoods and isolation from the other parents' entire cells. All previously recorded strict witness comparisons are preserved on every descendant cell. Put
\[
                         P_j=P_{j-1} n_j,\qquad P_0=1 .
\]
Every level-j cell is assigned mass 1/P_j by choosing each branch uniformly. As before, diameters can be arbitrarily small, e.g. \(P_j^{-j}\), giving a compact support of Hausdorff dimension zero and nonatomic law. For every parent's actual finite table query, its exact finite subset of level-j cells is wholly contained in the true query ball, all other support cells excluded, with positive strict margins. Such a query admits the exact switch trace for **every possible subset of the cell labels**, because the geometry implements the full incidence table before sampling.

At stage j (take j≥2) choose the radix m_j so large that \(\rho_j=(\ln m_j)^3/m_j≤j^{-4}\), and let \(\lambda_j=-\ln(1-\rho_j)\) (mean Poisson cell count needed for occupancy probability exactly ρ_j). Define a small mesh spacing ζ_j≤j^{-3} and take a finite ζ_j-mesh of positive c in \([1/(2j),2j]\), including its endpoints. For each mesh c choose tangent
\[
                              s_c=\exp[-1/(c+2\zeta_j)],
\]
so \(v(s_c)=c+2\zeta_j\). This is a finite list in (0,1) for stage j. Choose ξ_j>0 with \(2\xi_j/\min_c s_c≤\zeta_j/2\). Then every successful occupied parent table with omitted occupied fraction at least \(s_c\) yields a missed trace of ≥\((c+3\zeta_j/2)\ln n_j\) occupied cells. There is no restriction on how small ξ_j may need to be.

Choose the deterministic table in §2 with this list, error ξ_j, count accuracy \(\epsilon_{\rm count,j}≤j^{-4}\), and failure probability at most \(2^{-j}/(j P_{j-1})\). Increase its d so rapidly (after allowed choices of m,L,W etc) that all the conditions below are met. In particular require \(\ln P_{j-1}+|\ln\lambda_j|=o(\ln n_j)\) at a rate sufficiently fast relative to ζ_j/j; require N_j increasing as specified next. These conditions are compatible because d can be arbitrarily large after all previous parameters and the finite list.

## 4. Poisson occupancy provides the retained sparse sets on one fixed law

Set \(L_j=\lambda_j P_j\) (here L_j is an expected **sample count**, not the block length in the source or any geometric dimension). Put \(\eta_j=j^{-4}\), and define deterministic observation size
\[
                             N_j=\lfloor(1-\eta_j)L_j\rfloor .
\]
Choose d_j so large that N_j increases and
\[
   \left|\frac{\ln N_j}{\ln n_j}-1\right|\le\frac{\zeta_j}{8j},
        \qquad 1/\ln n_j\le \zeta_j/2 .
                                                                    \tag{3}
\]
This is possible by \(\ln N_j=\ln n_j+\ln P_{j-1}+\ln\lambda_j+O(\eta_j+1/L_j)\). Also arrange \(L_j\) huge relative to \(\eta_j^{-2}j\) so the following Poisson deviation failure probabilities are summable.

Draw one infinite iid sequence from μ, and on an auxiliary probability space let \(M_j\) be a Poisson random count of mean L_j, independent of that sequence. Consider the Poissonized prefix of length M_j. Standard Poisson splitting across the P_j disjoint level-j cells of equal mass \(1/P_j\) says their counts are independent Poisson random variables of mean \(\lambda_j\). For clarity, the product formula follows from the conditional multinomial law given M_j=m and the factor \(e^{-L_j}L_j^m/m!\): for each finite vector of cell counts c_u with sum m their unconditional probability factors as \(\prod_u e^{-\lambda_j}\lambda_j^{c_u}/c_u!\). Therefore the occupancy indicators of the child cells are independent Bernoulli ρ_j exactly, since \(1-e^{-\lambda_j}=\rho_j\). Within each parent's full n_j-label table, its occupied cells are exactly a random Bernoulli retained set of the law required in §2. Extra sample multiplicities within a cell do not change its table label or incidence.

For each parent its deterministic table succeeds with the high probability specified in §3. A union bound over P_{j-1} parents gives failure probability at most \(2^{-j}/j\); no additional independence between stages is needed. On the same event every parent has occupied count \((1+O(j^{-4}))\rho_j n_j\), hence total occupied-cell count \((1+O(j^{-4}))\rho_j P_j\). The ordinary Poisson tail estimate also gives except on a summable probability event
\[
                        N_j\le M_j\le\lceil(1+\eta_j)L_j\rceil .
                                                                    \tag{4}
\]
Indeed the deviations from mean are order η_j L_j and Chernoff bounds exponential in η_j² L_j. The rounding of N_j is no issue by taking L_j huge. By Borel–Cantelli on the joint iid-and-auxiliary probability space, all stage-success and (4) statements hold for every sufficiently large j. No independence between different j's is required.

## 5. Simultaneous critical lower on the Poisson prefix

Fix a successful j and one mesh c. Let \(k(c)=\lceil c\ln N_j\rceil\), deterministic independently of the Poisson sample. Equations (3) and the mesh c≤2j imply
\[
                       k(c)\le(c+\zeta_j)\ln n_j .
\]
Consider any subset of actual labels of the Poisson prefix that hits all k(c)-heavy balls from the full level-j witness bank. In a particular parent, mark an occupied child label as selected if **any** sampled point in its cell was chosen; unoccupied cells are empty, and unselected occupied cells are S. If \(|S|/|P|\ge s_c\), the source estimate (2) as above supplies an actual local switch query avoiding all selected occupied labels and containing \((c+3\zeta_j/2)\ln n_j\ge k(c)\) occupied cells. Since every such cell has at least one actual sampled point, the true query ball is k(c)-heavy. It excludes the other parents' support and every selected cell of this parent by the strict exposure-tree incidence. This would be a missed ball. Hence in every parent the net selected **more than** \((1-s_c)|P|\) distinct occupied cells. Multiple chosen sample labels in one cell do not help to hit another table label; they only increase the net's actual cost. Summing parents gives an actual size lower
\[
             \tau(P_{M_j},k(c);\text{level-}j\text{ witness balls})
                              \ge (1-s_c)(1-O(j^{-4}))\rho_j P_j.
                                                                    \tag{5}
\]
This holds simultaneously for every mesh c because each successful table's sparse estimate was simultaneous over its tangent list and every S. Query balls in the witness set all have true centers on Σ∩U and true radii in J. Equation (5) does not rely on sample multiplicities being exactly one; it counts occupied cells, whose fraction of all samples tends to one since \(\rho_j/\lambda_j=1-O(\rho_j)\).

## 6. Transfer to the deterministic iid prefixes, without a rare conditioning event

On (4), an arbitrary k-heavy net for the **same level-j witness family** on deterministic prefix N_j becomes a k-heavy net for that family on the larger Poisson prefix M_j simply by adding **all** of the extra \(M_j-N_j\) sample labels. Any ball containing an extra label is already hit; a ball containing none of those extras and ≥k labels in the larger prefix has the same ≥k labels in the smaller prefix. This argument uses the **same absolute threshold k**, not k plus the entire number of extra samples. Thus
\[
        \tau(P_{N_j},k(c);\text{bank})
              \ge \tau(P_{M_j},k(c);\text{bank})-(M_j-N_j).
\]
By (4), the extra count is only O(η_j N_j). Combining with (5) and
\(\rho_j P_j/N_j=(1+O(\rho_j+\eta_j+1/L_j))\)
gives the normalized deterministic-prefix bound
\[
         \tau(P_{N_j},k(c);\Sigma\cap U,J)/N_j
                          \ge 1-s_c-O(j^{-4}).                     \tag{6}
\]
The constants here are absolute at this stage; all group success/count margins were chosen accordingly. This avoids conditioning the Poisson occupancy model on exact sample size (which could have lost a factor of order \(\sqrt{N_j}\) in failure probabilities).

Although the proof used an auxiliary Poisson schedule, the conclusion (6) is a measurable statement about the deterministic iid prefixes, their actual points and finite witness families only. Since it holds eventually almost surely in the product of the iid and auxiliary spaces, its marginal iid probability is also one (the event does not depend on the auxiliary coordinates). Thus the law and the sample schedule are genuinely fixed before sampling, and only one iid sequence is used.

## 7. Widening-window uniformity, sharp upper, and finite palette

For any c in [1/(2j),2j], the function \(f(c)=1-\exp(-1/c)\) has derivative magnitude \(e^{-1/c}/c²\), bounded by \(4/e²<1\) on the whole positive axis. Thus \(1-s_c=f(c+2\zeta_j)\ge f(c)-O(\zeta_j)\). Equation (6) gives \(\tau/N_j\ge f(c)-O(j^{-3})\) simultaneously at all mesh c. For any required integer k with k/ln N_j in [1/j,j], choose a mesh c′ at or just above k/ln N_j (distance≤ζ_j), so k(c′)≥k. A k-net must hit at least the ranges required of a k(c′)-net, hence τ(k)≥τ(k(c′)). Lipschitzness of f then gives the same lower uniformly at all those integer k. The additive error O(j^-3) is relative o(1), since the minimum f for c≤j is Θ(1/j). By increasing N_j further if needed, the distinction between k/ln N_j and k/ln R is negligible relative to this accuracy uniformly in the window:
\[
     \ln R=\ln N_j-\ln k,\quad
      \frac{\ln k}{\ln N_j}\le\frac{\ln(j\ln N_j+1)}{\ln N_j}
                          \longrightarrow0
\]
as rapidly as required (e.g. ensure the resulting c difference is o(j^-3)). Thus the lower in (1) follows. The ordinary unrestricted 3D sharp profile upper from main thm:profile is uniform along these sequences with R→∞, so it bounds the constrained family from above with the same \(N_j f(k/\ln R)\). This establishes actual equality to leading relative error on the widening window. For k below its lower endpoint, monotonicity and the near-one lower at that endpoint give τ/N_j→1, while the target expression is also 1+o(1) uniformly there.

Each level-j parent full table has at most \(n_j^2\) start/output witness queries (one table, b=1). Across P_{j-1} parents the number of distinct true radii used by all those witness balls is thus at most \(P_{j-1} n_j^2\), independent of c and sample outcome. The imposed logarithmic scale separation ensures \(\ln(P_{j-1} n_j^2)\le(2+o(1))\ln R\) uniformly in the k-window. The lower proof used only these finite witness balls, so the deterministic same palette suffices for simultaneous profiles; the unrestricted upper still applies. The actual allowed interval J contains all these radii, by the recursive local construction of 206.

As corollaries, on every fixed compact positive critical k/ln R window the entire sharp fraction profile occurs along this deterministic sample subsequence from **one law**, and even at k/ln N_j∼j the coefficient in \(\tau/(R\ln R)\) approaches one. Thus the sparse construction subsumes 206's high-threshold leading lower at some sequences, but 206's dense argument remains an independently simpler method. The support still has Hausdorff dimension zero and is nonatomic, by the same closed-cell construction. This is not a fixed-law all-prefix or whole polynomial-threshold-window theorem.

This packet's new work is extracting the sparse lemma's random-P success probability, Poisson occupancy on the fixed tree law, same-threshold extension back to deterministic prefixes, and simultaneous growing critical mesh. All actual geometric bank/exposure signs were proved in 206. Native controls below verify the exact finite count logic used by the Poisson-to-prefix extension and occupied-cell projection (including repeated samples per cell); they do not simulate the asymptotic sparse switch lemma or infer a probability theorem experimentally.
