# Linear superlinear lower-facet families on a rank-one paraboloid, in ordinary Euclidean Delaunay, and on S³

This is a stronger companion to T14785. That packet establishes the recursive linear family as genuine lower facets of arbitrary four-polytopes with a strictly convex planar projection. Here the entire lifted stock can instead be constrained to a fixed rank-one quadratic cylinder
(x,y,z,w)=(x,y,z,x²).
This yields genuine ordinary 3D Euclidean empty circumspheres after sufficiently strong compression in the other two spatial coordinates, and finally actual inscribed four-polytopes by stereographic projection. The construction retains the sharp superlinear adaptive-pair-cover lower Omega(N log log N) for the selected linear family in both actual classes. It does not assert a universal matching upper outside alternating projections, nor a sublinear independence number, nor any non-2-colorability of the marked family.

## 1. Inductive type and macro stock

The combinatorial recursive family is exactly as in the previous packet: from r old labels, form r left port groups A_p of r labels A_{p,q}, each followed by one anchor L_p, then r right anchors R_q each followed by a port group D_q of r labels D_{q,p}. Mark the r² cross tetra (A_{p,q},L_p,R_q,D_{q,p}), and a copy of the old marked family within each of the 2r port groups. The family is linear, since two cross tetra can share at most one anchor, each uses at most one label of any group, and local copies are disjoint between groups.

We maintain a rational rank-one bank of old points p_j=(u_j,v_j,z_j,w_j) with w_j=u_j², j=1,...,r, whose projection to (u,v) is a strict lower convex chain: u strictly increasing and successive slopes sigma_j strictly increasing. Each old marked four-set has affinely independent first-three-coordinate projection and its interpolating height plane w=l(u,v,z) lies strictly below all old outsiders. The base has r=4, p_j=(t,t³,t⁴,t²) for t=1,2,3,4, with its unique four-set marked. The next stages are full-dimensional (a strict lower tetra and any outsider certify this).

Choose finite rational support slopes theta_j strictly between adjacent secants sigma_{j-1},sigma_j, with theta_1<sigma_1 and theta_r>sigma_{r-1}. Then theta_j u-v uniquely maximizes at label j, and the theta_j are strictly increasing. Take small positive rational epsilon, h=epsilon², and macro parameters
A_p=1+epsilon theta_p, L_p=A_p+h,
R_q=2+epsilon theta_q, D_q=R_q+h.
For small epsilon all are positive, ordered as required, with each (A_p,L_p) and (R_q,D_q) consecutive. The macro point map is
V(t)=(t,t³,t⁴,t²).
For each macro tetra on A_p,L_p,R_q,D_q, write e_i for the elementary symmetric polynomial of degree i in these four positive parameters. Its outward affine support function on V(t) is
- (t-A_p)(t-L_p)(t-R_q)(t-D_q)
= -t⁴+e_1 t³-e_2 t²+e_3 t-e_4.
Thus its outward covector in our coordinates is n_{pq}=(e_3,e_1,-1,-e_2), with negative last coordinate because e_2>0. The product is strictly positive at every outsider by the consecutive pair property. Consequently each macro tetra is a strict lower facet. Its projected four labels are affinely independent: the four V values are independent as affine points of a permuted ordinary moment curve, and their unique normal direction has nonzero last coordinate. (Equivalently the generalized Vandermonde on powers 0,1,3,4 is nonzero for distinct positive t.)

## 2. Rank-one port implant and precise slope matching

At an extreme macro root T of a marked tetra, let P be the product of the three other roots minus T. This is n_{pq}·V'(T), since it is the derivative of the negative product at T. At T=A_p,
P_{pq}=h(R_q-A_p)(D_q-A_p).
Let P^0_p denote the value with reference right pair 2,2+h instead of R_q,D_q. At T=D_q,
P'_{pq}=-h(D_q-A_p)(D_q-L_p).
Let (P')^0_q be the reference value with left pair 1,1+h. These references are defined whether or not the respective labels actually occur.

Set E=2h epsilon, B=E epsilon. We have
(P_{pq}-P^0_p)/E -> theta_q,
(P'_{pq}-(P')^0_q)/E -> theta_p
as epsilon→0. For the left difference, expand the product after shifting both factors by epsilon theta_q:
P-P^0 = h epsilon theta_q [(2-A_p)+(2+h-A_p)+epsilon theta_q].
The bracket tends to 2. For the right difference expand after replacing the factors X=D_q-1,Y=D_q-1-h by X-epsilon theta_p,Y-epsilon theta_p:
P'-(P')^0 = h epsilon theta_p [X+Y-epsilon theta_p],
again the bracket tends to 2. Also e_1→6 uniformly over the finitely many macro pairs. Therefore E-e_1 B=E(1-e_1 epsilon)>0 eventually, and the same two limits hold when dividing by E-e_1 B instead of E. Choose epsilon sufficiently small that both normalized quotients lie strictly in the corresponding theta_j support intervals.

Let P_ref denote P^0_p or (P')^0_q for the port group T. Define the actual replacement of V(T) by the AFFINE image of the old rank-one lifted bank:
X_j=(x_j,y_j,zz_j,x_j²),
x_j=T+rho u_j,
y_j=T³+rho(3T²u_j+B v_j),
zz_j=T⁴+rho((4T³+P_ref)u_j+E v_j+eta z_j),
where eta,rho are positive rational scales to be chosen. Since w_j=u_j², x_j²=T²+2T rho u_j+rho² w_j. In the old four lifted coordinates this is an invertible affine mapping with column vectors
rho(1,3T²,4T³+P_ref,2T),
rho(0,B,E,0),
rho(0,0,eta,0),
rho² e_4.
Its determinant is rho^5 B eta>0, and its first-three-coordinate linear mapping is itself invertible.

The first-order outward support comparison under macro n_{pq}, between two members of this same port group, is the difference of the values
(P-P_ref)u_j+(e_1 B-E)v_j-eta z_j.
Here the coefficient of u follows directly from n_{pq}·V'(T)=P and the extra P_ref in the third physical coordinate whose covector coefficient is -1. At eta=0 this expression is (E-e_1 B) times [(P-P_ref)/(E-e_1 B)]u_j-v_j. It thus uniquely maximizes at its designated q on the left or p on the right, by the preceding slope limits. A sufficiently small positive eta preserves all the finitely many strict comparisons simultaneously. This is the only condition needed to choose eta.

## 3. Local facets and cross facets simultaneously exposed

For an old marked local lower facet, let its outward covector be m=(a,b,c,-1) normalized by its nonzero projected determinant. Under the affine implant of section 2 with linear part M_rho, its outward covector is M_rho^{-transpose} m. As rho→0,
rho² M_rho^{-transpose}m -> n_T=(2T,0,0,-1).
Indeed its values on the three fixed tangent vectors obtained by dividing the first three columns by rho are respectively rho a,rho b,rho c, tending to zero; its value on e_4 is exactly -1. Those tangent vectors are linearly independent and span the rank-one-cylinder tangent plane w=2T x at the level of differences. Their annihilator with last component -1 is n_T. This limiting support is strictly isolating at the macro vertex: for any other macro parameter S,
n_T·(V(S)-V(T))=-(S-T)²<0.
The transformed local tetra is strictly lower and excludes all same-group outsiders by affine invariance, and all other macro group outsiders for sufficiently small rho by this strict limiting inequality. Its first-three-coordinate determinant is nonzero and the transformed outward covector has negative last component.

A marked cross tetra uses exactly one label of each of its four original macro groups. Its projected affine determinant stays nonzero as rho→0, by the macro determinant. Its normalized lower support covector n_{pq}(rho), with fixed last coordinate -e_2, tends continuously to n_{pq}. Outsiders in nonselected macro groups remain strictly excluded by the macro margin. For an outsider j and selected i in the same port group, their difference has the form rho times the fixed tangent displacement difference, plus rho² (u_j²-u_i²)e_4. Dividing their outward support difference by rho, the limit is exactly the difference of the strict port scores in section 2, negative for the outsider. Therefore all same-group outsiders are strictly excluded as well for small rho. There are finitely many inequalities, so one common small positive rational rho suffices for all local and cross tetra.

## 4. Inductive planar chain and generic rational stock

Within a port group, the x order is the old u order, and the new successive projected secant slopes are exactly 3T²+B sigma_j, strictly increasing. For consecutive macro parameters S,T, their projected old secant slope for (t,t³) is S²+ST+T². Its difference from the derivative 3T² at T equals (S-T)(S+2T). For all sufficiently small epsilon, every macro parameter stays above 1/2 and every adjacent macro gap is at least h: within a pair the gap is h, between neighboring pairs in the same block it is epsilon times a fixed positive theta difference minus h, and the gap between left and right blocks tends to one. Hence the magnitudes of the old neighboring secant differences from the derivative are bounded below by 3h/2. Since B=2h epsilon²=o(h) and the sigma_j are fixed, all internal slopes 3T²+B sigma_j strictly lie between the old previous and next macro secant bounds wherever present. Cross-group secants converge to the old macro values as rho→0, and the macro strict x order persists. These finite strict inequalities give a strict projected convex chain for the complete new stock. All labels are distinct exposed vertices, and the induction is complete.

The rank-one condition poses no obstacle to general position. If needed, perturb spatial label j by a common small rational t times (j,j³,j⁴), for j≥1, and recompute its last coordinate as its new x². For every five-label affine determinant, the coefficient of t^5 is the nonzero permuted Vandermonde on powers 0,1,3,4,2; it follows from multilinearity of the columns, whose maximal degrees are 0,1,1,1,2. For every first-three-coordinate four-label determinant, its coefficient of t^3 is the nonzero generalized Vandermonde on powers 0,1,3,4 (the labels j are positive). Thus a finite list of exceptional t can be avoided while preserving the strict projected chain and all marked supporting inequalities. General position is not needed for the recursive step but can be ensured for each completed finite bank.

The counts and all-N extension are as in the previous packet:
n_1=4,f_1=1,
n_{k+1}=2n_k(n_k+1), f_{k+1}=n_k²+2n_k f_k,
so f_k/n_k=Theta(k) and k=Theta(log log n_k). For an arbitrary large N, assemble floor(N/n_k) disjoint copies for the largest n_k≤N, plus singleton labels. Use an auxiliary macro stock V(t) at any fixed strictly increasing positive parameters, implant each copy via the formula of section 2 with P_ref=0, a small positive B fitting the finitely many internal chain slopes, and any positive E,eta (there are no prescribed cross-port scores for this copy-only assembly). The strictly isolating limiting support in section 3 remains valid and proves all local marked facets; the chain argument works with the fixed positive old macro spacing. Copies are disjoint and the family remains linear. They use at least half the N labels and log log n_k=Theta(log log N), proving the all-N lower Omega(N log log N).

## 5. Transfer to genuine ordinary Euclidean Delaunay and inscribed polytopes

Fix any completed finite rank-one bank, after generic perturbation if necessary. Take actual three-dimensional Euclidean sites
s_j=(x_j, mu y_j, mu z_j)
with a sufficiently small positive rational mu. Their Euclidean paraboloid lift is
(s_j, ||s_j||²)=(x_j,mu y_j,mu z_j,x_j²+mu²(y_j²+z_j²)).
Undoing only the positive linear compression in the second and third coordinates of this four-dimensional lift, these points tend to the rank-one bank as mu→0. Every marked projected affine determinant and every strict lower outsider determinant therefore retains its nonzero sign for sufficiently small mu. (If first-four-point and full-five-point genericity were imposed on the rank-one bank, they also persist.) Thus every marked tetra is a genuine strict ordinary Delaunay tetra of the actual three-dimensional Euclidean sites: its unique circumsphere has every nonvertex site strictly exterior, because the difference of a paraboloid height from its affine plane is the sphere power. Explicitly for plane w=a·s+b one obtains power ||s-a/2||²-(b+||a||²/4); the radius is positive for four distinct affinely independent contact sites.

To obtain actual points on the fixed unit sphere S³, use rational stereographic coordinates
S(s)=(2s/(1+||s||²), (||s||²-1)/(1+||s||²)).
They are all distinct and have squared norm one exactly. On homogeneous rows the map from paraboloid lift is the invertible linear map
(1,s,||s||²) -> (1+||s||², 2s, ||s||²-1),
followed by division by the strictly positive first coordinate. Therefore every affine determinant sign is preserved (up to one common orientation sign, here positive); in particular every actual strict supporting lower tetra maps to a strict supporting tetra facet of the inscribed four-polytope. Its vertices are all extreme as distinct unit spherical points. For generic full-dimensional banks this polytope is simplicial. The marked family retains exact linearity and its superlinear size, and thus requires superlinear pair hitting in genuine ordinary Delaunay and inscribed geometry.

## 6. Exact control

The standalone rational checker starts from t=1,2,3,4 and constructs the full second stage N=40, 24 marked tetra, 144 distinct pairs. Its deterministic halving searches test all port and convex projected-chain conditions and all 864 actual lower outsider determinants in the rank-one model. The selected scales are epsilon=1/512, B=1/34359738368, E=1/67108864, eta=1/274877906944, rho=1/35184372088832. It then finds mu=1/2048 and checks all 864 genuine Euclidean Delaunay outsider inequalities again; stereographic projection is checked against the actual lifted determinant signs and every unit sphere identity. Full affine determinant censuses are included in control.json. The theorem is the analytic induction, not an extrapolation from this finite control. All data and replay are rational BigInt.

## Scope

This is an actual geometric lower for the minimum graph-pair cover, in particular disproving a universal linear-size pair hitting strategy even for generic inscribed simplicial four-polytopes or for ordinary 3-dimensional Delaunay tetra families. It does not close the original C6 independence question or the Dobbins–Lee transversal ratio one conjecture: the marked linear family itself has the explicit weak two-coloring from the earlier recursive abstract construction. The actual full facet family may have additional constraints, but this packet does not claim their independence optimum. The fixed alternating-three-dimensional-projection regular lower problem remains separate, because this implant maintains only a convex two-dimensional projection. 
