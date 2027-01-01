# Actual class4/order123 explicit polynomial exclusion box at G39.8

In the same normalized physical coordinate chart as the independently verified class-4 algebraic local minimizer, every admissible actual stock in the closed coordinate cube of radius 10^-4 around the rational center vector in packet.json has strict contrast greater than 39.8. The statement concerns this explicit cube, not the entire projection chart or global eight-point problem.

As in the earlier local algebraic proof, for each active crossing quartet q let A_q=|U_q| and B_q=|V_q| be the signed positive rank-four determinant magnitudes using the sign from this physical orientation class. The active low and high sets are the four quartets each listed there. Every admissible stock in this chart must straddle all crossing walls strictly, so if its contrast g≤G=199/5, then for each pair h in H and l in L we necessarily have A_h/B_h≤G² A_l/B_l, equivalently A_h B_l−G² B_h A_l≤0. Thus any nonnegative linear combination of those sixteen inequalities must also be nonpositive.

The packet contains sixteen strictly positive integer weights. Define the polynomial

Q=Σ w_hl(25 A_h B_l−199² B_h A_l).

The weights were selected near the local root's multiplier solution, but their method of discovery is immaterial to validity. This is one actual polynomial in the twelve physical coordinates. To check it on the stated cube, use D=10^17 and represent each physical coordinate as (c_i+u_i)/D, with the fixed integer centers c_i and independent |u_i|≤D·10^-4. For determinant minors of degree at most four, multiply by D⁴ and expand each term by the binomial rule; all shifted coefficients are integers. Form the weighted degree-eight polynomial in u with common factor D⁸.

The exact expanded polynomial has 21,495 nonzero monomials. Its constant coefficient is strictly positive. A nonconstant monomial with every variable exponent even and positive coefficient has nonnegative contribution throughout the cube. Every remaining term has contribution bounded below by minus its absolute coefficient times (D·10^-4) to its degree. Summing these exact rational upper bounds on negative contributions gives a strict fraction less than the constant term: the exact ratio has numerical display 0.8236665535695852. Hence Q>0 everywhere in the physical cube. This contradicts the necessary nonpositive weighted sum if g≤39.8. The proof does not assume Hessian positive definiteness, approximate coefficients, or local convergence of an optimizer.

The exact standard-library checker regenerates the sixteen signed determinant products from the original physical T2300 reference stock, performs the integer shifted expansion and compares the rational negative-term bound strictly with the constant term. Native replay matched. This cube (radius 10^-4) is a potentially useful explicit exclusion neighborhood in future localization of the remaining G39.8 rank branches.
