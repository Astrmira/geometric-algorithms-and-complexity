# Explicit all-pair neighborhoods at twelve new near-coalescence sites

The previous fission weak-ray theorem proves an existential whole neighborhood of each of thirteen literal sites. Here we give explicit rational coordinate-cube radii for the twelve *additional* literal no-hole15 prefix candidates outside the earlier sixteen globally unextendable fixed fifteen-site stocks. The old P consists of 14 fixed sites. Each new candidate m is literal. We certify that every two positions x,y in the closed cube centered at m with common sup-norm radius L yield a safe five among the 16 labels. Distinct positions give the physical ball problem; coincident labels are also covered by the stated argument. These are local products in the 6D position space, not entire arbitrary double replacement exclusions.

## 1. Eleven ordinary uniform upper-vector boxes

For eleven stocks the direction-independent weak supercatalogue (allowing both orientations of each active pair D_T) already retains at least one safe five, and the earlier exact joint-center cone machinery produces an explicit uniform separating dual on every required piece.

Use the earlier shared exact two-insertion method: a true targeted triple restricts to an old trace T of size 1,2,3. The old selector pieces C_{T,a,w} have vertices c/d (d>0) and extreme rays r. For each new included site minimize its vertex function f(z)=d||z||²−2c·z on its coordinate box; for excluded maximize it, and use linear analogues on rays. This yields a simultaneous attained upper vector per generator, including constant homogeneous last coordinate d at a vertex and zero for a ray. For each old piece a stored nonnegative nonzero dual W satisfies W·G⁺≤0 for all upper vectors. It proves no strict margin center can exist anywhere in that product box, as already justified by the exact joint-center proof. A separate dual is used per piece and per targeted triple. All ten triples of the selected safe five are covered, including the automatic exclusions whose old restriction is not a true old trace.

The eleven literal center/radius/certificate records are supplied. Radii are L/1000 in raw integer units. They range from 162536365/1000 to 308744091423/1000, with separate fixed safe fives. Each certificate is checked using the exact old geometry, rather than trusting a numerical maximization. Independent rational evaluation attains the ordinary component upper bound at its box extrema, and also checks sampled interior/endpoints. Total 728 actual old pieces and 5070 generators, 13852 exact component attainment equalities and 41556 additional rational controls. Each of eleven boxes also has six literal distinct physical enlarged stocks tested by full true sphere catalogues, 66 controls and 1921920 power signs; these confirm independently but are not the universal proof.

## 2. The exceptional stock with no direction-independent safe five

The remaining site is in deletion-core mask 32772, m=(-3097293241,-4929849221,6336661075). Here the upper catalogue which independently allows both orientations of every D_T pair has zero safe five. The previous weak all-direction catalogue does prove a strictly positive local radius, but does not specify one.

We now prove the much stronger explicit closed product cube radius
\[
                    L=500000000
\]
in the original raw coordinate units. This is obtained without pretending that the two endpoints can be handled independently.

For x≠y in B(m,L), put
\[
u=(x-y)/\|x-y\|_\infty,\qquad m'=(x+y)/2.
\]
Then u lies on one or more of the six closed faces of the unit cube, and m' lies in B(m,L). For a proposed triple containing x but not y, normalize the third new margin comparing x,y by its positive factor 2||x−y||∞:
\[
\frac{d_y(c)-d_x(c)}{2\|x-y\|_\infty}=u\cdot(c-m').
\]
If y rather than x is included, use the negative of this normalized margin. The other new/old-site strict comparisons are unchanged. The exact common-center cone still applies because this merely multiplies one margin coordinate by a positive factor (depending on the proposed two positions). At an old vertex c_num/d its homogeneous generator coordinate for the normalized margin is ±u·(c_num−d m'); at a ray r it is ±u·r. The homogeneous last coordinate remains d or zero, respectively.

For any axis-parallel direction sub-box U on a closed unit-cube face, upper-bound the ordinary included/excluded comparisons as in section 1. For the normalized coordinate, independently maximize ±u_j(c_j−d m'_j) over the two rational intervals for each coordinate j, then sum. Each one-coordinate bilinear extremum is at a pair of endpoints, so this is an exact maximum over the independent product U×B(m,L). The actual (u,m') is subject to further coupling with x,y; forgetting that coupling only enlarges the admissible parameter set. We do not need the upper normalized coordinate and other upper coordinates to be attainable simultaneously. A componentwise upper vector is sufficient for the same nonnegative dual inequality, even when its components have different maximizers. Clear every generator's rational denominators by its own positive multiplier, scaling the last coordinate by that same multiplier. No unequal-coordinate scaling is applied.

Thus if for one direction sub-box every targeted triple has dual W on each nonempty old piece with W nonnegative/nonzero and W·G⁺≤0, that selected safe five is guaranteed throughout that direction sub-box for all x,y within the position cube. Different direction sub-boxes can choose different safe fives. The certificate supplies the following complete six independent binary trees: start each face at its closed square [-1,1]^2; bisect its longest free coordinate, choosing the first coordinate on ties; children both include the boundary. There are 42 total nodes and 24 terminal leaves. Each face's prefix-tree coverage is verified independently, with no unresolved leaf and no reliance on angular sampling. Every direction, including coordinate ties and face boundaries, is covered. Each leaf carries every targeted absent triple and all needed old pieces with explicit integer dual weights.

For x=y no normalized difference is required: any exact triple containing exactly one of the coincident labels is impossible; the same leaf's zero-/two-new triple certificates, where needed, use the ordinary upper vectors and remain valid independent of direction. Hence no position on the product diagonal is omitted by the argument.

Independent verifier: for each of the 1036 tested old pieces and 6048 generators in the 24 leaves, reconstruct all old vertices/rays and all margin vectors; assess each ordinary margin's exact attained extremum using direct rational point evaluation (12096 checks), and assess the normalized-coordinate upper bound using the full independent 8×8 Cartesian corner bank of U and the midpoint box (387072 literal corner values). Verify every nonzero/nonnegative stored weight, every homogeneous last coordinate, and every dual sign. There are 6048 normalized-coordinate checks. Thirty-two literal distinct actual enlarged stocks in the position cube (including corner/interior controls) then choose the exact direction leaf by rational difference and check its safe-five against complete actual sphere catalogues, 931840 power signs. Eight additional literal duplicate positions are verified by relabeling the actual underlying 15-site strict sphere catalogue, 163800 further power signs. All controls pass. The universal statement is established by the direction cover and certified inequalities, not by these finite samples.

This is a broad actual neighborhood for this specific site, not a global exclusion for the entire retained 14-core; the unrestricted H(16,3) remains unresolved. Together with the ordinary boxes, twelve additional previously unexcluded m candidates now have explicit local cube exclusion radii.

## Replay
This package deliberately reuses the previously archived exact joint-center replay rather than repeating its source. Copy `abc-c5-joint-two-insertion-elimination-replay.js` to the replay directory as `joint-replay.js`, preserving its exact contents. Put the present addendum checker `replay.js`, ordinary-inputs.json, normalized-root.json, six direction-face JSON files and results.json in that directory. Run `node replay.js joint-replay.js`. The checker loads the shared pure mathematical functions (removing only their final CLI driver), reconstructs all certificates and compares every result with the stored independent controls. No external libraries or numerical optimizer are needed.
