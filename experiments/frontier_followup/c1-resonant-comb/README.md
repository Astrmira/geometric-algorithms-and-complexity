# C1: resonant binary combs attain the full *pointwise* logarithm

The simultaneous subtree-halfspace lemma in [deep lex](../c1-deep-lex/README.md) really needs a separation from angular degeneracy. Neither general position nor arbitrarily large prescribed gaps in successive radii replace it. Here is a constructive escape. Only variable-radius balls are asserted.

Fix A₀≥2. For each sufficiently large N and integer 1≤b≤N^α for any fixed α<1, write m=floor(N/b). Fix any K≥2 (even depending on N) and any aperture η>0. There are N rational sites p₁,…,p_N inside the unit ball, no four coplanar or five cospherical, in an η-cone around the positive x-axis with

    ||p_i|| > K ||p_{i+1}||.

Use the binary comb peeling off p₁ then p₂ and so on; every suffix is a subtree. There is a family of **genuine open 3D ball traces, each simultaneously a halfspace intersected with a suffix**, satisfying

    τ_r ≥ c m min{1,(ln m)/ceil(r/b)},       1 ≤ r ≤ b floor((ln m)^A₀).

Thus for every prescribed integer polynomial threshold r₀∈[N^a,N^α], 0<a<α<1, choose b=ceil(r₀/ln N), with an arbitrarily small enlargement of α if necessary. The **same** family gives Ω((N/r) ln N) throughout [r₀,b floor((ln m)^A₀)]. With b=1 this holds at r≈ln N already. At each fixed threshold this logarithmic factor is of optimal order by VC theory. The claim is not simultaneous over all polynomial thresholds. In particular it does not refute an integrated bound. Rather, it shows a precise costly step where arbitrary-angle placement can defeat the proof.

## The two tests use the very same sites

Use the m-label thinned table of [117](../../../notes/117_shared_polylog_thresholds.md) including the initial copy digit of [108 §6](../../../notes/108_interval_switches.md). Its unused positions, if any, can be outside all tests. Write x=C^(−4H_h), Y=T(v(h)), t=T(target), u=C^(−4H_a)/16 and B=2u/(1+u²) as in [108 §5](../../../notes/108_interval_switches.md) with mixing digits as in 117. Replace each retained address by b sites with X=f x, where f=(4K')^j, j=0,…,b−1 and K' an integer >K. All factors are chosen before taking C sufficiently large. For each query, on all sites the intended trace is precisely

    (X/B)² − 2X/B + (Y−t)² < 0.                       (1)

Indeed for h≤a we have X/B≥8. For h>a the distinct integer exponents give X/B→0; if the outputs agree then (1) holds. Otherwise the square of their difference has leading exponent 6·3^c B_j at the first unequal ordinary digit j (c the smaller digit), or 2B_j at a mixing digit. This is strictly different from 4(H_h−H_a) by the digit comparisons in 108 and 117. Consequently (Y−t)²/(X/B) goes to zero or infinity, with exactly the original signs. Finite clone factors do not affect the exponent. All choices are finite and simultaneous. Equally importantly, (1) has the exact alternative form **on this table**

    X < B   AND   Y²−2tY+t² < 2X/B.                    (2)

Take C so large that all ratios of successive decreasing X exceed 3K. Put any leftover slots (including the <b final remainder) before the whole table, with their X larger than every B and gap ratios >3K; choose bounded Y for them. Both tests reject those positions.

Now put p=(X,δY,δ²Y²) for sufficiently small rational δ>0. Then (2) is exactly a suffix in decreasing X and an affine halfspace. On the other hand the ball test

    ||p||² − 2B p_x − 2tB² p_y/δ + B² p_z/δ² + B²t² < 0

is B² times the left side of (1), plus δ²Y²+δ⁴Y⁴. All nonempty tests have positive squared radius by completion of the square. Every sign persists for small enough δ, as do the radius gaps and cone requirement. A common positive rational scaling puts all sites inside the unit ball, transforming balls and halfspaces accordingly. Strict inequalities permit generic rational perturbations avoiding the finitely many coplanarity and cosphericity determinants, with the same traces. The first included leaf at the least common ancestor is a singleton exit and the rest is a halfspace trace on the heavy child.

Each originally heavy trace at ceil(r/b) contains ≥r actual sites. Any hitting set projects to a hitting set on the original labels, so 117 gives the bound. At the prescribed r₀ the ratio r₀/b is asymptotic to ln N and ln m≥(1−α+o(1)) ln N, proving the displayed consequence.

## What the geometry says

No complicated branching is necessary for an expensive suffix halfspace. The radial cutoff drops the large-X vetoes and a tiny transverse signal carries a quadratic distance comparison at every subsequent scale. All directions can be almost parallel. Choosing the angular data **after** fixing the gaps is the reverse of generic lexicographic placement; the separation constant in the latter is not uniform as δ shrinks. A new possible test class is to replace the two transverse coordinates (Y,Y²) before squeezing by arbitrary (Y,Z): one can implement any finite strict roster of tests

    X² − 2B X + aY + dZ + e < 0

by the same argument. If additionally the roster has strict equivalence to X<B and −2B X+aY+dZ+e<0, the suffix mechanism remains available. No such equivalence is automatic; for example at X=B/2 and aY+dZ+e=7B²/8 only the latter test accepts. The polynomial transverse profile in the exhibited hard table is not suggested as a solution to the free all-scale question.
