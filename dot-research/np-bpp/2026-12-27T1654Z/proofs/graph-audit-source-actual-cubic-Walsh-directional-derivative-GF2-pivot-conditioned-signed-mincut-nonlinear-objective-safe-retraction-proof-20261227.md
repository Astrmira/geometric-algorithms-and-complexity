# Actual OR3 nonlinear objective retraction by pivot-conditioned Gaussian directions and signed quadratic cuts

2026-12-27. This is an objective-preserving nonlocal canonicalization of the actual recovered ordinary source. It is not a universally available direction, a generic low-rank theorem, or a native solver.

Let F(x) be the exact number (or nonnegative rational weighted number) of unsatisfied actual OR3 source clauses. Keep all original physical/source owner multiplicities in this sum. The actual source-to-native witness map is separate: in the verified Petrank source the local selector minimum is exact source F, and the known physical legal backfill bounds apply to that exact source word in their stated compiler/lift domains.

## 1. Actual Walsh derivative and verified pivot criterion

Use spins z_i=(-1)^x_i∈{-1,1}. The indicator that a positive literal is false is (1+z_i)/2, and for a negative literal it is (1-z_i)/2. Multiplying these three factors gives exactly its unsatisfied-row indicator. Expand and aggregate the actual weighted row terms to

F(z)=sum_{I: |I|≤3} a_I prod_{i∈I} z_i.

All coefficients are exact rationals, with signed cancellations across repeated scopes handled in the aggregate. Existing safe coordinate pins can be substituted first, yielding a restricted cube and the same true objective.

For any flip direction u∈GF2^n on free source variables, z^u_i=(-1)^u_i z_i, the true objective difference is

Delta_u(z)=F(z^u)-F(z)=-2 sum_{I: |I|≤3, |I∩supp(u)| odd} a_I prod_{i∈I} z_i.

In particular u in the binary kernel of the actual ternary scope incidence matrix removes every cubic term. More generally one can use only the NONZERO cubic coefficient supports after aggregation, which may be fewer than the actual ternary rows. Even more generally, for a designated pivot v and one undesired phase z_v=b∈{-1,1}, require only the cubic supports NOT containing v to have even intersection with u. Cubic terms containing v become quadratic upon fixing z_v=b. Thus the exact restricted polynomial Delta_u|z_v=b has degree at most two. Require u_v=1 and u_i=0 for all previously pinned variables, so the flip carries the undesired pivot phase to the desired phase and preserves old pins.

For each pivot this sufficient direction constraint is an explicitly constructible affine binary Gaussian system: rows of the actual aggregated cubic supports not containing v, together with the pivot equation and old coordinate pins. If infeasible, this acquisition rule has no direction for that pivot; this does not exclude other methods. A deterministic finite candidate family can use one particular solution and that solution plus each basis vector of the homogeneous kernel (or any other explicitly bounded set of affine combinations). No claim is made that these polynomially many trials contain a useful direction. Alternatively any proposed flip can be checked by expanding the actual restricted Delta and seeing whether all cubic coefficients cancel.

If the exact upper bound max_{z_v=b} Delta_u≤0 is certified, define the map that flips u only on phase z_v=b and leaves every other word unchanged. The map preserves every old pin, sends all words into z_v=-b, and never increases physical/source objective F. Therefore min F on the whole current cube equals min F on the desired pivot half. This holds for arbitrary starting words, not just targets, and in particular preserves existence of exact solutions plus the optimum weighted defect. If the verified bound is instead max Delta≤epsilon, the same map loses at most epsilon in the objective; sequential such approximate pins have additive loss on an original optimum by applying the maps one at a time (but do not automatically preserve exact feasibility). All pins must be checked on the current restricted actual cube.

## 2. Exact signed quadratic optimization certificate

Write the restricted derivative as d0+sum_i d_i z_i+sum_{i<j} d_ij z_i z_j. This is a genuine quadratic objective on the unpinned truth variables. Check whether there are signs eta_i in {-1,1} satisfying eta_i eta_j=sign(d_ij) for every nonzero pair coefficient. This is a signed graph parity system solved by ordinary breadth-first propagation, including all cycles; zero pair coefficients impose no condition. With z_i=eta_i t_i, each pair coefficient becomes |d_ij|≥0. Thus maximizing Delta is equivalent to minimizing a submodular binary energy -Delta in t coordinates. With Boolean coordinates y_i=(1-t_i)/2, each negative pair contributes -|d_ij|+2|d_ij|·1[y_i≠y_j], and the linear spin terms become unary affine costs. Shift unary costs by known constants to make their cut capacities nonnegative, represent the disagreement by an undirected capacity (or opposite directed arcs), and minimize by one ordinary source-sink mincut. Exact rational capacities can be scaled to integers of polynomial bit size. The constant offsets recover the exact maximum of the original restricted derivative. Hence the preceding ≤0 (or measured epsilon) certificate is exact, not a relaxation.

A failed gauge or a positive maximum for one direction is only failure of that candidate. Neither implies that the source is unsatisfiable or that no other safe direction exists. The degree-two condition and gauge are sufficient for this mechanical verifier, not asserted necessary. A verifier can also certify the upper bound by another exact oracle if available. Existing signed vertex deletion/backdoor methods can be used on the derivative if explicitly verified; no small such modulator is presumed.

When u intersects every remaining proper ternary source row in zero or two coordinates, Delta has an additional exact structure: every surviving monomial has odd intersection with supp(u). After cubic cancellation, all quadratic terms have precisely one endpoint in supp(u), all other monomials are linear terms on supp(u). Hence the quadratic interaction graph before fixing the pivot is bipartite between the flipped and unflipped coordinates, though its coefficient signs need not be balanced. Conditional on all unflipped spins, maximization over the flipped nonpivot spins is explicit: if Delta=sum_{i∈supp(u)} z_i L_i(z_unflipped), with each L_i affine, the maximum on pivot spin b is b L_v + sum_{i≠v}|L_i|. This can sometimes provide a simpler actual certified upper bound; no general efficient maximization of this last convex expression over the unflipped cube is claimed.

## 3. Strict proper actual source countercontrol to individual pinning

Take five actual distinct proper source clauses, each weight one:

(¬v ∨ w ∨ a), (¬v ∨ w ∨ ¬a),
(v ∨ ¬w ∨ b), (v ∨ ¬w ∨ ¬b),
(v ∨ w ∨ z).

The actual truth variables v,w each occur five times with three positive and two negative occurrences; the auxiliary variables a,b occur twice each, and z once. Thus this is an ordinary bounded-degree proper source, NOT a claim all its variables meet an exact5 regularity condition.

The first two clauses contribute exactly 1[v=1,w=0] for all a, because when that condition holds exactly one of the two complementary a literals is false, and otherwise both clauses are satisfied. The next pair similarly contributes 1[v=0,w=1] for all b. The fifth contributes 1[v=w=0,z=0]. Therefore the actual objective, for every one of the 32 truth assignments, is precisely

F=1[v≠w]+1[v=w=0,z=0].

Flip both v,w as the direction u. Every actual scope intersects u twice, so it satisfies the full cubic kernel condition. On the undesired v=0 phase this flip leaves the disagreement term invariant and removes the second term if present, never creating it. Hence Delta=-1[w=0,z=0]≤0, strictly negative when w=z=0. The restricted derivative is a single quadratic product, automatically compatible with a signed gauge. The coupled map safely pins v=1, yielding an actual global optimum on that half without knowing a target.

Neither individual constant pin of v nor of w is pointwise objective-safe. With v=w=0,z=1, the objective is zero, but changing just one of v,w to 1 makes it one. With v=w=1, independently of z, changing just one to 0 likewise changes zero to one. This directly distinguishes the coupled objective retraction from the rule that one individually changing coordinate must be universally harmless. It is not a hardness example; the small source is easily solved.

## 4. Mechanical process and scope

At each iteration compute the exact restricted polynomial from original weighted rows. For each free source pivot, each desired phase, and the prescribed polynomial-size Gaussian direction family, check the true restricted derivative and gauge; find exact max by cut; accept a safe pin only when its nonpositive bound is certified. Then substitute it into the source objective and repeat. There are at most n accepted pins, each with an actual globally optimum-preserving map. Every final optimum of the residual objective is an actual original source optimum after simply restoring these pins. If no candidate works, stop; the residual can still have its full difficulty. A restricted source may have trivial direction choices or frustrated derivatives, and no universal bound on progress is claimed.

This is distinct from pinning a linear physical weight on a GF2 odd affine chart: here the true source objective is nonlinear cubic, the particular direction makes its pivot-conditioned difference quadratic, and the verified signed cut computes the exact worst-case objective change over a full actual half cube. All terms, multiplicities, and decisions are from actual source clauses. No hidden truth word is used, no fixed benchmark retuned, and no statement of universal NP inclusion follows.
