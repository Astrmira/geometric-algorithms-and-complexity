# Thin second-order tangent-cloud pair capacity on fixed diagonal and torus surfaces

## Theorem

Fix finitely many distinct macro parents of either the diagonal product-parabola F(x,y)=(x,y,x²,y²), or the Clifford torus T⊂S³. At each parent i choose fixed independent vectors w_i,z_i∈R² in its parameter chart and a finite local label bank (b_{ij},c_{ij}). The b values in each bank are distinct. Place the actual local parameters at the macro parameters plus
ε b_{ij} w_i + ε² c_{ij} z_i.
For the torus the increments are in its product angular coordinates, or in the product rational rotation parameter chart (so the angle increment is 2 arctan of the stated parameter increment). Assume all local banks have no three collinear in (b,c), and the relevant three-dimensional feature stocks
P_i={(b,c,b²)}, Q_i={(b,c,c²)}, and, for the arbitrary torus if needed, R_i={(b,c,bc)}
have no four coplanar. These assumptions are vacuous when a bank is smaller than the specified number of labels.

For all sufficiently small ε>0, every actual strict supporting tetrahedron containing exactly two labels from one parent and two from a different parent contains an endpoint pair that is a convex-hull edge in at least one of P_i,Q_i (diagonal model) or P_i,Q_i,R_i (torus). The third feature is unnecessary on a torus macro stock with no opposite pairs p_j=−p_i. Consequently the entire 2+2 facet subfamily has an independent set of at least N/12 labels in the diagonal or non-antipodal torus cases, and N/18 on the general torus, where N is the total stock size.

This extends the ordinary full two-dimensional tangent-cloud barrier to the commonly used thin (first order along one direction, second order across it) model. It still concerns only fixed macro points, fixed local offsets and charts, sufficiently small ε, generic local feature banks, and the 2+2 facet subfamily. It is not a theorem for arbitrary high-order or nongeneric cascades, for all facets of the actual hull, or all stocks on these surfaces. Higher-order degeneracy and deliberately coplanar local feature stocks are genuine remaining escape mechanisms.

The three feature alternatives are not merely artifacts of the proof: the attached three exact actual rational N=19 stocks respectively demonstrate a diagonal and a torus 2+2 tetra whose endpoint pairs miss the first graph but belong to the second, and a double-antipodal torus tetra whose pairs miss both the first and second graphs but belong to the third.

## 1. First and second order extraction

Suppose a prohibited configuration occurs at arbitrarily small ε. Fix four contact labels and their two parent indices by a subsequence (finitely many), and take a convergent subsequence of the unit oriented ambient support normals n_ε→n_0. Support values are nonnegative on all vertices and equal zero at the four contacts after subtracting the common support constant. The macro parents have equal limiting support values. Write ℓ_i for the derivative row of the support along the two parameter coordinates at parent i, and write q_i(w) for half the second derivative of the support along w. Both depend continuously on the support normal.

In each local cluster take differences from one of the contact labels a. Taylor expansion gives
Δg = ε (ℓ_i·w_i) Δb + ε²[(ℓ_i·z_i) Δc + q_i(w_i) Δ(b²)] + O(ε³),
nonnegative for every r, and zero when r is the other contact label. All remainder estimates here and below are along fixed finite banks and unit normals as ε→0. Because b values are distinct, equality at the other contact first forces ℓ_i·w_i = O(ε). If either limiting coefficient ℓ_{i,0}·z_i or q_{i,0}(w_i) is nonzero, divide by ε², take a convergent subsequence of the bounded first coefficient, and obtain a nonzero affine supporting functional on P_i=(b,c,b²). The pair must be a feature hull edge: no four coplanar implies the exposed proper face has at most three affinely independent labels, so every pair of its labels is an edge. For at most three labels, distinct b and planar noncollinearity give the same conclusion directly.

Therefore we need only handle the case when both endpoints have limiting ℓ_i·z_i=0 and q_i(w_i)=0. Since w_i,z_i are independent and ℓ_i·w_i tends to zero, the limiting normal is orthogonal to the full tangent planes of both macro parents, and its quadratic form vanishes along both thin directions. Use the exact common-normal classification from the preceding full tangent-cloud theorem; the simple calculations are recalled below.

## 2. Diagonal model: shared-coordinate higher-order reduction

For a support normal n=(n_1,n_2,n_3,n_4), tangent row at (x_i,y_i) is
ℓ_i=(n_1+2x_i n_3,n_2+2y_i n_4),
and quadratic form is n_3 w_x²+n_4 w_y². A common unit normal to two distinct tangent planes requires equality of one of their coordinates: otherwise both n_3,n_4 and then n_1,n_2 vanish. Suppose their x coordinates agree and y coordinates differ (the other case is symmetric). Then n_{0,4}=n_{0,2}=0, n_{0,3}≠0, and the vanishing quadratic form at each endpoint forces w_i along the y-axis. Write
w_i=(0,α_i), z_i=(β_i,γ_i), with α_iβ_i≠0.
The actual x increment is ε²β_i c and y increment is εα_i b+ε²γ_i c. The tangent x coefficient ℓ_x=n_1+2x_i n_3 is common to both parents; let ℓ_{y,i}=n_2+2y_i n_4.

Now the exact local support difference is
Δg =
εα_i ℓ_{y,i} Δb + ε²(β_i ℓ_x+γ_i ℓ_{y,i}) Δc
+ n_4[ε²α_i²Δ(b²)+2ε³α_iγ_iΔ(bc)+ε⁴γ_i²Δ(c²)]
+ ε⁴ n_3 β_i²Δ(c²).
At the chosen other contact, the scalar multiplying ℓ_{y,i} after division by ε is α_i Δb+εγ_iΔc, bounded away from zero for small ε. Hence
|ℓ_{y,i}| ≤ C(ε|ℓ_x|+ε|n_4|+ε³).
Subtracting the two tangent y rows, ℓ_{y,i}−ℓ_{y,j}=2(y_i−y_j)n_4, gives
|n_4| ≤ C(ε|ℓ_x|+ε|n_4|+ε³),
so after absorption n_4=O(ε|ℓ_x|+ε³), and both ℓ_{y,i} obey the same bound.

Set Λ=ε²|ℓ_x|+ε⁴. All n_4 terms and the ε²γ_i ℓ_{y,i} term in Δg are O(ε Λ). Thus
Δg = εα_iℓ_{y,i} Δb + ε²β_iℓ_x Δc + ε⁴ n_3 β_i² Δ(c²) + o(Λ).
After division by Λ all coefficients are bounded and at least one of the c or c² coefficients remains nonzero in a subsequential limit: if |ℓ_x|/ε² diverges, the linear c coefficient does; if it stays bounded, the c² coefficient does because n_{0,3}β_i²≠0. This yields a nontrivial support on Q_i=(b,c,c²). The endpoint pair is a Q_i hull edge. This argument covers the degenerate shared-x fiber case at both endpoints; the shared-y case swaps physical x and y but still uses Q_i in the label coordinates (b,c). The diagonal proof is complete.

## 3. Torus notation and common normals

A macro point is p_i=(a_i,b_i^{circ}) where each circle vector has squared norm 1/2. Use J for 90-degree plane rotation. Write the support normal as n=(A,B). In chart increments x,y the two factors are
C(x)a_i+S(x)J a_i and C(y)b_i^{circ}+S(y)J b_i^{circ},
where C is even and S odd. For angular charts C=cos, S=sin; for rational rotation parameter charts C=(1−t²)/(1+t²), S=2t/(1+t²). In both cases
C(t)=1−c_2 t²+O(t⁴), S(t)=s_1 t+O(t³),
with c_2,s_1>0 and the corresponding smooth derivative expansions. All calculations below work for either choice.

A common normal at both parents has A parallel to both a_i,a_j (or zero) and B parallel to both b_i^{circ},b_j^{circ} (or zero). If just A is nonzero, equal support values force a_i=a_j rather than antipodal, and the local quadratic form is a nonzero multiple of x². Similarly B-only requires equal second factor and quadratic y². If both A,B nonzero, each factor must be equal or opposite. If exactly one factor is opposite, support equality is impossible. Both opposite is the only remaining case because parents distinct: p_j=−p_i and A·a_i+B·b_i^{circ}=0 with opposite nonzero summands. The quadratic form is then a nonzero multiple of x²−y².

## 4. Torus shared-coordinate fiber: second higher-order feature Q

First consider limiting normal A-only, same first factor a, different second factors d_i,d_j. The zero quadratic condition along both thin directions forces w_i=(0,α_i), z_i=(β_i,γ_i) with α_iβ_i≠0. Define ℓ_x=A·Ja, ℓ_{y,i}=B·Jd_i. At ε>0 the vector B need not be zero, but tends to zero. For the first factor increments ε²β_i c, Taylor gives the support difference
s_1 ε²β_iℓ_x Δc − c_2 ε⁴β_i²(A·a) Δ(c²) + O(ε⁶).
For the second factor increments εα_i b+ε²γ_i c, the corresponding difference has leading term s_1 εα_i ℓ_{y,i} Δb, and all other terms are O(ε²||B||), including the transverse tangent term. Equality at the second contact yields
ℓ_{y,i}=O(ε|ℓ_x|+ε||B||+ε³)
at both parents because the b difference is nonzero.

If d_i,d_j are not parallel, the two tangent rows B·Jd_i,B·Jd_j span the two components of B, yielding
||B||=O(ε|ℓ_x|+ε||B||+ε³).
If they are parallel they must be opposite because these circle vectors are distinct. From equality of actual support values at one contact in each cluster, the macro difference B·(d_i−d_j)=2B·d_i is compensated by the local first-factor increments which are O(ε²|ℓ_x|+ε⁴), and second-factor increments which are O(ε||B||). Thus
|B·d_i|=O(ε²|ℓ_x|+ε⁴+ε||B||).
Together with the tangent bound this again gives the displayed norm bound. Absorb the ε||B|| term to obtain ||B||=O(ε|ℓ_x|+ε³).

At scale Λ=ε²|ℓ_x|+ε⁴ all O(ε²||B||) terms are O(εΛ), so the remaining support differences are
s_1 εα_iℓ_{y,i}Δb + s_1 ε²β_iℓ_xΔc − c_2 ε⁴β_i²(A·a)Δ(c²)+o(Λ).
Since A·a tends to a nonzero number, the same boundedness/nonzero argument as in Section 2 gives a nontrivial affine support on Q_i. B-only and equal second factor are symmetric. This proves the non-antipodal torus claim.

## 5. Torus opposite-parent degeneracy: mixed feature R

It remains to handle p_j=−p_i and both limiting normal components nonzero, radial contributions cancelling. The limiting quadratic form is a nonzero multiple of x²−y², so its zero thin directions have form
w_i=(α_i, σ_i α_i), α_i≠0, σ_i∈{−1,1},
with z_i=(β_i,γ_i) independent, i.e. β_i−σ_iγ_i≠0. Similarly at j, possibly with a different σ.

Define at p_i=(a,d)
r=A·a, s=B·d, ρ=r+s,
p=A·Ja, q=B·Jd, T=|p|+|q|.
Here ρ→0, T→0, and r→r_0≠0, s→−r_0. At the opposite parent all four radial/tangent coefficients have the opposite signs. For each parent k∈{i,j} put L_k=p+σ_k q, M_k=β_k p+γ_k q and t=εα_k b. Expand both factor functions about t and σ_k t, with transverse increments ε²β_k c and ε²γ_k c. Because C is even and S odd, the exact leading pure-thin terms are ρ(C(t)−1)+L_k S(t). The first-order transverse Taylor terms are ε²c(β_k r+σ_kγ_k s) C'(t)+ε²c M_k S'(t); the remaining transverse Taylor error is O(ε⁴), uniformly on the finite banks. Accounting for the common parent sign η_k∈{+1,−1}, the local support change from the macro parent is thus
η_k [ s_1 εα_k L_k b + s_1 ε² M_k c
− c_2 ε² α_k² ρ b² − 2c_2 ε³ α_k(rβ_k+σ_k sγ_k) b c
+ O(ε³|L_k|+ε⁴|ρ|+ε⁴T+ε⁴) ].
This expansion uses C'(t)=−2c_2 t+O(t³) and S'(t)=s_1+O(t²). In particular the potentially higher pure b powers are controlled by the same cancelling radial/tangent combinations ρ,L_k rather than by unrelated coefficients.

Equality at the two contacts of each parent, with distinct b values, gives
L_k=O(εT+ε|ρ|+ε²).
Equality between actual contacts of the opposite parents also compensates their macro support difference 2ρ, so the preceding expansion gives
ρ=O(ε(|L_i|+|L_j|)+ε²T+ε²|ρ|+ε³).
Substitute the two L bounds and absorb the ε²|ρ| term. It follows that
ρ=O(ε²T+ε³), and L_k=O(εT+ε²).

Now use Λ=ε² T+ε³. The pure radial ε²ρ b² term and every displayed remainder are o(Λ), and the surviving support differences (after subtracting one contact) are, up to the common η_k sign,
s_1 εα_k L_k Δb + s_1 ε² M_k Δc − 2 c_2 ε³ α_k(rβ_k+σ_k sγ_k) Δ(bc) + o(Λ).
After division by Λ these coefficients are bounded. The limiting mixed coefficient is nonzero whenever T/ε stays bounded, since rβ_k+σ_k sγ_k → r_0(β_k−σ_kγ_k)≠0. If T/ε diverges, then Λ is of order ε²T and L_k/T→0 by the established bound. Hence any limit direction of (p,q)/T is nonzero and orthogonal to (1,σ_k), so M_k/T=β_k p/T+γ_k q/T has nonzero limit on a subsequence by the independence condition on z_k. The linear c coefficient is then nonzero. This reasoning does not require separately classifying whether σ_i=σ_j; if both cannot hold in the divergent case then that case simply cannot occur.

We have obtained a nontrivial affine support on R_k=(b,c,bc), so the endpoint pair is an R_k hull edge. This exhausts the degenerate opposite-parent case and proves the full torus classification.

## 6. Conclusion and color count

As in the earlier full tangent theorem, the fixed-label compactness contradiction proves the pair assertion uniformly at every sufficiently small ε. Each feature hull graph is planar, and a union of r of them is (6r−1)-degenerate by the bound e(S)≤3r(|S|−1) on every nonempty induced subset. Hence choose a largest of at most 6r weak graph color classes independently in every cluster. This supplies the claimed N/12 or N/18 independent labels for all 2+2 facets. A missing local feature GP can obstruct this particular argument because a supporting 3D face with many labels may have diagonals not in its 1-skeleton; higher-order perturbations can resolve that degeneracy. Such constructions are explicitly outside the theorem.

## 7. Exact controls and genuine necessity of higher features

The standalone checker constructs four actual rational N=25 banks (five macro parents, five offsets per cluster) in the diagonal and torus models, with chart scaling ε=1/1000. It verifies all 53,130 five-point determinants and 265,650 exact support-side predicates in each stock, the three feature graph catalogs per cluster, and all 2+2 actual facet classifications. These particular banks have respectively 35,97,53,31 such facets and zero first-feature misses.

Three designed N=19 banks show why the second and third features cannot simply be dropped:
* diagonal shared-x parents with thin direction along y and transverse x: both marked endpoint pairs absent from the planar and P=(b,c,b²) graphs, present in Q=(b,c,c²);
* Clifford torus shared-first-factor parents with the same thin geometry: likewise both pairs require Q rather than P;
* Clifford torus opposite parents with thin direction (1,1), transverse (1,−1): both endpoint pairs absent from planar, P and Q graphs and present in R=(b,c,bc).

All three are explicit rational physical stocks at ε=1/1000000, with all 11,628 five-point determinants nonzero in each, and all 15 outside points strictly on the same side of the marked four-label supporting hyperplane. Thus they are genuine simplicial-polytope facets, not a weak limiting contact. The source local offsets, macro parents and chart directions are in control.json and the deterministic checker. Run node check.js. None of these exact controls claims that the coloring constants themselves are sharp.
