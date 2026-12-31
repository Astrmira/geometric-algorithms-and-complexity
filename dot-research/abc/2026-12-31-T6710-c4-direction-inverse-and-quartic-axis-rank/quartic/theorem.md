# Quartic common-axis rank invariant for direction triples

For nonzero real vectors d=(x,y), l=(lx,ly), h=(hx,hy), representing respectively midpoint, low and high directions in the same physical frame, define

  C1=2(x² ly hy−y² lx hx),
  C2=2xy(lx hx+ly hy)−(x²+y²)(lx hy+ly hx).

These are homogeneous degree four polynomials, hence invariant up to a nonzero common factor under independent rescaling of d,l,h. For an orthogonal frame with first axis at angle α the coordinates are rotated by −α, denoted x′,y′,lx′ etc. Direct expansion (or the derivation below) gives the exact identity

  2(x′² ly′ hy′−y′² lx′ hx′)=C1 cos(2α)+C2 sin(2α).

Thus the frame satisfies the homogeneous reciprocal midpoint law for this chord if and only if its doubled-axis unit vector is perpendicular to C=(C1,C2). When d,l,h are away from principal/perpendicular axes, the homogeneous law is exactly tan(l′)tan(h′)=tan(d′)²; no angle functions enter the rank test, and null denominators are handled by the polynomial itself.

Consequently for any finite direction-triple stock, existence of one orthogonal frame satisfying all homogeneous midpoint laws is **equivalent** to rank(C_i)≤1. There is no issue with all-zero rows: if every C_i=0, every orthogonal frame satisfies the homogeneous equations. In fact C=0 iff both l,h are parallel to d. To see this, put U=d·l,V=d×l,W=d·h,Z=d×h. Define A=VW+UZ,B=2VZ. Then
  ||d||² C1 = 2xy A+(x²−y²)B,
  ||d||² C2 = −(x²−y²)A+2xy B.
The 2×2 matrix is nonsingular because ||d||>0. If A=B=0, VZ=0; if e.g. V=0 then U≠0 because l≠0, and Z=0 follows from A=UZ. The reverse is immediate.

This exact rank-one requirement is stronger than independent motion-pair feasibility or separate bounded-axis arcs. When a nonzero row exists, the only candidate axes are the two orthogonal directions corresponding to unit doubled-axis vector ±C⊥/||C||. To be a **true** reciprocal angular metric with r>1 one must still orient the axis correctly, check every zero-motion chord lies on a principal axis, enforce the opposite motions, and check the same positive r>1 for every non-axis direction. This is precisely the scope of the previous exact inverse theorem; the rank invariant alone does not prove those conditions, point stock realizability, or ellipse ownership.

For rational d,l,h all rank constraints are exact determinant identities over rationals, without trigonometric rounding. The doubled-axis candidates are algebraic of degree ≤2; obtaining the unit axis can add one square root, or one may use projective half-angle coordinates. This identifies a small, native polynomial condition for the actual physical model.

Independent actual controls: rational scale factors, multiple rational rotations and rational chord slopes produce rank1 and the exact rotated expression identity; intentionally changing one high direction for one chord forces a true rank2 obstruction. Also arbitrary rational vectors test the degree-four expansion and C=0 characterization even outside the physical metric model.
