# Symmetric Schur boundary response for ordinary B5: positive walk expansion, exact self detection, and fractional matching

## Scope

This is an exact algebraic invariant of the ordinary B5 physical comparison/matching model, including arbitrary nonbipartite old relations and even comparison inputs that fail the no-self condition. There is no algorithm or price reduction claim in this packet. The support proof itself does not even require planarity; later geometric reduction would need to retain actual plane comparison edges, hidden pairing and no self.

Let U be the old roots, V the hidden literal poles, |V|=2t. The involution v↦v* on hidden poles is the actual given matching. The old mate x* is a terminal negative literal, not a physical pole in V; old positive x has only outgoing implications and old negative x* only incoming. Each physical comparison edge p-q contributes the two arcs p→q*, q→p*. By the ordinary model direct old-old comparisons are forbidden.

Put an independent formal variable x_e on every comparison edge, and an independent positive (or formal invertible) weight w_i on every matching edge. Write M for the symmetric matching-pole matrix on V: M_uv=w_i if u,v are the i-th matched poles, otherwise zero. It is invertible, with (M⁻¹)_{v,v*}=1/w_i and all other entries zero. Write X for the symmetric hidden-hidden comparison adjacency on V with entry equal to the sum of variables x_e for comparisons at that pole pair; K for the old-hidden comparison adjacency with rows U and columns V. Use no old-old comparison terms.

Define the symmetric response
  R=K (M−X)⁻¹ Kᵀ.

We work first over the formal power series ring in the comparison variables with Laurent coefficients in the matching weights. Since M is invertible, the inverse exists formally at comparison weights zero.

## 1. No cancellation: exact alternating walk expansion

**Theorem 1.** The entry R_xy is the sum of the monomial weights of all finite literal walks from old positive x to old negative y*. A comparison contributes its variable x_e and each passage through a matching pair contributes the reciprocal w_i⁻¹. Every coefficient in the comparison variables is a Laurent polynomial with nonnegative integer coefficients in the inverse matching weights. Consequently
  R_xy≠0 iff x reaches y* in the original literal implication graph,
  all diagonal entries R_xx vanish iff the original graph has no old self relation.
For an exact no-self witness of H, this symmetric matrix has support precisely H off the diagonal and zero diagonal. These are exact identities, not generic sign heuristics.

Proof. Factor
  M−X=(I−X M⁻¹) M,
so
  R= K M⁻¹ (I−X M⁻¹)⁻¹ Kᵀ
   = Σ_{j≥0} K M⁻¹ (X M⁻¹)^j Kᵀ.

Inspect an entry of a term. The initial K is a comparison x→p at a hidden physical pole p. The next M⁻¹ carries p to p* with reciprocal matching weight; this is exactly the literal implication x→p*. Each X M⁻¹ factor is one further hidden comparison from the currently held literal state u to a pole v, followed by its actual matching arc to v*, equivalently the literal implication u→v*. The last Kᵀ gives the comparison from the final hidden state to old physical y, i.e. the literal terminal implication to y*. No matching passage occurs after an old target, nor before the old source. There is no intermediate old literal: old positive has no incoming implication, old negative no outgoing, and the series factors in between have only hidden indices. Every old-to-old literal walk must start and end by comparisons because old-old comparisons are forbidden, so the expression includes exactly all such walks. The term with j factors has j+2 comparisons and j+1 matching passages.

All matrix products sum products of nonnegative monomials; M⁻¹ entries are either zero or one reciprocal matching weight. If several different walks have the same comparison monomial, their coefficients add and cannot cancel. No orientation of a local cycle or Pfaffian sign is needed. A nonzero entry therefore certifies a walk. Conversely any directed literal reach can be witnessed by a finite literal path after removing repeated *literal states*, so contributes a monomial. That path may use opposite states of the same physical hidden pair if self is possible; we do not assume a simple physical projected path. The formal expansion deliberately includes such walks and all cycles/revisits. In particular a self walk x→x* contributes with positive coefficient just like any other reach. This is the key difference from retaining only ordinary perfect matchings or a skew Pfaffian support.

Symmetry follows either because M−X is symmetric and its inverse symmetric, or by contraposition of the entire walk (reverse order, replace each hidden state by its mate, with the same comparison and matching multipliers). ∎

**Real specialization.** Take arbitrary positive finite matching weights. Take all comparison weights strictly positive and sufficiently small that the nonnegative matrix X M⁻¹ has spectral radius less than one, e.g. its maximum row sum less than one. Then the Neumann series converges absolutely, each entry of R is nonnegative, and it is strictly positive iff a literal walk exists. The same exact support/no-self assertions hold for every such real specialization, with no possibility of numerical sign cancellation. The matrix (M−X) is invertible in this region. This does not assert positivity for arbitrary large comparison weights beyond the convergence domain.

If t=0 then there are no allowed comparisons, R=0 and all assertions are vacuous. Parallel comparisons, if physically permitted, are represented by summing their formal variables, while a comparison between two already matched poles gives an innocuous literal self-loop term; neither changes the correspondence.

**Finite support degree.** The hidden literal state space has 2t states. A shortest path from old x to old y* uses at most 2t distinct hidden states, hence at most 2t+1 comparisons. Thus a supported entry has some nonzero coefficient of comparison degree at most 2t+1. This is a finite formal certificate, not a bound on the number of all walks.

## 2. Fractional matching determinant bridge (independent algebraic corollary)

Form the zero-diagonal symmetric matrix indexed by V then U
  A = [ M−X   −Kᵀ ;
        −K     0  ].
The old Schur block is −R. Treat all weights for distinct physical matching/comparison edges as independent variables in this determinant argument (one can subsequently specialize the positive matching weights, because Theorem 1 support is invariant under that choice). The graph on these physical vertices is exactly the comparison-plus-matching graph.

For any selected old set S⊂U, let A_(V∪S) be its principal submatrix including all hidden poles. It has
  det A_(V∪S) = det(M−X) det(−R_S).
The hidden factor is not identically zero, because at zero comparison variables it is det M.

**Lemma.** For any such zero-diagonal symmetric adjacency matrix with independent undirected edge variables and fixed signs, the determinant is not identically zero iff the undirected graph admits a fractional perfect matching (nonnegative edge weights summing to one at each vertex).

Proof. Expand the determinant by permutations. A nonzero term has no fixed point and gives a vertex-disjoint cycle cover, with 2-cycles allowed on an edge. Forget directions: the resulting monomial determines a degree-two undirected multigraph on the vertices, uniquely decomposed into doubled-edge components and simple cycles of length at least three (if parallel edge variables are allowed, a two-vertex component may use two different parallel edges). All permutations contributing that same monomial have the same cycle lengths; hence the same permutation sign and the same fixed edge-weight sign product. Reversing an undirected simple cycle preserves the determinant sign. Thus a permitted cycle-cover monomial cannot cancel. A cycle cover gives a fractional perfect matching by weights 1 on doubled edges and 1/2 around simple cycles. Conversely any fractional perfect matching gives fractional doubly stochastic edge weights in the bipartite adjacency double-copy (left/right copies of each vertex), by putting an edge weight in both corresponding directions. Hall's inequality follows by summing the outgoing weights of a left subset, hence a perfect bipartite matching exists. It is a permutation cycle cover of the original adjacency. This proves the lemma. The double-copy here is only an abstract matching argument; we do not assert a plane embedding of it. ∎

For singleton S={x}, det(−R_S)=−R_xx. Consequently the induced graph on hidden poles plus old x admits a fractional perfect matching iff the original signed literal graph has a self relation at x. For a two-element S={x,y} in a no-self witness, det(−R_S)=−R_xy², so that induced graph has a fractional perfect matching iff the old demand x-y exists. These are exact host-graph structural tests. If a self exists, the two-element determinant has additional diagonal terms and the pair equivalence is not asserted. These results give a symmetric determinant rederivation of the fractional interpretation; no novelty claim about the classical alternating/fractional matching characterization itself. More generally the identity for all S determines generic principal-minor support of R from fractional perfect matchability of the actual induced host, not merely from the pair support H.

## 3. Explicit ordinary matching/blossom obstruction detected by the diagonal

Consider old root o0 (and an isolated o1 for a disk rim) and two paid pairs (a+,a−),(b+,b−). The comparison edges are
  o0—a+, a−—b+, a−—b−.
Draw the triangle on a−,b+,b− (with matching edge b+—b−), and the stem from o0 through a+ (matched to a−). This is a plane physical graph; an explicit rotation is
  o0:a+ ; o1:empty ;
  a+:o0,a− ; a−:a+,b+,b− ;
  b+:a−,b− ; b−:b+,a−.
The actual outer-rim rotation audit gives 8 vertices, 9 edges, 18 darts and 3 faces.

There is a literal self path o0→a−→b−→a+→o0*. The physical projected walk uses matching pair a in two opposite directions (the stem) and crosses the odd triangle blossom. In particular it need not be a simple augmenting path in the underlying matching graph. The ordinary graph induced by one old and all hidden poles has odd cardinality (no integral perfect matching), but has fractional perfect matching of weight one on o0-a+ and one-half on each triangle edge. If one duplicates o0 into two independent old clones each attached to the same a+, there is still no integral (nor fractional) perfect matching covering both clones and all hidden poles: each clone would require weight one at the same single neighbor. Thus even a naive duplicated-port perfect-matching test can miss the original literal self.

By Theorem 1 the diagonal response R_00 is strictly positive. With unit matching weights and the three comparison weights 1/14,2/14,3/14 respectively, the exact rational response is R_00=3/9604 and R_01=R_11=0. The leading comparison degree is four, with two opposite triangle walks whose total integer weighted coefficient is 12 before the denominator scaling. Native replay checks literal self, determinant-support fractional singleton characterization, both clone failures and this exact rational response. This small example illustrates the precise additional information a diagonal-sensitive symmetric response retains, without making claims about ordinary matching signature realizability in larger graphs.

## 4. Gauge and the remaining price gap

After assigning unit matching weights, there is a t-dimensional hidden gauge: pick a positive multiplier d_v at each hidden pole with d_{v*}=1/d_v, and d_x=1 at all old roots. Multiply every comparison edge weight x_uv by d_u d_v. In matrix terms X' = D X D, K'=K D, where D=diag(d_v), and D M D=M. Thus M−X' = D(M−X)D, whence K'(M−X')⁻¹(K')ᵀ = R. Moreover X'M⁻¹ is similar to X M⁻¹, so convergence/positivity is unchanged. If every connected physical component meets the old boundary (as in all-productive witnesses), this gauge action is free: if it fixes every comparison then d_u d_v=1 along comparisons, and by construction the same condition holds along each matching edge. Propagation from d_old=1 along the connected graph forces all hidden multipliers to one. Thus the rational response family with C comparison parameters has algebraic dimension at most C−t, and at most m on a valid exact H (all other old pair coordinates and diagonals vanish identically).

This is an upper dimension bound, not a price bound. A tempting precise research conjecture is that for some least-price physical B5 witness the generic dimension of this symmetric response family is at least its number t of paid banks. If true, combining with its m-supported symmetric coordinates would give t≤m even nonbipartite. The exact walk expansion and free gauge do not establish the lower dimension bound: several walk monomials in one response coordinate may encode fewer observable parameters, and positive-dimensional fibers need not permit a physical edge reduction. No generic rank or general reduced-representative theorem is claimed here.

## 5. Related primary network theories and explicit barriers to importing them directly

A symmetric matrix R always gives a Lagrangian graph subspace in the usual symplectic vector space (graph of a symmetric linear map). There are beautiful positive network parametrizations of a special Lagrangian Grassmannian: Rachel Karpman, *Total positivity for the Lagrangian Grassmannian*, https://arxiv.org/abs/1510.04386, Section 5, uses reflection-symmetric bipartite plabic graphs with a distinguished diameter and reversed colors. But symmetry of R alone does not put the present matrix in that totally nonnegative locus with a geometry-preserving boundary split. A direct chart interpretation that uses one source and one sink copy of each old root and takes its fundamental exchange support to be the entries of R would require the doubled pure support. Already H=K4 is feasible ordinary B5 and has R with all off-diagonal entries positive and zero diagonal. The doubled pure exchange support is the crown K4,4 minus a perfect matching, which the earlier mixed convex rectangle nerve/Dowker theorem proves cannot be physically realized in any pure circular order (equivalently it cannot be the fundamental exchange support of a positroid, by the pure reduced-plabic bridge). This blocks the naive TNN Lagrangian-chart/double-cover inference. It does not rule out a different signed, partially positive, or nonstandard chart theory.

Pavel Galashin and Pavlo Pylyavskyy, *Ising model and the positive orthogonal Grassmannian*, primary https://arxiv.org/abs/1807.03282, relate planar ferromagnetic Ising boundary correlations to nonnegative orthogonal Grassmannian cells and reduced medial graph parameterizations. Their boundary correlations have a different support condition: for strictly positive coupling edges, the spin correlation of two vertices is positive iff they are in the same connected component (from the high-temperature expansion, since a path gives a positive even-parity-with-two-exceptions term and no such term exists across components). Thus using only pair-correlation zeros from that model gives disjoint complete components, not general B5 demand relations. It cannot be a direct replacement for the diagonal-sensitive alternating response.

Classical positive-conductance circular planar electrical response theory (E. B. Curtis, D. Ingerman, J. A. Morrow, *Circular planar graphs and resistor networks*, 1998, DOI 10.1016/S0024-3795(98)10087-3, primary https://sites.math.washington.edu/~curtis/cim.pdf) has powerful critical graph reductions and circular-minor positivity. Its response matrices are symmetric with zero row sum, signed nonnegative circular minors and off-diagonal conductance convention (up to overall response sign). The present R is not such a response matrix (it has zero diagonal and instead nonnegative off-diagonal entries), and even replacing it by the Laplacian diag(R1)−R cannot give a general bridge. For example the pure feasible K2,2 with circular order sources 1,2 then sinks 3,4 has R13,R14,R23,R24>0 and R12=R34=0. The circular minor with rows 2,3 and columns 1,4 of that Laplacian has determinant −R24 R31<0 in this order (the boundary order 2,3,4,1 is circular). Thus it violates the positive electrical response criterion. The known reduced electrical graph theorem does not apply directly, even to that pure case. General signed Gaussian/Schur network reductions would have to preserve the very specific positive matching, negative comparison, zero old self and plane physical structure; the published models above do not by themselves furnish that step.

These primary parallels justify investigating a diagonal-sensitive symmetric reduction for general B5; they are not a claim that no relevant reduction exists, nor an assertion that the general price conjecture is solved.

## 6. Exact native controls

The self-contained Node.js replay includes the prior ordinary B5 plane Euler/rotation and literal BFS routines, exact small signature-family solver and rational chord layouts. Final runner responsePacket:
  node replay.js small
  node replay.js default

For each physical graph, independently compute the truncated coefficients K M⁻¹ (X M⁻¹)^j Kᵀ with matching weights one and distinct positive integer comparison multipliers, and separately propagate weighted walks in the original literal implication graph. All old-pair coefficients agree exactly by BigInt, including diagonals for inputs with actual self. The series goes through comparison degree 2t+1, and its nonzero support agrees with independent literal BFS. For smaller banks compute the actual inverse at a sufficiently small exact common rational scale and verify its symmetric entries are nonnegative and vanish exactly at absent old reaches. Also independently test fractional matchability of the actual induced hidden-plus-old-singleton graph by a bipartite-copy matching algorithm and, for no-self inputs, of every selected old pair. These support tests use no floating tolerance. The explicit stem blossom and the two cloned old roots are checked separately by actual plane audit and exact matching algorithms.

Default: all labelled feasible ordinary fixed-circle graphs on n≤5 (excluding the empty demand case), additional 350 arbitrary rational chord signed inputs (215 no-self and 135 with literal self; all physically plane), 954 total stocks, 5,231 old roots, 3,648 paid pairs and 9,818 comparison edges. There are 317,502 exact matrix-versus-literal coefficient assertions (60,755 nonzero) with max coefficient bit length 277; 460 actual self diagonals detected, 827 exact rational inverses with 8,308 strictly positive entries, 460 fractional singleton positives and 9,182 fractional no-self old-pair checks (4,058 positive). The graph plane rotation is checked independently even for invalid self inputs; these are not claimed valid B5 witnesses. The exact native summary includes the small and default outputs and explicit blossom data.
