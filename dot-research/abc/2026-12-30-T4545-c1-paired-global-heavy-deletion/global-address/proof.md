# Global row/column deletion barrier for the original paired table, by a finite-codimension digit-flip orbit

This extends the sharp sign-rank-seven certificate from its explicit replicated witness banks to the entire paired address stock. It is a constant-fraction obstruction to retaining nearly all paired table rows and columns, not a constant fraction bound on individual sign-entry errors.

## 1. The shifted local witness and its 44 flip constraints

Use the certified seven-label, 64-query rank-seven bank at k₀=14,m₀=8, with all 64 antipodal sign classes and six distinct layer numbers (one layer repeats). For any larger k≥14,m≥8 choose a layer shift c∈[0,k−14] and precision shift j₀∈[0,m−8]. Embed the base bank as in the shifted-certificate proof (q=1), so its label layers are i'ℓ=c+i_ℓ, and its query precisions j'=j₀+j. This yields legal paired labels and actual queries in the larger table. Write a=k+2m,b=k+m.

Consider arbitrary bit flips α∈GF(2)^a for horizontal strings and β∈GF(2)^b for vertical strings, subject only to the equality constraints
    α_(i'+2h)=β_(i'+h),   h=j₀,…,j₀+8
for the six distinct selected layers i'. Let G be this linear subspace of flip vectors. Its codimension is 44, independent of k,m,c,j₀. Indeed the equality graph on horizontal/vertical bit positions has 54 distinct edges, 51 incident vertices, and seven nontrivial connected components, of sizes 2,2,2,3,37,3,2, as checked directly from the seven base label layers. Shifting all horizontal positions by c+2j₀ and vertical positions by c+j₀ does not change this graph. Equality constraints on a connected component of v vertices have rank v−1, and isolated bit positions impose no constraints. Thus |G|=2^(a+b−44).

For each flip vector g=(α,β)∈G transform all 64 witness query strings by the same XOR α,β, leaving their precision levels unchanged. Transform each witness label in layer i' as follows, specifying its legal *flip* on free coordinates (XOR with the old label):

* for each horizontal present bit r≥i', use α_r, except when r=i'+2h with h<j₀, in which case use β_(i'+h);
* for each vertical pre-layer free bit r<i', use β_r;
* set every remaining paired vertical flip at position i'+h equal to the chosen horizontal flip at i'+2h.

This gives legal label flips preserving every paired equation and missing-position zero. For any tested query in the window, every read horizontal label bit uses exactly α (the modified paired bits for h<j₀ are below the minimum read index). Every read vertical label bit uses exactly β: for h<j₀ by the assigned flip, for h in the window by the constraints G, and for pre-layer bits by construction. Paired h>j₀+8 are never vertically read. Hence the common XOR preserves every certified equality comparison and **all 64×7 signs**. Each g produces another actual legal rank-seven certificate, without changing the layer/precision window.

The map on free bits within any fixed layer is bijective as a translation, so repeated-layer distinct labels remain distinct, and distinct layers always differ as addresses. Likewise query rows remain distinct within their precision classes (their different certified masks already distinguish them).

## 2. Uniform orbits on layer labels and query addresses

In any layer i the original table has exactly 2^a legal labels, parameterized by its a free bits: u_i,…,u_a and w_1,…,w_{i−1}. Before imposing G, the flip map of §1 onto these a free bits is a coordinate projection onto a distinct selected subset of the a+b coordinates: all unpaired and late paired horizontal flips use distinct α coordinates; early paired horizontal flips use distinct β coordinates ≥i; and the free vertical pre-layer flips use distinct β coordinates <i. Thus this linear map is surjective on the unrestricted flip space. Restricting its domain to a subspace of codimension 44 reduces its image dimension by at most 44, so a uniform g∈G gives a uniform translated label orbit of size at least 2^(a−44) in that layer. This reasoning also covers the harmless small-exponent cases by reading the probability bound as at most a constant times the deletion fraction.

A raw query address (S,T) at fixed precision j has a+b bits. XOR by a uniform element of G gives a uniform translated orbit of size 2^(a+b−44). Alternatively work with effective query addresses only: at precision j retain precisely the horizontal bits r≥1+2j and vertical bits r≤k+j, the positions read by at least one layer. The remaining raw bits never affect any designated trace. The number of effective addresses is 2^(2k+2m−j). Projecting G onto these relevant bits reduces codimension to at most 44, so the effective address orbit has size at least 2^(2k+2m−j−44), again uniform on its affine image. Effective addresses are not required to be distinct trace masks; they are the common query parameters with wholly unread bits removed.

## 3. A necessary global deletion fraction

Suppose a subset of the original label addresses and a subset of query addresses admits an exact common representation by 4D balls (or 3D balls, or affine halfspaces of dimension at most five), preserving every retained incidence sign. Denote by δ_i the fraction of the 2^a original layer-i labels deleted; by ε_j the fraction of precision-j query addresses deleted, using consistently either raw or effective query parameters.

Fix any local layer block/precision window as above. Every g∈G produces a rank-seven certificate, so at least one of its seven labels or 64 query rows must be absent. For uniform g, by §2 the probability that a given witness label in layer i' was deleted is at most 2^44 δ_i', and a given witness query at precision j' was deleted has probability at most 2^44 ε_j'. The union bound gives the necessary inequality
    sum_over_7_witness_labels δ_(c+i_ℓ)
      + sum_over_64_witness_rows ε_(j₀+j_r) ≥ 2^(−44).               (1)
Repeated layer numbers and precision levels are counted with their actual multiplicity. This is a constraint for **every** c∈[0,k−14], j₀∈[0,m−8], not merely a small isolated within-bank delete fraction.

Let δ̄=(1/k)Σ_i δ_i, ε̄=(1/(m+1))Σ_j ε_j be the deletion fractions averaged uniformly over layers and precision levels (query addresses within a level uniformly, as just specified). Average (1) over all shifts. For each base label index the sum of its shifted δ terms is at most k δ̄, and for each base row's precision the sum is at most (m+1)ε̄. We obtain
    7 [k/(k−13)] δ̄ + 64 [(m+1)/(m−7)] ε̄ ≥ 2^(−44).                (2)
In particular for all k≥14,m≥8,
    98 δ̄ + 576 ε̄ ≥ 2^(−44),
and for k≥26,m≥15 the stronger constants 14 and 128 may be used. Thus an exact 4D/3D transfer of an asymptotically vanishing deleted fraction of labels and query addresses is impossible for the original paired table, even if raw/effective query addresses are allowed to represent arbitrary distinct physical balls individually. The constant is small but absolute.

The proof counts query deletion averaged per precision level, not a uniform fraction weighted by the different numbers of distinct query traces across precision levels. For raw addresses, the number per precision is the same, so ε̄ is also their ordinary uniform overall fraction. For effective addresses it is the explicitly precision-uniform convention. It says nothing about a constant fraction of erroneous entries across the full incidence matrix: label-query orbit pairs are correlated and much sparser than all entries. The earlier within-witness-bank mixed edit theorem is a separate local robustness result. Neither theorem precludes deleting a fixed nonvanishing fraction, changing the digit mechanism, or a different actual geometric lower construction.

## 4. Exact orbit checks

The independent executable constructs three large-bank shifts from the original rank-seven certificate. It recomputes the equality-graph rank by union-find, counts the exact image dimensions on each layer's free label bits and effective query bits by counting the touched independent flip components, exhausts all 256 flip vectors of the unshifted base bank (dimension 8), and samples further exact flip vectors in larger domains. For every flip it verifies new legal address pairing, all 448 original witness signs, and distinctness. The three exact banks have orbit dimensions 8, 57 and 92. The replay checks 1,256 flips, 166,628 legal pairing bits, 562,688 exact designated signs, 21 layer-image and 192 effective-query-image rank checks, 1,256 distinctness checks, and 71 exhaustive uniform-fiber checks for the base bank. The probability/averaging argument above establishes the infinite parameter result, not an empirical extrapolation.
