# Quadratic-log bit obstruction for the separable parabolic-cylinder score model

This is a constructive-side lower bound following the explicit rank-three parabolic-cylinder sphereization theorem. It rules out improving to logarithmic bits in a very natural score subclass, without assuming the reconstructed physical sphere centers will be collinear. General (nonseparable) rank-three scores, unrestricted true balls, and C2 remain open.

## 1. Model and theorem

Use the specified even/even dyadic table, its standard q=16 grouping and relative horizontal/vertical extraction as in main note 90 and the earlier sparse parallel-column proof. Suppose every original required incidence is expressed by the STRICT sign of a numerical score of the form
             E_R(s,t)= κ_t (a_s−x_R)^2+c_t y_R+d_t z_R+F_t,
             κ_t>0, c_t>0 ,                                 (1)
where a_s depends ONLY on the horizontal index, κ_t,c_t,d_t,F_t only on the vertical index, and the three actual score row parameters x_R,y_R,z_R may be arbitrary. A row is hit exactly when E_R(s,t)<0. These signs need not be literal original sphere powers; the preceding explicit positive-Lorentz transfer would realize any such finite strict score bank by ordinary spheres with comparable bit-height. In particular we do not assume anything about the resulting physical sphere-center lines, which in the separable model may curve after sphereization.

The theorem is that the specified table in model (1) requires Ω(d²) bit-height, where d is original binary depth, if the query parameters a_s,κ_t,c_t,d_t,F_t have rational numerator/denominator bits bounded by b. It holds even if supplied real row parameters have arbitrary precision: reconstruct each individual row's three free coordinates by fixed-dimensional algebraic sign-cell sampling, preserving every original required strict score sign. Query-side coefficients have O(b) bits and (1) is degree two in the row variables; every row has a bounded-degree O(b+1) algebraic representative by the already established CAD height lemma. It suffices below to prove the contradiction when both row and query coordinates have bounded degree and height O(b+1) with b<c m², m=floor(d/15). This is a **query-only** short-score-param lower (not claim about bit-length of arbitrary sphere query realizations built by other methods). Data-only short x_R,y_R,z_R with arbitrary query parameters is not established.

Divide each score by positive κ_t and absorb its ratios into c_t,d_t,F_t, of O(b+1) bits. Hence assume κ_t=1 with c_t still positive.

The original note-48 high-bit score construction belongs to (1): before its small extra sphere term, set horizontal a_s to its horizontal code, x_R=A_u+θm, y_R=θ², z_R=−2θ² T_w, c_t=T_t², d_t=T_t, F_t=0 to obtain the negative of its normalized-margin sphere expression without the tiny quartic term. Its strict signs have O(d²) rational bit encoding as already shown there. The theorem therefore identifies the same quadratic-log order for this separable parabolic score model (query-side lower and known both-end upper), not just the older geometrically parallel-center ball realization.

## 2. Common horizontal order and a deterministic steep width chain

The original singleton anchor signs make all selected horizontal a_s distinct: if two a_s coincided, their queries for each fixed column t would have identical values at every row, contradicting actual opposite exclusive singleton tests. Sort by their true real scalar a_s, an order common to all columns. A true accepted row interval in a_s is exactly
                  (a_s−x_R)^2 < V_t(R),
                  V_t(R)=−c_t y_R−d_t z_R−F_t .
Whenever that row has horizontal block I and a matching column t∈J, it accepts all selected labels in I and no others. Thus each needed horizontal logical block I is contiguous in the common a_s order. No sphere center order assumption is used.

Use horizontal width W_I=(span of a_s in I)^2, positive for the retained nested blocks. Their children are disjoint intervals, so their spans sum to at most the parent span. At most three of sixteen children can have W_child>W_parent/16. All nonzero W have log range O(1+b) by the original query coordinate bits, and no column dependence at all. Reindex original horizontal height 2m+i as i=0,…,m matching vertical prefix depth 2m+i, exactly as main note 90; retain one original vertical t per depth-3m prefix and the needed singleton anchors in the bottom blocks.

Take a deterministic chain I_m⊃…⊃I_0. At each parent, if any child of ranks 4…13 has W_child<e^(−αm) W_parent, α=.01, choose such a tiny child; otherwise choose the minimum W among the four central children ranks 7…10. Every step has W ratio≤1/16: in the second case those four central child spans sum≤parent span, and in the tiny case e^(−αm)<1/16 for large m. The number of tiny choices is O((1+b)/m) by the total O(b+1) log range. Write w_l=W_I_l. For b<c m² with sufficiently small absolute c, there is a good layer i∈[m/2,5m/8] and j∈[3m/4,7m/8], meaning the choices from that block and its parent to the next nested child are both central and not tiny, and all ranks 4…13 at each parent have width≥e^(−αm) times its parent width. As before i<j with j−i≥m/8−O(1). For l=i,j put
                  W_l'=w_{l+1},
                  g_l=e^(−2αm)w_l/4 .
Then
                  W_l'/g_l≤4 e^(.03m),
                  g_j/W_i'≥e^(−2αm)16^(j−i−1)/4.
All of these are exact horizontal scalar width controls, not query-dependent geometric surrogates. The latter ratio tends exponentially to infinity.

Fix any actual scalar query label a0 of the bottom I_0. For the actual row of horizontal block I_l matched with some occupied vertical prefix J of relative depth l, define
          D_t=V_t(R)−(a0−x_R)^2 .
For matching t∈J we have
          g_l < D_t ≤ W_l',      (a0−x_R)^2≤W_l'.            (2)
Indeed all labels in I_l must be accepted. If x_R≤a0, use its actual rightmost anchor, else its leftmost. The squared-distance difference from a0 at that farther direction is at least the square of its coordinate distance from a0. Since a0 lies in the chosen central child, there is a rank-4 or rank-13 intermediate child on the relevant side, with span squared≥e^(−αm)w_l by good-layer width; thus this difference ≥e^(−αm)w_l, and V_t strictly exceeds it plus the a0 square. For the upper bound, the good layer's I_l lies centrally in its parent; the immediate unmatched neighboring horizontal labels on both sides lie within the parent. The actual accepted interval centered at x_R contains all I_l labels but excludes those two neighboring endpoints. Its center lies between them, and its radius sqrt(V_t) is at most half their scalar separation≤sqrt(W_l')/2. This bounds both V_t (hence D_t) and (a0−x_R)^2 by W_l'/4, giving (2) with slack. The row's scalar x_R is independent of t, and its offset bound (2) needs only one actual matching column.

If t∉J all the retained horizontal queries at that t miss this same row, in particular a0, so D_t<0. This establishes exact matching/nonmatching gap at both scales using just score signs, not a metric sphere comparison.

## 3. Tight vertical coefficient normalization and a common 2D polygon

Bin the positive vertical c_t values by relative ratios 1+ξ, where ξ=e^(−m/20). Their log range is O(1+b), so O((1+b)/ξ) bins suffice. Keep the largest bin c0≤c_t≤(1+ξ)c0 of the q^(3m) original vertical representatives. It contains at least q^(3m)e^(−m/20)/poly(m) representatives. Choose among q^(2m) early vertical prefixes J0 one holding ≥q^m e^(−m/20)/poly(m) of these. At relative depth j inside J0 retain one actual original representative per occupied prefix. Their number is
                       M_j≥q^j e^(−m/20)/poly(m),           (3)
since a j-prefix contains at most q^(m−j) original leaf representatives. At most q^i of the earlier prefixes occur.

For retained t define genuine planar query-parameter vector
                 P_t=(d_t/c_t,F_t/c_t).
For an occupied row R at either l=i,j use the auxiliary affine projection score
    Dhat_t=−y_R−z_R(P_t)_1−(P_t)_2−(a0−x_R)^2/c0 .
The relation to the exact original score is
     Dhat_t−D_t/c_t=(a0−x_R)^2(1/c_t−1/c0) ∈[−ξ W_l'/c0,0],
by (2) and the common bin. This is a rigorous analytical comparison to actual supplied strict numerical scores, not replacing original sphere signs by an approximate ideal classifier. Since ξ W_l'/g_l≤4e^(−.02m) is very small, matching original t gives
               Dhat_t≥ g_l/(2c0),   Dhat_t≤ W_l'/c0 ,
and nonmatching original t gives Dhat_t≤0 (the correction is nonpositive). Consequently with the actual row vector
                      Z_R=(−z_R,−1)∈R²
each matching representative has projection P_t·Z_R at least g_l/(2c0) higher than every nonmatching representative. Across matching representatives the projection span is at most W_l'/c0. The same y_R and offset constant appears for all t, hence it has no effect on projection comparisons.

At the late depth-j singleton representatives these strict separating functionals expose all their P_t as distinct strict convex polygon vertices. An occupied earlier i-prefix is an actual consecutive vertex block, by its positive separation of the entire matched block against all others. Its normal direction is n_R=Z_R/||Z_R|| in the closed normal arc of that block; later prefix normal arcs are contained in their ancestor's arc. We use the same actual planar convex support-arc geometry as note 90, but do not need its physical Euclidean width comparisons or far-radius exception estimates.

## 4. Direct angular markers remove the geometric length obstruction

This model has a decisive additional property:
                        |(n_R)_2|=1/||Z_R|| .
All z_R are bounded-degree log-height O(b+1), so the relevant positive reciprocal normal coordinate has logarithmic range O(b+1). For each dyadic magnitude band boundary for |n_2| in this range, mark its points on the unit circle (at most four per boundary, plus the zeros as needed). Thus there are O(b+1) actual normal-direction marks. On any connected marker-free normal arc containing such row normals, their ||Z_R|| differ by at most factor two. There is NO physical-radius-to-transverse-norm comparison needed here; the row normal's second coordinate is fixed exactly at −1. An earlier prefix whose closed normal arc meets a marker can be spoiled, but at most two such earlier prefix arcs contain each marker due to their disjoint interiors.

Consider a marker-free occupied relative depth-i prefix. Its actual polygon vertices have projection span at most W_i'/(c0||Z_i||) along n_i. Choose its first/last extreme vertices in a direction perpendicular to n_i. A relative j-descendant not containing either of these two extreme vertices has transverse coordinate between those extremes. For the descendant's actual normal n_j, compare its representative to the better extreme in the transverse component of n_j; the remaining projection advantage is at most the earlier n_i projection span, W_i'/(c0||Z_i||). Yet the late strict matching/nonmatching score comparisons require its projection advantage at least g_j/(2c0||Z_j||) over both exterior extremes. The row norms are comparable by the marker-free arc, ||Z_j||≤2||Z_i||. The required advantage is therefore at least g_j/(4c0||Z_i||), strictly larger than the former upper bound for large m. Hence at most TWO occupied j-descendants of each marker-free earlier prefix. All these are comparisons of actual column parameter points defined from supplied (or jointly reconstructed strict-sign-preserving) score coefficients; no nearly parallel physical sphere centers are assumed.

Only O(b+1) earlier prefixes are marker-spoiled, each of capacity q^(j−i). Therefore
                    M_j≤2q^i+O(b+1)q^(j−i).
Dividing by the lower bound (3) tends to zero: first term incurs q^(−(j−i))e^(m/20)poly(m), with j−i≥m/8−O(1) and ln(q)/8>.05; second incurs q^(−i)e^(m/20)poly(m), i≥m/2−O(1). This contradiction proves b≥Ω(m²)=Ω(d²). Unlike the previous nonparallel true-sphere degeneracy proofs, no aperture threshold, coherent actual anchor geometry, or physical small-radius exception is a remaining hypothesis in the separable score model.

The obstruction does not cover the more general parabolic-cylinder query score where a,b,c,d,e can depend jointly on both (s,t) with independently varying coefficients, or where the vertical kernel coefficient cannot be normalized positive as above. Nor does it assert a bit lower merely from rational row params with arbitrary real separable query data: bounding the vertical c_t magnitude bins and preserving the horizontal/vertical score structure under data-only reconstruction would need separate work. The actual free rank-three Lorentz sign-realization search and unrestricted C2 therefore remain open.

## 5. Independent exact geometric/score control

Run node check.js. The note-48 integer code is rebuilt at depths 2–5 as an actual separable score representation, omitting its original tiny sphere-lift correction while retaining the strict common separation margin. Every original score classification is checked directly against the specified dyadic grid. On actual intermediate row blocks the replay checks the true scalar horizontal lower comparisons from endpoints, actual exterior neighbor brackets and upper width bounds, and negative actual nonmatching a0 score. It checks exact normalized vertical comparisons and their relative c-bin error bounds, and the dyadic actual row-normal magnitude relation. On the depth-two stock it also independently constructs actual ordinary sphere rows/queries by the rational parabolic-cylinder transfer, verifies all its genuine real ball memberships by squared distances, and positive radii. This is not a short-bit witness and does not claim to simulate the asymptotic capacity contradiction: the proof above gives the complete bit obstruction for its stated score model.
