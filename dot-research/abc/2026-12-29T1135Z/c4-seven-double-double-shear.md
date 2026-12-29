# Exact shear obstruction for two simultaneously colliding pairs

Suppose two distinct collision centers are c=0 and d!=0, each containing two labels, with their actual unit difference directions tending to u and v. Assume u and v are both transverse to d. For the strict two-owner full-pair cover of these four labels, their two cross-center diagonals properly cross for sufficiently small scales (the two within-cluster pairs are opposite hull sides, by the strict transverse orientation signs). The two diagonals require opposite metric owners.

For a limiting metric Q, the four-row incircle determinant divided by the product of the two actual pair separations tends, by subtracting the two respective rows first, to the determinant of

    (0,0,0,1), (u_x,u_y,0,0),
    (d_x,d_y,d^TQd,1), (v_x,v_y,2v^TQd,0).

It equals

    (d^TQd) det(u,v) − 2(v^TQd) det(u,d).

This limit is independent of all relative collapse rates, because the two divided row differences are exact linear/quadratic differences. Rotate coordinates to d=(L,0), L>0, and write Q=[[a,b],[b,c0]]. The expression becomes

    L² a u_y v_y [ u_x/u_y + v_x/v_y + 2 b/a ].

The two owned crossing signs are opposite in the actual geometry, so their limiting values have nonpositive product, including ties. Since u_y,v_y are nonzero, the scalar S=u_x/u_y+v_x/v_y satisfies

    (S+2 b_1/a_1)(S+2 b_2/a_2)<=0.

This is an exact two-double shear interval condition. Under common normalization Q1=I, Q2 determinant 1 with eigenvalues g,g^-1, it implies |S|<=2|b/a|. With s=b/a, det1 gives

    g+g^-1 = a+c0 = (1+s²)a+1/a >= 2 sqrt(1+s²).

Thus

    |S| <= g−g^-1,
    g >= (|S|+sqrt(S²+4))/2.

If both endpoint crossing determinants tie in the divided limit, then S=0 and b=0; when g>1 the line joining the collision centers is a common principal axis and the two split directions have opposite cotangents (mirror lines about that axis).

As a rational control, use the exact coordinate enclosures z,w,d_s from the independently checked upper construction data, with center displacement (z,w) and split directions (1,0),(1,d_s). The sum is

    S = −z/w + (z+w*d_s)/(z*d_s−w),

and its exact enclosure in `c4-seven-double-double-shear-control.py` is [1.910285639...,1.910285711...], giving the strict necessary ratio g>292/125=2.336 for that particular limiting center/split geometry from this one crossing alone. This is a **scope-specific lower bound** on metrics realizing those prescribed limiting directions, not a global lower bound or a proof of the known upper's global optimality. The transverse hypothesis is essential and radial split cases can require higher-order conditions.
