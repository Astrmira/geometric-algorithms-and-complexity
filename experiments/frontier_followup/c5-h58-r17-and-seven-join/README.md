# C5 H58: every 17-edge eight-set packs two diamonds; five seven-join masks excluded

Assume the original 16-site three-dimensional Euclidean open-ball hypotheses with minimum strong net size 12, and K4-free H (missing exact two-site traces) with 58 edges. Use the eight-join exclusion and four-diamond packing exclusion of commit 912a29d. The graph tests here use its same hereditary predicates, not assumed realizations.

**Every eight-set has ≤17 edges.** Take a densest four-set and its four-site remainder. There are at most 5+5 internal edges and at most 8 across: each vertex sees at most two of a densest four-set by the inherited five-site rule. Equality would give two diamonds with an eight-edge join, already excluded.

**Every 17-edge eight-set must contain two disjoint diamonds.** Otherwise take a densest four-set within it. The same accounting forces a diamond, a four-edge graph (cycle or paw), and all eight cross edges. Fix masks 62 and 30 or 39 in lexicographic pair order. The checker r17.cpp exhausts all 16-bit cross masks, requires the two-neighbor cap only into the diamond, checks hereditary necessary conditions and discards a chart if any complementary four-sets are both diamonds. The only remaining labeled charts have masks 13260 and 52275. Their adjacency rows (R17.txt) both describe a complete bipartite K4,4 with just one extra edge. Specifically the part S containing that edge is {2,3,6,7} for 13260 and {2,3,4,5} for 52275, with edge 23 in each. Call the other four sites T.

For each of the eight exterior vertices x let a=|N(x)∩T| and b=|N(x)∩S|. Any same-part pair in the chart has all four opposite sites as common neighbors. Thus **each pair in either part can be seen by at most one exterior vertex**, since a common neighborhood has size at most five.

If a≥2 then b=0: the two tips already have all four S sites and x in their common neighborhood, which may induce at most one edge at size five. The edge 23 has already spent that entire allowance. If x sees both 2 and 3 and any tip, they form a K4, again forbidden. Let c(x) be the number of pairs of S seen by x **other than 23**. Then

    a+b ≤ 2 + c(x) + max(a−2,0).

For a≥2 this is immediate. For a≤1 and b≤1 it is automatic; at b=2 either c(x)=1 or a=0; at b≥3 we have c(x)≥choose(b,2)−1≥b−1. Summing, Σ c(x)≤5 and Σ max(a−2,0)≤Σ choose(a,2)/3≤2. Hence there are at most 23 exterior contacts, even if one x sees all four tips. The opposite eight-set has ≤17 edges, forcing |E(H)|≤17+23+17=57, impossible.

In particular **every pair of disjoint diamonds leaves at most 16 edges on the other eight sites**: 17 would now pack two more diamonds there. This holds without assuming a maximum packing of two. Also, any seven-join pair has 17 internal edges and so needs at least 58−17−16=25 exterior contacts.

## Five explicit dual certificates

Normalize the ordered pair of diamond masks 62,62 by the two internal automorphism groups, not swapping blocks. There are 15 seven-edge join masks passing the local tests. For each of five indicated rows, a one-site attachment mask M satisfies

    2 |M| ≤ B + w · #{listed pairs contained in M}.

Here each two-digit number names two anchor indices between 0 and 7. The checker tries every subset M of the eight anchors with at most two sites in each diamond and with the nine-site hereditary tests. The bound on contacts is half of 8B plus w times the sum, over listed pairs, of 5 minus their already occupied anchor common-neighbor count, all divided as (8B+w·sum)/2.

| Join | B | w | Pairs | Contact cap |
|---|---:|---:|---|---:|
|4972|4|2|63 72 73|23|
|5068|5|1|32 62 63 72 73|24|
|5546|4|2|52 53 73|23|
|13132|5|1|62 63 72 73 76|24|
|13372|4|2|61 71 73|23|

These bounds exclude all five without branching on the remaining eight vertices. The ten unpriced ordered masks in SEVEN.txt are not asserted viable. This does not resolve H58.

The included base.cpp tests the common-neighbor size and matching restrictions, K4 prohibition, forced-completion capacity, independence and uniqueness at three, and reciprocal adjacent-pair obligations as in the preceding four-diamond work. All local rejections persist on adding vertices. No floating-point LP result is needed for verification.

    g++ -O3 -std=c++17 r17.cpp -o r17
    g++ -O3 -std=c++17 seven.cpp -o seven
    ./r17 | diff - R17.txt
    ./seven | diff - SEVEN.txt
    sha256sum -c SHA256SUMS
