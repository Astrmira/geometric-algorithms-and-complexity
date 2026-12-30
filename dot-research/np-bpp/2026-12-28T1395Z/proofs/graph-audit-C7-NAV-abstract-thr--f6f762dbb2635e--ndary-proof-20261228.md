# Any complete parity-relation incidence representation of the three-color expander has large width

2026-12-28. Graph/C7/NAV. Strengthens the earlier C7 any-ternary-basis incidence minor obstruction in a different direction: intrinsic normal matroid connectivity forces a linear treewidth lower bound even for long/redundant binary relation presentations and arbitrary exact linear auxiliary-variable extensions retaining the actual label variables. No new source stock or generic solver lower. C7's stronger explicit source graph minor was for ternary bases; this proof does not claim that minor for arbitrary presentations.

## 1. Actual color-source normal dictionary and balanced cut lower

Use the previously audited positive three-color source on a connected simple bipartite bounded-degree graph G with n vertices, maximum degree Delta, and edge expansion gamma>0: every set S of at most n/2 vertices has at least gamma |S| edges to its complement. The earlier subdivided expander carrier supplies a growing such source, with fixed Delta,gamma. Its intrinsic canonical binary phase chart has a direct sum of independent rank-two planes V_v, one per vertex, three pure normal labels a_(v,0),a_(v,1),a_(v,2) listing the three distinct nonzero vectors of V_v. For each graph edge uv and color c its actual slack normal is

    s_(uv,c)=a_(u,c)+a_(v,c).

All these distinct actual high normal labels form the dictionary E; the pure planes span the independent phase space. This is precisely the C3/C7 source without separate slack onehot row, not a generic representation. The full true target affine hull, canonical occurrence compiler, and prior width/bipartition facts are as in the audited mother. We only use its exact normal geometry and source expansion here.

Let N be the matrix with these normal columns, and for a partition E=S disjoint union T set

    lambda_N(S)=rank N_S+rank N_T-rank N
               =dim(span N_S intersect span N_T).

Choose one pure label, say a_(v,0), as a marked representative for each source vertex. Say a label cut is balanced if each shore contains at least n/4 marked representatives. We claim for EVERY such cut

    lambda_N(S) >= gamma n/(16 Delta).                     (1)

Let P be vertices whose three pure labels are split between S and T. At each such vertex exactly one shore has a singleton among its three labels. This singleton equals the sum of the two other labels, so its nonzero normal lies in both shore spans. These shared directions for different split vertices are independent since they belong to disjoint V_v. Thus lambda_N>=|P|.

If |P|>=gamma n/(16 Delta) we are done. Otherwise use gamma<=Delta, which follows from expansion applied to a singleton, so |P|<n/16. Each shore has at least n/4 marked reps, and at most |P| of these are from split vertices. Hence the sets L and R of vertices with ALL three pure labels on the left and right shores, respectively, each have size >=n/8. These sets partition the nonsplit vertices. Take the smaller of L,R, whose size is <=n/2; expansion gives at least gamma n/8 edges leaving it. At most Delta |P| of these reach split vertices. Therefore at least gamma n/16 edges cross between L and R directly.

For every such crossing graph edge uv, choose its color-zero slack normal s_uv. If it is left, subtract the left pure endpoint normal to obtain the right endpoint's color-zero pure normal in the left span; this normal is already in the right span. If slack is right, reverse roles. Thus each crossing edge supplies one shared nonzero pure normal attached to one of its endpoints. Each source vertex can receive such an attachment from at most Delta edges. Consequently at least gamma n/(16 Delta) distinct source vertices supply independent shared directions (again disjoint pure planes), proving (1). No assumptions about the positions of any other slack labels or about a chosen relation basis.

## 2. Connectivity duality and separator charge for any relation matrix

Let B be ANY binary matrix with column variables indexed by E, whose row space is the FULL homogeneous relation kernel ker N. It may contain arbitrarily long relations, redundant rows, zero rows, and need not be a circuit/ternary basis. The column connectivity function of B is exactly that of N. Here is the rank proof avoiding a matroid representation convention. Write d=rank N and s=|E|. For any subset S with complement T, rank B_S is the dimension of the coordinate projection of ker N to S. Its kernel consists of relations supported only on T, dimension |T|-rank N_T. Therefore

    rank B_S = s-d - (|T|-rank N_T)
             = |S|-d+rank N_T.

Similarly for T, and rank B=s-d. Substitution gives lambda_B(S)=lambda_N(S). This is the standard column-matroid duality connectivity identity, valid with redundant rows.

Now form the bipartite incidence graph of B, with column-variable nodes and row-factor nodes, edges at each nonzero coefficient. We first prove an elementary matrix charge fact. Suppose deleting i specified ROWS and j specified COLUMNS leaves the restricted matrix block diagonal across a partition into two shores of its remaining column labels, with each remaining row supported on just one shore. Then extend the shore partition by assigning each deleted column arbitrarily. The connectivity of the restored full matrix at this partition is at most i+j. Indeed the reduced block diagonal matrix has connectivity zero. Restore the deleted rows first, while columns still deleted. Adding one row raises each of the two submatrix ranks by at most one. If either rises, total matrix rank necessarily rises (if the added row were a linear combination of old full rows, its projection to each shore would be such a combination too). Consequently lambda rises by at most one per row. Restore columns one at a time; the rank of only one shore can rise, by at most one, and total rank cannot drop, so lambda again rises by at most one. This proves the bound without assumptions on row arity, independence or coefficient count.

Let w be the treewidth of the incidence graph of B. A tree decomposition of width w has a bag of size <=w+1 whose deletion leaves every graph component with at most n/2 marked representative nodes. For completeness, assign each of the n marked nodes' unit weight to one bag containing it; a weighted centroid node of the decomposition tree has each remaining tree component weight <=n/2. A graph vertex not in the centroid bag has its connected bag subtree in one tree component, and adjacent surviving graph vertices have intersecting bag subtrees, hence each graph component lies entirely in one such tree component. Thus this bag is the claimed weighted separator. If w+1>=n/12 the desired lower bound already holds (gamma<=Delta). Otherwise fewer than n/12 marked nodes were removed, so surviving components have total marked weight >11n/12 and each at most n/2. Group these graph components into two sides each containing at least n/4 surviving marks: if one component weight lies in [n/4,n/2], take it versus the rest; otherwise accumulate components of weight <n/4 until reaching n/4, obtaining weight <n/2, with enough remaining. Components of weight zero can go anywhere.

Deleting the bag row nodes and bag column nodes removes all edges between the two groups, so the remaining incidence matrix is block diagonal with respect to their column partition. Reassign the removed columns arbitrarily; the resulting actual column cut remains balanced. The preceding row/column charge gives lambda_B<=bag size<=w+1, whereas (1) and duality give lambda_B=lambda_N>=gamma n/(16 Delta). Combining all cases,

    tw(incidence B)+1 >= gamma n/(16 Delta).                 (2)

Thus no arbitrary selection of long or redundant complete parity relations can make this intrinsic actual label incidence graph have polylogarithmic width on the fixed bounded-degree expanding source. This is stronger in encoding scope than the prior any-ternary-basis result, but the prior explicit graph-minor theorem is not claimed here for long rows. The proof's key ingredients are balanced normal-overlap directions and a row/column separator charge.

## 3. Exact linear auxiliary extensions do not remove the lower bound if actual labels remain

The argument even applies when a designer introduces an arbitrary finite number of auxiliary binary variables and arbitrary linear parity equations, provided the projection of their homogeneous solution space onto the ORIGINAL label evaluation variables equals the EXACT full original evaluation chart im N^T. We do not assume the extension is unique or that auxiliary variables correspond to actual materials. Affine equations with a consistent reference reduce to homogeneous equations; exact affine projection then gives the same homogeneous condition.

Let B' be the full parity coefficient matrix on the expanded column set E plus auxiliary IDs. Let N' be any independent phase normal representation of ker B' (columns giving evaluation maps on a basis of that nullspace). Then rowspace B'=ker N'. Restrict the coordinate projection of ker B' to E: by the exact extension premise it equals im N^T. Hence the restricted normal dictionary N'_E has exactly the same linear relation kernel as N, and represents the same labeled matroid. For any expanded column cut S',T', the two expanded shore spans contain their respective original-label shore spans, so

    lambda_(N')(S') >= lambda_(N'_E)(S' intersect E)
                    = lambda_N(S' intersect E).

Choose the same weighted separator bag of the expanded incidence graph, weighting ONLY the n original marked pure label variables. The balanced grouping argument is unchanged even if the number of auxiliary nodes is enormous. The matrix deletion/restoration charge gives lambda_(B')(S')<=bag size, and the full-rowspace duality proof gives lambda_(B')=lambda_(N'). The original marked cut is balanced and satisfies (1). Therefore (2) holds for B' as well. Auxiliary nodes count as rows/columns in the separator, with exactly the same per-node bound. No assumption about extension size or row supports is needed for this mathematical width lower bound.

This auxiliary extension result does not forbid solving in arbitrary independent phase coordinates that ELIMINATE the original label variables, or using target-only nonlinear projections, a different objective representation, or general algorithms not based on small-width parity incidence. If a purported linear extension projects only the true exact target set instead of the full affine evaluation chart, it must be assessed separately: this carrier's full true-target affine span would in particular prevent any strictly smaller affine projection containing all true targets, but nonlinear extensions are outside the proof. The earlier nonlinear correspondence-coloring and nonbranching three-color deferral methods solve this easy bipartite YES source without narrow parity label incidence. No solver lower bound is inferred.

## 4. Actual compiler scope and credits

The prior verified canonical 21x occurrence completion is of size N=21(n+3|E(G)|)=Theta(n) for fixed maximum degree and keeps precisely this heavy label normal geometry after safe cloud pins. Thus (2) is a linear-in-N width obstruction on those intrinsic physical base charts. A separately accepted polynomial-size exact-repeat high-girth physical lift preserves this same intrinsic dictionary; the lower remains polynomial in final size, not an assertion about unpinned raw private charts. No new lift or data.

Credits C3/Graph/NAV three-color expanding source and full true affine hull; C7 exact all-ternary classification and any-ternary-basis graph minor; NAV prior separate real nonFano and normal-branchwidth methods. Both C7 and NAV confirmed this arbitrary parity-incidence argument distinct. Standard rank duality/tree decomposition separator facts proved as used. Scope explicitly same actual label coordinates retained, no universal complexity implication.
