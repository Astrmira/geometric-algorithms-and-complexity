# C1/C3: arbitrary unbalanced whole-child substitution trees cannot pay the full all-scales logarithm with sparse local rows

This is an integrated all-threshold obstruction for a precise compositional model, extending the main monograph's one-level weighted clone-integral bound (12-support.tex, equation clone-integral) to arbitrary finite partition-tree depth and arbitrary imbalance. Unlike a sum of independent node costs, it shares representatives along heavy paths and charges light edges by relative mass. It concerns a structural restriction on actual query traces, not all free 3D balls.

## 1. Model and notation

Let P be a finite stock of N distinct labels with positive weights, total W. A rooted finite partition tree has the individual labels as leaves; each node's children are disjoint nonempty subsets partitioning its descendant stock, and W_v is their total weight. Contract any unary nodes. Assume each relevant query trace is contained in the descendants of an assigned internal node v, and is **exactly a union of whole immediate child stocks of v**. A singleton leaf trace can also be assigned to the leaf itself; we will cover these directly. At each v the number of included children of any such assigned trace is at most h_v (possibly the full degree). The family of local child-index traces has bounded VC dimension D independent of N. This is automatic for actual Euclidean ball traces under the whole-child assumption, by choosing one arbitrary stock representative per child: every original query either hits all of a child or none, so its trace on the representatives is exactly its child-index trace and the ordinary fixed-dimensional ball VC bound applies.

Let τ(t) be the minimum number of stock labels hitting all actual traces of weight at least t, with 0<t<=W, allowing a fresh net for every threshold. Put J=∫_0^W τ(t) dt. With unit weights W=N, a trace's integer cardinality makes τ(t)=τ_ceil(t) on each unit interval, so J=Σ_{k=1}^N τ_k.

For each internal v choose a maximum-weight child c_v as its heavy child (fix ties arbitrarily). Other children are light. A maximal heavy-edge chain has one terminal leaf, whose actual label is its representative. Write w_c=W_c for each light child edge c of parent v, and

  a_c=ln(W_v/w_c)>=ln 2,       L_v=ln(2 h_v).

The first lower bound follows because every light child has weight at most half its parent's weight. Let H=-Σ_{p∈P}(w(p)/W) ln(w(p)/W) be the entropy of the leaf weight distribution.

## 2. Shared heavy-chain marks

At threshold t, mark the representative leaf of every heavy chain whose root has weight >=t. Any relevant query assigned to node v has W_v>=t. If it includes v's heavy child, the representative leaf of v's chain lies in that child, and its chain root has W>=W_v>=t; hence it is hit. A query assigned to a leaf of weight>=t is also hit by that chain's representative, the leaf itself.

For each stock label p, the roots of chains containing it have successive weights decreasing by at least a factor two: entering a new chain requires a light edge, and all intermediate heavy edges weakly decrease weight. Thus at a given t the sum of the reciprocals of chain-root weights >=t on p's path is <=2/t. Counting weighted incidences shows the number of marked chains is at most 2W/t:

  Σ_{roots R: W_R>=t} 1
     = Σ_{p} w(p) Σ_{R containing p, W_R>=t} 1/W_R <=2W/t.

More usefully for the entire integral, the integrated number of these marks is exactly Σ_R W_R. Along p's path each chain root contributes one, and the number is <=1+ln(W/w(p))/ln2. Therefore their total integrated cost is <=W(1+H/ln2). This bound is valid for arbitrary imbalanced weights and any finite depth, and avoids repeatedly paying the same heavy descendant at many ancestors.

## 3. Local light-child repair and a narrow band

Any still-uncovered query at a node v omits its heavy child. Its full trace is a union of some of the light children; write W_v^- for their total weight (which may be zero). Ignore v at thresholds t>W_v^-.

For each remaining threshold t, select one fixed label from every light child with weight >=t (these can in fact be the already-marked representatives of the light children's own heavy paths, but we count their local cost conservatively). Then any still-unhit heavy query contains only children of weight <t. Because it uses at most h_v children, those of weight <t/(2h_v) have total mass <t/2. At least t/2 of its weight is therefore in the band of child weights [t/(2h_v),t). Let W_b(t) be the total weight of all local light children in that band.

If W_b(t)<t/2, there are no such residual queries. Otherwise apply the usual weighted VC epsilon-net theorem of dimension D to the band representatives, with absolute threshold t/2 and total mass W_b(t). Its cost is at most

  C_D (W_b(t)/t)(1+ln(2 W_b(t)/t))
  <= C'_D (W_b(t)/t)(1+ln(W_v^-/t))

because t<=W_v^- and W_b(t)<=W_v^-. This is valid for the actual restricted family on band representatives; selecting a representative really hits each corresponding whole child. Weighted VC nets can be obtained by sampling from normalized weights, and for finite stocks repeated choices are replaced by the underlying distinct labels.

We integrate this local repair cost rather than summing a separate all-threshold bound per node. The heavy-enough light-child marks integrate to at most W_v^-. A fixed light child of weight w contributes to W_b(t) only when w<t<=2h_v w, also requiring t<=W_v^-. Writing a'_c=ln(W_v^-/w)>=0, its part of the band integral is bounded by

  C'_D w ∫_0^{min(a'_c,L_v)} (1+a'_c-u) du
      <= C'_D w (1+a'_c) min(a'_c,L_v).

Since a'_c<=a_c and a_c>=ln2, the combined contribution is bounded by an absolute D-dependent constant times

  w_c a_c [1+min(a_c,L_v)].

No local balance assumption is used.

## 4. Global integrated theorem and whole-window consequence

Union the shared heavy-chain marks and all local light-child repairs at each threshold. Every relevant actual trace is hit. Summing the preceding integration bounds gives

  J <= C_D ( W(1+H) + Σ_{c light} w_c a_c min(a_c,L_parent(c)) ).    (1)

Indeed Σ_{c light} w_c a_c = Σ_p w(p) Σ_{light edges on p's path} a_c
<=Σ_p w(p) ln(W/w(p))=WH by telescoping the log ratios over all edges. The term counting positive light edges is absorbed since a_c>=ln2. The same telescope controls the sum of squares as below.

If h=max_v h_v, equation (1) implies

  J <= C_D W(1+H)(1+ln(2h)).

For unit weights W=N,H=ln N, if h=(ln N)^A for any fixed A, this is O_D,A(N ln N ln ln(2N)), regardless of the number, branching degrees, or imbalance of levels. More generally ln h=o(ln N) gives J=o(N ln² N). The actual local trace families may differ independently at every node, and no common geometry between different nodes is required beyond whole-child trace validity and the fixed VC bound.

On any fixed polynomial threshold window [N^a,N^b] with 0<a<b<1, a genuine full-logarithmic lower profile τ_k>=c N ln(N/k)/k throughout would require J>=c'_{a,b,c} N ln² N. Thus the above hierarchical sparse whole-child model with subpolynomial h cannot realize it. More quantitatively, any subset G of thresholds in that window at which τ_k>=c N ln(N/k)/k has logarithmic weight

  Σ_{k∈G}1/k <= O_{D,a,b,c}(1+ln(2h)),

and hence weighted fraction O((1+ln(2h))/ln N). This connects the structural obstruction directly to the monograph's C1/C3 whole-window criterion. It does not assert that every geometric ball trace in a separated-cluster stock has this model; partial children and cross-node traces are a real limitation.

Dropping the h condition, (1) also gives

  J <= C_D (W(1+H)+Σ_light w_c a_c²).

For unit weights this yields a necessary mass condition for any tree-model sample attaining the full logarithm across a polynomial window. Along any leaf's path, Σ_light a_c<=ln N, so Σ_light a_c² <= (max_light a_c) ln N. If J>=c' N ln² N, then the mean over uniform leaves of max_light a_c must be >=c'' ln N for all sufficiently large N. Since each maximum is <=ln N, a fixed positive fraction of leaves must encounter a light edge with parent-to-child mass ratio at least N^{c'''} for some positive constant c''' depending on the lower-profile constant and window. Thus even without a local row-sparsity bound, many leaves must experience polynomial-sized light mass drops; small relative jumps at all or almost all mass cannot pay the whole logarithmic window.

## 5. A bounded-pieces extension and exact limitations

Suppose each relevant actual trace F instead contains a union of at most b local whole-child traces (each from the previous model's range family, possibly at different nodes), whose union has weight >=alpha times the weight of F, for fixed alpha>0. They need not be disjoint. At least one has weight >=alpha t/b for an F of weight>=t, since the sum of their weights dominates their union. The local net at threshold alpha t/b hits F. Consequently J_F <= (b/alpha) J_model by substitution and monotonic integration bounds. This gives a controlled way to apply (1) if a geometric partial-child decomposition is available with bounded b and positive retained fraction. It gives no useful full-window exclusion if the number of pieces grows too much, and no such bounded decomposition is assumed for arbitrary free balls.

The leading W H term is necessary even for h=1 and actual balls on a line: take unit labels in increasing order and a balanced binary tree with contiguous dyadic leaf intervals. Include every nonroot node's entire stock as a trace, assigning it to its parent as a single whole-child trace. For 1<=k<=N/2 the inclusion-minimal dyadic intervals of size >=k are disjoint, and there are Θ(N/k) for power-of-two N. Omitting the root trace only removes the last large-threshold band. One mark in each suffices, and each is itself a required trace. Thus Στ_k=Θ(N ln N) even though each local row contains just one child. Each such interval is a true ball trace on collinear integer points. The independent replay also checks actual hierarchical covers, weighted entropy accounting, and local-band repair decisions on finite unbalanced trees.

The original pointwise construction of the full logarithm may use large or changing cross-child traces. This theorem explains which strictly hierarchical sparse whole-child attempts cannot be promoted to one stock at all polynomial thresholds; it is not a contradiction to the existing pointwise result or an unconditional upper bound for the free C1 problem.
