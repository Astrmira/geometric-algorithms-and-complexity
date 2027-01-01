# Abstract random complete-group pair assignments yield polynomially small independence: a precise geometric target

This is an ABSTRACT hypergraph theorem, not an actual polytope or Delaunay construction. It is motivated by the actual dense spherical complete-macro-graph palette of c6-inscribed-complete-macro-graph-pair-palette, where the common consistent pair encoding admits an explicit independent fraction at least 2/3. The result below isolates why sufficiently varied per-group PAIR assignments, rather than mere independent relabelings of vertices, would be a useful geometric mechanism.

## 1. Random port model

Let k be large, r=binom(k,2)+1, and take r disjoint groups of k labels each, N=rk. For each group p independently choose a uniformly random bijection pi_p from the r-1 other group names to the unordered local pairs of its k labels. For each unordered pair of distinct groups {p,q}, put one tetra hyperedge consisting of the pair pi_p(q) in group p and the pair pi_q(p) in group q.

The resulting four-uniform hypergraph is linear: distinct group pairs either have disjoint groups or share one group, where injectivity of the assignments gives distinct local pairs sharing at most one label. It has f=binom(r,2)=Theta(N^(4/3)) edges and every local label degree k-1 (every local pair is used exactly once). This is combinatorially the same group-incidence architecture as the preceding actual macro construction but with independently permuted PAIR assignments, not just local vertex-name permutations.

**Theorem.** With probability tending to one as k→infinity, this abstract hypergraph has independence number
alpha ≤ C N (log k/k)^(1/3) = O(N^(8/9) (log N)^(1/3))
for a sufficiently large absolute constant C. In particular it has a polynomially vanishing independent fraction. This is a matching-in-scale upper relative to the typical random four-uniform hypergraph average-degree heuristic, but no sharp leading constant is claimed.

## 2. Fixed subset and uniform random out-neighbor sets

Fix a candidate subset S, with local subsets S_p of cardinalities s_p, sum s_p=s. Let D_p=binom(s_p,2), and let A_p be the subset of other groups q whose local assigned pair pi_p(q) is contained in S_p. For fixed S, these A_p are independent uniformly random D_p-element subsets of their r-1 possible other-group names, by the independent uniformly random pair bijections.

The condition that S contain no whole tetra is precisely
there is no distinct p,q with q∈A_p and p∈A_q.
Thus the directed group graph with these prescribed outdegrees has no reciprocal pair.

Let D=sum_p D_p. If s≥2r, by Cauchy
D=(sum s_p²-s)/2≥(s²/r-s)/2≥s²/(4r).
Every D_p≤r-1. For the range of s used below, D≥6r. Partition the group names into two disjoint sets P,Q deterministically for this fixed S, with each total D-weight at least D/3. For example greedily add groups until the cumulative weight first reaches D/3; no individual weight exceeds r-1≤D/6, so the first side has at most D/2, and the complement has at least D/2. All zero-weight groups can be placed arbitrarily.

Reveal the outgoing sets A_p for p∈P. For each q∈Q let M_q be the number of these revealed p that point to q. To avoid every reciprocal pair across the cut, its independent outgoing set A_q must avoid all those M_q names. The hypergeometric probability is
binom(r-1-M_q,D_q)/binom(r-1,D_q)
≤(1-M_q/(r-1))^(D_q)≤exp[-D_q M_q/(r-1)],
with the ratio interpreted as zero when there are insufficient remaining choices. Conditional independence across Q implies the probability of no reciprocal pair across the cut is at most
exp[-sum_q D_q M_q/(r-1)].

## 3. Exponential bound using sampling without replacement

Put w_q=exp(-D_q/(r-1)) for q∈Q, and w_q=1 for q∈P. The expectation of this last exponential over the revealed independent A_p equals
prod_{p∈P} E[ prod_{q∈A_p} w_q ].
For a uniform D_p-element subset of r-1 items, the mean of products of nonnegative weights is at most the D_p-th power of their arithmetic mean (Maclaurin elementary symmetric mean inequality). One elementary proof is that at fixed sum replacing two weights x,y by their average preserves all terms involving neither or only one, and only increases terms involving both because xy increases. At a maximizing nonnegative vector all coordinates may thus be made equal by choosing an equalizing maximum with minimal variance; this proves the inequality, including zero weights. It is also the familiar negative-dependence bound for sampling without replacement.

For p∈P the omitted self weight is 1, and using 0≤D_q/(r-1)≤1 and 1-exp(-u)≥(1-e^-1)u on [0,1], its mean possible weight is
1-(sum_{q∈Q}(1-w_q))/(r-1)
≤1-(1-e^-1)(sum_{q∈Q}D_q)/(r-1)².
Write D_P,D_Q for the weight sums on the two sides. Taking all powers now yields
Pr(S independent) ≤ Pr(no reciprocal across cut)
≤ exp[-(1-e^-1)D_P D_Q/(r-1)²]
≤ exp[-c_0 D²/r²]
≤ exp[-c_1 s⁴/r⁴],
with absolute c_0,c_1>0, using the balanced cut and earlier Cauchy bound. This estimate uses no independence assumption between opposite arcs within a single row; the uniform fixed-degree choices were handled exactly.

## 4. Union bound

Take s=ceil[C N (log k/k)^(1/3)] and t=s/N. For fixed C and large k, s≥2r and D≥6r as required. There are at most binom(N,s)≤(eN/s)^s=exp[s log(e/t)] candidate subsets. The union probability that at least one is independent is at most
exp[s log(e/t)-c_1 s⁴/r⁴].
Since s=t r k and r~k²/2, the negative exponent has size c_1 t⁴ k⁴, whereas the positive term is O(t k³ log k). Their ratio is Omega(t³ k/log k)=Omega(C³). For sufficiently large constant C this probability tends to zero. Larger independent sets would contain one of size s, so the stated independence bound follows.

## 5. The genuine geometric gap

The actual spherical construction with complete macro-group incidence and a complete local catalogue gives one structured common indexing, not random per-group pair bijections. The local ordered threshold coloring survives arbitrary independent permutations of a group's k *vertex names*. To apply the theorem above geometrically would require variation of the assignment of whole unordered pairs to counterpart group identities that cannot be induced by a local vertex renaming, and enough variation to eliminate all large independent subsets.

A naive claim that arbitrary independent pair bijections should be geometrically available is not justified even by the complete local palette theorem. There are exp(Theta(k^4 log k)) such abstract assignment banks (r independent permutations of r-1 pairs), whereas labeled actual four-dimensional point configurations in general position have only exp(O(N log N)) distinct determinant sign patterns, by the standard sign-pattern theorem for O(N^5) bounded-degree polynomials in 4N coordinates. The full geometric facet catalog therefore has far smaller combinatorial entropy. This counting is only an obstruction to representing ALL such assignment patterns as distinct full geometric incidence data; selected subfamilies within a single actual hull can vary, and the counting alone does not exclude suitable pseudorandom examples. In particular the desired geometric target is not random realizability per se, but a sufficiently varied actual port-index mechanism whose marked facets have comparably strong independent-set suppression.

If such an actual mechanism were found, the polynomial independence target would follow from its genuine facet family, since an independent set for all facets is independent for any selected subfamily. The present theorem alone does not solve C6.
