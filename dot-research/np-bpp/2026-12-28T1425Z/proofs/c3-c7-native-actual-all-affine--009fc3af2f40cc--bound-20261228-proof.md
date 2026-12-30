# All actual affine exact-target cubes are bipartite fractional-component products

C3/C7, 2026-12-28. Pure structural classification linking the established half-integral feasible-point graph analysis and the newer universal affine template response method. This is about **affine subspaces consisting entirely of true exact words**, not the affine hull spanned by arbitrary true targets. No raw instance or generic half-integral acquisition. Prior C7 fractional pair graph/repair and root half-point trap work credited.

Let A be any actual proper square cubic incidence inventory, each material in three rows and each row of three distinct materials. A true exact word is x∈{0,1}^N with Ax=1 as integer equations. We work in physical coordinate bits, so no chart-offset ambiguity is needed for the statements.

## 1. Half-integral feasible points and the exact fixed-coordinate fiber

Let p∈{0,1/2,1}^N satisfy Ap=1 exactly. Partition its coordinates into I_0,I_1,F of zero, one and fractional values. Every actual row has one of precisely two types: (1,0,0) or (1/2,1/2,0), up to ordering. Construct G_F on the fractional material IDs, putting one distinct edge for each row of the latter type between its two fractional materials. Every fractional material occurs in three actual rows and each such row has exactly two fractionals, so G_F is a cubic multigraph (empty F allowed).

Consider the true exact words which fix all p-integral coordinates to their p-values. The integral-only rows are automatically satisfied. Every fractional-pair row requires the exact bits at its two endpoints to sum to one, i.e. the endpoints must have opposite Boolean values. Thus this fiber is nonempty iff every component of G_F is bipartite. If it is bipartite, choose a root and one bipartition parity label per component; assigning the root an independent bit and propagating equality/complement across the bipartition gives ALL possible exact words in the fiber. Indeed connectedness forces the propagation on every edge, and bipartiteness makes it consistent.

In particular the fixed-integral-coordinate fiber is exactly an affine product cube over GF(2) of dimension c(G_F), one independent bit per fractional component (dimension zero if F empty). Its support and complement choices are on disjoint actual coordinate components. The uniform mean of the entire cube is exactly p. No assertion that the cube is globally maximal under inclusion of other fractional supports is required; it is the complete true fiber of the stated fixed coordinates.

A useful corollary: such a half-integral feasible point p belongs to the convex hull of true exact physical words iff G_F is bipartite. If it is bipartite, averaging the two complementary choices over every component, or the whole product cube, realizes p. Conversely any convex representation of p by true 0/1 words fixes every coordinate in I_0 and I_1 (an average of binary numbers is 0 or 1 only if every positive-coefficient term has that value). Hence every participating exact word lies in the above fiber, which requires bipartiteness. This is an exact criterion specifically for half-integral feasible points, not a polynomial description of the entire integer hull or an arbitrary fractional rounding theorem.

## 2. Classification of every affine true-target subspace

Let L⊂GF(2)^N be a nonempty affine subspace all of whose binary vectors are true exact words. Parameterize L by a full affine cube of independent bits; each material readout is an affine Boolean function of those bits. Under the uniform distribution on L each coordinate either is constant or is a nonconstant affine bit and therefore takes 0 and 1 equally often. Its uniform real mean p is half-integral. Since every vector in L has real Ax=1, linearity yields Ap=1.

Each vector of L fixes the integral coordinates of p. Thus by §1, G_F is bipartite (any member of L colors it), and L is contained in the complete product affine cube of the fractional components. In particular

    dim L <= c(G_F).

This gives a structural classification: every affine exact-target family lies inside a cube formed from disjoint actual fractional pair components at its own half-integral mean. Correlations between those component bits may occur in the given smaller L, and its dimension need not be the component count. But every independent component choice is itself a true exact word, so the full fiber supplies an affine cube attaining the component count for that mean.

Conversely any half-integral feasible point with bipartite fractional graph gives exactly that true-target cube. No assumption that arbitrary true targets form an affine subspace is made; indeed their total affine hull may include many non-targets.

**High-girth dimension bound.** If the actual incidence girth is g>4, G_F has no parallel edge (that would produce a length-four incidence cycle), and is a simple cubic graph. Every cycle of length l in G_F lifts to an alternating actual incidence cycle of length 2l with distinct material vertices and actual row edges. Thus G_F girth is at least g/2. In a cubic graph of girth h, a breadth-first ball of radius r with 2r+1<h is a tree with at least 1+3(2^r−1) vertices (for isolated r=0 the bound is one). Taking r=max(0,floor(g/4)−1) ensures this condition for every fractional component. Therefore

    dim L <= c(G_F)
          <= N / [1+3(2^r−1)]
          = N * 2^(−g/4+O(1)).

In logarithmic-girth inventories this is a polynomial-sublinear bound on the dimension of every affine subspace consisting entirely of genuine exact words. It need not be polylogarithmic. It also says nothing of that form about the affine HULL of all true targets: the existing full-affine-span source examples are compatible with it. Distinct words in the fixed-coordinate cube differ by entire fractional components whenever a root choice changes, consistent with the earlier high-girth homogeneous support bounds.

## 3. Necessary and sufficient mean-point criterion for a universal affine template response

In the preceding symbolic template setting let H be any full binary affine cube of evaluations on the chosen template, with dimension h. For each template material the desired readout is a prescribed affine function f_i on H. We seek a universal affine map x_i(η) on **all** η∈H, fixing these functions and satisfying all actual integer rows exactly one for every η. No anchor coverage is assumed.

Every such response has a uniform real half-integral mean p with Ap=1 by the same constant-or-balanced argument as §2, whether or not the mapping is injective. The template coordinate means are fixed: constant zero/one functions require p_i=0/1, and nonconstant affine functions require p_i=1/2. The actual fractional graph of p is bipartite. Moreover each of its row edges requires the two affine endpoint functions to be complements identically on H. Thus, choosing a root in each component and a parity label π_i from a bipartition (zero at root), every nonconstant prescribed template function at vertex i fixes the required root function to

    f_i(η)+π_i  over GF(2).

All such induced functions in the SAME component must be equal identically on H, not just agree at one mode or have the same mean.

Conversely, suppose a supplied half-integral feasible p has the necessary template means, its fractional graph is bipartite, and every component's induced root requirements agree. For each component with a nonconstant prescribed template readout, take the implied root affine function, which is nonconstant; for components with no such fixed readout, choose any nonconstant affine function on H when h≥1. Give each fractional material the root function plus its parity π_i, and fix all integral materials as constants p_i. Every pair row then has complementary endpoints and zero third coordinate, and every integral row is exact, so each template mode gives a true exact word. The prescribed template readouts agree by the checks; the mean is exactly p because all chosen fractional functions remain nonconstant. If h=0, there is no nonconstant affine function, so a response with specified mean requires p integral. (If the mean is not prescribed, assigning constant roots to unanchored components could produce a different valid mean; the exact equivalence here is for a specified p.)

Thus universal affine template response with specified mean p is equivalent to these simple mean/graph/function-alignment conditions. The checks, including equality of affine coefficient functions on H, and the response construction are polynomial in actual incidence and template encoding. For a verified template normal span of actual labels, matching its material readouts matches its functional evaluation. Every resulting physical word is exact, hence is a genuine raw odd phase; no separate hidden coefficient glue is needed for this actual-row theorem.

This supplies an exact polynomial certification/backfill method from a **given** compatible half-integral feasible point, broader than the direct anchor-coverage theorem. It is not a theorem that a compatible half point can always be acquired by LP, nor that any chosen half point will work. An odd-cycle fractional component correctly rules out every universal affine response having that mean, and every exact target with its fixed integral coordinates. Another mean or a nonlinear response may succeed. This is exactly the distinction highlighted by the previous measured half-integral radial-trap controls. For fixed template, if some response exists then some compatible half point exists by necessity; mechanical search for such a point under broader conditions remains open.

## 4. Scope and positive analytic illustration

In the prior cubic synchronized anchor/pair cloud with rows (a_i,u_j,v_j) over a connected cubic bipartite anchor-group graph of size m+m, setting all a_i=0 leaves every pair u_j,v_j complementary independently. The half point with a_i=0 and u_j=v_j=1/2 is feasible, and its fractional graph has one two-vertex component with three parallel edges per group. The component classification gives an affine cube of dimension m, even though the complete target set also includes the separate all-anchor mode. The earlier proper cubic exact-repeat polynomial logarithmic-girth lift retains all repeated exact words and hence this affine cube; fractional components then contain the repeated material IDs rather than two base vertices. This illustrates why a cube-dimension bound at high girth need not be polylogarithmic, and why one must distinguish the cube from the larger affine hull. No new carrier or lift run.

The theorem is purely structural on exact physical rows and supplies a measured response check, not a general method for finding the required half-integral p, not an approximation statement for arbitrary box points, and not any unconditional NP⊆QP/BPP or fixed-gap solver result.
