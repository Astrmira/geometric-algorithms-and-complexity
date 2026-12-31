# C2: precision-free relative row-overlap incidence, under the original note 103 type hypothesis

## 1. Exact statement

For every fixed \(\epsilon>0\) there exist constants \(\zeta>0,\ k_0,\ C_\epsilon\) with the following property. Let P be N distinct arbitrary real physical points in R³. Let M actual ordinary open-ball traces each contain at least \(k\ge k_0\) labels, and suppose every two distinct indexed rows have at most \(\zeta k\) actual stock hits in common. Then
\[
             \boxed{\quad M\le C_\epsilon (N/k)N^\epsilon.\quad}
\tag{1}
\]
There is no stock or query bit bound, radius/repertoire, coordinate separation, angular condition number, depth or precision condition. No bound on physical label-pair codegree is assumed in this statement. In particular this is a strengthening of the main note 103 relative-small-row-overlap theorem, removing its finite-height hypothesis itself, not merely its low-codegree corollary.

It remains a sparse relative-overlap incidence statement. It does not settle unrestricted high-overlap strong nets, simultaneous C1, or the full free-three-dimensional C2 net question. The relative condition is retained throughout.

For the main argument trim each row to exactly k genuine hits if necessary, by strict shrink/perturb/trim as in the independent low-codegree theorem. Briefly first shrink slightly so original hits are strictly inside and original misses strictly outside, perturb center slightly preserving these classifications while avoiding all stock bisectors, then choose the radius between consecutive distances to retain exactly k original hits. The overlap upper bound remains \(\zeta k\). We first prove for exactly k≥a sufficiently large fixed threshold,
\[
                        M\le C_{\epsilon_0} k^2 N^{1+\epsilon_0}
\tag{2}
\]
with \(\zeta\) sufficiently small depending on \(\epsilon_0\). Final sampling in §7 yields (1). The arguments below use the original actual full traces of this trimmed bank; every intermediate mark subset is only a certificate and does not redefine a row.

## 2. Replace the codegree-dependent height entropy by order-only sign transfer

### 2.1 General lemma

Let a group of M rows have one physical label mark per each of \(m_c\) colors, with repetitions across colors permitted. Suppose:
1. For every ordered pair of distinct rows, at most \(\eta m_c\) marked indices of the first are in the **actual full trace** of the second (not merely in its sample).
2. The actual exclusive parts of each pair are strictly affinely separated in one common real feature triple \((X,H)\) with 2D projection X and scalar height H. Physical labels retain their identities even if some feature values coincide.
3. For any nonzero affine function L on the common projection plane, at most \(\eta_0 m_c\) colors are exceptional, in the sense that the projected mark values of that color across the group include a zero of L or both strict signs. In any other color *every sampled mark* has the same strict sign of L.
4. There is a common projected point o in the interior of the hull of every row's projected sample after deleting any ≤\(2h\) indices, \(h=\lfloor m_c/8\rfloor\). Take \(\eta<1/16\) and \(m_c\) sufficiently large that \(h\ge\eta m_c\).

Then for uniform row I, independently uniform color G, and actual mark Pmark, one has
\[
 H(I\mid Pmark,G)\le h_2(\beta)\log_2 M+O_{m_0}(1),\qquad
       \beta=8/m_0+100(\eta+\eta_0)<1/2
\tag{3}
\]
with any fixed terminal size \(m_0>16\) chosen to make this true. Here \(h_2\) is binary Shannon entropy in bits. In particular the entropy coefficient can be made arbitrarily small. There is **no point-pair codegree premise**, nor any height metric gap, minimum inradius, height extent, or retained-color pruning.

Proof: for each row, after any deletion of ≤h selected indices, intersect its surviving feature convex hull with the vertical line at o. It is a nonempty compact height interval. Any two such intervals meet because deleting the union of their chosen labels costs ≤2h indices; by assumption 4 the resulting hull still has a vertical slice at o. The finite interval family thus shares a height \(H_i\) robust to all those deletions. For any two rows use actual exclusive marked parts, deleting ≤\(\eta m_c\le h\) indices. A strict separating affine hyperplane in feature space cannot be vertical because both hulls contain their robust points at o. Their heights are distinct by the same strict separation. Order rows by \(H_i\), write \(A_{ij}(X)\) for one strict affine height separator for i<j, with i-only physical labels below and j-only above. For any i<j<l, at every j-mark exclusive of i,l,
\[
                        A_{jl}(X)-A_{ij}(X)>0.
\]
There are such marks because at most \(2\eta m_c\) indices are deleted; the difference is a nonzero affine function.

Split this height order in half repeatedly, until leaves have ≤\(m_0\) rows. At any nonterminal node of size m, choose last two left references \(B'<C'\) and first two right references \(D'<E'\). Given the observed Pmark,G and node, draw two independent rows from its posterior. Each draw and its color have the same original marginal uniform row-in-node times uniform color. Probability either is a reference is ≤8/m. If they disagree on side and are not references, write the left and right endpoint rows \(L',R'\), with
\[
                      L'<B'<C'<D'<E'<R'.
\]
They have the same actual mark p in the same color g. Exclude the following events:
* p lies in actual B' or E' (≤2η m_c colors per possible L');
* B's g-mark lies in L' or C', E's g-mark lies in D' or R' (≤η m_c for each fixed ordered pair by 1);
* C's g-mark lies in B' or D', D's g-mark lies in C' or E' (≤4η m_c fixed colors in total);
* g is an exceptional color for any of \(A_{B'C'}-A_{L'B'}\), \(A_{E'R'}-A_{D'E'}\), \(A_{C'D'}-A_{B'C'}\), \(A_{D'E'}-A_{C'D'}\). Each excludes ≤\(\eta_0 m_c\) colors by 3, the first only depending on L' and references, the second on R' and references, and the other two fixed.

If none occurs, the strict exclusive signs at shared p show
\[
                A_{L'B'}(X_p)>H_p>A_{E'R'}(X_p).
\]
The first two affine differences are positive at the respective exclusive B',E' marks by height order, so their positivity transfers to p by assumption 3; hence \(A_{B'C'}(X_p)>A_{D'E'}(X_p)\). The last two differences are positive at the respective exclusive C',D' marks, so transfer gives \(A_{D'E'}(X_p)>A_{B'C'}(X_p)\), a contradiction.

All color-event counts above are charged using only one endpoint's marginal or a fixed color set. For instance, L'-dependent exclusions affect at most a stated fraction of colors for each possible L'; charge at most twice that fraction for either posterior draw being L'. The same holds for R'-dependent exclusions. Thus the total probability of disagreement is ≤\(8/m+100(\eta+\eta_0)\le\beta\), with conservative constant 100. There is no residual event in which one needs to count rows through two reference labels: both larger- and smaller-side endpoint exceptions are chargeable because we use rank-balanced splits, not metric-height intervals selected from gaps. For a binary posterior (v,1-v), the conditional Bayes error \(\min(v,1-v)\le2v(1-v)\) is bounded by posterior disagreement. Concavity of \(h_2\) bounds conditional child entropy at the node by \(h_2(\beta)\). Each path has length at most \(\lceil\log_2 M\rceil\); final leaf entropy is at most \(\log_2 m_0\). Apply the chain rule to obtain (3).

### 2.2 Common small projection disks supply the new sign transfer

This general observation removes the old precision-free codegree-height theorem's metric-gap and double-reference residual issue **also for the original locally dispersed projections**, not just radial convex chains.

Suppose the marks of each color g in a group have projections within distance \(r_0\) of one fixed rounded center \(q_g\), where \(r_0>0\). Suppose every affine line has at most η m_c of the q_g within distance \(r_0\), counted by color. For a nonzero affine test L, if a color has a zero mark or two opposite-sign marks, its zero line intersects their common radius-\(r_0\) convex disk. Therefore the distance of q_g to that line is ≤r₀. Thus assumption 3 holds with \(\eta_0=\eta\), *independently of any separator gradient, height extent or height gap*. Constant nonzero tests have no exceptional colors.

A planar centerpoint o of the q_g has ≥m_c/3 centers in every closed halfplane through it. Remove its at most η m_c centers within distance \(r_0\) of the bounding line. Each remaining center on the positive side has distance \(>r_0\), so every row mark of its color is strictly positive. Even after deleting any \(2h\le m_c/4\) indices, a positive mark survives in every direction through o when η<1/12. Thus o is in the strict interior of all surviving projection hulls. This proves 4. In applications we can use a **constant** sufficiently fine rounding grid relative to a fixed normalized projection strip width, not the old F-dependent absolute height-gap precision code.

## 3. Exact uniform and stratified sampling despite polynomially many candidate rows

We use the following elementary finite-sampling fact in both geometries. Suppose for each of m_c color indices there is a finite pool/distribution of actual physical marks, possibly different per index. For each range in some family \(\mathcal F\), assume its probability under **each** pool is at most \(\eta/8\). Also assume on any combined 2m_c sample indices the number of possible membership patterns of this family is at most \(O(m_c^D)\) for fixed D. One can choose one mark independently per pool so every range hits at most \(\eta m_c\) chosen indices, if m_c is a sufficiently large constant in terms of η,D. The conclusion does not use a union bound over the number of original indexed rows.

Proof: draw two independent samples, one choice per pool per sample. If a first sample has a violating range F, choose one such F depending only on the first sample. The expected second sample hits of that same fixed range are ≤\((\eta/8)m_c\), hence probability ≥3/4 of at most \(\eta m_c/2\) by Markov. Therefore probability of any first violation is at most twice the probability that some range has first versus second count difference ≥\(\eta m_c/2\) (using a weak bound on the comparison factor). Condition on the unordered independent pair from each pool and independently swap its two sample positions uniformly. Their joint distribution is unchanged, including duplicated labels or equal choices. For any fixed range membership pattern on the combined samples, the count difference is a sum of independent mean-zero variables bounded in [-1,1], with one-sided tail ≤\(\exp(-\eta^2m_c/8)\) by Hoeffding. The polynomial pattern count and union bound make the total <1 for a sufficiently large **constant** m_c. Hence a good sample exists.

For actual ordinary-ball hit tests the pattern count is polynomial via the same physical quadratic lift (indeed a 4D parameter arrangement suffices). For line strips on any fixed planar feature projection it is also polynomial (intersection of two affine halfspaces in that plane). Their finite union has a fixed polynomial bound. This proves both the usual uniform-with-replacement mark sampling (all index pools equal) and the stratified version (each color pool is its own set of eligible actual labels).

## 4. Local horizontal dispersion is now counted for relative-overlap rows

We use the exact local setup established in c2_normalized_score_cancellation_two_projections §2–3. Here we require that the local marked subset has at least \(c_{\rm loc} k\) actual labels, for a fixed \(c_{\rm loc}>0\) chosen below. In its arbitrary physical cube of halfside d and fixed frame,
\[
  f=z-\alpha x-\beta y-\kappa Q-\tau>0,\quad
 |\alpha|,|\beta|\le2,\quad 0<\kappa\le1/1000,
\]
and every closed x interval of a prescribed fixed length \(\rho>0\) contains at most ξ marked fraction. We claim these rows count as in (2) with sufficiently small \(\zeta\), independently of pair codegree.

Use the exact canonical rank-box library of the earlier proof with at most D_l pieces per cube and total stock mass \(O(N^{1+\theta_l})\) for small prescribed \(\theta_l>0\). If at least half the local marks are deep (\(f\ge\sigma\kappa\)), equivalently true physical power \(\ge\sigma d^2\), the earlier deep affine witness retains all those deep marks as true strict hits and excludes all original actual misses inside its cube. Explicitly the tangent linear term at its cube center, subtracting a uniform upper bound on the squared displacement on the smaller witness subbox, is a conservative minorant of true ball power; sufficiently fine fixed subboxes preserve the deep marks. The same fixed subpartition and rank-piece retention from c2_precision_free_rank_box_affine_witness retain a fixed \(c' k>0\) number of actual deep marks on some canonical small stock. Choose \(\zeta<c'\). The same nonempty affine witness trace cannot count two original rows, because every label of that witness is in their true intersection, with at least \(c' k>\zeta k\) genuine labels. Thus the 3D shallow halfspace trace count \(O(|S|(1+k)^2)\), summed across a fixed subpartition and canonical stocks, counts these rows without any pair-codegree charge. The choice of fixed subboxes/rank decomposition is independent of k, as in that previous theorem.

For the other local rows retain more than half shallow marks and choose a canonical stock T in the original cube retaining ≥\(c_{\rm loc}k/(2D_l)\). In its common normalized chart the exact coordinate re-expansion and shallow estimate of c2_normalized_score_cancellation_two_projections §2 hold: new scale relative to old is in \((\rho/2,1]\) because retained x span>\(\rho\), new \(|\alpha|,|\beta|\le3,\ 0<\kappa\le1/500\), shallow \(f<(4\sigma/\rho^2)\kappa\), and retained small x-interval contamination at most \(2D_l\xi\). This depends only on horizontal geometry, not λ.

Take \(\mu=\eta/40\), \(\delta_0=\rho^3/2^{16}\), \(\delta_1=\rho^3/2^{12}\), and \(2D_l\xi/\mu<\eta/200\), with \(\sigma'\!:=4\sigma/\rho^2\le\rho^2/16\). If raw xy projection has all \(\delta_0\)-strips of marked mass ≤μ, use \(X=(x,y),H=z\), actual exclusive signs separated by the unnormalized true ball-power difference. Otherwise keep marks in a rich \(\delta_0\)-strip, retaining ≥\(\mu c_{\rm loc} k/(2D_l)\). Its direction cannot be near vertical because small x-interval contamination is <η/200, so it is a true sloped thin strip of width ≤\(\rho^2/8192\) in y. Exactly as in the cited §3, interpolate any three selected marks with successive x gaps >ρ. The true quadratic identity gives the Q-chord difference \(>\rho^2/3\); if their projected \((x,Q/3)\) positions lie in a \(\delta_1\) strip, its second normal coefficient ≥ρ/8 and chord difference ≤\(\rho^2/256\), a contradiction. Hence every such strip contains at most \(4D_l\xi/\mu<\eta/100\) of the selected mass. Use \(X=(x,Q/3),H=y\); normalized true score differences cancel z and are exactly affine in this shared triple, separating actual exclusive labels.

In either case the chosen marked subset has size at least the fixed positive fraction \(\mu c_{\rm loc} k/(2D_l)\). Choose \(\zeta\) sufficiently small relative to this fraction that any other actual full trace has sample probability ≤η/8. Uniform mark sampling of §3 for physical ball traces and line strips of half the corresponding fixed dispersion width supplies m_c sampled color indices with marked-overlap at most η m_c and sampled strip bounds at most η m_c. Round their projected coordinates to a common fixed fine grid with rounding error \(r_0<\min(\delta_0,\delta_1)/8\), small enough that both \(2r_0\) and the remaining slack lie below half each dispersion width. Group by shared canonical T, projection flag, and full list of rounded centers. At most η m_c rounded centers are within \(r_0\) of any line (actual sampled marks within \(2r_0\)), so §2.2 and (3) apply. The feature map need not be injective; separation and entropy use actual physical labels. For fixed marked label, possible canonical stocks number \(O(N^{\theta_l})\), while frame/flag and fixed rounded-center codes have only a fixed number of possibilities (independent of N). Thus
\[
 (1-h_2(\beta))\log_2 M_{\rm loc}
                   \le(1+\theta_l)\log_2 N+O(1).
\]
Take \(h_2(\beta),\theta_l\) sufficiently small for exponent \(\epsilon_0\). Add the deep branch. This is the required local precision-free relative-overlap count. As in c2_normalized_score_cancellation_two_projections, collision of auxiliary feature values for distinct actual labels causes no issue: the affine-exclusive separation cannot give opposite strict signs at the same feature position.

## 5. Relative-overlap radial theorem with heavy color pools

Use the true apex-chart features from c2_radial_block_convex_sign_transfer_entropy:
\(X=(T,U)=(x(1+Y^2+Z^2),1/x)\), \(Y=y/x,\ Z=z/x,\ x>0,\, |y|,|z|\le x\). Annuli base 16 partitioned into parities have gaps ≥16 between occupied blocks. Any selection of one label from distinct blocks is strictly convex in the projected X plane by the exact secant slope inequality there. For any nonzero affine test at most three disjoint ordered color intervals of block indices have both signs, and at most two have a zero, regardless of their internal stock. Thus assumption 3 of §2 holds with \(\eta_0=5/m_c\). Fix one stock representative per color, take their planar centerpoint. Any open halfplane through it misses at most two zero representatives and at most five mixed/zero colors, so after deleting 2h marks every direction has at least \(m_c/3-7-2h>0\) strictly positive representatives' corresponding marks of each row for sufficiently large constant m_c. Thus assumption 4 holds as before.

Actual ball score divided by x is \(h_x+h_yY+h_zZ-T-CU>0\). Choose a nonzero angular coefficient (h_y or h_z) and sign as group flag, divide by its positive magnitude; the difference of two normalized true scores cancels that angular coordinate exactly, leaving an affine strict exclusive separator in \(X=(T,U)\) and height equal to the other angular coordinate. If both angular coefficients vanish, the actual chart trace is a halfplane in X and can be counted by the shallow affine trace count whenever it contains ≥c'k marks with \(c'>\zeta\): identical true chart traces of that size cannot be used by two rows. This is the zero-angular case.

Now suppose, in one fixed stock-apex library group/frame/chart/parity, a row has \(L_{\rm heavy}\) **pairwise disjoint contiguous radial block intervals each containing at least \(c_{\rm rad} k\) eligible actual hits**, for some fixed positive \(c_{\rm rad}\). These intervals may be row-specific, long or short, arbitrary in their number of occupied physical scales. They are not all encoded. Build a high-arity rank tree of the nonempty radial blocks with rank branching base \(B_r=\max(2,\lceil N^{\theta_r}\rceil)\), depth \(D_r\le\lceil1/\theta_r\rceil+1\). Pick one representative actual block index from each of these heavy intervals. If \(L_{\rm heavy}>(3m_c-1)^{D_r}\), some occupied internal node has at least \(3m_c\) distinct children containing these representatives (otherwise the induced occupied tree has at most \((3m_c-1)^{D_r}\) leaves). Pick 3m_c ordered distinct occupied children, choose one representative from each, and group them in consecutive triples. A common color interval is the union of all rank children from the first through third child of its triple, inclusive, with any intervening children also included. The representative of the middle child belongs to one particular original heavy block interval; that complete interval lies strictly between the first and third representatives, since the original intervals are disjoint and ordered. Hence the common color interval contains that entire heavy block interval, and ≥\(c_{\rm rad} k\) actual eligible marks. Colors formed from consecutive triples are disjoint. This is why we used three distinct occupied children per color, not a single possibly tiny child.

For each color choose a pool of the corresponding eligible marks; its per-competitor actual overlap probability is at most \(\zeta/c_{\rm rad}\). Choose \(\zeta\le(\eta/8)c_{\rm rad}\), then the **stratified** sampling lemma of §3 gives one actual mark in every color with the required ≤η m_c sampled overlap with *every* other actual row. The count of all possible other rows is irrelevant: the paired-sample proof uses polynomial actual-ball trace patterns on the combined constant-size samples, not a union bound on the whole row bank.

Group by stock-apex/frame/chart/parity, angular flag, selected ancestor node and the 2m_c endpoints of its chosen child unions. Every retained color is shared, and (3) applies to its actual feature triple. For a fixed observed marked physical label, its radial block determines its bounded-depth ancestor possibilities; the 2m_c endpoints have at most \(B_r^{2m_c}\) choices. If the stock-apex library's per-label membership exponent is \(\theta_0\), the group entropy is at most \((\theta_0+2m_c\theta_r)\log_2 N+O(1)\). Thus
\[
 (1-h_2(\beta))\log_2 M_{\rm rad}
              \le(1+\theta_0+2m_c\theta_r)\log_2 N+O(1).
\]
Choose \(m_0,m_c,\eta\) so \(\beta=8/m_0+100(\eta+5/m_c)\) is small, and choose \(\theta_0,\theta_r\) sufficiently small thereafter. Then \(M_{\rm rad}=O(N^{1+\epsilon_0})\); add the separately counted zero-angular rows using stock-library mass and their shallow halfplane trace uniqueness. No row conflict coloring and no physical pair-codegree cap are used. This is a count of rows having the stated **heavy** radial intervals, not merely many isolated labels.

## 6. Global physical extraction preserving fixed fractions of the original row mass

We adapt the previously verified arbitrary real low-codegree extraction; the new point here is retaining enough actual row mass in every chosen radial interval to tolerate the relative-overlap hypothesis. Fix constants in this order.

* Target exponent \(\epsilon_0>0\). Choose η,m_0,m_c sufficiently small/large to satisfy both §2 and the polynomial-pattern sampling lemma §3, making all entropy coefficients small. Choose \(\theta_l,\theta_0,\theta_r>0\) sufficiently small in terms of these and ε₀. Let \(D_A=\lceil1/\theta_0\rceil+2,\ D=\lceil1/\theta_r\rceil+1,\ L_{\rm heavy}=(3m_c-1)^D+1\).
* Set \(a_{\rm rel}=2^{-20}\) and \(B=16\). Choose ξ from §4 (its restriction depends on rank depth and η, not yet on ρ). Choose \(\nu<\min(1/8,\xi^2/16)\), then fixed sufficiently small ρ relative to \(a_{\rm rel}\xi^2\), then a dense fixed horizontal rotation palette so \(2\nu+C_1\rho/a_{\rm rel}+4/L_{\rm rot}<\xi^2\). Choose shallow threshold σ sufficiently small relative to ρ² and \(a_{\rm rel}\) as in the earlier local proof. Fixed local/deep library cardinality constants are consequently fixed.
* Set \(T_* =27D_A(24L_{\rm heavy}+4)\), a fixed number of shrink steps. Initial cube partition constant \(C_{\rm init}=20000^3\). Put \(c_*=\nu^{T_*}/C_{\rm init}\). Every shrink subset used below has at least \(c_* k\) labels, each far outer group before chart splitting at least \(c_*k/2\), each after chart/parity splitting at least \(c_{\rm rad}k\) where \(c_{\rm rad}=c_*/24\). Use \(c_{\rm loc}=c_*/2\) in §4 (or smaller to absorb its half retention). Finally choose \(\zeta>0\) sufficiently small to satisfy all local shallow, deep, and radial marked-pool overlap/uniqueness conditions, also <1/2; all fractions are fixed positive constants independent of N and k. Choose k₀ sufficiently large for all fixed mark thresholds, \(\nu c_* k\ge2\), and the deep/local witness retentions. Thus no constants shrink with N and no circular dependence on ζ is used.

For each original actual k-hit row retain hits in a most populated one of the fixed small cubes of side \(R/10000\) inside its actual radius-R bounding cube. At least \(k/C_{\rm init}\) marks are retained. Apply the exact local geometry of c2_global_precision_free_low_codegree_incidence §3 (independent of its former overlap step): any marked subset S of this initial cube of true diameter d and size≥c_* k that is fixed-relative metrically dispersed (no physical radius-\(a_{\rm rel}d\) ball contains ν of its mass) produces one of the local witnesses in §4. More explicitly the true ball center, measured from any marked local origin, is either within R/2 (all deep) or has a signed maximum axial coefficient giving \(\kappa\le3/10000\) in the halfside-d cube, \(|\alpha|,|\beta|\le1\) before horizontal rotation. If half the marks are deep \(g\ge\sigma d^2\), use the affine witness. Otherwise their shallow majority satisfies \(0<f<\sigma\kappa\). For independent shallow labels, near-pair probability≤2ν; any pair at normalized distance≥\(a_{\rm rel}\) has xy separation ≥\(a_{\rm rel}/5\) by the actual score difference and \(|\Delta Q|\le2\sqrt3\|\Delta u\|\). Averaging the fixed rotation palette gives a horizontal ρ-interval mass at most ξ from its pair collision bound, while κ stays fixed and horizontal coefficient norm≤√2. This retains a fixed fraction of the original row's labels. It meets §4, with all constants chosen accordingly. These are the identical physical cube and normalization arguments of the already frozen global low-codegree proof, but its former codegree group count has here been replaced by the relative count of §4.

Let the actual row be outside this countable bank. Start with its marked subset S₀ in the small cube. For each of \(T_*\) steps put \(m_i=|S_i|\), \(d_i=\operatorname{diam}(S_i)\). Since metric dispersion would count this row, there is a physical ball of radius \(a_{\rm rel}d_i\) containing at least ν m_i selected marks. **New selection:** let \(S_{i+1}\) be a minimum-Euclidean-diameter subset of \(S_i\) with exactly \(m_{i+1}=\lceil\nu m_i\rceil\) distinct labels. A minimizer exists among the finite choices, with
\[
             \nu m_i\le m_{i+1}\le2\nu m_i,\qquad
             0<d_{i+1}\le2a_{\rm rel}d_i .
\]
The upper size inequality holds by the large initial k; the diameter bound follows from the small-ball witness, and positivity holds because \(m_{i+1}\ge2\). The whole finite shrink chain is possible by the prior threshold, every subset is actual row marks, and every \(m_i\ge c_* k\).

Choose a fixed deepest actual tip label \(p_*\in S_{T_*}\). For every step i define a *heavy outer mark pool*
\[
 O_i=\{p\in S_i\setminus S_{i+1}:\ \|p-p_*\|\ge d_{i+1}/3\}.
\tag{7}
\]
The ball of radius \(d_{i+1}/3\) about p_* contains fewer than \(m_{i+1}\) labels of S_i, since otherwise that subset has diameter≤\(2d_{i+1}/3<d_{i+1}\), contradicting its defining minimum. Thus \(|O_i|\ge m_i-2m_{i+1}+1\ge m_i/2\ge c_*k/2\) by ν<1/8. These pools are disjoint because they lie in successive differences \(S_i\setminus S_{i+1}\). Every mark in O_i lies at actual distance between \(d_{i+1}/3\) and \(d_i\) from p_*. This mass statement is crucial: one isolated far label from a comb step would not be sufficient under relative overlap.

Now use the same previously proved fixed 27 nested one-third shifted stock grids and their bounded-multiplicity size-band apex library (the full proof is in c2_global_precision_free_low_codegree_incidence §5, with grid side >3d_i and ≤6d_i containing S_i, same-grid nesting via p_*, artificial top roots if necessary, true singleton bottom cubes, and at most D_A bands). This is a stock library fixed before row choices, with per-label multiplicity \(O(N^{\theta_0})\). By two pigeonholes, at least \(T_* /(27D_A)=24L_{\rm heavy}+4\) selected shrink steps have padded cubes in one fixed grid and one connected stock-size band component: the selected cubes are nested since side shrinks strictly and all contain p_*. Let \(i_*\) be their last step, and choose the predetermined apex a in a terminal descendant of its corresponding component node; again \(a,p_*\) lie in its cube and \(\|a-p_*\|\le6\sqrt3 d_{i_*}\). The library component-root stock contains all selected original subsets, hence all their actual outer mark pools.

Discard the last selected step and any with index \(i_*-1\); take every other of the remaining ordered selected steps. At least \(12L_{\rm heavy}\) remain, their consecutive original indices have gap≥2, and every retained i has \(i_*\ge i+2\). Hence
\[
 \|a-p_*\|\le12\sqrt3 a_{\rm rel} d_{i+1}.
\]
For every p in such a pool O_i, (7) and the true triangle inequality yield
\[
                       d_{i+1}/4\le\|p-a\|\le2d_i.
\tag{8}
\]
The lower bound uses \(1/3-12\sqrt3 a_{\rm rel}>1/4\). In particular these marks differ from the deterministic apex. For later retained j≥i+2,
\[
 \frac{\min_{p\in O_i}\|p-a\|_\infty}
      {\max_{q\in O_j}\|q-a\|_\infty}
    \ge\frac{d_{i+1}/(4\sqrt3)}{2d_j}
    \ge\frac1{16\sqrt3 a_{\rm rel}}>B^2 .
\tag{9}
\]
Thus the entire actual radial ranges of the selected heavy pools are strictly separated by a factor exceeding B², regardless of their internal mass or angular conditioning. This genuine lower range estimate, stronger than the far single-mark bound, is why the minimum-diameter selection was necessary.

Within each retained O_i, assign every actual mark to one dominant signed coordinate chart (so x equals its true infinity-norm distance from apex) and parity of its radial base-B annulus. A largest of these 12 assignments contains ≥\(|O_i|/12\ge c_{\rm rad}k\) marks. Pigeonhole the chosen chart/parity across the ≥12 L_heavy pools. At least \(L_{\rm heavy}\) pools remain in one common library chart/parity, each with ≥c_rad k marks. Their block-index ranges from minimum to maximum occupied bin in the pool are contiguous intervals of the nonempty chart-block order, pairwise disjoint by (9). They give exactly the heavy interval premise of §5.

This classifies every original k-hit row not counted locally into the relative-overlap radial theorem. The mass fractions throughout are fixed positive fractions of the **original** k (though possibly fantastically small); the required overlap constant ζ was chosen after all of them. No λ or pair-conflict coloring is reintroduced. Sum the local and radial counts to obtain (2). There is no dependence on raw coordinate precision or absolute metric hierarchy depth.

## 7. Finish (1) for general k

Choose \(\epsilon_0<\epsilon/2\), with all constants above for that target. Let \(\zeta_0>0\) be the relative-overlap constant of the proved exactly-k raw bound (2); use final overlap constant \(\zeta\le\zeta_0/16\). If \(k\le D_1\ln(2+N)\), equation (2) and polylogarithmic absorption immediately imply (1), since \(k^3=O((\ln(2+N))^3)\).

If \(k>D_1\ln(2+N)\), start with the genuine exactly-k trimmed rows and independently retain actual stock labels with probability \(p=D_1\ln(2+N)/k\). Put \(u=D_1\ln(2+N)\). As in the earlier global proof, there are at most polynomially many distinct actual open-ball traces on N labels: in real query parameter coordinates \((2c,b)\in\mathbb R^4\) a trace is a strict sign region of the N actual power equality hyperplanes (slight downward b perturbation handles zero misses). At most \(\sum_{j=0}^4 {N\choose j}\) regions occur. Therefore a union bound over all distinct actual rows is polynomial, and similarly over all pairs of such traces.

Each sampled row has mean u. Standard binomial tails imply simultaneous retained row sizes in [u/2,2u] and total stock size \(N'\le2uN/k\) with high probability for large fixed \(D_1\). For each distinct pair of original rows, its actual common label count is ≤\(\zeta k\), so sampled common label count has mean ≤\(\zeta u\le\zeta_0u/16\). The probability it exceeds \(\zeta_0u/4\) is ≤\((e/4)^{\zeta_0u/4}\) by the upper binomial Chernoff estimate (or zero in impossible cases). Choose fixed \(D_1\) large enough depending on \(\zeta_0\) to make the simultaneous pair-overlap union bound small as well. Thus a sampled actual stock exists satisfying all three conditions. Trim its genuine balls further to \(k'=\lfloor u/2\rfloor\) actual hits per row, as before. For sufficiently large N, \(k'\ge k_0\), and their actual overlaps are now ≤\(\zeta_0u/4\le\zeta_0 k'\). Apply (2) on \(N'\) and these physically trimmed rows. We get
\[
 M\le O_{\epsilon_0}((\ln(2+N))^2
                (N\ln(2+N)/k)^{1+\epsilon_0})
            \le O_\epsilon((N/k)N^\epsilon).
\]
A finite initial N range is absorbed in the constant by polynomial ball trace counting because \(\zeta<1\) forbids identical k-hit rows. This proves (1) with ζ and k₀, all independent of N.

## 8. Dependencies, proof limits, replay

This extension uses the physical local normalizations and true quadratic chord identities of c2_normalized_score_cancellation_two_projections, the fixed high-arity rank-box library and conservative deep affine witnesses of c2_precision_free_rank_box_affine_witness, the fixed stock-apex size-band library of c2_projective_angular_stock_apex_library, the exact across-block convexity and ball projective score cancellation of c2_radial_block_convex_sign_transfer_entropy, and the precise shifted-grid padding/actual-radius local geometry of c2_global_precision_free_low_codegree_incidence. None of their former point-pair codegree counts is used here: the common-height step is replaced by (3), deep and zero-angular certificates are unique by true relative overlap and fixed positive mass, and radial marks are obtained from the new minimum-diameter heavy pools plus stratified sampling. All mark-pool overlaps refer to actual traces, not selected labels being treated as misses. The union bound in §3 is on the constant combined sample, not on the number of indexed rows. Constants may be extremely large but are chosen in the listed order before N.

The independent replay focuses on the new mechanisms: exact common-color small projection disk sign transfer in true ball feature triples, min-diameter heavy outer pools of genuine hierarchical physical ball-hit sets, real separation of their actual radial ranges around a deterministic near-tip apex, the three-child interval capture of nontrivial heavy pools by rank intervals, and exact stratified pair swapping with physical ball trace-pattern counts and actual overlap. It does not attempt to instantiate the enormous asymptotic thresholds. The earlier exact global and radial replays still test the shared geometry. No claim is made about arbitrary high-overlap strong-net lower-bound families or a complete C1 theorem.
