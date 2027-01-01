# Explicit algebraic-root strict global-local basin for the C4 chart123 contrast optimum

This result is a stronger *local* minimum statement around the previously certified isolated algebraic KKT root. It gives two explicit rather large preconditioned boxes centered at the exact, not rounded, root, together with a rigorous positive quadratic excess of a necessary physical log objective. It does not prove that every physically feasible global candidate lies in either box.

## Root and physical objective

Use the exact Krawczyk-certified root (p*,rho_L,rho_H,w*) in the prior C4 algebraic-local-optimum packet. The root-center.json here is byte-identical to that packet's root-center.json; center and radius are also checked against this packet. The prior Krawczyk proof certifies unique existence of an exact real solution in the given 22-dimensional rational box of radius 10^-44, all eight weights positive, the two groups each normalized to sum 1, rho_H>rho_L>0, every active wall ratio equal to its respective rho, and the exact 12 stationary equations. The underlying genuine stock, sign chamber and inactive-wall margins are as previously certified. This is an explicit dependency, not a claim of root existence by interval containment alone.

For each of the eight active physical crossing walls, use the two positive rank-four minor magnitudes U_q,V_q (for the signs chosen at the certified center). Define with the exact algebraic weights

 F*(p) = sum_high w_q* log(U_q/V_q) - sum_low w_q* log(U_q/V_q).

Every physical candidate in this chart with contrast g satisfies F*(p)<=2 log g. At the exact root F*(p*)=log(rho_H/rho_L)=2 log g_local, and its full Euclidean gradient is exactly zero by the KKT equations. Thus it suffices to prove a quadratic lower excess of F*.

## Theorem

For both supplied exact rational invertible matrices L, set p=p*+Lt and require |t_j|<=R, with
 * basis R=31/10000, c >=1567482098624409987/100000000000000000000;
 * symmetric R=13/5000, c >=1135405154447123589/50000000000000000000.

Then every such p for which the original physical chart applies satisfies

 F*(p)-F*(p*) >= c ||t||_2^2,
 g(p) >= g_local exp(c ||t||_2^2 / 2).

In particular the known exact algebraic root is the unique minimizing shape within the union of the two explicit local boxes, in the normalized coordinate gauge. An arbitrarily close strict realization of the root's infimum is already part of the earlier physical upper packet. This is an exact conditional-on-domain minimum, not a numerically evaluated local KKT Hessian.

## Proof

We interval-expand each of the 16 determinant polynomials at the actual unknown algebraic p*, substituting its certified outward rational interval box and the exact rational L. For each determinant D, normalize by D(p*)>0, verified on the root interval, and write D(p*+Lt)/D(p*)=1+u1+u2+u3+u4. The checker reconstructs interval enclosures of every homogeneous coefficient. At radius R let a_j be R^j times the upper bound of the absolute coefficient sum of u_j, and U=sum a_j<1. This proves all minor signs stay valid across the entire exact-root-centered box.

Combine the exact homogeneous pieces of log(1+u) to degree 4:
 H1=u1,
 H2=u2−u1²/2,
 H3=u3−u1 u2+u1³/3,
 H4=u4−u1 u3−u2²/2+u1²u2−u1⁴/4.
Take the appropriately signed interval algebraic weights and sum across all forms. The combined H1 is exactly zero because of the certified stationary equations (we also verify its interval enclosure contains zero). H2>=d||t||² by a rigorous diagonal-dominance lower bound. The combined H3,H4 absolute coefficient sums C3,C4 imply |H_j(t)|<=C_j R^{j−2}||t||², using any two factors in each monomial and bounding all others by R.

For discarded terms of degree >=5 in the first four powers of the logarithm series, the coefficientwise majorant of (sum a_j z^j)^k for k<=4, restricted to degrees>=5, divided by k, gives the absolute uniform bound E_term. Each individual monomial of degree d>=5 is bounded by R^{d−2}||t||², hence E_term/R² is also a valid coefficient multiplying ||t||². For the infinite remainder, |u(t)|<=U and |u(t)|<=(U/R)||t||, so |u|^5/[5(1−|u|)] <= U^5||t||²/[5 R²(1−U)]. After multiplication by the absolute algebraic-weight bounds and summation, denote the total absolute remainder majorant by E. This proves the rigorous lower coefficient

 d − C3 R − C4 R² − E/R² > 0.

All interval endpoints are outward fixed-point rational integers at scale 10^70. Exact checker computes the positive c lower bound by flooring to 10^-20. The basis and symmetric replay respectively give diagonal terms approximately .4999999998, .4999999998, combined cubic/quartic coefficient bounds .4761883841, .4648210411, and relative high-order bounds .0081367948, .0124708556. Positive remainder is rigorously certified with rational arithmetic, not these displays.

## Exact cone inclusion (for future global exhaustion)

Optional function algebraic_basin_include verifies inclusion of an entire rank/ratio branch cone product in one of the two exact-root-centered boxes. In the fixed coordinate gauge, each free coordinate is a prefix/suffix sum of seven nonnegative gaps divided by total span. The linear forms in each row of the exact rational L^-1 split into the x and y axis terms. Extrema of each ratio of a linear form and total positive span occur on the finite generating rays, by writing any normalized value as a convex mixture weighted by ray spans. Compute exact min/max separately and combine, subtracting rational center value with an uncertainty of r sum_j |(L^-1)_{ij}| for the certified offset between p* and the center. A successful interval containment within [-R,R] certifies every physical shape in that complete cone domain, even if x/y coordinates are correlated. The checker includes positive and negative exact controls.

A future global minimum proof may close a fully covered branch by either a strict rational lower above the verified actual upper or this exact local-basin membership. This packet does not itself count any original chart branch closed at the algebraic optimum.

Replay: python3 check.py [packet.json]. The exact root existence remains the previously certified Krawczyk dependency. All new interval coefficient and cone tests use pure standard library.
