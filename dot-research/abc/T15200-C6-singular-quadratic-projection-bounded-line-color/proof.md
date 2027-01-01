# C6: A universal bounded weak coloring for planar line-contact hypergraphs from singular quadratic projections

## Statements and scope

Let P be any finite set of distinct planar points. A marked set is the set of all stock points on a specified affine line, with cardinality at least four. Suppose for each marked set L∩P there exists a real nonzero quadratic q_L of degree at most two, vanishing exactly on that set among P and strictly positive on all other stock points. Suppose all q_L belong to a common space of quadratics annihilated by a nonzero functional
Φ(Ax²+Bxy+Cy²+Dx+Ey+F)=αA+βB+γC+δD+εE.
Such a functional necessarily exists if all exact line exposures arise from an affine projection of the planar quadratic Veronese map to dimension four. Define the homogeneous symmetric matrix
M = [[α,β,δ],[β,γ,ε],[δ,ε,0]].
For affine line coefficient vectors ℓ,ℓ′ in homogeneous coordinates (x,y,1), one has Φ(L L′)=ℓᵀMℓ′ exactly.

**Directional theorem.** If δ=ε=0, then the hypergraph of marked sets has weak chromatic number at most 60, and so an independent set of size at least N/60, where N=|P|. More precisely, if the nonzero 2×2 directional block is positive/negative definite, the bound is 24; if rank one, 18; if indefinite, 60.

**Singular theorem.** If M is singular, the corresponding general bound is 62, including nonzero δ or ε. These are sufficient universal coloring bounds, not claims about sharp constants. The entire theorem is for the planar quadratic-feature line-contact architecture, not arbitrary four-dimensional polytopes, not arbitrary nonlinear embeddings, and not the full external Dobbins–Lee Conjecture 1.4 (arXiv:2603.16298v1). It rules out arbitrarily high transversal ratio for this scoped construction even when one selects only a sparse subfamily of combinatorial lines.

## 1. Factorization and pair graph

For each mark q_L=L L′: restriction to the line vanishes identically because four distinct zeroes exceed degree two. Thus it factors by its affine linear line equation L, leaving affine polynomial L′. The mark is maximal on that line automatically, since every point of P on L is a zero. Distinct marks therefore correspond to distinct lines. Choose one pair of consecutive stock contacts on each marked line; the chosen pairs define a simple graph on the stock. An independent set in this graph is independent in the marked hypergraph, and a proper graph coloring is a weak hypergraph coloring.

If a chosen pair lies in a same-side interval of the line relative to a cutoff, choose consecutive contacts within that side (and hence consecutive among the full line stock). At most one stock contact is exactly at the cutoff, so among ≥4 contacts at least two are strictly on one side. When there is no cutoff, any consecutive pair is suitable. All fixed classes of rescaled affine line segments proved below to have no proper interior-interior crossing are planar: an endpoint of one cannot lie in the interior of another, because the latter endpoints are consecutive contacts of its marked line and every stock point on that line is a contact. Distinct marked lines cannot have overlapping collinear segments. Shared endpoints are allowed.

If the graph is a union of k such planar simple graphs, every induced m-vertex subgraph for m≥3 has at most k(3m−6) edges. Its average degree is strictly less than 6k. For m≤2 the maximum minimum degree is at most one. Thus the whole graph is (6k−1)-degenerate and properly (6k)-colorable. This provides the stated weak chromatic and independence bounds.

## 2. Definite directional block: four planar classes

An invertible affine linear coordinate change, preserving both projections and segment crossings, makes a definite block ±I. Its sign does not affect the orthogonality equation. Writing n,n′ for directional normal coefficient vectors of L,L′, the annihilator condition is n·n′=0. If n′=0, L′ is a nonzero constant and strict outsider signs put all other labels on one side of L. Such ordinary supporting lines can choose any consecutive pair. We can include these in a class below: their relative interior segments cannot cross any other marked segment with endpoints on both sides, since strict sign would then fail on one endpoint.

For n′≠0, the lines are perpendicular. Let O=L∩L′. Select a consecutive pair of contacts strictly on one side of O as described above. Choose an oriented unit vector e on each unoriented line with direction angle in [0,π), partition this half-circle into two intervals [0,π/2) and [π/2,π), and record which side (positive or negative along e) contains the pair. This gives four classes. Assign constant-factor supporting-line pairs to any class matching their direction; they cause no crossing as just noted.

Suppose two nonconstant-factor pairs of the same class cross at inner point z. Translate z to the origin. Write the two oriented unit directions e,f, with c=e·f>0 since their angles belong to the same open-last-endpoint sector. Their endpoint parameters are −a,b and −m,n with all distances positive. If both chosen pairs are on the positive side of their cutoffs, the first cutoff parameter h<−a and the second k<−m. The two endpoints of the second pair lie on opposite sides of L, so positivity of L L′ at both forces them also to lie on opposite sides of L′. Since L′ has equation e·x=h, the negative second endpoint parameter gives −m c<h<−a, or mc>a. Symmetrically ac>m. Multiplying implies c²>1, impossible. If both chosen pairs are on the negative side of their cutoffs, use the positive endpoints and obtain nc>b and bc>n, also impossible. Therefore each of the four classes is planar. The pair graph has weak-color consequence ≤24.

## 3. Rank-one directional block: three planar classes

Affine normalize its directional form to ±n_x n′_x. For a line with n_x≠0, L′ is horizontal or constant. The constant case again cannot cross other marks and may join any class. A nonconstant L′ defines a unique cutoff horizontal line y=h on the nonhorizontal marked line. Choose consecutive contact points on the same strict side of this cutoff; orient by increasing y. Classify by the chosen side, above or below the cutoff. If two first-class segments cross at z, both cutoffs lie below their respective lower endpoints. Strict exterior signs imply the endpoints of each segment straddle the other's horizontal cutoff. Let y_1,y_2 be the lower endpoint y-coordinates and h_1,h_2 the cutoffs. This requires y_2<h_1<y_1 and y_1<h_2<y_2, impossible. The below class follows with upper endpoints and reversed inequalities. Remaining marked lines have n_x=0, hence are all horizontal, and choose any consecutive contacts in a third planar class. Thus ≤18 colors.

## 4. Indefinite directional block: ten planar classes

Affine normalize to the bilinear form n_x n′_y+n_y n′_x. For a nonhorizontal, nonvertical marked line write L=y−m x−c, where m≠0 finite. The annihilator makes any nonconstant L′ proportional to y+m x−d, i.e. opposite slope. Let O=(h,mh+c) be their unique intersection. Choose a consecutive pair strictly on one side of h in x; record that side, the sign of m, and the sign of the canonical product
(y−m x−c)(y+m x−d)
at all outsiders. The latter sign is constant and nonzero because the actual chosen q_L is a nonzero scalar multiple of this product and has positive signs. This gives eight classes. A possible constant factor is again a supporting line and can be assigned arbitrarily among corresponding direction classes without crossing.

If two nonconstant pairs of the same class cross at z, translate z to zero. Both marked lines then have equation y=m_i x. The second factor on line i becomes y+m_i x−2m_i h_i. Slopes have the same nonzero sign and must differ if lines cross. If both pairs are on the positive-x side of their cutoffs then h_i<0. At the positive-x endpoint t>0 of the second segment (which is off the first marked line), the first support's canonical factors are
(m_2−m_1)t, (m_1+m_2)t−2m_1 h_1.
The second factor has the sign of the common slope sign. Exchanging the lines gives first factor (m_1−m_2)t′ and second factor with that same common slope sign. Their product signs are opposite, contradiction to the class. For negative-x side, use negative-x endpoints and h_i>0; both first and second factor signs reverse compared to the same slope differences, so the products still have opposite signs. Thus all eight classes planar. Horizontal and vertical marked lines each give a separate planar class, with arbitrary consecutive pairs. Total ten classes implies ≤60 colors.

This proves the directional theorem without assumptions on nonparallel configurations, aspect ratio, or distribution of lines.

## 5. Projective reduction for any singular annihilator

Suppose M is nonzero singular. Choose a nonzero k in its kernel and an invertible real 3×3 matrix H with last row kᵀ. Apply this projective point transformation to homogeneous point vectors p=(x,y,1)ᵀ, so affine new chart coordinates are defined by dividing Hp by its last coordinate. The transformed line coefficient vectors are H^(−T)ℓ. Thus the bilinear form on them becomes M_new=H M Hᵀ, whose last row and column are zero. The nonzero remaining upper directional block is one of the cases above.

Partition the stock into points on the affine infinity line k·p=0 and all others. On finite transformed labels each quadratic factor product sign is preserved by the positive square of the homogeneous chart denominator (the two linear forms each gain the same denominator). Therefore all marked lines containing only finite labels have the same exact contact and strict outsider signs among the finite labels, and are covered by the directional theorem. Projective transformation is injective on the finite labels. Use ≤60 colors there. The stock on the infinity line is itself collinear, uses two new colors if there are at least two labels (otherwise one or zero), and has at most one wholly contained maximal marked line. If that marked set exists, give its labels both colors. Any mixed mark already uses disjoint palettes and is nonmonochromatic. This proves the bound 62.

The result can be restated for any homogeneous score space that is annihilated by a singular symmetric form even if it is not a projection space. No assumption is made that this covers nondegenerate rank-three conic polarity; that case needs different geometry.
