# Full virtual rank-h phase hull exactness is minor-closed; projective and regular graphic obstructions

Status: abstract binary normal matroid theorem and strict hierarchy rank lower examples. No new raw or physical source; the graphic counter proves an additive objective gap, not a physical fixedgap NO or a lower bound on arbitrary solving. This is the structural followup to the preceding exact full-virtual-rank2 parity/MET projection theorem.

## 1. Full rank-h local phase laws and minor closure

Let T be a binary vector presentation spanning a finite GF2 space V, and let M(T) be its column matroid. Simplify equal normals and handle zeros as required; they are respectively equal phase readouts and deterministic zero. Equivalently retain them with these exact equalities. The finite full virtual rank-h relaxation assigns a real mean d(v) in [0,1] to every v in V, with d(0)=0. For each subspace U<=V of dimension <=h the restriction on U has to be the singleton means of a nonnegative probability law on U*. This is exactly the linear Fourier phase law constraint: put m(v)=1-2d(v) (and m(0)=1),

  p_U(xi) = 2^(-dim U) sum_{v in U} (-1)^(xi(v)) m(v) >=0
  for each xi in U*.

The formula has total mass one, and character expectations m(v) by finite Fourier inversion. The law is unique once all singleton virtual means in that subspace are given, and restrictions to intersecting subspaces agree automatically. Define P_h(T) as its projection to the actual coordinates on T. P_true(T) is the convex hull of all actual phase words (eval(t)) for eval in V*. True laws give feasible full virtual means. Exactness is P_h(T)=P_true(T), equivalently equality of optima for every signed linear objective on actual material means, not necessarily equality of every virtual pseudo-law with an actual law on the whole span.

For fixed h>=2, the class of binary normal matroids with this property is MINOR-CLOSED. The property is intrinsic to the represented binary matroid, not a chosen linear coordinate basis: fix a column basis, express a nonbasis nonzero vector using the unique fundamental circuit, and its basis coefficients are the indicator of the remaining members of this circuit. Thus a binary representation is fixed up to invertible linear change and zero/repeated vectors; that change just permutes virtual subspaces/phases.

**Deletion.** Delete arbitrary actual labels to get T' with span V' (possibly a proper subspace of V). A full rank-h feasible mean system on V' extends to all V simply by d(v)=1/2 for v outside V'. To verify a subspace U<=V of dimension <=h, put U0=U intersect V'. Its given rank-h law exists. Sample that law on U0*, and independently uniform linear phase on any chosen direct complement of U0 in U. This has exactly the specified means on all of U: outside U0 the complement part is a nonzero normal and is unbiased independently. If old T was exact, the extended actual mean system on T has a true phase law; restriction to V' proves exactness on T'. The result also holds for deleting duplicate or zero labels.

**Contraction.** Contract a nonzero actual element e, forming quotient V/<e> with the images of the other labels (which may include zeros and repeats). The full rank-h mean systems on that quotient equal the mean systems on V with deterministic d(e)=0, after identifying d(v)=d(v+e). One direction is pullback: for each U<=V with dim<=h, the law on its quotient image (rank no larger) pulls back to a true law on U*, zero on U intersect <e>. Conversely if d(e)=0, every rank-2 plane containing e has deterministic bit e=0, so its other two means are identical. Thus d is well-defined on quotient cosets. For each quotient subspace of rank<=h, choose a linear section (subspace of V mapping isomorphically onto it); the original local law on the section supplies the quotient law. This checks all small subspaces, not merely actual labels. If old T was exact, the pulled-back actual means are represented by a true phase law, in which e=0 almost surely since e is an actual label and its mean zero. Consequently all true support phases descend to the contracted quotient. This proves exactness after contraction. Contracting a zero label is just deletion. Together these establish minor closure.

These arguments are about homogeneous binary phase spaces. Affine offsets in the objective change coefficients but not the hull. For h=1 the simplified projected hull is just the box; exactness holds precisely when the distinct nonzero actual labels are independent (a dependent subset imposes an excluded Boolean phase). This simpler class is minor-closed too. For h>=rank(V) the full law on V itself is one of the constraints and exactness is immediate.

For h=2 the preceding general binary full-virtual-rank2 theorem identifies the class exactly via Barahona-Groetschel/Seymour: the NORMAL matroid excludes F7, R10, M(K5) minors. Here we prove minor closure for arbitrary h and two explicit obstruction families. No finite excluded-minor list for general h is claimed.

## 2. Projective geometry obstruction: no fixed h works on arbitrary binary matroids

Take r=h+1, all nonzero normals of V=GF2^r as T. This is the rank-(h+1) projective geometry PG(h,2). Give every nonzero virtual label the same mean

  d_h = 2^(h-1)/(2^h-1),   m(v)=-1/(2^h-1) for v!=0.

For a subspace U of rank k<=h, the mass of its zero phase is

  2^(-k) (1-(2^k-1)/(2^h-1)) >=0,

and the mass of any nonzero phase is

  2^(-k) (1+1/(2^h-1)) >0,

because the sum of the signs over its nonzero normals is -1. Thus all the full rank-h local laws are nonnegative and consistent, even though the entire actual dictionary equals all virtual labels. Every true nonzero phase on GF2^r has exactly 2^(r-1) ones among the nonzero normals, the zero phase has none. The pseudo weight is larger:

  sum_{t in T} d(t) = (2^(h+1)-1) * 2^(h-1)/(2^h-1)
                   = 2^h + 2^(h-1)/(2^h-1) > 2^h.

So the full rank-h projected relaxation is not exact on PG(h,2). Combined with minor closure this gives an explicit forbidden minor for EVERY h, not just the rank-2 Fano example. This statement is about some linear objective. It is not a direct claim that every positive exact-one encoding of that matroid has a gap on these constraints.

## 3. Much stronger regular graphic obstruction: rank Omega(sqrt(n)) even on complete graphs

The projective obstruction alone might suggest that for each fixed h the substantial difficulty is nonregularity. That is false. Here is a strict regular GRAPHIC normal counter, using every possible virtual rank-h subspace, with no Fano or larger binary projective geometry minor.

Let n be odd, n>=5, vertices 0,...,n-1. Use V=GF2^(n-1), p_0=0 and p_i the independent coordinate vectors for i>=1. The actual normal of edge {i,j} of K_n is t_ij=p_i+p_j. The dictionary T consists of all binom(n,2) such distinct nonzero normals. This is exactly the ordinary graphic column matroid M(K_n) after deleting the incidence row for vertex 0. Its phase words are cuts of the complete graph. It is regular (or use its standard graph representation over all fields).

Assign the following global virtual Fourier means:

  m(0)=1,
  m(t)=-1/(n-1) for all t in T,
  m(v)=0 for every other nonzero v in V.

The actual edge means are therefore d(t)=n/[2(n-1)]. For any subspace U of rank k<=h let T_U=T intersect U. Its local Fourier mass is

  p_U(xi)=2^(-k) [1 - (1/(n-1)) sum_{t in T_U} (-1)^(xi(t))].    (1)

The minimum over all phases is attained at xi=0; the signed sum there is |T_U|, and at every phase it is at most that. Hence nonnegativity is guaranteed just by |T_U|<=n-1.

To verify the required actual edge-rank cap, view the labels in T_U as edges of a graph on the n original vertices. Edges along a path sum to the endpoint pair normal. Their span lies in U. Thus each connected component of this graph is a complete clique (every reachable pair normal is in U and hence in T_U). If the nontrivial components have sizes s_i, the normal rank of their edge columns is sum_i(s_i-1), because a spanning tree in each component is independent and the other edges are sums of its paths. Put k_i=s_i-1; their sum is <=dim U<=h. The edge count is

  |T_U| = sum_i k_i(k_i+1)/2 <= h(h+1)/2.

The inequality either follows by expanding the square of the sum or concentrating all the rank in one largest component. In particular the actual rank-h cap is SHARP: the span of the edge normals of an (h+1)-clique has exactly that many actual edge normals, provided h<=n-1. Therefore if

  h(h+1)/2 <= n-1,                                             (2)

all local Fourier masses (1) are nonnegative and the full virtual rank-h system is feasible. Its actual expected cut weight is

  binom(n,2) * n/[2(n-1)] = n^2/4.

It strictly exceeds the maximum actual cut floor(n^2/4)=(n^2-1)/4. The actual maximum follows by putting a vertices on one shore, giving a(n-a), maximized at the two integers nearest n/2. The pseudo gap is exactly 1/4 for this witness, which is a strictly positive abstract objective integrality gap, not a linear or physical gap. The minimum full virtual rank h that is exact on M(K_n) must violate (2), hence is Omega(sqrt(n)). This is true even though the normal matroid has no Fano minor and is regular. Conversely (2) is the exact feasibility threshold of THIS chosen Fourier assignment, because the zero phase on the span of an (h+1)-clique violates (1) as soon as h(h+1)/2>n-1. We do not assert that larger ranks are exact, or that other pseudo-means cannot survive.

With minor closure, for each fixed h, any normal matroid containing M(K_n) as a minor for an odd n satisfying (2) is excluded from the exactness class. On graphic input families, in particular a graph containing such a clique minor cannot have full rank-h cut hull exactness. This is a different obstruction from the projective one; all minors of regular matroids stay regular, so the complete graph counter cannot contain a Fano/projective rank>=3 minor. No claim about classification by these two families alone.

This proof needs only an elementary low local Fourier mass fact: a rank-k subspace has a nonnegative law whenever the sum of absolute values of its nonconstant Fourier moments is <=1. The key is the exact clique decomposition count, not a numerical SDP or an assumed symmetry over a selected small virtual bank. All omitted virtual normals really have zero correlation; all subspaces including those involving dense XORs are checked by (1).

## 4. Complementary structural sufficiency already established on small actual normal branchwidth

Credit C3/Graph/C4's previous independent proof `c3-graph-c4-native-abstract-matroid-branchwidth-actual-normal-cut-interface-ternary-plane-median-bag-rank2w-exact-full-Fourier-moment-LP-automatic-Oum-Seymour-acquisition-proof-20261228.md` (16,530B): on an actual normal matroid branch-decomposition with cut span-intersection dimension <=w, a verified polynomial number of local bag Fourier constraints of rank <=2w suffice for the exact actual phase hull. Their trivalent bag construction uses the two child interface spans and contains the parent interface; consistent bag laws glue along both interfaces to a genuine phase law on the full normal span. They also gave the mechanical supplied/promise decomposition acquisition conditions. We only use their already proved result as a corollary, not a new gluing theorem: since the full virtual rank-2w relaxation includes every one of those small bag constraints, its projection is exact. Hence bounded actual branchwidth is a sufficient (not necessary) structural condition for this minor-closed hierarchy. In particular an appropriate measured small tree can realize the sparse exact hierarchy without enumerating all ambient virtuals. Arbitrary rank-h full-bank LP optimization/separation in general remains unproved polynomial. The rank-2 separation class and its polynomial certificate acquisition are the separate proved preceding results.

For graphic normal matroids, K5-minor-free graphs are already full-virtual-rank2 exact by the preceding metric/cycle theorem, irrespective of potentially large graph treewidth. So the branchwidth sufficiency is not necessary. The new complete graph counter and minor closure distinguish actual sparse structural acquisition from assuming all regular normal banks are easy for bounded-rank local indicators.

## 5. Predeclared fixed exact finite controls

Self-contained replay and JSON result same stem plus `-replay.js` and `-result.json`, no raw or stock search. Replay enumerates every subspace by adjoining one independent vector to a previous subspace span and deduplicating the sorted complete span. Enumerates all linear phases on each subspace via its independent basis; verifies nonnegative integer-scaled Fourier probabilities. Projective controls exactly match the formula; graphic controls check full normal dictionary edge cap and true phase cut maximum.

* PG(2,2), h=2: subspace counts 1,7,7 (ranks 0,1,2), 43 local phase mass checks, pseudo sum 14/3 versus true max4.
* PG(3,2), h=3: counts 1,15,35,15, 291 phase checks, pseudo 60/7 versus max8.
* PG(4,2), h=4: counts1,31,155,155,31, 2,419 checks, pseudo248/15 versus max16.
* K5, h=2: rank4 ambient, actual10 normals; subspace counts1,15,35, 171 local phase mass checks; actual edge ranks caps0,1,3, minimum scaled local numerator1 at rank2; pseudo25/4 versus true max6.
* K7, h=3: rank6 ambient, actual21 normals; counts1,63,651,1395, 13,891 local phase checks; exact actual rank caps0,1,3,6, min numerator0 at rank3; pseudo49/4 versus max12.
* K11, h=4 is explicitly analytic only, with local cap10=n-1, pseudo121/4 versus true30; no exponential enumeration there.

These are tiny normal polytope controls, not new actual cubic physical inventories. The main results are the proof of minor closure, the projective and regular complete graph obstruction families, and the prior branchwidth sufficiency put in the same intrinsic hierarchy. No claimed general NP inclusion.
