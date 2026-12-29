# C5: ordered translated pairs force five safe omissions

Scope: ordinary finite Euclidean ball traces. This is a genuine structural exclusion of sixteen-site twelve-hit witnesses, not an unrestricted H(16,3) solution. It extends the earlier mirror-pair result to arbitrary translated copies with axial variations, but does not claim the stronger six-omission bound for eight arbitrary translation pairs.

## 1. Ordered partition theorem

Let \(b_1,\ldots,b_m\) be distinct base sites, let \(a\ne0\), and put \(p_i^\pm=b_i\pm a\). Assume all physical paired sites are distinct. Sort base labels by \(a\cdot b_i\), breaking ties arbitrarily.

Let U and L be disjoint base-label subsets with \(\min_{i\in U}a\cdot b_i\ge\max_{j\in L}a\cdot b_j\). Suppose U and L each omit no heavy ball trace of size at least r in the base stock (equivalently, for every ball avoiding the other base sites, its intersection with the omission subset contains fewer than r points). Then the omission set
\[
 F=\{p_i^+:i\in U\}\cup\{p_j^-:j\in L\}
\]
is safe for threshold r on the paired stock.

Proof. All mates of omitted sites are hit sites, because U,L disjoint. For any ball center c,
\[
 \|c-p_i^+\|^2-\|c-p_i^-\|^2=4a\cdot(b_i-c).
\]
If a missed ball contains an upper omitted site \(i\in U\), but not its lower mate, then the upper distance is strictly smaller, forcing \(a\cdot b_i<a\cdot c\). If it contains a lower omitted site \(j\in L\), but not its upper mate, the reverse inequality holds: \(a\cdot b_j>a\cdot c\). These strictly opposite inequalities cannot simultaneously hold under the ordered split, even when projections tie across the cut. Consequently every missed ball lies on a single layer as far as omitted sites are concerned. Within the upper (or lower) layer, translation back to the base stock gives a missed ball with the same trace there. The omission sets U,L were safe at threshold r. This proves the claim. Closed or open ball conventions give the strict distance comparison whenever one mate lies inside and the other does not.

## 2. Consequence for sixteen points in eight translated pairs

Take \(m=8,r=3\). Let L be the lowest two base labels (always safe at threshold three). Let U be a safe three-element subset of the highest six base labels. Such a subset exists by the v5 sharp finite bound \(H(6,3)=3\): the repository main file \`docs/geometry-frontiers.md\`, section C5, states \(H(N,3)=N-3\) for \(6\le N\le10\). In particular a minimum three-point hit set on any six base sites leaves a safe three. Safety persists on the whole base stock when additional sites are made hit sites. The order hypothesis holds including tied projections. Therefore every sixteen-site translated-pair stock contains a safe five (three upper, two lower). Its hitting number is at most eleven.

No common sphere, common height, mirror symmetry, separation bound, small displacement, or general position is required. In contrast, the companion mirror-pair theorem can on some mirrored stocks give six omissions. Here whether the universal bound can be improved to six for arbitrary translated eight-pair stocks remains an independent question; the present theorem stops at five.

More generally one may optimize the ordered split using any base-subsample hitting bounds: for a cutoff k, take any safe subset of the lowest k base sites on the lower layer and any safe subset of the highest \(m-k\) sites on the upper layer. Their safe omission sizes add. This is a sufficient cut rule, not a characterization of all safe sets.

## 3. A related many-translate ordered nearest-layer rule

Let \(t_0<\cdots<t_{\ell-1}\) and let the physical grid be \(p_{ij}=b_i+t_j a\), with distinct points, base labels ordered by \(a\cdot b_i\). Each row i is a line parallel to a. On this row distances squared to c differ, up to common constants, by \(\|a\|^2(t_j-s_i)^2\) with \(s_i=a\cdot(c-b_i)/\|a\|^2\). Thus the included labels of a ball form a consecutive block. If omissions in a row contain no two adjacent labels, a missed ball can contain at most one omitted label from that row. Such an omitted label must be that row's unique nearest layer index (a tied nearest pair would be adjacent and include a hit label). The nearest index is nondecreasing in s_i, hence **weakly nonincreasing in ordered row index i**, whenever unique. This conclusion includes equality of projected base coordinates.

Therefore an omission matrix with no adjacent selected labels within each row, and no weakly decreasing column sequence of length r across distinct increasing rows, is safe at threshold r. Every missed ball would otherwise provide such a sequence of distinct rows. One can apply this criterion for arbitrary layer lengths and arbitrary base geometry.

For four base sites translated to four layers, the following zero-based omission pattern already gives six safe omissions:
\[
 \varnothing,\qquad \{0,2\},\qquad \{0,3\},\qquad \{1,3\}.
\]
Three distinct omitted rows would have to be the last three. If the middle of these three chooses column 0, the last row is strictly larger; if it chooses column 3, the preceding row is strictly smaller. Hence there is no weakly decreasing triple. This proves \(\tau_3\le10\) for every such sixteen-site 4-by-4 translated grid, without requiring equal layer spacing. (This criterion does not imply a six-omission theorem for two-layer grids; section 2 exploits the separate within-layer six-site theorem.)

## 4. Exact finite controls

For the translated pair control use base
\[
((-3,2,0),(0,-4,1),(-1,0,1),(4,3,2),(1,1,3),(-4,4,3),(2,-5,4),(5,0,5))
\]
and \(a=(0,0,7)\). The cut includes a tie between one low and one high base site at projection height 1. The highest-six subset has 18 exact triples out of 20, with missing masks 26 and 41 (bit zero is its first label), so the algorithm can take mask 26 as U. The physical stock uses the eight upper points then eight lower points. Its selected five mask is 872. Complete affine-circuit enumeration of the actual integer sixteen sites (including singular parallelogram relations) yields 129 exact triple traces; none is contained in mask 872. This particular sample has 474 safe five-sets; it is not a sharpness example.

For the grid control use base \(((-2,1,-1),(3,-4,0),(1,2,1),(-5,-1,2))\) and translations \(0,a,2a,3a\). Order sites by row, then layer. The above six omissions have mask 43344 and the exact complete triple catalogue has 96 members, none inside that omission set. There are 910 safe five-sets. All radius and witness classifications are actual integer Cartesian geometry via the complete affine-circuit criterion in the companion note, not a sample of ball centers.

## Replay

Run \`node construct.js > regenerated.json\` and \`node audit.js certificate.json\`. The generator enumerates every nonzero cofactor circuit through five affine rows (using oriented volumes) in each stock. The auditor independently enumerates all five-row circuits with full homogeneous determinant expansion and checks the four affine relation coordinates of every nonzero circuit; it reconstructs the exact triple mask banks and verifies the prescribed omission masks. No approximate floating-point test is used. The fully general ordered-mate and ordered-nearest-index arguments, not these finite controls, establish the stated results.
