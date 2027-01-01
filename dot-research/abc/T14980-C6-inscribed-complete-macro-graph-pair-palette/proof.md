# A genuine complete macro-graph of spherical facet interactions, with all local pairs and a sharp single-family architecture constant

## Main result

For every integer k≥3 there is a rational inscribed four-polytope on S³, and a corresponding ordinary three-dimensional Euclidean Delaunay stock, on N_k=k r labels where r=binom(k,2). These labels form r disjoint groups indexed by all distinct unordered pairs of an ordered k-label universe. For every two distinct groups p,q there is one marked strict actual tetra facet using the two labels of pair q in group p, and the two labels of pair p in group q. Thus all group pairs interact: the macro group graph is complete, not restricted to a left-right bipartite skeleton. The marked family is linear and has f=binom(r,2) tetra. In each group p, every local pair except its own code p occurs exactly once. Consequently f=(2^(-5/3)-o(1))N_k^(4/3), reaching the sharp asymptotic constant for the general architecture of disjoint groups with at most one 2+2 marked tetra per unordered group pair. This improves the 1/4 leading constant of the earlier two-family complete-pair architecture and extends to all sufficiently large N by adding unused exterior-cap points. A small rational generic perturbation makes the full hull simplicial.

The new selected family is STILL weakly 2-colorable. Its lack of a bipartite macro split does not imply a large global chromatic number or a small independent set. Section 7 gives the explicit ordered threshold coloring, a quantitative lower and upper for its independent sets, and the reason that consistent local pair indexing remains an obstacle. The original C6 independence question is not closed.

## 1. Rational scalar palette and the trig moment-curve macro stock

Use the strictly increasing positive geometric scalar labels d_l=100^(l-k), l=1,...,k, and positive pair codes s_p for all unordered pairs p=(i_p,j_p), chosen as rational approximations to
d_{j_p}+sqrt(3 d_{i_p} d_{j_p}/2).
As proved in Section 1 of c6-inscribed-complete-local-pair-palette, these can be chosen distinct and rational so the polynomial height function
h_s(d)=-d²(d-s)²
has a strict upper supporting line through exactly the designated scalar pair at parameter s=s_p. The proof locates the two roots of its residual quadratic strictly in the outside adjacent geometric gaps, including for adjacent and first/last pairs. We use that exact strict result as an input, not a sampled best fit.

Use the rationally normalized trigonometric moment curve on S³,
V(theta)=(alpha cos theta,alpha sin theta,beta cos 2theta,beta sin 2theta),
alpha=3/5,beta=4/5.
For a common small positive rational epsilon let theta_p=2 arctan(epsilon s_p/2), so all macro cosine/sine values are rational, all theta_p are distinct positive, and theta_p/epsilon→s_p. We will choose epsilon sufficiently small and then keep it fixed. In particular the macro angles may all be confined to a small open arc with no wrap.

For any distinct macro p,q the real trigonometric polynomial
-(1-cos(theta-theta_p))(1-cos(theta-theta_q))
is nonpositive, with double zeros precisely at these two distinct angles on the circle. It is of degree at most two. Expanding, its nonconstant part is
cos(theta-theta_p)+cos(theta-theta_q)-(1/2)cos(2theta-theta_p-theta_q),
and its constant term is -[1+(1/2)cos(theta_q-theta_p)]. Thus the corresponding outward linear covector n_{pq} on the four coordinates (divide the first harmonic coefficients by alpha, the second by beta) strictly exposes just the two macro labels, with common affine support value
c_{pq}=1+(1/2)cos(theta_q-theta_p)>0.
Its first derivative along V at either contact is zero. The second derivative at the p contact is exactly
n_{pq}·V''(theta_p)=-(1-cos(theta_q-theta_p)),
by differentiating the displayed negative product. This is independent of alpha,beta because n was defined with those factors divided out. The analogous identity holds at q.

## 2. Full Hermite rank and normalized tangent scores

The four vectors V(theta_p),V'(theta_p),V(theta_q),V'(theta_q) are linearly independent in R⁴. Indeed a real trigonometric polynomial of degree at most two, with zeros and vanishing derivatives at these two distinct circle angles, is in the one-dimensional span of the negative product in Section 1. To prove the dimension bound, express the polynomial as z^(-2) times a complex polynomial of degree at most four in z=e^(i theta). Vanishing of both the function and its theta derivative at a point z≠0 gives a double polynomial root there. Four total root multiplicities at the two distinct points force the polynomial to be a scalar multiple of their double-root product. The displayed real negative product is a nonzero such function, so the real dimension is exactly one. If some nonzero covector vanished on the four listed R⁴ vectors, its homogeneous degree-two trig function would have no constant term and the four zero/derivative constraints. It would have to be a multiple of the displayed negative product whose constant term -c_{pq} is nonzero, a contradiction. Thus the four-by-four Hermite contact rows are invertible. The unique normal with contact values one and derivative values zero is n_{pq}/c_{pq}. We never drop the affine support constant; its strict positivity is also important for preserving support inequalities under normalization.

At theta_p=0 two rational tangent vectors orthogonal to both V and V' are
Z_A=(beta,0,-alpha,0),    Z_B=(0,2beta,0,-alpha).
At any p rotate their first-plane coordinates by theta_p and second-plane coordinates by 2 theta_p, obtaining Z_{A,p},Z_{B,p}. They are tangent to S³ at V(theta_p) and orthogonal to V'(theta_p) as well.

Write Delta=theta_q-theta_p and introduce constants
r0=beta/alpha,
r1=beta/alpha+alpha/(2beta),
r2=r0+r1=2beta/alpha+alpha/(2beta).
Directly at p=0 the unnormalized covector is
n=((1+cos Delta)/alpha, sin Delta/alpha, -cos Delta/(2beta), -sin Delta/(2beta)).
The same relative formulas hold after rotating back at arbitrary p. Consequently
n_{pq}·Z_{A,p}=A(Delta)=r0+r1 cos Delta,
n_{pq}·Z_{B,p}=B(Delta)=r2 sin Delta.
For sufficiently small epsilon, A(Delta)>0 for every p,q, since A(0)=r2>0. Moreover
B(Delta)/A(Delta) ∼ Delta,
(1-cos Delta)/A(Delta) ∼ Delta²/(2r2)
as Delta→0, with their quotient limits understood continuously at zero. We only use q≠p, though these expansions are also valid at the reference angle zero.

## 3. Simultaneous full local pair palette at every macro vertex

For the same epsilon write lambda=epsilon²/(4r2)>0. At each macro group p and every local scalar label l, choose the following rational tangent vector:
z_{p,l}=a_{p,l} Z_{A,p}+b_{p,l} Z_{B,p},
a_{p,l}=lambda[-d_l^4+2 s_p d_l³-s_p² d_l²],
b_{p,l}=(lambda/epsilon)[2 d_l³-2 s_p d_l²].
It is tangent to the sphere and orthogonal to the macro curve derivative.

The second-order contact height at macro edge p,q, under the UNNORMALIZED n_{pq}, is
H_{p,l}(q)=n_{pq}·[d_l² V''(theta_p)/2+z_{p,l}]
=A(Delta) a_{p,l}+B(Delta)b_{p,l}-(1-cos Delta)d_l²/2.
Divide by the common positive factor A(Delta)lambda at these p,q. Since Delta/epsilon→s_q-s_p,
H_{p,l}(q)/(A(Delta)lambda)
→[-d_l⁴+2 s_p d_l³-s_p² d_l²]
 +(s_q-s_p)[2d_l³-2s_p d_l²]
 -(s_q-s_p)² d_l²
= -d_l²(d_l-s_q)².
By the input strict quartic pair palette, the limiting scalar-height stock has a strict upper supporting chord through the two labels of pair q. This holds for every p≠q, and the finite strict inequalities allow one common small positive rational epsilon making it true of the exact H heights for all p,q simultaneously. Dividing by the positive support value c_{pq} to normalize the covector leaves all these upper-chord signs unchanged. We fix such epsilon, all macro positions and tangent vectors from now on.

## 4. Actual spherical fine vertices and exact four-contact matrices

Choose one further small positive rational scale tau. For group p and local label l, let
W_{p,l}=V(theta_p+2 arctan(tau d_l/2)),
which is a rational unit sphere point. Define the rational vector
T_{p,l}=z_{p,l}-(W_{p,l}·z_{p,l})W_{p,l},
tangent to the sphere at W_{p,l}. Its norm can be arbitrary but fixed as tau tends to zero. Use the following exact rational stereographic tangent displacement:
X_{p,l}=[ (1-tau⁴ ||T_{p,l}||²/4) W_{p,l} + tau² T_{p,l} ]/(1+tau⁴ ||T_{p,l}||²/4).
Because W is unit and T perpendicular to W, direct squaring proves ||X||²=1 exactly. Also z is perpendicular to both V(theta_p) and V'(theta_p), so W_{p,l}·z_{p,l}=O(tau²) by Taylor expansion; hence T tends to z. The actual fine vertex has expansion
X_{p,l}=V(theta_p)+tau d_l V'(theta_p)+tau²[d_l² V''(theta_p)/2+z_{p,l}]+o(tau²).
This uses 2 arctan(tau d_l/2)=tau d_l+O(tau³). The sphere normalization affects only the higher-order term. All formulas are rational at rational tau.

For every distinct macro pair p,q, mark the four-set
F_{pq}={X_{p,i_q},X_{p,j_q},X_{q,i_p},X_{q,j_p}}.
Seek its outward linear support covector n_tau normalized to value one at all four labels. To check the four-by-four actual contact coefficient matrix, take the row at X_{p,i_q} and the difference (X_{p,j_q}-X_{p,i_q})/[tau(d_{j_q}-d_{i_q})]; similarly do so at q. These invertible row operations on the original four contact rows (the right-hand sides become 1,0,1,0) produce a matrix tending to the four Hermite rows V(theta_p),V'(theta_p),V(theta_q),V'(theta_q). They are invertible by Section 2. Thus for all small positive tau the original four-by-four system is invertible; the selected four actual vertices are linearly independent, hence affinely independent. Its unique covector n_tau tends to n_{pq}/c_{pq} as tau→0.

For an outsider label l in group p, take the affine (possibly extrapolating) combination of the two selected vertices in that group with scalar coordinate d_l:
J_l = X_{p,l} - [(d_{j_q}-d_l)/(d_{j_q}-d_{i_q})] X_{p,i_q}
             - [(d_l-d_{i_q})/(d_{j_q}-d_{i_q})] X_{p,j_q}.
The constant and first-order terms in its expansion cancel exactly, leaving after division by tau² the second-order vector for l minus the same affine combination of the two selected second-order vectors. Since n_tau evaluates to one on both selected vertices, n_tau·J_l is exactly n_tau·X_{p,l}-1. Its quotient by tau² thus tends to H_{p,l}(q)/c_{pq} minus the affine interpolation of the two designated H heights divided by c_{pq}. This is strictly negative by Section 3. This interpolation argument avoids any assumption about the first correction to n_tau. Every other label of q is excluded in the same manner. Any outsider in another group p'≠p,q tends to V(theta_{p'}), strictly below support for the normalized macro covector by the negative product of Section 1. These cover all outsiders, so one common sufficiently small positive rational tau ensures all selected facet matrices remain invertible and all strict support inequalities hold simultaneously.

All marked tetra therefore are true strict actual supporting facets of one rational spherical stock. Every group has distinct labels for small tau by their distinct first-order tangent positions, and distinct groups have distinct limits. The stock is full-dimensional (one strict selected tetra and an outsider), and all labels are exposed extreme sphere vertices. For k≥3 every local label is used since there is a pair containing it other than its group's own code. A selected tetra uses two groups. Distinct macro edges with no common endpoint give disjoint tetra; those sharing one group use distinct opposite group codes in it, which are distinct unordered pairs and share at most one local label. This proves linearity of the entire marked family.

## 5. Common pole, genericity, and counts

Use the actual rational unit pole Pi=V(0)=(alpha,0,beta,0), which is different from all positive macro angles. Every macro support polynomial of Section 1 is strictly negative at theta=0 because neither root is zero modulo 2pi. Hence every normalized macro covector satisfies n·Pi<1 and the finite fine covectors preserve this strict inequality for small tau. All selected empty spherical caps share this outside pole (not a fine listed label, since all labels are used). A rational orthogonal Householder reflection carrying Pi to e_1, followed by the explicit stereographic map of the earlier two-plane packets, yields rational finite three-dimensional ordinary Euclidean sites. The selected spheres are finite, with all outsiders strictly exterior and four selected sites affinely independent by the nonzero normalized height-normal argument. Thus they are genuine strict Delaunay tetra. An exact rational replay checks the ordinary Delaunay determinants independently.

If desired, a sufficiently small generic rational site perturbation by zeta(m,m²,m³) and the inverse stereographic map yield a fully generic simplicial inscribed stock while preserving the selected tetra. The Vandermonde and positive fourth-divided-difference leading terms are exactly those in c6-inscribed-linear-tetra-power-four-thirds. Extra vertices for arbitrary N can be placed near the common pole, all strictly outside every selected cap, and similarly made generic. No claim about unmarked facet identities is needed.

There are N_k=kr labels, r=binom(k,2), and f=binom(r,2) marked tetra, with 6f distinct used pairs. As k tends to infinity,
f/N_k^(4/3) → 2^(-5/3).
Since N_{k+1}/N_k→1, the extra-pole-neighborhood-label step gives the same leading lower for all sufficiently large N.

## 6. Sharp unrestricted-single-group-pair architecture (not unrestricted actual facets)

For any abstract linear marked tetra family partitioned into disjoint groups, suppose every marked tetra uses two labels of each of two distinct groups, at most one tetra per unordered group pair. Let G be the simple graph of these pairs, f its edge count, D_v its group degree, and n_v the number of labels of group v. By linearity D_v≤binom(n_v,2)≤n_v²/2. Thus N≥sqrt(2) sum_v sqrt(D_v). For a uniformly random ORIENTED edge of G, the two endpoint marginals coincide, with probabilities D_v/(2f). Let A=sum_v sqrt(D_v). Shannon entropy subadditivity and Jensen's Rényi-one-half bound give
log(2f) ≤2 H(endpoint) ≤4 log(A/sqrt(2f)).
Hence A≥(2f)^(3/4), N≥2^(5/4) f^(3/4), or
f≤2^(-5/3) N^(4/3).
Our actual construction reaches the leading constant exactly as k grows. This proves the sharp asymptotic for this untyped single-family group-pair architecture, not an unrestricted packing upper on four-polytopes.

## 7. Consistent pair indexing still allows a large independent set

The complete macro graph does NOT imply non-2-colorability. There is an explicit weak two-coloring of exactly this marked family: at group p=(i_p,j_p) with i_p<j_p, color a local label l red iff l<j_p, and blue otherwise. For distinct p,q with j_p<j_q, pair p in group q is all red while pair q in group p has its largest label blue, preventing a red monochrome and already containing red. If j_p=j_q, both local selected pairs are mixed; the symmetric case is identical. Thus every marked tetra contains both colors. The red class is independent, of exact size sum_{j=2}^k(j-1)² = k(k-1)(2k-1)/6, i.e. fraction (2k-1)/(3k) of all N_k labels, approaching 2/3. The blue class is also independent. This is an ordered-code compatibility phenomenon, not a bipartite split of the macro graph. A local relabeling of each group by a vertex permutation of its common pair codes cannot remove this coloring, since one can transport the same threshold coloring by the permutation.

There is also an elementary matching order upper for the selected family's independence, still bounded away from zero. Let an independent set choose local subsets S_p of sizes a_p. Draw an arrow p→q for q≠p whenever both labels of pair q are in S_p. The independence condition is precisely that no unordered pair of distinct groups has both opposed arrows. Thus
sum_p binom(a_p,2) - sum_p 1_{p is contained in S_p} ≤ binom(r,2).
Therefore sum_p binom(a_p,2) ≤ r(r+1)/2. Writing mu=(sum a_p)/r, Cauchy's inequality gives mu²-mu≤r+1 and mu≤(1+sqrt(4r+5))/2. Consequently the maximum selected-family independent fraction is at most 1/sqrt(2)+O(1/k), versus the explicit lower 2/3-O(1/k). The exact constant in between is not asserted.

To force sublinear independence by this type of dense geometric palette, a new mechanism would have to disrupt the consistent ordered pair indexing (not just independently permute a group's vertex labels), or couple further internal constraints to the macro cross facets. This packet does not establish either. Its full-polytope independence number is also not inferred from the selected-family independent lower, because additional unmarked facets can destroy that independent set.

## 8. Exact replay

The standalone checker rationally approximates the geometric scalar pair parameters, then chooses the common macro angle scale epsilon by checking the exact tangent height chord inequalities in all p≠q groups. It constructs the actual rational unit sphere vertices by the displayed spherical tangent displacement, applies the rational Householder transform, computes the exact selected supporting covectors, checks every outsider and common pole, then stereographically maps and independently verifies all selected true ordinary Delaunay determinant inequalities. It also checks global marked pair uniqueness and the exact threshold two-coloring.

For k=3,4,5 it gives N=9,24,50 and f=3,15,45, unique marked pairs 18,90,270, and respectively 15,300,2070 strict outsider checks in each of sphere and ordinary Delaunay models. The red-class sizes 5,14,30 are independently checked. These are exact finite controls for the analytic construction. Run node check.js for summaries, or supply k to regenerate complete rational coordinates.
