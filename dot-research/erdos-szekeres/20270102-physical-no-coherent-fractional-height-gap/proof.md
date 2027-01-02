# True no-coherent stock with fractional usage six and F0 height five

The lower bound Q(A,h)>=height(F_0(A)) cannot by itself settle the fractional Q budget: even a strict general-position zero-sum score stock in the no-coherent class may have fractional minimum actual K-bucket usage strictly greater than that height.

Take the twelve score triples (labels 0..11):
  (-243600, 31700, 211900)
  (-183600, -8299, 191899)
  (-163600, 11704, 151896)
  (-83600, -48291, 131891)
  (-63600, 91716, -28116)
  (-43600, 51725, -8125)
  (-300, -28264, 28564)
  (116400, -68251, -48149)
  (136400, 111764, -248164)
  (156400, 131781, -288181)
  (176400, 151800, -328200)
  (196400, -428179, 231779)

They sum to zero and all three coordinate orders are injective. Every one of the 220 planar three-point determinants is nonzero; the minimum absolute determinant is 40000. The normalized rank stock is
  ((0,6,10),(1,4,9),(2,5,8),(3,2,7),(4,8,4),(5,7,5),
   (6,3,6),(7,1,3),(8,9,2),(9,10,1),(10,11,0),(11,0,11)).
It avoids (12,12) and (312,231), so there is no coherent rainbow. Its longest strictly decreasing c subsequence along increasing a has length 5 (exact ending-rank word 1,2,2,3,1,2,3,4,1,1,1,5).

In the exact genuine role1/role2 bank enumeration, the compatible bucket rectangles, as pairs of lower-a and upper-c ranks [A,C], are
  (11,11),(0,11),(6,11),(5,11),(11,5),(0,5),(11,3),(0,3),
  (11,1),(0,1),(6,1),(5,1).
Use nonnegative weights w=1 on labels 0,1,3,4,5,7,11 and zero on all other labels. The weighted ordinary0 chain heights in those twelve actual eligibility rectangles are respectively
  1,2,1,1,1,1,1,1,1,1,1,1.
Thus the exact dual fractional usage lower bound sum w−sum(H_w−1)_+ is 7−1=6. This is a literal feasible dual vector (set z_b=(H_w−1)_+), not a numerical LP output.

An integral chain cover of usage six is obtained by assigning labels to the following zero-based bucket indices:
  0: {11}
  1: {0,4,8,9,10}
  2: {7}
  3: {5}
  5: {1,2}
  7: {3,6}.
Each set is eligible and strictly ordinary0-increasing, all roots are covered exactly once, and no color repeats. It proves fractional optimum=integer optimum=6. The desired Q(A,h) budget is not contradicted: all gap interface pressures computed from the exact previous formula are 12, 13, 13, 13, 9, 9, 10, 11, 10, 10, 9, 9, 12, in gap order; each exceeds or equals 6. The stock is not a counterexample to the co-point count. This only rules out replacing the full palette usage target by F0 height, including in the fractional relaxation.

The native literal verifier independently reconstructs all rank banks and the weighted DP, checks all geometry and avoidance conditions, validates the six actual colors, and obtains the exact lower/upper equality.
