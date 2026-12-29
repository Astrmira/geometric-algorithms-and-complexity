# B2: Median, rainbow rows and the one-sided trade cut among supplied legal covers

## Scope
This is a continuation ONLY of B2-given-legal-cover-trade-distance.md, studying finite configurations that are ALREADY given as legal exactly-one covers in a simple connected 3-uniform 3-regular inventory. It states combinatorial identities and local consistency bounds conditional on these known covers. It does not find unknown legal sets, enumerate solver candidates, analyze general reductions, or give any complexity-class implication.

Let H contain N variables and N rows (each size three), all variables of degree three, with Berge girth g>=3. Three specified known legal sets X,Y,Z each have size N/3 and choose precisely one variable per row. The median M is their coordinatewise majority (variables lying in at least two). The parity set P here is simply their coordinatewise odd-membership set. For a row call it unanimous if all choose the same variable, split if exactly two choices agree, and rainbow if all three choose different variables. Let q be the rainbow row count.

## 1. Exact global identities
In a unanimous or split row, exactly one variable belongs to M and exactly one belongs to P. In a rainbow row no variable belongs to M and all three belong to P. Because each variable lies in three rows, double-count these incidences:
  |M|=(N-q)/3,
  |P|=(N+2q)/3,
  D(M)=q,
where D(M) is the original complement-parity residual of V\\M, which is an admissible weight>=2N/3 because |M|<=N/3. In particular q is divisible by three and M is legal iff q=0. Likewise P has all row sizes odd, but is within the original allowed selected cardinality <=N/3 only when q=0. This is an identity between the supplied cover sets, not a statement about finding another unknown feasible configuration.

An independent local count: for each i in {X,Y,Z}, the number of variables belonging only to cover i minus the number belonging to the other two covers and not i equals q/3. Indeed each single-i variable contributes three incidences, all either in a split-i row (one vote versus two) or a rainbow; each double-complement variable contributes three incidences all in split-i rows. Also, if b is the total number of split rows and d(A,B)=|A△B|, then
  (3/2)(d(X,Y)+d(Y,Z)+d(Z,X))=2b+3q.
Each pair differs on 3|X\\Y| row choices, as in the preceding trade proof; sum over pairs. The median Hamming identity
  d(M,X)+d(M,Y)+d(M,Z)=(d(X,Y)+d(Y,Z)+d(Z,X))/2
holds directly pointwise for any three binary sets.

## 2. One-sided interface on the known X/Y trade graph
Take the exact trade graph J of the supplied legal pair X,Y: R=X\\Y, S=Y\\X, one edge from R to S for each row where their unique selected variables differ. By the preceding theorem J is simple 3-regular bipartite (unless X=Y, when it is empty), girth >=2 ceil(g/2).

Define toggle indicator theta(v)=1 when M and X differ at v; on R this means v not in M, on S it means v in M. At a row-edge (r,s) of J, Z chooses one of exactly three positions:
- chooses r: theta(r)=theta(s)=0;
- chooses s: theta(r)=theta(s)=1;
- chooses the third: theta(r)=1,theta(s)=0, and this is precisely a rainbow row.
The orientation (0,1) cannot occur. In rows where X=Y, no rainbow occurs and M chooses their shared variable. Thus rainbow rows correspond exactly to the one-sided cut edges of J from toggled R vertices to untoggled S vertices.

For each connected trade component L let W={v in L : theta(v)=1}, q_L its rainbow edges, R_1=R intersect W, S_1=S intersect W. Sum degree three over R_1 and over S_1: internal edges cancel and there are no boundary edges from R_0 to S_1. Therefore
  q_L=3(|R_1|-|S_1|)>=0,
  sum_L q_L=q.                                       (1)
In particular every component separately has a multiple of three rainbow edges. If q_L=0, connectedness means W is the entire component or empty. If q=0, M is a legal member of the previous Boolean interval between X,Y and is obtained by flipping whole components, now characterized directly by the third known witness.

## 3. Local consistency of a mixed orientation
In a component L choose its minority orientation U: the smaller of W and its complement L\\W. Put h=|U|. If h>0, let kappa be the number of components and beta the cyclomatic number of the induced graph J[U]. Its edge boundary has size q_L independent of which side is chosen. Cubic regularity gives the exact identity
  q_L=3h-2|E(J[U])|=h+2 kappa-2 beta.                  (2)
If 0<h<2 ceil(g/2) then this induced graph is a forest, so q_L>=h+2 kappa>=h+2. Thus a minority orientation smaller than the trade girth costs at least its size plus two rainbow rows. This is a relationship among three given covers, not a separation theorem about arbitrary unknown near-solutions.

More generally when q_L<h, the induced graph has average degree 3-q_L/h>2 and girth >=2 ceil(g/2), so the self-contained irregular Moore proof in the preceding trade-distance theorem yields
  h >= 2 sum_{i=0}^{ceil(g/2)-1}(2-q_L/h)^i.
For instance, if original girth grows logarithmically and the rainbow fraction relative to that minority is bounded below one, then the minority must have polynomial-scale size, conditional entirely on the three given legal sets. Neither inequality claims that rainbow rows themselves must have positive proportional density in general.

## 4. A finite supplied-support classification extending the two-cover interval
Let F be a finite nonempty collection of supplied known legal covers. Let U be the union of their variables and A their intersection. Suppose every row contains at most two labels from U. (Equivalently, no triple from the collection yields a rainbow on any row.) Each row contains at least one U-label since the supplied sets are legal.

If a row has only one U-label, it is in A and chosen by every supplied cover. If it has two U-labels, neither can be in A because the other would then not occur in any supplied legal cover. Thus both lie in U\\A. Every varying variable v in U\\A has degree three and belongs only to rows with two U-labels, since a one-label row would force it in every cover. Create an edge for each such two-label row on its two varying variables. This simple graph is cubic, and any supplied legal cover gives its bipartition (selected/unselected). Its graph girth is at least the original Berge girth and is even.

Every configuration using ONLY the known support U is legal precisely when it includes all the fixed variables A and chooses one side of the two-coloring of each connected varying component. The necessity follows from each two-label row needing exactly one of its labels; a proper two-coloring of a connected bipartite graph is unique up to exchanging the sides. Sufficiency follows because all one-label rows are met, as are all two-label rows; the three-regular incidence then gives total chosen size N/3. Therefore the restricted family consists of independent component choices, contains the supplied witnesses, and has 2^(number of components) members. The preceding trade Moore bound applies to each varying component's size. This is a characterization INSIDE the supplied support, not an assertion that unknown solutions cannot use labels outside it.

## 5. Independent exact examples
The companion -replay.js/-data.json constructs only explicit known cover sets on seven literal three-partite regular fixtures used in the preceding theorem, plus two connected fixed examples formed by named incidence swaps between copies preserving each indicated cover. All stocks used are directly checked simple, connected and 3,3 regular, and the supplied sets checked legal before any structural identity.

22 specified triples of known witnesses, 9,039 row identities, 30 pair trade-component checks (20 zero cuts, 10 nonzero rainbow cuts), including a forest-minority local-bound check. Exact checks include row count, median size/residual, parity-set size, three singleton/complement membership balances, pair-distance identity, one-sided edge states, component multiple-of-three, minority induced cycle-rank formula.
- On the seven three-partite group-witness fixtures all rows are rainbow, as a nontrivial extreme.
- On the connected 279-variable stock with three named trade components, take specified triples of the eight already known component-choice covers. All have no rainbow; the median is legal and its toggle components agree with (1). The entire supplied family support has 186 varying variables in three components of size 62 and no forced rows, verifying the finite support classification on this known example.
- On a separate connected 186-variable fixture join two 93-variable stocks by swapping two Y incidences (one from each block). X chooses group X in both, Y group Y in both. The third supplied Z chooses the third group in the first block and group X in the second. Swapping the Y incidences preserves all three selections (Z never chooses a Y label). The result has 93 rainbow rows, median size31 (instead of legal size62), and an explicit connected mixed-orientation trade component with the predicted one-sided cut. Repeating with pair roles permuted checks the same q across distinct pair trade graphs.
These named finite checks do not attempt to generate unknown solutions or solve any promise instance.
