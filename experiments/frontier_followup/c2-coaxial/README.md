# C2 at and across tangency: a common axis with slow taper

Consider the q-ary depth-m subtable (q=2^20) of the [rotating proof](../c2-rotating/README.md). In cylindrical coordinates about any **one straight axis**, let the centres at vertical leaf t run on a circle at height z_t with radius r_t>0. The angles ψ_{s,t} for horizontal addresses s are arbitrary. Suppose the balls have radius a r_t, where a>0 is common, and

    |r_t−r_u| ≤ |z_t−z_u| / 100.

Then the data alone require Ω(m^{3/2}) rational bits, **uniformly in a**, even at a=1 and for a approaching 1 arbitrarily fast from either side. Thus on the corresponding depth-d even table the cost is Ω(d^{3/2}). In particular this treats arbitrary translations along the common axis with fixed circle radius and fixed query radius. No minimum angular separation is assumed. This is not a theorem on unconstrained variation of the two radii or of the axis.

For a outside [0.9,1.1] apply [the polar theorem](../c2-polar/README.md). Work within this interval. Assume b=o(m^{3/2}) data bits. By testing one common height-zero anchor, |z_t−z_u|≤a(r_t+r_u), so all r_t are within a factor 2 of a single r. For a row x=(ρ,θ,z), the test is

    (z−z_t)² < 2r_tρ cos(θ−ψ_{s,t})−ρ²+(a²−1)r_t².

All positions and radii in this analysis may initially be arbitrary reals.

## A common narrow angular sector

Each height-zero anchor has ρ>0, and its polar angle θ_s is strictly nearer ψ_{s,t} than any other centre angle in that fibre. The labelled centre angles are distinct and have the same cyclic order as θ_s for every t, by the disjoint open Voronoi arcs. Moreover ψ_{s,t} lies between the two neighbouring anchor angles θ_{s−},θ_{s+} in that order. Each proper horizontal block is a cyclic interval: its row paired with the prefix of any t selects exactly those angles in an open circular arc.

Let g=⌊0.9m⌋. Apart from a vanishing fraction of height-g horizontal blocks, the anchor angles in the block, extended by four labels on each side, span an arc of length ≤exp(−m). Indeed the extended spans sum to O(1) while there are q^(m−g) blocks. Fix any such good block. All its centre angles together with the immediately flanking ones are in the indicated narrow arc, for every t. For every nonempty subblock paired with any vertical prefix, its row has ρ>0 and its angle lies there as well: the hit arc contains an interior label of the extended arc and excludes the two flanking outsiders, so it cannot exit between them. The hit arc contains its own central angle. We can use a slightly larger interval of length 2exp(−m) to avoid endpoints.

## Axial rows must be rare

Consider levels v between m/5 and 7m/10, and fix any horizontal leaf s in the good block. Write I_v for its height-v block. At these levels discard choices of s for which any I_v has s among its first or last two labels. This loses only O(m q^(−m/5)) of the leaves within the block. For fixed s and v put x_v=(ρ_v,θ_v,z_v) for the row paired with a vertical prefix J of length v. Call (t,v) axial, J=t|v, if

    ρ_v≤r_t,      d_t²=2r_tρ_v−ρ_v²+(a²−1)r_t² ≥ r_tρ_v/2.

Here d_t is the positive square root and depends on that row. For every t in J the angular hit arc contains the fixed segment from θ_{s−} to θ_{s+}: these anchor angles lie between centres of labels in I_v, since s has at least two labels on each side. For u outside J the label ψ_{s,u} is still in this segment, but must miss. Thus with C_v the minimum cosine of the angular difference from θ_v over the segment, and

    F(w)=2wρ_v C_v−ρ_v²+(a²−1)w²,

we have **exactly**

    (z_v−z_t)² < F(r_t)     for t∈J,
    (z_v−z_u)² ≥ F(r_u)     for u∉J.

This exact common threshold avoids assuming that an exponentially small angular error is smaller than a hit slack. For all t in J also

    0 < F(r_t)−(z_v−z_t)² ≤ 4 exp(−2m) r_t ρ_v

by a flanking miss in the enlarged arc.

At an axial t one has d_t≤2r_t, ρ_v≤2d_t, |a²−1|r_t≤2d_t (for positive sign use d_t²≥(a²−1)r_t²; for negative use (1−a²)r_t≤2ρ_v, or the sharper bound (1−a²)r_t≤min(0.19r_t,4d_t²/r_t)≤d_t). Hence for any u, with e=|z_t−z_u|,

    |F(r_t)−F(r_u)| ≤ (2ρ_v+|a²−1|(r_t+r_u)) e/100 ≤ 0.1 d_t e,
    0.99d_t ≤ |z_v−z_t| ≤ d_t

for large m. Consequently every leaf whose axial position lies between z_t and z_v must belong to J: its squared axial gap drops by at least |z_v−z_t| e, whereas F can drop by at most 0.1 d_t e. Also all axial matches on the same side of z_v form a cluster of diameter ≤30 exp(−2m) d_t, using any such t. Indeed the difference of their squared gaps is at least 0.99d_t e and at most 0.1d_t e plus their two slack bounds, totalling ≤24 exp(−2m)d_t² beyond that term.

Consider now any two scheduled heights v<w. For every J discard the w-prefixes containing either axial-coordinate extreme of either of the two axial clusters at v, at most four w-prefixes. If t is axial at both heights and survives, the cluster extreme toward the new row's height is outside the w-prefix. The forced segment at w therefore ends before that extreme, giving

    d_t(w) ≤ 32 exp(−2m) d_t(v).

Equal-coordinate ties cause no difficulty: an outside leaf at exactly z_t is forbidden by the same segment test. For a uniform vertical leaf the exclusion probability is ≤4q^(v−w). Apply this simultaneously to all pairs in the indicated range separated by ≥⌈√m⌉. Except with probability o(1) the collapse holds on every such pair.

This does not assume short axial coordinates. At a match the Euclidean distance from x_v to the circle centre on the axis is between 0.99d_t and 3d_t. Distinct product rows are distinct rational data (their full incidence traces differ), with distances in [exp(−O(b)), exp(O(b))]. Along a collapsing subsequence, the distance between each row and the next is therefore comparable to the earlier d_t. Omitting the last term, the logarithms have range O(b). Thus any such subsequence has length O(1+b/m). Greedily spacing axial heights by ⌈√m⌉ shows that their number is O(√m(1+b/m))=o(m). On averaging over s,t, a fraction 1−o(1) of the tested triples (s,t,v) is nonaxial.

## Two remaining shells and a new anchor level

For a matched nonaxial row there are just two possibilities:

* Outer: r_t<ρ_v≤(1+a)r_t.
* Inner: ρ_v≤r_t and d_t²<r_tρ_v/2. Necessarily a<1, and (1−a²)r_t/2 < ρ_v < 2(1−a²)r_t, by d_t²>0 and the displayed inequality.

Thus within either colour all transverse radii are comparable up to an absolute factor, even if the inner scale is arbitrarily small. No statement about the ratio **between** colours is needed.

Choose uniform horizontal and vertical paths. A fixed positive fraction of the ordered pairs of heights b₀<v in the tested range have the same nonaxial colour along these paths, in expectation: sum the binomial counts of the two colours and use the preceding average. Discard pairs of separation <δm for a sufficiently small fixed δ>0; at most δm² pairs are lost. By averaging fix a colour, height b₀, good horizontal block I_g and vertical prefix J₀ of length b₀ so that

    Pr{row at b₀ and row at v both of that colour} ≥ η>0,

for uniform paths there and v uniform in [b₀+δm,7m/10], with floors understood. We may ensure this latter interval has length Ω(m) by discarding the last δm possible b₀ as well before averaging. At the new bottom height b₀, keep one predetermined query address per horizontal b₀-block. Its row paired with J₀ is its new anchor, hit at that address for all t∈J₀ and nowhere else horizontally. Retain an address at t if this new anchor has the selected colour there. Availability may depend on t. The event just obtained concerns this restricted table as well: both row positions are constant inside each horizontal b₀-block.

## A common linear denominator

On the good sector take orthogonal transverse coordinates B,A about the axis with B toward the sector, so B>0 on all restricted rows. Divide both by the fixed shell scale r or (1−a²)r as appropriate. Thus B is bounded above and below by absolute positive constants on all matched rows of that colour and on all retained anchors. For all pairs of the restricted table the exact test becomes

    F_t(x)/B(x) < L_{s,t}(A(x)/B(x)),

where A,B are affine in x, F_t linear in X=(1,x,|x|²), and L affine. This follows by moving the axial square and radial terms to the left. Make signs strict by a small constant shift on the normalized scale.

We may and do take these comparison coefficients to have O(b) rational bits, without requiring the original circular geometry after this step. Impose strict loose upper and lower absolute bounds on B at all chosen-colour rows, positivity on all other restricted rows, and the strict signs. For each t eliminate the line coefficients per address by strict linear comparisons, then the five free coefficients of F_t, retaining their bounded-degree polynomial sign tests on the **shared** eight coefficients of A,B. Here after the first eliminations the remaining comparisons are linear in F_t with coefficients depending only on A,B (group coefficients by multiplying through the positive B). Apply the open-sector selection of [the dense proof](../c2-signed/README.md) to A,B and back substitute independently per t. Thus even a tiny shell and an uncharged arbitrary axis create no uncontrolled log range.

## Selecting two test heights of the same colour

Use the path selection of [the dense proof](../c2-signed/README.md) on this restricted table. Here are the density and scheduling details to handle the extra colour requirement. By the probability ≥η, the event that the chosen address is available and a fraction ≥η/2 of the later heights have the colour has probability ≥η/2. The probability of availability but encountering density <η/8 on the horizontal path is at most η/8 by first low density. This leaves constant mass on which all visited densities are ≥η/8.

Take h=⌈C√m⌉ with C large and fixed. Sample later heights on an arithmetic grid with random offset modulo h. On the preceding event the expected fraction of coloured grid positions is bounded below by a positive constant. Hence on a positive mass of paths and offsets there are Ω(m/h) coloured positions. End effects of O(h) raw heights are negligible. For each grid position require the populated and two-step log-span tests of the dense proof at the position and its parent, the two interior sibling tests there, and log(U_{v+Lh+1}/U_v)=o(m) for a fixed large L, trimming final positions if necessary. Here U is the product of horizontal span and supporting slope span. The density failures on the high-density event cost o(1) by the density martingale and random offset, and the span failures cost o(1) fraction by the same O(b) clipped telescoping arguments (overlap O(L)). For every pair of consecutive grid positions with positive U require U_{v+h}≥exp(h)U_v by the child-sum Markov bound. These statements apply before intersecting with colour. For the sibling tests choose q a sufficiently large fixed power of two relative to η and the positive fractions above if necessary, or use the quantitative observation below. Each populated step loses probability at most 8/q; Markov suffices.

Thus a constant fraction of grid positions are coloured and good. Partition into consecutive groups of L positions, L sufficiently large depending on this fraction; Ω(m/h) groups have at least three such positions. Keep three in each such group as f<j<l. All are at least h apart. Sample representatives as in the dense proof at the retained sites, their parents and needed children. On the populated event the availability probabilities are bounded below by η/16, so common success costs exp(−O(m/h)). Group by the retained grid subsets (cost exp(O(m/h))) and orders and bins of the representative proxies (polynomial cost). We get a common population T inside J₀ of relative mass ≥exp(−h/10) for C large enough, with the same Θ(m/h) windows. The q here can be kept exactly 2^20: there are (1/16−o(1))m² or more equal-colour pairs in expectation before trimming, so δ=1/1000 and η=1/25 suffice by averaging with denominator at most m². The available, many-coloured, high-density event has mass ≥3η/8. Its contribution to expected coloured fraction is ≥3η²/16−o(1)>0.00029, while two sibling tests lose at most 16/q<0.000016 in expectation. Thus the positive fraction used above follows directly by averaging the number of good coloured positions.

## Contradiction in one metric

Take the local reference chord P,Q at f as in the moving proof; let R be the maximum distance from its midpoint O among the sampled start anchors. Write e for its unit direction. All these anchors are of the chosen shell and have B bounded on both sides. For every occupied j- or l-prefix the corresponding row has the same bounds on B, because it is of that shell for at least one matching t and B is common. Multiplying the secant residual by B yields a linear form in X vanishing on P,Q. On matches its bounds are constant multiples of g_v,W_v of the dense proof; misses are bounded above by a constant times W_f; the absolute residual on the sampled start anchors is at most a constant times W_v. In particular no denominator condition on the remaining rows is used.

Use [the original-chart counts](../c2-moving/README.md) at j,l with these constant factors and κ=δ/100, grouping by quadratic coefficient as there. Now the number of free vertical digits is v−b₀≥δm, enough to discard exp(2κm+o(m)) exceptional prefixes per bin. The signed arc marks at j and the two perpendicular-extreme exclusions at l have negligible mass as well, since l−j≥h. These tests can already be made after the planar metric change below; the initial radial count is in the original chart. The height comparisons give g_l/W_j≥exp(h−o(h)), and W_v/g_v≤exp(o(h)).

Indeed a=A/B is a single common horizontal coordinate. The affine form H=A−a(P)B vanishes at P, has |H(Q)|≥exp(−o(m))L_f(t₀) by chord separation, and satisfies |H(x_v)|≤O(L_{v+1}(t₀)) on a match by bracketing, for a representative t₀∈T. The latter bound follows via the factor-two proxy comparison at the parent, not by assuming equal available sets. Consequently, writing u for the linear part of H, on the surviving rows

    |u·(x_v−O)| / |u·e| ≤ exp(o(m)) R = o(|x_v−O|).

Project onto u⊥ along e, a single invertible change on e⊥. Projected lengths are now asymptotic to the original radii. The planar supports at j,l have comparable absolute values by the signed arc test, but each is comparable to the corresponding original radius by the residual formula. Thus the radii are comparable, whereas the ratio of projected lengths is at least a fixed multiple of g_l/W_j by the perpendicular-extreme test. This contradiction completes the proof.
