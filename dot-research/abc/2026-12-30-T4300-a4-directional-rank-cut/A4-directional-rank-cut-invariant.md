# A4: directional repeated-pair inequality with arbitrary projected configurations

## Statement

Fix n three-dimensional sites whose horizontal projections are generic (no three collinear, distinct) and heights generic (no four coplanar). The vertical/downward direction is fixed. At a generic slope s=(a,b), rank site p by the number of sites whose scores f_x(s)=z_x−a x_x−b y_x are strictly smaller than its score. Let d_p be its minimum rank over all generic slopes, and v_r the number of labels with d_p≤r.

Let E_r be the number of triples with exactly r other labels strictly below their affine height plane. Let D_r be the number of unordered pairs admitting a slope tying BOTH labels with at most r other sites strictly below (the directional tie-line/plane-through-pair depth, not free segment-cap depth). Put B_r equal to the count of oriented projected pair sides with at most r labels, both sides counted if short.

For each r=0,...,n−3,

    D_r ≤ E_r + (r+1) v_r − (r+1)(r+2)/2.                (1)

This is the downward-direction analogue of main 17-depth.tex G25/G26, and strengthens the simple tie-line crossing inequality D_r≤(3E_r+B_r)/2 when the actual repeated crossing structure matters. In particular in full convex projection v_r=n and E_r=(r+1)(n−r−2), it gives exactly 2(r+1)n−3(r+1)(r+2)/2, matching the all-k cap theorem because all labels there are lower-visible. In arbitrary projection D_r is a tie-line count only, so (1) is not a free-cap pair bound without a further argument.

A more precise version below subtracts explicit nonqualifying predecessor pairs and internal graph edges. No general weighted δ↓ numeric improvement is claimed in this packet. It provides a slope-plane invariant and a rigorous sharper structural constraint for directional level proofs.

## 1. Exact crossing counts on a pair equality line

Fix two labels p,q. Their equality f_p=f_q is an affine line in slope space. Parameterize it from −∞ to +∞ in either direction and write A(t) for the number of other labels strictly below their common score away from crossing events. Each other label has a nonconstant affine difference on this line by projection noncollinearity and crosses once, with no simultaneous crossings by lifted genericity.

At the two ends A(t) tends to the two projected open-side counts. Let L,R∈{0,1} indicate that the −∞ and +∞ counts respectively are at most r, and set s_(pq)=(L+R)/2, independent of the line orientation. Let t_(pq) be the number of crossings between levels r and r+1, so it is precisely the number of third labels whose triple with p,q has level r. A crossing into the low region A≤r decreases A, hence its third label ceases to be below; a crossing out makes the third label below.

At a generic point of the tie line let g be the number of these level-r third labels currently below p,q. Then

    g = (t_(pq)+L+R)/2 − [A≤r].                       (2)

Proof: at −∞, the below among the crossing labels are exactly the ones which enter the low region when they cross (a label crosses only once). The number of entries minus exits is R−L, and their sum is t_(pq); hence g(−∞)=(t_(pq)+R−L)/2. Moving along the line g changes by −1 on entering the low region and +1 on exiting, and stays fixed at all other crossings (whose labels do not belong to this level-r graph). Thus g+indicator[A≤r] is constant. This proves (2). It works whether neither, one or both endpoints are low.

Define

    m_(pq)=(t_(pq)+L+R)/2.

It is a nonnegative integer: t parity agrees with L−R. Moreover it is positive exactly when the pair is counted by D_r. If the pair never reaches level ≤r, then there are no such crossings and neither low endpoint. If a low interval exists, there is either a low endpoint or an entry/exit; at least two combined end/crossing contributions occur. Conversely an end/crossing contribution implies a low interval. At a third tie the count of strictly lower other labels equals the smaller adjacent generic count, so this is the stated tie-line criterion including degenerate event endpoints.

Global sums follow immediately:

    Σ_(p<q) t_(pq)=3 E_r,
    Σ_(p<q) (L+R)=B_r,
    Σ_(p<q) (m_(pq)−1)_+ = (3E_r+B_r)/2 − D_r.      (3)

## 2. A directional rank-and-cut invariant at one site

For a fixed p, define graph G_p on the other labels by joining q,x if triple p,q,x has exactly r sites below its plane. The degree of q is t_(pq).

At any generic slope let B be the set of b labels below p, and c_p(B) the number of G_p edges with exactly one endpoint in B. Define

    F_p(B) = (r+1−b)_+ + c_p(B)/2 + Σ_(q∈B) s_(pq).      (4)

Then F_p does not depend on the generic slope.

To verify cross a single equality of p with q, taking q from outside B to inside. Other rankings relative to p unchanged; generic slope path crosses equality lines one at a time and avoids isolated multiple ties. At the crossing the common p,q rank excluding q is A=b (the old b). Among the G_p neighbors of q, exactly g are currently in B, so the cut size changes by t_(pq)−2g. By (2), its half changes by −s_(pq)+[b≤r]. The first term of (4) changes by −[b≤r], and the last by +s_(pq), exactly cancelling. Reversing the crossing gives the same result. Crossings of other pairs not involving p do nothing to B. Any two generic slopes can be connected by such a piecewise path, since the finite arrangement is a plane with isolated line intersections. Therefore F_p invariant. Projection genericity excludes proportional equality normals for two pairs both involving p, and the needed strict ordering of all others relative to p holds at crossings avoided from triple points.

Sum (4) over p at one common generic slope. Ranks range from 0 to n−1, so first-term sum is (r+1)(r+2)/2. Each level-r triple contributes exactly one cut edge across all p, at its middle-scored label in the triple (one of the others below, one above), hence cut-half sum E_r/2. Every unordered pair appears in exactly one predecessor set (at its higher score endpoint), so last-term sum B_r/2. Thus

    Σ_p F_p = [(r+1)(r+2)+E_r+B_r]/2.                 (5)

This is the downward counterpart of the spherical rank-cut invariant; the projected short-side term is necessary and cancels in the final inequality.

## 3. Evaluate at every label's minimum rank

For each p pick any generic slope minimizing its rank, with predecessor set B_p, size d_p. If d_p>r, p cannot participate in a level-r triple: at that triple's common slope p can be perturbed to be first of the three labels (their projected gradients are noncollinear and each is an exposed vertex of the gradient triangle), while retaining all r outside lower labels. This would make rank r. Nor can s_(pq)>0 for any pair, because far enough on the relevant tie line there are ≤r labels below the pair and one can perturb to put p before q. Thus G_p has no edges and all s vanish, giving F_p=0 for d_p>r.

When d_p≤r, use c_p(B_p)=Σ_(q∈B_p) t_(pq)−2|E(G_p[B_p])|. Equation (4) becomes

    F_p = r+1 + Σ_(q∈B_p)(m_(pq)−1) − |E(G_p[B_p])|.

In particular

    F_p ≤ r+1 + Σ_(q∈B_p)(m_(pq)−1)_+.

If q∈B_p, its rank at p's chosen slope is strictly less than d_p, so d_q<d_p. Hence every unordered pair appears in the sets of these predecessor terms at most once. Summing gives

    Σ_p F_p ≤ (r+1)v_r + Σ_(pairs)(m_(pq)−1)_+
             = (r+1)v_r + (3E_r+B_r)/2 − D_r,

using (3). Compare with (5) and cancel B_r to obtain (1).

More precisely, retaining the nonpositive terms instead of dropping them proves

    D_r + A_r + J_r ≤ E_r + (r+1)v_r − (r+1)(r+2)/2,

where
    A_r = Σ_(p:d_p≤r) |{q∈B_p : m_(pq)=0}|,
    J_r = Σ_(p:d_p≤r) |E(G_p[B_p])|.

Both are nonnegative and explicitly depend on chosen minimizing slopes. The pairs counted by A_r are true pairs in some free downward cap of at most r+1 labels that DO NOT admit a tied cap of the larger r-level threshold, so this term captures one part of the gap between the two notions. It need not count all missing tie pairs and we do not replace D_r by the free-cap count.

No hidden-position shortcut is used: a label may have minimum rank greater than zero, and all such ranks enter v_r explicitly. The first-cut identity holds for every generic slope regardless of visibility.

## 4. Related full profile identity and scope

Restrict the stock to V_r={p:d_p≤r}. All lower-level triangles of levels≤r and oriented projected pair sides with ≤r labels survive with the same levels, and no additional such shallow triangle/side is created by deleting other labels. Indeed every member of an original shallow triple can rank first in its triple by a small perturbation, and each of its lower labels has rank≤r in some such perturbation. The same holds for the pair ends at a sufficiently far slope on its tie-line. Conversely, at a hypothetical newly shallow triple or short projected side in the retained stock, if some deleted label lies below/in that side, choose a generic near-tie or far-end slope and the first deleted label in its precursor order. There are at most r retained labels preceding it, so its original minimum rank≤r, a contradiction. Thus it was already shallow in the full stock. There are always at least r+3 retained labels for r≤n−3: for r=0 the three or more projection extrema suffice; for r≥1 take the first r+1 labels in both opposite generic far horizontal slope directions, whose union has size min(n,2r+2)≥r+3. Thus the cumulative lower-profile bound from A4-directional-level-profile-convex-lift-extrema gives

    M_r^+(P)−M_r(P) ≥ (r+1)(r+2)(n−v_r),

where M_r^+(P) is the fully lower-visible lift's cumulative level count at the same projections. This is an additional constraint but gives a lower bound on v_r for fixed deficit, not automatically an upper bound useful in (1). It illustrates the connection of the two directional results, with no new global depth value asserted.

In fully convex projection all labels are lower-visible, v_r=n, and (1) specializes using E_r=(r+1)(n−r−2) to the exact sharp all-order pair result. For arbitrary projection, a shallow *free cap* can contain a pair which cannot tie at the same level (hidden point in the cap); the explicit A_r term helps quantify part of that gap, but the all-position free-cap boundary remains open.

## 5. Independent exact replay

The replay builds genuine generic integer projected/lifted stocks with hidden points and convex-projection controls. For each pair it orders every third-site crossing on the actual affine slope equality line by exact rational parameter, checks (2) on every interval, and independently counts m and qualifying pairs. To obtain every site's minimum rank and actual predecessor witnesses it enumerates rank changes at all pair-line crossing intervals using rational representative slopes and both local perturbation sides; these cover all possible minima (proof of coverage below in the replay section). It computes F_p cut invariance on these true slopes, validates (5), strict rank ordering of charged pairs, the strengthened subtraction A_r,J_r, and the retained shallow-substock identity on finite cases. All comparisons are exact; there is no assumption that sampled arbitrary random slopes happened to expose the minimum.

### Replay details and results

For a fixed p, the arrangement of its n−1 equality lines with the other labels has no parallel lines and no simultaneous third-line intersection (by projection/lift genericity). Every open arrangement cell has a boundary segment on at least one equality line. Enumerating every interval between successive third-label crossings of each actual pair equality line, including both rays, and infinitesimally perturbing to each side therefore samples every predecessor sign cell of p. The replay uses the exact crossing below-set on the interval, adding or excluding the one tied partner to represent these two adjacent open cells. This is an exhaustive rank-cell enumeration, not arbitrary slope sampling; the minimum rank and its predecessor set are exact. One common explicit generic integer slope is also evaluated for the sum identity.

Run `node A4-directional-rank-cut-invariant-replay.js` to regenerate compact JSON. It uses 30 actual generic integer-coordinate stocks in sizes n=5,6,8,11,14, including arbitrary hidden projections, triangular projection hull, and fully convex projection controls. There are 11,070 rationally ordered third-label tie crossings, 124,452 interval-by-level exact checks of equation (2), 13,722 distinct actual predecessor sign cells, 137,646 exact checks of F_p across those cells, and 63,816 checks of the retained shallow triple/projected side identities, with 34,104 true triple sign evaluations and 419,307 total assertions. Across 204 actual level banks, the stronger inequality (1) gives a strictly smaller upper value than the simple event count in 61 banks, the refined inequality including subtraction terms is attained in 32, and the extra subtraction terms account for 89 non-tie predecessor pairs and 32 actual internal cut-graph edges. These are exact finite structures, not a claim about matching all-profile asymptotics.
