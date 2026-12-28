# Divided Möbius integer readouts: exact-target nonlinear monomial-profile projection, and strict topological quadratic consequence

2026-12-28, C3. The prior polynomial exact evaluation-word lattice and target intersection can expose necessary NONLINEAR phase identities, beyond direct affine projection: actual Boolean product coordinates are divided integer linear forms in expanded true eval words, retaining integral values on the full affine lattice. Project them modulo two after exact target intersection. This mechanically yields an affine outer space of true low-degree monomial profiles and all associated necessary polynomial identities. Bounded measured degree only. Strict actual YES cut-chart example from barycentric subdivision of a closed nonorientable triangulated surface: a new quadratic equation obtained by integer division of the sum of true triangle defects is NOT in the GF2 linear span of original quadratic equations; proof uses dual nonbipartition/homology and a star-cycle argument. No generic solver or small equation rank. Credit standard divided Möbius identity, C3 polynomial eval lattice/translation target intersection and B4 squarefree prolongation/C4 quadratic polar and finite Boolean quotient algebra backend. B4/C4 overlap checks: HNF-driven divided readout acquisition distinct; prior finite algebra backend not duplicated.

## 1. Exact integer product coordinates on actual expanded eval lattice

Let actual current affine phase chart preserve all true exact words under consideration. Write y_i=y0_i XOR φ(t_i) for measured actual normal vectors t_i in rank-d true V and arbitrary φ∈V*. Choose any measured finite list of nonzero forms h_j∈V (j=1,...,m; can choose true phase basis, actual material normals, or both), and nominated squarefree subsets J of these readouts up to measured degree k. Homogeneous evaluation b_j=φ(h_j)∈{0,1}. If wanting actual AFFINE bit values b'_j=η_j XOR b_j, known η_j∈{0,1}, see below.

Expand the actual normal dictionary to include all measured forms h_J=sum_(j∈J) h_j for ALL subset sums needed in the following identities (include subsets of each nominated J), excluding zero which evaluates to0. It includes all original actual normals and every derived label needed for previous chosen character-translation hard target equations if using them. All vector sums actual GF2, aggregate true equal labels; no presumed independence. Let z_t=φ(t) on that distinct nonzero dictionary. Compute exact integer evaluation-word lattice L by prior polynomial diagonal Möbius/HNF.

For any nonempty J of size l, the exact Boolean XOR Möbius identity on EVERY true phase is

       2^(l−1) ∏_(j∈J) b_j
           = Σ_(∅≠S⊆J) (−1)^(|S|+1) z_(sum_{j∈S} h_j).      (1)

Indeed Möbius inversion of XOR expansion, with sign as stated; at l=1 it is identity, at l=2 it is z_h+z_g−z_(h+g)=2 b_h b_g. Even repeated or zero sums are handled as exact vector equality; identity true for ordinary 0/1 bits regardless of dependencies. The numerator is divisible by 2^(l−1) on each true binary evaluation word, hence ALSO on their integer span L by linearity. Thus the quotient is an integer linear homomorphism on L: compute using actual integer HNF basis columns and exact division, no rounding. It need not equal a product of arbitrary formal eval coordinates in L (which need not be binary); it is the exact LINEAR extension of a true product readout to the integer lattice. This is crucial.

For known affine shifts b'_j=η_j+(1−2η_j)b_j over integers on true bits, expand the product of these linear expressions. It is a fixed integer linear combination of the homogeneous products for subsets S⊆J, with constant empty product1. Each nonempty term has integral readout (1) provided its subset sums included, so yields exact affine integer readout M_J of all actual affine monomials on L. Signs and offsets are recomputed after actual chart restriction. We may simply use independent homogeneous basis bits φ(h_j) as monomial variables; original actual affine y then still fully expressible by known XOR signs. 

Now solve exact integer target intersection in this expanded L as before: original actual Ay=2 using y=y0+actual signed duplication z, and optionally chosen valid translated target equations. Exact HNF/SNF gives either no solution (sound exact-target NO) or full affine integer coefficient lattice u=u_*+K v for z=B_L u. Evaluate each actual monomial readout M_J on that integer affine solution lattice. Denote m_* vector of their values at u_* and R matrix of their linear increments on K. Since (1) genuinely integer on L, entries integral. Exact projected affine outer space of monomial profiles modulo two:

       Z = (m_* mod2)+span_GF2(R mod2).                        (2)

Every true exact phase's actual monomial profile is in Z, without any approximation. This follows because its actual eval vector lies in L and exact target intersection; the divided readouts are its literal true products by (1). Conversely projection (2) may include many fake nonlinear profiles; do NOT infer their realizability. Its annihilator gives all affine equations on these monomial coords holding on the target-lattice image, hence actual necessary GF2 polynomial phase equations

       Σ_J α_J ∏_(j∈J) b'_j = c,  (α,c from (2)).              (3)

This is an exact nonlinear identity acquisition. Degree≤k. With k=1 on full independent basis this is previous affine phase projection (when expanded constraints same). With k=2 includes true quadratic constraints on phase bits. On direct native odd chart the original q_r=0 are already degree≤2 GF2 (as products of two affine evaluations), so do NOT claim all acquired quadratics are new; strict extra consequence below.

Complexity polynomial in actual expanded dictionary and nominated readout list size and coefficient bits, using HNF closure and exact integer solves. Every numerator in (1) has ≤2^k actual terms, divisors bits O(k); for all monomials on m forms of degree≤k, dictionary all sums≤k size ≤Σ binom(m,j) and arithmetic N^{O(k)} when m≤poly N, fixed k polynomial and k=O(log N) QP where m polynomial. If also translated target bank, combine its earlier measured size. No generic small degree or support count for arbitrary larger k. The projection may be recomputed under target-safe phase restrictions as before. The exact target-preserving nature only, not arbitrary near-word preservation.

## 2. Useful immediate backend interfaces, without new generic solver claim

A direct polynomial local acquisition from (2): for each nominated pair of actual bit forms, include its singleton and pair product readouts. Project Z onto those three coordinates and test the four TRUE local profiles (u,v,uv), u,v∈{0,1}; any absent profile yields a bona fide forbidden pair assignment, hence one necessary binary clause. Test all nominated pairs with actual Gaussian and append corresponding actual 2SAT implications/unary pins. This sees nonlinear product constraints not captured by phase affine projection alone. No sufficiency unless independently verified that all exact target relations follow (may still have non-bijunctive/XOR constraints). Any UNSAT of these necessary consequences is valid exact-target absence.

For a chosen small number q of actual necessary quadratic equations on independent phase bits from (3), apply the prior C4 exact GF2 quadratic Gauss-count backend: indicator of all q zero is 2^(−q) Σ_(λ∈GF2^q) (−1)^{λ·equations}; each quadratic character sum over the phase cube exactly evaluated via polar elimination in polynomial time. Condition on any further affine phase pin by true substitution; count zero implies exact-target branch impossible (equations necessary, not necessarily sufficient). Conditional positive counts permit finding witnesses to this RELAXED quadratic set, and if a measured coordinate/linear profile pinned opposite makes count zero, acquire actual target-safe affine pin. One can compute its entire affine hull by finding a first witness, then for each basis form in current affine-hull annihilator ask conditional count outside; if positive backfill another witness, expanding dimension at most d times; if all outside tests zero, all relaxed solutions in current hull. Time poly(d)2^q, no generic q small. This feeds phase saturation directly. If acquired equations INCLUDE original true q_r polynomial constraints (which are themselves binary Boolean indicators of violation), common zeros are exactly true chart targets, but no claim their required rank small.

A further conditional interface to earlier B4/C4/C7 finite Boolean quotient algebra: if the measured monomial spans/necessary identities obtained in (3) give exact reductions of every product of a verified feature basis (including 1 and all phase coordinates) to linear combinations of that basis on true targets, the standard multiplication/associator/idempotence closure builds a finite Boolean ring. Its finitely many unital maps to GF2 give candidate phases, verify original actual target rows. Every true target multiplicative evaluation factors through the necessary relations, so this is target preserving. See prior finite algebra mothers for full backend; no duplicate claim. Small measured algebra dimension can avoid phase enumeration but no generic existence of product reductions or manageable feature bank.

## 3. Explicit strictly new quadratic necessary identity on a nonorientable barycentric triangle source

We exhibit actual proper logical ternary rows with a verified TRUE graphic cut subchart, not a fictitious auxiliary q. Start with the following ten distinct triangular facets on six vertices (minimal projective-plane triangulation):

       123,124,135,146,156,236,245,256,345,346.

Every K6 edge occurs in exactly two facets (verify finite list), each vertex link is a simple 5-cycle: link has five vertices and each degree2 from the two incident triangles per old edge, hence connected (a simple degree2 graph on five vertices cannot have two disjoint cycles of length≥3). Original triangle complex is a connected closed triangulated surface of Euler characteristic 6−15+10=1, hence nonorientable (closed connected orientable surfaces have even Euler characteristic). We can alternatively avoid surface classification for the exact needed dual property by the explicit odd dual cycle listed below.

Barycentrically subdivide this fixed complex: new vertices consist of old vertices v_i, edge barycenters e_ij and face barycenters f_abc. Every new triangle is a chain (v_i,e_ij,f_abc) with i∈ij⊂abc, six per original face. New graph has 6+15+10=31 vertices, 90 edges (30 old-vertex/edge-barycenter incidences, 30 edge/face, 30 vertex/face) and 60 distinct triangular faces. Every actual graph edge incident in exactly two new faces: either its old edge has two old facet owners, or its fixed old facet has the two possible complementary chains. Every graph vertex has even degree: old vertex 2·5=10, edge barycenter4, face barycenter6. Graph connected, simple.

Use each undirected new GRAPH EDGE as an actual logical material. Each new triangular face gives one actual positive proper ternary row on its three graph edge materials. All scopes distinct, each logical material degree2 (exactly two actual face owners). This is a 60-row, 90-material logical source, NOT yet square cubic. Its true homogeneous GF2 chart contains the entire graphic CUT subchart: anchor any graph vertex o, give arbitrary binary potential x_i to every other graph vertex, x_o=0; actual homogeneous eval on edge ij is x_i XOR x_j. Every true triangular row XOR zero, verified. This subchart rank30 on connected graph (gradient map injective modulo anchor). The full homogeneous chart may include additional non-cut cocycles, since surface homology nonzero. Our strict consequence is on this ACTUAL cut branch, which may be a measured affine restriction in an exact search; do NOT globally assume all exact targets lie in it. This example is TRUE YES even within the cut chart: the natural three vertex types (old vertex, old edge barycenter, old face barycenter) give each new triangle one of each. Set two types potential0, third type1 (complement all if anchor requires0); every face has mixed potentials, hence actual row exactly one selected edge.

On each true graphic-cut phase, actual count-three defect indicator of face abc equals

       q_abc=1−x_a−x_b−x_c+x_ax_b+x_ax_c+x_bx_c       over Z,    (4)

with x_o=0 where applicable. This is precisely 1 iff all three potentials equal. Every face row is true odd; true exact word means all these q vanish.

Sum (4) across actual 60 face owners. Each graph edge coefficient two (two faces), each graph vertex linear incidence degree even (its number incident faces equals its degree in this closed triangulation). Constant60 even. Thus the following is an INTEGER polynomial, equal to half the TOTAL actual defects as a function on true graphic phases:

       T(x)=30−Σ_v (deg(v)/2) x_v + Σ_(graph edges uv) x_u x_v.
                                                                   (5)

Every true exact word satisfies T=0. Reduce coefficients modulo two to obtain a necessary quadratic identity. This identity is acquisible from §1: choose all 30 anchored potential basis forms in the true cut-chart dual (they are actual linear forms in span of original edge normals, obtainable by path sums), plus indicated pairs. Their divided products are true integer quadratic readouts; (4) also equals exact actual q row linear form in the eval lattice, so on EVERY integer affine combination of true phases, 2·T equals sum of true actual q. The integer target intersection gives sum q=0, hence integral T=0. Thus (5) modulo two is valid on projected monomial outer space (2) (not just exact words) and lies in the acquired annihilator. The acquisition need not know surface labels; full degree-two readouts in any measured basis span of phase forms permit this identity after GF2 linear basis transformation (quadratics transform to quadratics on binary inputs). 

### Strictness: NOT in original GF2 quadratic row span

Suppose polynomial (5) modulo2 were a GF2 linear combination of original 60 face quadratics (4), in the anchored independent variables. For any graph edge not incident to anchor o, its pair monomial coefficient in (5) is one. Original face quadratics' pair coefficient is literal indicator of its graph edges away from anchor. Thus a subset F' of faces would have binary edge boundary vector matching the vector E_all of all graph edges except possibly anchor-incident edges. Both full E_all (all graph edges) and sum of selected face edge cycles are binary CYCLES in the graph: all graph vertex degrees even, and each face a cycle. Their difference supported entirely on the anchor star. A simple star has no nonzero binary cycle because each selected spoke has a distinct nonanchor endpoint of degree1 in that support. Therefore difference zero: selected face boundary would have to equal ALL graph edges.

Each graph edge has exactly two distinct incident faces. Their selection bits must sum to one modulo two if their boundary is all edges. This says exactly one face of each dual adjacency selected, a bipartition of the dual graph. Impossible for this barycentric subdivision of a closed nonorientable surface. To see topologically: vertex types 0(old vertex),1(edge barycenter),2(face barycenter) give a canonical oriented order for every face. Along a shared edge, the ordered induced edge orientation from the two canonical face orders is the SAME (same two types and same missing type). A consistent global orientation therefore must assign opposite signs to canonical orders of adjacent faces. Conversely a dual bipartition assigns signs making all shared edges opposite, exactly a global orientation of this triangulated surface. Thus dual bipartition iff orientable. Original nonorientability unchanged by subdivision. 

For an entirely explicit finite check, the following 15 distinct barycentric faces form an odd dual cycle (adjacent listed faces share exactly two chain vertices, including last/first):

       (v5,e45,f245),
       (v4,e45,f245),
       (v4,e24,f245),
       (v4,e24,f124),
       (v2,e24,f124),
       (v2,e12,f124),
       (v2,e12,f123),
       (v1,e12,f123),
       (v1,e13,f123),
       (v3,e13,f123),
       (v3,e13,f135),
       (v3,e35,f135),
       (v5,e35,f135),
       (v5,e35,f345),
       (v5,e45,f345).

All actual chain inclusions verified directly from original facet list. Odd adjacency cycle disproves any dual bipartition without relying on abstract surface classification. This contradicts the putative combination. Therefore the acquired necessary quadratic (5) is STRICTLY outside the original GF2 linear span of all actual quadratic row equations. It is not a contradictory identity on every phase: the actual mixed-type YES phase satisfies all q=0 and hence T=0, while strictness is a comparison of polynomial spaces, not represented feasibility. Do not claim original quadratic system itself incomplete (its simultaneous zeros are precisely targets); claim new nontrivial linear-in-monomials arithmetic consequence beyond its initial row span.

## 4. Actual proper square cubic embedding and scope

Apply explicit ordinary 21× occurrence-cloud construction from previous C3 cone/Fano proofs to the 60 logical rows of the barycentric source. All 90 logical labels degree2, every cloud six singleton copies, two connected triple partitions (or standard connected cyclic) and separate private equality pairs. N0=21·60=1260 actual material IDs/rows, every degree3, proper distinct rows and connected. Actual cut-chart logical odd phases backfill as actual physical odd words by equal singleton copies and private canonical selected p=0,q=1−logical selected bit (equivalently homogeneous p=1,q=1−y_logical). All actual equality rows exact; payload q duplicated three times. This is an actual affine subchart via canonical backfill, retaining at least exhibited exact YES. Alternatively allow all free private split modes over the same cut branch. Any true odd physical word whose logical restriction lies in this cut branch obeys the graph monomial identity; every actual integer target lattice witness in that chart must satisfy all logical payload sums and cloud equality rows over integers, hence the same divided identity. No generic assumption that arbitrary raw odd chart or all exact words use the cut branch. No fixed-gap lower, no new raw/high-girth lift. This example proves strict nonlinear arithmetic acquisition even on a naturally positive connected actual source, not an artificial all-NO polynomial system.

The key advance is exact full eval-lattice projection onto divided true monomial coordinates, with actual nonlinear consequences acquired and verifiable interfaces to earlier quadratic counting/finite algebra. No general small degree/rank/backdoor or NP inclusion is claimed.
