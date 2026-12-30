# Actual affine nonzero factors: ordered-block later-annihilator routing, rank capacities, and exact subspace-avoidance choice

## 1. General verified chart (no field or holonomy assumption)

Take a true finite source bank with verified affine hard constraints and actual retained nonzero factors

    v_i(z)=L_i z+c_i != 0

over GF(2). The number of output bits can depend on the factor. The ordinary signed NAE3 projection supplies two output bits (differences of literal truth bits); larger true OR/nonzero factors require their own exact source projection and actual private backfill. Strategic source strengthenings support only existence-safe results, whereas an exact parser retains source equivalence. Remove any factor whose zero equation is inconsistent in the verified full affine chart (universally satisfied), and recognize any identically-zero factor as a contradiction within this chart. Other factor feasibility remains unrestricted.

Gaussian free coordinates z are jointly unrestricted binary bits before the nonlinear factors. Choose any verified invertible affine change of these free coordinates, then any ordered partition into blocks z^(1),...,z^(b), of binary sizes d_j. No field, whole-plane rank, block invertibility, graph or holonomy assumption. The following theorem validates such an actual block chart and makes the assignments mechanically; acquisition of favourable coordinates/blocks is a separate structural issue. The earlier field/triangular holonomy recognizers are one useful way to acquire candidate groups/flags; they are not needed for validity of this backend.

Write each actual linear readout as a block matrix L_i=[L_i1 ... L_ib], with the true affine offset in these same coordinates. All rank and affine operations below explicitly use these matrices.

## 2. Later-column annihilator and actual available provider options

For each actual factor i and block j, form a matrix P_ij whose rows are a basis of the left nullspace of the concatenated later input matrices [L_i,j+1 ... L_ib]. If there are no later columns, use the full output-coordinate identity. Thus

    P_ij L_iell = 0 for all ell>j.

The projected requirement P_ij v_i !=0 is sufficient for the whole true output v_i !=0 (zero projects to zero). It depends only on earlier blocks and the current block, so once achieved it cannot be undone by any later assignment. It is not claimed necessary; choosing such a projection is an existence-safe policy if all factors can be covered.

Let

    r_ij = rank_GF2(P_ij L_ij).

This is the actual rank of its current-block coefficient. If earlier coordinates are fixed, the bad condition P_ij v_i=0 on the current d_j-bit value is a true affine linear system, hence either inconsistent (no forbidden value) or has exactly 2^{d_j-r_ij} forbidden values. The rank is fixed independent of earlier choices; the affine right-hand side includes their actual contributions and the true offset. Ignore options r_ij=0 in the capacity theorem (some may be automatically safe with additional known conditions, but no presumption).

Choose thresholds 1<=s_j<=d_j (or omit a zero-dimensional block). Offer an actual factor-to-block option iff r_ij>=s_j. Give block j capacity 2^{s_j}-1, capped by the actual number m of factors for flow. Each factor capacity one. Compute ordinary integral bipartite capacitated maximum flow, or maximum-weight assignment if genuine owner costs are available. A full flow assigns each actual factor exactly one sufficient projection/block. There is no hidden requirement to satisfy all its offered projections. The thresholds and block ordering can be predeclared or explicitly searched in any verified way (e.g. try fixed uniform rank threshold choices); no general guarantee of a suitable bank.

For each assigned block its actual total forbidden fraction is bounded by

    sum_{i assigned j} 2^{-r_ij} <= (2^{s_j}-1) 2^{-s_j} < 1.

This strict bound works for every possible earlier assignment, since it only uses the exact rank of each forbidden affine system.

More generally **any verified assignment of factors to blocks** with sum_i 2^{-r_ij}<1 in every block suffices, whether or not obtained by the uniform-per-block threshold flow. This heterogeneous-rank version will be used in §4.

## 3. Deterministic exact choice without enumerating 2^{d_j}

Process actual blocks in their declared order. For block j, earlier blocks are already set. The assigned projected zero systems define actual forbidden affine subspaces in GF(2)^{d_j}. Empty forbidden sets cause no problem. Their union size is at most the sum of sizes, strictly less than the cube size by §2; thus a permissible value exists. It can be computed deterministically by exact conditional expectation, not exhaustive enumeration.

For a partial bit assignment p to current block j, compute each forbidden system after substituting those fixed bits. If inconsistent its completion count is zero. Otherwise if its remaining coefficient rank is rho and there are t remaining free bits, the count is exactly 2^{t-rho}. This is Gaussian elimination on the actual affine rows, integer count bit length O(d_j). Sum these counts U(p). The quotient U(p)/2^t is exactly the expected number of assigned projected-zero systems hit by a uniform completion of the remaining current-block bits. At block start it is strictly less than one. On the next bit the average of the two child quotients equals the parent quotient (each forbidden completion belongs to precisely one child); choose a child with quotient no larger. Continue until no remaining bits. The final quotient is an integer strictly less than one, hence zero. Every assigned actual projected output is thus nonzero. Complexity polynomial in dimensions and number of assigned systems; no numerical approximation/random truth guess.

All later input blocks are annihilated by each previously used P_ij, so those achieved nonzero projections remain valid. At completion undo the verified affine chart, satisfy its original hard affine rows, reconstruct the genuine local source projection witnesses, and verify EVERY original source row. In a strategic strengthening bank this is a true original source solution, while failure of the flow/rank certificate is UNKNOWN, not general source NO.

Weighted near variant: if every factor owns a disjoint known group of actual physical source rows with exact satisfying backfill and measured failure-cost upper bound, assign maximum-weight representable factors via the threshold flow. Solve all assigned projections. Only unassigned actual factor owners may fail, hence their measured weight gives a true upper bound on defect, with actual final verification. This is an upper bound, not a lower/OPT equation, and it requires the stated real owner/backfill scope. Actual hard constraints remain met. No universal low unmatched weight assertion.

## 4. Optional heterogeneous-rank LP acquisition with strict rounding slack

The rank-threshold setting is conservative because higher-rank projections can forbid much less than lower-rank ones. For every actual available r_ij>0 let p_ij=2^{-r_ij}. A fractional assignment x_ij>=0 with sum_j x_ij=1 for every factor and

    sum_i p_ij x_ij <= B_j

is an ordinary rational LP (dyadic bit-size controlled by output dimensions). If independently verified B_j + p_j^max < 1 for all used blocks, where p_j^max is the largest available positive option size in block j (one may take the largest on the actual nonzero fractional support), the following standard assignment rounding gives an integral full assignment with total forbidden fraction strictly less than one. This is an additional sufficient criterion, not a general equivalence and not required by the exact threshold-flow theorem.

Sort each block's fractionally assigned factor options by nonincreasing p_ij (deterministic ties), and lay their x-masses consecutively into unit-mass buckets (last potentially partial), splitting a fractional item at bucket boundaries. Regard each bucket as a separate right-hand vertex of capacity one. The mass assignments give a literal fractional bipartite matching between actual factors and buckets, with mass one from each factor and at most one into each bucket. By ordinary integral matching obtain one representative bucket per actual factor, using only edges with some positive mass. Assign each factor integrally to the corresponding real block.

For block j the size of any selected item in its first bucket is at most p_j^max. An item in bucket t>=2 has size no larger than every item occupying previous bucket t-1 (by descending-size packing, even if a split item meets both boundaries). Since previous bucket is full mass one whenever a later bucket exists, its fractional weighted load is at least the size of that selected item. At most one item per bucket. Summing over all selected buckets, the integral assigned load is at most p_j^max plus the original total fractional weighted load, hence at most B_j+p_j^max<1. This holds with unequal ranks and no independence assumption. Use the exact affine-system choice of §3 to backfill.

This is the classical Shmoys--Tardos type additive-largest-item rounding (explicit elementary bucket proof given; no new generic LP-rounding claim). The contribution here is the actual rank-derived forbidden subspace loads, later-annihilating projection options and true exact Boolean reconstruction. Failure of the strict LP slack condition is not a source or even exact assignment impossibility. Uniform threshold flow may work even when this conservative additive slack fails.

## 5. Strict actual singular-projection source carrier (no holonomy/whole-plane hypothesis)

Let r>=9 be odd, and take the simple connected six-regular circulant graph on the r vertex IDs with edges from i to i+1,i+2,i+3 modulo r, viewed as undirected. These are distinct (r odd at least nine, so positive differences 1,2,3 are distinct from their negatives), giving exactly 3r edges. Introduce two independent actual Boolean bits y_u for each vertex u. For every true edge e=uv retain the one actual rank-four nonzero relation

    (y_u+a_e, y_v+b_e) != (0,0,0,0)

with arbitrary specified two-bit affine constants a_e,b_e. This forbids exactly one of the sixteen endpoint colour pairs. There are precisely 3r actual factors, joint binary normal rank 2r (every vertex is incident), and each factor's rank-four normal space is the direct sum of its endpoint bit spaces. Distinct graph edges give distinct rank-four planes since their actual vertex supports differ. No equality deduplication reduces this displayed factor count to binary rank. A direct independent binary provider (one independent normal per factor) can cover at most 2r<3r. Nor can the earlier whole-rank-four-plane direct-sum chart span this joint space, since 2r is not divisible by four for odd r; its necessary rank increment condition fails. These are precise displayed-chart boundaries, not arbitrary solver lower bounds.

Choose any order of the r actual two-bit vertex blocks. For a factor e=uv, if u earlier, its projection onto the two u output coordinates kills the later v block and has rank two at u; the full later-annihilator rank at u is exactly two. At v there is no later relevant block, and its current projection also rank two. All other blocks have rank zero. Thus the actual computed provider options are exactly the two endpoints, each with rank two. This holds for every ordering and every affine offset. Set threshold s_j=2, capacity three at each actual vertex block. Orient edges using cyclic +1,+2,+3 direction and assign each edge to its tail (or head); every vertex owns exactly three true factors. This is an explicit complete allocation, so the actual max-flow criterion succeeds without a supplied truth assignment. Each block chooses a two-bit value avoiding its at most three assigned endpoint forbidden values (the earlier/later projection guarantees the entire factor). Direct actual verification/backfill succeeds.

For comparison, a naive last-relevant-block-only routing with these fixed actual two-bit blocks gives the final vertex all six incident factors, exceeding its rank-two capacity three, for ANY ordering. The full four-dimensional factor maps are singular when projected onto either actual block; no invertible rank-four transport assumption can account for the preceding routing. The new actual later-annihilator options allow a factor to be covered at its earlier endpoint by ignoring the later endpoint's output, a genuine structural enlargement. We do not claim impossibility of other coordinate charts or direct solving methods; in particular the source class is constructed to be satisfiable by the provider orientation.

Actual proper source realization: the four affine bits in each factor are four actual signed literals of its distinct endpoint variables, so the true nonzero relation is an OR4 clause. Encode it by two proper OR3 rows with fresh private s_e,
    (L_1 OR L_2 OR s_e), (NOT s_e OR L_3 OR L_4).
Existential projection gives exactly the OR4; witness s_e=0 when first pair has a true literal, otherwise 1 (then at least one second-pair literal is true). Original source bits each occur once per incident graph edge, degree six; each private s_e degree two. All actual rows proper/distinct because edge private labels are fresh and original endpoint variables distinct. Source connected via actual graph edges and their private splits, bounded occurrence. Not balanced exact-five, native logarithmic-girth or actual quartet-derived rank-four projection. The exact local projection is supplied by this explicit carrier/parser, not asserted blind on arbitrary raw source.

## 6. Interpretation

The projected rank of an actual factor's accessible current-block output after killing all later blocks gives a robust forbidden-volume budget. Exact integral capacity routing plus Gaussian conditional expectation builds true source solutions for the certified block family, even with singular maps, arbitrary offsets, different block sizes and general rank profiles. Algebraic field/triangular recognition can help acquire a good free-coordinate structure, but validity of the backend is purely verified later-annihilator arithmetic. No universal useful block chart/rank-capacity condition, no generic fixed-gap or NP claim, no new fixed-stock run.

Primary standard rounding reference for §4: D. B. Shmoys and É. Tardos, *An approximation algorithm for the generalized assignment problem*, Mathematical Programming 62 (1993), 461–474, https://www.cs.cornell.edu/people/eva/Approx.Algorithm.Generalized.Assignment.Prob.pdf . The actual additive-largest-item bucket bound is proved explicitly above; this classical reference is credited for the rounding primitive.
