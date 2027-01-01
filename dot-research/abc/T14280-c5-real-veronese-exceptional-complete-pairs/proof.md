# Explicit real Veronese exceptional support: a fixed nonspherical two-surface in R4 with all ordinary Delaunay pairs

## Main constructive theorem (no reliance on Zak classification)

For real homogeneous coordinates v=(x,y,z), x²+y²>0, define the ordinary physical point in R4
 P(v)=(
 (x²-y²)/(x²+y²),
 2xy/(x²+y²),
 2xz/(x²+y²),
 2yz/(x²+y²)
 ).
This depends only on projective label [v] in RP² excluding pole [0:0:1]. For a finite stock of projective labels satisfying
  (i) no two projected [x:y] labels equal, equivalently x_i y_j-y_i x_j !=0 for all distinct pairs;
  (ii) no three labels projectively collinear, equivalently any three representative vectors linearly independent;
all C(n,2) unordered physical pairs are strict ordinary empty sphere contacts in R4, hence exact ordinary two-point ball traces. There are arbitrarily many distinct rational labels with both properties, including physical affine/sphere GP for the entire stock. More strongly there are sequences with empirical probability weakly converging to an area-absolutely-continuous law on a compact patch of the fixed real-analytic two-dimensional support above. The support is contained in neither an affine hyperplane nor an ordinary sphere, even locally on the chart. No external metric deformation or power sphere weights; actual Euclidean centers/radii explicit below.

This attains the maximum possible pair density 1 on a fixed codimension-two nonspherical support in ambient dimension4. It shows analytic hypersurface zero-density theorem cannot be extended to all analytic lower-dimensional supports. The free H(16,3) problem in ambient3 is unaffected.

## 1. Explicit exact ordinary sphere through each pair

For distinct projective labels v,w put n=v×w=(A,B,C). By (i), C!=0. Abbreviate a=A/C, b=B/C, U=a²+b². Define center c_n and radius r_n:

 c_n=(-(a²-b²), -2ab, -2a, -2b),
 r_n=1+U>0.

For EVERY physical point P(x,y,z) of the fixed support the exact sphere power is
 ||P-c_n||²-r_n²
 = 4(Ax+By+Cz)² / [ C² (x²+y²) ].

Proof by direct expansion. First two coordinates have squared sum1, last two squared sum4z²/(x²+y²). Also
 (Ax+By+Cz)²/(x²+y²)
 = (A²+B²)/2 + (A²-B²)P_1/2 + AB P_2
   + AC P_3 + BC P_4 + C² z²/(x²+y²).
Multiply by4/C²: squared-norm contribution ||P||² plus constant 2U-1 and the linear coefficients 2(a²-b²),4ab,4a,4b. These are exactly -2 c_n coefficients. Further ||c_n||²=U²+4U, and ||c_n||²-r_n²=2U-1. This proves identity with ordinary radius (not squared-power sign only).

For v,w the linear numerator n·v,n·w vanishes by cross product. Every other stock label q has n·q !=0 by (ii), so its true power strictly positive. Therefore exact pair contact sphere. Expanding its radius squared by any positive amount smaller than the minimum strict exterior margin yields true ordinary open ball strictly selecting exactly that pair. The entire continuous support lies on/exterior of this sphere, with contact curve of projective labels in the line n·v=0, not a contact on finitely many sites by accident.

Finite rational controls provide all centers, actual rational radii, outside power margins and expanded positive radius squared.

## 2. Fixed two-dimensional embedded nonspherical/nonplanar support

In chart x=1 put t=y, h=z. Then
 P(t,h)=( (1-t²)/(1+t²), 2t/(1+t²), 2h/(1+t²), 2th/(1+t²) ).
Smooth rational chart inverse t=P_2/(1+P_1), h=P_3/(1+P_1) (on this whole finite chart 1+P_1=2/(1+t²)>0). Thus real analytic immersion/embedding of open R², in particular compact chart patches are genuine two-dimensional surface supports. The global RP² minus pole description has the familiar half-angle twisting, but no topology claim needed.

An affine linear relation c0+sum c_i P_i=0 on any open parameter patch, multiplied by 1+t², is
 c0(1+t²)+c1(1-t²)+2c2 t+2c3 h+2c4 th=0.
All coefficients force c0=c1=c2=c3=c4=0. For a sphere-power relation ||P||²+linear+constant=0, same multiplication yields h² term 4, no other terms can cancel it, hence impossible. This proves nonplanarity/nonsphericity of arbitrary open chart piece.

## 3. Arbitrarily fine rational GP stocks and area law

For t,h in any open two-dimensional rectangular parameter patch, choose finite rational labels (1,t,h) with t_i distinct and avoid the finitely many affine lines joining earlier parameter pairs. This enforces (i),(ii). Conditions are polynomial strict, so around arbitrary finite input grid positions one can make rational perturbations as small as desired achieving these. In fact physical GP may be included: any five P-chart points are generically affine independent because the five functions 1,P_1,...,P_4 linearly independent on every open patch; any six generic norm-lift chart points are affinely independent because ||P||² adds independent h² term. By elementary induction on rows, one can choose such independent function-evaluation rows on the patch, demonstrating each determinant polynomial (after positive denominators cleared) is not identically zero. For a finite set the nonzero determinant conditions for all subsets therefore avoid a finite union of proper polynomial zero sets, dense in every open box of parameters. Choosing sufficiently small rational perturbations gives all affine and sphere GP simultaneously. Strict pair sphere margins then also hold.

Choose increasingly fine rectangular parameter grids in a fixed compact subrectangle with nonempty interior, and perturb each grid parameter rationally by o(grid mesh) to achieve requirements. Their empirical laws converge to uniform parameter Lebesgue probability; pushforward under analytic embedding P yields a probability absolutely continuous with respect to two-dimensional surface area, because its Jacobian is continuous strictly positive on compact patch (immersion/inverse chart above). Thus complete edge density persists on a fixed genuinely two-dimensional law, not merely on a thin rational sequence. No claim of fixed radii: r_n varies with pair; arbitrary ordinary balls are permitted.

## 4. Identification of the exact projective lift with the Veronese surface

The homogeneous norm-lift of chart point P is [1:P_1:P_2:P_3:P_4:||P||²]. Multiplying all coordinates by x²+y² gives
 [x²+y² : x²-y² : 2xy : 2xz : 2yz : x²+y²+4z²].
These are independent invertible real linear combinations of the six quadratic monomials x²,y²,z²,xy,xz,yz. Their projective complex algebraic closure is therefore exactly a linear image of standard quadratic Veronese v_2(P²_C) in P5_C, smooth irreducible nondegenerate. The real chart is Zariski dense because a polynomial vanishing there pulls back to vanishing polynomial on an open rectangle in t,h, hence identically. It lies on projective norm-lift quadric X_0 X_5 = sum_{i=1}^4 X_i² by direct identity. Thus the explicit nonspherical 2D support corresponds to the classical Veronese exceptional variety, not just a lookalike analogous embedding.

Geometrically this is stereographic projection of real rank-one projectors M(v)=vv^T/(v^Tv) on the sphere in traceless symmetric 3x3 matrices centered at I/3. Their squared norm from center is 2/3; pole M(e3). Tangent hyperplane through sphere center has traceless matrices with last diagonal zero, of form diag(a,-a,0) and three offdiagonal coordinates; matrix Hilbert norm² is twice sum of these four squared coordinates. Stereographic scale t=(2/3)(v·v)/(x²+y²) on M-I/3 minus pole component, followed by a fixed Euclidean similarity, yields exactly P above. Supporting rank-one projector face for a pair is given by (n·v)²/(v·v)=0 where n perpendicular to their span. However the explicit sphere power proof in section1 is independent of this geometric interpretation.

The conditional general secant-defect/Zak dimension theorem is archived separately; no classification assumption is used here. No claim every other complex/real form of a Severi variety gives ordinary-ball contacts.

## 5. Exact rational controls

verify.py generates deterministic jittered 3×3 and 4×4 compact parameter grids and 12 additional generic arbitrary homogeneous rational triples, with exact tests for no repeated [x:y], no-three-collinear, physical affine GP (every five) and sphere GP (every six) via integer determinant checks on scaled homogeneous lift rows. For every pair, computes actual rational center/radius from cross-product normal, tests true squared Euclidean power at every physical site against explicit square identity, exact distinct-pair zero, all other powers strictly positive, and actual strict open-ball expansion radius squared. All raw label coordinates, physical points, pair sphere witnesses, positive outside margins in replay.

Native exact PASS 3 stocks / 37 physical sites / 222 complete distinct pairs / 5,286 affine determinants / 9,016 lifted/sphere determinants / 3,036 exact actual sphere-power tests (plus strict expanded pair trace checks). All input representatives integers, physical positions/centers/radii rational. Replay large, preserved in ordered exact parts per manifest. Run python verify.py and compare first JSON output line, inspect PASS. This is real ordinary R4 geometry, not an abstract OR/OM realization or an approximate nearest-neighbor score.
