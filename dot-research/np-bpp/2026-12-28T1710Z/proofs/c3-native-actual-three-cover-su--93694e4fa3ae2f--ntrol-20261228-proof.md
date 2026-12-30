# Cographic quotient gain bonds acquire paid raw homology

## 1. Setting and distinction

Continue the actual three-cover paid surface homology framework. Let V=Z/B be ordinary binary L/R cohomology, and J<=V the actual raw homology image of a target-containing raw odd chart. A verified bank has distinct indexed **actual ordinary even material words** z_e in Z, e in an item set E. These may be actual simple cycles or explicitly verified cocycle bundles. Each has homology label lambda_e in V, physical material support, and nonnegative additive cost w_e bounding its physical payment. For bundles not known to be balanced simple cycles, one safe additive choice is

    w_e = touched U rows + 2*(touched L rows+touched R rows),

since the support union's 4 min of its two shore touch counts is at most twice their sum. For a simple bipartite cycle, or a disjoint union of such cycles with equal touched counts on the two shores, this agrees with the earlier U-plus-four-times-one-shore bound. The theorem requires only verified original support costs that safely bound joint actual payment, not a particular representation of the ordinary cocycles.

The quotient label matrix q_e=lambda_e+J in V/J is acquired by binary linear algebra. We previously treated the case where its kernel is the even-edge (cycle) space of a verified graph. Now suppose a different, **cographic** representation is supplied or mechanically verified: there is an ordinary undirected graph X with edge identities indexed by the bank E such that

    ker [q_e] = binary cut space of X.                    (1)

That is the binary circuit-space characterization of the cographic matroid represented by the quotient labels. It is an exact checkable certificate: verify that every vertex-star cut vector is in the quotient matrix kernel and that the cut-space dimension |V(X)|-components(X) equals the matrix kernel dimension |E|-rank[q_e]. No general acquisition of such a representation on arbitrary data is asserted. Loops/parallel edges are allowed with their original indexed identities; graph loops never occur in a cut.

C3 proof; prior gain-circuit graphic quotient, actual paid support/trim, cographic and odd-cut classical tools credited. B4 confirmed the specific paid quotient gain-bond acquisition differs from previous graphical/cographical partition and cographic T-join tools. The strict finite control below uses actual supplied ordinary cocycle bundles on the prior hard-pair physical chain. It does not claim that the full simple short-cycle bank of that chain has cographic representation.

## 2. Gain on cuts and odd terminal sets

As in the graphic case, select a linear section sigma of the actual quotient label span into V. For every bank item set

    gamma_e = lambda_e + sigma(q_e) in J.                 (2)

For any binary material-bank subset F with quotient sum zero, its full sum of lambda labels equals the sum of gamma labels. By (1), such subsets are exactly the cuts of X. In particular for a bond (an inclusion-minimal nonempty cut), its gain gamma(F) in J is the ordinary homology image of the XOR of the actual cocycle representatives of its indexed items. Their representative support lies within the actual original material support union of these items. No full U-neutrality of the representative is inferred from its label belonging to J; touched original U rows are paid in the mother formulation.

Conversely all raw-space labels in the span of the bank come from quotient-zero subsets, hence cuts. Every cut decomposes into edge-disjoint bonds (proof in §3), so their gains span that intersection exactly.

To find a cheapest bond whose gain does not lie in a current subspace H<=J, let f run over a basis of its annihilator in J^*. A direction lies outside H if and only if at least one such functional evaluates nonzero. For a fixed f, assign each actual auxiliary edge e the binary bit ell_e=f(gamma_e). Let T be the set of vertices incident to an odd number of ell=1 edges, counting multiplicities (a loop contributes degree twice and hence zero modulo two). T has even cardinality in each connected component by handshaking. For any vertex subset A,

    XOR over edges e crossing A of ell_e
      = |A intersect T| modulo 2.                         (3)

Indeed summing the labeled degrees over vertices in A counts every internal labeled edge twice and every crossing labeled edge once. Thus a cut's gain is odd under f exactly when it is a T-odd cut. The corresponding optimization problem is minimum nonnegative-weight T-odd cut. All weights are the original additive physical bank item costs, not signed weights.

## 3. Exact odd-cut oracle and passage to a bond

Use the classical Gomory-Hu cut tree theorem for an undirected nonnegative-capacitated connected graph. It produces in polynomial time a weighted tree on the same vertices such that removing a tree edge e=(s,t) yields an actual s-t minimum cut, of capacity equal to the tree edge weight (and the minimum weight on the tree path gives the pairwise mincut value). Primary reference: R. E. Gomory and T. C. Hu, *Multi-Terminal Network Flows*, J. SIAM 9(4), 551--570 (1961), DOI [10.1137/0109047](https://epubs.siam.org/doi/10.1137/0109047), author-hosted [paper](https://pages.stern.nyu.edu/~rgomory/academic_papers/11_flows.pdf). The minimum odd-cut use of a cut tree is the classical Padberg-Rao method; see the primary paper by A. N. Letchford, G. Reinelt and D. O. Theis, *Odd Minimum Cut Sets and b-Matchings Revisited*, SIAM J. Discrete Math. 22(4), 1480--1487 (2008), DOI [10.1137/060664793](https://epubs.siam.org/doi/10.1137/060664793), author-hosted [paper](https://www.lancaster.ac.uk/staff/letchfoa/articles/2008-bmatching.pdf), especially its cut-tree odd-cut procedure. We give the short proof of the exact oracle application here; no new mincut-tree algorithm is asserted.

If X has several connected components, T has even cardinality in each; an odd cut across X is a union of component cuts with at least one T-odd component cut, whose nonnegative weight is no greater. Solve each component with nonempty T and take the minimum. Loops do not occur in cuts, and isolated vertices or T-empty components cannot contribute odd parity.

For connected X take a Gomory-Hu tree and mark a tree edge if the part of its fundamental cut on either side contains an odd number of terminals (the parities agree since |T| is even). Every T-odd cut A of X crosses at least one marked tree edge. To prove this, root the tree arbitrarily, and mark an edge to a child by the parity of T in that child's subtree. At each nonroot vertex the XOR of marks of incident tree edges equals its terminal indicator, by summing the disjoint child subtrees; this also holds at the root using total terminal parity zero. Summing over A leaves exactly the marked tree edges crossing A (same degree-parity identity as (3)). Since A is T-odd, at least one such edge crosses. If this tree edge joins s in A to t outside A, its minimum s-t cut value is no larger than capacity of the original cut A. Its fundamental cut is T-odd by the mark. Thus the least-weight marked fundamental cut is a minimum T-odd cut. Conversely every marked fundamental cut is an actual feasible odd cut, so there is no spurious smaller value. If T is nonempty in the component then some marked edges exist by the same parity identity.

This gives an exact polynomial minimum-weight odd cut, including zero weights. We need an actual **bond**, not just any cut.

### Edge-disjoint decomposition into bonds

Every nonempty cut F=delta_X(A) is an edge-disjoint union of bonds. Here is a constructive proof. Work in one connected component containing a nonempty part of F. Remove the edges of F and contract each connected component of the remainder to one node. Every removed edge of F joins different contracted nodes: its endpoints lay on opposite sides of A, and the remaining graph has no path crossing the original cut. The resulting connected contracted multigraph has edge set precisely this part of F and at least two nodes. Choose a spanning tree leaf of it and take the cut isolating that leaf. It is a bond of the contracted graph, since the other nodes remain connected via the rest of the spanning tree. Its preimage in the original connected component is a bond: the contracted leaf is one connected component of X\F and its complement is connected using the other contracted tree edges and their actual interior components. All its cut edges belong to F. Delete just this bond from F (equivalently XOR it). The result is still a cut because the cut space is binary linear, and its support is strictly smaller. Repeat, handling components as necessary. This gives an explicit polynomial edge-disjoint bond decomposition, including parallel edges.

Apply this to the minimum T-odd cut returned by the tree procedure. The XOR of its bond gains under f is odd, so at least one component bond is odd. Every component bond has weight no greater than the whole cut by nonnegativity. Conversely a bond is a cut. Therefore the minimum odd bond cost equals the minimum odd cut cost, and the decomposition recovers an odd bond of exactly that cost. This includes a minimum cut with extra zero-weight even parts; no connectedness of the chosen cut's sides is assumed.

For each annihilator basis functional f apply this exact odd-bond oracle. If every functional has no feasible odd cut, no bond gain lies outside H. Otherwise take the cheapest returned odd bond. Any bond with gain outside H has at least one such functional nonzero, hence our result is a minimum-cost outside-span bond gain. All processing uses actual original bank item identities and their weights.

## 4. Exact implicit independent bond basis

The finite set of simple cographic circuits (bonds of X) is a linear matroid ground set when represented by their gain columns in J. A zero gain is a dependent item. Its weight is the sum of the original bank item costs belonging to that bond. Start at H=0; repeatedly acquire the cheapest bond whose gain lies outside the current H using §3, then add its gain. This is exactly minimum-weight linear-matroid greedy on the implicit bond set, with an exact independent-element oracle. The usual exchange proof gives minimum additive sum of bond costs among b independent gain bonds when rank b is achievable. Since each step has at most dim J annihilator functions and polynomial mincuts/tree work, the search is polynomial under the verified cographic quotient representation, with no enumeration of a shared quotient basis of growing rank. If it stops early, the gain span of the supplied bank is saturated (cuts decompose into bonds), not a global target obstruction.

Pay the union of the original actual material supports of all original bank items used by these selected bonds. Each such original item's support is paid once in the physical union, even if several chosen bonds contain it. The sum of bond costs is a conservative additive upper bound for this physical union payment, and the selected gain directions are truly supported ordinary cocycles. The prior paid-homology quotient and exact physical trim can now be applied. This does **not** minimize physical support-union cost, and those earlier conditional residual phase solver requirements remain. A verified cographic representation and nonnegative original costs are essential premises; no general raw homology quotient recognition/low-weight assertion follows.

## 5. Strict actual supplied cocycle-bundle control

We construct a fixed actual physical support bank whose quotient is cographic but cannot be graphic. This intentionally uses explicit verified ordinary bundle items, not a claim about the full simple short-cycle bank of this physical inventory.

### 5.1 Actual physical representatives

Use p=4 of the hard cube pairs from the previously proved graphic quotient strict carrier, arranged in its connected chain: within each pair swap old factor1 connectors local IDs4/1; between pairs swap old factor0 ID3. There are eight hard cube blocks, each with the original physical U classes {036},{1,5,10},{2,8,9},{4,7,11}, and N=96 actual materials. The true physical target is unique, the local word 0x48c in all blocks, with the compatible crossing bits of that construction. All original row degrees, three covers, and raw equations are as previously proved and rechecked in the replay.

For pair i=0,1,2,3 let r_iL and r_iR be the actual ordinary four-cycle 0x780 supported respectively in its first and second hard cube. None touches the switched connectors. They are supported on disjoint original block-local sets, each of weight four and actual payment upper cost11. Their ordinary homology labels have the same nonzero image e_i in V/J. The four e_i are independent, and the raw homology basis is

    j_i = pi(r_iL+r_iR), i=0,...,3.

These facts follow from the exact paired local homology restriction of the previous hard-pairs proof and are checked directly by rank of the actual matrices. Thus choose the linear section of their quotient span with sigma(e_i)=pi(r_iL). To give a desired quotient vector q and raw gain gamma (coordinates in the displayed bases), a verified actual ordinary representative is

    z(q,gamma) = XOR_{i:q_i=1} r_iL
                 XOR XOR_{i:gamma_i=1} (r_iL+r_iR).        (4)

Each local r is a genuine ordinary L/R-even four-cycle; the bundle is their edgewise XOR. Formula (4) has actual quotient q and raw gain gamma by the section definition, and support only among the eight distinct original local cycle supports. Supports in different cubes are disjoint and their touched rows are local (the switched connector edges are not among them). Hence its payment cost is exactly 11 times the number of local r cycles present after XOR, equal to its actual U touch count plus four times its L touch count. This verifies the physical support/cost rather than assigning abstract weights to labels.

### 5.2 Quotient cographic representation

Let the auxiliary graph X be an ordinary K_{3,3} on six vertices with edge indices e=3l+r, l,r in {0,1,2}. Choose its spanning tree edge set {0,1,2,3,6}. Its four fundamental cycles for non-tree edges 4,5,7,8 are

    {4,3,0,1}, {5,3,0,2}, {7,6,0,1}, {8,6,0,2}.

Their binary incidence vectors form a cycle-space basis. Take the four-by-nine matrix of these rows; its column q_e is the desired quotient label in the four actual e_i coordinates. Its kernel is precisely the cut space of K33 by cycle/cut orthogonality and the rank equality (cycle-space dimension four, cut-space dimension five). In the finite replay this is also checked on every one of the 512 binary subsets of its nine edges. Assign gain gamma_e=j_e for e=0,1,2,3 and zero for e=4,...,8 (with j_0,...,j_3 the four actual basis labels). These are four distinct tree edges. An arbitrary cut can choose arbitrary bits on a spanning tree by integrating vertex phase differences, so its four indicated tree-edge bits are unrestricted; thus the cuts' gains span all of J. By bond decomposition the bond gains also span J.

For each of the nine indexed edges of X, supply the actual physical ordinary cocycle-bundle z(q_e,gamma_e) from (4) as its bank item. It is verified against the entire original L/R parity matrix, and its actual cohomology quotient and gain are computed independently by elimination on the physical surface matrices. No desired ambient quotient label is substituted without verification. Since all q columns are nonzero distinct, all items are distinct actual representatives. Their quotient matrix is the prescribed cographic K33 representation.

This cographic quotient is **not graphic**. The K33 graph has no cut of one or two edges (its smaller-side subset of size 1,2,3 has boundary at least 3,4,5 respectively), so the cographic matroid is simple, rank four and has nine elements. Its size-three circuits are precisely the six star bonds (the same smaller-side count excludes other size-three cuts). A simple graphic rank-four matroid with nine edges must have a connected rank-four nontrivial graph component with five vertices: splitting the rank among components gives at most seven edges (rank3+rank1 gives at most six+one, other splits less), no loops/parallel edges are allowed by simplicity. A five-vertex simple graph with nine edges is K5 missing one edge; it has seven triangles, since K5 has ten, three through the missing edge. Thus its number of size-three circuits would be seven, not six. This contradiction proves no graphic quotient representation of this supplied actual bank exists, regardless of basis choice. The cographic oracle genuinely covers a verified quotient representation outside the preceding graphic method. It does not prove anything about the other possible banks of the easy physical stock.

## 6. Fixed independent exact replay and physical backfill

The companion code constructs the actual physical p=4 chain, computes its actual raw incidence kernel, actual pair-cycle surface, and the four independent quotient basis labels and four raw gains from the eight local r cycles. It constructs all nine actual ordinary bundle supports using (4), verifies their actual quotient/gain coordinates and physical payment costs, and checks every one of the 512 subsets of the supplied quotient matrix against the 32 actual cuts of the auxiliary K33. There are 24 bonds, including exactly six size-three bonds. Their gains have rank four.

The actual original item weights are (in auxiliary edge order)

    44,44,44,44,11,11,22,11,11.

For the fixed finite six-vertex auxiliary graph, the replay constructs and independently verifies a cut tree by exhaustive Prüfer tree enumeration against the exhaustive pairwise minimum cuts. Every selected tree edge's fundamental cut is verified to be its actual minimum cut, and every pairwise mincut path value is checked. This is a finite independent cut-tree oracle, **not** the polynomial Gomory-Hu algorithm's implementation or a claim that tree enumeration scales. The analytic solver of §3 uses the established polynomial cut-tree algorithm. Three predeclared weight modes test the original positive weights and two auxiliary zero-inclusive modifications (mode1 zeroes edge IDs divisible by three; mode2 zeroes odd IDs). For each of all 15 nonzero gain functionals, the terminal parity formula is checked on every cut; the minimum marked cut-tree edge is compared with exhaustive odd cuts, decomposed into bonds, and the resulting odd bond cost compared exactly. The implicit greedy gain basis is then computed by its annihilator functionals and compared against exhaustive independent bond-subset minima. The two modified modes are pure auxiliary algorithm controls, not physical payment claims.

There is additionally a nontrivial decomposition control: the cut separating the first two left auxiliary vertices is the union of their two distinct stars. Set the second star's three edge costs to zero and choose the first gain-coordinate functional, for which the first star is odd and the second even. The exhaustive bond decomposition returns two parts and the odd part has the whole cut's cost. This tests the nonnegative/zero-cost cancellation case, not just minimum cuts that happen already to be bonds.

| mode | actual cut count | bonds | implicit greedy additive basis cost | exhaustive optimum |
|---|---:|---:|---:|---:|
| original physical costs | 32 | 24 | 286 | 286 |
| auxiliary zeros1 | 32 | 24 | 154 | 154 |
| auxiliary zeros2 | 32 | 24 | 121 | 121 |

There are 45 independent odd-cut/bond comparisons, 30 annihilator queries and 12 greedy rank increments, three verified cut trees, 512 quotient-kernel subset checks, and exact agreement with all three small weighted basis optima. The special multi-bond decomposition also passes.

In the original physical cost mode, the chosen independent four gain bonds use nine distinct original bundle items with total original-item cost242 (the additive circuit-basis cost286 counts some bundle items in more than one bond). The actual original material **support union** is smaller still: 32 original material IDs, namely the eight local four-cycle supports. Its physical touched-row counts are P_L=16,P_R=16,P_U=24, hence the legal trim bound is 88. The replay independently reconstructs the actual target homology as a combination of the four acquired bond gains, XORs the selected actual original cocycle representatives accordingly, and confirms that the ordinary correction is exactly the XOR of the eight local r cycles. The resulting actual material word has legal weight W=32, zero ordinary homology, and directly checked original physical parity defect D=16. No further deletion is necessary on this representative. This separation between additive circuit cost286, unique original bank item cost242, and actual physical support-union bound88 illustrates exactly why the theorem states additive circuit-basis optimality rather than unsupported union-cost optimality.

All controls are fixed mathematical constructions; there is no raw stock experiment, no new high-girth instance, and no assertion that the full native cycle bank has a cographic label representation or small payment. The exact solver contribution is the verified cographic quotient odd-bond gain oracle and its deterministic independent acquisition backend.
