# Parent multiplexing: sharp all-ball windows up to linear log width

Fix 0<a<b<1. Put L=log₂ N. For **every** fixed 0<γ≤1 there is one compact atomless law in R³, a bounded injective rational sequence in its support and a countable rational open unit-ball library with the common core B(0,1−η), for any fixed 0<η<1, with the following property. For every sufficiently large N there is a window of Θ(L^γ) consecutive dyadic scales inside [N^a,N^b]. For **all integers** k between its endpoints,

    k τ_k/N = Θ(L^(1−γ) log L).

The lower bound uses only the library; the upper bound allows **every real ball**. This works simultaneously for every length-N positive odd-stride progression of the sequence and almost surely eventually for iid prefixes from the law. Each sampled site participates in a witness of size between k and 8k at each such k. In fact one can prescribe exact dyadic-grid masses on the support, with full participation.

This improves the previous matched stretched lower amplitude for γ≥1/2 and extends the sharp-window tradeoff to γ=1. The price is deliberate: **different parents carry the hard cost at different scales**. Full participation is not a claim that each site is essential to the lower bound. This does not solve free C1's full logarithm throughout a polynomial band.

## Local spectrum theorem

At a large generation, let p bits have been read and add D bits, S=p+D, with p=Θ(D). The 2^p equally weighted parents each have 2^D eventual children. Let w=floor(log₂ D), and take any distinct integer starts t spaced at least w apart in [D/3,2D/3]. Assign the parents arbitrarily among these starts, proportions f_t. For a target e=2^(−p−x), x in [D/3,2D/3+w], write G=eτ_e for the support strong cost, or for empirical strong cost under weights on the support with every final child between 2^(−S)/2 and 2·2^(−S). Then for all real balls

    G ≤ C(log D + D Σ_{|x−t|≤100 log₂ D} f_t).

For x in [t,t+w], whenever h=e·2^S is integral, the library **exactly e in law** costs at least c f_t D/e support points and covers the entire support. Empirical weights as above make these tests e/2 to 2e in mass, with the same cardinality lower bound at e/2. For arbitrary x in such a cell one can round h up, still obtaining this lower bound up to constants. In particular profiles bounded below by log D with bounded neighboring ratios can be synthesized up to constants on consecutive cells by allocating proportions proportional to desired heights, with total height budget Θ(D). The upper estimate's logarithmic baseline is not a lower bound in empty cells.

### Three layers in a parent

Set v=t+2w. Use the exact cleaned exchange table of
[matched windows](../c1-matched-windows/README.md), parameter v, with d=s(8q−1), s=ceil(6 log₂ v), q=floor(v/(8s)), u=v−d in [0,9s]. First split the parent into 2^u groups along a short curved arc, then give each group its own 2^d-label exchange table, finally split each label into 2^(D−v) clones along a short curved arc. Each split has uniform weights. The group layer merely corrects the radix rounding. Different parents have synchronized D-bit endpoints but different intermediate depths. Order slots by these three bit blocks, reading low bits first.

Apply the two separations from
[all-ball matched windows](../c1-allball-matched/README.md) at each of the three layers. For the table use precisely its unperturbed reference cylinder, including the mixing exponents there. The resulting disjoint label neighborhoods inside a group have at most B exceptions to reference whole-label signs for any sphere, with B absolute. At each layer also enforce general position over the whole layer by arbitrarily small rational translations of each site together with its private tangent center (except the distinguished zero children). Inherited zero children already have general position. Shrink disjoint neighborhoods further so no sphere meets more than four of this layer's neighborhoods globally, by compactness of normalized sphere/plane coefficients. All descendants stay within these neighborhoods.

For the two curved layers take the local arc P(z)=(z,1+z²,z³), small distinct nonnegative rational z including zero. Its sphere power has degree ≤6 and is never identically zero for any nonzero sphere or plane coefficients, since 1,z,1+z²,z³,||P(z)||² are independent. Thus at most six exceptions by compactness and the reference trace is a union of at most 13 consecutive intervals (including possible isolated zeros). A straight line would not work for this compactness argument because a limiting plane could contain it. For private tangencies choose a rational unit vector n close to the normalized upward normal (−2z,1,0), so n·(P(y)−P(z))>0 for every other site, by the exact difference +(y−z)² before normalization. Set private center P(z)−n. At zero take n=(0,1,0). Centers approach zero as the whole patch shrinks, and private exclusions are strict.

As in the matched construction use rational orthogonal alignments and translations to place a zero child at the parent with arbitrarily small changes in centers. Keep all center changes summably within η, all strict signs on descendants and diameters tending to zero. The first root is near (0,1,0) with center zero; choose all sites close enough to that vector and all centers close enough to zero for the monotonicity below. This gives the usual compact injective address map, atomless uniform digit law and rational eventual-zero sequence.

### Exact trimming and participation

For an assigned parent in the desired cell, the requested number of labels per group is

    l=ceil(h / 2^(D−v))=ceil(2^(v−x)).

This lies between 2^w and 2^(2w)+1, hence is Θ(D) or larger and ≤v^4. Rounding h up first does not change l. The cleaned table costs Ω(2^d D/l) per group on its l-hit paths. Each such path is a private group test taking whole clones. It takes at least h final children. Shrink its trace to exactly h by sliding the unit center **away** from the patch along the negative global second coordinate. All squared distances increase strictly. A generic tiny rational perturbation of the starting center, preserving signs, avoids simultaneous crossings: for each pair the centers equidistant at distance one lie on a circle or smaller set, whose projection transverse to the slide has empty interior and is closed. Take a rational stopping parameter between crossings. The slide can stay within the current arbitrarily small center budget, since as group patches and their test centers shrink to the group site and private center, any fixed small negative step excludes the entire group (the second component of the site minus center stays above 1/2). Other sites remain excluded. Make these finite choices before fixing final-child neighborhoods. Thus the smaller traces still require hitting every original path by projection. Summing across groups and assigned parents gives Ω(f_t 2^(p+v) D/l)=Ω(f_t D/e).

For participation in *every* parent start at each final child's private center and slide toward the patch along the positive second coordinate. It enters first, by strict exclusion of siblings. An arbitrarily small generic perturbation keeps it first (one may start slightly before tangency), and each successive count through the whole parent is attained: choose the parent patch tiny compared with a positive step that is still within its center budget and preserves exclusions of all other parents by strict slack at its private center. Distances strictly decrease throughout. Take rational centers at count h. As above, these finite tests are protected on all descendants. Exact support masses and participation follow. These extra tests cannot weaken the hard lower bound.

### Upper estimate for arbitrary balls

Buy a representative in each parent and group. This costs O(2^p D^55)=o(1/e) for large D. A missed heavy ball can hit at most four groups globally, since it cannot fully contain a group neighborhood. In one group it has mass ≥e/4. Let W=2^(−p−u) and m=2^(−p−v) denote nominal group and label masses.

If m≤e/C₀ for a large absolute C₀, apply the robust template procedure in all-ball matched windows §§2–3 at this group. Explicitly buy weighted reference e/8-nets B+1 times deleting purchased labels, with one actual representative per purchased label. At most B exceptions, each of mass ≤2m, and at most B purchased template hits in a missed ball leave reference weight ≥e/4−4Bm≥e/8 in every pass. This is impossible. The VC union bound costs O(WD/e). If e/m>D^30, the bounded-path remainder in note 120 has O(D^19) labels and negligible weight, so its weighted simple-piece and rectangle bounds give O(W log D/e). Here log₂ of the ambient address count is O(D) and every switch radix is O(D^18).

Otherwise buy one representative per label in that group at cost W/m≤C₀W/e. A missed ball with group mass ≥e/4 must have ≥e/16 in a single label since at most four label neighborhoods are crossed. Inside each label the curved split has ≤6 exceptions, each of mass ≤2·2^(−S)=o(e). Repeat the preceding deletion argument seven times at threshold e/32 on its reference arc. For ≤13 intervals, weighted greedy cuts at mass e/(32·13) cost O(m/e): scan in order and purchase whenever accumulated mass reaches the threshold, then reset. Thus this branch costs O(W/e). All arguments work with closed or open balls. Summing over groups proves the estimate because the intermediate expensive regime has |x−t|≤100 log₂ D.

## Calendar and application

Choose λ>1 close to one, D_i=ceil(λ^i), p_i=Σ_{j<i}D_j, S_i=p_i+D_i. Take M_i=max(1,floor(D_i^γ/(20w_i))) consecutive cells starting at floor(D_i/2), assigning parent counts as equally as possible. Ignore finitely many initial generations, using simple curved splits. Then f_t=Θ(1/M_i), at most O(1) cells enter the upper sum at any x, and D_i/M_i=Θ(D_i^(1−γ) log D_i).

Choose a closed interval [c,d] strictly inside (1−b,1−a), with λ<d/c and (1−1/λ)d small compared with the distance of [c,d] to the endpoints. For every large L some S_i/L lies in [c,d], since consecutive ratios approach λ. Thus D_i=Θ(L), N/2^S polynomially large, and the whole cell run corresponds to empirical thresholds in the band. Every odd stride gives floor/ceiling final-child counts by residues. For iid prefixes a union bound over ≤2^S children against Chernoff failure 2exp(−N/(12·2^S)) is summable. For integer k choose x=log₂(N/k)−p in the run with two units trimmed off each end. Apply the upper estimate there and the lower construction at h=ceil(2k·2^S/N), i.e. x−1 before rounding. The empirical counts are between k and 8k. Rounding endpoints inward to powers of two retains Θ(L^γ) dyadic scales. This completes the claim.

Run python3 -B check.py for reduced exact controls. The asymptotic construction depends on the cited exchange and all-ball lemmas, not numerical search.
