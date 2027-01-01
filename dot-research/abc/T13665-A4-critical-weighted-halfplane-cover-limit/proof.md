# A4 — Minimal multi-cover limit exists, exact weighted reformulation, and sharp nonuniform odd-strip subfamily

## 1. Global structural theorem

For d≥1 and integer k≥1, N(k,d) is the largest cardinality of an inclusion-minimal k-fold cover of R^d by finite proper open halfspaces. We can require the halfspaces to be distinct; nothing below depends on allowing multiplicities as identical sets. Nadler (1997), 'Minimal 2-Fold Coverings of E^d', DOI 10.1023/A:1004985022580, proved finiteness of N(k,d). See also Kim–Lew (2023), 'Leray Numbers of Tolerance Complexes', DOI 10.1007/s00493-023-00044-5.

A positive weighted finite family {H_i,w_i} is **critical at μ>0** if every x∈R^d has coverage Σ_{i:x∈H_i}w_i≥μ and every label i has some witness x_i∈H_i with coverage exactly μ. Equivalently it is a coordinatewise minimal feasible positive-weight assignment for coverage≥μ: there are finitely many membership traces, so if no tight trace contained i its weight could decrease slightly, and a tight containing trace prevents any decrease. Define its total weight W=Σ_i w_i.

Then the extended-real limit exists and satisfies

   lim_{k→∞} N(k,d)/k = sup_{k≥1} N(k,d)/k
                    = sup{W/μ : finite critical positive weighted halfspace covers}.    (1)

In particular for d=2 the previous sharp conjecture lim N(k,2)/k=4 is **equivalent to the exact universal inequality W≤4μ for every critical weighted cover**. The lower bound ≥4 for the limit follows from the earlier explicit odd/even strip constructions. The universal upper remains open; (1) makes a single finite strict weighted counterexample sufficient to disprove the asymptotic conjecture.

### Robust inward offsets, including witnesses on a boundary

Write H_i={x:a_i·x>b_i}, a_i≠0. For every label subset S whose total cover weight is less than μ, the complementary closed halfspace system

       a_i·x≤b_i for all i∉S

is infeasible. Otherwise a point satisfying it belongs only to labels in S, contradicting the cover. By the ordinary alternative for linear inequalities (Farkas), each such infeasible finite system admits nonnegative coefficients λ_i, not all zero, with Σ λ_i a_i=0 and Σ λ_i b_i<0. Normalize Σ λ_i=1. There are only finitely many such forbidden S. Choose ε>0 less than every strict certificate gap −Σ λ_i b_i. Independently increasing each b_i by any amount in (0,ε) preserves every infeasibility, hence preserves the whole weighted cover, uniformly even at infinity. This is a robust *shrink* of the open halfspaces, not an expansion that would inadvertently include a boundary-excluded witness.

At every chosen exact min witness x_i, every originally covering label has a strictly positive margin; shrink ε further below those finitely many positive margins. Then after the inward shifts each witness retains all the included labels, every previously excluded label stays excluded, and boundary exclusions now become strict. Thus every original membership trace at these witnesses, its exact minimum mass, and every weighted criticality certificate survive. If some coefficient copies have the same normals they can nevertheless get distinct strictly positive offsets arbitrarily close to the originals; there are only finitely many forbidden offsets creating identical sets (normalize common positive normal scales when checking collisions). No claim of genericity under arbitrary normal rotation is needed for this distinctness argument.

### Replication, real-to-rational and equality of limits

A rational weighted critical cover can be multiplied by a common positive integer to make the weights positive integers and μ integer as well (μ is the sum of rational weights at any one min witness). Replace weight a_i by a_i labeled copies. Their coverage and each exact witness count are precisely the integer-weight statements, and every copy is essential. Apply the robust inward shifts just proved to make the copies literally distinct while preserving every witness. Thus W/μ equals an attainable N(k,d)/k lower bound for that integer k.

For a real weighted critical cover, normalize μ=1 and fix one chosen tight witness trace per label. The finitely many actual possible membership sets impose rational linear inequalities Σ_{i∈T}w_i≥1, and the chosen witnesses impose equalities. Keep also the equalities for all constraints tight at the given real solution. The resulting affine subspace is defined over Q and nonempty, hence has rational points dense in it (Gaussian elimination supplies a rational parametrization). Approximate the real weights within this subspace, sufficiently closely to preserve positivity and all formerly strict inequalities. Criticality with the same tight witness traces persists, and the total weight is arbitrarily close. Therefore sup weighted ratio is exactly the sup integer ratio: one inequality is the preceding replication, the other is weights 1 on a minimal k-fold cover.

For the limit, fix any particular minimal k0-cover of n0 distinct halfspaces. A list of its exact min-depth witnesses, one per label, must contain at least two distinct points: if all were the same point, that point would belong to all n0 labels, so n0=k0; but a finite cover by n0 proper halfspaces cannot cover every point n0 times. (For k0≥1 a proper halfspace always excludes some point.) Hence this case is impossible. Replicate t times and make distinct by the robust inward shifts, preserving this finite list of witnesses at depth t k0.

For any residual r≥0, pick a linear function ℓ with two of the witness projections distinct. Choose an open empty gap between consecutive distinct projections of the finite witness list, with at least one witness strictly below and one strictly above the gap. For each of r pairs pick β<α strictly inside this gap, using distinct choices avoiding all previous halfspaces, and add the two proper open halfspaces {ℓ<α} and {ℓ>β}. Each pair covers the whole space including both boundary hyperplanes (their overlap is nonempty). Every chosen old witness belongs to exactly one member of each pair. Thus the augmented family covers everywhere at least K=t k0+r times and every old witness has exactly K memberships. All old copies are necessary at their witness, and each new halfspace is necessary at an old witness on ITS side of the gap. This includes both members of every pair. We obtain N(K,d)≥t n0+2r for all t≥1,r≥0. Taking K arbitrary large and r its remainder modulo k0 yields liminf N(K,d)/K≥n0/k0. Take the supremum over all k0 and maximal covers. The reverse limsup inequality holds by definition, proving (1) also when the supremum is infinite.

## 2. Robust odd strip pattern family, all weights allowed

Recall the prior actual minimal-cover construction (packet A4-minimal-multiple-halfplane-cover-linear-lower). Let r≥3 be odd and m=2r−1, and let n_j be equally spaced planar unit normals, t=π/m, A=(r−1)t. Form

      I_j={s:n_j·s>−1},  O_j={s:n_j·s<−b},

with max(1,cos(2t)/cos A)<b<1/cos A. The prior ratio lemma shows it is a minimal r-fold cover of size 2m=4r−2.

**Pattern theorem.** Its entire family of inclusion-minimal actual membership traces is exactly the following 2m patterns:

* every cyclic interval of r consecutive inward labels;
* for each outward label O_j, O_j together with the complement of the r-normal cyclic block centered at j, consisting of r−1 consecutive inward labels.

Every pattern is strict and persists in an open neighborhood of the actual coefficient data; all points of every cover in a sufficiently small such neighborhood still contain at least one of these same patterns. Thus nearby generic rational arrangements have exactly this inclusion-minimal trace family, not merely the same unweighted minimum.

Proof: At any slope nonnegative dot products give active inward labels, and strictly negative normal indices form a consecutive block with at most r entries; if at most r−1 are negative, the complementary inward block contains r consecutive labels. If exactly r are negative and some negative-index inward label is active, at least one extreme negative index is inward active (the negative dot-product magnitudes decrease toward the extremes), extending the nonnegative block of r−1 inward labels to a consecutive r-block. If none are inward active, the r-fold cover requires at least one outward active in the negative block. Its central normal achieves the largest negative magnitude: the angular deviation from the block's midpoint is at most π/2−A=t/2, smaller than half normal spacing t; r is odd. Thus that outward label is active along with the r−1 nonnegative inward labels, as desired. This argument includes zero projections and open-boundary signs.

The one-outward strict witnesses were proved in the earlier strip packet. To get a no-outward strict witness for each r-inward block, take the opposite direction to the midpoint of the complementary r−1 negative normals (the midpoint between its two central normals). Their magnitudes divided by radius range from cos((r−2)t) to cos t, and the other r normals are positive. Choose radius between 1/cos((r−2)t) and b/cos t. This is possible since

cos(2t)cos((r−2)t)−cos t cos((r−1)t)=sin t sin((r−3)t)≥0,

and b was chosen strictly greater than cos(2t)/cos((r−1)t). All complementary magnitudes lie strictly in (1,b), so exactly the desired r inward labels cover this witness. This proves all 2m patterns and exact minimality.

Robustness: on a compact disk every slope is strictly in all halfspaces of one of the finite patterns. The maximum over patterns of their minimum signed margins is continuous and strictly positive and has positive compact minimum, so persists under tiny perturbations. At infinity choose angular margin η so at most one original normal can be near perpendicular, and if one index j is near perpendicular, the other m−1 signs are exactly their strict signs at that perpendicular orientation. All far-index asymptotic signs force the corresponding I or O active uniformly beyond a sufficiently large radius, even with small independent coefficient perturbations. With no near index, use the forced sign blocks (r−1 negatives→r inward, r negatives→central outward plus complementary inward). With one near j, the other m−1 split into r−1 far positive and r−1 far negative; append the near index to the negative block at its adjacent end to form r consecutive indices. Its central normal is not j (r odd≥3), hence a forced far outward, and the complementary far positives give all r−1 inward labels. This same pattern is active regardless of the near-index membership. This uniformly covers infinity without needing the perturbed pairs to stay parallel. Together with compact robustness and strict witnesses, the claimed open trace stability follows. Rational tuples avoiding all finite proper degeneracy polynomial equations are dense in this open neighborhood.

### Exact weighted optimum for the full pattern family

Even allowing deletion of any subset of labels (zero weights), the maximum critical total normalized weight for this family is exactly

                          W_max = 2m/r = 4−2/r.                         (2)

This is stronger than reweighting the old strict witnesses uniformly. Normalize μ=1. Let x_i≥0 be the inward weights and y_j≥0 outward weights. A cyclic short block J_j of r−1 inward labels is attached to each distinct outward label (this is a cyclic bijection of indices). Pattern theorem says the feasible covering polyhedron is precisely

  Σ_{i∈B} x_i≥1 for all cyclic r-blocks B,
  y_j+Σ_{i∈J_j}x_i≥1 for every j,
  x_i,y_j≥0.

For a critical assignment (zero coordinates may be absent), every positive coordinate belongs to some fixed tight pattern inequality: any actual tight trace contains a minimal pattern, and positivity of a label means it must be in such a pattern since otherwise its weight would make the full trace strictly heavier. Choose one such tight pattern for each positive coordinate and set every initially zero coordinate fixed at zero. This defines a nonempty face of the covering polyhedron, on which each positive coordinate is bounded by 1 by its selected tight row. It is compact; every point remains critical in its positive coordinates. The linear total-weight objective attains its maximum at a vertex of this face, hence a vertex of the full covering polyhedron, with weight at least the original assignment. It suffices to bound these critical vertices.

At any such vertex y_j=(1−Σ_{i∈J_j}x_i)_+, because a positive y_j occurs in only one minimal inequality (otherwise could vary it); if y_j=0 that constraint already holds. Eliminate the positive y_j using this equality. Let s be the count of positive x positions on the cyclic m-index support, listed in their circular order. Tight constraints on those s variables come from r-blocks and from short (r−1)-blocks with y_j=0; all their positive-support subsets are cyclic consecutive intervals of weight exactly one. The equalities must have rank s: otherwise perturb the positive x support in a common nonzero null direction, adjust the positive y_j by the negative change of their J_j sums, keep zeros fixed, and choose both signs sufficiently small to preserve positivity and all other inequalities with strict slack. This contradicts vertexhood.

Distinct tight support intervals form an inclusion antichain, since a proper superset of another tight interval would weigh strictly more than one. A proper nonempty cyclic interval has a definite start; at most one per start can belong to such an antichain. A whole-support tight set cannot coexist with any proper tight interval and would give rank 1; s=1 is infeasible since there are r-blocks missing any given single support index (m>r). An empty interval cannot weigh one. Thus there are at most s tight interval sets, and rank s forces exactly one starting at each support position. Let t_i be its number of support indices. The interval starting at i+1 cannot fit properly inside the preceding one: t_{i+1}≥t_i in cyclic support order, hence all lengths have one common t<s. Subtracting successive sum-one equations gives x_i=x_{i+t} in support coordinates. If gcd(s,t)>1, the variables constant in each of its orbits have at least one nontrivial null perturbation (each t-block includes exactly t/gcd(s,t) positions from each orbit), again contradicting rank s. Therefore gcd(s,t)=1 and each positive x equals 1/t.

Write the s successive cyclic gaps between active original indices as g_i≥1, Σ_i g_i=m. Every t-consecutive-active interval can be supported in one original tight block of length r or r−1. Its maximum possible length while avoiding the previous and next active indices is

      g_{i−1}+g_i+...+g_{i+t−1}−1.

It must be at least r−1, so every cyclic sequence of t+1 consecutive gaps has sum at least r. This proves s r≤(t+1)m, hence s≤2t+1 for m=2r−1. It also forbids any original r-block from containing t+2 active positions (their span would consist of t+1 consecutive gaps summing ≤r−1). Every original r-block must contain at least t active indices by its feasibility constraint; their mean count is r s/m.

Let a_j denote the number of active original indices in J_j. Then y_j=(t−a_j)_+/t and Σ_j a_j=(r−1)s.

* If s≤2t, every J_j has a_j≤s−t≤t because its complementary original r-block has at least t. Hence

   W = [s + m t −(r−1)s]/t = m−(r−2)s/t ≤ m−(r−2)m/r=2m/r,

  using r s/m≥t.
* If s=2t+1, every r-block has either t or t+1 active indices by the gap constraint and feasibility. The number of r-blocks with exactly t is m(t+1)−r s=r−t−1. These are exactly the complementary J_j with a_j=t+1; other J_j have ≤t. Correcting the previous linear deficit formula by one for each of these blocks gives

    W=m−(r−2)s/t+(r−t−1)/t=2+1/t≤3<2m/r,

  since r≥3.

This exhausts the actual critical vertices, even when many inward/outward weights vanish. Uniform weight 1/r for every one of the 2m labels attains normalized coverage 1 with every label necessary, proving (2). It is an exact weighted solution for the whole robust odd strip subfamily, not the unrestricted weighted halfplane-cover inequality.

### A tempting integrality principle fails unboundedly

It is false that one can prove W/μ≤4 by always choosing only four minimum-depth witnesses whose union hits every essential label. In the odd strip family every minimum unweighted trace has size r and equals one of the 2m patterns, hence has at most one outward label. There are m outward labels, all essential. Thus at least m minimum witnesses are necessary to cover all labels. The m one-outward patterns cover both types (the r−1 inward companions rotate around all inward labels), so the exact minimum witness covering number is m=2r−1, growing without bound despite the weighted critical optimum 4−2/r. This is a true physical arrangement obstruction; the asymptotic ratio conjecture would have to arise from a genuinely fractional or different mechanism, not a bounded integer number of minimum witnesses.

## 3. Native exact controls

The Python verifier uses integer/rational actual geometry. For five odd strip stocks r=3,5,7,9,13 it enumerates all strict sign traces from every rational halfplane-line intersection (all tied subsets are feasible by generic nonparallel lines), constructs strict min witnesses outside both tied boundaries, and proves that the entire inclusion-minimal trace family matches the 2m patterns. Total 2309 actual intersection vertices, 138 minimal trace patterns. Exact minimum witness cover values 5,9,13,17,25 follow from the checked patterns and literal one-outward incidence.

For replication it computes the minimum positive kth margin over the full original affine-margin comparison arrangement (pointed cells, finite vertices, linear objective on each); uses distinct inward fractional offsets smaller than this exact gap and every witness margin; then pads with actual complementary overlapping pairs. It independently enumerates all cloned/padded halfplane arrangement vertices, including parallel copies, and checks all original strict witnesses retain exact K count and cover every label. Six cases (K=6,10,14,10,16,22; n=20,32,44,36,56,76) with 6358 cloned/padded vertices and 32238 original comparison-margin vertices. Nonuniform rational baseline two opposite overlapping pairs of weights 2/3 and 5/7 yields 58 distinct halfplanes after denominator clearing, exact depth29 and all necessary, 840 vertices (ratio2).

Separately, the smallest odd template m5 is independently checked by exact Gaussian elimination over every possible support and candidate tight-interval system (787 systems,12 critical vertices, maximum10/3), without assuming their uniformity. Uniform-support enumeration with full tight-start tests at m5,9,13,17 covers 137130 feasible active supports and 407011 support/t cases, finding 4183 critical vertices, including 4135 odd-support vertices satisfying the exact 2+1/t formula. Maxima are 10/3,18/5,26/7,34/9. These finite controls supplement the infinite interval-vertex proof; the latter does not depend on finite enumeration or floating optimization.

No universal upper W≤4μ for arbitrary critical covers is asserted.
