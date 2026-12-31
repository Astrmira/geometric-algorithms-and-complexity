# Exact closed convex hull of reciprocal endpoint-average angle pairs

This strengthens the preceding exact cotangent/endpoint-average theorem, giving universally valid one-child linear supports with no acute/obtuse branch. It is a fully solved two-ray ordinary Euclidean geometry subproblem; it does not by itself close G11.

Fix a determinant-one planar SPD form Q with eigenvalues r,1/r, r>1, and its inverse. Let q=(r+1/r)/2. For ordered nonparallel rays write δ for their positive angle, δ+,δ− for their two endpoint angles. Normalize A=2δ/π, B=(δ++δ−)/π. Both lie in (0,2). Define

F_q(x)=2 atan(q tan(πx/2))/π on [0,1], and F_{1/q}=F_q^{-1}.

The previously proved sharp angle-sum result is exactly the statement that the closed feasible set in this pair of variables is R0 union R1, where

R0={(A,B)∈[0,1]^2: F_{1/q}(A)≤B≤F_q(A)},    R1=(2,2)−R0.

For fixed acute δ the two extremes are attained by aligning the ray bisector with a principal axis or at 45 degrees to it. The exact cotangent expression varies continuously with squared cosine of double bisector phase, so every intermediate B is physically attained as well. The obtuse case follows by complementing one ray; parallel endpoints enter only by closure. At A=1 actual B=1. This fixes the entire true two-variable range, not just its bound.

## Closed convex hull

Set x*=2 atan(1/sqrt(q))/π, y*=F_q(x*)=1−x*, h*=y*−x*=1−2x*>0. The derivative of the strictly concave F_q at x* is one. Its inverse is strictly convex and has derivative one at y*. Define

U(A) =
  F_q(A),                         0≤A≤x*;
  A+h*,                           x*≤A≤1+x*;
  2−F_{1/q}(2−A),                 1+x*≤A≤2.

Then the exact closed convex hull of physical reciprocal angle pairs is
{(A,B): 0≤A≤2, 2−U(2−A)≤B≤U(A)}.

Indeed the first and third pieces are concave, both attach to the middle line with derivative 1, and the resulting U majorizes the actual upper boundary. In the acute part this uses the tangent inequality F_q(A)≤A+h*; in the obtuse part it uses the tangent lower support F_{1/q}(z)≥z−h*. The two attachment points are genuine feasible extremes (x*,y*) and (2−y*,2−x*). On the outer pieces U is an actual boundary; the middle segment is the line joining those two actual extremes. Therefore every U point belongs to the closed convex hull. The lower boundary is its central reflection. Convex combinations of upper/lower points with the same A fill the strip, proving both inclusions.

In particular the sharp universal pair-average deviation is

|B−A|≤h*= (4 atan(sqrt(q))−π)/π.

This is not an equality characterization of physical geometry. The intersection of the middle line with A=1 gives B=1+h*>1, while (1) from the previous theorem forces B=1 at a true right angle. Thus the convex hull deliberately keeps a real infeasibility gap; retain sector/cot constraints for those cells. One can already make this countercontrol without irrational tangent phase: choose an acute upper boundary with tan δ=3/4 and its actually achievable reflected swapped lower boundary; their connecting line has constant positive B−A and crosses A=1.

## Universal exact support rows

The region R0 is symmetric under swapping A,B (because F_{1/q}=F_q^{-1}), and R1 is its central reflection. Any tangent m A+b to F_q at a point with derivative m≥1 occurs on its first piece, and is a genuine global support of U, hence B−mA≤b for the full physical region. Swapping A,B and reflecting both gives four valid linear rows for every such tangent:

B−mA≤b, A−mB≤b,
(2−B)−m(2−A)≤b, (2−A)−m(2−B)≤b.

The supports are sharp at fixed q in the two-ray model. If q is only bounded above by outward rational q0, R(q)⊆R(q0), so the same support rows at q0 remain valid. This result does NOT use the previously established G10.5 lower bound.

Use the previous rational tangent bank, retaining only m≥1. Add the slope-one tangent with h* outward bounded by a rational upper square-root U_s>sqrt(q0), alternating arctan intervals and Machin π lower bound: 2(atan(U_s)−atan(1/U_s))/π is an upper bound, rounded upward to 10^-8. This needs no transcendental floating trust.

Given comparable ordered chords e,f in the existing normalized three-frame chart, A=2(θ0,f−θ0,e), B=(θ+,f−θ+,e)+(θ−,f−θ−,e), each row is an exact rational homogeneous chart inequality. Any finite selection (the chooser uses ≤64 violated proposals) can be appended together as one universally valid child. Unlike the previous two-child sector support, this never makes an opposite-side branch. The checker regenerates every row from the exact bank and validates integer leaf identities. Search efficacy remains empirical, not part of the theorem.

## Reproduction

The self-contained standard-library control repeats the 6036 exact reciprocal cotangent identities, 6034 shifted exact sum bounds, 32 true rational sharp endpoint tests and 1215 previous tangent checks. The new controls certify 2240 actual upper/lower physical-boundary interval support rows at rational acute ray angles and complementary obtuse ones, including the exact outward slope-one h=2324997/12500000 for the G11 outward scale. A right-angle bridge countercontrol is also checked. All exit0. The new branch-helper and chooser are independent source additions to the already frozen G11 pair solver/audit; no old row order or certificate is modified.