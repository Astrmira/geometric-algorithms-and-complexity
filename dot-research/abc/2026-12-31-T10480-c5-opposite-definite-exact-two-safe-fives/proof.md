# PD+ND exact near-extremal ten-point physical stock: only two safe fives

**Exact theorem (existential upper limit on the possible universal guarantee).** There is a rational general-position ten-point planar stock tested by the two fixed opposite definite forms q_A=82x²+y² and q_B=−(713/50)x²−y² with arbitrary free affine parts, having exactly two safe five-sets:
  (0,1,3,6,8), (2,4,5,7,9).
They are complementary; every other one of the 252 five-subsets contains an exact cap triple of the full stock. The same trace family is realized by actual ordinary radius1 balls on a finite rational paraboloid sample with two same-sign supercritical principal curvatures. Thus any universal lower bound on the number of safe fives in this mixed PD+ND regime can be at most two. This does not prove that every such sample has at least one or two, nor exclude a sample with zero.

## Exact planar control

Use the ten coordinates Praw/100 from certificate.json. Both branch four-minors and all planar three-minors are nonzero. There are 26 positive-branch and21 negative-branch exact triples, 34 distinct union; exact pair counts20 and13, with 9 common pairs, listed in the certificate. The indicated labels (0,1) are NOT presumed a shared chord; this example is distinct from the earlier shared-chord controls. Independent signed-minor positive dependence and affine arrangement vertex methods agree on the feasibility of all45 pairs and120 triples in each branch. The verifier tests all252 five masks exactly and obtains the two listed disjoint safe fives. For every positive or negative branch feasible pair/triple it records an explicit rational affine witness, 80 total.

## Exact common-radius physical stock

Take scales s_x=10,s_y=1 and curvatures K1=30364/28225,K2=1729/1129 (both >1, with K1<K2; swapping axes if required is harmless). Samples are
  p_i(h)=(h s_x x_i,h y_i,h² f_i),
  f_i=[K1(s_x x_i)²+K2 y_i²]/2.
Physical normal −1 limiting form is (2858/1129) q_A, while normal +1 limiting form is (600/1129) q_B, verified in the exact program. Both represent ordinary ball powers of radius1 at that same surface and satisfy the positive-sum constraint in physical tangent coordinates.

Apply the exact finite all-center inclusion and explicit realization proof of T10475 (split71-proof.md), Section2. The scales here obey 1/(2s_x)+1/(2s_y)=11/20<2, so the same ||c_tan||≤2hCM bound is valid. The verifier chooses h=10^-13, handles 36 nonaffine pairs and107 nonaffine triples, and independently checks all relevant real spatial GP minors, exact rational cylinder-of-centers bounds and actual strict witness powers. All80 exact fixed-R centers preserve their requested signs. Explicitly the normalized power difference from a chosen leading affine quadratic witness is h²(f_i−sigma delta)² as proved in the companion. Conversely uniform determinant sign stability across every nonaffine exact pair/triple includes every actual radius1 strict or closed trace in an appropriate limiting branch, while affine-separable cases are automatic. Therefore the actual physical trace union is precisely the verified limiting union. Both enumerated safe fives are truly safe at this finite common radius, not just in a limit, and all other five masks have actual ball witnesses.

## Scope

An exact existence result with two safe fives, no universal lower guarantee, no global H(16,3) conclusion. The complement symmetry of these two safe sets is particular to the example: in the 7/1 shared-chord control every safe five contains the same label9, so a universal complementary-safe-pair assertion is false.
