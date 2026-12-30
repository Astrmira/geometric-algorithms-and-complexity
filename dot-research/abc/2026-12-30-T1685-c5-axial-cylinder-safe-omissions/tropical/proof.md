
# Exact tropical determinants for multi-scale mixed-radix cylinder stocks

This is a finite, rational leading-sign classifier for a physical stock. The negative search summarized here does not exclude all such stocks, and is not a resolution of H(16,3). It is additional evidence separating the competing-scale family from the dominant-axis theorem.

Fix radices m_p≥2 and cumulative place values M_0=1, M_{p+1}=m_p M_p. Pick arbitrary distinct addresses and assign them in arbitrary order to axial indices i=0,...,n−1. Let d_{ip} be their digits, m=max m_p, Q=10000, β_i=α_i/Q∈[1,2), and
\[
 t_i=\sum_p d_{ip}D^{1-2M_p},\quad w_i=\beta_iD^{-4(i+1)},\quad
 x_i=\frac{2w_i}{1+w_i^2},\quad
 P_i=\left(x_i,\frac{1-t_i^2}{1+t_i^2},\frac{2t_i}{1+t_i^2}\right).
\]
All are literal rational coordinates for positive integral D. For any ordered pair (i,j), put μ_{ij}=M_p and c_{ij}=d_{jp}−d_{ip} at their first differing digit p. A sorted triple J=(i,j,k) has leading Vandermonde coefficient V_J=c_{ij}c_{ik}c_{jk}, cost C_J=μ_{ij}+μ_{ik}+μ_{jk}, and exponent 3−2C_J.

As in the dominant-axis theorem, positive row scaling by 1+t² and a positive determinant column transform gives affine determinants with columns (1,t,t²,X=x(1+t²)), and lift determinants with columns (1,t,t²,X,Y=x²(1+t²)). For the affine determinant on sorted four labels, select rows i at zero-based position p attaining the minimum cost 2i+C_{F\i}. Sum their coefficient (−1)^{p+3} α_i V_{F\i} exactly as integers. If this is nonzero, its sign is the affine determinant's leading sign. Indeed the common leading factor is (2/Q)D^{−1−2 cost}.

For the lift determinant on sorted five labels, expand on rows i<j at positions p<q. The minor is (1+t_i²)(1+t_j²)x_i x_j(x_j−x_i), whose leading term is −8β_i²β_j D^{−8(i+1)−4(j+1)}. Select pairs minimizing 4i+2j+C_{F\{i,j}} and sum (−1)^{p+q} α_i² α_j V_{F\{i,j}} exactly. The sign is determined if this integer sum is nonzero, with common factor (8/Q³)D^{−9−2 cost}. Reject any stock with a zero minimal sum; the algorithm never assigns a determinant sign in that case. This does not imply all possible rational parameters are general position.

## A finite scale guarantee, not merely a formal asymptotic

Take D=10000 m³ Q². For D≥100m, |t_i|≤2m/D. Each pair difference has relative error at most 2m/D² with respect to its leading nonzero term: the remaining geometric series starts at least two exponents later. The triple Vandermonde relative error is at most 10m/D² by multiplying the three factors (all relative errors are less than .1). For x_i the relative error to 2β_iD^{−4(i+1)} is at most 4D^{−8}; for q_i=1+t_i² the relative error to 1 is at most 4m²/D². In a sorted pair i<j, x_j−x_i differs relatively from −2β_iD^{−4(i+1)} by at most 4D^{−8}+2D^{−4}. Hence the complete affine and lifted expansion terms have relative error to their individual leading terms at most 1000 m²/D² (multiplying at most six factors, each small; the larger constant leaves ample margin).

Divide out the common factors 2D^{−1−2 minCost} or 8D^{−9−2 minCost} before comparison. The normalized magnitudes of all leading coefficients are at most 2m³ and 8m³ respectively. There are at most four and ten terms. Every nonminimal cost is at least one larger, so contributes an additional factor ≤D^{−2}. By the triangle inequality the total error from replacing all minimal terms by their leading coefficients and discarding nonminimal terms is at most 100000 m^5/D², since 1000 m²/D²≤.1 and the nonminimal factors have magnitude at most 1.1 times their leading terms. A nonzero exact minimal sum has absolute value at least 1/Q for affine or 1/Q³ for lift. The stated D ensures the error is less than 1/(2Q³). All classifier signs therefore hold for this finite D, with every four affine and every five lifted determinant nonzero for an accepted stock.

The actual sphere power sign for a four-contact F and outsider i is the product of the affine sign and the lifted sign reordered to (F,i). The complete all-contact argument of the dominant-axis proof then gives the full actual trace catalogue for size two or three, not just designated carry paths.

## Finite controls and scope

The replay compares the leading classifier with independent literal BigInt Bareiss determinants of cleared rational coordinates on a 9-point arbitrary digit order and a 16-point best sampled order (1946 affine and 4494 lifted exact determinant checks). For the latter stock, all 183 three-traces and 99 two-traces are determined, and there remain 100 safe five-sets. The 1040 sampled accepted configurations across thirteen different radix patterns and arbitrary address permutations are all exact physical by the scale guarantee, and none has fewer than 100 safe five-sets. The finite negative search is not a proof of a universal restriction. Unlike the dominant-axis theorem, the angular and axial scale exponents here compete, and that theorem's interval classification is not applied.

The original mixed-radix path inventory is only a subset of actual ball traces. In particular the original rational cylinder catalogues from 3×3,3×4,4×4,4×5,5×4 small stocks have more traces than the designated ones and can have smaller omission. Those catalogues are not needed for this leading-sign classifier.
