# A4: robust affine-test realization as actual shared-site R3 covering

This construction underlies the rational 18-, 32- and 21-site fixed-K3 examples. It is about ordinary finite geometric covering, not a recognition or hardness result.

## Theorem
Let P_i=(X_i,Y_i,Z_i) be distinct rational points satisfying X_i>0. Let finitely many distinct tests have form a_rX+b_rY+d_rZ>1, with q_r=(b_r,d_r)≠0. Assume all test signs on P_i strict. Write C_r for omitted indices. Suppose:
1. Every two core indices (repeats allowed) are jointly omitted by at least one test.
2. Some triple of core indices hits every test.
3. For every test r and every core i, there exists a test s with i∈C_s and 2q_r·q_s<|q_r|².
4. Nonnegative core weights x_i have sum W and each test receives weight ≥1 from its included core indices.

Then for sufficiently large rational T and, after T fixed, sufficiently large rational c, the physical stock of all core sites U_i and all outer sites V_r,
B_i=(T X_i,Y_i/c,Z_i/c)/(1+T X_i), U_i=B_i/|B_i|²,
V_r=((1+a_r/T)/2,c b_r/2,c d_r/2),
is actual, finite, distinct, nonzero, rational, and has strict geometric integer cover optimum exactly 3 and fractional optimum at most W. The strict coverage predicate is 2u·t>|u|². (Unspecified outer-outer ties do not matter; the theorem does not claim they all vanish.)

If also nonnegative weights y_r on the tests satisfy ∑_{r: i∉C_r} y_r≤1 for every core i, and
∑_{s:2q_r·q_s≥|q_r|²} y_s≤1 for every test r,
then the actual fractional optimum is ≥∑_r y_r. In particular if that sum is W the exact optimum is W.

## Proof
The map P→B is injective since B_x=TX/(1+TX) determines X>0, then B_y,B_z determine Y,Z. Inversion B→U is injective and nonzero. For T large, the limiting core positions as c→∞ all lie in a small neighborhood of (1,0,0), which has the strict core-mutual-coverage property by continuity of 2u·t−|u|² and its positive value at u=t=(1,0,0). Fix such T. For c large, core sites still mutually cover. The outer sites have norm tending to infinity, since q_r≠0; hence for each bounded core target U_i, 2V_r·U_i≤2|V_r||U_i|<|V_r|² for all large c. Distinct tests yield distinct V_r by the invertible affine coordinate transformation, and outer sites cannot coincide with the bounded core sites.

Candidate U_i covers V_r iff 2B_i·V_r>1, because U_i=B_i/|B_i|². Exact substitution gives
2B_i·V_r−1=(a_r X_i+b_rY_i+d_rZ_i−1)/(1+TX_i).
Thus core-to-witness coverage is literally the intended affine trace.

Two core candidates fail a witness by condition 1; two outer candidates fail every core; mixed pair (U_i,V_r) fails V_s selected by condition 3. Indeed its omitted i condition says U_i fails V_s; the outer score is
2V_r·V_s−|V_r|²
= c²(2q_r·q_s−|q_r|²)/4 + [(2(1+a_r/T)(1+a_s/T)−(1+a_r/T)²)/4],
strict negative for all sufficiently large c. Finitely many pairs allow one common c. Condition 2 gives a physical triple covering every witness and every core. This proves K=3.

The core primal weights cover all witness targets by assumption; they cover all core targets with total W≥1 (any test has received at least 1). All outer candidate weights zero. Hence LP≤W. The dual weights live only on actual witness targets, zero on core. A core column has sum ≤1 by its exact affine mask. Every eventually covering outer-outer pair is in the weak limit mask defined by 2q_r·q_s≥|q_r|², since strict negative leading coefficient forbids it for all sufficiently large c. The weak all-ties-included bound therefore implies every actual outer column has sum ≤1. This proves dual feasibility and the lower bound. All conditions on c are finitely many strict inequalities/eventual sign requirements and can be met simultaneously by an integer; same for T.

## Nature of the hypotheses
The third condition is essential: an abstract family of separating halfspaces and a small fractional solution do not by themselves ensure the intended actual cover number, because actual witness sites become candidates. A linear coordinate frame and a positive definite change of the two tangent coordinates can repair this obstruction in specific banks, but no all-instances repair is asserted. The weak-mask dual condition is sufficient, not necessary; at a fixed rational c one can directly check a smaller actual mask. The separate 21-site rational example provides literal independent replay, as do the older 18- and 32-site banks. No non-geometric target/candidate duplication, arbitrary set system claim, or hidden sites are used.
