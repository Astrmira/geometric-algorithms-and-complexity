# C2 almost-diameter chords: local near-line or eight-small-cluster inverse without directional aperture/coherence assumptions

This is a stronger obstruction in the individually collinear center-column prescribed dyadic 3D ball table. It combines the actual common chord gap argument and new arbitrary transverse normalization from the preceding packet. Even if every original column direction is exponentially close to perpendicular to a short reference chord, a low-bit realization cannot typically have two well-separated directions among *any almost-subdiametric chords* inside the same horizontal bottom anchor block. This forces a new physical shape dichotomy for those blocks. It does not yet exclude the resulting near-line or clustered stocks or prove unrestricted C2.

## 1. Setup and relaxed reference chord length

Use the exact same q=16,m=floor(d/15) extraction of the specified real ball table and stochastic good horizontal chain as c2_nonparallel_transverse_chord_obstruction, with both-end rational or bounded-degree algebraic bit-height b<c m², c sufficiently small. Each selected real center column is collinear but with arbitrary original direction. For any reference chord A,B from actual bottom singleton anchors, the exclusive true anchor tests imply its longitudinal dot product with each actual column direction is nonzero. The prior scalar convexity, good-layer W gap, common chord secant identity, and matching horizontal projection bracket do not require a lower bound on this dot product. Reuse those results with the two good layers i,j and their width bands, writing
       D_t(p)=ell²−r²+2Q_t·Z,
       g_j/W_i'≥exp(.15m−O(1)), W_l'/g_l≤O(e^(.03m)),
where ell=||A−B||/2, p=x e+Z relative to its midpoint and e its unit direction. S transforms only its e⊥ coordinates as in c2_slope_rank_and_row_angular_degeneracy: Z'=SZ, Q'=S^−T Q, physical norm r²=x²+||S^−1 Z'||², no metric terms dropped. The bracket x+v'_t·Z'=x_0+v'_t·Z'_0 uses an actual parent anchor convex combination p_0, with r(p_0)≤R and ||Z'_0||≤U', where R and U' are the actual max physical radius and transformed transverse norm of the parent anchors.

The earlier proofs restrict the reference chord length to ≤D_I/4 for bottom-anchor diameter D_I, to ensure ell² far below R². We relax it to
                 ||A−B|| ≤ sqrt(1−δ) D_I,                    (A)
where 0<δ≤1/4 may be exponentially small. Since the enclosing parent includes the bottom stock, R≥D_I/2. Therefore
                  lambda=R²−ell²≥δ R².                     (B)
We explain explicitly the only affected geometric exception estimates. Choose a sufficiently large absolute radius threshold C_r, and classify rows with r≤C_r max(R,sqrt(W')) as small-radius. The two original small-radius cases (note 90) now exclude at most
                    O((1+b+m) δ^−1 W'/g)                    (C)
such occupied prefix rows. The small-transverse exception for ||Z'||≤K0 U' remains O(K0 W'/g) from the preceding packet. These bounds remain independent of the actual transformed anchor diameter.

For (C), if R²≤C W'/δ (large absolute C absorbing the anchor score constants), then on each corresponding row r²≤C'W'/δ and ell²≤R². The actual matching equation therefore bounds |Q'_t·Z'|≤C''W'/δ for its matching representative. Group Q'_t by dominant signed component and by multiplicative bands of ratio 1+c δ g/W' on that component, as in note 90 case 2. At most two matching representatives can share a band: in a normalized (1,y) coordinate one of the two extremes gives projection at least that of the middle representative before restoring its component magnitude; that restoration loses O((δg/W')(W'/δ))<g/4 for sufficiently small c, contradicting the middle's strict actual gap. Negative projected values obey the same absolute bound. The nonzero component log range O(b+m+1) yields the count (C); zero vectors are separately counted. This argument uses the actual matching projected magnitude, not an assumed bound on unrelated misses.

If R²>C W'/δ, let z_a be the transformed transverse vector of an actual parent anchor attaining physical radius R. For every representative
                   X_t=2Q'_t·z_a=lambda+D_t(anchor),
from (B) and the anchor score bound |D|≤C_a W' we have X_t in, say, [.9lambda,1.1lambda] by taking the previous C sufficiently large; in particular z_a≠0. Its total span ≤O(W'), so 1/X_t has span O(W'/lambda²). Complement X_t by any linear coordinate Y_t; for a physical row p the secant formula reads
               D_t(p)/X_t=A_p+B_p(Y_t/X_t)+(ell²−r²)/X_t .
On a matching t versus any other occupied-prefix representative, the advantage of these normalized actual D values is Ω(g/lambda) because matching ≥g, others ≤g/8, and all X_t lie in the above common interval. For two rows in the same sign class of B_p, choose the row disadvantaged in Y_t/X_t; its necessary advantage must come from its constant term coefficient times the difference of the reciprocals of the two X values. That coefficient has magnitude O(R²) for a small-radius row, so the two reciprocals need spacing Ω(g/(lambda R²)). Their total span therefore permits O((W'/g)(R²/lambda))=O(δ^−1 W'/g) reps per sign class. Zero coefficient gives no such pair, not a new exception. This proves (C) also in the nearly-diametric radius-contrast regime.

For a row outside these exceptions, choose C_r large enough that r² dominates ell² and W'. The physical positive support height of the transformed effective polygon is still H(n')≍r²/||Z'|| by exact score formula. All previous actual support markers and prefix arc arguments remain unchanged.

Take from now on
                δ=η=exp(−m/1000).
The exception count (C) plus the small-transverse count with K0=O(η^−1) is at most q^(m/16) at either selected layer, since the extra exp(.001m) is much smaller than the available exponent gap in W'/g versus q^(m/16). None of these constants depends on true reference aperture.

## 2. Any two angularly separated qualifying chords force a slope strip

Suppose an attained bottom block contains two distinct actual reference-chord candidates with unit directions e_1,e_2 satisfying (A) and
                         |e_1×e_2|≥η.                       (D)
The two chords need not share endpoints. Restrict attention first to the stochastic chain-good columns. Each has nonzero d_t·e_i for both i by the original exclusive anchor tests. For each t choose the index i for which |d_t·e_i| is larger; by pigeonhole at least half of these columns choose the same i. Restrict to that group and use its actual chord as the common reference. Write e=e_i, let u be a unit normal to the **actual** plane E=span(e_1,e_2), and let w be the unit vector in E perpendicular to e. Both are fixed algebraic vectors of bounded degree/height from the selected actual chords.

Write alpha_t=d_t·e, physical slope v_t=proj_e⊥ d_t/alpha_t, with u,w components. If e_{other}=cosθ e+sinθ w, our majority choice gives
      |sinθ (d_t·w)|≤|d_t·e_other|+|cosθ alpha_t|≤2|alpha_t|.
Consequently
                        |(v_t)_w|≤2/η .                      (E)
The original slope along u may be arbitrarily huge because alpha_t can be tiny. There is no bound or approximation on it. This is a genuine physical angular strip: the relative perpendicular-to-reference-plane slope is bounded using the choice of the more strongly projected of two actual chord directions.

Pigeonhole the absolute u-slope into a small bin |(v_t)_u|≤1 or one dyadic bin a≤|(v_t)_u|≤2a, a≥1. Only O(b+m+1) bins are needed since the slope quantities have bounded log range. Further select the common two good layers and five W bands as before. Overall only a polynomial thinning occurs (plus the factor two majority). Retain one representative per occupied relative j-prefix in a dense depth-2m vertical root as previously; number of occupied j-prefixes ≥q^(j−o(m)). These representative selection operations may all be done after fixing the bottom chord and retain their local actual sign inequalities.

## 3. One-axis transverse scaling bounds every nonexceptional row regardless of aperture

For the large u-slope bin choose an exact expansion S in e⊥ that scales the u coordinate by a and leaves the w coordinate unchanged. The normalized slope satisfies
                   1≤|(v'_t)_u|≤2,  |(v'_t)_w|≤2/η.
The actual transformed physical radius is
                     r²=x²+Z_w'^2+Z_u'^2/a² .
In particular |x|≤r and |Z'_w|≤r, crucially using the untouched actual physical transverse coordinate. This exact anisotropic transform has smallest singular value≥1 and bounded degree and log-height. It is not a zero-metric replacement.

For any matching row at either selected layer, (4) of the preceding packet is the actual equality with a point p_0 interpolated among its parent anchors:
      |x+(v'_t)_u Z'_u+(v'_t)_w Z'_w|≤R+||v'_t||U'
                                      ≤R+C η^−1 U'.
Using either one of its matching columns, solve for Z'_u. Its slope magnitude is at least one, so R≪r and |x|,|Z'_w|≤r give
                   ||Z'||≤C'η^−1(r+U').
Strengthen small-transverse exclusion to ||Z'||>C0 U'/η with a sufficiently large constant; absorb the U' term (whose actual absolute size is unrestricted) and get r≥c'η||Z'||. Conversely the same bracket and r≤|x|+||Z'|| give r≤R+C''η^−1(||Z'||+U'), hence r≤C'''η^−1||Z'|| outside both exceptions. Thus
                c_1 η ||Z'||≤r≤C_1 η^−1 ||Z'||              (F)
for EVERY nonexceptional occupied prefix row, without any further slope-diversity or angular-normal qualification. The new result works even when two slopes are exactly dependent and their physical chord aperture extraordinarily tiny.

In the small u-slope bin use S=I. All slopes have norm≤C/η, by (E), and the same bracket gives r≤Cη^−1||Z|| while r≥||Z|| by the true untransformed geometry. Thus the weaker common (F) holds as well.

For actual support normals n'=Z'/||Z'|| of every nonexceptional occupied prefix, H(n')≍r²/||Z'|| as §1. A marker-free earlier i-prefix and any nonexceptional j-descendant therefore have
                   ||Z'_j||/||Z'_i||≤C_2 η^−4 .
The actual prefix polygon and extreme-vertex comparison from note 90 applies in the common transformed Q'_t plane. Required g_j/(4||Z'_j||) beats O(W_i'/||Z'_i||) for descendants not containing either ancestor extreme, since g_j/W_i'≥exp(.15m−O(1)) whereas η^−4=e^(.004m). At most two such nonexceptional later descendants per nonexceptional marker-free earlier parent. The capacity count
   # occupied j ≤ 2q^i+(q^(m/16)+O(b+m+1))q^(j−i)+q^(m/16)
                ≤q^(j−Ω(m))
contradicts our q^(j−o(m)) retained occupied prefixes. All local true score signs were preserved throughout. This is the sought contradiction from two separated qualifying physical reference chords, with no transverse aperture lower bound, no parent aspect assumption and no restriction on varying column directions.

## 4. Random bottom block and actual clustered geometry

As in the stochastic good-layer proof, in any allowed horizontal root of height m above the working bottom level, choose the random logical chain of length m. For each fixed actual column its good-chain probability fails by at most e^(−c_0 m) for a universal positive c_0, uniformly in all geometry subject to small b. The average fraction of bad columns over chains is thus ≤e^(−c_0 m). If at least e^(−c_0 m/2) fraction of the equally likely bottom blocks had two chords as in (A),(D), the average bad-column fraction conditional on ending in such a block is ≤e^(−c_0 m/2). Some such actual rich bottom chain would be overwhelmingly chain-good and §2–3 would contradict it. Therefore in a low-bit realization, except e^(−Ω(m)) fraction of bottom blocks, the set of all actual chords of length≤sqrt(1−δ) D_I has pairwise projective directional aperture <η. This also has the previously established sliding-window form for all usable heights h∈[3,K−m], by running the same local chain above each height-h block; number of anchors within a bottom block does not affect any of the estimates.

In any of these good bottom blocks there exists a qualifying short pair (large original singleton count, as in the previous packing argument). Fix that actual unit chord direction e0. Every chord of length≤sqrt(1−δ)D_I has ||proj_{e0⊥}(p−q)||≤η||p−q||, since the projective pairwise sine is <η. Form a physical graph of the bottom anchors joining any two with that length bound.

**At most four components, and short graph paths:** any choices of one anchor from distinct components have mutual squared distances in ((1−δ)D_I²,D_I²]. If there were five such points, normalize D_I=1 and translate the fifth to zero. The 4×4 Gram matrix of the other four displacement vectors has diagonal in (1−δ,1] and off-diagonal within δ of 1/2. The exact ideal matrix (diagonal 1, off-diagonal 1/2) has minimum eigenvalue 1/2; perturbation operator norm≤4δ by row sum/symmetric norm. For δ<1/8 this Gram matrix is positive definite of rank four, impossible for physical R³ points. Thus at most four. The same argument bounds by four *any* set of anchors of pairwise distance greater than sqrt(1−δ)D_I, not merely component representatives. A graph-shortest path cannot have two nonconsecutive vertices within that distance (else shortcut); taking every other vertex shows each shortest path has at most eight edges. Along it each edge has transverse deviation≤η length≤η D_I. Therefore each connected component's physical anchors lie within transverse distance≤8ηD_I of a line through any of its fixed anchors and parallel to the same e0.

If there is one component, the entire bottom block thus lies in such a real narrow line tube.

If there are multiple components, take any one component and fix an actual anchor q in another component. Every p in the given component satisfies (1−δ)D_I² < ||p−q||² ≤D_I². Write p=a+t e0+z relative to one fixed anchor a of its own component, z⊥e0 with ||z||≤8ηD_I. Write q=a+t_q e0+z_q, ||z_q||≤D_I. Then
                   ||p−q||²=(t−t_q)²+||z−z_q||²,
and the latter summand differs from ||z_q||² by at most CηD_I². Thus all its component (t−t_q)² values lie in an interval of length O((δ+η)D_I²); its preimage on the real line consists of at most two intervals each of length O(sqrt(δ+η)D_I), by the square-root bound on positive interval endpoints. Including the transverse tube width, each component's actual points split into at most two groups of physical diameter O(sqrt(δ+η)D_I). There are at most four components. Consequently we obtain the bottom-stock dichotomy:

* either the entire physical anchor block has transverse width O(η D_I) about one actual line;
* or its actual anchors can be partitioned into at most EIGHT true spatial clusters each of diameter O(sqrt(δ+η) D_I), with intercomponent distances all >sqrt(1−δ)D_I.

The line direction may depend on the block; we do not assume a common global line or common orientation across separate top roots. If a suitable parent and child are both good blocks, any child qualifying chord also qualifies at the parent because its diameter is no larger, hence their actual line directions can be chosen within sine η of each other. Both near-line and few-small-cluster possibilities are compatible with degenerate projection order and are genuine remaining cases; no global C2 closure is asserted. This is substantially stronger than the earlier at-most-729 small-edge components and global near-plane-or-line inverse, and removes the old possibility of well-separated short chord directions within typical physical bottom blocks.

## 5. Independent exact physical controls

Run node check.js. It uses rational two-chord directions, actual winning center-direction projections, exact physical slope strip inequalities, huge u slopes, exact one-axis expansion retaining the physical w coordinate, matching projection brackets and actual ordinary sphere power comparisons. It separately checks nearly diametric real anchors and their exact reciprocal normalized gap bounds in §1. Finally actual integer 3D stocks are used for the graph shape theorem: one connected line stock, near-regular tetrahedral separated sets with two, three and four components, and a separated example whose connected near-line component has two far axial groups. The reference checks all eligible physical chord directions, component numbers, shortest paths and actual shell group diameters (no floating distance threshold). These are exact proof-interface controls; they do not construct low-bit full prescribed dyadic tables or claim to prove the asymptotic inverse by sampling.
