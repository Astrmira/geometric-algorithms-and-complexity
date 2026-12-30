# C2 ten-equation bare first moment: all fixed systems and every compact family away from the complete-first-jet locus

This is the precise global consequence of the new parabolic rank-one chord-crossing endpoint and the previously established uniform local moving-jet results. It closes the **entire fixed-system** question (with constants allowed to depend on the fixed system) and gives a **uniform moving-system theorem on every compact subset separated from the complete-first-jet locus**. It also completes the near-normal collapsing-plane subfamily on that locus using the normalized noncollapsed two-sphere reduction. The full uniform moving ten-equation problem on the whole Grassmannian is not yet claimed: sequences approaching complete first jets with genuinely transverse original query normals still have unresolved regimes.

## 1. Statements and quantifiers

Let $\mathcal H$ be the fourteen-dimensional hyperplane of symmetric $5\times5$ real matrices perpendicular to $G=\operatorname{diag}(-1,1,1,1,1)$. For $x\in S^3$ put $X=(1,x)$ and $V(x)=XX^{\mathsf T}\in\mathcal H$. A system of ten orthonormal quadratic restrictions on $S^3$ corresponds to a four-dimensional orthogonal evaluation complement $W\in\operatorname{Gr}(4,\mathcal H)$. Use the true Frobenius residual
\[
                         \delta_W(x)=\operatorname{dist}(V(x),W);
\]
it is the Euclidean norm of the ten orthonormal evaluation values, uniformly equivalent (within $\sqrt{10}$) to their maximum absolute value. Choosing any other fixed equivalent normalized coefficient norm only changes absolute constants.

Fix $K>0$ and a finite stock of $N$ labeled actual sphere sites, under the bare mean constraint $N^{-1}\sum_i\delta_W(x_i)\le K\gamma$, with $\gamma>0$. Consider all actual affine scores $n_q\cdot x-k_q$ with $\|n_q\|\le1$ and separation $|n_q\cdot x_i-k_q|\ge\gamma$ on the original labels. At integer heavy threshold $k\in[1,N]$ let $R=N/k$.

Write
\[
 \mathcal J=\{W_*(x):x\in S^3\},\qquad
 W_*(x)=\operatorname{span}\{V(x),D V_x(v):v\in T_xS^3\}
\]
for the complete-first-jet locus.

**Theorem A (all fixed systems).** For every fixed $W\in\operatorname{Gr}(4,\mathcal H)$ the above stock and every permitted separated query family have a strong net of size $C_{W,K}R$. No fixed system is left outside this assertion.

**Theorem B (uniform away from the jet locus).** For every compact set $\mathcal K\subset\operatorname{Gr}(4,\mathcal H)\setminus\mathcal J$ there is a common constant $C_{\mathcal K,K}$ giving the same linear bound simultaneously for all $W\in\mathcal K$. Equivalently, for every fixed $\eta>0$ it is uniform on the closed Grassmannian subset $\operatorname{dist}(W,\mathcal J)\ge\eta$ (using any standard Grassmannian metric, e.g. difference of orthogonal projectors). More locally, for each $W_0\notin\mathcal J$ and fixed K there is a full neighborhood of that system with one common constant. No quantitative rate of deterioration as $\eta\downarrow0$ is asserted.

On the locus $\mathcal J$ itself Theorem A actually has a common constant independent of the point x, but **not yet a uniform neighborhood constant**. That distinction is important: pointwise bounds on each exact jet system and uniform bounds on all compact families avoiding them do not automatically prove uniformity on the entire Grassmannian.

A separate consequence, §6, is a uniform result for sequences approaching $\mathcal J$ with near-normal original queries bounded by a fixed multiple of their collapsing affine-plane radius, including every normalized two-sphere limiting stratum.

## 2. Algebraic exhaustion of the non-full-jet limits

A fixed W has at most four exact zeros $Z(W)=\{x:V(x)\in W\}$. Indeed for any five distinct sphere points, distinguish a given target from the other four by splitting those four into two pairs. Each pair's affine line misses the target because a line meets a sphere in at most two points. Choose an affine linear form vanishing on the pair but nonzero at the target. The product of the two linear forms is a degree-at-most-two evaluation row vanishing on all four other points but not on the target. Doing this separately for every target proves independence of the five evaluation vectors. No four-dimensional W can contain five of them.

At an exact zero $x_0$, put $P$ for the orthogonal projection in $\mathbb R^5$ onto $(1,x_0)^\perp$ and
\[
 K(W,x_0)=\{v\in T_{x_0}S^3:D V_{x_0}(v)\in W\}.
\]
Write $j=\dim K$ (to distinguish it from the heavy threshold k). The compression map $M\mapsto PMP$ on $\mathcal H$ has kernel exactly the complete first jet $W_*(x_0)$. Indeed a symmetric matrix whose compression is zero is of the form $X_0 a^{\mathsf T}+aX_0^{\mathsf T}$; its sphere-restriction relation forces $a_{\rm sp}\cdot x_0=a_0$, so $a=a_0X_0+\tilde v$ with v tangent. This is the elementary kernel computation also in **2026-12-30-0304Z-C2-exceptional-rank4-strata/proof.md**, §2.

The base V and its j independent tangent kernel derivatives lie in W and have zero compression. Conversely if a further tangent-jet linear combination is in W, subtracting its base part leaves its actual derivative combination in W, so it corresponds to a vector of K. Thus $\dim(W\cap\ker\mathrm{compression})=1+j$ *exactly*. It follows:
- If j=3, W equals $W_*(x_0)$ since those four jet vectors are independent. Conversely that complete jet has j=3 there. It is the only exact zero of such a W (also clear quantitatively below).
- If j=2, the compressed matrix subspace $\mathcal M=PWP$ is a genuinely nonzero one-dimensional line. Either it has zero intersection with $\operatorname{Sym}^2(\widetilde K)$ (the symmetric square of the two actual tangent kernel directions), or is contained in that tangent square. In the latter case a nonzero real symmetric two-by-two generator has rank one or rank two. A rank-one generator is a scalar multiple of $\tilde v\tilde v^{\mathsf T}$ for a unit $v\in K$, with its sign immaterial for the line. A rank-two generator is definite or indefinite.
- If j=0,1, it is one of the low-jet limits.

This exhaustive classification includes no hidden zero-compression line when j=2, nor any non-real signature alternatives. It is the reason the already proved local branches exactly exhaust every zero of a system outside $\mathcal J$. The map $x\mapsto W_*(x)$ is continuous (the tangent spaces and corresponding four-dimensional jet spaces vary smoothly), so $\mathcal J$ is compact and closed in the compact Grassmannian. Its semialgebraic dimension is three, as in the dimension computation cited above. Dimension is not used as a substitute for uniformity.

## 3. Exact existing local theorem ledger, including the needed mixed-zero case

The following are archive paths on the dot branch of the geometric monograph. All local statements concern true S³ affine scores with the original unit-normal bound and separated margin, not an incidence approximation.

**j=0 or 1.** [2026-12-30-0258Z-C2-moving-low-jet-neighborhood/proof.md](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/abc/2026-12-30-0258Z-C2-moving-low-jet-neighborhood/proof.md), specifically §3, produces the parameter-uniform local moving IFT and finite cubic pieces at an individual exact limiting zero. Its printed global theorem assumes all zeros have j≤1, but **the argument of §3 is local at the chosen zero**: for j=0 it uses invertible tangent derivative rows, and for j=1 uses two implicit rows and a nonzero order-at-most-four residual jet. Neither local construction uses the types or locations of any other exact zero. The global hypothesis is only used to aggregate *all* zeros in its §4. Thus a low-jet patch can legally be combined with a different already-controlled j=2 patch. The finite actual polynomial pieces satisfy error O(delta), and the cubic-vector mean lemma gives the stated logarithmic conditional cost, independently of residual-layer count.

**j=2, compressed line outside the tangent square.** [2026-12-30-T1785-c2-moving-rank4-injective-K2-linear-endpoint/proof.md](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/abc/2026-12-30-T1785-c2-moving-rank4-injective-K2-linear-endpoint/proof.md), hypothesis (1) and §§2–6. The genuinely injective compressed second-jet proof covers all actual query directions, including moving secondary cubic roots. Its reference-distance or two-actual-key vector-noise decompositions have bounded total number and give the logarithmic conditional cost.

**j=2, compressed tangent line of rank two, definite.** [2026-12-30-T1800-c2-moving-K2-definite-endpoint-quartic-obstruction/proof.md](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/abc/2026-12-30-T1800-c2-moving-K2-definite-endpoint-quartic-obstruction/proof.md), §1. The quadratic map has this rank-two line as its exact kernel, but retained real rank-one coercivity and finite secondary zeros. A secondary root can only have graph order two or three in the definite case. It explicitly uses the preceding actual affine cancellation/anchor/mean proof without change; hence the identical conditional budget estimate applies. The later obstruction in that note concerns the different indefinite rank-two class, not the claimed definite endpoint.

**j=2, compressed tangent line of rank two, indefinite.** [2026-12-30-T1845-c2-moving-K2-indefinite-curvature-endpoint/proof.md](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/abc/2026-12-30-T1845-c2-moving-K2-indefinite-curvature-endpoint/proof.md), abstract curved-score theorem, §§4–7 and its final aggregation paragraph. The genuine quartic secondary root is handled by actual curvature-controlled close/far paired pools, plus the small-score-derivative cubic class. The local physical endpoint is all-direction, with explicit stronger bound $O(R\ln(2+M_1/\gamma))$ for arbitrary conditional mean M1. It does not assume a bounded global planar approximation (the previous note disproved that mechanism).

**j=2, compressed tangent line genuinely rank one.** [2026-12-30-T1910-c2-moving-rank1-parabolic-normal-form/proof.md](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/abc/2026-12-30-T1910-c2-moving-rank1-parabolic-normal-form/proof.md), especially §§1–4 equation (11), gives the exact actual two-noise shared-coefficient parabolic score. Compatibility of its true full second jet is automatic by T0304 §4, not an extra nondegeneracy assumption. The newly proved **c2_parabolic_rank1_mean_chord_crossing_endpoint** applies without any angle, precision or overlap hypothesis, and gives quantitative cost $C(m+\sum_{\mathrm{group}}\delta_i/\gamma)/b$ on a group of m labels at absolute threshold b, after the fixed local coefficient/noise constants. Both actual residual ordinates are covered; no arbitrary-order prefix reduction is used.

In the moving low-jet/injective/definite/indefinite proofs, the uniform construction is chosen from the moving-system sequence and its finitely many possible local rescaled root limits, before the conditional mean averaging. For the proofs using subsequence extraction at the secondary scale, the resulting constants are common along that extracted subsequence, and the number of pieces is uniformly bounded there. Their respective per-piece estimates are $O((m/b)\ln(2+\sum_{\rm piece}\delta_i/(m\gamma)))$, after the fixed noise/reference constants. We do not need to infer a bound on the arbitrary K-dependence of an existential local-theorem statement: these are the actual displayed costs in their proofs. Equivalently each is at most a fixed constant times $(m+\sum_{\rm piece}\delta_i/\gamma)/b$. The new rank-one theorem already has this latter cost directly. Thus the groups can shrink to arbitrarily small relative masses without invalidating the combining argument.

## 4. Uniform combination near every W0 outside the jet locus

We give the precise fixed-K argument, which also addresses subordinate groups of vanishing populations.

Suppose a system $W_0\notin\mathcal J$ lacked a full neighborhood with a common bound for this K. Then there would be a sequence $W_j\to W_0$ and original stocks/query families satisfying their true mean budgets with $\tau/R\to\infty$. Fix the at most four exact zeros of *the limiting* $W_0$. At each zero choose a sufficiently small physical patch for its actual local theorem in §3. Use the corresponding neighborhood conditions on the moving system for this patch; finitely many such conditions can be intersected. Choose an assignment of labels to these patches when there is overlap (any deterministic assignment suffices). The physical complement of their union is compact and has residual $\delta_{W_0}(x)\ge c_*>0$ (if there are no zeros, use the whole sphere). Orthogonal projection, hence this residual at each x, varies uniformly continuously with W on the compact sphere. Thus along the sequence the outside residual is at least $c_*/2$ eventually.

If $\gamma>1$, distinct positive and negative labels of one original unit-normal score cannot coexist with margin γ, because the difference between two sphere scores is at most 2 while a hit and a miss require difference at least $2\gamma$. One arbitrary label therefore suffices for every nonempty qualifying range; ignore this trivial case. We may take $0<\gamma\le1$ for a failing sequence.

For the local patches, take any further subsequences required by the finitely many proofs in §3 so their normalized moving charts and secondary models have the stated uniform constants and bounded piece counts. This can be done simultaneously since the original sequence has only finitely many patches; the ratio tending to infinity persists along every subsequence. Each theorem applies to precisely the original sphere labels assigned to that patch. Each local model/refinement depends on the moving systems, not on positivity of the subgroup mass. The already proved estimates therefore bound each patch of population $m_i$ and absolute assigned hit threshold b by at most
\[
       \frac{C_i}{b}\left[m_i+\sum_{\rm patch}\delta_W(x)/\gamma\right].
                                                                  \tag{5}
\]
For the logarithmic conditional versions this follows directly also from $\ln(2+z)\le C(1+z)$. It remains valid if their internal finite pieces have different conditional residual means, using their own equal threshold allocation and summing their populations and residual budgets; their bounded number multiplies only the constants. The fixed chart version of the new rank-one theorem gives (5) directly.

The outside patch need not satisfy any low-jet geometry. Its population fraction obeys $p_{\rm out}\le\min(1,2K\gamma/c_*)$, by the **global original** first-mean budget and the outside pointwise lower bound. Use the main bounded-diameter spherical net theorem (main, **paper/geometric-transversals/chapters/11-paired.tex**, Theorem thm:paired-projections): at absolute threshold b on this population m_out the bound is
\[
       O\bigl((m_{\rm out}/b)\ln(2+1/\gamma)\bigr).
\]
Its cost is $O_{K,c_*}(N/b)$ because $\gamma\ln(2+1/\gamma)$ is bounded on $(0,1]$. We deliberately do **not** select the whole outside population by default: $m_{\rm out}\le C N\gamma$ alone does not guarantee $m_{\rm out}=O(R)$ when k is large.

Now let q be the number of assigned patches including the outside one, at most five. If k<2q simply select all labels, costing at most $2qR$. Otherwise allocate each patch absolute threshold $b=k/(2q)$. On a group of size below $\lceil b\rceil$ no actual test can qualify and that group can be ignored, and in the others the preceding estimates at $\lceil b\rceil$ cost no more than the b-based estimates. Any original range with ≥k hits must have at least b hits in some patch because the sum of all its shares is k/2<k. For that patch its original restricted test has exactly the same physical score and separated margin. Thus the union of the patch nets is an original strong net. Summing (5) and the outside bound gives
\[
 \tau\le C\frac{N+\sum_i\delta_W(x_i)/\gamma}{b}
        +C_{K,c_*}\frac N b
     \le C'_{W_0,K,\text{chosen subsequence}}R .
\]
All constants are fixed along that chosen subsequence. This contradicts the assumed ratio tending to infinity. Hence for this fixed K there is a full neighborhood of $W_0$ with a common bound. This argument does not require that local groups have positive limiting population, and does not introduce any unbounded number of anchor or threshold shares. For example in the known logarithmic subcases one can also bound explicitly $p_i R\ln(2+K/p_i)$ and sum at most finitely many such terms, even when $p_i\to0$.

The above local neighborhoods form an open cover of any compact subset avoiding $\mathcal J$. A finite subcover exists; take the maximum of its finitely many constants for the fixed K. This proves Theorem B. In particular the distance-cutoff sets in the statement are closed subsets of the compact Grassmannian. This is a genuine all-systems-in-a-compact-set theorem; no genericity probability or dimension-only argument substitutes for the finite local endpoint cover.

## 5. Every fixed complete first jet is easy, globally on the sphere

If $W=W_*(x_0)$, its compression at $X_0=(1,x_0)$ is identically zero on W. Orthogonal compression is a Frobenius contraction. For every actual $x\in S^3$,
\[
 \begin{aligned}
 \delta_W(x)&\ge \|PXX^{\mathsf T}P\|_F
               =\|PX\|^2\\
             &=2-\frac{(1+x\cdot x_0)^2}{2}
               =\frac{(1-x\cdot x_0)(3+x\cdot x_0)}2
               \ge\frac12\|x-x_0\|^2 .
 \end{aligned}                                                    \tag{6}
\]
This exact inequality is global, not just a Taylor estimate around a possibly moving zero. It confirms uniqueness of the exact zero and a uniform constant independent of x_0.

The global mean therefore bounds the actual squared reference distances: $\sum\|x_i-x_0\|^2\le2KN\gamma$. One can invoke the mean-radius consequence of the main diameter theorem quoted above (also **c2_fixed_rank4_tangent_block_endpoint**, §3). For an explicit common quantitative argument, partition by $\delta_W(x_i)$ into dyadic bands of populations n_j, with upper bound $2^j\gamma$ including band 0. By (6) each band's reference radius is at most $\sqrt{2^{j+1}\gamma}$, hence squared diameter is O($2^j\gamma$), regardless of overlap or actual precision. Its separated pointwise diameter net cost at threshold $k_j$ is $O((n_j/k_j)(1+j))$. Give bands thresholds $k_j=c_1 k2^{-j/2}$ with sum less than k, select all for sub-unit thresholds, and ignore insufficient-population bands. As $\sum 2^j n_j\le(1+2K)N$, their total is bounded by
\[
       C\frac1k\sum_j n_j2^{j/2}(1+j)\le C_K R.
\]
Their nets hit every original heavy trace. This works uniformly for every exact complete first jet, even one with highly degenerate fixed tangent derivative. Since every fixed W either belongs to $\mathcal J$ or has the neighborhood bound of §4, Theorem A follows. This fixed-system conclusion has no exceptional W left.

## 6. The collapsing-plane near-normal consequence and precise outstanding uniform regime

For a sequence $W_j\to W_*(x_0)$, the first-column map has rank four in a small common neighborhood and gives the actual affine plane $n_j\cdot x=d_j$ oriented towards the limiting normal. In **2026-12-30-T2060-c2-fulljet-near-normal-sphere-reduction/proof.md** the cases $d_j\ge1$ and (if $d_j<1$) high actual residual $\delta_i\ge c_0r_j^2$, $r_j=\sqrt{1-d_j^2}$, have pointwise actual squared-distance control and are fully covered. No near-normal restriction is required on those high-residual groups.

On the remaining low-residual stock that note forms a genuine noncollapsed normalized unit S² evaluation complement of dimension four with actual normalized residual $O(\delta_i/r_j^2)$. For original queries satisfying $\|(n_q)_T\|\le K_*r_j$ with fixed K_*, the same exact physical normalized score has margin bounded below by a fixed multiple of $\gamma/r_j^2$ and bounded coefficients on the additional actual vector noise of that normalized residual scale. The normalized residual-to-margin first mean remains bounded in the global-budget sense; no factor $r_j^{-1}$ appears in it. Compactness of the normalized four-plane Grassmannian gives limiting zeros of tangent kernel dimension at most two, and at most four distinct normalized zero points. There is no further complete-three-jet case on this normalized sphere. T2060 §4 explicitly verifies that the low-jet and two-kernel injective/rank-two proofs extend to these normalized S² charts with their additional bounded coefficient noise. Its §5 gives the exact two-ordinate parabolic score at a normalized rank-one two-kernel limit. The new chord theorem completes that last block. Thus the conditional means of the finite resulting patches now obey the same quantitative estimates as (5), and their nets combine with the original high-residual stock using fixed absolute shares. The ratio budget is unchanged after the r² rescaling; no conditional probability bounded below is needed.

It follows that the entire **near-normal original query family** for collapsing full-jet neighborhoods has the uniform bare mean linear endpoint for each fixed $K_*$, by the same compactness-subsequence argument on the normalized S² evaluation complements. Near-normal queries on W not approaching the jet locus are already covered by §4. The newer threshold-projective theorem **c2_fulljet_transverse_opposite_pole_projective_rank1** extends a part of the normalized rank-one transverse class with bounded opposite-pole offset, but its additional threshold condition is essential to that proof and is not globally assumed here.

The remaining possible failure sequences of the original unrestricted uniform moving endpoint must therefore satisfy all of the following restrictions (after subsequence and deletion of handled subfamilies):
1. $W_j$ approaches $\mathcal J$ without being simply exact full first jets;
2. relevant stock lies on the genuinely collapsing low-residual branch not handled by original squared-distance control;
3. some original queries have tangential normal-to-plane radius ratio $||(n_q)_T||/r_j$ diverging, since each fixed near-normal class is already bounded;
4. the separate secondary full-jet proof still leaves rank-one derivative regimes, and rank-two cubic/quartic graph directions not covered by its regular/second-order, small-transverse or curvature-dominant theorems (including the new one-small-curvature-coordinate extension). These describe unresolved regimes, not proven obstructions to linear nets.

No universal constant over the entire Grassmannian, and no nontrivial lower bound contradicting it, is established here. Nor can the fixed-system theorem be used with its constant varying arbitrarily over W to conclude such uniformity. The finite-pole-menu countercontrol already shows why simply covering all given transverse witnesses by a bounded number of near-threshold opposite-pole charts fails.

## Exact integration controls

The exact rational integration replay checks 50 actual sphere sites under five independently rotated full-first-jet references, 20 exact jet basis rank checks, and 50 each of the global compression identity, true Gram residual and squared-distance bound (6), including antipodal, identical and very close sites. It verifies 52 exact conditional budget identities on mixed-size groups, 618 heavy-hit threshold-share pigeonholes, 22 zero or vanishing-mass groups (the explicit positive tiny groups have conditional budgets growing with N), and 60 geometric layer-allocation checks for the fixed-jet diameter proof. Five exact outside-budget examples have sufficiently many outside labels to qualify at their allocated threshold and naively selecting all would cost 131,072 times the inverse fraction R; this checks why the small-mass diameter estimate rather than wholesale selection is required. These controls test integration and constants, not the existence of a uniform neighborhood—which follows from the subsequence and finite-cover proof above. The separate referenced local endpoints already have their own exact actual-geometry replays.
