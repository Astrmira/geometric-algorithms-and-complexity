# Literal negative answers to Keller–Smorodinsky Problems 4.1 and 4.4

Source: Chaya Keller and Shakhar Smorodinsky, *New Sufficient Conditions for Linear-Sized Epsilon-Nets and (p,2)-Theorems*, arXiv:2507.07269v2, revised 2026-01-02. [Version record](https://arxiv.org/abs/2507.07269), [full text](https://arxiv.org/html/2507.07269v2), Definitions 1.3, 4.3 and Problems 4.1, 4.4. Checked 2027-01-01 UTC. The following answers the literal stated formulations; we make no priority, publication, or external acceptance claim.

## Common hereditary bound

Take the point part P and the range part S. For all finite P'⊂P, S'⊂S, suppose the induced incidence graph is K_{a,b}-free, with a point-side and b range-side vertices. If every point has degree at most 2, then for b≥2, |I|≤2|P'|≤b|P'|+a|S'|. If b=1, every range has fewer than a incident points, so |I|≤(a−1)|S'|. This proves Definition 1.3 with c=1 for every a,b≥1. Dually, if every range has degree at most 2, for a≥2 use |I|≤2|S'|, and for a=1 use |I|≤(b−1)|P'|. All estimates hold after arbitrary induced deletions. No dependence on input size or a,b is hidden.

## 4.1 — linear (p,2) cannot follow from that bound

Let S consist of the lines L_i: y=i x−i², for i∈positive integers, and P all their pairwise intersections. For i≠j the intersection is (i+j,ij). Substitution into L_k gives (k−i)(k−j)=0, so every point is incident to precisely two distinct lines. The preceding hereditary bound applies. On the finite induced stock S_m={L_1,...,L_m}, P_m={L_i∩L_j:1≤i<j≤m}, m≥3, every two ranges intersect but a point hits at most two ranges. Any transversal needs at least ceil(m/2) points; choose pair intersections of a matching covering all lines (if m odd add one more pair), achieving exactly ceil(m/2). Thus packing number 1 and unbounded hitting number even for p=2. The primal VC-dimension is at most 2, since shattering three points would require at least four distinct ranges containing one point. This is ordinary actual point–line incidence, not an abstract hypergraph requiring unrealized edges. It does not claim anything about hitting arbitrary convex sets on the entire plane under a different ground/range convention.

## 4.4 — bounded VC plus the hereditary bound does not imply bounded shallow-cell complexity

Let P={(i,i²):i∈positive integers}, and take one secant line for every unordered pair of distinct points. No line contains three such parabola points, so each range is exactly its chosen pair. The dual hereditary bound above gives c=1 for all K_{a,b}, in particular K_{t,2}. The fixed infinite incidence hypergraph has VC-dimension exactly 2: on a chosen pair, all four traces occur by selecting pairs using additional points, but no triple can be contained. For any m points every one of their binom(m,2) pairs is a distinct actual range trace of size 2. At l=2, for the fixed infinite H, no constant C and fixed exponent c(H) can bound binom(m,2) by C m 2^{c(H)}. Uniform finite-class shallow-cell bounds fail as well. The use of a fixed infinite ground hypergraph makes the quantifier on c(H) harmless.

### Ordinary strict balls in R³ can realize the same second example

For t positive integer set X(t)=(t,t²,t³) and F(t)=||X(t)||²=t²+t⁴+t⁶. For each distinct i,j choose the unique cubic Hermite interpolant H_{ij} matching F and F' at i,j. For any real t≠i,j the standard four-node Hermite remainder formula gives
    F(t)−H_{ij}(t)=F''''(ξ)(t−i)²(t−j)²/24
for some ξ between the smallest and largest of t,i,j. Here F''''(ξ)=24+360ξ²≥24. Thus every other integer has power ≥1. Write H_{ij}(t)+1/2 = A+B t+C t²+D t³, and choose ball center c=(B,C,D)/2 and radius²=||c||²+A. Its signed power at X(t) is F(t)−H_{ij}(t)−1/2. At i,j it is −1/2, implying radius²>0, while at every other integer it is ≥1/2. The selected actual strict balls therefore have exactly the same pair traces, with all foregoing hereditary and VC properties. This is a restricted selected family of balls, not a statement about the full ball range space.

## Status

Both printed implications have negative answers under the cited definitions. This does not refute their positive theorems or any alternative strengthening involving both primal and dual conditions, an additional ground/range closure, or other unstated restrictions. No claim is made about whether the authors or another researcher had already noticed these examples. Any new version or erratum changing the problem statement requires a separate status review.

Root native replay: MATCH on 109,683 assertions, including every listed pair on 31 real moment-curve labels (9,300 powers) and 69,146 biclique-free cases. Primary version record and printed definitions checked independently. The explicit polynomial in the main proof is the same Hermite interpolant used in this independent derivation.
