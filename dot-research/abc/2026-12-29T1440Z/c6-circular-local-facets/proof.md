# C6: exact local facet correspondence for the circular cloud

Scope: a new structural description inside the leaves of the relative circular kinetic construction. It completes the preceding cross-leaf classification, but does not prove a global o(N) facet-independent set upper bound.

## Theorem

Fix at least three distinct circular center parameters t_i and r_1,r_2>0 with r_1²+r_2²=1. Write
C_i=(r_1 cos t_i,r_1 sin t_i,r_2 cos 2t_i,r_2 sin 2t_i),
V_i=C'_i, and let W_{i1},W_{i2} be the transverse vectors from the relative circular kinetic construction. For a finite bank of ordered distinct b, set H_b=b² C''_i/2+Y_b W_{i1}+Z_b W_{i2}. Consider its exact spherical cloud with expansion
P_b(e)=C_i+e b V_i+e² H_b+o(e²).
The construction by rational sphere charts provides this expansion; the conclusion is unchanged by any o(e²) perturbation. Let the local lift L_i(b)=(b,Y_b,Z_b,b²). Assume each leaf has at least five labels, every five local lift points are affinely independent, and every four projected points (b,Y_b,Z_b) are affinely independent.

For each strict local facet F of conv L_i, orient its affine functional
ell(b,Y,Z,w)=c+u b+pY+qZ+beta w
nonnegative on the local lift hull. By the assumptions, its four labels uniquely determine the functional up to positive scale, and beta is nonzero. There is a unique vector n_F satisfying
n_F·V_i=0, n_F·W_{i1}=p, n_F·W_{i2}=q, n_F·C''_i/2=beta.
Set Q_F(C_j)=n_F·(C_j-C_i).

(i) If a particular quadruple of labels within leaf i is a facet of the full inscribed cloud along any sequence e→0, that quadruple is a strict local facet and its induced Q_F is nonnegative at every center j.

(ii) Conversely, if F is a strict local facet and Q_F(C_j)>0 for every j≠i, F is a facet of the full cloud for every sufficiently small positive e.

(iii) Consequently if every local facet has Q_F(C_j)≠0 for all j≠i (the ordinary finite genericity condition), the full one-leaf facets are exactly the strict local facets satisfying all those strict center signs. Without this condition the assertion is only necessary/nonnegative and sufficient/positive; equality at a different center is not silently resolved.

(iv) In particular replace, in every fixed local bank, (Y_b,Z_b) by (M Y_b,M Z_b) for a common sufficiently large positive scalar M. Then for all sufficiently small positive e, the one-leaf facets of the full cloud are exactly all strict lower facets of the original local lift over (b,Y,Z) (those oriented with beta>0). Upper facets are excluded. This conclusion does not depend on the cross-leaf edge bank being generic.

## Proof

The vectors V_i,W_{i1},W_{i2} form a basis of the tangent space of S³ at C_i. They are mutually orthogonal and nonzero. Indeed the previous explicit rotated vectors have W_{i1}²=1, W_{i2}²=4r_2²+r_1² and V_i²=r_1²+4r_2²>0. Moreover C_i·C''_i=-||V_i||² is nonzero. Thus V_i,W_{i1},W_{i2},C''_i/2 form a basis of R4, proving the unique n_F and its linear dependence on p,q,beta.

Necessity: write an oriented normalized supporting affine functional as a_e+n_e·x, with Euclidean norm of (a_e,n_e) equal to one. Pass to a convergent subsequence. At any contact b, a_0+n_0·C_i=0. Subtract two different contact equations and divide by e: n_0·V_i=0. In particular n_0≠0, since otherwise a_0=0 contrary to normalization.

Choose two contact labels a<d and for any b let rho=(b-a)/(d-a). Subtract the affine interpolation of their two contact points from P_b(e). Since both have zero supporting value, divide the resulting nonnegative expression by e². The limit is
n_0·[H_b-(1-rho)H_a-rho H_d]≥0
for every b in leaf i, with equality for every contact. This is the affine functional with coefficients p=n_0·W_1, q=n_0·W_2, beta=n_0·C''/2 and with c,u chosen so that ell(a)=ell(d)=0. Because n_0·V_i=0 and n_0≠0, the basis property implies (p,q,beta)≠0. Consequently it is a nonzero local supporting functional with four contacts; the five-point affine independence implies every other local label has strictly positive value. The four contacts are affinely independent, so precisely determine a strict local facet. The assumption on projected quadruples forces beta≠0. Taking the original nonnegative values at points in any other leaf to the zeroth-order limit gives Q_F(C_j)≥0. This proves (i).

Sufficiency: for the four contact points use the augmented rows (P_b,1). Subtract one chosen row a from row d and scale by 1/e; subtract from rows c,f their affine interpolation in a,d with coefficients chosen to cancel b and scale by 1/e². The limiting four rows are
(C_i,1), ((d-a)V_i,0), (H_c-(1-rho_c)H_a-rho_c H_d,0),
(H_f-(1-rho_f)H_a-rho_f H_d,0).
They are independent: affine independence of the four local lift points implies the two residual triples in (b²,Y,Z) are independent, and the map from these triples to span(C'',W_1,W_2) is injective, with that span disjoint from span(V_i). Hence the contact rows have rank 4 for small e. Their unique annihilating affine normal converges, after orienting and normalizing, to Q_F (since the limiting row rank is 4). For each noncontact point in leaf i, subtract affine interpolation in the first two contact points as above; divide by e². The limit is a positive multiple of ell(b), positive by strict local support. In any other leaf the zeroth-order limit is a positive multiple of Q_F(C_j)>0. All finitely many other labels therefore lie strictly on the same side for sufficiently small e. The contact set is a true facet. This proves (ii), and (iii) follows from finitely many candidate contact quadruples.

Scaling: under (Y,Z)→(M Y,M Z), local lift facets correspond by an invertible linear transformation. Normalize beta=+1 for lower facets and beta=-1 for upper. Their new coefficients are p/M,q/M, and n_F converges as M→∞ to the vector whose V_i,W_1,W_2 components vanish and C''/2 pairing is beta. This vector is -2 beta C_i/||V_i||². For every other center C_j, its pairing with C_j-C_i equals 2 beta (1-C_i·C_j)/||V_i||², strictly of the sign of beta because the distinct centers are unit vectors. There are finitely many facets and centers, so a common large M makes all these signs uniformly strict. (iii) then gives (iv).

## Implications and boundaries

Combined with the cross-leaf classification, under a common generic small-cloud choice the full induced facet hypergraph after deleting the two extreme b labels per leaf consists exactly of reciprocal kinetic 2+2 products and the surviving local lift facets with center-compatible normals. There is no unmodeled cross-leaf obstruction. The scale lemma permits arbitrary local lower-facet structure of b-parabolic lifts, but changing M changes the cross-leaf score banks as well; no independent control of the two components is claimed. In particular this is not a solution of unrestricted C6; the global construction still needs a bank with sufficiently hard reciprocal products, perhaps coordinated with local lower facets. All statements are finite and asymptotically in the cloud scale e, not a uniform quantitative threshold over arbitrary bank coefficients.

Independent rational replay: see replay.py and results.json. It independently enumerates every quadruple local supporting determinant and every true spherical cloud facet, checks the cone sign classifier, and separately checks the large scale all-lower result. No floating-point hull oracle is used.
