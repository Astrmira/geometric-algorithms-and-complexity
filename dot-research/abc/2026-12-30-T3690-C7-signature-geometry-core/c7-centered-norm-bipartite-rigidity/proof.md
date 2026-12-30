# C7: a Lorentzian rigidity mechanism for repeated comparison centered norms

## Constant-palette leading geometry

For leading coefficient triples p=(A,B,C), define the comparison centered norm between two triples with different A by

    nu(p,q)=2[(B_p-B_q)/(A_p-A_q)]²/3
              -2(C_p-C_q)/(A_p-A_q).

This matches the leading signature in the earlier fixed-leading generic constants theorem. For a fixed real value v write

    Q_v(a,b,c)=2 b²/3 -2 a c-v a².

Then nu(p,q)=v exactly when Q_v(p-q)=0 (assuming the nonzero leading difference). The real quadratic form is nondegenerate Lorentzian, signature (2,1): after replacing c by c+v a/2 it is 2b²/3-2ac. Two nonzero null vectors orthogonal under its polarized bilinear form are necessarily proportional. This can be seen after an invertible linear change to x²+y²-z², where equality in |spatial dot|<=norm product forces proportional spatial vectors and hence proportional full null vectors.

Three distinct pairwise constant-norm triples are therefore collinear: otherwise their two null differences from one point would have null difference, hence be orthogonal null vectors, contradiction.

## Complete bipartite constant norm, sharp 3+3

Suppose X,Y each have at least three distinct leading triples, and every cross comparison has a nonzero A difference and centered norm v. Then all triples in X∪Y lie on a single affine null line.

Proof. Write B_v for the polarized form. From Q_v(x-y)=0 at all four corners x,x' in X, y,y' in Y, polarization gives B_v(x-x',y-y')=0. Thus the within-group difference spans are orthogonal. If both had dimension at least two this contradicts nondegeneracy in dimension three. So some group has span dimension at most one, necessarily exactly one since it contains three distinct triples. Choose its line x0+tau d and any opposite point y. The degree-at-most-two polynomial Q_v(x0+tau d-y) has at least three distinct roots, hence is identically zero. Therefore d and x0-y are null orthogonal. They cannot be nonzero independent, so y lies on the same line. All opposite points, and then all group points, lie on the line. This also shows cross groups with two points on one side cannot be argued identically.

Sharpness of threshold. For v=0, take X={(0,0,0),(1,0,1)} and arbitrary rational z!=0, set

    A=3/(z²+3), B=3z/(z²+3), C=z²/(z²+3).

These satisfy A+C=1 and 3AC=B². Thus every Y triple is null-separated from both X triples, and all cross A differences are nonzero. As z varies over positive rationals, Y has arbitrarily many distinct noncollinear triples on a conic. This gives genuine noncollinear K_{2,m} stocks for any m>=3, not a C7 mark construction. For other v simply shear C by -vA/2.

A leading stock collinear in R³ has affine-rank-one leading coefficients: after subtracting a common polynomial p_i(t)=a_i U(t)+D_i, so its envelope is a lower envelope of lines evaluated at a scalar degree-three polynomial. Each of the at most N-1 scalar breakpoints is met at most three times (constant query trivial), proving a linear strict-run/mark bound for the rigid stocks without any generic D assumption.

## Extension to a finite palette of norm values

Let a fixed palette V consist of s distinct real norm values, all cross comparisons between groups X,Y nonzero-leading and have norm in V. Suppose one side contains 2s+1 distinct points on a line x0+tau d. For any opposite y, the restriction

    product_{v in V} Q_v(x0+tau d-y)

has degree at most 2s in tau and vanishes at 2s+1 distinct points. It is the zero polynomial, so some factor is identically zero. Thus d is null for that factor and d is orthogonal to x0-y, which is also null. Lorentzian proportionality implies y lies on the line.

The line direction must have d_A≠0: if d_A=0, nullness gives d_B=0, so nonzero d is purely the C direction; orthogonality to x0-y then forces the cross A difference zero, impossible. Any such direction is null for at most one v, because the coefficient of v in Q_v(d) is -d_A². Therefore these cross norms actually collapse to one palette value along the resulting line. If the opposite group also has at least 2s+1 distinct triples, repeating the argument with those points puts every original point of X on the same line.

Large complete bipartite palette stocks always contain the line configuration just used. Set r=2s+1, R=s(r-1)+1. If |X|>=R and |Y|>(r-1)*s^R (or vice versa), color cross edges by their norm. Select R points of X. There are at most s^R color patterns of a Y point toward them; pigeonhole gives r points of Y with the same pattern. A second pigeonhole gives r of the selected X points with the same single color in that pattern. This monochromatic K_{r,r} has r>=3 on each side, so the constant-norm theorem puts its 2r points on one null line. The preceding polynomial argument then puts all X,Y points on that line.

Thus a fixed finite palette (in particular {v,3v} or any finite selection of factor-three related norms) cannot support an arbitrarily large complete bipartite leading stock of genuine affine rank>=2. The explicit threshold is intentionally coarse, not claimed sharp beyond the single-norm 3+3.

## Exact grid replay

Run node check.js. The checker uses third coordinate 3C and exact integer condition (Delta A)(Delta(3C))=(Delta B)^2 for v=0 and nonzero leading difference. For full integer grids [-r,r]^3, r=1,2,3, it enumerates every triple with a possible common neighbor triple and checks all actual common-neighbor leading points lie on the same line. At r=3 (343 sites): 221,443 relevant triple visits, 2,025 complete-cross triple stars, 7,860 direct collinearity checks. It also validates a rational sharp K_{2,40} noncollinear side construction, every cross norm exact zero. SHA-256 f573a5ec04b054e784d8e7c9225cba63dc11ca6d4b55db2e01d6bc6b4587a77c.

This is a structural restriction on complete/dense palette patterns, not a claim that every arbitrary bad-norm comparison graph has such structure, nor that the exceptional constant locus in prior marked-pair theory is eliminated.
