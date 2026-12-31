# A genuine obstruction to bounded-interval rounding on even a fixed smooth curve

This is not a lower bound on the integer degree or on its approximation factor; it rules out a specific tempting rounding shortcut.

Let 0<t≤a for a small fixed a>0, set f(t)=exp(−1/t²) sin(1/t), and set f(0)=0. This is C∞ with all derivatives at 0 zero. On [0,a], define the unit direction

    u(t) = (sqrt(1−t²−f(t)²), t, f(t)).

For sufficiently small a this is well-defined, C∞, and regular because its second coordinate derivative is identically 1. It can be reparameterized by arclength to a fixed smooth unit-speed curve with finite length and bounded curvature (the compact interval has speed bounded below and smooth bounded derivatives). Write U=u_x>0. The actual finite stock contains source 0 and the two sites obtained by inversion from

    w_+ = (1,0,1),     w_− = (1,0,−1).

For each t consider the actual physical query

    q(t)=u(t)/(2U(t)).

Thus the strict acceptance threshold is h=U, and the two inverted support scores are U+f and U−f. For f>0 only w_+ accepts, for f<0 only w_− accepts, and for f=0 neither accepts. Their inverted norms squared are 2. The accepting target makes this physical query truly λ-bad precisely when

    δ*2 −4h(U+|f|)+4h² = 2δ−4U|f| <0,

with δ=1−λ^-2. This is the exact physical squared-distance inequality, not merely a preference between two scores.

The function f has infinitely many alternating nonzero sign peaks approaching 0. For any integer N, choose N consecutive such peaks lying in (0,a], with alternating signs; their finite positive values U(t)|f(t)| have a positive minimum. Take δ∈(0,1) strictly smaller than twice that minimum. The corresponding N actual queries are all truly bad, with alternating singleton acceptance traces. Continuity also provides open parameter neighborhoods with each strict singleton trace and separates them by opposite-trace neighborhoods. Therefore no bound independent of δ can treat each physical site's true bad-query acceptance parameters as one interval, a bounded number of intervals, or bound the raw support alternation by a fixed constant per pair on every fixed C∞ regular curve.

This is a real physical stock and a fixed curve; δ is the varying approximation scale. It does NOT show any logarithmic degree lower: the entire stock has only two nonzero sites, and degree two covers all these alternating bad queries. In fact the planar/3D strong halfspace-net mechanisms handle this example. It shows why a naive extension of the planar cyclic-interval rounding to a parameter line, or a claimed uniform constant crossing number of two score curves for arbitrary C²/C∞ direction charts, would be invalid. The log-free fractional clique theorem avoids this issue by using pairwise physical failure and signed projection-angle drift rather than raw temporal alternation.
