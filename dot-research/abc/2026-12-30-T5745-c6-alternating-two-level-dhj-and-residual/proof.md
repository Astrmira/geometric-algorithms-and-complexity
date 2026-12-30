# A deliberately nongeneric two-level alternating DHJ edge blocker

The preceding generic row hull-flip obstruction shows that merely retuning generic tangent parameters cannot avoid the genuine mixed triangle-plus-auxiliary-edge simplex mechanism. Here is a nongeneric alternative that preserves the high-transversal designated facets and restores the original-only simplex exclusion without the former generic determinant exclusions. It also provably removes the forced generic linear hull-flip mechanism. It is a potential escape architecture, not yet the full five-dimensional no-simplex construction: residual mixed triangle-edge facets must still be controlled.

## 1. Two-level tangent parameters on every designated macro line

Choose an even letter count k>=12, the density-Hales-Jewett macro stock [k]^H, and a generic rational planar projection and increasingly ordered real letter parameters as in the established 5D tangent-Veronese blocker. In particular, any line through at least three macro labels is the full combinatorial line of k labels, ordered by its single varying letter in one of the two orientations. All macro points are distinct. As before choose rational d not parallel to any macro difference, then choose the micro scale delta sufficiently small after all finite stock choices.

Give the ordered letters alternating types f(1)=0,f(2)=1,f(3)=0,...,f(k)=1. Choose positive rational weights lambda_j with sum less than 1/4 and put

    u_w=sum_{j=1}^H lambda_j f(w_j).

These are in [0,1/4), deliberately not all distinct. On a combinatorial line varying a nonempty set S of coordinates, the fixed coordinates contribute one constant U_0, and the varying letter type contributes either zero or the fixed positive gap Delta=sum_{j in S}lambda_j. Thus on EVERY rich macro line its ordered tangent parameters take exactly two levels

    U_0<U_1=U_0+Delta,

strictly alternating along its macro abscissa s, each with k/2>=6 labels. They are not merely two levels globally: different word type patterns can have many different total levels because the lambda weights may be chosen generic. In particular no global single-type restriction of the whole DHJ hypergraph is being used to obtain the transversal result.

Use the original tangent sites A_it=V(p_i+delta t d)+delta u_i D_dV(p_i+delta t d), t=1,...,M with M>=6. At each designated row (one rich line and suffix t0), the shifted-line square vanishes exactly on its k labels by the old strict residual calculation (using |u_i|<1/4). Its row rank is exactly five in homogeneous coordinates (1,s,s^2,u,su) despite the degeneracy: an affine score A(s)+D(s)u vanishing at all k labels has the degree-at-most-two polynomial A(s)+U_j D(s) identically zero on each level, since each has at least three distinct s. Subtracting the two identities yields D=0 then A=0. Thus the designated face has actual affine dimension four. Every original label remains a vertex, e.g. its parabolic projection within a designated row is an exposed point; the nonselected points are strictly separated by that row score. The disjoint suffix copy DHJ transversal lower bound remains exactly the same.

Use the full auxiliary-center arrangement of T2335: endpoint centers t=0,M+1 for every macro, and pair midpoint/covariance guards for every macro pair (ordinary midpoint plus two symmetric cross guards with sufficiently large positive tangential covariance). The strict positivity on every designated translated-line square and the number of centers independent of M follow by the same algebraic argument as T2335. No distinct-u condition is used by those support inequalities or by the pairwise adjacency lemma. Larger auxiliary completion may be made by the four-point generator zonotope of T2335 (section 4 below); it contains the centers and is kept strictly off all designated row facets by making its scale sufficiently small.

## 2. Original contact structure without generic tangent parameters

Consider ANY support of the augmented stock with original contacts. The endpoint centers ensure every original suffix t=1,...,M has its two neighboring evaluated points somewhere in the stock. The usual discrete quadratic inequalities imply C=d^THd>=0. If C=0 every suffix of a contacted macro is zero, giving at least M>=6 genuine original vertices, so this support cannot be a five-vertex simplex. Otherwise normalize C=1.

The previously proved pair midpoint/covariance estimate uses only |u_i|<1/4, not distinctness. Thus every two original contacts have suffix difference at most one for sufficiently small delta, and if at least three distinct macros are contacted they all lie on one rich macro line L. Along L use adapted scaled coordinates (s,t), with transverse translation by delta t d. The physical support is delta^2 Q(s,t), with

    Q(s,t)=A_0(s)+t^2+(a s+b_0)t,     deg A_0<=2,     a=O(delta).

The bound on a follows from the pair guards once at least two different macros are contacted. All constants can depend on the fixed finite macro stock, M and weights, so choose delta as small as needed for every line simultaneously.

An original row label from macro s,u at integer suffix t is evaluated by Q(s,t)+u partial_t Q(s,t). If all contacted suffixes agree, this is a polynomial of degree at most two in s on each of the two constant-u levels along L. If a level contributes at least three distinct contacts, that polynomial vanishes identically and all k/2>=6 labels of the level in this suffix are contacted. Otherwise each level contributes at most two labels, hence at most four total.

Now suppose both adjacent suffixes t0,t0+1 occur. Recenter the integer variable v=t-t0 and absorb the induced affine/quadratic terms into A(s) and b. The normalized evaluation at a label is

    A(s)+v^2+(a s+b)(v+U)+2vU.

For each macro level U, both v=0 and v=1 rows are physical originals. Their value difference (v=1 minus v=0) is exactly

    beta(s)+2U,    beta(s)=1+b+a s.

Write

    F_U(beta)=|U+beta/2|-beta U-beta/2.

Nonnegativity at both rows is exactly A(s)>=F_U(beta(s)), and if one of the rows is a contact then equality holds and the chosen v minimizes their two scores.

The total variation omega of beta(s) over the full macro-line segment tends to zero because a=O(delta). Choose delta so omega<Delta/10, where Delta=U_1-U_0>0 (or smaller as required on finitely many lines). Say a level has a threshold in this segment if beta(s)+2U can vanish at any real s in the segment. The two possible thresholds are separated by 2Delta; thus at most one level has a threshold. This inclusive definition handles equality at an endpoint, constant-zero differences, and actual ties at a macro.

If neither level has a threshold then in each group one of v=0,1 is strictly preferred throughout the line segment. Every contact in that group is at its preferred suffix. The score at that suffix is a polynomial of degree at most two in s; as before, at most two contacts per level or an entire level of at least six originals.

If one level U has a threshold, call it the low-target group and denote the other level V. Throughout the segment beta(s) lies within omega of beta_*=-2U. At beta_* the exact target difference is

    F_V(beta_*)-F_U(beta_*)=|V-U|-beta_*(V-U) > Delta/2.

Each F_U is globally Lipschitz in beta with constant at most 1+|U|<5/4. Therefore, for ANY two positions s,s' on this segment,

    F_V(beta(s')) - F_U(beta(s))
       > Delta/2 - (5/2)omega > Delta/4.

In particular at a contacted low-target macro A(s) is strictly smaller than A at every high-target macro (since all of the latter satisfy their nonnegative inequalities).

If A is convex, two distinct contacted low-target macros would have a high-target macro between them, by alternation of the levels. Convexity forces A at the intervening macro no larger than the larger of the two contact values, a contradiction. If A is concave, any contacted low-target macro between two high-target macros contradicts concavity in the reverse direction. Since there are equally many alternating levels and k is even, just one low-target macro, at one end of the whole line, lies outside the high-target range. A linear A satisfies both arguments. Thus in ALL cases there is at most one distinct contacted low-target macro. It supplies at most two suffix labels.

The high-target group has no threshold, so all its contacts occur at one suffix. The score there is quadratic in s, and either has at most two distinct contacted macros or vanishes identically on that entire level, contributing at least six original labels.

We have proved: ANY support having at least five original contacts has at least six original contacts. Indeed with positive curvature five distinct originals include at least three macros (each suffix quadratic has at most two roots); all are on a rich line as above, where the dichotomy just proved excludes exactly five. The zero-curvature case was already handled. This substitutes for every previous generic-five-contact determinant exclusion without requiring u_i distinct.

## 3. Relation to the generic hull-flip obstruction

At a=0 and affine A(s), with fixed beta and adjacent suffixes, targets F_U(beta) are now two horizontal levels. If the levels are unequal, any supporting line meeting at least three macros is horizontal on the higher level and contains at least k/2 macro labels; no mixed-level ordinary triple is possible. Indeed a nonhorizontal line meets any one horizontal level at at most one s. If the two heights coincide, their common horizontal support contains all k labels. This proves that the particular inevitable mixed-three-distinct-macro linear hull flip of the generic parameter stock is absent in this nongeneric family.

More specifically a same-row four-label planar-null generator with three labels in one level and one in the other is pure ss: the mean relation weights at the unique different-level label vanish, the other three weights sum to zero and their s-moments cancel, forcing the st and tt entries to vanish. If the generator is nonzero, annihilation by a supporting score forces the coefficient of s^2 to vanish. In such a score with original contacts on that same rich line, the preceding arguments sharpen: any two contacts in a single level at the same suffix make the now-linear polynomial vanish identically, hence expose that whole level. In a threshold case the low-target group has at most one distinct macro, the high-target group one fixed suffix. Thus a mixed simplex at such a pure-ss edge with three original labels on its rich line could only have two distinct macros, one repeated low-target macro at an extreme outside the high-target range. This partial restriction does not control all 2+2 same-row generators.

## 4. Consequence for the 5D auxiliary edge blocker

Use T2335's four-label generators from the planar-null relation of any four original labels with fixed macros and offsets r in {0,1}. No uniqueness of the planar-null relation is needed: choose any nonzero one rationally. For four affinely independent actual originals its moment vector cannot vanish. It is invariant under a common integer suffix translation because its first two moment coordinates vanish. The pair-guard adjacency assures every four-original support in the augmented stock has one of these patterns. All of the Minkowski-sum and barycentric arguments of T2335 are therefore still valid: add the center-difference and coordinate generators, take G=C+tau Z with tau sufficiently small preserving designated supports, and any supporting simplex with >=3 auxiliary vertices is excluded by exposed segment summands in at least two independent directions; any with four originals plus one aux vertex is excluded by the original four-point planar-null generator in their difference space. Original-only simplices have just been excluded by section 2. Thus the new stock still has arbitrarily near-one transversal ratio, arbitrarily small auxiliary fraction, and every possible remaining simplex is a mixed three-original triangle plus an auxiliary edge.

Unlike the generic construction, the forced three-distinct-macro rank-one linear hull flip is absent and every support with a threshold level has at most one distinct low-target macro. The residual mixed simplex type is not eliminated by these facts alone; in particular two-and-two row generators and supports on macro pairs outside rich lines need further analysis. No claim of solving the full no-simplex question is made.

## 5. Physical controls

The replay constructs actual alternating two-level one-line stocks with k>=12, M>=6, exact rational s,u and physical covariance guard scale. It checks every designated row support and row rank. It enumerates all affinely independent five-original contact candidates from a common/adjacent pair of suffixes using exact integer homogeneous cofactors, tests real supporting signs at all original and auxiliary-center points, and confirms no resulting support has exactly five original zeros. The replay additionally includes tests of threshold and low-target/high-target inequalities when such a supporting candidate has a threshold; in these particular two full five-contact candidate inventories every surviving support was an entire 12-label set, so no threshold case arose among the surviving candidates. The separate residual mixed-triangle control treats smaller contact sets. Completeness of restricting the candidate set to adjacent suffixes follows from the independently proved pair guard theorem and the code's explicit small-delta inequality; this is an actual stock replay, not an enumeration of abstract contact patterns.
