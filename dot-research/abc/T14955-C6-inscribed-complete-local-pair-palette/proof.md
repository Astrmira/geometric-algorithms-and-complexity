# Arbitrarily large complete pair palettes in a genuine inscribed two-parent facet architecture, with sharp untyped four-thirds constant

## Main theorem

For every integer k≥3 there is an explicitly constructible rational inscribed four-polytope stock and ordinary Euclidean Delaunay stock, each on
N_k=2k binom(k,2)=k²(k-1)
vertices, partitioned into two plane-indexed families of r=binom(k,2) groups of k labels each. For every ordered pair of one left and one right group there is a strict actual tetra facet using two labels of each group. Each group realizes EVERY unordered distinct label pair exactly once in this selected family (as the opposite group varies). Thus the selected tetra family is linear, with f=r² strict facets. Its local pair catalogue in any group is the complete graph K_k, so the local pair selection graph has arbitrarily high chromatic number. The selected full hypergraph remains weakly two-colorable by the two plane-indexed group families; this is not a global weak chromatic or small independent-set claim.

The marked count satisfies f=(1/4-o(1))N_k^(4/3), and this leading constant is asymptotically sharp within the untyped disjoint two-group architecture with at most one tetra per pair of groups. The construction extends to every sufficiently large N with the same leading lower constant by adding exterior-cap labels (N_{k+1}/N_k→1). As before a sufficiently small rational generic perturbation yields a fully simplicial actual inscribed hull, and ordinary Euclidean Delaunay follows by the same common-pole stereographic argument. This strengthens the earlier typed K_{k,k} construction both in local pair catalogue and asymptotic constant.

## 1. An elementary quartic with a complete exposed-pair palette

Fix R=100 and distinct positive scalar labels d_1<...<d_k in geometric progression d_{l+1}=R d_l; for example d_l=R^(l-k). For a given pair of values a<b among these labels write
u=sqrt(3ab/2), s=b+u,
h_s(d)=-d²(d-s)².
The graph points (d_l,h_s(d_l)) on the ordered scalar stock have a strict upper supporting line through precisely the two points with d=a,b.

To show this exactly, let ell be their interpolating affine line. Polynomial division yields
h_s(d)-ell(d)=-(d-a)(d-b) Q(d),
Q(d)=d²+(a+b-2s)d+(s-a-b)²-ab.
The stated division follows by matching the leading three coefficients of the quartic; the resulting remainder is affine and vanishes at both a,b, hence zero. The two roots of Q lie strictly in (a/R,a) and (b,Rb). For verification rescale all distances by a>0; put B=b/a≥R, U=u/a=sqrt(3B/2)≤B/8 because B≥100>96. The rescaled quadratic is
Q̃(x)=x²+(1-B-2U)x+(B/2-2U+1).
Its values have signs
Q̃(1/R)= (49/100) B-(202/100) U+1+1/100+1/10000 > 0,
Q̃(1)=3-B/2-4U < 0,
Q̃(B)=3B/2-2U(B+1)+1 < 0,
Q̃(RB)=9900 B²-200 B U+(201/2) B-2U+1 >0.
The first and last positives follow directly from U≤B/8, the second negative from B≥100, and the third negative from U≥sqrt(150)>12. By continuity there is one root in each claimed interval, and a quadratic has exactly these two roots; its positive leading coefficient fixes its signs elsewhere.

Any other geometric-progression label d<a has d≤a/R, hence Q(d)>0; any a<d<b lies between the two roots so Q(d)<0; any d>b is at least Rb hence Q(d)>0. In all three cases -(d-a)(d-b)Q(d)<0. This proves strict upper supporting pair. The argument covers the extremal first/last labels when some outside set is empty, and adjacent labels when the intermediate set is empty, with no additional assumptions.

The s parameters associated to distinct pairs are distinct. For fixed b the parameter grows strictly with a. Across different larger endpoints b and b'≥Rb, all the former s satisfy b<s≤b(1+sqrt(3/(2R)))<2b<Rb≤b'<s' for any latter pair. Every finite collection of these s values can be approximated by distinct positive rational values while preserving all the strict chord inequalities; by openness each pair's supporting inequalities survive in a neighborhood of its own s. Fix such rational approximations and denote them also by s in the following.

## 2. Realizing the whole palette with one circular normal sweep

Choose a common small positive rational epsilon. Assign to each local label l the rational vector
z_l=(d_l²/2-epsilon² d_l⁴/4, epsilon d_l³/2)
in R². For the code p corresponding to pair (a,b), use the actual rational unit direction
b_p=((1-epsilon² s_p²/4)/(1+epsilon² s_p²/4), epsilon s_p/(1+epsilon² s_p²/4)).
This is the rational circle direction with positive half-angle parameter epsilon s_p/2. It is distinct for all codes (circle rational parametrization is injective for these finite real parameters), nonidentical to (1,0), and remains a unit direction.

Let the local parametric height at normal direction b_p be
H_l(b_p)=b_p·z_l-d_l²/2.
Set lambda=epsilon²/4>0. Direct substitution gives
H_l(b_p)/lambda = [h_{s_p}(d_l)+(epsilon² s_p²/4)d_l⁴]/(1+epsilon² s_p²/4).
It tends to h_{s_p}(d_l) as epsilon→0. By Section 1 and the finite strict upper-chord tests, one small positive rational epsilon can be fixed so that for every pair code p the corresponding H-height stock has a strict upper supporting line through precisely its designated two scalar labels. This realizes the complete pair palette on one actual circle of direction parameters, with no independent two-dimensional normal choice per pair. The same d and z vectors are used at all codes.

## 3. Actual spherical groups

Let r=binom(k,2). Use the code set of all unordered pairs for r left groups and r right groups. Write t_p for the ninety-degree counterclockwise rotation of b_p. Work in R⁴ as two orthogonal R² planes as before. Use a new small positive rational geometric scale tau, all palette data of Section 2 held fixed. For each local label l define rational
C_l=(1-(tau d_l/2)²)/(1+(tau d_l/2)²),
S_l=tau d_l/(1+(tau d_l/2)²),
A_l=(1-tau⁴ ||z_l||²/4)/(1+tau⁴ ||z_l||²/4),
W_l=tau² z_l/(1+tau⁴ ||z_l||²/4).
Then C_l²+S_l²=1 and A_l²+||W_l||²=1 exactly, and for small tau,
C_l=1-tau² d_l²/2+O(tau⁴), S_l=tau d_l+O(tau³),
A_l=1+O(tau⁴), W_l/tau²→z_l.
The actual sphere vertices of left group p and right group q are
L_{p,l}=(A_l(C_l b_p+S_l t_p), W_l),
R_{q,l}=(W_l,A_l(C_l b_q+S_l t_q)).
All have norm one exactly and rational coordinates. Within each group the distinct scalar d_l yield distinct angles C_l,S_l, with A_l>0 eventually; across different groups the limiting directions are distinct. A left and right vertex also have distinct limits in the two orthogonal planes. There are exactly 2 k r labels.

For each left group p and right group q, let their codes be unordered pairs p=(i_p,j_p),q=(i_q,j_q). Mark the four-set
F_{pq}={ L_{p,i_q}, L_{p,j_q}, R_{q,i_p}, R_{q,j_p} }.
All marked facets will be simultaneously supported by genuine covectors.

## 4. Full actual contact matrix and strict margin

For fixed p,q seek covector n=(a,b) normalized by n·vertex=1 at the four marked contacts. Write
a=(1+tau² X)b_p+tau Y t_p,
b=(1+tau² X')b_q+tau Y' t_q.
This is an invertible affine parametrization of n for tau>0. For each selected local l on the left, the exact contact equation is
A_l[(1+tau² X)C_l+tau Y S_l]+W_l·[(1+tau² X')b_q+tau Y't_q]=1.
Subtract constants and divide by tau². Its limiting coefficient row in (X,Y,X',Y') is (1,d_l,0,0), and its limiting right-hand side is d_l²/2-b_q·z_l = -H_l(b_q). To check the vanishing mixed coefficients explicitly, they are W_l·b_q and (W_l·t_q)/tau, both tending to zero, while A_l C_l→1, A_l S_l/tau→d_l. The other two right contact equations have symmetric limiting rows (0,0,1,d_l) and right-hand sides -H_l(b_p).

Each block has two distinct scalar labels, so the limiting four-by-four coefficient matrix is block diagonal with invertible two-by-two blocks. The exact matrix for small tau is invertible, its solution converges to the unique finite limiting solution, and the original four actual sphere contact rows are themselves linearly independent because the parametrization and equation divisors are invertible. In particular their four vertices are affinely independent. The covector n tends to (b_p,b_q).

For any other left label l in group p, the limit of (n·L_{p,l}-1)/tau² is
X_0+Y_0 d_l+H_l(b_q),
where X_0,Y_0 are determined by the two selected left equations. This equals H_l(b_q) minus the affine line through its two designated pair heights, and is STRICTLY negative by the complete palette of Section 2. Likewise every remaining label of right group q is strictly below support. Any label in any other left group p'≠p has limit (b_{p'},0), whose support tends to b_p·b_{p'}<1; all other right groups are treated symmetrically. These are all outsiders. Finitely many marked supports therefore allow one sufficiently small positive rational tau preserving all strict margins and all invertible contact matrices.

It follows that every F_{pq} is an actual strict tetrahedral facet of the same spherical convex hull. The hull is full-dimensional because any strict four-contact tetra and any outsider provide five affinely independent points. All labels are distinct extreme unit sphere points. The fine family is linear: if each of two group codes differs, their tetra have disjoint groups; if only p is shared, their selected pairs in p are distinct unordered pairs (the two distinct opposite group codes), hence share at most one label, and their right groups are disjoint; if only q is shared, the same argument applies. This also proves the full pair catalogue K_k at each group, as every unordered pair is selected once there. No local U/V type partition is needed or claimed.

## 5. Common pole, actual ordinary Delaunay, and arbitrary N

The rational pole Pi=((1,0),0) has n·Pi tending to b_p·(1,0)<1 for every marked support, by the strictly positive finite pair parameter and its nonzero circle angle. Thus one common small tau makes Pi strictly outside every selected empty spherical cap. It is not among the listed vertices, since every listed label is in some selected facet. Stereographic projection from Pi gives rational finite three-dimensional sites and each selected supporting hyperplane becomes a strict finite ordinary circumsphere with all outsiders strictly exterior, exactly by the explicit projective substitution and nonzero height-normal argument in Section 5 of c6-inscribed-linear-tetra-power-four-thirds. The nonzero first-three-coordinate affine determinants of these selected site tetra follow there as well (and are independently checked directly in the finite rational replay).

For arbitrary sufficiently large N use the largest k with N_k=k²(k-1)≤N and add any extra distinct rational sphere vertices in a common outside-cap neighborhood of Pi, not at Pi. They preserve all selected facets and the common pole. Since N_{k+1}/N_k→1 and f=[k(k-1)/2]², we get f=(1/4-o(1))N^(4/3). If genericity/simpliciality of the full stock is desired, carry out the same small rational perturbation of projected actual sites by zeta(m,m²,m³) with distinct positive integer m as in the preceding packet. Four-site and five-lift affine determinants are nonzero polynomials in zeta by the Vandermonde and positive fourth-divided-difference argument. Avoid their finite roots while preserving every strict selected ordinary Delaunay inequality, and map back to S³. All selected pair and linearity relations, including the complete local pair catalogues, persist.

## 6. Sharp leading constant in the untyped two-group architecture

Suppose abstractly a linear tetra family has disjoint left and right groups, each marked tetra using exactly two labels of one left group and two labels of one right group, with at most one marked tetra per group pair. No partition into two local types is assumed. Let f>0 be its number of marked tetra and let G be the simple bipartite graph of their group pairs. A group of size n_v and incidence degree D_v must satisfy D_v≤binom(n_v,2)≤n_v²/2, because every occurrence uses a different local pair (by linearity). Therefore n_v≥sqrt(2D_v).

Write L=sum_left sqrt(D_v), R'=sum_right sqrt(D_v). For a uniformly randomly chosen incidence edge, its endpoint marginals have probabilities D_v/f in their respective classes. Shannon subadditivity and the Rényi-one-half bound from Jensen give
log f = H(left,right) ≤ H(left)+H(right)
≤ 2 log(L/sqrt f)+2 log(R'/sqrt f).
Thus L R'≥f^(3/2). Summing the label budgets and applying arithmetic-geometric mean yields
N≥sqrt(2)(L+R')≥2 sqrt(2) f^(3/4),
or f≤N^(4/3)/4.
Our actual construction has all groups of equal size k, complete group incidence, and uses all binom(k,2) distinct local pairs once. It attains the leading upper constant as k grows:
f/N_k^(4/3)=(1/4)(1-1/k)^(2/3)→1/4.
This proves the sharp untyped architecture leading asymptotic. It is NOT asserted as an unrestricted bound on actual polytope linear facet families.

## 7. Exact controls and implications

The standalone checker uses the exact polynomial quartic tests with rational approximations to sqrt(3ab/2), rational circular directions, and exact upper-chord inequalities for the constructed common palette. It then constructs actual sphere vertices, determines supporting covectors by integer homogeneous cofactors and checks every marked outsider and the pole, the exact norm-one identities, every selected ordinary Euclidean Delaunay outsider determinant after stereographic projection, and the global pair uniqueness. Deterministic dyadic searches select rational palette scales and tau. For k=3,4,5 respectively it produces N=18,48,100 and f=9,36,100, with 54,216,600 unique marked pairs, respectively 126,1584,9600 strict outsider tests in BOTH physical sphere and ordinary Delaunay models. The deterministic coordinate generator and full control summaries are preserved; run node check.js for the summary, or node check.js k to regenerate the complete rational bank.

This is a strictly geometric complete local pair palette, not just a numerical search for small complete graphs. It removes the local bipartite-role limitation of the previous K_{k,k} construction; in particular any hoped constant coloring of all local possible pair contacts in this two-parent scale architecture is false. The entire marked tetra family remains weakly two-colorable by its two global group families, and the unrestricted independence question is not thereby solved. It also supplies no proof of the four-thirds unrestricted packing conjecture; only the architecture upper is established. A further way to couple or recursively reuse such complete local palettes without retaining the global two-color split could be significant for C6.
