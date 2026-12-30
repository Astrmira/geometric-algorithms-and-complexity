# A4: exact two-cap pair maximum given physical lower-hull size and projected boundary size

## 1. Statement

Let P be n distinct true points in R³ in general position: no three horizontal projections collinear and no four sites coplanar. Let H be its h individually downward-exposable sites (lower hull vertices), and let b be the number of vertices of the convex hull of the horizontal projections. Assume h≥3 and noncollinear projections. The lower hull projects to a triangulation of the b-gon with h vertices, hence F=2h−b−2 triangular faces.

Let N2^↓ be the number of distinct unordered pairs contained in a closed downward cap z≤ax+by+c of at most two sites (equivalently can be the strict first two scores). Then
    N2^↓ ≤ 3h−b−3 + 2(n−h) + min(n−h, 2h−b−2).        (1)
For every feasible triple (n,h,b), this is EXACTLY attainable. In fact for ANY fixed generic stock H whose every vertex is downward-exposable and whose projection hull has b vertices, its lower triangulation can be preserved, and any desired number n−h of new hidden points can be added in its face interiors, attaining equality after arbitrarily small generic perturbations of the new points alone.

The usual unrestricted directional bound 3n−b−3 is attained when hidden count≤F, but once the hidden population exceeds the number of lower triangular faces the coefficient drops: (1) becomes 2n+3h−2b−5. This is a conditional finite sharp pair-count theorem, not a weighted global δ_down value or a general all-k pair-count closure.

## 2. Exact pair-count decomposition

Write f_p(s)=z_p−s·proj(p). An actual closed cap witnessing a pair and excluding other finite labels can be made strict by slightly raising its intercept, then by a generic slope perturbation. Thus a qualifying pair is exactly a strict first-two pair.

A pair of lower-visible sites is a two-cap pair iff it is a lower triangulation edge. For necessity, suppose a slope ranks q first, p second and both are lower-visible. Choose another slope strictly exposing p. At both slopes p has strictly smaller score than every other label outside {p,q}. Along the segment between slopes, these inequalities remain strict, and p and q tie somewhere, so their segment is a lower edge. Conversely an edge of the true lower hull has a supporting slope tying precisely its endpoints below all other labels; take a relative interior slope along its dual interval/ray, then perturb slightly. The generic conditions ensure such a strict-other slope.

For a hidden p, define A_p as the set of other labels i such that deleting only i makes p strictly downward-exposable. A two-cap pair containing p is exactly {p,i} for i∈A_p: p cannot be first in the full stock, and removing its unique preceding label exposes it. Conversely if removing i exposes p, the strict exposure slope has i strictly below p (otherwise p was already visible, by a small perturbation in a tie case). Every i∈A_p is an original lower-visible site, since removing a hidden site never changes the lower envelope.

Hence Euler for the lower projected triangulation gives the exact identity
    N2^↓ = 3h−b−3 + Σ_{p∉H} |A_p|.                 (2)

Each hidden p projects strictly inside one of the lower triangular faces ABC, by no three projected sites collinear. Its height lies strictly above that face plane at its projection, by no four coplanar. The three face sites form a blocking triangle: any slope has at least one of them strictly lower than p. Consequently A_p⊂{A,B,C}, giving |A_p|≤3. In particular if |A_p|=3 it is exactly the vertex set of p's containing lower face.

## 3. At most one triple-exposable hidden point in each lower face

Suppose hidden p,q both project strictly inside the same lower triangular face ABC. Use their positive horizontal barycentric coordinates (p_i),(q_i), i∈{A,B,C}; let d_p,d_q>0 denote their actual height excess above that face's plane at their projections.

Assume both have A_p=A_q={A,B,C}. Choose i minimizing p_i/q_i and j maximizing this ratio. The ratios are distinct: equality of two would make p,q and the third original vertex project collinearly. Thus min<max. The projection of p is strictly inside the triangle consisting of q and the other two face vertices besides i, because write
    p_proj = (p_i/q_i) q_proj + Σ_{k≠i}(p_k−(p_i/q_i)q_k) vertex_k_proj,
with all coefficients positive (and p_i/q_i<1 by the barycentric sum). The height of this triangle's interpolated plane at p is its original face-plane value plus (p_i/q_i) d_q. If deleting i is to expose p, p must be strictly below that interpolated plane (on/above would prevent strict exposure). Hence
    d_p < (p_i/q_i) d_q.
Reverse p and q at the index j (which minimizes q_i/p_i). Their analogous visibility after deleting j gives
    d_q < (q_j/p_j) d_p, i.e. d_p > (p_j/q_j) d_q.
This is a contradiction. Therefore at most one hidden point in any of the F lower triangles has three singleton exposing deletions.

Writing m=n−h, (2) now gives Σ |A_p| ≤2m+min(m,F) and proves (1).

As an additional structural observation, if p,q in the same face share two singleton exposure labels A,B (whether or not each has exactly two), then the third barycentric ratio index C cannot lie strictly between the other two, because the preceding contradiction would use just A,B. Moreover at least one extremal ratio index belongs to A,B, and the same exposure inequality forces either d_p/p_i<d_q/q_i for ALL three i or the reverse strict inequalities for ALL i. Thus hidden sites sharing a fixed pair of singleton deletions inside a face form a strict common order in their three normalized heights. This observation is distinct from a bound on their number; arbitrary long chains exist below.

## 4. Attainment: one triple-exposable point per chosen face

Begin with any fixed generic lower-visible stock H, preserving its actual lower triangulation. In each of min(m,F) distinct triangular lower faces, choose an arbitrary point strictly inside its projected triangle and place it at vertical height ε above that lower face plane (positive ε, common harmless scaling). It is hidden originally: its face remains a blocking triangle, and adding points above the lower convex-envelope surface cannot change the original lower hull.

For any face ABC and its one new point p, deleting A exposes p with a slope arbitrarily close to the original face slope. More explicitly, take the affine projected functional ℓ with values 1 at A and 0 at B,C. Subtract t ε ℓ from the score relative to the original face plane, with t fixed sufficiently large that the positive excess at p becomes negative. Its scores at B,C stay zero. Every original site outside this face has strictly positive gap above the face plane by general position. Every added point in any OTHER face also has a strictly positive gap at zero lift: its projection is a positive barycentric combination of its own face vertices, at least one outside ABC, with strictly positive gap. There are finitely many points, so sufficiently small ε preserves all these gaps under O(ε) inclination. Therefore p becomes strict minimum after deleting A. Repeat for B,C. No deletion outside its face removes its original blocking triangle. Thus this point has exactly the three singleton exposing deletions. This already attains equality in (1) when m≤F.

## 5. Attainment with arbitrary additional two-exposable chain points

When m>F, place one main hidden point in every face, and choose one special triangular face for all m−F extra points. Apply an invertible affine map in the horizontal plane and subtract its original affine face-height plane. These operations preserve downward score ordering up to slope reparameterization; they are not an asserted Euclidean length isometry. In these coordinates its three original vertices are
    A=(-1,0,0), B=(1,0,0), C=(0,1,0).
Choose c∈(0,1), e.g.1/2. The special face main hidden point is P0=(0,c,ε(1−c)^2). Choose m−F distinct 0<y_j<c and extra points
    Q_j=(0,y_j,ε(1−y_j)^2).
All are strictly inside the projected triangle and above its plane. The x=0 collinearity here is temporary, removed below.

After deleting A, for any chosen point with y coordinate t∈{c,y_j}, select the slope s_y derivative of the strict convex curve z=ε(1−y)^2 at t, namely −2ε(1−t). Its score z−s_y y is uniquely smallest among P0, all Q_j, and C=(0,1,0), by strict convexity including the endpoint. Choose s_x negative with sufficiently large fixed multiple of ε so B's score −s_x is also strictly larger. The same argument with s_x positive works after deleting B, to make A's score +s_x larger. All these inclinations and score offsets are O(ε) in original physical slope coordinates, because the local affine map is fixed and the finite y list fixed. By the original-face gap argument of §4, every original or new site outside this special face remains above the selected strict minimum.

After deleting C, P0 can be exposed using s_y a sufficiently large positive constant times ε and s_x=0: P0 has the largest y of the remaining special-face points, beats A,B, and all other-face gaps persist. But each Q_j is strictly blocked by A,B,P0. Its projection lies strictly inside their triangle, and their interpolated height there is (y_j/c) ε(1−c)^2 < ε(1−c)^2 < ε(1−y_j)^2. Thus deleting C does NOT expose Q_j. Deleting any other original vertex also leaves its original triangle and cannot expose it. In particular P0 has exactly three singleton deletions and every Q_j exactly two.

For the ordinary faces, their earlier exposure witnesses remain valid by the same strict positive inter-face gap argument: the extra special face points, at ε=0, project to positive barycentric combinations strictly inside that DIFFERENT face, so have strictly positive score gap at each ordinary face's original supporting slope. All witness inclinations are O(ε); choose ε sufficiently small for all finitely many inequalities at once.

## 6. Restoring physical general position and concluding exactness

All intended strict exposures above are witnessed at actual slopes with positive finite gaps; all unintended exposures are excluded by strict blocking triangles with projection point strictly inside and lifted height strictly above. Hidden points lie inside original lower projection faces. These properties are open under sufficiently small physical perturbations of only the new sites, so preserve every A_p, their hidden statuses, the original lower triangulation and projection boundary count. Avoid the finitely many forbidden projection/physical determinants, keeping original H fixed (it is already generic). Each forbidden equality involving one or more new variables is a nonzero polynomial on their open neighborhoods: choose those new sites sequentially to avoid lines and planes determined by earlier ones. Thus fully generic genuine stocks exist, rational perturbations when the initial data are rational.

The construction attains exactly min(m,F) hidden points with |A|=3 and the remaining max(0,m−F) points with |A|=2. Equation (2) gives equality in (1).

## 7. Independent exact controls

The deterministic replay constructs real generic integer lower-visible stocks from perturbed paraboloid heights, computes their actual lower triangular facets and projected hull boundary, inserts the rational face-centered/chain sites with sufficiently small vertical lifts and generic physical perturbations, and verifies all singleton-exposing deletion sets via strict integer Fourier–Motzkin feasibility. It independently counts every true strict two-point downward trace by a separate Fourier–Motzkin test, as well as recomputing actual visible statuses and general position. The finite controls exercise below-face-count, at-face-count, and excess hidden populations with arbitrary base lower triangulations. The theorem follows from the analytical construction and bound, not the controls.

This finite count may be useful in weighted sampling conditioned on observed lower-visible fraction h, but taking h=n recovers the existing leading 3n bound; it does not by itself improve the unrestricted weighted δ_down constant.

Default exact replay: {"asserts":38260,"bases":16,"stocks":80,"visibleChecks":1022,"singletonChecks":6985,"twoCapTests":7117,"lowerFacets":640,"GPchecks":173458,"a3":384,"a2":48,"belowF":48,"atF":16,"aboveF":16,"FM":19603,"perturbAttempts":80}. It constructs actual generic physical sites and counts their real cap pairs, not just the combinatorial allocation of singleton deletions.
