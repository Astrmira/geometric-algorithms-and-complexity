# C6: Acute root inflation of complex cylindrical tetrahedral families

This proven sufficient construction enlarges the class of rooted hypergraphs known to admit arbitrarily acute root realizations. Unlike the forest and loose-cycle wedge proofs, it allows an arbitrary already complicated nonroot tetrahedral family of the stated cylindrical kind.

## Theorem

Let H be a finite selected 4-uniform hypergraph on a stock of points (p_i,z_i)∈R²×R with all planar positions p_i distinct. Assume each prescribed tetrahedron is affine-independent and has a strict supporting polynomial of the form

f_E(p,z)=||p||²−a_E·p−c_E z−d_E,

zero at its four contacts, positive at every other site, with c_E<0 for every selected E. No common numerical values of the coefficients are assumed. The same conclusion holds if all c_E>0 by reflecting z.

Construct the rooted hypergraph H⁺ by keeping the whole original H, adjoining a common root r, and for each original site i adjoining two distinct new labels i',i'' together with the root hyperedge {r,i,i',i''}. Then H⁺ has genuine strict empty-sphere tetrahedral realizations in R³ in which all selected sphere-center directions at r are in arbitrarily narrow angular cones. Consequently H⁺ occurs as actual selected tetrahedral facets of inscribed simplicial 4-polytopes. If H is linear then H⁺ is linear as well: different star edges meet only at r, and any old edge meets a star group in at most its unique original label. No high-transversal property for H⁺ itself is asserted, since the added labels change its independence problem.

## Proof

For each i choose a planar slope vector s_i so that every incident E has

(2p_i−a_E−c_E s_i)·v₀>0

for one fixed nonzero planar vector v₀ (e.g. v₀=(1,0)). This is possible because all c_E<0: take s_i a sufficiently large positive multiple of v₀. If no edge is incident, choose s_i arbitrarily. Therefore there is an open cone of planar directions near v₀ satisfying all these strict derivative inequalities for each site.

For one positive δ to be chosen, change heights to

h_i=−||p_i||²+δ z_i.

Give site i a candidate upper support plane

L_i(p)=h_i+(−2p_i+δ s_i)·(p−p_i).

At another original planar position p_j the gap is

L_i(p_j)−h_j = ||p_j−p_i||²+δ(z_i−z_j+s_i·(p_j−p_i)).

It is strictly positive for every i≠j when δ is sufficiently small, because all planar positions are distinct and the finite choices of s_i were made first.

Transform every nonroot support polynomial by substituting z=(h+||p||²)/δ. It becomes

g_E(p,h)=(1−c_E/δ)||p||²−a_E·p−(c_E/δ)h−d_E.

Its first coefficient is strictly positive, so it may be divided by that coefficient to obtain a proper parabolic-cylinder support of the form required in c6-acute-root-cylinder-bridge. At the original transformed labels all old strict values are exactly preserved before this normalization. Also the four transformed contacts of E remain affine-independent. On those contacts the original equality gives ||p||²=a_E·p+c_E z+d_E, hence h=−a_E·p+(δ−c_E)z−d_E; this is an invertible affine change of the original contact coordinates since δ−c_E>0.

Now adjoin two points for each i, at distinct sufficiently small independent planar displacements v from p_i in the common strict derivative cone at i, and with height exactly L_i(p_i+v). The triple consisting of i and its two new points is affinely-independent in horizontal projection. At this new point we have

z*=(h+||p_i+v||²)/δ = z_i+s_i·v+||v||²/δ,

so

g_E(p_i+v,L_i(p_i+v))
 =f_E(p_i,z_i)+(2p_i−a_E−c_E s_i)·v+(1−c_E/δ)||v||².

If E is incident to i, the first term is zero, the linear term is strictly positive by the chosen direction, and the quadratic term is nonnegative. If E is not incident, its original strict positive margin persists by continuity for sufficiently small v. Hence all original nonroot support polynomials remain strict against every new point. And because every other root upper plane L_j already lies strictly above h_i for j≠i, the points added in L_i stay strictly below L_j for sufficiently small v. All root triples are therefore actual strict exposed **upper** triangles, and all selected nonroot tetrahedra retain the strict cylindrical supports. The new planar labels can be chosen pairwise distinct by sufficient smallness.

These are exactly the hypotheses of the strict parabolic-cylinder sufficient criterion in c6-acute-root-cylinder-bridge. Scale h vertically by arbitrarily small positive η, retain all actual nonroot strict circumspheres by solving their contact equations, and make all root triangle outward normals arbitrarily close to the vertical. Choose an inversion origin sufficiently far downward, so it lies strictly on the inward side of all these root planes and outside every selected nonroot ball, then invert and adjoin r at the origin. The exact mixed inversion equivalence gives all root and nonroot strict tetrahedra and the desired acute root. A sufficiently small generic perturbation can preserve every strict inequality and any strict angular aperture bound already achieved.

This proves the theorem, with rational choices throughout whenever input data are rational; otherwise first take appropriate finite strict rational approximations.

## Application to the monograph's large actual geometric families

The main pair-at-first-divergence construction in paper/geometric-transversals/chapters/13-facets.tex (thm:tetra, blob 16dfde671707baafad7dc14dd582bcc51d3dfbcb45e2a896954cfde719eddf8c) provides suitable cylindrical stocks before its final physical scaling.

For fixed finite tree parameters use exactly its data X_ib=x_i+λb, Z_ib=Y_i+λ b V_i+λ²B_b. In the four-contact equations of the monograph omit the squared-norm correction λ⁴||Z||², using instead

X²−[w,Z]−ℓ X−c=0.

Its proof at λ→0 is unchanged: the four contact equations have the same limiting two value plus two tangent system after the endpoint-row divisions (nonsingular); the third-leaf limiting strict values are unchanged; and on each contact leaf subtraction of the interpolation through a,h and division by λ² gives exactly the same strict positive residual at all other labels. The squared-norm correction in the original proof was only an O(λ²) error after this division, so deleting it preserves the argument. Likewise the contact matrix is invertible for sufficiently small positive λ by the same limiting nonsingular system. For the finite original designated family choose one sufficiently small λ working simultaneously. The normal parameters have both positive components p,q by their limiting formulas. The leaf centers x_i are distinct and λ may be additionally small compared to the minimum interleaf x-gap, so all X_ib are distinct.

Now let the physical first two base coordinates be (X,τ Z₁) and its third coordinate Z₂, with τ>0 arbitrarily small. Add the term τ² Z₁² to the preceding cylinder power and solve the same four contact equations for its affine coefficients. The contact matrix in original (X,Z₁,Z₂,1) coordinates stays invertible; for fixed λ and finite stock all strict noncontact signs and the positive q coefficient persist as τ→0 by continuity. The resulting powers are exactly

X²+(τ Z₁)² − ℓ X − (p/τ)(τ Z₁) + q Z₂ − c,

in the required form with c_E=−q<0 (the monograph's bracket is [w,Z]=p Z₁−q Z₂). Thus the theorem applies to the strict base stock with distinct planar X, including any selected linear or high-Berge-girth subfamilies established by the slot-matching work. In particular acute-root re-realization is compatible with arbitrarily high root valence and a nonroot geometric incidence family of unbounded weak chromatic number and arbitrarily large girth.

This does not establish the full acute-root conjecture: H⁺ is a special star inflation, where each root triple contains exactly one old nonroot-active label and two fresh labels of degree one. General rooted linear hypergraphs may have all three labels in each root edge participate in unrelated nonroot tetrahedra, and their mixed triangle cap constraints remain an open problem.
