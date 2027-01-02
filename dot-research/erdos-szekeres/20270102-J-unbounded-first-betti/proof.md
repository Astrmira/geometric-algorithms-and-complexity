# Arbitrarily large first Betti number in actual strict-GP double-sided box complexes

## Exact theorem

For every integer m≥1 there is an actual strict-general-position planar stock of 10m roots with three additive score orders, whose double-sided box complex K has
    number of triangles J=23m,
    critical bank sizes (3,6m,2),
    beta1(K;GF(2))=3m,
    beta2(K;GF(2))=5m−2.
Its loop-only subcomplex has beta1=0 and beta2=5m−2. In particular the first Betti number is unbounded, even with two roles entirely loop-only. The beta1 lower bound 3m holds over any coefficient field (it comes from disconnected links); the displayed exact values are also valid over Q by the same loop-folding formula and the GF(2) loop beta1 zero. This is not a counterexample to J≥n; here J=23m>10m. It decisively refutes the earlier proposed bounded beta1 conjecture.

## 1. Exact prototype

Use the GP ten-root stock in the loop-folding packet, in zero-based list order:
P=(a,y)=[(93566,54099),(57451,31888),(27862,17922),(73718,40260),(97320,82065),
(41092,25745),(16548,7357),(55381,56912),(56907,598),(85764,79603)].
Set c=y−a,d=−y, so a+c+d=0. All 120 area determinants are nonzero and every score order is strict. Its genuine arc banks consist of role0 loops at 8,0,4; role2 loops at 6,8; role1 loops at 4,9,7 and three nonloop arcs 0→5,3→2,1→6. Each of these three nonloops has loop-only link exactly two components, as verified in the preceding exact packet. Full complex v=11,e=33,f=23, boundary-2 rank=20 in GF(2); loop-only beta1=0. The projection on roles0 and2 has all six pairs.

## 2. Uniform actual macro-to-micro expansion

Fix positive integer m. Choose M=10m+1 (integer macro score gaps are at least one). Replace each root (a,c,d) by the m roots
    (M a−2i, M c+i, M d+i),  i=0,...,m−1.
They are still sum-zero; in original coordinates (a,y) these are (M a−2i,M y−i). Every strict intercluster comparison in every stage order is exactly the macro comparison, because micro excursions are smaller than M. Inside a cluster, role1 ordinary order increases i in both c and d, a full microchain of length m; roles0 and2 are F-chains.

Consequently the global role0 and role2 ordinary heights equal their original heights: each ordinary chain can meet a cluster at most once (the intra-cluster pair is F-comparable), and any original chain can take one root per cluster with intercluster order preserved. The F0-maximal roots are exactly the i=0 clones of original F0-maximal roots, because F0 within each cluster is toward maximal a/minimal c; the intercluster F comparisons are uniform. The F2-maximal roots likewise are i=m−1 clones of original F2-maximal roots. Both original banks were all loops; their loop counts are unchanged and equal the unchanged heights, so these are the complete exact lifted loop banks in roles0 and2. This handles m=1 as well.

## 3. Exact lifted role1 critical arc block correspondence

For a macro role1 threshold rectangle of the form c≥s,d≤t (thresholds at original macro score values), use microthresholds c≥Ms,d≤Mt+(m−1). This admits exactly the entire m-root clusters of the macro rectangle. A weighted (here simply length) chain in this rectangle has maximum length exactly m times its macro maximum chain length: any microchain reduces, after grouping by cluster and keeping only one representative per visited cluster, to a genuine ordinary macrochain; each visited cluster contributes at most m; conversely a full macrochain can use all m intra-cluster members in increasing order. Thus the new cumulative table is exactly m times the macro table at all such block-boundary queries.

Form mixed differences between successive macro blocks: the number of genuine micro role1 arcs whose input belongs to macro root p's cluster and output to macro root q's cluster is exactly m times the original corresponding mixed difference. This follows by telescoping the block rectangle queries (or inclusion-exclusion of the adjacent macro row/column boundaries). Therefore precisely m new arcs map to every old arc, and no new arc maps to an absent macro pair.

All copies of a macro nonloop arc are nonloops because their endpoints belong to different clusters. For an old loop (p,p), there are m arcs within that cluster. Unit endpoint uniqueness means their input labels cover all m members and their output labels also cover all m members. Their ordinary endpoint comparison says input index i≤output index j within the microchain. A bijection of {0,...,m−1} with i≤j for all pairs is the identity (sum of both index sets equal). Hence every one is a genuine micro loop.

## 4. Fixed partner pair: exact admissibility of every individual copy

Fix any macro role0 loop at P and macro role2 loop at Q. Their lifted roots are P_0=(Ma_P,Mc_P,Md_P) and Q_(m−1)=(Ma_Q−2(m−1),Mc_Q+(m−1),Md_Q+(m−1)). The shared stage a overlaps iff a_Q≤a_P, exactly the macro condition.

To count the varying role1 arcs, apply the exact two-sided bucket formula. The macro source candidate set is
    X={x:a_x≥a_Q,c_x≥c_P};
the macro target candidate set is
    Y={y:a_y≤a_P,d_y≤d_Q}.
The lifted sets are respectively
    X'={x': a_x'≥Ma_Q−2(m−1), c_x'≥Mc_P},
    Y'={y': a_y'≤Ma_P, d_y'≤Md_Q+(m−1)}.
For each candidate condition, the macro inequality is necessary and sufficient for the entire microcluster to satisfy the lifted threshold, since the threshold uses the appropriate extreme clone offset and M separates distinct macro values. Thus X',Y' are exactly the unions of full clusters of X,Y. Empty cases match. Otherwise the maximum d among source candidates is Md_X+(m−1), and minimum c among target candidates is Mc_Y. The full role1 bucket rectangle is therefore
    input c'≥M max(c_P,c_Y), output d'≤M min(d_Q,d_X)+(m−1).
It admits precisely all full clusters of the corresponding original refined rectangle and has exact chain rank m times the original rank, by Section 3.

In addition every counted micro triple for this fixed lifted pair maps to a counted macro triple: its micro critical arc maps to an actual old critical arc, intercluster stage inequalities give the macro overlap, and any micro source/target witness gives its corresponding macro witness according to the old bounds (in particular output of a source and input of a target are weakly ordered at the macro level even across equality blocks). Thus no copy of an old noncounted arc can enter the lifted bucket. Each old counted role1 arc has exactly m copies available in the full bank. Since the total lifted bucket count is m times the number of old counted arcs, every copy of every counted old arc must appear individually. This proves exact per-copy membership, not merely equality of two aggregate counts. For every lifted role1 arc its link on the two fixed other-role loop banks is isomorphic, under the obvious label map, to the link of its corresponding old arc. As the other two roles contain only loops, these are the full and loop-only links simultaneously.

In particular the complete counted triple family is exactly a blow-up of the prototype by m independent copies of each role1 arc value, with no changes to compatibility support at any fixed outer pair. The exact J value is 23m.

## 5. Exact topological growth

The lifted loop-only complex is the old loop-only complex with each role1 loop vertex replaced by m vertices of that same role with identical links on the unchanged role0/role2 vertices. Adding one duplicate vertex cones off the same link graph already coned by another copy. The inclusion of this link into the previous complex is nullhomotopic through the existing copy; the link is connected by the loop-link theorem. Mayer-Vietoris therefore shows adding it does not change beta1. Starting from the prototype's loop-only beta1 zero gives zero for the expanded loop skeleton.

Each of the original three disconnected nonloop role1 arcs has m genuine nonloop copies, each with the same two-component link. The exact loop-folding decomposition thus gives beta1=3m over GF(2). Over any field this contributes 3m independently of the loop-skeleton term, giving the stated universal unboundedness; over Q the loop-skeleton term is zero because it is zero over GF(2).

For the second Betti number, the vertex count is 6m+5 and the triangle count 23m. The six pair edges on roles0,2 persist, and the other 27 pair edges each lift to m edges. So total edges are 27m+6. The complex is connected. Euler's formula gives beta2= (6m+5)−(27m+6)+23m−1+3m=5m−2. The same computation for the loop skeleton has 3m+5 vertices, 15m+6 edges, 17m triangles and zero beta1, giving beta2=5m−2 there as well.

## 6. Strict GP and exact replay

The straight microchains of the preliminary stock can be collinear. Only the three strict stage orders are used by J, the bank labels and the topology, so a sufficiently small generic rational perturbation preserves all results while making the final stock GP. Here is an explicit finite integer construction (and the replay uses it). Index the preliminary integer points by i=0,...,10m−1 and replace (a_i,y_i) by (L a_i+i, L y_i+i²). Take integer L>(10m)², increasing L if needed. Every original a,c,d comparison remains strict with its sign unchanged, since the original integer gaps scale by L and the jitter differences are smaller; c uses jitter i²−i and d uses −i². For any triple the oriented area determinant is a polynomial in L of degree at most two, with constant term the nonzero determinant of three distinct parabola points (i,i²). Thus it is not the zero polynomial, and finitely many triples forbid only finitely many L. Testing successively finds a valid integer L after finitely many trials, using exact integer determinants. This yields actual sum-zero score stocks and strict ordinary planar GP, not a claim about the unperturbed collinear micro stock.

Run node check.js. It uses m=1,...,8, verifies stage order preservation and every GP determinant with BigInt, computes exact genuine banks and their macro correspondences using the prescribed cluster labels, verifies exact per-copy membership for every fixed partner pair and both old/count cases, and computes simplicial boundary ranks over GF(2). The recorded m=8 stock has 80 roots, beta1=24,beta2=38. All checks supplement the arbitrary-m proof.

The general one-role weighted expansion was independently developed in the project's C4 strand (one_role_weighted_unit_expansion_fractional_equivalence_final, manifest 5c12a6d8dc4b2788d99de8ca0a807837a5faf391229e3c9fd1b4f934c241e70d). This note gives the specialized self-contained all-loop-partner proof and the new exact per-arc topological consequence without relying on an aggregate count alone.
