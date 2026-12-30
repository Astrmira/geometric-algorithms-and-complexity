# C1: every nonumbilic smooth surface patch is locally universal for finite axis-aligned ellipse traces

This is a local transfer theorem from planar axis-aligned quadratic tests to physical Euclidean balls on a prescribed surface. The base surface can be fixed in advance, including any nonspherical ellipsoid or circular cone at a smooth nonumbilic point. No global geometric spread of sites or widely separated query parameters is needed: the output balls can all be arbitrarily close to one particular focal ball. The theorem imposes no bit budget, and the needed numerical precision may be extremely high.

## 1. Main theorem

Let S be a C² regular embedded surface in Euclidean R³, and o a nonumbilic point, meaning its two signed principal curvatures differ for either choice of orientation. Choose an orientation and exchange principal axes if needed so that

  kappa_1 > 0,    kappa_1 > kappa_2.

This is possible by selecting a nonzero principal curvature of maximal absolute value and orienting it positively. Put o at zero, the tangent plane at Z=0, and the chosen principal directions along X,Y. Locally S is a graph

  Z=f(X,Y) = (kappa_1 X²+kappa_2 Y²)/2 + o(X²+Y²).

Define T0=1/kappa_1>0 and the focal ball B0 centered at (0,0,T0) of radius T0.

Fix an arbitrary finite planar stock P and an arbitrary finite family of strict tests

  Q_j(x,y)=A_j x²+B_j y²+L_j x+M_j y+C_j < 0,     B_j>0,

where A_j may have either sign, or be zero. Strict means no chosen stock label lies on Q_j=0; the required trace is exactly the labels where Q_j<0. In particular all finite axis-aligned ellipse families (A_j,B_j>0 with nonempty negative region) are allowed.

For every relative neighborhood U of o in S and every tolerance eta>0, there exist distinct stock labels p'_i in U and actual open Euclidean balls B_j such that each old trace is reproduced exactly on these stock labels. Moreover the centers and radii of all B_j are within eta of the center and radius of B0, respectively, and all B_j contain the common fixed center of B0.

This also preserves weights, any finite family of simultaneous threshold questions or optimization problems depending only on the prescribed incidence table, and in particular its exact strong transversal numbers. All-ball transversal numbers on the resulting stock can only be larger than or equal to those for the reproduced family. It does not assert that no extra ball traces exist.

## 2. Proof by near-focal principal curvature cancellation

Take an interval |T-T0|<d0 with d0 so small that T>0, 1-T kappa_2>0 throughout, and d0<min(eta/4,T0/8). The function

  F(T)=(1-T kappa_1)/(1-T kappa_2)

has F(T0)=0 and derivative (kappa_2-kappa_1)/(1-T kappa_2)^2 nonzero. Thus its image contains an open interval around zero, allowing either sign for its first coefficient.

Choose one common tangent scaling alpha>0 so large that every finite value A_j/(alpha² B_j) belongs to this image. Choose T_j in the interval to solve

  alpha²(1-T_j kappa_1) = zeta_j A_j,
  1-T_j kappa_2 = zeta_j B_j,

where zeta_j=(1-T_j kappa_2)/B_j>0. This matches the quadratic part of every desired test, on one common anisotropic stock scaling. No query-dependent change of the stock is involved.

For a small common epsilon>0, use the actual surface sites

  p'(x,y)=(epsilon alpha x,epsilon y,f(epsilon alpha x,epsilon y)).

They have distinct tangent coordinates and eventually lie in U. For each query set its actual ball center and squared radius to

  c_j=(-epsilon zeta_j L_j/(2alpha), -epsilon zeta_j M_j/2, T_j),
  R_j²=||c_j||² - epsilon² zeta_j C_j.

Since R_j² tends to T_j²>0, these are genuine real positive-radius balls for sufficiently small epsilon. Their actual power, negative inside, is

  D_j(p')=||p'||²-2 c_j·p' + ||c_j||²-R_j².

Dividing by epsilon², the first two tangent squares contribute alpha² x²+y²; the two tangent linear terms contribute exactly zeta_j(L_j x+M_j y); the normal linear term contributes

  -2 T_j f(epsilon alpha x,epsilon y)/epsilon²
    = -T_j(kappa_1 alpha² x²+kappa_2 y²)+o(1),

and the remaining normal square is o(1). The constant term is exactly zeta_j C_j. Therefore

  epsilon^-2 D_j(p'(x,y)) = zeta_j Q_j(x,y)+o(1).

The family and stock are finite; after alpha,T_j,zeta_j are fixed, the convergence is uniform over this finite set. Select epsilon so the remainder is less than half the smallest positive absolute zeta_j Q_j value. Every physical ball trace is then exact. The open and closed conventions coincide on these strict stock tests.

As epsilon tends to zero, each c_j tends to (0,0,T_j) and R_j tends to T_j, with |T_j-T0|<d0. Decrease epsilon further to put all centers and radii within eta of their focal limits and within T0/4 of c0 and R0. Then ||c_j-c0||<T0/4 and R_j>3T0/4, so c0 is strictly contained in every ball. One may even require a fixed ball of radius T0/4 about c0 to be contained in all query balls.

If a finite test has B_j=0, replace it by B_j=small positive number. Since all finite signs were strict, that perturbation preserves the table; thus the theorem reproduces its trace as well. Likewise finite weak closed ellipse tables admit strict representatives by infinitesimally expanding their constants, and open tests with exact-boundary nonhits by shrinking their constants. Selecting one representative per realizable trace of a finite planar stock allows its entire axis-aligned ellipse trace family to be transferred at once. There are at most 2^N such traces, so no uniform approximation over an infinite parameter space is needed.

An equivalent proof with any smooth chart having the same quadratic jet is valid: the X,Y coordinates may differ from epsilon alpha x,epsilon y by o(epsilon) with sufficiently high-order errors so that the displayed normalized power tends to the same Q. The controls use exact rational charts of actual circular cylinders and ellipsoids, as well as nonsymmetric polynomial graphs.

## 3. Consequences for C1 and a local plane/sphere contrast

The main monograph's current main branch, `paper/geometric-transversals/chapters/10-exchanges.tex`, Theorem `thm:polylog` (Consecutive samples and deletions), states explicitly in its finite-sample conclusion:

  For each fixed A>0, the finite-sample lower order
  tau_k >= c_A N min{1,(ln N)/k}
  for all 1<=k<=(ln N)^A also holds for planar axis-parallel ellipses tangent to both coordinate axes, with a sample chosen for N,A.

These are a subclass of the strict ellipse tests above (its proof explicitly uses strict finite exponent-gap comparisons). Thus **in every arbitrarily small neighborhood of every nonumbilic point of a fixed C² surface**, for each fixed A>0 and all sufficiently large N there exists a single N-site sample realizing this full-order polylogarithmic threshold window using actual balls all arbitrarily close to B0 and sharing c0. This is the optimal order on this window by the general VC upper bound. The result does not impose a polynomial bound on coordinates or on query precision.

For any prescribed individual threshold k in a polynomial window [N^a,N^b], 0<a<b<1, one also obtains the full-order sharp lower at that threshold. Take multiplicity s=max(1,floor(k/L)) with L=ceil(ln(N/k)) and m=floor(N/s). Then m=Theta((N/k) ln(N/k)), ln m=Theta(ln(N/k)), and h=ceil(k/s)=Theta(ln m). On an m-site planar base sample take the above lower theorem at h. Clone each base stock point into s nearby distinct planar points, preserving the finite strict ellipse table, and pad the at most s-1 spare labels with distinct points outside all designated ellipses. The original h-heavy tests give clone traces of size at least hs>=k; any hitting set projects back to a base hitting set, hence needs Omega(m) labels. Apply the local transfer to this finite N-label table. The actual ball lower bound is

  Omega_{a,b}((N/k) ln(N/k)).

This holds for every prescribed k separately and every desired patch size and focal query tolerance. It is not a proof that one sample simultaneously attains the full logarithm throughout a polynomial window. The thm:polylog simultaneous window transfers without any loss; the clone argument applies per chosen multiplicity.

For comparison, on an exact plane ball traces are planar disks, with linear-order strong epsilon nets; on any exact sphere ball traces equal affine halfspace (spherical cap) traces by cancellation of the surface's fixed squared norm after translation, again with linear-order strong epsilon nets. Thus the local full-order one-threshold difficulty is not only a global topological feature or an artifact of widely differing ball positions: every smooth nonumbilic point already permits it. Arbitrarily small nonzero principal-curvature difference suffices, with possibly arbitrarily severe required anisotropy and precision. This is not a claim about a stock constrained to a single fixed bit budget or a single fixed radius: the radii tend to the varying T_j, albeit all can be as close to T0 as desired. If both principal curvatures are equal at one isolated point, the present quadratic proof does not apply at that point itself; it still applies at any nearby nonumbilic point in the neighborhood.

## 4. Independent exact controls and caveats

The exact companion replay uses strict mixed ellipse/parabolic/hyperbolic tables; chooses one common alpha and solves the normal center T_j explicitly; checks actual sphere powers and matching limit coefficients. It realizes the stock on several exact rational graph surfaces, a real rational circular cylinder and real rational triaxial ellipsoid, including principal curvatures arbitrarily close to each other. The replay verifies common-point containment and arbitrary focal tolerances. No claim is made that generic real C² surfaces admit rational parameter values with rational stock coordinates.
