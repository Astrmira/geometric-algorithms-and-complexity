# Axis localization near a vanishing chord with unequal reciprocal motions

This is a complementary regime to the fixed-R concave tangent windows: very small nonzero motions can have broad tangent-only windows, yet their *relative magnitude* can nearly determine the principal axis.

For normalized positive motions a,b, write the physical local angle as β∈(0,1/2), t=tan(πβ). The exact inverse gives

 t−1/t = cot(πb)−cot(πa).

Suppose a>b. Since sin z≤z for z>0 and d cot z/dz=−csc²z,

 cot(πb)−cot(πa)
 =∫_(πb)^(πa) csc²z dz
 ≥ (1/b−1/a)/π >0.

Hence t>t−1/t, and 1/2−β = atan(1/t)/π ≤1/(πt) < ab/(a−b).
For any rational k>1 with a≥k b, this gives

    β > 1/2−(k/(k−1)) b.

Reflecting by t→1/t, equivalently interchanging a,b, proves that b≥k a implies

    β < (k/(k−1)) a.

Now if r≤R for a rational R>1, the earlier endpoint tangent at 0 for the concave angular function implies β≥κa and 1/2−β≥κb, where κ=R/(R−1). Combining, conditional on a≥k b, a shared principal axis α for positive quadrant with midpoint x is confined to

    [x+κb−1/2, x+(k/(k−1))b−1/2] mod 1.

Conditional on b≥k a it is confined to

    [x−(k/(k−1))a, x−κa] mod 1.

Reflection gives the two corresponding negative-quadrant windows. In particular width is at most (k/(k−1)−κ)min(a,b), which vanishes uniformly for small motions with fixed ratio separation k>1. If k>R the interval is empty, another exact contradiction of the reciprocal ratio bound. When a=b=0 no ratio division is allowed; keep the zero-sign alternative separately.

Each window comes with only the chosen motion sign and one positive linear ratio antecedent. Combining it with tangent windows and actual crossing semicircles by the earlier one-/two-/three-window modulo-1 obstructions gives exact finite rational prefix covers. This does not require computing transcendental values of the motion magnitudes in the verifier: all chart quantities are existing linear angle variables. Rational k may be chosen adaptively by a heuristic, but the necessary-window theorem is universal and its premises appear in the exact branch cover.

The new bound complements, rather than replaces, concave tangent windows for large/balanced motions. Actual rational slope and scale controls below verify all selected ratio windows with outward rational atan intervals.
