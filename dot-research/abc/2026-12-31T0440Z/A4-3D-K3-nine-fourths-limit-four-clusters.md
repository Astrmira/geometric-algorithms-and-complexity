# A4: a four-cluster rational R3 family, K3 gap tending to 9/4

## Theorem
For every integer m≥1, there is a literal stock of 10m distinct nonzero rational sites in R³, with source 0, all sites simultaneously candidates and targets, strict geometric coverage 2u·t>|u|², K=3 and exact unweighted fractional cover W=4m/(3m−1). Thus K/W=9/4−3/(4m), and the 3D fixed-K3 gap supremum is at least 9/4. Already m≥4 beats 2 strictly. Every actual coverage score is nonzero. This **refutes** the possible arbitrary-radius upper bound K≥3⇒W≥3/2, which holds only for the separately proved equal-radius sphere scope. It does not assert the exact supremum globally or improve the earlier all-K lower bound if that bound exceeds 9/4.

## 1. Four centers and cyclic directed pair tests
Use axial/tangent coordinates (X,y,z), H=10 and four centers
A=(H,0,0), B=(H,2,0), C=(H,0,2), D=(H−1,1/2,1/2).
For each unordered pair choose the directed edge a→b with the following 6 normal vectors N=(1,q_y,q_z). The last column is a class; the middle columns are literal rational numbers (finite terminating decimals).

|a→b|q_y|q_z|class|
|---|---:|---:|---|
|AB|0.01|3|N|
|BC|−3|−2.99|SW|
|CA|3|−0.01|E|
|DA|0.01|1.97|N|
|DB|−0.98|−0.96|SW|
|CD|1.98|−0.01|E|

For each edge r:a→b, N_r·a<N_r·b<N_r·c for either remaining center c. Direct values, listed by centers A,B,C,D, are:
AB: (10,10.02,16,10.505);
BC: (10,4,4.02,6.005);
CA: (10,16,9.98,10.495);
DA: (10,10.02,13.94,9.99);
DB: (10,8.04,8.08,8.03);
CD: (10,13.96,9.98,9.985).
The smallest strict gap to the singleton center among all other centers is 0.005. Each vertex has at most two entering edges, at least one outgoing edge, and incident edges from at least two different classes. The four-edge directed cycle AB,BC,CD,DA will support the exact dual.

## 2. Local rational parabolic chains and strict affine tests
For each group b, choose rational nonzero E_b orthogonal to every N_r with edge entering b. For two entering edges use their cross product (their normals are not parallel); for one use (0,q_z,−q_y). Scale by its largest absolute coordinate so |E_b|_∞=1. Let J=(1,0,0) and W_b=J−(J·E_b)E_b/|E_b|². Then W_b⊥E_b, |W_b|≤1, and N_r·W_b=1 for every edge entering b. The explicit rational directions computed are:
[{"e":["1/1","-19800/59101","-29900/59101"],"w":["1286050000/4778978201","1170199800/4778978201","1767119900/4778978201"]},{"e":["37/50","1/1","-1/4"],"w":["10625/16101","-7400/16101","1850/16101"]},{"e":["0/1","-299/300","1/1"],"w":["1/1","0/1","0/1"]},{"e":["0/1","-1/198","-1/1"],"w":["1/1","0/1","0/1"]}].

Use h=1/(10^6 m), t_j=jh, 0≤j<m. Core point P_bj=b+t_j E_b+t_j² W_b. For edge r:a→b and index j set
N_rj=N_r−2t_j E_b/|E_b|²,
β_rj=N_rj·b−t_j²+h²/2.
The test includes P iff N_rj·P>β_rj. For own-group points its score is exactly (t_k−t_j)²−h²/2, hence precisely P_bj is omitted. For other groups the compared score differs from base N_r·(c−b) by at most
2*10^−6*5 + (7+6*10^−6)(10^−6+10^−12) + 1.5*10^−12 < 0.000018 < 0.005.
Here |E|²≥1, |N_rj−N_r|_∞≤2*10^−6, center ℓ¹ distance≤5, |N_rj|_1≤7+6*10^−6. Thus the test omits exactly every point of the edge's source group a plus its one indexed point of the destination group b; it includes all 3m−1 others.

For normalization, base β_r0 lies in [4.02,10.02], and |β_rj−N_r·b|≤2*10^−6*12+1.5*10^−12<0.000025. In particular 4<β_rj<11. No denominator vanishes.

## 3. True shared-role geometry through explicit physical lift
Transform tangent axes by Y=y/2, Z=z/2+y/4. For a core P=(X,y,z) form
B_P=(X,Y/1000,Z/1000)/(1+X), U_P=B_P/|B_P|².
For a test r,j, divide by β=β_rj and write its normal in transformed coordinates as
a=(N_rj)_X/β, b=(2(N_rj)_y−(N_rj)_z)/β, d=2(N_rj)_z/β.
The actual outer site is V_rj=((1+a)/2,500b,500d). All are rational. Exact substitution as in the affine-test lift gives
2 B_P·V_rj−1=(N_rj·P/β−1)/(1+X),
so the core-to-outer signs are precisely the affine trace.

Core sites distinct by E_b-projection in each cluster and distinct centers; the projective map and inversion are injective. The coarse numerical bounds X∈(8.999998,10.000002), |(Y,Z)|<2 imply B_X∈(0.8999,0.91), |(B_Y,B_Z)|<0.000201. Thus |U_P−(1,0,0)|<0.12 (using B_X/(B_X²+|B_T|²)∈(1.085,1.112) and tangent inverse norm<0.001). All cores mutually cover by |U'|²−|U−U'|²>0. Also |U|<1.112.

Write base tangent normal Q_r=(2q_y−q_z,2q_z), corresponding to the six edge types:
AB=(−2.98,6), BC=(−3.01,−5.98), CA=(6.01,−0.02),
DA=(−1.95,3.94), DB=(−1,−1.92), CD=(3.97,−0.02).
Direct exact rational controls verify all cross-class Q_r·Q_s<−3.9, and |Q_r|²≥4.6864. Perturbation by at most 6*10^−6 in each coordinate preserves |Q|²>4 and cross-class dot <−3.89. In particular actual outer norms exceed 500*2/11>90, so no outer site covers any core. They are disjoint from the core sites.

For normalized tangent q'_rj=Q_rj/β_rj, the perturbation from Q_r/(N_r·b) in each coordinate is at most 6*10^−6/4 + 6.1*0.000025/(4*4)<0.000012. The base normalized tangent vectors have max coordinate absolute <1.6; exact base table of all 36 ordered pairs is in the data file. In the same class the base tangent coverage score 2q'_r·q'_s−|q'_r|² has absolute value >0.07; it is positive except the ordered BC→DB pair. With coordinate perturbation <0.000012, direct product difference bound <0.001 preserves all these signs. For different classes the perturbed tangent score is ≤2(−3.89)/121 <−0.064. Since a=(N_rj)_X/β lies in (0,1), each axial outer coordinate α=(1+a)/2 lies in (0,1). Its contribution 2αα'−α² has absolute value <3. The physical outer score is 250000 times tangent score plus that bounded term, so it has exactly the predicted sign: same class except BC→DB positive, different classes negative, all strict.

Outer sites distinct across edges since the six base normalized tangent vectors are distinct with pairwise max-coordinate separation >0.1 (can be checked directly from the listed Q and β), larger than the perturbation. Within one edge, if normalized normals N_rj/β_rj coincided then dot with W_b gives equality of β (since N_rj·W_b=1), hence equality of N_rj and t_j, contradiction. Physical outer mapping injective on normalized normals. All sites are nonzero.

## 4. Integer optimum
Each two core candidates in different groups are jointly omitted by the directed test for that unordered group pair, choosing the destination's index. Two in one group are jointly omitted by any outgoing test of that group. Thus all core pairs fail. Two outer sites miss all core targets. For a mixed pair, let g be the core group, and r the outer class. The core belongs to omitted sets from every incident edge of g (for an outgoing edge any test, for entering edge its indexed test). Those incident edges have at least two distinct classes. Choose a class different from r and its test omitting the core; the outer candidate cannot cover that target. Thus K≥3 with all true candidates. Conversely choose one core each in groups A,B,C. Every affine test omits points in only two distinct groups and therefore includes at least one of the chosen three. All cores are also covered. This proves K=3.

## 5. Exact LP
The primal assigns weight 1/(3m−1) at each core, zero at every outer candidate. A core target sees 4m core candidates; every outer target sees exactly 3m−1 core candidates. All row loads ≥1, total 4m/(3m−1).

The dual assigns weight 1/(3m−1) only to the 4m outer targets for the cycle AB,BC,CD,DA, and zero elsewhere. Each group has exactly one outgoing and one entering edge in this cycle. Each core is omitted by all m tests of its outgoing edge and by one indexed test of its entering edge; it covers exactly 3m−1 of the weighted targets, hence load 1. Every outer candidate covers only its own class, which contains at most 2m weighted targets (N has AB,DA; SW has BC; E has CD); since 2m≤3m−1 even for m=1, its dual load ≤1. Dual objective equals primal. This is an exact optimality proof including all actual columns and rows.

## 6. Independent exact controls
The standalone JS constructs rational centers, cross products, projection directions, every affine test and every physical site; it checks the base gap/36 tangent controls in exact rationals and all physical comparisons using a separate BigInt integer-coordinate score. It checks the exact expected coverage type, no ties, all candidate pairs including repeated candidates, a covering triple, literal primal/dual loads. Banks m=1,2,3,4,5,8,16,32,64,100 total 2350 sites, 371880 affine comparisons, 1549500 physical score signs, 775925 pair failures, 2350 primal rows and 2350 dual columns. Data includes exact base table, projection vectors, raw small-bank coordinates and masks, missed-target certificates, and bank summaries.

## 7. Scope and next question
This disproves the proposed arbitrary-radius fixed-K3 upper ratio 2. The earlier three-cluster family remains a simple planar-affine core construction, but four clusters in actual R³ are strictly stronger. The exact supremum may be >9/4; no upper closure is claimed. In a scheme requiring for every pair of groups a test omitting exactly those two representatives and a common excluded anchor, >4 groups cannot all be pairwise adjacent by previously proved radial exact-pair planarity (it would give K5); this limits this particular clean two-group omission construction, not all possible weighted geometries.
