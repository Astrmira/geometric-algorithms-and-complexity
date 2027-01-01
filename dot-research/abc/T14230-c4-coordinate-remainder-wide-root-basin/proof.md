# Coordinate-distributed higher-order remainder: enlarged exact algebraic minimum basin in C4 chart123

The exact algebraic root and positive normalized root weights w* are the same independently certified Krawczyk root as the earlier strict local basin. This addendum retains the exact local objective F*(p), exact stationarity F*'(p*)=0, and F*(p*)=2 log(g_local). It increases the rigorous local-domain radii, using a stronger treatment of all higher-degree Taylor terms. It does not prove that all global minimizers lie in these neighborhoods.

## Strengthened explicit result
With the same rational invertible matrices L, write p=p*+Lt. On the box with radius |t_j|<=R:
* basis R=13/1000: F*(p)-F*(p*) >= c ||t||², c >=12516096485857812103/100000000000000000000;
* symmetric R=11/1000: same, c >=3407070479970766837/50000000000000000000.

Thus every physically admissible shape in either explicit exact-root-centered box has contrast g(p) >= g_local exp(c||t||²/2). The previous radii 31/10000 and 13/5000 are surpassed by approximately 4.19x and 4.23x in these preconditioned coordinates. Exact root inclusion of an entire physical gap-cone product is as in the prior basin packet (independent extrema of each row of L^-1 after span normalization, plus exact root-box uncertainty). The root-center file here is byte-identical to the original Krawczyk root-center.

## Stronger majorant lemma
For |t_i|<=R and a homogeneous monomial of degree d>=2 with factor positions i_1,...,i_d, repeated positions allowed,
  |t_{i_1}...t_{i_d}| <= R^{d-2} * (1/d) sum_{k=1}^d t_{i_k}².
Indeed, select any two factor positions, bound every other factor by R, and use |ab| <= (a²+b²)/2. Average over the binomial(d,2) unordered choices. Thus for homogeneous polynomial H_d we may bound its absolute value by R^{d-2} sum_i C_{d,i} t_i², where
  C_{d,i} = (1/d) sum_m |coeff_m| count_i(m).
These are far sharper than putting the entire absolute coefficient sum on each coordinate.

As before, interval-expand each normalized determinant D(p*+Lt)/D(p*)=1+u with homogeneous u_j for j=1,...,4. All coefficients are enclosed outward at the certified root box. The combined log Taylor pieces H1,...,H4 are as in the prior basin proof (H1=0 exactly from the KKT equations).
For a given determinant term set
  a_d = R^d sum_{|m|=d} |coeff_m|,
  a_{d,i} = R^d sum_{|m|=d} |coeff_m| count_i(m),
  U = sum_d a_d.
The checker uses outward coefficient upper bounds and checks U<1. In u^k, the weighted coefficient count by coordinate i in total degree d is bounded by the degree-d coefficient of k a_i(z) a(z)^{k-1}, where a(z)=sum_d a_d z^d and a_i(z)=sum_d a_{d,i} z^d. This follows by marking one of the k factors and one occurrence of variable i; all signs have already been bounded absolutely. Dividing by k for the kth logarithm-series term and applying the monomial lemma, the contribution of discarded degree d>=5 from powers k=1,...,4 to the coordinate i quadratic adverse majorant is
  [z^d] (a_i(z) a(z)^{k-1}) / (d R²).
For the infinite tail k>=5, all nonzero degrees d>=k, so replacing 1/d by 1/k and summing at z=1 gives a bound
  (sum_d a_{d,i}) * U^4 / [5 (1-U) R²].
Multiply all these terms by the absolute algebraic signed weight for the determinant and sum. This produces the coordinate-specific E_i, an exact bound for the full discarded log tail by sum_i E_i t_i².

The combined H2 quadratic has coordinate diagonal-dominance lower bounds d_i, by the exact interval coefficients and 2|t_it_j|<=t_i²+t_j². Therefore
 F*(p)-F*(p*) >= sum_i [d_i - R C_{3,i} - R² C_{4,i} - E_i] t_i².
The checker proves each bracket exceeds the positive c displayed above with exact rational arithmetic; c is rounded downward to denominator 10^20. This uses the same stationarity and physical wall objective facts as the earlier basin and no stronger assumption on the stock.

## Replay
python3 check.py [packet.json] (standard library only). The exact earlier Krawczyk root-existence proof remains an explicit dependency. The exact cone membership function and its positive/negative controls are also included. This package is independent from the complete global rational G39.800049 lower: no enlarged basin was used in that earlier all-chart certificate.
