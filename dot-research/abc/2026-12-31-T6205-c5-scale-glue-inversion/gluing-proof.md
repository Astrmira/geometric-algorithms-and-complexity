# Complete generic two-scale gluing theorem for ordinary balls

This extends the separate remote-tetrahedron packet to arbitrary halo directions and *all* trace sizes, not just three-point traces. It concerns genuine ordinary Euclidean balls on a specified scale-separated class. It is not unrestricted H(16,3) and not a general strong-net bound.

## Statement and notation

Let P={p_1,...,p_n} and V={v_1,...,v_m} be finite distinct stocks in R^3, each with at least four points for simplicity. All v_j are nonzero. Put Q_R=P union R V, with labels distinguished. The proof also works for smaller banks if all mentioned row subfamilies of size at most the ambient rank are independent. No condition that V encloses the origin is needed. Assume the following generic conditions:

1. Every four core affine rows (p_i,1) are independent; every three v_j are linearly independent, and every four halo rows (v_j,-||v_j||^2) are independent.
2. Every mixed five-row subset of C_i=(p_i,1,0), F_j=(v_j,0,-||v_j||^2) is independent; every mixed four-row subset of their projections C'_i=(p_i,1), F'_j=(v_j,0) is independent. Here mixed means it contains both types.
3. The ordinary lifted score rows of the collapsed stock {0} union V, namely (0,0,0,1,0) and (v_j,1,||v_j||^2), together with e=(0,0,0,0,1), have all five-row subsets independent.

Every condition is open dense in the original P,V coordinates. The mixed-row proof is in the companion tetrahedron packet and needs no enclosure hypothesis: the respective row families span the lambda=0 and b=0 hyperplanes, including on every nonempty coordinate-open patch, so sequential independent selections give a nonzero polynomial for each mixed minor. The other determinants are also nonzero polynomials by the spanning property of affine coordinate vectors, linear coordinate vectors, paraboloid lifted rows, and the indicated coefficient-sign row (the origin row and e are themselves independent). Thus these generic assumptions persist even when V is required to lie in any specified nonempty open halfspace not containing the origin. All controls below in fact put V in the positive-x halfspace.

Let A be the core part of a requested trace, B its halo part, and let T(P) denote the complete ordinary strict ball trace catalogue. There is a finite scale R_0, depending on P,V, beyond which *every* trace is determined by exactly one of the following cases:

* **Collapse:** If A empty or A=P, let B' be B in the unscaled halo stock, adding the distinguished origin label iff A=P. The trace occurs iff B' is a true ordinary strict ball trace of {0} union V.
* **Bypass:** If A is nonempty proper and B empty, the trace occurs iff A is a true ordinary strict ball trace of P.
* **Split:** If A is nonempty proper and B nonempty, the trace occurs iff there is one vector w and scalar c satisfying

      w·p_i+c > 0 on A, < 0 on P\A;
      w·v_j-||v_j||^2 > 0 on B, < 0 on V\B.

These are disjoint and exhaustive. The split system is a genuine strict *linear* feasibility problem in four variables, after positive normalization, not an independent feasibility assumption for each label. In particular one common direction w must accomplish the core and halo cuts simultaneously. Inverted halo directions u_j=v_j/||v_j||^2 show the halo requirement is exactly a strict direction-order cut with threshold 1. Equivalently, the core order cone for A must intersect the halo order cone for B, with all selected halo projections positive (threshold can be chosen strictly between them and the excluded projections, and then normalized). If B=V, only positivity is required on the halo side.

## Proof

The bypass case is immediate: restrict any ball to P, and conversely keep a witnessing finite ordinary ball when all remote points diverge. For split sufficiency use f_R(x)=R(w·x+c)-||x||^2. Core main signs are the first line times R, halo main signs the second line times R^2; core errors are bounded and halo errors at most R|c|. Thus the strict signs persist for all sufficiently large R. The split necessity argument of the companion tetrahedron proof works with arbitrary m: normalize actual mixed witnesses by ||a_R||, which is bounded below by a positive multiple of R because of a selected halo and a selected plus excluded bounded core point. Along an unbounded feasible subsequence the nonzero limit (A_*,B_*,lambda) has ||A_*||=1 and lambda>=0 and realizes the required weak inequalities. If lambda>0, at most three core rows vanish and at most three halo rows vanish by the pure assumptions, so no five can vanish by mixed GP. The at most four zero rows are independent, and can all be strictly signed by a small perturbation. If lambda=0, at most three core and at most two halo rows vanish, and no four projected rows can vanish by mixed projected GP. The at most three zero projected rows are independent, and their full rows together with the positive-lambda constraint row are independent. Again perturb strictly, including lambda>0. Dividing by lambda gives the required normalized w,c. This excludes any unbounded sequence of feasible scales when the split system is infeasible.

The new collapse case follows from direct compactification of ordinary ball parameters. Sufficiency is immediate after rescaling by R: in a strict ordinary ball witness on {0} union V, replace the distinguished origin by the cloud P/R; all these points retain its sign by continuity. For necessity suppose the indicated trace occurs along an unbounded sequence R. Rescale the actual ordinary ball score to coordinates of V, then normalize its coefficient vector to Euclidean norm 1. Its last coefficient is negative, and after taking a subsequence gives a weakly nonpositive last coefficient. Desired halo signs are retained weakly in the limit. Since all core labels have the same required sign and p_i/R -> 0, the score on the distinguished origin row has that required weak sign. The limit coefficient vector is nonzero. By assumption 3 at most four rows of the combined origin/halo/e bank vanish at this limit, and they are independent (every smaller subfamily extends to a five-row subset). Perturb the vector so every zero halo and origin row takes its prescribed strict sign, and the e row takes its required negative sign, keeping all other signs strict. The resulting coefficient vector is a genuine finite ordinary-ball score after dividing by its negative quadratic coefficient. If the selected set is nonempty, a positive evaluation ensures a positive squared radius. In the empty-set case a tiny ball far from all labels exists regardless, so there is no radius-sign problem. Therefore the collapsed trace is real.

There are finitely many label subsets. Each feasible pattern is eventually feasible, each infeasible pattern cannot occur in an unbounded sequence of scales. A single finite R_0 thus works for the entire catalogue. No assertion that a particular finite R is already beyond R_0 is made without the independent determinant sign bound in the controls.

## Cardinality of the split bank (optional check)

For generic ordinary ball-score rows with every five incl the sign row independent, the full ordinary-ball catalogue on N points has sum_{i=0}^4 binom(N,i) traces: in four affine score parameters with coefficient of ||x||^2 fixed to -1, the N strict sign hyperplanes are in affine general position. All nonempty cells with a positive score at any point define real positive-radius balls; the all-negative trace also exists. In controls where the physical core itself is lifted GP, the split bank count is therefore exactly Pi(n+m)-Pi(n)-Pi(m+1)+2. This cardinality alone says nothing about the three-subset incidence structure; the actual individual masks below are checked.

## Literal exact controls

The standard-library `glue.py` uses the preceding packet's helper files `core.py`, `circuits.py`, and `limit.py` unchanged. For the whole sign bank (not just triples) it enumerates compatible extreme rays of the homogeneous score cone and includes a desired pattern iff those rays together certify strictness of every requested sign. Independently, it enumerates all support-minimal signed row dependencies of at most six rows and applies Gordan's strict-feasibility alternative to **every output sign pattern**. It checks the entire mixed sign system itself by both methods, and the actual finite ordinary-ball catalogue at each of two scales by both methods. The determinant polynomial leading-sign method (including the coefficient-sign row) certifies all ordinary arrangement signs stable thereafter. The fixed random seed generates only sample integer stocks satisfying the finite genericity assumptions, with all halo x-coordinates strictly positive. These are not tetrahedron-enclosing controls.

The exact results are:

| n,m | bypass | collapse | split | actual all traces | actual determinant polynomials |
|---|---:|---:|---:|---:|---:|
|4,4|14|31|118|163|126|
|4,5|14|57|185|256|252|
|5,4|29|31|196|256|252|
|5,6|29|99|434|562|792|
|6,5|55|57|450|562|792|
|7,5|97|57|640|794|1287|

All true trace labels, size histograms, determinant degree histograms, control coordinates, independent circuit counts and actual scale results are in `replay.json`. Run `python glue.py > replay.json` in the packet directory. Both tested finite ordinary stocks for each control have exactly the prescribed complete limiting catalogue, not merely a matching total. This does not extend the condition to arbitrary simultaneous non-generic degenerations or prove any unrestricted safe-five obstruction.
