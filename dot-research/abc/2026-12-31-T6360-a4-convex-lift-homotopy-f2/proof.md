# A4: convex-lift homotopy and the exact two-label cap defect

## Scope
A new oriented-matroid / rank-topological route to the exact arbitrary-lift two-label cap count and its deficit from an all-lower-exposed lift with the same projected coordinates. It extends to an exact identity for cumulative shallow triple counts and for the Euler sums of all rank-pair domains. It does not assert a general F4 bound or a sharper unrestricted delta_down number.

Fix N labels with generic horizontal projections (distinct, no three collinear), and generic real target heights Z^1 (no four lifted coplanar). Choose initial heights Z^0 in the nonempty open cone of all-strictly-lower-exposed lifts of these projections. This cone contains the paraboloid lift and all sufficiently small generic perturbations: supporting tangent score margins at each distinct projection are positive. More generally the cone is convex since for two exposing height vectors one can interpolate each label's exposing gradient, keeping its linear strict outsider comparisons. Choose Z^0 generically so the straight interpolation Z(t)=(1−t)Z^0+tZ^1 has only separate four-label coplanarity events. This is possible: all projected triple areas nonzero, each coplanarity equation is a nonzero linear form on 4 height coordinates, and any two distinct 4-label equations have different supports, hence are not proportional. For a fixed generic final height vector, the set of starting vectors for which two interpolation event parameters coincide lies in a proper linear hyperplane. Avoid all such finitely many hyperplanes and initial coplanarities in the open exposing cone.

For each event there are two possibilities for the four projected labels: (i) a convex quadrilateral (2+2 circuit), or (ii) one projection lies strictly inside the triangle of the other three (1+3 circuit). Let l be the number of **other labels outside these four** lying strictly below their common graph plane at this event. Let A_l count the events of type 1+3 at level l. Then the following exact identities hold for the initial and final numbers V_r of triples having exactly r other labels strictly below:
    V_r^1 = V_r^0 − 2A_r + 2A_{r−1},              (1)
where nonexistent indices give zero. In particular
    sum_{r=0}^s V_r^1 = sum_{r=0}^s V_r^0 − 2A_s. (2)
Thus the cumulative one-sided low triple inventory is monotone nonincreasing from the convex lift to any arbitrary height lift along such a path, despite individual triple levels being able to increase. This exact defect form is not the same as saying all pair-depth inventories are monotone under one-site convexification (the earlier real 13-site counterexample disproves such a claim).

## 1. Event calculation (1)
At an isolated coplanarity event of four labels, only triple-determinants using all four labels change sign. Any other-label residual with a triple from the four remains strictly signed at the event (otherwise another four-label equation vanishes simultaneously). Exactly l outside labels are below each of the four corresponding triple planes in a small punctured neighborhood. What changes is whether the fourth label of that four-set is below its triple.

In a 2+2 circuit the affine dependence of the projected points, including their homogeneous 1-coordinates, has two positive and two negative coefficients. The lifted orientation determinant is the corresponding linear combination of their heights. For the triple missing a given label, the missing label's excess is that determinant divided by its nonzero coefficient (up to a common determinant orientation convention). Thus two triples have their omitted label above and two below on both sides of the event. Their V_l and V_{l+1} contributions remain unchanged.

In a 1+3 circuit, let p be the projected-interior label of triangle abc. Its unique projected barycentric representation has all three coefficients strictly positive. At the initial lift, strict lower exposure of p implies its height is strictly **below** the height interpolation of a,b,c at its projection. If it crosses that coplanarity wall on the straight height segment, the crossing direction is therefore only from below to above (the height difference is affine in t, with at most one zero). Before the event, the three triples containing p have the omitted outer label strictly above (equivalently sign test from the same affine dependence); abc has p below. After the event, abc has p above and the other three triples have their omitted outer label below. Hence V_l decreases by two and V_{l+1} increases by two. No other level changes. Summing every isolated event proves (1),(2), including levels near the top/bottom. These are exact signed orientation relations; no assumption about regular triangulation of higher levels is made.

## 2. Exact F2 deficit and clean bound
From the rank-domain Euler theorem (separate packet), for any such generic arbitrary-height configuration the actual isolated two-label containing-cap graph has exact size
    F2=1+(V0+V1+U1)/2,
where U1 counts equality-line infinite ends with exactly one other label strictly below. The U values depend only on horizontal projections, independent of lifts, because the sign as the gradient tends to infinity on a pair's equality line is governed by its horizontal linear projection coefficient; the generic projected triples guarantee this coefficient is nonzero for each outsider.

Apply (2) at s=1:
    F2(Z^1)=F2(Z^0)−A_1.
The all-exposed initial graph is the actual regular lower triangulation on all N projected sites (a two-label isolating trace with both endpoints exposed is equivalent to a supporting lower edge by the elementary endpoint-gradient interpolation). If H is the number of projected convex-hull vertices, Euler triangulation count yields F2(Z^0)=3N−H−3. Consequently
    F2(Z^1)=3N−H−3−A_1.                         (3)
In particular F2≤3N−6. At fixed projected configuration its exact deficit from the exposing lift is the number of upward interior circuit events with exactly one other lower label. By (3) this number is independent of the chosen generic exposing start, although the other level-specific event counts need not be. Indeed an arbitrary simultaneous/non-generic initial lift is not used here; the formula refers to a generic start as constructed.

For nongeneric stocks the bound F2≤3N−6 (N≥3) persists by strictifying a witness of every shallow pair and perturbing to generic projection/height positions, preserving all those pairs. Statement (3), which involves generic circuit events, is only claimed under its stated general-position conditions.

## 3. Higher rank Euler consequence
Let Q_k(Z)=sum_{i<j}χ(D_i^k∩D_j^k) for the same actual open inclusive-rank regions used in the Euler packet. Its exact closed form is
    Q_k=binom(k,2)+(k−1)(V_{k−1}+U_{k−1})/2−(k−3)V_{k−2}/2.
Since U is unchanged, (1) gives
    Q_k(Z^1)−Q_k(Z^0)
      =−(k−1)A_{k−1}+2(k−2)A_{k−2}−(k−3)A_{k−3}.         (4)
Consequently for every integer 2≤m<N,
    sum_{k=2}^m (m+1−k)[Q_k(Z^1)−Q_k(Z^0)]
      =−(m−1)A_{m−1}≤0.                                  (5)
This follows by collecting coefficients of each A_l; the interior coefficients telescope, only the top boundary survives. Equations (4),(5) concern Euler sums and do **not** imply the same monotonicity for actual F_k once pair components or holes occur. For k≤3 the pair holes vanish, so F_k≤Q_k, and F2=Q2. The exact difference formula identifies where the difficulty of higher shallow counts enters (additional same-pair components and holes), rather than assuming the arbitrary lift can simply be made convex without cost.

## 4. Independent exact homotopy replay
Twelve generic integer banks use both prior real hidden 13/14-site stocks and arbitrary-lift generated banks (8–18 labels). For each choose a real strict paraboloid start plus integer jitter after multiplying heights by a common scale 10^9; jitter magnitudes≤500000 retain every strict paraboloid exposing margin for the distinct integer projections. All initial/final orientations are evaluated exactly. Enumerate every four-point determinant whose sign differs and its exact rational event parameter. Reject any start with simultaneous events, regenerate jitter, and verify every event's circuit type by the signs of projected determinant coefficients. At each event evaluate every other label's actual score relative to the common triple plane, using exact interpolation numerators to count its level. The replay computes initial/final V vectors independently from every triple plane. Independently reconstructs initial/final two-label cap traces by every triple plane's below-mask and every subset of its tied three labels, and checks (1),(3). Strict triple inventory exhaustiveness is as proved in earlier actual cap packets. All coordinates and event parameters are actual rational data.

2,551 distinct coplanarity events, 445 true upward 1+3 and 2,106 convex-projection 2+2 events, 30,023 other-label event sign checks; total exact F2 deficits 47 across the banks, agreeing independently with each A1. The physical 13-site bank has F2 start 32, final 31, exactly one level-one upward event; the 14-site bank starts/final 36, no such event. Generic 12/18-site banks genuinely execute 13/11 level-one upward defect events, so the formula is not tested only on convex lifts. The cumulative V identity is checked at every level, with actual changing V profiles. This supplies the arithmetic proof controls for the exact orientation homotopy, not empirical evidence of universal F4.
