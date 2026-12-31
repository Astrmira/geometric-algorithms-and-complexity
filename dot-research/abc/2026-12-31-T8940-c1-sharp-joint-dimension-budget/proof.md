# C1: For analytic separated-ball charts the zero-lower-dimension mass is a sharp leading-log budget

This is a further, sharper result after the analytic separated-comparison marginal inverse and the maximal fixed hard law on a C∞ curve. It is not the previously refuted tangent measure or smooth-coordinate invariance principle. It is a metric mass-dimension statement valid in the actual separated-ball chart family, and it points to a revised universal conjecture left open.

## 1. Statement

In a compact regular embedded parameter chart carrying the ordinary 3D ball traces as q(x)<p(y) in fixed finite-dimensional real-analytic spaces (as in 79), let μ be any compactly supported probability on the actual chart. Work in the parameter metric or equivalently use the local smooth-chart ambient metric. Define the lower local dimension

    d_*(μ,z)=liminf_{ℓ↓0} ln μ(B(z,ℓ))/ln ℓ

at sampled support points, with the ball here a parameter metric ball; for these regular charts the lower local dimensions in ambient and parameter metrics agree locally (bi-Lipschitz charts). Let

    p_0 = μ{z : μ({z})=0 and d_*(μ,z)=0}.

The leading-log measure and almost-sure all-prefix iid coefficients h,h_iid of the preceding packets obey

    h(μ) ≤ p_0,        h_iid(μ,ω) ≤ p_0 almost surely.          (1)

The sharp coefficient one in (1) is the existing universal finite 3D-ball threshold-profile leading upper of main 09-switch.tex, not a proof of that main theorem. We use it only on a residual stock/law; all other components have negligible leading cost by the new spread argument below.

For a uniformly joint Frostman law (including arbitrary singular correlations in the two coordinates),

    μ(B(z,ℓ)) ≤ C ℓ^α,       α>0, 0<ℓ≤1,                     (2)

the stronger actual-support measure-net and eventual simultaneous all-prefix iid bound is O_μ(R[1+ln ln(4+R)]) at every ratio R=N/k. No density of either marginal, product independence or marginal Frostman bound is needed.

The leading upper (1) is sharp at **every mass p_0=p∈[0,1]**, already on one fixed ordinary circular cylinder chart: for each p there is a fixed non-atomic probability with p_0=p and h=h_iid=p. This is a family of fixed laws, not a necessary-and-sufficient assertion that *every* dimension-zero mass is hard. For example all laws on a fixed planar line have linear nets however singular they are.

## 2. Cover simultaneously crowded coordinates by very few real metric boxes

For any one-dimensional marginal ν, positive δ and θ∈(0,1), let H={u:ν([u−δ,u+δ])>θ}. Greedily pick a center from any part of H uncovered by the closed intervals of radius 2δ around the previously picked centers. Each chosen pair is at distance **strictly greater** than 2δ, so their original closed radius-δ intervals are truly disjoint (even their endpoints do not overlap). Every original interval has mass >θ. Thus after at most floor(1/θ) picks no uncovered point can remain, by the mass bound; we have a cover of H by at most θ^{-1} intervals of length 4δ. No assumption about atoms, equal densities, or the openness of H is needed. An interval with no H center needs no pick.

For any joint probability μ on the two-coordinate chart, let

    Bad(δ,θ)={ (x,y) : both respective marginal
                    radius-δ intervals have mass >θ }.

The two independent covers of the marginal center sets give a **true** cover of this joint set by at most θ^{-2} axis-parallel boxes of side length 4δ and Euclidean diameter ≤6δ. The boxes can overlap arbitrarily; all bounds below use their union and the sum upper bound, never assume a disjoint joint decomposition.

Under (2) (allowing a fixed larger constant if Frostman balls are given only at support centers), this yields

    μ(Bad(δ,θ)) ≤ C' θ^{-2} δ^α.                  (3)

Also, without any Frostman hypothesis, for each R≥2 and a>0 put δ_R=exp(−R^a), θ_R=R^{−10}. The above cover has at most R^{20} boxes. Discard boxes of μ-mass at most R^{−22}; their union has mass ≤R^{−2}. For every point z in any remaining box, the real parameter ball B(z,6δ_R) enlarged by an arbitrarily small constant if needed contains that whole box, hence its μ-mass is >R^{−22}. Thus

    μ(Bad(δ_R,θ_R))
        ≤ R^{−2}+μ{z: μ(B(z,7δ_R))>R^{−22}}.     (4)

At every point with strictly positive lower local dimension the indicator in the last term tends to zero as R→∞: choose its own α_z>0 with μ(B(z,ℓ))≤ℓ^{α_z} for every sufficiently small ℓ. Then (7exp(−R^a))^{α_z}<R^{−22} eventually. This is a pointwise statement for **all real R tending to infinity**, not a selected dyadic or hard subsequence. Dominated convergence on the positive-dimension part shows that the limsup of (4) is at most the total mass of the zero-lower-dimension part. Combined with 79's measure inverse (8) and a↓0, this already proves an absolute-constant multiple of that mass as a leading coefficient upper. Below we obtain the exact sharp constant 1 and remove atomic mass.

## 3. Uniform joint-Frostman laws: actual strong nets at all ratios

Take iid labels from μ satisfying (2). For a sample size m≥2 set

    θ_m=m^{−10},     δ_m=m^{−B}

with fixed B so large that Bα>26. Then (3) gives μ(Bad)≤C'm^{20−Bα}. Union over all m observations shows that the probability of **any** label in this sample being Bad is at most C'm^{21−Bα}, summable in m. For each label not Bad, assign it to the x-good class if its x-marginal radius-δ_m mass is ≤θ_m; otherwise to the y-good class. For any ordered pair whose first point is x-good, the conditional probability that its second x coordinate is within δ_m is at most θ_m. The same holds for y-good. Thus the probability that either good class has any pair at separation ≤δ_m in its assigned coordinate is ≤2m² θ_m=2m^{−8}, also summable. Duplicated coordinates in a chosen good class are included in this failure event.

Almost surely eventually, at every prefix length m all labels split into these two good classes and each class has actual coordinate spread H=O_μ(ln(2+m)). Their assignment can vary with m, which poses no problem: at a particular actual prefix any heavy ball gives at least half its labels in one of the two classes. Apply the finite one-axis analytic separated bound (2) of packet 79 on each class at absolute threshold ceil(k/2), ignoring classes too small. This gives

    τ_k(P_N) ≤ C_μ R[1+ln min(R,C_μ ln(2+N))]         (5)

for all k≤N in every sufficiently large prefix. No assumption about spacing or density of the original marginals was used.

Exactly as in 79, the slowly growing R range is removable without losing the actual-label conclusion. For each dyadic q≥2 set m(q)=ceil(Aq^4), with A large once so the same good-class events above and the uniform VC true-ball frequency approximation of error 1/(8q) both hold with probability at least 1/2 at this size. From (5)'s **finite-stock argument** (not an assumption that a given random block is good) such a block contains an actual-label net of size O_μ(q[1+ln ln(4+q)]) for every μ-ball of mass at least 1/(2q): the empirical count is ≥3m(q)/(8q), use threshold ceil(m(q)/(4q)). This proves the measure-net bound by existence of one good block for every q, letting q be the next dyadic above R.

On one infinite iid sequence the first m(q) labels give such a block for every sufficiently large dyadic q almost surely, by the summable spacing/Bad failure estimates and the exponentially small approximation failure probabilities. For each of the finitely many exceptional small q use repeated independent disjoint blocks of this fixed m(q), each succeeding with probability≥1/2, so eventually a successful block is present in the sequence. The countable intersection over q gives a finite availability time for all exceptional blocks. At large N and R<N^{1/5}, any actual k-heavy ball has μ-mass≥1/(2R) by uniform VC empirical error O(√(ln N/N)); choose q∈[R,2R] dyadic. Its required successful prefix/block is among P_N eventually, since m(q)≤N for large N in this regime. For R≥N^{1/5} use (5), since ln N≤5ln R. Thus the deterministic-constant O_μ(R[1+ln ln(4+R)]) bound holds almost surely for **all thresholds** in every sufficiently long prefix. R near 1 is covered by q=2 or the trivial generic bound.

This proof materially extends 79's marginal hypothesis: both marginal local dimensions can vanish at a point, yet a positive joint local dimension still prevents the simultaneous crowding mechanism on the relevant metric scales.

## 4. Sharp leading coefficient upper by local-dimension decomposition

At any point with strictly positive lower local dimension there exist integers d,m such that

    μ(B(z,ℓ))≤m ℓ^{1/d}     for every 0<ℓ≤1/m.

The union of these countably many measurable conditions covers the positive-dimension set. Enumerate them and assign each point to its first valid condition, yielding countably many disjoint pieces. For the normalized restriction to a positive-mass piece, there is a uniform joint Frostman bound (2) on **all** parameter balls: if such a ball carries a piece point, choose one such point z, and the ball lies in B(z,2ℓ); apply its uniform condition and divide by the piece mass. For larger ℓ absorb constants. Thus each conditional law has the stronger measure and iid bounds of Section 3. This uses the **joint** pointwise dimension, not the condition on either marginal in 79.

Fix tiny ζ>0. Retain finitely many J positive-dimension pieces so the mass omitted from this class is at most ζ. Also retain finitely many atoms covering all but ζ of the total atomic mass. These selected atoms cost a constant number of points. Let q be the mass of the remaining tail; then q≤p_0+2ζ. The lower dimension of a probability at a support point is nonnegative, so only zero-dimension mass and the explicitly discarded small fractions remain. For a regular chart the same lower metric dimensions can equivalently be read in the ambient geometry by local bi-Lipschitz equivalence. Atomic mass is removed, since it is not a source of a leading logarithm.

Fix η∈(0,1) and R. For a ball of μ-mass≥1/R, if a selected atom is inside we are done. Otherwise, if the tail contributes mass at least (1−η)/R, hit it with a tail net; if not, the retained good components contribute total mass ≥η/R, so one of them contributes at least η/(JR). The good-component nets of Section 3 cost O_{μ,J,η}(R[1+ln ln(4+R)]) in total (thresholds normalized by the component mass; impossible thresholds ignored). The tail uses its normalized law with effective inverse ratio qR/(1−η). The existing sharp finite 3D-ball bound F(1/L)∼L ln L transfers to all compact probability laws by finite VC approximation and compactness of finite actual support tuples, as proved explicitly in 78; thus its leading coefficient relative to R ln R is at most q/(1−η). If q=0 no tail is needed, and for bounded effective ratios a constant net suffices. The atom cost and the good-component cost have zero leading normalized size. We have h(μ)≤(p_0+2ζ)/(1−η), whence h≤p_0 sending ζ,η↓0. This improves the coefficient obtained from (4), and the constant is the inherited sharp finite leading constant rather than a generic VC constant.

For iid observations, each conditional-piece subsequence is iid under that restriction, and piece and tail proportions have almost-sure strong-law limits. Take the countable almost-sure event of Section 3 for all conditional good pieces and the counts of every retained union. Every finitely retained atom has an actual representative label eventually almost surely. In any sufficiently long prefix, hit those atoms with actual representatives. For a k-heavy ball containing none of them, either the tail contains at least ceil((1−η)k) actual labels, or it contains fewer. In the latter case the good pieces together contain more than η k labels and some good piece has at least ceil(η k/J). This handles all rounding, including small k. Conditional-prefix Section 3 at that absolute threshold gives union good cost O_{μ,J,η}(R[1+ln ln(4+R)]) for all N,k eventually; ignore any too-small class. The tail has n_tail/N→q and effective inverse ratio R_tail=n_tail/ceil((1−η)k)≤(q+o(1))R/(1−η). When q>0 and R→∞ it also tends uniformly to infinity (use ceil((1−η)k)≤k+1≤2k); bounded effective ratios if any have finite cost. Its actual finite stock net therefore has leading coefficient ≤q/(1−η) by the universal sharp finite upper. If q=0 there are no tail labels almost surely. The atom and good-piece costs are negligible in the all-prefix leading coefficient. Send the ratio cutoff D→∞ then ζ,η↓0 on countable choices, obtaining the iid assertion of (1). No extra mass-law sample replacing the current original labels is used.

## 5. Sharpness at every non-atomic zero-dimension mass p

Use the fixed hard law μ_h of 78 on the actual unit circular cylinder, inside a small fixed angular arc and vertical window |v|<1/8. It has h=h_iid=1 and, by its depth-j compact cells of mass 1/P_j and diameter ≤2^{-j}P_j^{-j}, every support point has lower local dimension zero (a metric ball of at most a constant multiple of that diameter about the point covers its entire cell, so the logarithmic ratio is ≤1/j+o(1)). The law is non-atomic. Its actual ball witnesses at every saved generation have true cylinder traces confined to its respective parent vertical interval, itself inside |v|<1/8; this follows from the exact whole-cylinder power formula (3) of 78, not a sample-only separation.

Take independently a fixed uniform positive-area probability μ_a on a regular patch of the **same circular cylinder** in that angular arc but with v∈[1/2,3/4]. This is supported in the same larger compact chart, and its lower joint local dimension equals two almost everywhere by the bounded positive area density. Use

    μ_p = p μ_h+(1−p) μ_a  for p∈[0,1].

The two supports have a fixed positive physical vertical separation. Local masses near one support are exactly its original local masses multiplied by its mixture weight; multiplication by fixed positive constants leaves lower local dimension unchanged. Thus p_0=p and μ_p is non-atomic. Section 4 gives h,h_iid≤p.

For 0<p≤1, use the saved hard-generation local traces of 78 at inverse μ_h-mass scale R_j, with required support hits at least (1−o(1))R_j ln R_j. They cannot contain **any point** of μ_a's support, since their whole actual cylinder traces lie in |v|<1/8. They have μ_p-mass at least p/R_j, hence are heavy at inverse ratio R_j/p. All selected support hits necessarily come from the correct hard-law components, giving h(μ_p)≥lim (1−o(1))R_j ln R_j/[(R_j/p) ln(R_j/p)]=p.

For iid choose deterministic N_j large enough so every relevant generation-j hard address component has at least (1−η_j)p N_j/P_j labels with failure probability at most 2^{−j}, using the binomial Chernoff union bound with its genuine μ_p mass p/P_j (η_j↓0, η_j p N_j/R_j→∞). Then k_j=floor((1−η_j)p N_j/R_j), actual heavy-ball counts hold for all saved witnesses eventually by Borel–Cantelli, and actual selected labels must represent those same hard slots. Thus the normalized lower tends to p on the same infinite iid sequence. The p=0 case has zero coefficient by (2), and p=1 is 78 itself. This proves sharpness at every p and completes the theorem.

## Revised speculative principle (not implied outside separated charts)

It is natural now to replace the refuted smooth-coordinate/tangent invariance conjectures by the much more metric statement: perhaps for **every** compact fixed probability μ in actual R³, the leading-log measure and iid strong-ball coefficients are at most its non-atomic zero-lower-local-dimension mass. This would be sharp by the very examples here, but arbitrary three-dimensional balls outside an exactly separated analytic chart lack the one-coordinate spread mechanism. In particular the free C2 polynomial-bit/physical-gap problem may furnish a countermechanism. The universal assertion is a conjecture, not the theorem proved above.

## Independent exact cover control

check.js tests the discrete weighted counterpart of the marginal greedy cover, including clustered, diagonal, alternating-coordinate and gridded stocks, actual closed-interval nonoverlap, product boxes with overlap, and the low-mass-box union estimate. For each point in a remaining heavy box it directly counts the actual small Euclidean metric ball and checks that the box's mass is inside. This is an independent finite control of (3)–(4), not a proof of asymptotic Frostman or sharp coefficients. The true cylinder witness/mixture vertical-window geometry was independently checked in packet 78 and is reused unchanged. Exact replay: {"checks":175564,"weightedStocks":100,"coverTests":900,"marginalHeavyCenters":58369,"pickedCenters":8582,"boxCovers":29932,"badPoints":43051,"heavyBoxPoints":42884,"emptyBadTests":114,"maxBoxes":224}.
