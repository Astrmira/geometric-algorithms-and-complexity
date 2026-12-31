# C2: precision-free rich ordinary-ball incidence at bounded physical label-pair codegree

## 1. The full low-codegree statement (not the unrestricted net problem)

For every fixed \(\epsilon>0\) there exist constants \(k_0,C_\epsilon\) with the following property. Let P be N distinct arbitrary real physical points in R³, and an indexed family of actual ordinary open-ball traces, each containing at least \(k\ge k_0\) labels. Let \(\lambda\ge1\) bound the number of indexed rows containing any pair of distinct actual stock labels. Then, with no restrictions on data or query bit length, metric spread, radius, minimum distance, coordinate precision, or absolute scale,
\[
                 \boxed{\quad M\le C_\epsilon\,\lambda (N/k)N^\epsilon .\quad}
\tag{1}
\]
The constants are independent of λ. In particular at \(k=\Theta(\ln N)\), bounded label-pair codegree forces \(M\le N^{1+o(1)}\). Thus the low physical point-pair codegree route to polynomial average degree is ruled out even on arbitrary real free sphere traces. This directly addresses the low-codegree portion of the C2 frontier (the consequence after note 103's main bit-bounded theorem). It does **not** claim its more general pairwise-small-relative-row-overlap theorem without the point-pair codegree hypothesis, nor the original C2 full strong-net question/high-overlap route, or the C1 all-threshold question. The pair-codegree assumption is used substantively to color the conflict of row pairs sharing two actual labels; we do not silently substitute small fractional overlap for it.

We first prove a more raw bound. Fix a target \(\epsilon_0>0\), and suppose all rows have between \(k_*=k_*(\epsilon_0)\) and K actual hits. Then
\[
                     M\le C_{\epsilon_0}\lambda(1+K)^2N^{1+\epsilon_0}.
\tag{2}
\]
For any row bank with sufficiently many physical marks, the extraction below assigns every row not already countable by a local dispersed-cube witness to the radial-block incidence theorem of c2_radial_block_convex_sign_transfer_entropy. That theorem works on arbitrary angular combs and uses the order-only common-height argument. No stability or finite-precision assumption from the exact-empty-contact reconstruction packet enters this proof.

## 2. Fix constants in the correct order

All constants are chosen before the physical stock and before the queried ball bank.

* For the radial incidence theorem just cited, choose its height-entropy color count \(m_c\), terminal size \(m_0\), and exponents \(\theta_0,\theta_r>0\) small enough that its bound holds with exponent \(\epsilon_0\). In particular its proof chooses \(h_2(8/m_0+100/m_c)\) small and \((1+\theta_0+m_c\theta_r)/(1-h_2(8/m_0+100/m_c))<1+\epsilon_0\). Let \(L_{\rm rad}=(m_c-1)^{\lceil1/\theta_r\rceil+1}+1\) be its fixed required number of distinct radial blocks. Its radial geometric base is \(B=16\).
* Put \(a_{\rm rel}=2^{-20}\), a fixed small relative metric contraction radius (called \(a_{\rm rel}\) to distinguish it from an eventual physical apex). This ensures \(2a_{\rm rel}\ll1/100\) and \(1/(12\sqrt3 a_{\rm rel})>B^2\).
* For the horizontal-dispersion incidence theorem c2_normalized_score_cancellation_two_projections with target \(\epsilon_0\), choose its rank exponent and entropy parameter first. In its proof the horizontal contamination \(\xi>0\) is chosen via \(2D\xi/\mu<\eta/100\) and \(\xi<1/(2D)\), where D,\(\mu,\eta\) depend on that target exponent, **not on the horizontal distance \(\rho\)** or on the cardinality of a fixed frame palette. Thus choose such a fixed ξ now. Choose \(0<\nu<\xi^2/16\) and then \(\rho>0\) sufficiently small relative to \(a_{\rm rel}\xi^2\) (and <1/8). Choose a sufficiently dense finite uniformly spaced horizontal rotation palette, about each of the six signed coordinate axes, so that \(2\nu+C_1\rho/a_{\rm rel}+4/L_{\rm rot}<\xi^2\), with C₁ the absolute angular collision constant of §3. These choices define the finite frame palette. The horizontal-dispersion theorem's remaining constants can then be set: choose its shallow threshold \(\sigma>0\) as small as needed (also \(\sigma/1000<a_{\rm rel}/100\)) and its required number \(L_{\rm loc}\) of physical marks. Choose \(L_{\rm deep}\) for the rank-box affine-witness theorem at squared-power threshold \((\sigma/12)\operatorname{diam}(\text{cube})^2\) and exponent \(\epsilon_0\). Decreasing σ only changes these fixed thresholds.
* In the stock-apex library use mass ratio \(B_A=\max(2,\lceil N^{\theta_0}\rceil)\), so its number of size bands is \(1+\lfloor\log_{B_A}N\rfloor\le D_A=\lceil1/\theta_0\rceil+2\) for all N≥2. Choose a fixed number of shrink steps \(T_*=27D_A(12L_{\rm rad}+2)\). Put \(m_* =2\max(L_{\rm loc},L_{\rm deep},3)\).
* A ball's bounding cube will be partitioned into a fixed number \(C_{\rm init}=20000^3\) of small cubes. Finally choose \(k_*\ge C_{\rm init}m_*\nu^{-T_*}\) (round up to an integer). No attempt is made to optimize these constants. They may be enormous but are fixed at any target ε₀.

If a theorem's stated constants are increased or its dispersion thresholds decreased after a fixed frame change, the choices above already allow those changes: the horizontal contamination bound and exponent are independent of the frame count, and the final finite size thresholds are chosen last.

## 3. Metric nonconcentration in any small actual row subset gives a counted row

For a true ball B of center c, positive radius R and ≥\(k_*\) physical hits, its bounding cube of side 2R centered at c contains all hits. Divide into \(20000^3\) cubes of side \(R/10000\), with any deterministic boundary convention. Retain a subset \(S_0\) of its actual marked hits in a most populated cube, so \(|S_0|\ge |B\cap P|/C_{\rm init}\). Any nonempty later subset of \(S_0\) has Euclidean diameter \(d\le\sqrt3 R/10000\).

For an arbitrary such subset S of size at least \(m_*\), write d for its true positive diameter and choose any actual marked \(p_0\in S\) as local origin. Every orthonormal cube centered at \(p_0\) of halfside d contains S, since \(\|p-p_0\|\le d\). Suppose S is metrically dispersed in the following fixed relative sense:
\[
       \text{every closed Euclidean ball of radius }a_{\rm rel}d
                   \text{ contains fewer than }\nu |S|\text{ of its labels}.
\tag{3}
\]
We show that this original indexed row falls under either the arbitrary-scale deep affine witness or the horizontal-dispersion count, with the whole original row trace retained as the actual row universe.

Let \(g_B(p)=R^2-\|p-c\|^2>0\) on actual S. If at least half of S has \(g_B(p)\ge\sigma d^2\), use the earlier rank-box deep affine witness in the axis cube centered \(p_0\) of halfside d, diameter squared \(12d^2\). At least \(L_{\rm deep}\) real marks satisfy its threshold. This includes the case \(\|c-p_0\|\le R/2\): since d≪R, all S then have \(g_B\ge R^2-(R/2+d)^2>R^2/2\ge\sigma d^2\) (take σ≤1). Thus unless already counted, \(\|c-p_0\|>R/2\) and more than half of S has shallow true positive power \(g_B<\sigma d^2\).

Choose the largest absolute coordinate of \(c-p_0\) as positive z, using a signed orthonormal coordinate permutation. In normalized physical coordinates \(u=(p-p_0)/d\) the true positive score divides by the positive \(2|(c-p_0)_z|d\); it has the form
\[
 f(u)=z-\alpha x-\beta y-\kappa Q(u)-\tau,\qquad
 \kappa=d/(2|(c-p_0)_z|)\le\sqrt3 d/R\le 3/10000<1/1000 ,
\]
where \(Q(u)=\|u\|^2\) and \(|\alpha|,|\beta|\le1\). After any horizontal rotation about this z, the horizontal coefficient norm remains ≤\(\sqrt2\) and hence each absolute coefficient <2; κ and the physical origin/halfside do not change. The shallow selected marks obey \(0<f<\sigma\kappa\). All still fit the halfside-d cube under every such rotation.

Retain only these shallow marks, more than half of S. In normalized coordinates (3) bounds the fraction in any radius-\(a_{\rm rel}\) ball by at most \(2\nu\). For two independently sampled such marks u,u' with \(\|u-u'\|\ge a_{\rm rel}\), the actual score identity gives
\[
 |\Delta z|\le 2\sqrt2\|\Delta(x,y)\|+
       (2\sqrt3/1000)\|\Delta u\|+\sigma\kappa.
\]
Use the stronger original coefficient norm if desired; the displayed bound already suffices. Since \(\sigma\kappa<a_{\rm rel}/100\) and \(\|\Delta u\|\le\|\Delta(x,y)\|+|\Delta z|\), their xy distance is at least \(a_{\rm rel}/5\). This is a statement about the real shallow ball marks, not arbitrary stock directions. A near pair has probability ≤\(2\nu\). For a far pair, over the equally spaced fixed horizontal rotation axes, the fraction with projected x difference at most ρ is ≤\(C_1\rho/a_{\rm rel}+4/L_{\rm rot}\): the relevant cosine magnitude is ≤\(5\rho/a_{\rm rel}<1/2\), whose angular set is a finite union of intervals of total length \(O(\rho/a_{\rm rel})\), plus endpoint discretization at most four axes. Thus some fixed rotation has independent-pair x collision probability <\(\xi^2\). A closed interval of length ρ containing marked fraction b would contribute probability at least \(b^2\) to that collision event. Every such interval hence contains fraction at most ξ.

The retained shallow marks, at least \(m_*/2\ge L_{\rm loc}\), now satisfy all hypotheses of the earlier horizontal-dispersion theorem in this actual local ball cube and the chosen frame palette. That theorem counts the original row, with all actual labels used for overlap/codegree and false-hit checking. Likewise the deep witness uses the entire stock, not a reduced row interpreted as a new ball. Consequently every row possessing any subset S⊂S₀ of size≥m_* satisfying (3) is among at most \(O_{\epsilon_0}(\lambda(1+K)^2 N^{1+\epsilon_0})\) rows. Take the union of the two countable subclasses as one counted bank.

## 4. If not counted, extract real far marks on a long shrinking spine

Consider any original row not in the preceding counted bank. Starting at S₀, for each of \(T_*\) steps the current subset \(S_i\) has at least \(m_*\) real labels (by the choice of initial \(k_*\) and the retention below), true positive diameter \(d_i\), and fails (3). Choose one physical ball of radius \(a_{\rm rel} d_i\) containing at least \(\nu |S_i|\) selected labels, and retain those as \(S_{i+1}\), so
\[
     |S_{i+1}|\ge\nu |S_i|,\qquad d_{i+1}\le2a_{\rm rel}d_i .
\tag{4}
\]
In particular they are proper nested mark subsets, all originally genuine hits. The lower cardinality threshold is valid at every step by the fixed inequality \(k_*/C_{\rm init}\ge m_*\nu^{-T_*}\). Even the final \(S_{T_*}\) is nonempty.

For each step i choose any label \(r\in S_{i+1}\). A diameter-realizing pair of S_i has at least one endpoint \(p_i\) at distance ≥\(d_i/2\) from r. This is the actual far mark of step i; it is not in S_{i+1} because that subset has diameter ≤\(2a_{\rm rel}d_i<d_i/2\). All \(p_i\) are therefore distinct. For any fixed deepest tip label \(p_*\in S_{T_*}\subseteq S_{i+1}\),
\[
                  d_i/2-2a_{\rm rel}d_i\le\|p_i-p_*\|\le d_i .            \tag{5}
\]
This uses a true diameter and the triangle inequality, not merely parent/child cell side lengths. It avoids the boundary problem of near-coincident marks assigned to neighboring spatial cells.

## 5. Fix all spatial trees in advance, and assign a deterministic apex of bounded stock multiplicity

Here is a self-contained finite system of 27 nested dyadic grids, independent of the rows. In one dimension at scale \(2^j\) use endpoints \(2^j(k+\alpha_j)\), \(k\in\mathbb Z\), for a shift choice \(s\in\{0,1,2\}\) with \(\alpha_j=(-1)^j s/3\) (integer residues are immaterial). The boundaries of a consecutive parent grid scale are boundaries of the child grid, because \(2\alpha_{j+1}-\alpha_j=-3\alpha_j\) is an integer. At each scale the three shift choices modulo the side length are separated by its third. In three dimensions take the independent three shift choices per axis, giving 27 nested cube grids. Half-open cubes define their stock partitions.

For every finite set of diameter d>0, take the dyadic side length \(l>3d\), \(l\le6d\). Each coordinate-extrema interval has length ≤d<l/3. It intersects boundaries of at most one shift choice in that coordinate modulo l, since the three sets are separated by l/3. Choose a shift with no such boundary in each coordinate. Thus one of the 27 grid cubes of side ≤6d contains the entire set (indeed away from its chosen boundaries). This is the only padding property needed.

For each grid, build its fixed finite stock partition tree of all nonempty cubes from some common top scale of side strictly greater than \(6\,\operatorname{diam}(P)\) down to a bottom scale of side smaller than the minimum positive stock-label infinity distance. If no one top cell contains P, use an artificial root whose children are the occupied top cells. The top bounding stock coordinate spans are smaller than the chosen side, so at most eight occupied top cells occur. The bottom cells hold at most one label. This tree includes every cube offered by the preceding padding for a subset with ≥2 marks: its side is below the top scale and it cannot be below the single-label bottom scale. The tree may have arbitrarily many unary geometric levels; this is harmless because the stock-apex library of c2_projective_angular_stock_apex_library uses only mass bands. In each tree split into components of adjacent same size band \([B_A^j,B_A^{j+1})\). Its terminal nodes have disjoint stocks of cardinality ≥lower band size, so each component has fewer than \(B_A\) such terminals. Choose one actual stock apex from each terminal and group it with that component's full root stock. Every label belongs to at most one component root per band, hence at most \(B_A D_A=O_{\theta_0}(N^{\theta_0})\) groups per tree. The finite union over the 27 grids has the same exponent bound. This is a fixed library independent of the row choices and of all raw depth. If N is too small to support the rich-row threshold, the desired bound is vacuous or trivial.

For each shrinking subset \(S_i\) of §4, choose one padded grid cube \(Q_i\) of side ≤\(6d_i\) containing S_i. Its side is at least \(d_i/\sqrt3\). By pigeonhole at least \(T_*/27\) of the chosen step cubes use one fixed grid. Within that subsequence, any later step j>i has side at most \(6d_j\le12a_{\rm rel}d_i<d_i/\sqrt3\), so its cube is strictly smaller. They share the actual deepest tip \(p_*\), hence nesting of cubes in that *same* grid yields actual containment \(Q_j\subset Q_i\) (including their stock sets). They lie on one downward path of the fixed grid tree. The chosen cube assignments are not required to be nested across different grids.

Among this fixed-grid subsequence, another pigeonhole over the at most \(D_A\) stock-size bands gives at least \(12L_{\rm rad}+2\) selected steps with nodes in one band. The visited same-band portion of this path lies in one connected component, since stock sizes are nonincreasing on the path. Let \(i_*\) be their latest index, \(Q_{i_*}\) its chosen node. Pick a same-band terminal descendant of that node (which exists since the component is finite). Its deterministic chosen actual stock apex a lies in \(Q_{i_*}\), and the corresponding library root stock contains every far mark \(p_i\) of the selected steps. The apex is *one of the preassigned library apices*, not a new continuously chosen one per row.

Drop the last far mark \(p_{i_*}\). For all earlier selected i, the deepest physical tip p_* and a are in \(Q_{i_*}\), so \(\|a-p_*\|\le6\sqrt3 d_{i_*}\le12\sqrt3 a_{\rm rel}d_i\), where the contraction constant \(a_{\rm rel}=2^{-20}\) is denoted distinctly here from the physical apex a. Together with (5) and \(d_{i+1}\le2a_{\rm rel}d_i\), this proves
\[
                         d_i/3\le\|p_i-a\|\le 2d_i .            \tag{6}
\]
The lower bound uses \(1/2-2a_{\rm rel}-12\sqrt3 a_{\rm rel}>1/3\). In particular all earlier far marks are different from a. For earlier i<j, their infinity-norm radial coordinates relative to the same apex thus satisfy
\[
 \frac{\|p_i-a\|_\infty}{\|p_j-a\|_\infty}
 \ge \frac{d_i/(3\sqrt3)}{2d_j}
 \ge\frac1{12\sqrt3 a_{\rm rel}}>B^2.                            \tag{7}
\]
These are real physical radial distances, not stock rank proxies or unsupported assumptions of radial separation.

Assign each of these ≥\(12L_{\rm rad}+1\) marks a dominant signed coordinate chart relative to this common actual apex, breaking ties arbitrarily. Its positive x equals its infinity-norm distance in the chosen permuted coordinate frame. At least \(1/6\) are in one fixed chart. Their x ratios (7) imply they occupy distinct radial annuli \([B^j,B^{j+1})\); at least half use the same annulus parity. Thus at least \(L_{\rm rad}\) distinct radial blocks of this one library stock/apex/chart/parity contain real hits of the original row. The entire stock in a block can have arbitrary geometry and conditioning, and no requirement is made that all its points are selected far marks.

The radial-block theorem counts this original row (it accepts an arbitrary row radius, even one containing the apex, and uses actual globally retained full trace overlaps). This completes the extraction: every row with at least \(k_*\) original labels is either among the local counts of §3, or belongs to the new radial theorem with one bounded-multiplicity deterministic apex. Sum these independent bounds to obtain (2). At no step was the original row's actual hits replaced by a subset treated as a new physical ball; all selected subsets are certificates of eligibility, and all overlap, pair codegree, strict exclusive signs and shallow counts use the true row universes. In particular arbitrary mark fraction losses during shrink/spine steps do not break the entropy hypotheses because its radial theorem colors actual rows with ≥2 shared labels, then takes a fixed number of distinct selected colors under true pairwise overlap ≤1.

## 6. From the raw count to (1)

First, every original row with ≥k hits can be made an actual open ball with exactly k hits, all from its original trace, without losing the upper bound λ on physical co-occurrence. Indeed shrink its radius slightly so original hits stay strictly inside and all original misses are strictly outside; perturb its center sufficiently little to preserve these strict classifications while avoiding finitely many bisector planes (all distances now distinct); and choose a radius strictly between the kth and next distance among its original hit inventory (if all original hits are retained, just use the strict perturbation ball). The new row trace is a subset of the original actual trace. Coincident new traces are indexed and pair codegree still bounds their multiplicity when k≥2. This preprocessing is solely for the general incidence theorem and not used for the extraction argument above.

Choose \(\epsilon_0<\epsilon/2\) and use the fixed \(k_*=k_*(\epsilon_0)\) as \(k_0\). If \(k_0\le k\le D\ln(2+N)\), with sufficiently large fixed absolute D, apply (2) to the equal-size rows with K=k. Since \(k^3\le O_D((\ln(2+N))^3)\), absorb this factor into the strict exponent slack, giving \(M\le C_\epsilon\lambda(N/k)N^\epsilon\).

For \(k>D\ln(2+N)\), independently retain physical labels with probability \(D\ln(2+N)/k\). Every distinct original actual trace of size k has binomial sample mean \(D\ln(2+N)\). There are only polynomially many distinct ordinary-ball trace subsets on N labels, irrespective of the number of indexed duplicates λ: in the four-dimensional real query parameter space \((2c_x,2c_y,2c_z,b)\), \(b=R^2-\|c\|^2\), membership is \((2c)\cdot p+b-\|p\|^2>0\), so the N stock equality hyperplanes have at most \(\sum_{j=0}^4 {N\choose j}\) open full-dimensional cells. Any open-ball trace is represented by such a strict sign region after a sufficiently small downward perturbation of b (preserve all strictly positive labels, and make zero misses strictly negative); the radius constraint does not increase the bound. Thus by standard binomial tails and a union bound over distinct traces, for sufficiently large absolute D there is an actual sampled stock on \(N'\le 2DN\ln(2+N)/k\) labels in which every k-trace has between \(D\ln(2+N)/2\) and \(2D\ln(2+N)\) labels. The stock-size estimate follows by the same tail bound since the expected stock size is ≥D ln(2+N). The sampled rows are still genuine actual balls on that substock and all actual physical label-pair codegrees remain ≤λ. For sufficiently large N their minimum trace size exceeds fixed \(k_*\). Apply (2) with \(K'=O(\ln N)\) (its proof required only the fixed lower threshold, not a relationship of K' to \(N'\)). This gives
\[
 M\le O_{\epsilon_0}(\lambda(\ln(2+N))^2
     (N\ln(2+N)/k)^{1+\epsilon_0})
    \le O_\epsilon(\lambda(N/k)N^\epsilon)
\]
by \(N/k\le N\), absorbing the polylog in the slack. A finite initial range of N is covered by enlarging \(C_\epsilon\) using elementary pair counting \(M{k\choose2}\le\lambda{N\choose2}\), valid at k≥2 and uniform in λ. This proves (1).

## 7. Novelty, prior support and caution

The bit-bounded note 103 used a limited number of spatial/strip shrinks and bit-controlled absolute-scale codes, and its corollary for bounded physical pair codegree excluded polynomial average degree under log-coordinate bits. Here §3 uses the two-projection normalized-score cancellation theorem to cover the horizontal metric-dispersed case without any scale codes. §4–5 turns the opposite spatial comb into finitely many truly separated radial scales around a single preassigned apex, using shifted dyadic padding and mass bands to remove arbitrary location and tree depth. The radial-block entropy theorem uses strict convexity of \((x(1+Y^2+Z^2),1/x)\) across separated blocks, order-only affine sign transfer instead of numerical height cuts, and shared rank color blocks extracted at bounded rank-tree depth. These results provide an arbitrary-real low physical label-pair codegree proof. No angle conditioning, bit-height, minimum separation, rowwise shear reconciliation, or approximate physical sign realization is required. The earlier two-sided margin debt is not needed for the final radial case, though its physical controls remain valid.

The original note 103 also has a theorem under sufficiently small *relative pairwise row intersections* without imposing a physical label-pair codegree cap. Our proof does not give that more general statement: the selected radial marks may be a tiny fixed subset of a growing row and only the low physical pair-codegree conflict coloring guarantees their actual overlap bound. Nor does (1) rule out high-overlap constructions for strong-net lower bounds, prove all-scale C1, or solve the full C2 net problem. It specifically closes the free-real low point-pair codegree incidence branch. Exact replays for the radial sign-transfer/canonical grouping proof and the geometric comb extraction are separate from these analytic arguments; no finite replay is treated as a proof of (1).


## 8. Independent exact controls and a C6 consequence

The radial companion proof plus exact replay verifies true physical origin-normalized rows, exact secant convexity across radial blocks, arbitrary within-block affine sign transfer, common robust projected hulls via rational clipping of all survivor-hull chord constraints, actual height separators and middle-triple differences. The present companion independently checks real shrinking comb marks generated by exact true sphere powers, finite one-third grid padding (including translated stock deliberately near grid boundaries), true diameter contractions, fixed grid nesting, full nonempty dyadic trees down to actual minimum stock separation, mass-band disjoint terminal stocks and per-label multiplicity, a deterministic terminal apex's actual proximity to the final cube, and the strict separated radial ratios of the earlier true far marks. It checks metric and horizontal spreading on a separate true shallow physical sphere bank and deep margins on another actual ball. These finite tests use smaller constants than the conservative theorem's entropy thresholds; they verify the geometric/reconstruction identities, not that the enormous required initial k has been experimentally reached.

A direct independent C6 consequence (suggested by the separate C6 audit) is worth recording. Let N distinct vertices of an inscribed four-dimensional convex polytope lie on S³, and suppose its rich facets have at least k vertices each and physical vertex-pair codegree at most λ in the selected facet bank. Choose any stock vertex as stereographic pole o. For a facet not containing o, its supporting hyperplane equality cap selects precisely its facet vertices. Slightly enlarge that cap to a strict spherical cap, by an amount below the minimum stock gap to all its other vertices and below the gap to the pole; its closure still avoids the pole. Stereographic projection from o maps that strict cap to an actual ordinary open Euclidean ball on the other N−1 vertices, with exactly the original facet's label inventory. The prescribed pair codegree is unchanged. Apply (1). Facets containing the pole separately share it and at least k−1 further labels, so pair counting bounds them by \(\lambda(N-1)/(k-1)\). Thus the total selected rich-facet bank satisfies \(M\le O_\epsilon(\lambda(N/k)N^\epsilon)\) for \(k\ge k_0(\epsilon)\). This excludes a growing-arity rich-facet low-codegree route on arbitrary inscribed 4-polytopes, not tetrahedral k=4 facets or the original C6 independence conjecture.
