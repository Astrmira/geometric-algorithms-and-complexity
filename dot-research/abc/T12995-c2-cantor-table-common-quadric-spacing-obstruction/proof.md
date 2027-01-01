# 245. Quantitative common-quadric obstruction for the binary rectangle query grid

## Model and theorem
This is a different method obstruction from packet 240 (a fixed physical note49 realization) and 243 (sparse line banks). Here the physical stock is not fixed; we constrain the query-coefficient architecture to the natural common projective lift of a two-axis binary address grid, and allow arbitrary physical points/witnesses within that architecture and arbitrary condition number.

Fix L>=1, Q=2^L, and real bases b_x,b_y>=2, allowed to depend on L. For grid indices s,t in {0,...,Q-1}, let

 x_s=b_x^(-L)[s]_(b_x),     y_t=b_y^(-L)[t]_(b_y),

where the bracket is the binary digits read in the indicated base. Thus x_s,y_t in [0,1]. Use the ordinary dyadic rectangles of width 2^i and height 2^(L-i), i=0,...,L, retaining the even-even block parity family. Require a label for each such rectangle and the exact grid-cell incidence table: the query (s,t) includes exactly the retained rectangles containing that cell. For every label R suppose there is a nonzero diagonal quadratic polynomial

 f_R(x,y)=a_0+a_1 x+a_2 y+a_3 x²+a_4 y²

whose true sign on the grid realizes precisely that rectangle (positive for included and nonpositive for excluded in the open convention, or nonnegative included and strictly negative excluded in the closed convention). Suppose additionally that all these actual coefficient vectors lie on a common **nonzero homogeneous quadratic relation** Q0(a)=0; Q0 may be fully degenerate and have arbitrary real coefficient conditioning.

**Theorem.** Put A=ln b_x, B=ln b_y, T=A+B. There is an absolute C (the proof below gives C=300) such that necessarily

              H := L A B/(A+B) <= C (A+B).                (1)

In particular max{ln b_x,ln b_y} must be at least (L/(4C)) min{ln b_x,ln b_y}. Since both bases are at least 2, the finer source address axis dynamic range requires Omega(L²) logarithmic span. Equal bases, even growing with L, cannot admit such a common nonzero quadric for arbitrarily large depth. This restriction concerns the source grid's address geometry and this projective implementation architecture, not arbitrary physical coordinate bit height.

### Physical meaning
This model is forced by any proposed true 3D ordinary-ball realization in which the query lifted coefficient rows are positive projective images of the one common diagonal-quadratic source feature map
 phi(x,y)=(1,x,y,x²,y²).
Indeed write target ball query vector q=(r²-|c|²,2c_1,2c_2,2c_3,-1), and physical data lift G(p)=(1,p_1,p_2,p_3,|p|²). Suppose for the finite source queries q_(s,t)=lambda_(s,t) M phi(x_s,y_t), where M is one linear map common to all grid queries and lambda_(s,t)>0. Then membership signs of the physical point p are those of f_p with coefficient vector M^T G(p). The lifts G(p) obey the homogeneous quadratic G_0 G_4-sum_(j=1)^3 G_j²=0. If M is invertible this induces a nonzero homogeneous quadratic relation in the source coefficients; if M is singular, its image lies in a proper linear subspace and the square of a nonzero annihilating linear form supplies such a relation. The theorem therefore excludes comparable-base positive-projective realizations in this architecture even if M and all row points depend arbitrarily on L and all bit/condition limits are removed. It does not assert that an arbitrary ball realization must have this common query-coefficient structure.

## 1. Controlled parity cells force physical ellipse coefficients
Consider only retained blocks whose horizontal and vertical block indices are congruent to 2 modulo 4. These are in the required even-even stock. At a layer with i>=2 and L-i>=2, write the horizontal scale U=b_x^(i-L), vertical scale V=b_y^(-i). For the horizontal block u,...,u+2^i-1, the within-block width is at most U/(b_x-1)<=U. Its left exterior neighbor exists and its boundary index has binary v2 exactly i+1, since u/2^i=2 modulo 4. The right exterior neighbor also exists and its boundary index has binary v2 exactly i. For a binary address, the adjacent coordinate difference at such a boundary is at most b_x^(v2-L) by its digit expansion. Hence the left gap is at most b_x U, the right gap at most U. The entire interval between these two exterior neighbors has length at most (b_x+2)U<=2 b_x U. The same argument gives length <=2 b_y V for the vertical exterior-neighbor interval. These neighbor indices lie in the actual finite query grid.

There are three inside horizontal coordinates separated pairwise by at least U/b_x²: take the block start, its offset 2^(i-2), and its offset 2^(i-1). The corresponding vertical construction gives separation >=V/b_y². For any real X the variation of the squared distance (x-X)² among three ordered locations with adjacent gaps >=delta is at least delta². This is the exact variance/interpolation identity: interpolate the two endpoint squared distances linearly at the middle abscissa; their interpolated value exceeds the middle squared distance by the product of the two adjacent gaps. The same holds for Y and vertical locations.

For such a block, restrict f_R to one included grid y-coordinate. It is positive inside the horizontal block and nonpositive at its exterior neighbors (or use the closed/exterior strict convention as appropriate). A convex or affine quadratic in x cannot have this sign configuration. Therefore a_3<0. Similarly a_4<0. Multiplying by a positive factor, the polynomial can be written

 f_R(x,y)=c-(x-X)^2-lambda(y-Y)^2,    lambda>0,

with real X,Y,c. The horizontal center X lies between its two exterior neighbors: the positive interval of the concave quadratic on a fixed included y is bracketed by these two points, so its midpoint lies within their interval. Similarly Y lies in the vertical neighbor interval and c>0.

Let y_far,y_near maximize and minimize (y-Y)^2 among the three vertical inside locations, and let x_in be any inside coordinate and x_out one exterior horizontal neighbor. Comparing the included (x_in,y_far) and excluded (x_out,y_near) gives
 lambda[(y_far-Y)^2-(y_near-Y)^2]
 <= (x_out-X)^2-(x_in-X)^2 <=4 b_x² U².
The left square-distance difference is >=V²/b_y^4. Interchanging x,y bounds 1/lambda analogously. Since P=b_x b_y>=4, the resulting ratio inequalities imply the convenient looser bound

             P^(-5) (U/V)^2 <= lambda <= P^5 (U/V)^2.     (2)

The constant c is also bounded by the evaluation at any horizontal exterior neighbor and any vertical inside coordinate:

             c <=4 b_x² U² +4 lambda b_y² V².            (3)

These estimates use actual grid labels on both sides, so no assumption that the particular coefficient vector initially came from the centered ellipse of the rectangle is needed. All included/excluded grid signs permit arbitrary refitting of the diagonal quadratic.

## 2. Three comparable central layers and a fixed 5-by-5 prefix grid
Assume for contradiction that H>300 T. The real central layer i_*= L A/T satisfies (L-i_*)A=i_*B=H. In particular i_*,L-i_*>300. Let i0 be its nearest integer, and use the three integer layers i_j=i0+8j for j=-1,0,1. They and their complements have more than five binary digits. At these layers,

 (U/V)^2=P^(2(i_j-i_*)),   U,V<= exp(-H) P^9.

By (2), their actual refitted lambda values lie respectively in the disjoint intervals

 [P^(-22),P^(-10)],  [P^(-6),P^6],  [P^10,P^22].          (4)

Their pairwise separation is at least P^(-6)/2 and all are at most P^22. This does not assume that the lambda values are fixed uniformly over blocks.

For the horizontal axis take five fixed prefix-center values
 0, b_x^(-3), b_x^(-2), b_x^(-1), b_x^(-1)+b_x^(-2);
for the vertical axis take the analogous five with b_y. All belong to the source address domain and their pairwise gaps on each axis are at least b_axis^(-3)>=P^(-3). For each of the 25 pairs (X0,Y0) and each of the three chosen layers, choose the actual dyadic block whose high three fixed prefix bits describe X0 and Y0 and whose last two fixed prefix bits are 10 on each axis (all intervening bits zero). There are enough prefix bits, and the block indices are congruent to 2 mod 4 as required. Its horizontal start coordinate equals X0+b_x U; the vertical start equals Y0+b_y V. Hence the ellipse estimates just proved give

 |X-X0|,|Y-Y0|<=3 P exp(-H)P^9 <= exp(-H)P^11.

Moreover X,Y and the chosen prefix coordinates all lie in [0,1]. Equation (3), (4) and the bounds on U,V give
 c <=4P²(1+P^22) exp(-2H) P^18 <= exp(-2H)P^44.

After the fixed invertible linear coordinate change from (a_0,a_1,a_2,a_3,a_4) to (-a_3,a_1/2,a_2/2,-a_4,a_0), and the positive normalization above, our 75 actual coefficient vectors are

 e=(1,X,lambda Y,lambda,c-X²-lambda Y²).

They still lie on a common nonzero homogeneous quadratic form. Normalize that form Q so its largest coefficient of a monomial e_i e_j (i<=j) has absolute value exactly 1. No condition-number restriction is made. Compare the actual vectors to

 e*(X0,Y0,lambda)=(1,X0,lambda Y0,lambda,-X0²-lambda Y0²).

The coordinatewise difference is at most exp(-H)P^46: use the center differences, lambda<=P^22, and c bound just above. Their coordinates individually are bounded in absolute value by 4P^22, since H>300 ln P makes c<1. A quadratic in five variables with each monomial coefficient at most 1 changes between these two vectors by at most 15*8 P^22 times the coordinatewise difference (factor each product). Absorbing the absolute constant in a power of P>=4 proves the conservative bound

       |Q(e*(X0,Y0,lambda))| <= exp(-H) P^74              (5)

at each actual refitted value of lambda in its own interval (4). This estimate is uniform over the 25 chosen prefix-center pairs; the three lambda sample values may differ for each pair.

## 3. Quantitative polynomial interpolation forces the quadratic form to vanish
For fixed X0,Y0, the function q(lambda)=Q(e*(X0,Y0,lambda)) has degree at most two in lambda because e* is affine-linear in lambda. The three actual sample values from (4) lie in disjoint ranges and are separated by at least P^(-6)/2, while their magnitudes are at most P^22. Univariate Lagrange interpolation at these three real values bounds every coefficient of q by
 3 * 4 P^12 * (1+P^22)² * exp(-H) P^74
 <= exp(-H) P^133.
Here each denominator product is at least P^(-12)/4, and the sum of the absolute numerator coefficients is at most (1+P^22)². The estimate is valid without any special placement within the three intervals.

Now each of the three lambda-coefficients of Q(e*(X,Y,lambda)) is a bivariate polynomial of individual degree at most four in X and Y. On the fixed 5-by-5 prefix grid just used it has absolute value at most exp(-H)P^133. Interpolate on the five horizontal nodes and the five vertical nodes separately. For either axis, each denominator product of four pairwise node gaps is at least P^(-12), and the sum of the absolute coefficients of its numerator product is at most 2^4 (all nodes lie in [0,1]). Summing five Lagrange basis polynomials thus gives each univariate interpolation coefficient amplification at most 80 P^12 <=P^16. Tensor interpolation amplifies by at most P^32. Consequently **every monomial coefficient** of the polynomial

              Q(1,X,lambda Y,lambda,-X²-lambda Y²)

has magnitude at most exp(-H)P^165. All interpolation is of fixed degree; the constants do not grow with L and the argument permits arbitrarily large b_x,b_y.

Finally the linear map from the fifteen quadratic monomial coefficients of Q to the coefficients of the displayed polynomial is injective with an absolute inverse bound, as follows by direct expansion. Let q_ab denote the coefficient of e_a e_b. The coefficients of X^4, X^3, lambda²Y³ recover q_44,-q_14,-q_24 respectively. The coefficients of lambda Y² and lambda X² recover -q_04,-q_34. Then the coefficients of X² and lambda²Y² recover q_11-q_04 and q_22-q_34, respectively. All other q_ab are recovered individually from the constant, X, lambda Y, lambda, lambda XY, lambda X, lambda²Y, lambda² monomials. Thus every |q_ab| is at most twice the maximum absolute coefficient of the substituted polynomial. (These recoveries use the monomials listed exactly; cross terms containing both X and Y or higher powers do not interfere.)

Our normalization max |q_ab|=1 therefore forces 1<=2 exp(-H)P^165. This contradicts H>300 ln P because P>=4. This proves (1), with explicit excess room in the constant.

## 4. Interpretation and limits
Since A B/(A+B)² >= min(A,B)/(4 max(A,B)), equation (1) implies max(A,B)>=L min(A,B)/(4C); the logarithmic ratio between the largest and smallest adjacent gaps of the corresponding binary address axis is at least (L-O(1))max(A,B)=Omega(L²). For integer bases this is also an Omega(L²) source-address bit-span requirement. The physical point and query bits after an arbitrary projective reparameterization need not equal source-address bits, so no direct physical-coordinate lower bound is claimed from this alone.

This gives a high-overlap dyadic alternative mechanism obstruction distinct from the sparse line-bank obstruction 243: even allowing arbitrary real refitted diagonal ellipses with differing aspect choices within their blocks and arbitrarily ill-conditioned common projective transformations, a symmetric moderate-base grid cannot yield exact true ball traces in the stated projective architecture. The original known 3D constructions with one very rapidly growing address base and the other fixed are consistent with this result. It does not rule out a more nonlinear query-coefficient map, a non-Cantor address layout, approximate or altered trace families, or a different hard stock entirely. In particular it is not a proof of the free 3D sqrt-clearance conjecture.

The independent native replay checks the exact coefficient recovery of the homogeneous quadratic substitution, physical Cantor-gap/three-sample/ellipse refitting inequalities on many finite source blocks, and exact rational interpolation scale bounds. The universal depth-ratio obstruction is the analytic interpolation proof, not a search for feasible floating-point transforms.
