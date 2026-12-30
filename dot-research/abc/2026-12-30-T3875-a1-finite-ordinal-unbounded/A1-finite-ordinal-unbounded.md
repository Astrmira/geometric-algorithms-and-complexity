# A1 finite ordinal dimension is unbounded for hyperbolic stocks; calibrated Euclidean unit stocks likewise

## Results

The previous A1-local-ordinal-lie-no-go showed that complete per-source rankings on a nonempty open H^d ball (d>=2) cannot be represented by a nonconstant continuous finite-dimensional Euclidean map, even with unequal target radii. On an E^d open ball the analogous result holds for unit-vector outputs. Here we derive genuinely finite-stock consequences.

1. For every fixed integer D and every nonempty open hyperbolic ball in H^d, d>=2, there is a finite stock whose complete strict per-source distance rankings cannot be realized in R^D with Euclidean distance ranking. It can be chosen to have rational Lorentz-hyperboloid coordinates in a fixed rational sub-ball and all distinct unordered-pair distances. No tie constraints or calibration are needed for this impossibility. In fact a suitably chosen nested dense sequence of generic finite stocks eventually fails for every fixed D.

2. For every fixed D and nonempty Euclidean open ball in R^d, d>=2, finite-stock complete ordinal rankings into unit vectors have unbounded required dimension if one specified distinct pair is additionally required to have output distance at least any fixed positive c<=2. In particular this applies when that pair is the calibrated boundary of an exact additional threshold, with output angle pi/3 and distance 1. The stock may have all unordered-pair distances distinct. We do NOT claim this for uncalibrated generic Euclidean finite stocks: a sufficiently small near-pole lift can preserve their finite strict rankings in dimension d+1.

The results are qualitative existence of arbitrarily hard finite ordinal stocks (and a nested family), not an explicit rate in the number of points nor an explicit cutoff for each D.

## 1. Weak ordinal maps on dense subsets are automatically uniformly continuous

A useful general observation: let S be a subset of a compact metric space X and let F:S->Y, with Y totally bounded. Assume F is weakly ordinal per source:

    if d_X(x,y)<d_X(x,z), then d_Y(F(x),F(y))<=d_Y(F(x),F(z))

for all x,y,z in S. There is no tie assumption, no continuity assumption, and no strict output inequality. Then F is uniformly continuous.

Proof by contradiction. A failure gives eps>0 and bad pairs x_n,y_n in S with d_X(x_n,y_n)->0 but d_Y(F(x_n),F(y_n))>=eps. Compactness gives a subsequence with both x_n,y_n->p in X. By swapping the two within pairs if needed, assume x_n!=p: they cannot both equal p because their image gap is positive. Construct a sequence of selected x_n inductively. Given finitely many earlier x_{n_j}, their distances to p are all positive. Choose a later n so close to p that both d_X(x_n,p) and d_X(x_n,y_n) are less than one third of the smallest of those positive distances. The triangle inequality gives d_X(x_n,x_{n_j})>d_X(x_n,y_n) for every earlier label. Weak ordinality at source x_n therefore implies

    d_Y(F(x_n),F(x_{n_j})) >= d_Y(F(x_n),F(y_n)) >= eps.

This builds infinitely many mutually eps-separated points in Y, contradicting total boundedness. It follows in particular that if S is dense, and the target completion is complete, F extends uniquely continuously to X (use the Cauchy property for sequences approaching any point).

The argument is robust to x or y lying on the boundary and to weak, not strict, output rankings. Its key is the source-specific comparison from the newly chosen x_n, not global ordering of all pair distances.

## 2. A generic dense nested stock

Take a closed metric ball of positive radius contained strictly inside the given open domain, with center p and distinct boundary point q. It is compact. Choose a countable dense sequence of distinct interior sites, adding p and q at the outset. This sequence can be chosen with all unordered distinct-pair distances different.

Indeed, when finitely many sites are already present, choosing the next one in any prescribed open sub-neighborhood only needs to avoid finitely many distance equality loci: equality of the distance to an old label with the distance of an old pair, or equality of distances to two distinct old labels (plus coinciding sites). In Euclidean geometry these are spheres or affine bisectors and points. In the hyperboloid chart, cosh of the distance is the Lorentz dot, so they are proper analytic level loci or linear comparison loci restricted to the hyperboloid and likewise have empty interior. Their finite union has empty interior; the strict complement in the desired neighborhood is nonempty open. Choose successive neighborhoods from a countable basis to ensure density and pick any site in that complement.

For rational hyperbolic witnesses one can choose the sub-ball centered at a point with rational hyperboloid coordinates in a rational global frame, and radius specified by a rational Poincare boundary parameter. Rational hyperboloid points are dense via
    u -> ((1+||u||^2)/(1-||u||^2), 2u/(1-||u||^2)), ||u||<1.
In the global H^d coordinates, an arbitrary open ball contains a smaller ball centered at a rational point. A rational Lorentz boost moves that center to the standard origin (the rational formula from the preceding metric-threshold packet); choose a sufficiently small rational Poincare radius for the sub-ball and pull back rationally. Distinct hyperbolic distances are tested by their rational strictly monotone cosh values. Analogous rational Euclidean choices are straightforward. Select each next point rationally in a strict open neighborhood avoiding the finitely many equality loci. This gives the desired nested finite sets S_n and dense union S. We include at least one further interior site from the first stock so the strict rank at p can compare something nearer than q.

## 3. Hyperbolic finite dimension obstruction by compactness

Suppose a fixed D realizes the strict per-source rankings of every finite S_n into R^D. For each such realization Psi_n, the center p and boundary q have distinct images: at p every interior site's distance is strictly smaller than d(p,q), so their output distances must be strictly smaller than the positive output distance between p and q. Apply a Euclidean similarity to put Psi_n(p)=0 and Psi_n(q)=e_1. Such similarity preserves all ranks (D>=1; D=0 impossible trivially). Every other point of S_n lies strictly closer to p than q, so its image lies in the unit ball, uniformly in n.

Use a diagonal compactness subsequence over the countably many labels of S (each label belongs to all sufficiently large S_n), obtaining a pointwise limit Psi:S->closed unit ball of R^D. Every strict INPUT rank remains a nonstrict output rank by taking limits of finite strict inequalities. Exact tie behavior is not needed. The fixed anchor values persist, Psi(p)=0 and Psi(q)=e_1.

By Section 1 the weak per-source ordinal limit map extends continuously to the closed input ball. On its open interior the weak rank relation persists for triples with strictly ordered input distances, by approximating every point with dense labels and retaining the strict input inequality for sufficiently close approximations. For equal positive input distances between interior points, perturb one target slightly toward and away from the common source inside the open ball, and use the two weak comparisons and continuity. Thus the interior map has all the exact local equality properties needed in the preceding local Lie no-go.

The Lie proof did NOT use strict outputs until its final contradiction. Its actual consequence for a continuous weak ordinal map is that it is locally constant around every interior source point: local radiality, stable affine span, local group representation, projection onto the compact rotation algebra, boost commutators and the abelian translation obstruction all apply unchanged. The open ball is connected, hence the map is constant on its interior; continuity extends the same value to the boundary. This contradicts the two anchor images separated by one. Therefore some finite S_n is not realizable in R^D. As D was arbitrary and realizability is monotone under deleting labels, the nested family's necessary dimensions are unbounded.

This argument does not force a tie-free stock to have artificial equality relations: it produces the ties only in the limiting open-domain radial kernel. Each actual finite stock chosen in section 2 has none.

## 4. Euclidean unit target with a fixed calibration

The same argument works for Euclidean source with outputs restricted to unit vectors in R^D and additionally d(Psi_n(p),Psi_n(q))>=c>0. No target similarity normalization is applied, because it could change the unit condition. Images are already compact; diagonal subsequence retains unit norms and the anchor separation. Weak ordinal continuity and dense extension are identical. The unit/compact (rather than affine general) translation-Lie no-go of the preceding packet shows the limit is locally constant on the interior. Connectedness plus boundary continuity again contradicts calibration. Exact threshold angle pi/3 at source pair p,q is a special case c=1.

Why calibration cannot be omitted from this finite generic Euclidean statement: for any fixed finite Euclidean stock with no pair-distance ties, translate/scale its coordinates so a sufficiently small epsilon lift x -> (sqrt(1-epsilon^2||x||^2), epsilon x) is valid. Every output squared distance equals epsilon^2 times the original squared distance plus O(epsilon^4) uniformly over the finitely many pairs. The original finite strict distance gaps survive for small epsilon. This is a unit map in R^{d+1} but all its output distances tend to zero. It need not retain any fixed noncollapse calibration. Thus there is no contradiction with the continuum no-go.

## 5. Exact stock-construction and extraction controls

The accompanying finite arithmetic replay does NOT claim to certify a specific rank dimension lower on its small sample stocks or compute a finite S_n cutoff. It independently checks that genuine nested generic finite stocks and the geometric extraction inequalities can be constructed exactly, as required by the proof.

For both E and H, d=2,3, choose center p and chart boundary q of norm 1/2. In H use actual rational hyperboloid coordinates as in section 2. Take successively finer rational target grid neighborhoods and make small rational perturbations with exact rejection of every prior or new pair-distance equality. It verifies every new station in the interior, all distinct unordered distances, and every strict center rank against the boundary anchor. Four stocks have 41,42,41,42 sites, with 820,861,820,861 distinct unordered pair distances and 158 strict center-to-anchor checks. They are finite genuine geometry, not an abstract sign table. The replay also builds 20 pairs tending geometrically to the center in each of the four models and verifies the exact 190 input ordering inequalities per bank used in the bad-pair packing extraction (760 total).

Run node A1-finite-ordinal-unbounded-replay.js and compare its data JSON. The existence of arbitrarily high dimensions is proved by the dense compactness plus local Lie obstruction, not by an unbounded claim drawn from the four finite controls.
