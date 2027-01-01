# C1: one fixed law realizing the sharp radius-palette phase at arbitrarily slow palette growth

This combines 207's fixed-law sparse critical windows with 208's exact start-index shared radii and 209's sharp palette upper. The new point is that the number of distinct angular copies per recursive parent can grow **without any upper bound** relative to its palette size. To make this compatible with the existing random-retention switch lemma, we need only a high proportion of successful groups, not simultaneous success of exponentially many groups. This changes the probabilistic quantifier and permits arbitrarily small palette exponent, even on a single fixed nonatomic law.

## 1. Statement

Fix a regular nonflat C² center patch Σ, a nonempty small open subpatch U at a nonflat point, and any open positive radius band J. For each j≥2 let \(Q_j:\mathbb N\to\mathbb N_{\ge1}\) be an arbitrary prescribed function (no bound on growth). There exist a **single** compactly supported nonatomic law μ of Hausdorff dimension zero, deterministic increasing sample sizes N_j, and finite deterministic actual radius palettes of budget M_j→∞ contained in J, for which the following holds almost surely for the one iid sample sequence from μ.

The construction chooses table sizes \(n_j=m_j^{d_j}\to\infty\) and places \(q_j=Q_j(n_j)\) angular groups in every parent at level j. Write \(P_0=1\), \(P_j=P_{j-1}q_j n_j\) for the number of geometric depth-j cells; the palette budget is \(M_j=P_{j-1}n_j\), although the actual number of distinct radii may be smaller. With \(\rho_j=(\ln m_j)^3/m_j\to0\), \(\lambda_j=-\ln(1-\rho_j)\), the deterministic sample size satisfies \(N_j\sim\lambda_j P_{j-1}q_j n_j\). Uniformly for integer thresholds
\[
                       1/j≤ k/\ln n_j≤j,\qquad R=N_j/k
\]
the witness family on U and its stage palette has minimum strong k-net at least
\[
             (1-o(1))N_j
                \left(1-\exp[-\min\{\ln R,\ln M_j\}/k]\right).      \tag{1}
\]
The same conclusion in leading relative accuracy holds for smaller thresholds. For the larger thresholds above the widening window no sharp claim.

If Σ is a fixed center sphere, 209 gives the matching upper for these actual stage palettes, so (1) is an equality to leading relative error. It is also sharp for the supremum over all at-most-M_j (even stock-adaptive) radii in J on that prefix. The law, sample schedule, and witnessing palettes are all fixed before sampling. For a general nonflat patch this packet claims the lower only.

To control the relative palette density, for example take \(Q_j(n)=\lceil n^{1/\alpha_j-1}\rceil\), with any prescribed sequence \(0<\alpha_j≤1\), even with \(\alpha_j\to0\) arbitrarily fast. Then uniformly in the stated threshold window
\[
                     \frac{\ln M_j}{\ln R}=(1+o(1))\alpha_j .
\]
One law may therefore have a deterministic sequence of prefixes indexed by any desired exponent list, including a dense list having subsequences toward every \(\alpha∈[0,1]\). More generally q_j may grow faster than any power of n_j, permitting \(\ln M_j/\ln R\) to vanish arbitrarily rapidly. This does not require the same prefix to attain every palette budget simultaneously. For a subpolynomial palette the attained coefficient relative to unrestricted \(R\ln R\) vanishes, consistently with 209; the novel conclusion is saturation of its own sharp \(\ln M_j\)-scale profile.

## 2. Geometry and deterministic stage parameters

Use the strict recursive exposure tree construction of 206 §2–4, choosing the oblique root pair with nonzero g as in 208 §2. Every depth label has an exposing actual center on the given surface; every finite parent witness remains constant on each whole descendant cell; each local bank excludes all other parent cells strictly. Within a parent, use 208 §3 with q_j angular groups of the **same complete n_j-label** sparse table, every group retaining all cell labels in the support regardless of eventual sampling. All groups in that parent share exactly the n_j start-index actual radii by 208's exact local radius inversion. No angular output-specific radius is needed. All groups are strictly isolated for the witness queries, and every site still has its own actual strict exposing center via the exact cylinder distance difference of 206. Exposure anchors need not be palette query witnesses.

The group count q_j can be absolutely arbitrary **finite** at that stage: choose its distinct angular locations first, then the sufficiently large physical coding base and sufficiently small horizontal/angle contractions required in 208. There is no coordinate precision restriction. This leaves all inherited comparisons, parent isolations, movements and the positive-curvature/nonzero-g pair neighborhood intact. Since at each level there are finitely many new children, shrink each compact child cell to diameter ≤\(P_j^{-j}\) with nesting, disjointness, all ancestor and current strict comparisons. As in 206, this defines a compact zero-Hausdorff-dimensional support, and assign each child branch equal mass \(1/(q_j n_j)\) inside its parent. All depth-j cells have mass \(1/P_j\), and every singleton has zero mass since P_j→∞. Every actual finite witness trace at this level is exact on the entire support (including all descendants). The per-parent palette n_j may differ geometrically among parents; the global stage budget is at most \(P_{j-1}n_j\), independent of q_j.

At stage j, take \(\epsilon_j=j^{-4}\) and a mesh step \(\zeta_j≤j^{-3}\). As in 207, take a finite ζ_j-mesh of c in \([1/(2j),2j]\) and tangent \(s_c=\exp[-1/(c+2\zeta_j)]\). Fix sufficiently small ξ_j so \(2ξ_j/\min_c s_c≤\zeta_j/2\). Choose m_j sufficiently large to satisfy sparse source hypotheses and \(\rho_j≤\epsilon_j\); then choose its deterministic full sparse table based on 207 §2's high-probability extraction directly from main Chapter9 switch proof (blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f). For any fresh independent Bernoulli-ρ_j retained subset P of that table, with success probability at least
\[
                          1-\gamma_j,\qquad \gamma_j=2^{-j}\epsilon_j,
\]
the retained count is within relative ε_j of ρ_j n_j, and simultaneously every omitted subset with fraction ≥s_c has a missed query containing at least \((c+3\zeta_j/2)\ln n_j\) occupied labels, for every mesh c. This direct consequence of the sparse estimate and its tangent margin was proved in 207. Importantly here γ_j is fixed independently of the not-yet-chosen huge q_j; it does not contain \(1/(P_{j-1}q_j)\).

Choose d_j arbitrarily large after all these fixed parameters, making
\[
    \ln P_{j-1}+|\ln\lambda_j|+\ln(j\ln n_j+2)=o(j^{-3}\ln n_j),
                \qquad  1/\ln n_j≤\zeta_j/2
\]
(at any desired sufficiently fast rates). Set \(q_j=Q_j(n_j)\), perform the finite geometric realization, and put \(L_j^{\rm count}=\lambda_j P_j\),
\[
                        N_j=\lfloor(1-\epsilon_j)L_j^{\rm count}\rfloor .
\]
Because q_j≥1, d_j can always be increased enough that N_j increases and the Poisson mean is enormous relative to \(\epsilon_j^{-2}j\). Nothing depends on an upper bound for q_j.

## 3. Poisson occupancy and successful-group fraction

As in 207, on an auxiliary probability space take \(M_j^{\rm Poi}\) Poisson of mean \(L_j^{\rm count}\), independent of the infinite iid sequence. The counts of all P_j equal-mass stage cells in that prefix are independent Poisson of mean λ_j. The occupied-cell indicators are therefore independent Bernoulli ρ_j exactly. In each of the \(G_j=P_{j-1}q_j\) local tables the preceding success statement applies.

We cannot demand that all of these potentially extremely numerous tables succeed at this fixed probability. Instead let \(Z_j\) be their random failed fraction (the fraction of group indices, not the fraction of sample labels). For each single group the failure probability is ≤γ_j. By linearity,
\[
                         \mathbb E Z_j≤\gamma_j,\qquad
           \Pr(Z_j>\epsilon_j)≤\gamma_j/\epsilon_j=2^{-j}.
\]
No independence across groups is needed for this Markov bound. On its complement, at least \((1-\epsilon_j)G_j\) groups are successful, and each successful group has at least \((1-\epsilon_j)\rho_j n_j\) occupied cells. We may discard **all lower-bound contribution** of failed groups; their possible sample multiplicities or count deviations do not matter. The successful occupied cells alone account for at least \((1-\epsilon_j)^2\rho_j P_j\) actual labels' worth of necessary incidence, since each distinct such cell contains at least one sample label.

The ordinary Poisson deviations are summable by the already chosen mean growth, so almost surely eventually
\[
                    N_j≤M_j^{\rm Poi}≤\lceil(1+\epsilon_j)L_j^{\rm count}\rceil .
\]
By Borel–Cantelli both this count statement and the successful-group-fraction statement hold for every sufficiently large j, jointly on iid and auxiliary coordinates.

## 4. True heavy net lower and deterministic prefixes

For mesh c take \(k(c)=\lceil c\ln n_j\rceil\). Each successful group's omitted occupied-cell fraction ≥s_c would give a real missed witness containing at least \((c+3\zeta_j/2)\ln n_j≥k(c)\) occupied cells, hence at least k(c) sample labels. Every query excludes other angular groups and parent cells wholly and strictly, and any selected actual label in the same occupied cell hits exactly its finite table incidences. Thus a Poisson-prefix k(c)-net must select a label from more than fraction \(1-s_c\) of the occupied cells of every successful group. Summing only over good groups yields
\[
     \tau(P_{M_j^{\rm Poi}},k(c);\text{stage palette})
                ≥(1-s_c)(1-\epsilon_j)^2\rho_j P_j .
\]
This holds simultaneously over the finite mesh. As in 207, adding all extra \(M_j^{\rm Poi}-N_j\) sampled labels to a k(c)-net for prefix N_j yields a k(c)-net for the larger prefix without changing the absolute threshold. The extra labels are O(ε_j N_j), and \(\rho_j P_j/N_j=1+O(\epsilon_j+\rho_j)\). Therefore
\[
       \tau(P_{N_j},k(c);\text{stage palette})/N_j
                              ≥1-e^{-1/(c+2\zeta_j)}-O(\epsilon_j).
\]
This is a statement of the deterministic iid prefixes and fixed stage witness families alone, hence its eventual joint probability-one assertion implies its marginal iid probability-one assertion. The exact same mesh Lipschitz/monotonicity argument as 207 gives, uniformly in the widening range \(1/j≤k/\ln n_j≤j\),
\[
             \tau/N_j≥(1-o(1))(1-e^{-\ln n_j/k}).
\]
Indeed the additive mesh error O(j^-3) is relative o(1) since the minimum fraction in that window is Θ(1/j). Below the window use the monotone near-one lower at its left endpoint.

We finally relate the logarithm to the real palette and threshold. Since \(M_j=P_{j-1}n_j\), \(\ln M_j=\ln n_j+o(\ln n_j)\). Since \(q_j≥1\),
\[
 \ln R=\ln N_j-\ln k
      =\ln n_j+\ln P_{j-1}+\ln q_j+\ln\lambda_j-\ln k+o(1)
      ≥\ln n_j-o(\ln n_j)
\]
uniformly in the window. Consequently \(B_j(k)=\min(\ln M_j,\ln R)=(1+o(1))\ln n_j\) uniformly, regardless of q_j's growth. The ratios of \(1-e^{-B_j/k}\) to \(1-e^{-\ln n_j/k}\) tend uniformly to one by monotonicity and concavity of \(1-e^{-x}\). This proves (1). On a center sphere the deterministic sharp upper 209 applies automatically to the actual stock and every palette budget M_j, regardless of how the queries/radii were selected. No joint distribution assumption beyond the iid law is needed for this upper.

The exponent example follows from \(\ln q_j=(1/\alpha_j-1)\ln n_j+O(1)\); hence the ratio of \(\ln M_j/\ln R\) to \(\alpha_j\) tends to one even when \(\alpha_j\to0\). The source randomness, the Poissonization and the auxiliary occupancy arguments introduce no random geometry or palette in the final law. All geometric objects were deterministically chosen before drawing sample labels.

## 5. Scope and controls

This packet is not a new geometric switch realization, not a new sparse combinatorial estimate, and not a universal fixed-law all-prefix result. Its genuine new step is successful-group-fraction rather than all-group success, coupled with the exact shared radius geometry, allowing the finite-palette sharp curve at growth scales unrestricted by the local table size. The old exact physical center powers and shared palette controls are in 208; the Poisson-prefix transfer and arbitrary repeated-label occupied-cell projection controls are in 207. The control here independently verifies the exact finite successful-group lower/count and Markov implication for heterogeneous group occupancies without assuming failed tables are regular. It is a check of logic, not an experimental proof of the source probability estimate.
