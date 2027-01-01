# Inverse concentration and coverage restrictions for near-sharp diagonal or torus stocks

This is a short consequence of the quasiuniform facet-density theorem (and does not impose separation on the original stock).

Let P be an arbitrary finite stock in the parameter square [0,1]² of the diagonal surface F(x,y)=(x,y,x²,y²), or in the full flat angular parameter torus of the Clifford surface. Write N=|P| and δ for its covering radius in that fixed domain. Then, for sufficiently small δ,
alpha(conv F(P)) ≥ c δ^{-5/3}
(and the analogous Clifford-torus statement), with an absolute constant for either fixed standard domain.

Proof: choose a maximal δ-separated substock P' of P, greedily if desired. Every P label lies within δ of P' by maximality; every domain point lies within δ of P by the covering-radius definition. Hence P' is a 2δ-net of the domain and is δ-separated, a quasiuniform stock. Covering and disjoint-disk packing give |P'|=Theta(δ^{-2}). Apply the earlier diagonal/torus quasiuniform theorem to P'. Its actual hull is full-dimensional for sufficiently small δ, and alpha(conv F(P'))=Omega(|P'|^{5/6})=Omega(δ^{-5/3}). Any original full facet whose labels are all contained in P' remains a facet of the substock hull: its supporting hyperplane still contains all its original facet vertices spanning a three-dimensional face and strictly excludes the other retained labels, and the substock hull is full-dimensional. Thus any facet-independent set of P' is also facet-independent in the original hull. This works also for nonsimplicial original facets because retaining the entire facet includes its spanning vertices.

More generally, the occupancy variant of the theorem on the original δ-net itself implies alpha≥c N/B^{1/3}, where B is the largest occupancy of any coordinate strip of width Cδ with the fixed theorem constants (including boundary strips if applicable).

Therefore if an extremal sequence on either fixed surface achieved
alpha≤N^{2/3+o(1)},
necessarily
δ ≥ N^{-2/5-o(1)}
and B≥N^{1-o(1)}.
The first says that even after arbitrarily clustering some labels, one cannot keep a genuine parameter-area covering at the natural mesh N^{-1/2+o(1)}; there must be much larger holes. The second says at least one coordinate strip at the covering scale must contain almost all labels in exponent order. This is a necessary condition and does not establish that such concentration suffices.

## Inheritance on arbitrary axis rectangles (diagonal model)

The diagonal surface is invariant up to invertible affine coordinate changes under independent affine rescalings of the two parameter coordinates: x=a+s u,y=b+t v, s,t≠0, gives
(x,y,x²,y²) = (a+s u,b+t v,a²+2as u+s²u²,b²+2bt v+t²v²),
an invertible affine transformation of (u,v,u²,v²). Thus the covering-radius argument applies to any nondegenerate axis-parallel rectangle R after normalizing it to the unit square, with constants independent of its location and aspect ratio.

For any subset of actual stock labels in R that is quasiuniform on that normalized rectangle and has size M (or whose maximal separated covering substock has such size), the original full-dimensional hull has alpha≥c M^{5/6}, by the same inheritance argument. Consequently a near-sharp exponent stock in the diagonal model cannot contain arbitrarily large local quasiuniform patches with M≥N^{4/5+η} for any fixed η>0; those would force alpha≥N^{2/3+5η/6} times a constant. Equivalently even local normalized covering radii at any aspect ratio must be poor if a large area-filling substock is being claimed.

This is a rigorous necessary multi-scale concentration restriction, not a theorem that every finite planar stock has such a patch. Arbitrary hierarchical/fractal stocks can avoid this regularity, and the unrestricted C6 question remains open. The normalized-local-rectangle invariance is specific to the diagonal parabolic coordinate model; it is not asserted for arbitrary angular rescalings on the Clifford torus.
