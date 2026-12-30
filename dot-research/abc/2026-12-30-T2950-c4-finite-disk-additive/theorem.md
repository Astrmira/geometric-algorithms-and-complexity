# A finite disk center-domain additive lower for arbitrary rotating strip and ellipse piercing

Let C be any planar center domain containing a disk of radius R>0, b>0, r=R/b≥4. Every finite point stock S (points may be outside C) hitting all translated open or closed strips of halfwidth b centered in C, with arbitrary orientation, must have

    |S| ≥ r + [sqrt(1+r/32)−1]/4.

Thus the elementary diameter projection bound r gains an explicit divergent Ω(√r) additive term. The same lower holds for piercing all translated/rotated open or closed finite ellipses of minor semiaxis b, since they are contained in the corresponding strips. No sharp leading constant or matching additive upper is claimed. This is for a finite center domain, not for periodic full-plane density or a strong ε-net.

## 1. Directional usefulness forces many sites in a bounded disk

Translate the contained disk to center zero. For any real unit normal u, its center projections fill [-R,R]. The strip hits from S mean that the projection intervals [u·p−b,u·p+b], p∈S, cover this interval (open coverage is stronger than closed). Hence at least r intervals must intersect [-R,R], since each has length 2b. Call these sites useful at direction u; a useful site satisfies |u·p|≤R+b.

Let n=|S|. If n>2r the asserted bound is trivial: for r≥4, r>(sqrt(1+r/32)−1)/4, as follows by squaring 1+4r. Assume n≤2r, and let m count sites with |p|<4R. For any other site, |p|≥4R and R+b≤2R≤|p|/2; thus it is useful only when the absolute cosine of angle between u and p is ≤1/2. The fraction of the full actual orientation circle satisfying this is 1/3. Every site inside the radius-four disk has usefulness fraction at most one. Averaging the necessary useful count over u yields

    r ≤ m+(n−m)/3,   hence m≥(3r−n)/2≥r/2.

This step explicitly permits sites arbitrarily far outside C; their infrequent projections cannot be counted as useful in every angle. No center-constrained assumption is made.

## 2. Actual close-pair expectation

Every pair of the m bounded sites has Euclidean separation d<8R. On the unit direction circle, the fraction of orientations where its two projected coordinates differ by at most b is

    (2/π) arcsin(min{1,b/d}) ≥ b/(16R),

where coincident sites are unnecessary (or have fraction one), arcsin(t)≥t for 0≤t≤1, and π<4. The inequality also holds when d≤b because then the fraction is one. Since m≥r/2 and r≥4, m−1≥r/4 and the number of such pairs is at least r²/16. The mean number of close projected pairs of this actual bounded stock is therefore at least r/256. Thus some real direction has at least P≥r/256 close pairs, each defined by actual projected distance ≤b. This is an expectation argument over the real angle circle, not independent random phases.

## 3. Exact projection-group redundancy

Fix that direction and form the graph on the m bounded sites, joining pairs whose projected coordinates differ by at most b. Sort projections. Every connected component consists of a contiguous run (ties allowed) in which consecutive differences are at most b. A component of k sites has projected coordinate span at most (k−1)b. Its actual radius-b projection intervals therefore have union length at most (k+1)b, compared to summed lengths 2kb. Let

    T = sum over components (k−1).

The union of all m intervals has length at most 2mb−Tb, since this component estimate can be summed even if unions of different components overlap. Adding the remaining n−m actual intervals increases union length by at most 2b per interval, so the whole projection union has length ≤2nb−Tb. It must cover [-R,R] of length2R. Hence

    2(n−r) ≥ T.

On the other hand, each component has at most k(k−1)/2 graph edges, and summing with t_i=k_i−1 gives

    P ≤ 1/2 sum_i (t_i²+t_i) ≤ (T²+T)/2.

Therefore T≥(sqrt(1+8P)−1)/2≥(sqrt(1+r/32)−1)/2. Substitute to obtain the theorem. In particular n≥r+sqrt(r)/(16√2)−1/4. Every length estimate applies to both open and closed intervals (endpoints have no effect on length). We do not pretend each pair overlap is disjoint; the component argument is what prevents overcounting high multiplicities.

## 4. Exact controls

The independent replay tests actual rational inside/outside point stocks, many rational unit directions, literal useful projections, exact interval union lengths and radius-b graph groups (including multiplicities/ties), and finite near-budget stocks that necessarily fail some directions. It also checks a genuine all-orientation open-strip upper construction with two sampled axes and explicitly confirms the lower inequality there. The finite angle banks are only controls; the analytic expectation proof supplies the real witness direction universally.
