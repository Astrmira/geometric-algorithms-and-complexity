# C1: uniform threshold dilation by distinct geometric microclouds

We prove a free-point-set transformation that preserves the complete threshold profile under multiplication of the label count and threshold, up to a factor of four in actual strong-net cost. This uses no prescribed guard marks in the definition of the net. It does not assume that optimal nets themselves must be reused. As a separate application it places the absolute projected dyadic nesting obstruction inside the genuine growing v5 window.

## Robust representative property

Let \(P=(p_1,\ldots,p_n)\subset\mathbb R^3\) be a fixed finite family in general affine and lifted position: every quadruple is affinely independent and every five have distinct affine-independent lifts \((p,\|p\|^2)\). In the four ball parameters \((z,b)\), the hyperplanes \(b=\|p\|^2-2z\cdot p\) are an essential simple arrangement attaining the maximum \(\sum_{i=0}^4\binom ni\) full-dimensional sign cells (for fewer sites the obvious analogous general-position statement applies). Every physical finite open-ball trace can be strictified by a small decrease of \(b\), and every strict sign pattern with a hit specifies a positive squared radius. The empty trace is physical. Choose one strict witness for every trace. Continuity on a finite set now gives a common positive perturbation tolerance \(\epsilon_0\): replacing every \(p_i\) independently by a point within that tolerance preserves all the old traces. The universal arrangement bound rules out additional traces, so the **entire trace bank stays identical** under any such representative choice.

In particular, if every \(p_i\) is replaced by a finite cloud \(Q_i\) within this tolerance, and \(B\) is *any* open ball on the expanded union, the set of touched cloud indices
\[
             T(B)=\{i:B\cap Q_i\ne\varnothing\}
\]
is itself an ordinary ball trace on the original coarse stock \(P\). To see this, choose one representative inside \(B\) in each touched cloud and any representative in each untouched cloud. The same argument allows any chosen membership at clouds that are only partially cut.

## Free dilation theorem

**Theorem.** Choose an integer \(\ell\ge4\). Replace every coarse site by \(\ell\) mutually distinct points within a sufficiently small geometric microcloud, obtaining \(P'\) with \(n\ell\) labels. One can arrange these clouds so that, simultaneously at every integer threshold \(\ell<r\le n\ell\),
\[
 \boxed{\quad\tau_{\lceil r/\ell\rceil}(P)
          \le\tau_r(P')
          \le4\tau_{\lceil r/\ell\rceil}(P).\quad}
\]
All points can be rational and in ordinary and lifted general position if the base is, after an arbitrarily small further perturbation. The displayed marks used to prove the upper bound are an available construction; **no marks are compulsory for the unrestricted optimum**.

**Construction.** Around each coarse site put four tetrahedral extreme points at \(p_i+\epsilon(1,1,1)\), \(p_i+\epsilon(1,-1,-1)\), \(p_i+\epsilon(-1,1,-1)\), \(p_i+\epsilon(-1,-1,1)\), with \(\ell-4\) distinct additional points strictly inside a central ball of radius \(\epsilon/16\). Each interior point \(q\) has an inner ball of radius at least \(\epsilon/2\) in the tetrahedron, and each tetrahedral vertex lies at distance less than \(2\epsilon\) from \(q\). Take \(\epsilon\) small enough that all microclouds satisfy the representative tolerance, all strict coarse witnesses survive for **every** site in their corresponding clouds, and the separation of distinct coarse centers exceeds \(20\epsilon\).

**Lower bound.** Put \(k=\lceil r/\ell\rceil\). Every old trace of size at least \(k\) has a strict witness that includes the complete matching clouds and none of the other cloud labels. It has expanded depth at least \(k\ell\ge r\). Therefore the occupied cloud indices of any actual \(r\)-net form a valid old \(k\)-net. Selecting one or many sites in a cloud costs at least one per occupied index, proving the lower bound.

**Upper bound.** Start with any minimum old \(k\)-net and mark only the four tetrahedral extreme sites of its chosen clouds. Suppose an open ball contains an interior point \(q\) of a chosen cloud but misses all four marked vertices \(v\). Writing \(d=z-q\) for its center displacement, one has
\[
          2d\cdot(v-q)<\|v-q\|^2.
\]
At least one tetrahedron vertex obeys \(d\cdot(v-q)\ge (\epsilon/2)\|d\|\) by the inner ball. Thus \(\|z-q\|<4\epsilon\) and the query radius is at most \(\min_v\|z-v\|<6\epsilon\). Every hit lies within \(10\epsilon\) of \(q\), so no other cloud is reached. Its depth is at most \(\ell\). Consequently any missed ball of depth \(r>\ell\) touches **none** of the old marked cloud indices. Since no cloud contributes more than \(\ell\) labels, its touched-index set has size at least \(k\). By robust representative stability this touched-index set is an actual old trace, contradicting the old net. This proves the upper bound. It handles near-tangent, gigantic, and small-radius queries without imposing a radius or margin on the final range family.

All inequalities involving cloud separation, strict witness preservation and tetrahedral inner containment can be made strict with spare room. An additional generic sufficiently small rational perturbation therefore preserves the proof while avoiding all finitely many affine and lift degeneracies; the resulting sample consists of distinct points in full general position. The factor four is an upper bound; no sharpness claim is made. There is no claim for \(r\le\ell\), because then an open ball can be confined to a microcloud and still be heavy.

## One use: projected nesting in a genuinely growing dyadic window

Take the seed-9 24-site ordinary three-dimensional stock with identified separate optima \(\tau_4=11\) and \(\tau_8=5\), and no nested optimal 4/8 pair. For every power of two \(\ell\ge4\) first place \(m=\ell\) isolated scaled copies of this coarse stock using the prior moment-curve direct-sum theorem. Make a tiny generic rational perturbation preserving the complete local isolated strict witnesses and the four-partial-cloud property. For clarity call this intermediate stock \(P_m\). It has \(24m\) labels. Every global net restricted to a macrocloud must hit all local traces at the same threshold; in particular \(\tau_4(P_m)\ge11m,\tau_8(P_m)\ge5m\). For every nested coarse pair at these thresholds,
\[
                   |S_4|+|S_8|\ge17m
\]
because each block contributes at least one local excess mark. The four-partial-cloud upper bound gives \(\tau_4(P_m)\le24m\) and \(\tau_8(P_m)\le24m\).

Now micro-dilate *each point* of \(P_m\) by another factor \(\ell\), applying the proved theorem and preserving every old strict trace. The expanded true 3D stock has
\[
        N=24\ell^2,\qquad r=4\ell,\qquad r'=8\ell .
\]
Both thresholds are dyadic and satisfy \(N^{1/3}\le r<r'\le N^{2/3}\). The original separate lower bounds give \(11\ell\) and \(5\ell\) at the two new thresholds. The dilation upper gives each cost at most \(96\ell\). Moreover projecting any nested pair in the expanded stock to occupied microcloud indices produces a nested pair of valid coarse nets at thresholds 4 and 8, so
\[
                 |S_{4\ell}|+|S_{8\ell}|\ge17\ell .
\]
Thus an **absolute projected** nesting incompatibility survives to arbitrarily large genuine central dyadic scales in actual unrestricted geometry. This conclusion does not assert that separately minimum global expanded nets attain the two separate lower bounds, and therefore does not assert a multiplicative premium over the expanded optimum. The actual costs are both of order \(N/r\), not full logarithmic cost. The v5 all-scales problem, which permits rechoosing nets, remains open.

For ordinary independent-net profiles the dilation is also useful without nested constraints: an entire base sequence of threshold lower bounds survives multiplication of all its thresholds and label counts by \(\ell\), while upper bounds increase at most fourfold. It does not create new expensive thresholds beyond this rescaled set.

## Exact controls

The two 24-point dyadic stocks have complete strict trace margin certificates tolerating independent coordinate motions up to \(2^{-96}\). In the replay take guard scale \(\epsilon=2^{-100}\), common rational denominator \(2^{110}\), and five multiplicities 5, 8, 16, 32, 64 for each stock. Distinct inner coordinates are drawn from the integer cube \([-4,4]^3\) in denominator units (strictly inside the central radius). All 20,160 interior face inequalities and the same number of guard-distance controls are checked in integers. A selected independent representative from *every* microcloud is used in each case to compute exact BigInt physical circumsphere signs independently of the coarse stock: all 106,260 supporting determinant signs and 2,125,200 off-support signed classifications agree across the ten cases, validating all their 1,700,160 vertex-orthant masks. The theoretical uniform representative bound covers arbitrary choices, not just the sampled ones. The replay also checks exact integer central-window inequalities and cost formulas for powers of two \(\ell=2^2\) through \(2^{20}\). These are schematic large families with proved rational constructions, not explicit enumeration of all labels at the largest sizes.
