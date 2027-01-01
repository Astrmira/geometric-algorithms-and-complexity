# Genuine inscribed four-polytopes and ordinary 3D Delaunay stocks with Omega(N^(4/3)) linear tetrahedral facet families

## Main theorem

For every sufficiently large N there exists a rational, generic simplicial inscribed four-polytope on S³ with N vertices and a selected family of Omega(N^(4/3)) strict tetrahedral facets, any two of which share at most one vertex. The same family can be simultaneously realized as genuine strict ordinary Euclidean Delaunay tetra of N rational sites in R³. Consequently no graph-pair hitting strategy for all facets of these actual polytopes (or all their ordinary Delaunay tetra) can always use o(N^(4/3)) graph edges: a pair is contained in at most one selected tetra. In particular the preceding superlinear N log log N construction is substantially improved in the unrestricted actual geometric setting. The exponent 4/3 is exactly sharp within the typed two-family, one-tetra-per-pair-of-groups architecture used here, by an entropy inequality in Section 7.

This is a new lower for actual geometric PAIR-cover and linear-subfamily size, not a sublinear independence upper. The selected hypergraph itself is weakly 2-colorable by the two types U,V, so the full independence/transversal question of C6 and Dobbins–Lee remains separate. The three-dimensional projection need not be alternating. We use a simultaneous two-parent limiting geometry, not the strict first-order all-distinct-parent setting of c6-polar-edge-port-overlay-planarity, which remains correct.

## 1. Fixed rational direction palette and second-order scales

Fix an integer k≥2. Choose k distinct rational unit directions w_j in R², j=1,...,k, with w_1=(1,0). This is possible for all k by density of rational circle points. For sufficiently small positive rational r, choose k distinct small positive rational half-angle parameters r_i=i r (i=1,...,k), with r_i<1. Let R_i be the planar orientation-preserving rotation with
cos delta_i = h_i=(1-r_i²)/(1+r_i²)>0,
sin delta_i = 2r_i/(1+r_i²)>0.
For each ordered code (i,j) form b_{i,j}=R_i w_j, a rational unit direction. As r tends to zero, for every i,j, w_j is the unique maximizer of dot product with b_{i,j} among all w_l: it has limit value one, all other values have limit strictly below one. Thus we choose one fixed rational r sufficiently small that
b_{i,j}·w_j=h_i, and b_{i,j}·w_l<h_i for all l≠j.
The h_i are pairwise distinct and positive. The k² coded directions are pairwise distinct: if j differs then their unique nearest palette winner differs, while for fixed j the positive angles delta_i are distinct. In particular none of these directions equals w_1, since equality would require nearest winner w_1 and hence j=1, but its rotation angle delta_i is nonzero.

Temporarily let d_i=sqrt(2h_i)>0. For rational realization choose instead positive rational d_i sufficiently close to these values that all the strict inequalities
-h_i - d_l²/2 + [(h_i+d_i²/2)/d_i] d_l < 0, for l≠i
hold simultaneously. At the exact square-root values the left side is -(d_l-d_i)²/2<0, so rational choices exist by openness. The d_i are then mutually distinct (otherwise the displayed strict inequality would be equality). No algebraic independence or special rational square-root identity is required.

Now use a single small positive rational geometric scale tau tending to zero, with all h_i,d_i,b_{i,j},w_j fixed. Let
c_i(tau)=(1-(tau d_i/2)²)/(1+(tau d_i/2)²),
s_i(tau)=tau d_i/(1+(tau d_i/2)²).
These are exact rational cosine and positive sine of an angle asymptotic to tau d_i:
c_i=1-tau² d_i²/2+O(tau⁴), s_i=tau d_i+O(tau³).
Also let
alpha=(1-tau⁴/4)/(1+tau⁴/4),
beta=tau²/(1+tau⁴/4).
Then alpha²+beta²=1, alpha=1+O(tau⁴), beta=tau²+O(tau⁶), and alpha,beta>0 for small tau. All formulas below use exact rational unit-sphere points at every rational tau.

## 2. Actual spherical stock and marked tetra

Identify R⁴ with the orthogonal sum of two copies of R², called the left and right planes. Each of the k² codes p=(i(p),j(p)) indexes one group in the left plane and one in the right plane. Write b_p=b_{i(p),j(p)}, and t_p for the counterclockwise ninety-degree rotation of b_p. In each left group p define 2k actual spherical labels
U^L_{p,l}=(c_l b_p-s_l t_p, 0), l=1,...,k,
V^L_{p,m}=(alpha b_p, beta w_m), m=1,...,k.
In each right group q define
U^R_{q,l}=(0,c_l b_q-s_l t_q),
V^R_{q,m}=(beta w_m,alpha b_q).
All have squared norm exactly one: the U types are planar unit-circle points and the V types use orthogonal components of lengths alpha,beta. They are distinct for sufficiently small positive tau. Within the U types of a group the d_l are distinct; across groups their limiting directions are distinct. For the V types the base b_p and the opposite-plane w_m uniquely distinguish their coordinates, and a left V cannot equal a right V since alpha>beta for small tau. U and V types differ by the zero/nonzero plane component, and the two U families lie in orthogonal planes.

For every ordered pair (p,q) of left and right group codes, mark the actual four-set
F_{pq}={ U^L_{p,i(q)}, V^L_{p,j(q)}, U^R_{q,i(p)}, V^R_{q,j(p)} }.
There are k⁴ different marked tetra on N_0=4k³ labels. We prove all of them are strict supporting facets of the same convex hull, with one common sufficiently small positive rational tau.

## 3. Unique four-contact support covector and its scaled limit

Fix p,q. Abbreviate i=i(q), j=j(q), i'=i(p), j'=j(p). Seek a covector n=(a,b) in the two orthogonal planes, with support value normalized to one, that satisfies n·x=1 at the four marked labels. Write its unknown components as
a=(1+tau² X)b_p+tau Y t_p,
b=(1+tau² X')b_q+tau Y' t_q.
This is an invertible affine parametrization of all covectors for tau>0. Set g=t_q·w_j and g'=t_p·w_{j'}, fixed bounded real (indeed rational) numbers. We have b_q·w_j=h_i and b_p·w_{j'}=h_{i'} by the code definition.

The four exact linear equations for X,Y,X',Y', after dividing the respective contact equations by tau², are
c_i X-(s_i/tau)Y = (1-c_i)/tau²,
alpha X+beta h_i X'+(beta/tau)g Y' = (1-alpha)/tau² - (beta/tau²)h_i,
c_{i'} X'-(s_{i'}/tau)Y' = (1-c_{i'})/tau²,
alpha X'+beta h_{i'} X+(beta/tau)g' Y = (1-alpha)/tau² - (beta/tau²)h_{i'}.
These follow respectively from the U^L, V^L, U^R, V^R contacts. For example the V^L equation before division is
alpha(1+tau² X)+beta[(1+tau² X')h_i+tau Y'g]=1.
As tau→0 their coefficient matrix and right-hand side converge to a finite block diagonal system, in the order (X,Y),(X',Y'):
X-d_i Y=d_i²/2, X=-h_i,
X'-d_{i'}Y'=d_{i'}²/2, X'=-h_{i'}.
Each two-by-two block has nonzero determinant d_i or d_{i'}, so the limiting system is invertible. For sufficiently small positive tau, the full four-by-four system is invertible and its unique solution tends to
X=-h_i, Y=-(h_i+d_i²/2)/d_i,
X'=-h_{i'}, Y'=-(h_{i'}+d_{i'}²/2)/d_{i'}.
In particular n tends to (b_p,b_q). This also proves that the four original contact equations n·x=1 have an invertible coefficient matrix of the four actual vertex vectors: the affine parametrization and nonzero equation divisors used above are invertible. Thus the four marked vertices are linearly independent in R⁴, and hence affinely independent.

## 4. Every other actual label has strict smaller support

Check all categories, retaining the exact finite normalized covector from Section 3.

For a rival U^L_{p,l} at the same left group with l≠i,
(n·U^L_{p,l}-1)/tau² tends to
-h_i - d_l²/2 + [(h_i+d_i²/2)/d_i] d_l,
which is strictly negative by the rational d selection. The same proof holds for a right U rival at q. For a V^L_{p,m} with m≠j, compare directly with the selected V^L_{p,j}; their support difference is exactly beta b·(w_m-w_j), whose quotient by beta tends to b_q·(w_m-w_j)<0 by the strict direction palette. The right V group is identical with roles reversed. Thus every same-group outsider is strictly excluded.

A left outsider of any type in another group p'≠p tends to (b_{p'},0). Its support under n tends to b_p·b_{p'}<1 because the directions are distinct. A right outsider in another group q'≠q similarly tends to a value strictly below one. These cases exhaust all outsiders.

There are finitely many marked four-sets and outsider inequalities at fixed k. Consequently one sufficiently small positive rational tau makes every one of these support inequalities strict simultaneously and all the four-contact matrices invertible. This proves F_{pq} is an actual strict tetrahedral supporting facet for every p,q, containing precisely its four labeled vertices. The stock is full-dimensional because any marked tetra is affinely independent and any outsider is strictly off its hyperplane. All listed points are exposed vertices as distinct unit spherical points (also every one is used in some marked tetra). No statement about unmarked facet incidences is needed.

The marked family is linear. Two different codes (p,q),(p',q') have no shared vertex if p≠p' and q≠q', because they use disjoint groups in both planes. If p=p' but q≠q', their left U,V pairs have different ordered code (i(q),j(q)) versus (i(q'),j(q')); therefore those pairs share at most one label, and their right groups are disjoint. The case q=q',p≠p' is symmetric. There are no other cases for distinct facets. Hence all 6 k⁴ ordinary pairs belonging to marked tetra are distinct globally across these tetra.

## 5. One common pole and ordinary Delaunay transfer

Take the fixed rational spherical pole Pi=(w_1,0)=(1,0,0,0). For every marked covector n at its tau→0 limit, n·Pi tends to b_p·w_1<1, because b_p≠w_1 proved in Section 1. By finiteness we choose tau even smaller, if necessary, so this one pole is strictly on the outside of ALL selected empty spherical caps {x∈S³:n·x≥1}. In particular the pole is not among the stock vertices (all are contained in some selected facet). Stereographically project from Pi to R³ by
s=(x_2,x_3,x_4)/(1-x_1),
whose inverse is x_1=(||s||²-1)/(||s||²+1), (x_2,x_3,x_4)=2s/(||s||²+1). All resulting sites are distinct rational finite points.

For any selected supporting hyperplane n_1 x_1+n_rest·x_rest=1, substituting the inverse formulas gives the contact equation
(n_1-1)||s||²+2 n_rest·s-(n_1+1)=0.
Since n_1=n·Pi<1, this is a genuine finite sphere equation normalized to positive quadratic coefficient by division by n_1-1. A strict spherical inequality n·x<1 becomes a STRICT positive power, i.e. strict exterior of this sphere. These four projected sites are affinely independent: on the lifted coordinates (1,s,||s||²) the stereographic inverse is the invertible homogeneous projective transformation
(1,s,h)->(1+h,h-1,2s)
with positive first coordinate. The four spherical vertices are affinely independent, so their four lifted homogeneous rows have rank four and a unique affine normal, which in the sphere-derived equation has nonzero height coefficient n_1-1. A vanishing projected affine determinant would produce a second/vertical affine normal, a contradiction. Thus the site quadruples are strict genuine ordinary Delaunay tetra with positive-radius spheres, not merely abstract spherical traces.

## 6. Arbitrary N, genericity and the pair-cover lower

For a sufficiently large N let k=floor((N/4)^(1/3))≥2. The N_0=4k³ construction above has k⁴ selected tetra. Add any N-N_0 further distinct rational unit points sufficiently near the common pole Pi but not equal to it. Every selected support inequality is strict at Pi, hence by continuity all these finitely many caps strictly exclude a common neighborhood, so adding sites there preserves every marked tetra and the common pole. All added sphere points are extreme, since distinct unit spherical points are exposed by their own radial covectors. After projection they are additional finite exterior points for every selected empty circumsphere. Thus k⁴=Omega(N^(4/3)) holds for all large N.

If a fully generic simplicial stock is desired, perturb the finite actual projected sites rationally and slightly, preserving all their strict marked Delaunay inequalities and marked projected affine independence. For an explicit existence argument label every site by a distinct positive integer m. Add a common small rational parameter zeta times (m,m²,m³) to its three coordinates. Every four-point affine determinant is a polynomial in zeta whose coefficient of zeta³ is the nonzero Vandermonde. Every five-point paraboloid-lift determinant has coefficient of zeta^5 given, by column multilinearity in the maximal degrees 0,1,1,1,2, by the determinant on powers (1,m,m²,m³,m²+m⁴+m⁶). This is nonzero because the fourth divided difference of f(t)=t²+t⁴+t⁶ is strictly positive on the positive labels (f''''(t)=24+360t²>0). Thus finitely many exceptional zeta can be avoided inside any small rational interval, and all four-site and five-lift genericity holds. Stereographically mapping back yields rational unit-sphere points with all five-point affine determinants nonzero, hence a simplicial four-polytope. All marked facets and their exact linearity are unchanged.

Any pair graph hitting every marked tetra has at least k⁴ different graph edges, because no pair can hit two distinct marked tetra. Accordingly the same lower applies to the minimum pair graph hitting the entirety of the actual convex-polytope facet family, or the entire actual Delaunay tetra family. The construction only controls selected facets; it makes no claim about the maximum independent set of the whole polytope. In fact the selected family itself has every tetra using two U and two V labels, so weak two-colorable, with each type class of size N_0/2 independent in the selected family.

## 7. Exact optimality in a natural architecture, via entropy

Consider any abstract linear marked tetra family on disjoint left and right groups. Each group has two disjoint types U,V, and a marked tetra consists of one U and one V from a single left group, and one U and one V from a single right group. Require at most one marked tetra for each ordered pair of left/right groups. Let f be the number of marked tetra, and form the simple bipartite incidence graph of group pairs. Write d_p for a left group's incidence degree, d_q for a right group's. A group with u_p U labels and v_p V labels can participate in at most u_p v_p distinct marked tetra, because repeated pairs violate linearity. Its number of labels therefore satisfies u_p+v_p≥2 sqrt(d_p), by arithmetic–geometric mean; likewise right. Put A=sum_left sqrt(d_p), B=sum_right sqrt(d_q). The total N obeys N≥2(A+B).

For f>0 choose one of the f incidence edges uniformly, yielding random left and right endpoints L,R with joint Shannon entropy log f and marginals d_p/f,d_q/f. For any probability distribution p, Jensen's inequality gives H(p)/2 ≤ log(sum sqrt(p)), by writing the left as the expectation of log(1/sqrt(p)). Entropy subadditivity H(L)+H(R)≥H(L,R)=log f now gives
(A/sqrt f)(B/sqrt f) ≥ sqrt f,
or AB≥f^(3/2). Thus N≥2(A+B)≥4 sqrt(AB)≥4 f^(3/4), and
f≤(N/4)^(4/3).
Our actual spherical construction has f=k⁴ and N=4k³, with exactly k labels of each type per group and complete bipartite group incidence, so equality holds in all of these inequalities. This is an exact sharp architecture law, not an upper for arbitrary linear tetra families or arbitrary 4-polytopes. Without the two fixed types, the weaker capacity d_p≤binom(size_p,2) leads analogously to an O(N^(4/3)) bound whenever the same one-tetra-per-group-pair condition remains.

## 8. Exact replay and scope

The checker uses only rational BigInt operations. For each k it chooses a rational small direction rotation parameter, a rational positive d_i bank satisfying the exact finite limiting inequalities in Section 1, and then halves rational tau until all actual strict supporting signs (and common pole exclusions) pass. It uses integer homogeneous cofactors for the exact supporting covector and checks every outsider, the unit sphere identities, all selected ordinary Delaunay outsider determinant inequalities, and every selected pair's global uniqueness. The complete rational coordinates are preserved in the bank files. For k=2,3,4 this gives respectively N=32,108,256 and f=16,81,256, with 448,8424,64512 strict outsider tests each in sphere and Euclidean Delaunay models. A further exact small generic perturbation control tests all four-site and five-lift determinants.

The construction directly falsifies any universal O(N log log N) bound on adaptive pair hitting or linear-family tetra count for unrestricted actual inscribed simplicial four-polytopes or ordinary Euclidean Delaunay tetra. It does not contradict the earlier alternating three-dimensional projection upper (where that hypothesis is essential). It also does not contradict strict first-order all-distinct-parent polar overlay planarity, since here each marked tetra has two parents in the limiting stock, with two different scales and limiting contact matrices made nondegenerate only after rescaling. An unrestricted upper on the largest possible linear family beyond N^(4/3), and the original C6 independence problem, remain open.
