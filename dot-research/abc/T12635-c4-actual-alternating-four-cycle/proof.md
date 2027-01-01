# Genuine alternating four-cycle in actual tangent and positive-e physical conic support

The preceding compact multibranch critical-pressure proof establishes that strict two-contact pairings for TWO shapes cannot have an OPEN family of alternating 4-cycles in its five-dimensional parameterization. This does NOT mean no true four-cycle exists. Here provide exact physical counterexample to the stronger mistaken global order-reversal/no-cycle assumption, including strictly positive-e analytic oval, not only abstract Möbius surrogate.

Use cos3 radial germ x_e(θ)=(1+e cos3θ)(cosθ,sinθ), normalized shape Q_e=I+e[[B1,B2],[B2,−B1]], effective conic restriction W=2cos3θ+e cos²3θ+(1+e cos3θ)²(B1 cos2θ+B2 sin2θ)+a·x_e+c. Tangent e=0 as earlier. Four distinct circular direction points in cyclic order:
 p1=(11/61, 60/61),
 p2=(−77/85, 36/85),
 p3=(−3/5, −4/5),
 p4=(5/13, −12/13).
At actual e>0 use physical oval points x_e(p_i). Shape B strictly strongly supports pairs12 and34 separately (with own affine terms); C supports pairs14 and23 separately. Their union exact alternating cycle of length4. Each shape on its own has two disjoint noncrossing strong pairs, but two-shape union not a collection of paths. Thus single-chart order reversal cannot be imposed globally.

At tangent, exact rays B_s+t B_K as previous theorem. Pairing12,34 common B coordinates
 (−6564392996/1323766795, −7167015936/1323766795),
ray parameters t12=1219724/255307>0, t34=20418468/20365643>0.
Pairing14,23 common C coordinates
 (5338562/310063, 34605552/7751575),
ray params t14=77857/9775>0,t23=1980457/455975>0.
All lines transverse, exact rational circle geometry. Tangent W=S+tK strictly positive off pair by t>0. Both distinct noncrossing pairings can share exact strong shapes for same 4-endpoint stock; no implication one of them impossible from noncrossing alone.

For positive e=1/1000000 and e=1/10000 independently reconstruct exact raw compatibility rows by solving pzero affine restrictions for the two pairs and intersect lines rationally. Check Q_e positive definite ((e^2||B||²<1), likewise C). Each restriction W has exact double zeros at its own pair from pzero and raw q residual=0. To certify strict support AGAINST EVERY outsider on continuous oval (not just sampled points), use complex Fourier z on unit circle. W Laurent polynomial degree≤8. Divide z^8 W exactly over Gaussian rationals by z² D_p² D_q² (polynomial degree4); remainder0 independently checked. Quotient polynomial degree≤12; shift z^-6 gives real Laurent quotient T=W/(D_p² D_q²), with exact coefficients T_-k=conj T_k. Sufficient global positive lower
   T(z)≥T_0−2∑_{k=1}^6 (|Re T_k|+|Im T_k|)>0
verified in exact rational arithmetic for all twelve tested shape/pair/e cases (including tangent). For e=1/10000 weakest such lower >0.5672 (display rounded, exact comparison in native); consequently W positive everywhere on unit circle except own selected p,q, both nondegenerate double zeros. Physical curve for this small e is strictly convex analytic (radial curvature numerator r²+2r'²−r r'' >0 for |e|≤1e−4 by elementary r∈[1−e,1+e], |r''|≤9e). e>0 original nonconic radial harmonic, exact SPD. Thus witness physical; any finite stock of oval points has each pair strictly selectable by corresponding shape with small negative offset. This does not contradict prior no-open theorem: actual 4-cycles occur on certain macro configurations, but exact closure still null in unconstrained (p1,B,C) product reference coordinate measure. It reinforces why analytic null suppression at critical overlap was necessary.

Native check.py prints exact-sign verified lower bounds as decimal diagnostics; all rational coefficients/positivity computed exact via SymPy QQ_I polynomial division. Final MATCH12. Companion ray_check.py gives exact tangent B,C and t parameters. No claim on higher alternating cycle patterns.
