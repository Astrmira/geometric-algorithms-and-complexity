# C1/C2 geometric direct sums: four partial clouds, and an exact guarded amplification

This note addresses the cross-cloud mixing obstruction in amplifying finite ball-net results. The first theorem is about arbitrary strong nets on real finite three-dimensional point sets; the stronger exact second theorem has a prescribed four-point guard per cloud and **does not** assert the same price for unrestricted nets. Neither solves v5's growing critical window.

## 1. A quantitative four-partial-cloud direct sum for free points

**Theorem.** Given \(m\ge1\) fixed finite nonempty stocks \(P_i\subset\mathbb R^3\), each can be scaled by a sufficiently small positive similarity and placed near
\[
 c_i=(i,i^2,i^3),\qquad i=1,\dots,m,
\]
to form a single actual point set \(P=\bigcup_i Q_i\) with the following properties:
1. Each physical open-ball trace of each \(P_i\) has a witness on the global set intersecting only its own copy \(Q_i\).
2. Every open ball partially cuts at most four copies (partial means having at least one site inside and at least one outside).
3. For every integer threshold \(k\ge1\),
\[
\sum_i\tau_k(P_i)\le\tau_k(P)
\le\sum_i\max\{1,\tau_{\lceil k/4\rceil}(P_i)\}.
\]
Here \(\tau_k=0\) when \(k\) exceeds stock size. The maximum with 1 is needed so that no whole copy can be missed. These estimates do not assume angular order, near-coplanarity, or a radius bound on query balls.

**Proof of the first property.** Every finite stock has finitely many ball traces. For each choose one finite-radius physical witness (the empty trace is unimportant). Let \(M\) majorize all their center norms plus radii, and all site norms, relative to the local origins. Scale each cloud and each of its finite witness balls by a common factor smaller than \(1/(4(1+M))\), and translate to its center. Every witness and every point is then within distance \(1/4\) of its own center. Distinct centers are separated by more than 1. All local traces are therefore witnessed in isolation. This argument uses the whole finite witness family, not a bound on arbitrary mixed-ball radii.

**Proof of the second property.** It suffices to place each site's coordinates within \(\epsilon=1/(2^{18}m^{27})\) of its center. Write an arbitrary open physical ball as \(f(x)<0\), with normalized coefficients
\[
 f(x)=\alpha\|x\|^2+u\cdot x+b,\quad
 \alpha>0,\quad\|(\alpha,u,b)\|_\infty=1.
\]
On every cloud the difference between site and center power is at most \((6m^3+6)\epsilon\le12m^3\epsilon\), using \(\epsilon\le1\). Hence a partial cut forces \(|f(c_i)|\le12m^3\epsilon\). Any five rows
\[
 (\|c_i\|^2,c_{ix},c_{iy},c_{iz},1)
\]
are linearly independent over the reals. Indeed, after elimination of the \(t^2\) term in the first coordinate, these evaluate polynomials spanning \(1,t,t^2,t^3,t^4+t^6\) at five distinct positive integers. A nonzero linear combination with a nonzero coefficient on \(t^4+t^6\) cannot have five distinct positive roots by four applications of Rolle's theorem, since its fourth derivative is a nonzero multiple of \(24+360t^2\). A nonzero polynomial of degree at most three cannot either. Each such matrix has nonzero integer determinant, entries at most \(3m^6\) in absolute value, and each cofactor is bounded by \(24(3m^6)^4\). Therefore its inverse has maximum row-sum norm at most \(120(3m^6)^4\). Five partial clouds would force
\[
 1\le120(3m^6)^4\cdot12m^3\epsilon
   =116640m^{27}\epsilon<1,
\]
a contradiction. The case \(m<5\) is immediate. This also controls almost-planar enormous-radius balls; homogeneous normalization is what removes a radius cutoff. If desired, one can choose the scaling strictly smaller and independently perturb center/copy positions by sufficiently small positive amounts, retaining the strict determinant and separation margins.

**Net bounds.** For the lower bound, a global \(k\)-net restricted to each isolated copy must hit all local depth-\(k\) traces. For the upper bound, put one local net at threshold \(s=\lceil k/4\rceil\) in each copy, adding one arbitrary mark if the local net is empty. A global ball missing all marks cannot wholly contain any copy, and enters at most four partial copies, each with at most \(s-1\) sites. Its depth is at most \(4(s-1)<k\). This proves the claimed upper bound.

The count four is sharp for generic small clouds: take a circumsphere through any four of the centers. Place two local sites infinitesimally inward and outward on each center's radial line. The ball cuts all four of the clouds. In the replay, eight moment-curve centers have 56 nonzero five-row lift determinants (smallest absolute value 40608); an explicit rational supporting sphere and radial factors \(1\pm2^{-140}\) give four proper splits within the stated epsilon. This does not show that the factor four in the transversal-number inequality is sharp.

**Unrestricted nesting consequence.** In particular, repeat \(m\) copies of the 24-site seed-9 dyadic obstruction (local \(\tau_4=11,\tau_8=5\)). On the actual unguarded geometric union, any nested pair of nets \(S_8\subseteq S_4\) has
\[
                  |S_4|+|S_8|\ge17m .
\]
For each copy, its restricted pair is nested and consists of legitimate individual local nets, so it cannot attain both local minima: its sum is at least 17. This only bounds the **absolute** total of the two global costs. In particular it does not yet bound their overhead relative to the *unrestricted global separately optimal* nets, whose costs can already increase because of mixed balls. For seed 12, the absolute lower bound is \(18m\). This distinction is essential.

## 2. Exact geometric decoupling with four prescribed hull guards

There is a stronger mixing elimination if one is permitted to prescribe four marked sites per copy. The following result gives a useful controlled model and an explicit limit on what should be inferred without such guards.

Let \(P_i\) have all coordinates bounded by 31 in absolute value and contain finitely many sites in ordinary and lifted general position. For the two stocks at issue, the strict witnesses in the preceding dyadic result all have ball-parameter coordinates bounded by \(2^{35}\), and hence their center norm plus radius is \(<2^{38}\). Set \(L=2^{40}\), and add four guard sites at
\[
 L(1,1,1),\ L(1,-1,-1),\ L(-1,1,-1),\ L(-1,-1,1)
\]
around each cloud. Translate complete clouds by \((40Li,0,0)\). These are ordinary finite point sets; guard marks are simply required in the definition of a **guarded net**. In each block the tetrahedron contains a ball of radius \(\delta=L/2\) around every original core site \(q\), and every guard lies within distance \(D=2L\) of \(q\). This follows from the facet slack (at least \(L-93\) in the normals of length \(\sqrt3\)), and \(\|q\|\le54\). The replay checks all 96 inequalities of each kind for each stock.

**Guarded-ball lemma.** Suppose an open ball of center \(z\) and radius \(\rho\) contains a core point \(q\), while missing all four of its guards. Writing \(d=z-q\), for every guard \(v\)
\[
 2d\cdot(v-q)<\|v-q\|^2,
\]
because \(\|z-q\|<\rho\le\|z-v\|\). By the inner ball around \(q\), at least one guard has \(d\cdot(v-q)\ge\delta\|d\|\). Thus \(\|d\|<D^2/(2\delta)=4L\), and \(\rho\le\min_v\|z-v\|<6L\). All sites included in the ball have distance less than \(10L\) to \(q\), whereas points of other complete blocks have distance at least \(36L\). Thus every nonempty ball that misses all prescribed guards is confined to one core stock. The converse witness availability is also exact: the old strict local witnesses lie within radius \(2^{38}<L\) of their core origin, avoiding its guards and all other blocks.

It follows that every guarded global net is precisely the collection of four guards in each block together with an independent local net on each core, for the same unscaled threshold. Consequently
\[
    \tau_k^G(P)=4m+\sum_i\tau_k(P_i).
\]
This proof accounts for all mixed balls, including unbounded query radii. It does not pretend that mixed traces never exist: the independent replay exhibits a ball centered halfway between two blocks containing both complete 24-site cores, together with two guards from each block.

**Exact amplified guarded nested price.** For seed 9 local optima at 4 and 8 are incompatible, but adding one mark to the 4-net *or* one mark to the 8-net allows a nested pair. This was verified directly on the complete two-depth physical trace banks. For \(m\) identical guarded copies write \(a=15,b=9\) (local sizes including guards). In any nested pair, in each block one of the two net sizes must exceed its optimum by at least one. Assign each block that pays extra at the smaller threshold to one class; there are \(j\) such blocks. Others pay extra at the larger threshold. Thus the exact overhead in minimax multiplicative nesting is
\[
 \min_{S_8\subseteq S_4}\max\left\{\frac{|S_4|}{am},\frac{|S_8|}{bm}\right\}
 =1+\min_{j\in\{0,\dots,m\}}\max\left\{\frac{j}{am},\frac{m-j}{bm}\right\}.
\]
The inequality in the lower direction follows by counting local excesses. Equality follows by using the one-extra-at-4 witness in \(j\) blocks and the one-extra-at-8 witness in all others. The continuous intersection of the two expressions is \(j=am/(a+b)\); checking the adjacent integers yields the discrete optimum. The limiting price is exactly \(1+1/(a+b)=25/24\); it is attained for multiples of 24. For seed 12 the analogous \(a=15,b=10\) gives \(26/25\), attained for multiples of 25. The replay checks all allocations for \(m=1\) through 100 and both seeds, against formula-based rounding.

All these guarded constructions can be made fully general position by small independent perturbations: local strict trace witnesses and cluster separation have strict margins, tetrahedral inclusion of core sites is strict, and avoidance of all guards in each specified witness is strict. Perturb within these margins and avoid the finite determinant zero sets. The guarded lemma continues to hold, for example with slightly smaller delta and slightly larger D; the separation budget retains ample slack.

**Limitations.** The first theorem and its absolute nested-sum obstruction are unrestricted ordinary three-dimensional geometry; the second theorem imposes fixed guard marks. Removing the guard condition while preserving the sharp individual costs is not justified. Moreover thresholds 4 and 8 do not stay in the v5 central window as the number of copies tends to infinity. Thus the guarded constant price is not a solution to the unguarded all-threshold window problem. The direct-sum proof identifies two precise remaining issues: automatic accounting of guard marks in independent optimum nets, and scale dilation with control of within-cloud partial cuts.
