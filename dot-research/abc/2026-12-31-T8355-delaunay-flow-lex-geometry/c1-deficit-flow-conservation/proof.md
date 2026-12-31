# Exact Delaunay edge-death conservation across random sample scales

This is a rigorous global distribution identity for true GP 3D Delaunay graphs and a precise marked-five obstruction system, independent of the separate conjectures about ball-net size. It explains the failure of a naive globally normalized energy sufficient condition when paired with the dilution counterexample in the companion packet.

## 1. Uniform sample insertion: a telescoping deficiency flow

Let P be N GP real 3D points. For 2≤m≤N take a uniformly random m-subset S_m and its genuine undirected Delaunay graph. For samples with ≤3 points define it as all unordered pairs (same genuine adjacency in their lower-dimensional affine span). Write
       D_m = E[e(DT(S_m))],
       f_m = 1−D_m/binom(m,2).
Thus f_m is equivalently the probability that a uniformly random pair of the m-sample is NOT a true edge. Couple consecutive samples by inserting a uniformly random label x outside S_m, producing a uniform (m+1)-sample. Define I_m as the expectation of the number of actual old-old edges lost at this insertion (2≤m<N).

Theorem:
        I_m = D_m−[(m−1)/(m+1)]D_(m+1)
            = binom(m,2)[f_(m+1)−f_m],                       (1)
        f_m is nondecreasing, and
        Σ_(m=2)^(N−1) I_m/binom(m,2) = f_N−f_2 = f_N≤1.      (2)

Indeed any actual old pair with an empty-sphere witness after insertion also had that witness before (deleting other points cannot restore a blocking point). Thus adding a site never creates an edge between two old sites. The total new edges are exactly the degree of x in the larger true graph. Since x is a uniformly random distinguished vertex of the coupled uniform (m+1)-sample, its expected degree is 2D_(m+1)/(m+1). Hence
          D_(m+1)=D_m−I_m+2D_(m+1)/(m+1).
Rearrange to obtain the first equality in (1). Substituting the normalized pair deficit gives the second; cancellation of the complete graph term is exact. Nonnegative deletion implies monotonicity and the telescope (2) is immediate. The boundary cases m=2,3 have I_m=0, as all samples of size up to four are complete under the given GP/lower-dimensional convention. For m=4 the five-point graph can lose a pair, and the equation still holds unchanged.

This is a conservation identity of normalized edge instability across sizes, not a bound on strong nets by itself.

## 2. Exact marked five-point witness hypergraph and derivative bound

For any original pair u,v its nonedge property is exactly infeasibility of the physical empty-sphere-center halfplane intersection in the perpendicular-bisector plane. In GP no single blocker normal vanishes and no two parallel blockers occur. The preceding dynamic-cavity packet proves that infeasibility is therefore witnessed by a triple of real additional blockers (Helly in the bisector plane). So the pair is absent in a sample if and only if some five-subset of that sample containing both endpoints already has the pair absent.

Every five-point GP real 3D stock has at most ONE missing Delaunay pair. If one point projects inside the tetrahedron of the other four, all six hull edges and all four star edges from the interior point occur (the star link uses all four hull vertices), giving a complete graph. Otherwise all five are convex hull vertices; their hull is a simplicial 3-polytope with 3·5−6=9 boundary edges, so at most one of the ten pairs is missing in the true Delaunay graph. In the latter case the Delaunay graph may be complete or have exactly that one missing pair. Thus every defective five-subset carries a unique marked missing pair. The missing graph of any sample is exactly the union of the marked missing pairs of the defective five-subsets wholly in it. This is not a model based on abstract flip labels: each mark is a genuine physical empty-sphere failure with its exact three blockers.

For fixed random endpoints, let the remaining N−2 physical labels be exposed in a random order. Define T_e as the first prefix length at which at least one triple of blockers for this pair is fully exposed (∞ if none ever is). Then f_m has the precise distribution interpretation
                         f_m = Pr(T_e≤m−2),                  (3)
averaging the actual fixed pair uniformly over original labels. Accordingly (1) is a scaled probability mass function of the random first obstruction time. It is not the mean life of a generic graph edge.

For m≥4, on a missing pair event in the (m+1)-sample choose one actual triple witness and remove uniformly one of the m−1 nonendpoint labels. If the pair becomes present in the m-sample, the removed label must be one of that chosen triple; otherwise the same witness persists. Thus
             f_(m+1)−f_m ≤ 3 f_(m+1)/(m−1),
             I_m ≤ (3m/2) f_(m+1) ≤ 3m/2.                    (4)
It also holds trivially at m=2,3 with I_m=0. This bound specifically uses the physical triple certificate and is not merely a generic graph size bound.

## 3. Bernoulli scale and continuous conservation

Let f(p), 0≤p≤1, be the probability that a uniformly random original pair u,v is blocked when all other original labels are independently included with probability p. The endpoints are held present for this test. This is the mean monotone Boolean function "some physical blocker triple is fully included". It is a polynomial in p, and derivative formula (Russo, or direct differentiation of the finite product measure) gives
       f'(p)=(1/binom(N,2)) Σ_e Σ_(x outside endpoints) Pr(x pivotal for edge absence).
Every probability in the latter sum is evaluated on the remaining N−3 independent labels. This is an actual pivotal test of (2) of the preceding cavity packet (physical perpendicular-bisector constraints), not a proxy graph adjacency change.

Define an unconditioned insertion experiment: take S by Bernoulli p on ALL P labels; choose x independently uniformly from P; if x is already in S, count zero removed edges, otherwise count genuine old-old edge deletions when inserting x. Let I(p) be the expectation. For a specific original pair and third label, the probability endpoints present and x absent is p²(1−p), independent of the pivotal event on other labels. Summing and dividing by N gives the exact derivative identity
                I(p) = [(N−1)/2] p²(1−p) f'(p).              (5)
This definition is not exactly the sample-wise uniform choice conditioned on x outside S; the specified unconditioned convention makes (5) literal. Both describe the same geometric deletion event.

For p∈(0,1) put R=Np. Integrating (5) over logarithmic sampling rate,
     ∫_0^1 2 I(p)/[R(1−p)] dp/p = (1−1/N)[f(1)−f(0)] ≤1.    (6)
Since no blocker triple can be present at p=0, f(0)=0, and f(1)=f_N. This is a true continuous normalized deletion conservation law, independent of coordinate scale.

An additional certificate-width bound:
                        p f'(p) ≤ 3 f(p).                    (7)
When blocker event occurs, choose one contained witness triple. Any included pivotal label has to lie in this chosen triple; removing any other included label leaves the obstruction. Thus at most three included labels are pivotal for an occurring event. Its expectation is p times the sum of pivotal probabilities, proving (7). Equivalently higher-rate p₂ occurrence can be thinned to any smaller p₁ by retaining one chosen blocker triple with probability at least (p₁/p₂)^3; hence f(p₂)≤(p₂/p₁)^3 f(p₁). Combining (5),(7) yields I(p)≤(3/2)(N−1)p(1−p)f(p). Together (1)–(7) are exact dynamical edge-deficiency statements, not a global net inequality.

## 4. What this does NOT prove

A large static expected number of Delaunay edges is already known necessary for a full-log hard ball-net configuration. The conservation equations above reveal how many of those old adjacencies disappear at various sample scales. But the globally normalized f is insufficient as a standalone all-scale net hardness indicator. The separate shielded-disjoint-copies theorem constructs genuine full-log hard stocks with f_m→1 uniformly over an entire natural factor-two sample window, refuting the stronger proposed global deficit-flow-window bound. This does not disprove the separately stated ln(2+I_R) persistence guess or the shared-atom entropy conjecture. A meaningful flow principle would have to account for local geometric stock mass rather than averaging over all N² potential pairs across unrelated components.

## 5. Independent physical checks

check.js computes true rational circumspheres and actual Delaunay adjacency for all 1,792 subsets of three independently generated real integer GP stocks (8,9,10 points); their 146 defective five-subsets are checked to have at most one missing pair, and all 1,792 actual missing graphs agree exactly with the marked-five-subset union. Direct enumeration of 8,203 uniform subset/insertion transitions finds 2,831 actual old-edge deletions; 21 rational flow identities, 15 Helly rate inequalities and 3 complete energy telescopes agree. It also independently enumerates 202,752 Bernoulli pivotal geometric tests and 25,344 unconditioned sampled insertion outcomes for three rates per stock, verifying all nine exact derivative identities and width-three inequalities. These use real exact sphere powers and integer/rational weights, not random numerical graph estimates.
