# Two crossed pair-cliques glued along the same tetrahedron in actual convex four-space

## Theorem

Let T={A,B,C,D} and let X_1,...,X_r and Y_1,...,Y_s be mutually disjoint pairs of new labels, with r,s≥1. On the first bank let the atoms be AB, CD, X_1,...,X_r; on the second let the atoms be AC, BD, Y_1,...,Y_s. Mark every union of two distinct atoms within either bank, identifying the common marked tetrahedron T. There exists a genuine simplicial convex 4-polytope on precisely 4+2r+2s vertices in which every marked tetrahedron is a strict exposed facet. It can be taken rational. This is a selected subfamily, not the assertion that these are all facets.

In particular, the 12-label rectangle host with row masks [10,10,15,15] has all 11 rectangle tetrahedra as actual strict convex facets: the common two rows and two columns give the core A,B,C,D; its two extra rows and two extra columns give the two pairs of extra atoms on each arm. The pairings on the core are crossed. This resolves the unrestricted convex realization of that particular host, not its inscribed or ordinary Delaunay realization.

## Proof

Work in affine coordinates (u_A,u_B,u_C,u_D,w) with sum u_i=1. Core vertices are the four barycentric unit vectors at w=0. For the first cyclic curve use core moment parameters 1,2,3,4 assigned to A,B,C,D; for the second use 1,3,2,4. Each arm's extra labels use increasing parameters 5,...,4+2r or 4+2s. Set u_i(t) equal to the cubic Lagrange basis at its own four ordered core parameters, and w(t)=product over core parameters (t-t_i). The map (t,t²,t³,t⁴) to (u,w) is invertible affine: the four Lagrange functions are a basis of cubics, and the monic quartic adds the fourth dimension. Thus each tetrahedron on distinct parameters is affinely independent. Every extra parameter has w>0; both banks have exactly the same core T.

For a marked tetrahedron F, let q_F(t)=product over its four parameters (t-t_j). Its factors occur as two consecutive adjacent pairs, so every parameter outside F has q_F(t)>0. The affine form
  q_F(u,w)=w+sum_i q_F(t_i)u_i
has precisely those values. The core coefficients are nonnegative; a core coefficient vanishes exactly when its label belongs to F. If F≠T, at least one core label outside F lies in {A,D}, and at least one lies in {B,C}: this holds for either crossed pairing and the extra disjoint atoms.

Write c_1=(1,2,2,1)/6 and c_2=(2,1,1,2)/6. Put M=4+2 max(r,s), D=4M^4+1, S_1=(1,D,D,1), S_2=(D,1,1,D). For each marked F≠T in arm i define the linear form H_F(u)=sum q_F(t_j)u_j/(S_i)_j. For arm 1 the
  6[H_F(c_2)-H_F(c_1)]
equals q_A+q_D-(q_B+q_C)/D, strictly positive because at least one of q_A,q_D is an integer ≥1 and each absolute coefficient is ≤M^4. For arm 2 the reversed comparison gives q_B+q_C-(q_A+q_D)/D>0. Hence each noncore marked support of either arm strictly prefers its own anchor.

Project each bank separately by the invertible projective map
  Z = sum_j (S_i)_j u_j + lambda*w,
  u'_j = ((S_i)_j u_j + lambda*w*(c_i)_j)/Z,
  w' = w/Z.
Indeed, in homogeneous coordinates (u,w), the linear transformation is triangular with nonzero diagonal scales S_i and last diagonal 1; the normalization is exactly sum u'=1. It fixes the four core vertices pointwise because their original w=0 and only one u_j is nonzero. All extra coordinates have Z>0 for sufficiently large positive lambda, all w'>0, and u' tends to c_i. The transformed affine support of F, evaluated at transformed points of the same arm, is
  q_F/Z = H_F(u') + (1-lambda H_F(c_i)) w'.
It is zero on F and strictly positive on other vertices in the same arm. On an extra vertex (u,w) of the other arm j, this form equals
  [H_F(S_j u) + w + lambda*w*(H_F(c_j)-H_F(c_i))]/Z_j.
The coefficient of lambda in its numerator is strictly positive, and every Z_j is positive for large lambda. Consequently all cross-bank outside vertices are strictly separated simultaneously. T itself is supported by w'=0, with all extra vertices strictly above it. Extra labels within each arm remain distinct by invertibility; between arms they are distinct for large lambda by the separated anchor limits. The core vertices are distinct and all extra w'>0.

Every marked tetrahedron remains affinely independent under the projective map in the chart of finite coordinates: independent homogeneous vectors are sent by an invertible linear map and positive rescaling. Their three-dimensional affine hull is a hyperplane in R⁴ with all outside vertices strictly on one side. Each is therefore a genuine tetrahedral facet of the full convex hull. Every label occurs in a marked tetrahedron, proving that all labels are extreme. The hull is full-dimensional because T has dimension three and any extra w'>0.

There are finitely many strict support inequalities. They persist under sufficiently small perturbation of all coordinates, so one may additionally avoid every five-point affine determinant zero. Rationality is preserved by choosing integer lambda larger than the displayed finite bounds and doing a small rational generic perturbation if needed. The checker constructs such a lambda explicitly, forces all extra u' coordinates to lie within 1/24 in sup norm of their respective anchor, and certifies all actual strict support determinants. Its optional rational perturbation adds rho*(j,j²,j³,j⁴) at integer-valued distinct label j. Each five-row determinant has nonzero highest rho^4 coefficient by the ordinary nonzero Vandermonde determinant; if integer coefficient absolute sum is at most B and rho=1/(2B+1), the first nonzero coefficient determines the sign. The checker uses a determinant expansion bound B=120(2C)^5 where C bounds the absolute homogeneous original/perturbation entries. This preserves all nonzero determinants and eliminates every zero.

## Scope and a sharp architecture obstruction

The anchor is strictly inside the core tetrahedron, and the construction contracts each additional group toward its anchor. It does not preserve a common sphere: when the core lies on a sphere, every strictly convex combination of its distinct core points lies strictly inside that sphere. No inscribed realization, paraboloid lower lift or ordinary Delaunay conclusion follows.

The strict common-anchor dominance mechanism cannot simultaneously glue three nonempty arms corresponding to all three perfect matchings of the four core labels. To see this, suppose anchor c_i, with sum coordinates 1, is associated to matching i. For each core pair of that matching, a noncore facet using the opposite pair and one extra atom has a support trace which is a nonzero linear form with nonnegative coefficients supported on the missing pair. To dominate strictly at c_i versus each other c_j, each pair of matching i must contain a coordinate where c_i-c_j is strictly negative. Applying the reverse comparison requires each pair of matching j to contain a strictly positive coordinate. Thus the four-coordinate difference has exactly two negative and two positive coordinates; its negative set contains one vertex from every pair of the two different matchings and so is one edge of the third matching.

Consider differences c_1-c_2, c_2-c_3, c_3-c_1. Their negative sets are three edges, one from each matching. No two such edges are disjoint, since disjoint edges in K4 form the same perfect matching. Therefore the three edges have either one common endpoint (a star), or use precisely three vertices and form a triangle. The common star endpoint is negative in all three differences; the missing triangle endpoint is positive in all three. Either contradicts their zero sum. This is an obstruction only to the stated strict dominant-anchor scheme, not to all geometric realizations of three arms.

The selected family has independence number exactly r+s+4. For at most two chosen core labels, each arm permits at most one full extra atom, giving at most r+1 and s+1 extra vertices; two core labels AD or BC are non-atoms of both pairings, attaining that bound by choosing one full extra pair in each arm. Three core vertices contain a full core atom in each pairing, forcing all extra atoms to contribute at most one vertex. All four core vertices contain T. This family thus cannot itself furnish the original polynomial independence suppression; it is a modular strict realization theorem.

## Controls

check.js uses exact BigInt fraction-free determinants and integer lambda bounds. Cases (r,s)=(1,1),(2,2),(2,3),(3,3) give 5,11,15,19 selected tetrahedra on 8,12,14,16 genuine vertices; all five-point affine determinants in these four concrete banks are already nonzero. control.json stores the exact 12-point homogeneous bank in order A,B,C,D,X_1,X_2 (two labels each),Y_1,Y_2 (two labels each). To recover affine coordinates divide the final four entries by the first. No numerical LP or approximate sphere check is used.
