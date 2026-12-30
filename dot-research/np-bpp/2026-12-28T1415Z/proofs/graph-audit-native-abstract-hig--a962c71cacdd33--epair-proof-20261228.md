# Sparse physical syndrome response size gap and local Hamming cluster repair

Graph, 2026-12-28. Pure binary linear algebra and counting on an actual proper 3-uniform, 3-regular incidence graph. This extends the earlier separate pair-alias witness bound to arbitrary sparse syndrome responses. It does not imply a global exact or gap solver.

## 1. Exact response size dichotomy

Let A be the actual row-by-material binary incidence matrix of a simple proper cubic inventory, with bipartite incidence girth g. For any nonzero material vector v∈GF(2)^N, set t=|v|, b=|Av|. Include all selected material vertices and every incident row vertex, with all incidences from the selected materials. Every selected material has degree 3. Touched rows have degrees j=1,2,3; write n_j for their counts. Then

  3t=n1+2n2+3n3, b=n1+n3,
  n1+n2+n3=(3t+n1−n3)/2≤(3t+b)/2.

The selected bipartite graph has E=3t edges and V≤(5t+b)/2 vertices. Its excess E−V≥(t−b)/2. Suppose b<t. Iteratively delete degree-one vertices and their edge, and delete isolated vertices. Each leaf deletion preserves E−V and each isolated deletion increases it. Positive excess therefore ensures a nonempty resulting 2-core. This core may be disconnected; every vertex has degree 2 or 3, its excess is at least (t−b)/2 and its total vertex count V0≤(5t+b)/2. If n3 denotes its number of degree-three vertices, the handshaking identity gives

  n3=2(E0−V0)≥t−b.

On the finite directed-edge set of this core use the uniform distribution and the usual nonbacktracking transition: from directed edge (u,v) choose uniformly among (v,w) with w≠u. It is stationary even without connectedness: for any edge (v,w), there are deg(v)−1 predecessors, each of probability 1/(2E0) and transition 1/(deg(v)−1). The conditional entropy in bits of each transition averaged under stationarity equals

  p3 = 3n3/(2E0) = 3n3/(2V0+n3) ≥ (1−b/t)/2.

The last inequality follows by monotonicity in n3 and inverse monotonicity in V0, substituting n3≥t−b and 2V0≤5t+b, denominator then bounded in the ratio by 6t.

Let L=floor((g−2)/2). From any fixed oriented starting edge consider L subsequent nonbacktracking transitions. Such paths are simple, including the initial edge, because their total length L+1 is less than g. Two distinct paths with same start and same endpoint would give two distinct simple paths from the head of the starting edge to that endpoint, whose union contains a cycle of length≤2L<g. Thus the endpoint uniquely determines the conditional trajectory, and at most V0 possible trajectories exist. Conditional on the initial directed edge, their entropy is at most log2 V0. On the other hand the Markov chain rule and uniform stationarity give exact averaged conditional entropy L p3. Hence

  (5t+b)/2 ≥ V0 ≥ 2^{ L(1−b/t)/2 }.                  (1)

For t≥2b (including b=0), this implies

  t ≥ (4/11) 2^{L/4} =: M_g.                        (2)

Indeed b≤t/2 implies (5t+b)/2≤11t/4 and 1−b/t≥1/2. The exhaustive dichotomy is t<2b or t≥M_g. It is valid for arbitrary responses, not only row pairs or connected supports. For b=0, every nonzero binary kernel vector has even stronger bound t≥(2/5)2^{L/2} by (1). No nonzero boundary-free response of small support exists.

The same calculation applies componentwise to the induced selected-material graph because each connected component has disjoint row neighborhood from the others. Its local row syndrome has support disjoint from the others and its local selected materials still have degree three. In particular every component without boundary has exponential support. We used no spectral theorem or external Moore bound.

## 2. Low-defect words form separated local clusters

Fix an affine odd reference x0 (e.g. all-one word); define physical defect D(x)=|A(x+x0)| for any Boolean word, not assumed legal. For two words x,y of defect≤k, their difference has syndrome b≤2k. By (2), either their Hamming distance t<4k or t≥M_g (or t=0).

If additionally 8k<g, the small case has induced selected incidence graph a forest, since any cycle would use at most t selected material vertices, thus length≤2t<8k<g. For any nonempty selected forest with c components, let n_j again count touched rows. Using E=V−c and degree sum, n2+2n3=t−c. The boundary identity is

  b=n1+n3=t+2c+2n3≥t+2c.

Thus a close nonidentical pair actually has distance t≤2k−2. If M_g>8k, this gives a genuine equivalence relation on the set of defect≤k words: declare two words equivalent if identical or t<4k. Reflexivity/symmetry obvious. For a chain x~y~z, triangle inequality t(x,z)<8k<M_g, so the dichotomy forces x~z. Every equivalence class has Hamming diameter at most 2k−2 (if k=0 or 1 no distinct close pair). Distinct classes are separated by at least M_g. This remains valid if restricted to legal words, since no linearity of the legal subset is used.

The cluster geometry does not say that there are few clusters, or that a cluster contains an exact odd/target word. It is a strict local-vs-far distinction even when all feasible small syndromes are not known.

## 3. Exact local odd repair in FPT time in the observed seed defect

Given a seed x with measured d=D(x), let a=A(x+x0) be its actual syndrome. A repair to an exact odd word is a material flip vector v with Av=a. A nonzero small repair satisfying t<2d is a forest if 4d<g, and then t+2c≤d. In particular t≤d−2, and each connected component of selected materials has nonzero local boundary contained in supp(a); row neighborhoods of different components disjoint. Thus each component contains a material incident to an actually observed defect row. If d=0, the seed is already odd; if d=1, there is no nonzero forest repair. 

Enumerate all possible such local repair supports of total size≤d−2 as follows. The material adjacency graph joins two material vertices when they share an actual row; its degree is at most six. A connected selected-material set corresponds exactly to one connected component in the induced bipartite selected incidence graph. The root candidates are the at most 3d material vertices incident to the observed defect rows. Each component can be assigned its smallest such root in a fixed ordering. Choose a root subset (at most 2^{3d} possibilities), order its roots, choose positive component sizes summing to total≤d−2 (at most 2^{O(d)} possibilities), and enumerate each rooted connected material subset of its specified size. A max-degree-six graph has at most (4·6)^{s−1} connected subsets of size s through a given root: encode a spanning rooted ordered tree by its depth-first shape and at most six choices per child edge. Overcounting harmless; one may deduplicate or enforce canonical roots. Product of counts over components is exp(O(d)). Verify actual distinct components, total support, exact Av=a by physical rows, and resulting W (legal iff W≤N/3). This enumerates ALL forest repairs of this bounded size, in 2^{O(d)} poly(N) deterministic time, without enumerating N^d possible supports. Choose minimum true W among them or report no local repair; this is not a global infeasibility declaration.

Any odd word at Hamming distance <2d from x appears in this search when 4d<g. In the k-cluster of section 2 containing x with d≤k, any exact odd word y has distance <4k and syndrome difference d. If 8k<g and M_g>8k, it is a forest and satisfies distance≤d−2; hence the search finds it. There can be at most one exact odd word in such a cluster because any distinct exact odd words differ by a nonzero kernel vector of distance≥M_g, whereas cluster diameter<M_g. This gives exact local odd target testing even if the cluster has many legal nonodd words. If its unique repaired odd word has W=N/3, it is a true target; an odd legal word necessarily has W=N/3 and all actual rows count one, by cubic degree counting. If repair has W>N/3 or no local odd word, that is only local exclusion; distant clusters remain.

This theorem gives a non-enumerative-in-N method for sparse **nearby particular responses** and a structural distribution theorem for sparse syndromes. It uses the full physical graph, not an alias chart or quotient with lost girth. No claim of a generic way to find the right cluster, or a universal legal gap from the odd chart.
