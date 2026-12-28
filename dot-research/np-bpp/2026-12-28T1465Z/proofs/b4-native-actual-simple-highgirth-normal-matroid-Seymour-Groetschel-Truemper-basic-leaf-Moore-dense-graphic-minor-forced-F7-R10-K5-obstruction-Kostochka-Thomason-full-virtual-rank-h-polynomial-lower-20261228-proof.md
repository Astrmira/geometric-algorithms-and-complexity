# Simple actual highgirth normal charts force dense graphic minors or Fano obstructions

Status: unconditional statement about all SIMPLE homogeneous actual binary normal charts of a proper square cubic physical inventory of sufficient Berge girth, plus a strong quantitative all-objective full-virtual-moment-hierarchy rank boundary on charts excluding at least one Fano type. This is NOT a lower bound for an algorithm, NOT a particular actual signed objective gap, and NOT a proof that arbitrary raw normal charts are regular or simple. No raw/data run. This combines the preceding Moore stopping-span, graphic link deficit, cographic laminar three-cut bounds, exact binary matroid hierarchy projection/minor closure, and two primary matroid/graph minor theorems.

## 1. Setup and previously proved physical lemmas

Let a nonempty proper square cubic physical inventory have N distinct material IDs and N distinct ternary rows, each material in exactly three rows. Its Berge girth is g (incidence graph girth >=2g). Let its homogeneous binary normal chart have actual labeled normal columns t_i spanning V over GF2, with sum of the three columns in every actual row zero. This includes the full odd chart and any homogeneous quotient after affine restrictions. We only assume these actual relations, not completeness of the actual row relation span. Call the actual normal matroid M SIMPLE if its N columns are all nonzero and pairwise distinct. Then each physical ternary row is a three-element circuit in M. Simplicity is crucial here; never substitute an alias-aggregated objective for the actual physical dictionary.

Use two exact girth quantities from earlier independently audited proofs:

  L_g = 3·2^floor((g-1)/2)-2,
  m_(2s)=2(2^s-1),       m_(2s+1)=3·2^s-2.

For g>=4, m_g>=L_g. For g>=13 both are >=190. We recall precise earlier lemmas and the relevant ownership accounting.

1. **Small physical subset has no private homogeneous span.** For any material subset A with |A|<L_g, span(T_A) is contained in span(T_B) for its material complement B. Quotient by span(T_B); nonzero-image actual support S⊆A has every material degree three and every touching physical row degree >=2 in the induced S-incidence graph (one nonzero column cannot sum to zero). Root nonbacktracking expansion through radius g-1 incidence edges yields at least L_g material vertices, contradiction. For any nonempty normal chart this also forces N>=L_g (take A all materials if smaller).

2. **Physical cost of small adhesion.** For a material partition A,B with dim(span(T_A) intersect span(T_B))=w, each actual crossing row has a singleton material on one shore whose normal equals the sum of the other two, hence is in that intersection. Under simplicity this gives at most 2^w-1 possible actual singleton IDs, so number C of physical crossing rows is <=3(2^w-1). For one shore A, write n=|A|, R=#rows wholly inside A, delta=n-R. Since all material degrees are three total, 3delta is exactly the number of actual incidences of A materials in crossing rows. Each such row contributes <=2 incidences into A. Thus when w<=2,

  C<=9,    delta<=6.                                       (1)

For w=1 a stronger delta<=2 is available; the conservative bound 6 suffices.

3. **Simple graphic local block.** Suppose M restricted to A is a graphic matroid, represented by a simple loopless graph G on the n actual edge IDs (isolate vertices deleted). Every INTERNAL actual row is a graph triangle. Its vertex links on incident material edge IDs have degree <=3, simple and girth >=g because any local cycle gives an actual Berge cycle. Fully cubic links have at least m_g vertices. Other links each consume at least one unit of total deficit 6(n-R)=6delta. Total link vertex count is 2n. Thus the graph vertex count v(G) satisfies

  v(G) <= 2n/m_g + 6delta.                                  (2)

For A all materials, delta=0. This is an exact graph vertex bound, not just a rank approximation.

4. **Simple cographic local block.** Suppose M restricted to A is cographic. Its graph is bridge- and two-bond-free (after omitting loops and isolated vertices), so every internal actual row is a minimum three-cut in its component. Rooted odd minimum three-cut sides are laminar by the earlier submodularity/posimodularity crossing parity proof. Their selected cut tree edges carry the actual three material graph paths of each row. At an empty atom node, the passing material paths induce a cubic local transition graph on the incident cut-row edge IDs, simple and girth>=g by actual physical incidence. Moore count >=m_g at every empty node, and total graph occupied atom count <=2n/3. Thus with c the number of components having selected internal cuts,

  m_g(R+c-2n/3) <= 2R,
  R <= a_g n - m_g c/(m_g-2),    a_g=2m_g/[3(m_g-2)].

For g>=5, a_g<=5/6, so

  n <=6(n-R)=6delta.                                        (3)

For the entire actual simple chart, R=n>0 and c>=1, contradiction already at g>=4 (a_g<=1). This retained-row version only needs row-cut relation inclusion, not full internal row-kernel equality.

All four proofs count the actual physical ID incidences and retain actual girth; they do not transfer girth to an arbitrary collapsed logical graph. They were frozen in the preceding regular basic synthesis, cographic laminar and central stopping-span notes, and independently audited. We now apply them to one proper basic leaf rather than assume an acquired small tree.

A connected component of the normal matroid contains every actual row meeting it, because a matroid circuit lies in a single component. Therefore the physical materials in each nonempty normal matroid component and all their actual rows still form a square cubic inventory: count incidences 3n=3R, girth inherited. Its homogeneous chart is the corresponding simple matroid restriction. We may work in any such component. This handles disconnected actual inventory or disconnected overall matroid without extra assumptions.

## 2. Primary basic leaf decomposition with both pieces minors

Primary source verified directly in the authors' scanned paper:

M. Groetschel and K. Truemper, *Decomposition and optimization over cycles in binary matroids*, JCTB 46 (1989), 306-337, Section 2 pp310-313 and Theorem 2.5(a), pp316-318:
https://www.zib.de/userpage/groetschel/pubnew/paper/groetscheltruemper1989a.pdf

For every connected binary matroid excluding at least one of F7 and F7*, Theorem 2.5(a) gives in polynomial time either that it belongs to the basic class (graphic matroids of 2-connected series-parallel or 3-connected graphs, 3-connected cographic matroids, F7, F7*, R10), or a 2-sum or Delta-sum decomposition M=M1 ⊕ M2 with M1 a basic matroid, M1 and M2 both isomorphic to minors of M, and M2 connected. Their Section 2 gives precisely the proper separation convention needed: the two ACTUAL outside material shores have size >=2 for a Tutte 2-separation and >=4 for the Delta-sum (the 3-connected 3-separation case), and their span intersection ranks are respectively 1 and 2. The common added port is a rank-one single element for 2-sum or a genuine full rank-two triangle for Delta-sum, removed in the final sum. The two local outside restrictions are preserved (see the representation matrices (2.1)-(2.4); equivalently the cycle-rule proof below). The discussion at the end of Theorem2.5 also makes the residual M2 strictly smaller.

Here M is the NORMAL matroid, not its dual. We are using their direct Delta-sum decomposition, not the dual triad Y-sum. At a proper sum, let A be the outside actual material shore of the basic M1, B the other actual shore, and Z the deleted common port. Each final relation is given by compatible local cycles with equal port vector. If it is supported only on A, the local cycle on B is supported entirely on Z. For a 2-sum this supported cycle is zero; for a Delta-sum it is either zero or the full triangle, which is also a cycle in M1 and can be cancelled there without changing A. Hence relations on A are exactly the M1 restriction to its outside labels. Thus M|A is a restriction of the basic minor M1, itself a minor of the original normal matroid. The normal span intersection has the stated rank w, corresponding to the common port span. The actual simplicity ensures this restriction is simple even if a basic representation with virtual port columns had repeats.

This primary theorem directly supplies the basic leaf. No GOOD basic-tree normalization, graph port injection assumption, or expansion hypothesis is needed for the conclusion below. The primary class assumption is excluding at least one of F7/F7*, NOT automatically regular: a nonregular chart with one Fano type excluded is included. We do not assume an arbitrary binary matroid satisfies that exclusion.

## 3. Dense graphic minor forced by actual highgirth

**Theorem.** On any nonempty proper square cubic physical inventory with Berge girth g>=13, EVERY simple homogeneous actual binary normal chart that excludes at least one of F7,F7* has a simple graphic minor represented by a graph G with

  |E(G)|/|V(G)| >= L_g/38.                                   (4)

In particular the normal matroid must contain a large complete graphic minor (quantified below). This theorem has no expansion or graph-realization hypothesis on the original chart; it follows from the primary one-basic-leaf decomposition.

Proof. Work in a connected matroid component as above, still inheriting the excluded Fano and the actual physical hypotheses. If the primary theorem declares the whole matroid basic:

* It cannot be cographic by the simple cographic laminar theorem (g>=4, every actual row included).
* It cannot be one of F7,F7*,R10, all of rank <=5: a simple binary rank<=5 matroid has at most 31 nonzero labels, but the Moore stopping-span lemma gives N>=L_g>=190.
* Hence it is graphic. Its complete actual graphic link bound is v(G)<=2N/m_g, giving edge density at least m_g/2>=L_g/2, stronger than (4). This G is already the whole connected chart.

If instead the primary theorem gives a proper 2/Delta-sum with one basic side M1, take its outside actual material shore A, as above. By the actual separation convention, |A|>=2 when w=1 and |A|>=4 when w=2. If |A|<L_g, the Moore stopping-span lemma gives span(T_A)⊆span(T_B), making rank(T_A)=w. Simple distinct nonzero labels then imply |A|<=2^w-1 respectively 1 or 3, contradiction. Therefore

  n=|A| >= L_g.                                            (5)

But its normal adhesion w<=2 gives delta<=6 by (1). Since M|A is a simple restriction of the basic M1 minor, examine the basic types.

* If M1 cographic, its restrictions are cographic. Then (3) gives n<=6delta<=36<L_g, contradiction.
* If M1 one of F7,F7*,R10, it has rank<=5. Simplicity implies n<=31<L_g, contradiction.
* Thus M1 is graphic, and its outside restriction is represented by a simple graph G on exactly the n actual material edge IDs of A. Formula (2) gives v(G)<=2n/m_g+36. Combining with (5) and m_g>=L_g,

  n/v(G) >= n/(2n/m_g+36)
           >= L_g/(2L_g/m_g+36)
           >= L_g/38,

since the displayed rational function is increasing in n. This G represents a normal matroid minor of the original (first basic minor M1, then restrict to A).

This proves (4). The constants are deliberately conservative: at g=13, L_g=m_g=3·2^6-2=190, already larger than 36 and 31. For any g>=13, L_g/38>=5. No assumption that the graphic piece is planar, low genus, or easy to optimize; the point is that it is forced to be DENSE relative to its graph vertex count.

## 4. Unconditional forbidden-minor conclusion and quantitative clique growth

First an elementary graph minor lemma suffices to conclude the rank-2 obstruction with no high-level extremal theorem.

**Elementary density lemma.** For integer t>=3, any nonempty simple graph of edge-per-vertex density >=c_t=2^(t-3) contains K_t as a graph minor. Base t=3: E>=V forces a cycle, which contracts to K3. For t>3 take among the simple graph minors still satisfying E>=c_t V a graph H with minimum number of vertices. For every edge uv, simplifying the edge contraction reduces the vertex count by one and the edge count by exactly 1+s, where s is the number of common neighbors of u,v (one duplicate edge lost for every common neighbor). Minimality implies E(H)-1-s<c_t(V(H)-1). Since E(H)>=c_t V(H), we get 1+s>c_t and hence s>=c_t. Pick any vertex v with a neighbor. The induced neighbor graph H[N(v)] has every vertex degree >=c_t (common-neighbor count), therefore edge-per-vertex density >=c_t/2=c_(t-1). By induction it has K_(t-1) minor, to which v is adjacent in every branch set; adjoining v gives K_t minor of H and hence the original G. No exact extremal constant or algorithmic clique-minor theorem used. In particular K5-minor-free simple graphs have density <4, a sufficient coarse estimate.

For the graph G of (4), g>=13 implies density>=5 and thus a K5 minor. More generally it contains K_t for every integer t>=3 with 2^(t-3)<=L_g/38, giving at least t=3+floor(log2(L_g/38)) (and all smaller). Graph edge deletion/contraction (and deleting isolated vertices) corresponds to normal graphic matroid minors, so the original M has M(K_t) minor.

Consequently **EVERY simple homogeneous actual normal chart of a nonempty proper square cubic inventory of Berge girth g>=13 contains at least one of F7, R10, M(K5) as a normal matroid minor.** Proof: if it did not, it in particular excludes F7, so the theorem in Section3 implies M(K5) is a minor, contradiction. (Indeed R10 is not needed in this simple disjunction; we obtain F7 OR M(K5) already.) This statement is unconditional on regularity, since the case with F7 present is immediate and the no-F7 case falls under the primary theorem. The earlier Barahona-Groetschel/Seymour exact cycle-hull theorem in the correct dual convention says that the FULL virtual rank-2 projected phase hull is equal to the true projected hull if and only if the NORMAL matroid has no F7,R10,M(K5) minor. It follows that **no such actual simple chart can have exact full rank-2 projected phase hull**, for g>=13. This applies to homogeneous quotients still meeting actual simplicity as well, because our proof only uses actual row relation inclusion. It is an ALL-linear-objectives hull failure, not a particular gap for the actual W or Q3 objective: a given instance or signed objective may still optimize exactly. In particular the separate uniform2/3 raw pseudo-law statement gives beta0 for nozero all-one chart, whereas this conclusion concerns exact convex hull itself regardless of YES or NO.

For a much stronger growth rate, use a primary modern proof of the classical Kostochka-Thomason theorem:

N. Alon, M. Krivelevich, B. Sudakov, *Complete minors and average degree – a short proof*, Theorem 1 (author PDF p1, exact statement verified):
https://www.math.tau.ac.il/~krivelev/KT-minors.pdf
Journal of Graph Theory 103(3) (2023), 599-602, DOI 10.1002/jgt.22937.

Their theorem states for sufficiently large integer d: if a graph has **edge-per-vertex density** at least d (note the convention E/V, not average-degree factor), it has a complete graph minor of order at least d/(10 sqrt(ln d)). Take d=floor(L_g/38), which tends to infinity with g. The simple graph of (4) qualifies. Thus for every simple actual chart excluding at least one F7/F7* on growing Berge girth, its NORMAL matroid has a graphic clique minor M(K_t) with

  t = Omega(L_g / sqrt(ln L_g))
    = Omega(2^(g/2) / sqrt(g)).                              (6)

For small g use the elementary lemma, not an unspecified sufficiently-large threshold of the asymptotic theorem. This is a mathematical existence of a minor, not a certified efficient method to locate the optimal clique minor of arbitrary size; the primary basic graphic minor itself is algorithmically acquired by Theorem2.5(a), and its density mechanically verified. No actual graph stock was generated or searched here.

## 5. Polynomial-size hierarchy RANK obstruction on Fano-excluding charts

Combine (6) with the preceding exact abstract full virtual rank-h moment hierarchy results, independently proved and audited:

* For every rank h>=2 the class of binary NORMAL matroids whose projected full-virtual-rank-h phase relaxation equals their true phase hull is minor-closed (deletion extends virtual means by independent uniform complement; contraction is the deterministic-zero actual phase face).
* For odd n, M(K_n) fails full-virtual-rank-h hull exactness whenever h(h+1)/2<=n-1. Explicit legal pseudo all virtual Fourier expectations m(0)=1, m(e)=-1/(n-1) on its actual pair edge normals, m(other nonzero)=0. Each rank<=h subspace contains at most h(h+1)/2 actual pair labels (clique components on the underlying vertices), so all local Fourier probabilities nonnegative. Its expected cut n^2/4 exceeds the true odd-clique max (n^2-1)/4. This is a strict abstract objective gap of 1/4, not a physical fixedgap NO.

Let t satisfy (6) and take an odd n<=t with n>=t-1 (or the nearest lower positive odd if rounding), for large t. Then M(K_n) is a minor of M(K_t) and hence of the actual normal M. If the full virtual rank-h phase hull of this original normal chart were exact on all actual normal coordinates/all signed linear objectives, minor closure would imply it on M(K_n). The witness above forces

  h(h+1)/2 > n-1,
  h = Omega(sqrt(n))
    = Omega(2^(g/4)/g^(1/4)).                                (7)

Therefore on EVERY simple actual chart excluding at least one of F7/F7* with growing Berge girth, **full projected hull exactness requires virtual local rank growing at least as (7)**. In particular if g=Theta(log N), this is a polynomial-in-N lower bound on the necessary local subspace RANK (up to the stated logarithmic factor), even on regular charts (which exclude both Fano types). This is much stronger than the previous fixed-rank abstract projective/graphic examples: highgirth actual physical triangle incidence and the direct primary basic leaf force a large clique minor intrinsically under the measured simplicity/Fano-exclusion hypothesis.

Do not confuse this with a lower bound on the number of samples, on any proof system using arbitrary higher-degree features, or on arbitrary algorithms for exact physical solutions. It says all rank-h virtual local phase-moment constraints, even exponentially many, cannot yield equality to the ENTIRE actual phase convex hull unless h is large. It does not assert that the particular physical Q3/W objective has the inherited clique pseudo gap (that would need a sign/weight transport theorem). No consequence about the fixedgap all-legal physical decision problem, NP vs BPP, ETH, or general algorithmic complexity is inferred. If actual normals have zeros/aliases or both Fano types occur, (7) does not apply as stated. The unconditional rank-2 forbidden-minor conclusion in Section4 survives the both-Fano case, but its stronger rank growth here requires at least one excluded Fano type.

## 6. Related verified sparse-basic-tree obstruction without expansion

For completeness one can also use the stopping-span mechanism in a verified COMPLETE-port tree for binary classes not necessarily supplied by the primary decomposition. This is a distinct conditional extension. Suppose local basic graphic representations are from a class all of whose SIMPLE graph minors have edge density <=c0 for fixed c0 (e.g. planar or fixed bounded genus by Euler; for K5-free the preceding elementary bound gives c0=4), with other allowed pieces cographic or of rank<=r0. The tree uses the exact complete rank<=2 port quotient representation verified in the previous central collapse theorem; local maps need not be injective. Global actual material normal labels are simple nonzero. Assume g high enough that m_g>2c0 and

  L_g > max( 36c0/(1-2c0/m_g), 36, 2^r0-1 ).

At ANY basic LEAF with actual material set A and unique attaching port, actual cut adhesion <=2 and delta<=6 by Section1. Its actual restriction in the global quotient is a restriction of a contraction minor of its local basic type: on the leaf side the kernel of the local-to-global map lies in its one complete port span, hence is spanned by named port columns, exactly as in the earlier central-kernel proof. Thus if graphic, represent its simple actual restriction by a graph with n<=c0 v; combine (2) to get n<=36c0/(1-2c0/m_g). If cographic, (3) gives n<=36. If rank<=r0, simplicity gives n<=2^r0-1. Every case has n<L_g. Stopping-span therefore places EVERY actual leaf material normal in the shared port image.

This leaf can be eliminated preserving all physical material normals exactly. To verify preservation even with relaxed quotients, let local maps a:GF2^Z->V_parent and b:GF2^Z->V_leaf. Any physical leaf actual column u whose global image lies in the attaching port image must be in the LOCAL leaf port span im b: in a global relation expressing equality to that port, examine the leaf direct-sum coordinates; the only gluing identifications meeting the leaf are b(c) from its one edge, so u=b(c) for some c. The local leaf space is spanned by own actual labels and its port, so it is generated by that port. Remove the leaf and quotient the parent by a(ker b), the exact additional parent-only identification subspace, as follows directly by eliminating the leaf coordinates in the direct-sum quotient. Each nonzero vector of this subspace is in the complete parent port span and is a named port column, so this quotient is an ordinary matroid contraction by existing elements. Reassign every actual leaf material label u=b(c) to the parent column vector a(c) in that quotient. Its global image is unchanged; different choices of c differ by ker b and hence same quotient. No actual label becomes zero or repeated globally, by original simplicity. Complete ports of the parent toward OTHER neighbors retain completeness after quotient: each nonzero vector in an image of a previous complete port span has a nonzero preimage equal to one of the existing named port columns. Remove only the eliminated port labels that are no longer needed; restrict each local space to the span of remaining actual and port labels, dropping only invisible dimensions. Parallel copies/relabeling are allowed and preserve graphic/cographic/low-rank types. Every step is a smaller verified complete-port tree with the SAME actual normal relation space. The graph minor sparsity property survives (take a simple restriction after contractions/parallel extensions; it is a graph minor of the original simple graph). Repeat until a single basic representation remains.

The final entire actual matroid must be simple graphic with edge density <=c0, cographic, or rank<=r0. But graphic with full cubic links satisfies N<=c0 v<=2c0 N/m_g<N; cographic violates the simple full mincut theorem; rank<=r0 has N<=2^r0-1<L_g contrary to stopping-span. Thus there is NO nonempty simple actual highgirth chart with such a verified uniformly sparse-basic complete-port tree at the stated high girth. This does not assume physical expansion and generalizes the verified tree boundary to other typed trees. The direct primary argument in Sections2-5 is much stronger for the specific Fano-excluding binary class because it gives an explicit dense graphic minor from one basic shore; we include the elimination proof to make the earlier verified-tree scope robust rather than assume port kernels injective.

All mathematical statements here are conditional on actual girth/simplicity as specified, use no new raw inventory, and have no generic NP⊆QP/BPP implication.
