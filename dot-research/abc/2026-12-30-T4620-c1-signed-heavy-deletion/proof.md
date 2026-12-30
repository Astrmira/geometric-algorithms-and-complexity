# Arbitrarily signed paired digits: obstruction survives heavy-only queries and vanishing-fraction deletions

This is a strengthening of the finite rectangle sign-rank-seven theorem for arbitrary offsets, not just for the unsigned construction. It directly addresses deletion of all the light ranges, and also permits small average deletions from the heavy ranges and the labels.

## 1. Blocks and heavy families for arbitrary signs

Use the signed address table of the preceding finite-rectangle packet: every label in layer i obeys u_(i+2h) XOR w_(i+h)=beta(i,h) for h=0,…,m, and all allowed addresses occur. Each designated precision-j query reads a horizontal suffix from i+2j and a vertical prefix through i+j.

A query has a nonempty block in layer i iff

    s_(i+2j) XOR t_(i+j) = beta(i,j),

and when nonempty that block has exactly 2^j labels. Indeed exactly h=j has both partner bits read; every earlier pair has an unread horizontal partner, every later pair an unread vertical partner, and the j unread **unpaired** horizontal coordinates i+1,i+3,…,i+2j−1 are free. All other legal bits are prescribed by the read values and paired equations. Distinct visible assignments of one layer thus give disjoint nonempty blocks. In particular, every label layer has exactly 2^a addresses, a=k+2m.

The effective query address consists of the horizontal bits starting at 1+2j and vertical bits ending at k+j, a total E_j=2k+2m−j independent bits. Its k hit-layer tests involve disjoint pairs of those bits. Under a uniformly chosen effective address, regardless of all offsets, the number of hit layers is exactly Bin(k,1/2).

Fix any 0<eta<1/2. Let H_j be the distinct nonempty designated trace types of size ≥(1/2−eta)k·2^j in the original full signed table. We first prove that even the union of these genuinely heavy types alone still has sign rank exactly seven for sufficiently large k; then obtain a global deletion bound.

## 2. Nonempty-trace injectivity with offsets

At fixed j, a nonempty trace tells us its first and last nonempty layers i_−,i_+. Any one hit label in i_− gives every effective horizontal query bit from i_−+2j onward. Any one hit in i_+ gives every effective vertical query bit through i_++j. For an earlier missing layer i<i_−, we know its vertical paired bit and its block is empty. Thus the corresponding missing effective horizontal bit is

    s_(i+2j) = 1 XOR beta(i,j) XOR t_(i+j).

Similarly for a later missing layer i>i_+, its missing vertical bit is 1 XOR beta(i,j) XOR s_(i+2j). This recovers the entire effective address exactly. The only noninjective trace type is the empty trace; it has exactly 2^(E_j−k) effective addresses, since every one of k independent paired comparisons must fail. Consequently there are exactly (2^k−1)2^(E_j−k) distinct nonempty types at j, including its heavy subfamily. Nonempty types from different j are distinct as well, since their layer block sizes are different. These are full-stock statements before any deletion.

## 3. A uniform signed witness orbit

Use the finite-rectangle theorem in any translated 28-layer, seventeen-precision window of the larger k,m stock. Depending on its four small rectangle parities, one of five local bank choices supplies all 64 antipodal seven-sign classes: one of the four translated B1 banks of dimensions (14,8), or the B2 bank of dimensions (28,16). Denote its actual layer shift by c, precision shift j0, and local parameters by (k0,m0). There are seven actual witness labels at six distinct layers.

Independently define one global horizontal bit-flip variable α_r and one vertical bit-flip variable ω_r for every address index. Restrict them to the homogeneous subspace G given by

    α_(i+2h) = ω_(i+h)

for every one of the six selected true witness layers i and every h in [j0,j0+m0]. This condition involves only which bits overlap, never the signed offsets. For B1, the equality graph has 54 edges, 51 incident vertices and 7 components, hence codimension 44. For B2 it has 102 edges, 73 incident vertices and 5 components, hence codimension 68. Every other bit is an isolated free coordinate, so the full-space codimension is at most 68.

For any g in G, XOR the witness's label and query address bits by the corresponding flips. Keep missing label bits zero, and repair earlier paired equations by setting their unread horizontal partners, later ones by setting their unread vertical partners. Within the local window no repair is necessary: the equal flips preserve every arbitrary beta(i,h). Outside the window the repairs cannot change a tested comparison. This is precisely the safe shift repair from the finite-rectangle proof, applied after a flip. All 448 actual comparisons, including every empty-on-witness-positive class, remain unchanged.

For a fixed query, its effective-bit vector after this transformation is a uniform element of a translated projection of G. Projection of the *full* unrestricted flip space onto all E_j effective bits is surjective. A linear restriction of codimension at most 68 loses at most 68 dimensions under any surjective projection, so this orbit has at least 2^(E_j−68) elements.

For a fixed witness label, choose as its free address coordinates: every unpaired legal bit, and one bit of each pair. For h<j0 choose that pair's vertical partner; for h>j0+m0 choose its horizontal partner; for local-window pairs choose either partner. These are exactly a independent bits of a legal address (the other bit is obtained by its fixed signed equation). The repaired transformation on these free coordinates is simply the corresponding distinct original flips; each is a separate coordinate in the full unrestricted flip space. Thus the label projection is likewise surjective before restricting to G, and the resulting uniform legal-label orbit has size at least 2^(a−68). This proof is independent of β and allows arbitrary full-stock shifts and padding.

## 4. Every witness row can simultaneously be globally heavy

For any one witness query at precision j, the k layer tests use pairwise disjoint horizontal/vertical positions i+2j and i+j. At most floor(73/2)=36 of these tests have both positions incident to the selected equality graph; the remainder each contain at least one isolated bit-flip coordinate unique to that test. Conditional on all its shared graph-component flip values, these remaining at least k−36 indicators are independent fair Bernoulli variables. The fixed signed β only changes each test's baseline, not its fairness. Consequently, under a uniform random g∈G,

    #hit layers stochastically dominates Bin(k−36,1/2).

If k≥36/eta, the gap between this binomial mean and the heaviness threshold (1/2−eta)k is at least eta·k/2. The elementary binomial Hoeffding bound gives P(not heavy)≤exp(−eta²k/2). Thus for

    k ≥ max(28,36/eta,2 ln(128)/eta²),   m≥16,

with ceilings, the union bound over the actual 64 witness query rows is at most 1/2. No independence between different rows is claimed or needed. In particular, some g makes **all 64** rows globally heavy, even though one of these rows is empty on the seven distinguished labels. Their masks on the distinguished labels still cover all antipodal classes; thus sign rank at least seven, and all heavy ranges still require ball dimension five. The independent-address five-dimensional realization from the finite-rectangle theorem gives the matching upper bound.

## 5. Uniform distinct-heavy-trace deletion bound

For each layer i let δ_i be its deleted fraction of original legal address labels. For each precision j let ε_j be the deleted fraction of its original distinct heavy trace types H_j, measured **before** label deletion. Assume every retained incidence has an exact representation by balls in dimension at most four (also enough: any real strict score matrix of rank at most six). Empty H_j is not an issue under the stated large-k regime; in any event its fraction can be taken zero if empty.

For a random orbit element g, its seven labels remain individually uniform over the affine address orbits of Section 3. Each label loss probability is at most 2^68 δ_i. At fixed precision, nonempty effective-address injectivity in Section 2 means each deleted heavy type has exactly one effective address. Its total number is at most ε_j 2^E_j, so a given witness query's probability of hitting a deleted heavy type is at most 2^68 ε_j. This holds without conditioning on the heaviness event and despite arbitrary signed query selection or arbitrary deletions.

If all 64 genuine heavy witness types survive and all seven labels survive, the retained submatrix contradicts rank ≤6. Take a fixed 28-layer/17-precision window, select its one valid rectangle bank as above, and use the uniform orbit. Since the probability of some witness row being unheavy is ≤1/2, union bounding the remaining possible failures gives in that window

    Σ_(7 selected labels) δ_(layer) + Σ_(64 selected rows) ε_(precision)
        ≥ 2^(−69).

Average over every one of the (k−27)(m−15) translations of the enclosing 28-layer/17-precision window. The valid local bank may depend on the actual β, so to obtain an unconditional averaged bound sum the costs of all five possible bank choices at each window, which can only increase them. Each of these five templates has seven labels and 64 row positions independent of the translated window. Write δ̄=(1/k)Σ δ_i, ε̄=(1/(m+1))Σ ε_j. The resulting explicit inequality is

    35 k/(k−27) · δ̄ + 320 (m+1)/(m−15) · ε̄ ≥ 2^(−69).

All multiplicities are allowed in the template count; no choice-independent local alignment is assumed. For example, as k,m tend to infinity, jointly vanishing precision-uniform deleted fractions of label and heavy distinct-trace types cannot make the arbitrary-signed full table representable by four- or three-dimensional balls. The constant is small but strictly positive and absolute. Even permitting free deletion of every light designated range does not change the obstruction. No claim is made about an unweighted pooling of exponentially different numbers of trace types at different j, arbitrary sign-entry editing, or a fixed large deletion fraction. Nor does this establish impossibility of a different non-paired strong-net construction.

Uniform positive clones preserve the exact conclusion after choosing one representative per retained original address type. Arbitrary weights require an extra uniform lower bound on each nonempty block mass in order to infer that the orbit's count-heavy rows are weight-heavy; no such general assertion is made here.

## 6. Exact replay

The standalone replay reuses the finite rectangle symbolic certificates, selects the legitimate bank for each of the 16 possible small-rectangle parity patterns, and fills all remaining actual signs by a deterministic independent-looking bit function. It solves each initial bank on a larger shifted stock with k=128,…,248. The equality graph components are computed from the actual selected layer indices and local window; codimensions 44 or 68 are verified. For each of the 64 rows per stock, enumeration of all shared-component assignments plus exact BigInt binomial coefficients yields its exact nonheavy probability (eta=1/4); each 64-row union bound is strictly below 1/2. There are 1,024 exact distributions, 124,928 component assignments, observed at most 22 correlated layer tests. Eight actual constrained flips per stock are completed with true signed pair repairs and checked by literal read comparisons: 57,344 incidence signs and 20,160 signed pair equations, with all-heavy gauges present. The additional five small signed entire-address checks enumerate 9,952 effective queries, reconstruct all 9,368 nonempty types uniquely and check the exact empty-fiber formula. These exact finite controls accompany, but are not the basis for, the general bounds above.