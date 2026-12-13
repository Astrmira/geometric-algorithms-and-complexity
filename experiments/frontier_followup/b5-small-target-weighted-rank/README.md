# B5: sharp-order complete split rounds for sublinear residual targets, including heavy weighted rows

Scope: the branch's notes 23/134 model on the original joint (x,z) cube: every exact local parity hull and every odd-dependency cover cut are initially present. No B2 Hamming-weight constraints, solver running-time claim, general geometric-objective lower bound, or modified manuscript is implied.

## Upper bound: K−1 residual-only CG rounds

In any finite set-covering relaxation in [0,1]^m with rows sum(e in C) z_e≥1, take nonnegative integer costs w and an integer K≥1 no greater than the integer cover optimum. Then w·z≥K holds after at most K−1 Chvátal–Gomory rounds, hence after K−1 complete split rounds. The proof uses no added variables and no x directions.

For the proof replace w_e by min(w_e,K) if desired: a Boolean cover of clipped cost below K never picked a clipped coordinate, so clipping preserves the threshold premise. Write W for total clipped weight (or use original weights), q=W−K+1, and give e a purely notational w_e identical slots, each evaluating to z_e. W≥K and q≥1. For any q-slot subset T, let S be variables with no slot in T, including all zero-weight variables. Every positive-cost variable in S used all its slots in the complement, so its total cost counted with the other members of S is ≤K−1. Consequently S fails to hit some row C of the original instance. Every variable of C has at least one slot in T. Since z≥0, the T-slot sum is at least the C-row sum, hence ≥1 in the initial relaxation.

Inductively after j rounds every (q+j)-slot subset has sum at least j+1. For a set of q+j+1 slots, sum the q+j+1 known sub-subset inequalities omitting one slot each and divide by q+j. This yields the whole slot sum ≥(j+1)(q+j+1)/(q+j)>j+1. Even with repeated copies of a variable the left coefficients are integers (its multiplicity in the larger set), so CG rounding proves ≥j+2 one round later. At j=K−1 this is the whole objective; unclipped costs dominate the clipped valid conclusion. The same derivation is a split derivation because the integral-normal split below the rounded integer has an empty low side at the preceding relaxation.

The displayed family at any level is directly separable by sorting z_e and taking the requested number of smallest slots with capacities w_e; multiplicities can be stored compactly. This does not enumerate the whole CG/split closure or give a polynomial-time way to learn K or all initial odd rows. K=1 is already implied; K=0 is trivial. One round for K=2 can be necessary (three two-element rows on three variables, each z=1/2 before the round).

For a 3-XOR instance with residual bits, the weighted cover optimum of its odd-dependency rows equals the true weighted Boolean residual optimum. In one direction every actual error support hits each odd dependency (sum mod 2 of its error bits is 1). Conversely a hitting support S leaves a consistent system on rows outside S: by linear algebra any inconsistency would exhibit an odd dependency disjoint from S. Choose any satisfying assignment of the remaining rows; its residual support lies inside S and has no greater nonnegative cost. Initial Qeq contains all these cover rows, so the z-only derivation takes place inside the original joint model without a projected integrality assumption.

This result concerns this objective family and standard CG/split rounds. It does not equate them with bounded-pitch extended formulations. Related sources: [Bienstock–Zuckerberg on bounded-pitch covering formulations](https://optimization-online.org/wp-content/uploads/2004/08/944.pdf), and [Bodur–Del Pia–Dey–Molinaro on lattice-free/covering ranks](https://doi.org/10.1137/17M1149985). No literature priority claim is made.

## Lower bound: a nonuniform protected zero set for expensive equations

Assume the (s,1.9) vertex expansion of note 134, and let F be an arbitrary family of frozen-zero residual coordinates. Let d=min over odd dependency C of |C outside F|. For 0<a≤1/2 put B=2 ceil(1/a). If integer R≥0 satisfies

    5R ≤ floor(s/2),       a(d−(B+5)R) ≥ 1,

then the following joint fractional point is in SC^R(Qeq):

    x_i=1/2 for every i;  z_e=0 on F and z_e=a off F.

In fact the free component can be the entire box [a,1−a] off F. This is a witness in the existing relaxation, not an added budget assumption.

Reuse the closed sets J, parity-boundary lemma, single-seed closure step and occupied-edge bound of note 134: for k seeds with 5k≤floor(s/2), the closed set has at most 5k internal rows, new rows are linearly independent over F2 on newly exposed vertices and their row span contains no unit vector. Keep F permanently zero, even after its rows become internal. At depth k, the state now has a Boolean assignment of J compatible with these internal F constraints, residuals forced by that assignment on all internal rows, and fractional a or 1−a on free exterior rows. Additional exterior integral zeros *outside F* use the same Bk cap from note 134. In its large same-sign case round only free coordinates, so F stays zero and the extra zero budget shifts by at most B. In its small-support case use the same chosen seed to correct the parity of the unexposed x coefficients and the same biased affine-coset extension. Every newly internal row in F has its residual fixed to zero in that conditional system. Full row rank guarantees solutions for every such joint right hand side, including the simultaneous F constraints; no unit vector in the row span gives each newly exposed variable mean exactly 1/2 conditional on those values. Previously internal assignments are kept. New exterior zeros outside F again cost ≤B. Thus every descendant respects the fixed F coordinates, has the proper means and leaves the given split exactly as in note 134.

At terminal depth the local hulls hold by that same exterior-half-variable/parity argument. For any odd cut C only |E(J)|+Bk≤(5+B)R of its at least d outside-F coordinates can be below a. Its sum is therefore at least a(d−(B+5)R)≥1. Backward induction proves survival; convexifying the free box vertices gives the stated box. The objective of the low vertex is aW0, where W0=sum of original weights outside F. No fine bound on the weights inside F is used.

## Matching sublinear targets

In an expanding family with s=Θ(m), pick |F|≤s/2. Every odd dependency has size ≥s+1 (all nonisolated vertex degrees even, contradicting expansion otherwise), so d≥s+1−|F|=Ω(m). Let weights off F be nonnegative integers with W0=O(m); weights on F can be arbitrarily large integers. If the true weighted optimum is at least K, take a=K/(2W0). The assumption d>0 makes the subsystem on F consistent so OPT≤W0; thus a≤1/2. For K→∞ up to OPT, 1/a=O(m/K) and the two displayed inequalities admit R=Ω(K). The surviving low point has cost K/2<K, while the upper bound is K−1. Hence the exact order is Θ(K) in this model, also for K=o(m) that grows. Unit costs are the special case F empty. For a heavy-tail example, start with a fixed positive linear unit-cost optimum and raise costs arbitrarily on at most s/2 rows; the original integer gap persists and this lower bound ignores those enlarged weights. This is not uniform Θ(K) for every possible weighted instance, and does not prove protection of the full box at a=2/s for linear rounds.

Replay: python -B check.py | diff - CHECK.json. Exact finite controls check the slot arithmetic after merging repeated coefficients, the compressed separation rule, and independently the weighted parity/hitting equivalence. They are not a numerical attempt to approximate the full split closure; the rank statements are analytic.
