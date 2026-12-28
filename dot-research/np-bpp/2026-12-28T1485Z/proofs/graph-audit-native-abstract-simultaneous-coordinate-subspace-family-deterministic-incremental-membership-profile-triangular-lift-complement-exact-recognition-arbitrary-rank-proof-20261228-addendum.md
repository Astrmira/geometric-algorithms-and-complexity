# Deterministic arbitrary-rank simultaneous coordinate basis by incremental triangular lifts

Scope: exact finite-field linear algebra. This strengthens the preceding randomized simple-spectrum preserving-algebra acquisition to deterministic polynomial time, with no assumption that a common coordinate basis exists. The consequence for rank-two owner support is the previous weighted matching cover lower relaxation, not a general physical witness construction. The simultaneous-basis problem itself is classical linear-algebraic compatibility; no literature priority claim beyond this self-contained constructive proof is made.

## 1. Existing compatible basis and its intrinsic profiles

Let V be a t-dimensional vector space over a finite field, and let S_1,...,S_m be an explicitly supplied family of subspaces. We seek a basis B of V such that each S_i is spanned by a subset of B. We can process the subspaces in any order.

Suppose a basis B for the first j subspaces is known. Every basis vector has a membership profile P subset {1,...,j}, the set of old subspaces containing it. For each occurring profile let W_P be the span of those basis vectors. These spaces form a direct sum decomposition of V; there are at most t nonempty profile spaces. For any subset R of old indices,

    U_R = intersection_{i in R} S_i = direct sum_{P containing R} W_P,

with U_empty=V. This holds because in a common coordinate basis the intersection of coordinate spans is exactly the span of common basis vectors.

The multiplicities n_P=dim W_P are intrinsic to the old subspaces, not to the particular compatible basis chosen. Indeed dim U_R=sum_{P containing R} n_P for all R. By descending inclusion, or ordinary subset Möbius inversion, the collection of these dimensions uniquely determines every n_P (including zeros). This is a proof only: no algorithm need enumerate all 2^j subsets or compute this inversion. Thus any other compatible basis for the old family has the same occurring profiles and same dimensions.

For each occurring P, define U_P by the displayed direct sum. In any old-compatible basis B', every vector of old profile P lies in U_P. Its projection onto W_Q can be nonzero only if Q contains P. Grouping old and new basis vectors by a linear extension of decreasing profile inclusion, the transition matrix is block triangular, with equal square diagonal-block sizes n_P by intrinsic multiplicities. Since B' is a basis, all its diagonal blocks are nonsingular. Hence the projections onto W_P of the old-profile P vectors of B' form a basis of W_P.

## 2. Exact incremental test for a new subspace

Let S=S_(j+1) be the next supplied subspace. From the current basis compute, for each occurring old profile P,

    L_P = projection onto W_P of (S intersection U_P).

The projection is along the direct sum of the other W_Q. Intersections and images are computed by exact Gaussian elimination, with at most t such operations per stage. Let d_P=dim L_P.

Choose for each P a basis of L_P and lifts in S intersection U_P of those basis vectors. The union of these lifted bases is linearly independent. To prove this, suppose a nonzero linear relation among lifts exists and pick a minimal active profile P under inclusion (a profile whose lifted coefficients are not all zero and no strict subprofile is active). Project the claimed relation onto W_P. Lifts from W_Q's upper support can contribute only for Q contained in P, and every active such strict Q is excluded by minimality; incomparable and larger profiles do not project there. The surviving P coefficients multiply an independent L_P basis, contradiction. Thus all lifts independent in S, and

    D=sum_{occurring P} d_P <= dim S.                         (1)

If there exists a common basis for all j+1 subspaces, view it first as an old-compatible basis. Its vectors lying in S form a basis of S. A vector of old profile P among them lies in S intersection U_P. Its projection onto W_P belongs to L_P; these projections are independent by the block-triangular necessity in Section 1. Therefore there can be at most d_P such S vectors with old profile P. Summing gives dim S<=D. With (1), equality

    sum_P dim L_P = dim S                                    (2)

is necessary.

It is also sufficient, and constructs the next basis. If (2) holds the chosen lifts already form a basis of S. For each P extend the projected basis of L_P to an ordinary basis of W_P by arbitrary additional vectors in W_P. Use the chosen lifts in place of their projections and retain the new additional W_P vectors themselves. The union of all these profilewise vectors is still a basis of V: again its transition from the old B is block triangular with invertible diagonal blocks. Each vector assigned old profile P lies in U_P, thus lies in every old S_i with i in P. For each i, the assigned vectors with i in their profile form an independent subset of size sum_{P containing i} n_P=dim S_i, so they span S_i. No assigned vector can accidentally belong to an old S_i lacking its designated bit, since that would place an extra basis vector in the span of this already complete S_i subset. Equivalently its nonzero W_P projection excludes any unlisted S_i. The designated lifted vectors are a basis of S, and no additional new basis vector lies in S (independence). Thus the new membership profiles are simply P with last bit one for lifts, P with last bit zero for additional vectors. This gives an exact updated common basis.

If (2) fails, the preceding necessity proves incompatibility of this prefix, so no common basis for the full family can exist. No assumption on favorable basis choice: every old-compatible basis yields the same exact test outcome. Start with any ordinary basis of V and one empty profile, process all m subspaces, and either reject correctly or output a verified common basis. All profiles stored are subsets of m supplied labels, at most t profiles per stage. All intersections, projections, lifts and complements are ordinary exact linear systems of dimension O(t), with polynomially many steps. Thus deterministic polynomial time in the explicit subspace input and finite-field arithmetic (for a fixed finite field also polynomial bit time). The argument is valid over arbitrary fields with exact linear algebra; no spectrum, extension or PIT condition.

## 3. Consequences and relationship to earlier methods

This theorem replaces the random preserving-algebra simple-spectrum search as a recognition/acquisition method for arbitrary-rank owner spans. The latter remains an independent algebraic sufficient-and-necessary characterization, but randomization is no longer needed for this structural compatibility problem. The special rank-two forced-axis intersection test likewise remains a simpler direct recognition and obstruction-core diagnostic for low ranks.

Once any common coordinate basis is verified, a full-word owner identity sum_r U_r=b with U_r in S_r and zero on owner success gives a rigorous support-cover lower bound on actual owner failures. Rank<=2 support makes the weighted cover exactly solvable by the previous maximum-saving matching construction. Higher-rank coordinate owners instead give general set cover. The present theorem only makes the COMMON-COORDINATE premise mechanically decidable; it neither makes high-rank cover easy nor turns arbitrary correlated owner responses into an attainable cover. A measured failure of compatibility is not a physical exact-NO or fixedgap certificate; it is a rejection of this structural representation.

## 4. Independent fixed finite replay

The incremental algorithm above was independently implemented with exhaustive tiny-field vector calculations (the code uses small-space enumeration only for controls; general algorithm uses Gaussian elimination).

* GF2^3: all 16,384 families drawn from seven lines and seven planes. Compared exact incremental recognition with exhaustive testing of all 28 unordered bases. All agree, 904 compatible.
* GF2^4: all 67 distinct subspaces generated, all 840 unordered bases enumerated for the independent verifier. Fixed deterministic PRNG generated 5,000 families of 1--12 subspaces, including 1,000 explicitly compatible families built from random bases and arbitrary subsets, and 4,000 arbitrary families. Incremental recognition exactly matched brute existence on every family, 1,997 compatible. Every accepted intermediate basis was separately checked for full rank and exact spanning of all processed subspaces.

Counts are finite abstract controls, not evidence about random highgirth physical inputs. No raw data accessed. Parent approved; C4/B4 independent conceptual review requested. The proof is exact without empirical assumptions.