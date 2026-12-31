# Shared-chord split 7/1: real common-radius obstruction to taking four safely on the larger side

**Exact example, not a general no-safe-five stock.** There is a rational planar stock with ten labels and a fixed positive-definite affine-quadratic branch q_A=(3/8)x²+y² and negative-definite branch q_B=−(203/50)x²−y², for which the chord joining labels 0,1 is a strict exact pair in both branches and splits the remaining labels 7/1. Every one of the 35 four-subsets of the seven-label side contains an exact triple of the full ten-label stock in one of the two branches. The entire ten-label stock nevertheless has 11 safe fives, all containing label9 on the one-label side and an endpoint of the shared chord. Therefore the earlier general shared-chord 5/3 and6/2 proof (taking a noncap triple among at least five labels on the larger side and two on the smaller side) cannot be extended to a 7/1 split simply by claiming the larger side admits a safe four. The counterexample also exists as a genuine finite nonumbilic spatial graph with all ordinary balls having exactly radius1.

## 1. Exact planar geometry and branch traces

Use the integer coordinates in certificate.json divided by100; labels 0=(-1,0),1=(1,0), upper labels2..8, lower label9. Both endpoints are unique x extrema, all planar three-minors are nonzero. For either form q, define t_p=(q(p)−q(1,0))/y_p for each non-endpoint label. As proved in T10450 (extremal-chord theorem) (the pair criterion uses only affine interpolation, independent of definiteness), a strict pair e exists iff max lower t < min upper t. The inequalities hold strictly in each of q_A and q_B. Each of the 45 pair masks and120 triple masks in both branches is tested independently by signed positive-dependence circuits and by enumeration of affine arrangement vertices. These two methods give identical sets of feasible traces.

The positive branch contains24 exact triples, the negative branch20, their union33. Of these, 17 distinct triples lie entirely in the seven-label upper side. All35 upper four-sets contain one of the 17 triples on the FULL stock (not merely on an upper-only restriction). Among all252 five-sets exactly11 contain no triple; each includes the singleton lower label9 and at least one of 0,1. The verifier computes this list directly, and records all strict affine witnesses for every pair or triple trace in both branches, 79 witnesses in all.

## 2. Exact finite rational realization with one common radius

Let the principal curvatures at the origin be K1=1549/737,K2=787/737, both strictly >1. For (x_i,y_i) in the rational planar stock, take the explicit paraboloid samples
  p_i(h)=(h x_i/2,h y_i,h² f_i),
  f_i=[K1 (x_i/2)²+K2 y_i²]/2.
At normal sign −1 the physical limiting quadratic is (1524/737) q_A, and at sign +1 it is (50/737) q_B. This verifies exact compatibility with physical positive sum rather than treating arbitrary forms as physical. The verifier uses these scaled forms directly.

For each stored strict witness with limiting power Q_sigma(p)+ell_x x+ell_y y+gamma, put
  a_x=−ell_x/(2 s_x), a_y=−ell_y/(2 s_y), s_x=1/2,s_y=1,
  delta=(gamma−a_x²−a_y²)/2,
  c=(h a_x,h a_y,sigma(1+h² delta)).
The exact ordinary radius1 power divided by h² is then
  Q_sigma(p)+ell_x x+ell_y y+gamma+h²(f_i−sigma delta)².
Thus if h² max_i(f_i−sigma delta)² is less than half the strict witness margin, every sign is preserved. The same single h=10^-11 works for all79 recorded pair/triple witnesses; the verifier re-evaluates EVERY actual physical center and all10 sample powers in exact rational arithmetic. In particular both shared-chord pair balls and genuine17 upper-side cap triples are realized in one physical radius1 stock. It also verifies no four physical sites coplanar and no five cospherical.

Conversely every actual radius1 pair/triple trace belongs to its respective limiting branch, by the finite all-center affine-circuit stability argument previously verified in T10370 (exact physical control) and the rank-one companion. For transparency the same implemented constants are:
B=1+max(s_x|x|+s_y|y|+|f|), M=1+max(s_x² x²+s_y² y²+f²+4|f|). For an exact nonaffine pair/triple, one positive four-row affine circuit bounds gamma and both ell by C M via the normalized minimum circuit coefficient and three-row inverse cofactors. For actual center c this gives ||c_tan||≤2 h C M (our s_x=1/2, s_y=1); set N=B+2CM. With h≤1/B and hN<1/2, | |c_z|−1|≤hN. Height perturbation from the chosen limiting normal branch sigma is bounded by h²Fmax²+2hNFmax. The product of this bound with the computed maximum planar cofactor-sum Dmax is below half dmin, the minimum absolute sample four-minor of either limiting branch. All augmented signs agree, including height-selector minors. Signed strict feasibility therefore gives the claimed inclusion; weak-inside closed-ball trace signs are made strict in the height+affine test by a tiny constant subtraction, not by changing the actual radius. Affine separable cases automatically belong to both limiting branch families. These bounds are exact rational for the chosen h. The checker handles all45 pair and120 triple masks, of which 34 and110 are nonaffine.

Hence the physical strict and closed radius1 pair/triple trace families coincide with their indicated limiting unions, and the exact safe-five list is the same for the real physical stock. In particular every candidate safe five omitting both chord endpoints is impossible, since it contains at least four labels from the seven-label side; every such four already contains an actual radius1 cap triple. This is a rigorously scoped obstruction to the 7/1 proof strategy, not to the safe-five proposition itself. The general PD+ND problem and free H(16,3) remain open.
