# Fixed physical curve gives arbitrary-size nonplanar common links

## Statement and scope

For every integer N≥9 there exists a rational GP stock P⊂R³ of exactly N points whose norm-lift unsupported-triple common link G_uv is exactly K₂ joined to the cycle C_(N−4), for two marked labels u,v. In fact all these examples come from one fixed eight-point stock and one fixed short polynomial curve arc: choose ANY finite number s=N−8≥1 of distinct ordered parameters in that arc, and include their physical curve points. Rational parameters give rational stocks. The graph has 3(N−2)−5 edges, is nonplanar, and every proper induced single-vertex deletion is planar. This nearly attains E_m=⌊m(3m−9)/(m−2)⌋, the preceding topology bound for m=N−2; we do NOT claim E_m is the exact extremum for m≥8. This is a concrete all-size physical common-link phenomenon, not a free H(16,3) closure or direct bound on ordinary three-ball traces.

Definitions: given physical stock, lift X_i=(p_i,||p_i||²)∈R⁴. A triple is unsupported (family U) iff its convex hull meets no disjoint triple. Under affine GP these possible intersections are exactly strict balanced 3+3 Radon partitions on six labels. The graph G_uv on all labels except u,v has edge ab iff uab and vab both belong to U. Our previous package proves G_uv minus any one vertex is planar by the three-cone PL embedding and the Grünbaum graph join result. We use this only to exclude additional chords after constructing the claimed spanning subgraph; the construction otherwise uses exact physical signs.

## 1. Base and curve coefficients

Input.json gives nine original integer points divided by 10^6. Their original and lifted GP, and exact common link K₂*C₅, are checked by verify_physical.py. Labels are 0..8, u=4, v=8; hubs 1,7; old ring cycle is 0,3,2,6,5,0. Set r=p₀. Remove original label 0 and replace it by s curve points γ(t_i), with 0<t₁<...<t_s<δ. The other eight points stay fixed. Define

d=(-356375,-879339,-315847)/10^6,
e=(-243,-61,260)/1000,
f=(1,-2,3)/10,
g=(2,1,4)/10,
γ(t)=r+t d+t² e+t³ f+t⁴ g.

Write V_x=(p_x−r,||p_x−r||²) for the eight old labels, and the lift difference after the affine shear replacing height z by z−2r·p+||r||²:

Y(t)=(γ(t)−r,||γ(t)−r||²)=t D+t² E+t³ F+t⁴ G+O(t⁵),
D=(d,0), E=(e,||d||²), F=(f,2d·e), G=(g,2d·f+||e||²).

All coefficients are physical; the vertical values are forced by Euclidean lift, not independent abstract perturbations.

## 2. Small arc all-position GP and uniform circuit signs

For physical 4-label determinants containing j curve labels, subtract r and take their confluent Vandermonde expansion. The leading jet basis is (d,e,f through order j−1, and old p_x−r). For lifted 5-label determinants the analogous jet basis consists of D,E,F,G through order j−1 and old V_x. For j=0 or1 use GP of original stock; for j≥2 every indicated jet basis determinant is nonzero by exact rational verifier. There are 37 spatial and 93 lifted nonzero jet tests (130 total).

There is a stronger uniform statement, not depending on minimum separation of the curve parameters: reorder the j curve rows first in increasing t. Divide the determinant by their positive Vandermonde product ∏_{i<l}(t_l−t_i). Newton row operations replace those rows by successive divided-difference rows of orders 0,...,j−1; the remaining rows do not change. Every entry is a polynomial in the t_i, extending to coincident parameters. At t=0 the rows become the above jet coefficients with constant row for r. Thus the divided determinant has nonzero fixed constant, so its sign is uniform on a sufficiently short arc.

Explicit δ=10^−90 suffices here. All coefficients of our physical and lifted homogeneous rows become integers after uniform row multiplier 10^12. Each spatial coordinate polynomial has coefficient L1 norm ≤8 and norm-square polynomial L1≤192 before scaling (base coordinates <4 and each d,e,f,g coordinate <1). A divided difference of monomial t^k of order q is the complete homogeneous polynomial of degree k−q in its q+1 variables (zero if k<q), with coefficient L1 equal to binom(k,q)≤2^8 for degrees ≤8. Hence each transformed entry has integer coefficients and L1 norm <5·10^16. Each transformed 5×5 determinant has coefficient L1 ≤120(5·10^16)^5=3.75·10^85. Each 4×4 determinant is smaller. Its constant is a nonzero integer; all nonconstant monomials have absolute value ≤δ when 0<t_i<δ, so the perturbation is <0.00004. This ensures all determinant signs and GP simultaneously for ANY number and positions of distinct rational/real parameters in the fixed arc. We do not claim an optimized arc length.

It follows that every six-label circuit sign pattern depends only on its old labels and the number/order of chosen curve labels, not their positions in the arc. It is enough to analyze t_i=ε τ_i as ε→0 with any strictly increasing fixed τ_i.

## 3. Alternating multi-curve Radon coefficients

Consider a six-label circuit with j curve labels, 2≤j≤5, and 6−j old labels. Reorder the curve labels first, increasing τ. The signed affine dependence is given by the alternating 5-point cofactors. Deleting a curve label gives j−1 curve rows, with determinant valuation (j−1)(j−2)/2 in ε, and nonzero leading Vandermonde coefficient times the same jet determinant (since external labels and count unchanged). Deleting an old label gives j curve rows, with larger valuation j(j−1)/2. Thus with a common rescaling, the leading coefficients on the curve labels are nonzero, alternating in their order; the old coefficients vanish at order ε^(j−1). The limiting curve coefficients c_i are proportional to the alternating Vandermonde cofactor vector satisfying Σ c_i τ_i^k=0 for k=0,...,j−2.

Two particular cases determine the old coefficients' signs. Affine relations may be written using Y(t) and the old V_x, because constant homogeneous coordinate sums to zero.

j=2: orient the earlier curve coefficient −1, later +1 at the limit. Let D=Σ_x α_x V_x in the four-old-vector basis (nonzero determinant). To first order the old coefficients are −ε(τ_later−τ_earlier)α_x+o(ε). Thus for a desired triangle containing the earlier clone and old pair a,b, with opposite triangle later clone and x,y, a balanced crossing is possible iff α_a,α_b>0 and α_x,α_y<0. With later as desired, all signs reverse. These strict signs are fully checked by verify_leading.py for four relevant ring-neighbors and both apexes; total 120 basis representations. Both hubs 1,7 permit both orders; old ring neighbor 3 permits earlier only; neighbor 5 permits later only. In the disallowed orders there are concrete bad cones (7 or 10 across the two apexes), but only the allowed ones are needed.

j=3: orient clone endpoints positive and middle negative, so C=Σ c_i τ_i²>0 (positive second divided difference, or direct elimination). If the desired triangle contains the middle clone and old pair a,b, while the opposite triangle contains two endpoint clones and an old x, write
E=λ_a V_a+λ_b V_b+λ_x V_x+λ_D D.
The old coefficients are −ε² C times the respective λ's +o(ε²). This follows by expressing the exact relation in the basis [V_a,V_b,V_x,D]: the first-order term is only in the D coordinate, all lower terms vanish in the other three; remaining second-order coefficient tends C. All λ are nonzero by exact verification. A crossing requires λ_a,λ_b>0, λ_x<0. For each a∈{4,8}, b∈{1,7}, and every remaining old x, our coefficients strictly exclude this pattern. All 24 tests pass; the exact minimum of max(−λ_a,−λ_b,λ_x) is
210475219142770111722163543145 / 1225689350360488519093591677889 >0.
This is the second-order hub condition, validated exactly, not the earlier failed e=0 exploratory choice.

## 4. All required triangles unsupported

The desired common-link graph has hubs 1,7 and ring
0(first curve point),3,2,6,5,(last curve point),...,(second curve point),0.
Interpret first and last same when s=1. Each edge ab in this graph requires both uab and vab unsupported. Consider one of these triangles A and a disjoint triangle B.

A no curve labels: all desired old edges were supported in the sense of G definition, i.e., both corresponding triples belong to U in base stock. If B has zero or one curve label, its limiting old triangle is disjoint from A because of original unsupportedness. If B has two/three curve labels, its limit has at most two distinct labels, disjoint from A; GP of total ≤5 implies their convex hulls are disjoint. In either event strict limiting separation rules out a crossing for small ε.

A one curve label: the old pair in A is an apex and one of the two hubs, or appropriate old ring neighbor. If B has no curve labels, use old U strict separation. If B has one, the first-order strict basis signs from §3 exclude crossing (both orders for hubs, earlier clone only for neighbor 3, later clone only for 5). If B has two clones, the j=3 coefficients alternate. For the first/last desired clone next to an old ring neighbor, A's clone is an endpoint among the three and B's clone coefficients have opposite signs, preventing a balanced partition. If A contains a hub and its clone is an endpoint, same argument; if A's clone is the middle, use the strict second-order λ-pattern exclusion. If B has three curve labels, total j=4; its three clone coefficients necessarily contain both signs, so no balanced partition.

A two curve labels: these are consecutive in the full parameter order, and the old label is an apex. If B has no curve label, its triangle avoids the limiting segment by old GP. Otherwise total j=3,4,5 and A's two curve labels remain consecutive within the selected circuit; leading alternating signs are opposite, so no balanced partition.

All classifications above are strict in the small-ε regime. By the uniform determinant-sign argument of §2 they hold over the entire fixed arc, for all finite ordered parameter choices.

The desired spanning G subgraph is therefore K₂*C_(s+4). Its two hubs are universal; any additional edge could only be a chord of the ring. Such a chord together with one of the two ring arcs creates a proper shorter cycle. Joining that cycle with the two hubs gives a nonplanar graph (on m' vertices it has 3m'−5 edges >3m'−6; m'≥5). Since some ring label lies outside the shorter cycle, this would produce a nonplanar G after deletion of that label, contrary to the preceding common-link theorem. Hence no extra chord exists and the graph is exact.

## 5. Exact replay

Run python3 verify_leading.py < input.json > leading.json; compare expected-leading.json. This uses exact Fraction arithmetic and verifies the jet bases, first-order cones and second-order conditions. Run python3 verify_physical.py < input.json > physical.json; compare expected-physical.json. The latter independently uses positive-denominator integer rows and fraction-free Bareiss determinants, directly checks original nine-point stock, and generates eight larger real rational controls with parameters t_i=i/[100000(s+1)] for s=1,2,3,4,5,8,12,16. These convenient larger arc controls lie far outside our tiny universal theoretical δ and are separately checked, not inferred from that bound. Each output includes all physical rational coordinates, all GP counts and complete Radon census; it recomputes U from every 6-label dependence and compares the entire common graph to the intended cycle-plus-hubs graph. Total stock N=9,10,11,12,13,16,20,24 has graph edges 16,19,22,25,28,37,49,61, respectively. At N=24 the actual 134596 Radon circuits include 19215 of type2+4 and 115381 of type3+3. No abstract incidence-only extension, no limiting duplicate counted as physical. We do NOT assert free H(16,3), and these stocks are not optimized for the ordinary safe-five count.

Source dependency: common-link planar-deletion theorem in ../T11325-c5-unsupported-radon-common-link-topology/; classical Grünbaum result referenced there and A. Skopenkov arXiv:1808.08363v3 Remark 3(a).
