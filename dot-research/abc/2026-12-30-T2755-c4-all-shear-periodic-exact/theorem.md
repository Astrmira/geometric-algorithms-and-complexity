# Exact arbitrary-periodic all-shear optimum and equality geometry

In the local thin-ellipse model S_t(x,y)=(x,y−t x), let P be any periodic finite-coset point stock such that every S_t P is a closed unit-disk cover of the plane for every real t. Then

    density(P) ≥ 1/2.

Equality holds precisely for the following stocks: vertical columns equally spaced horizontally by √2; on each column the actual points are equally spaced vertically by √2, with arbitrary column phases subject to the overall periodicity assumption. In particular there are genuine non-Bravais equality patterns. The open-disk infimum is also 1/2, but is not attained. This closes the previous all-shear arbitrary-periodic interval [0.422...,0.5], using the finite-field strip-cover lemma plus a new elementary one-dimensional mass-merging invariant. It is a result about the all-shear local limit model itself; no unproved interchange with the full rotating-ellipse aspect→∞ limit or arbitrary nonperiodic stocks is claimed.

## 1. The necessary scalar column condition (recall)

The preceding all-shear result proves any periodic stock covering all shears has a nonzero vertical period. Choose a primitive vertical period (0,h) and another generator of horizontal component d>0. Let the resulting actual vertical columns at horizontal coordinates x_i (including horizontal periodic copies) contain n_i points per vertical period, and put q_i=n_i/h>0. At each fixed real horizontal location x, set

    w(u)=sqrt(1−u²) for |u|≤1, else 0;
    F(x)=sum_i q_i w(x−x_i),   M(x)=max_i q_i w(x−x_i).

The local sums are finite. An eligible column alone covers all vertical query phases only if 2q_i w(x−x_i)≥1. If no column alone covers, its true allowed vertical phase sets W_i are proper closed finite unions of circular arcs; the previously proved real-cylinder strip lemma states that their simultaneous all-shear cover requires sum |W_i|≥2h. Each union length is at most 2n_i w(x−x_i), thus F(x)≥1. In particular every universal all-shear stock must satisfy the elementary necessary constraint

    max{ F(x), 2 M(x) } ≥ 1    for every real x.     (1)

The prior cylinder lemma was proved self-contained via rational slope reduction and finite-field line/leading polynomial Wronskian cover counting. The following proof solves a larger 1D continuous-weight relaxation of (1); no extra regularity of actual column spacings or offsets is imposed.

## 2. Merge invariant for a cyclic line of weighted owners

Place an interval I_i=[x_i−q_i,x_i+q_i] around each horizontal owner. In one horizontal period their total lengths add to 2∑q_i, twice the period total vertical-density weight. Whenever two adjacent cluster intervals strictly overlap, merge them as follows. If their masses are A,B and centers c_A≤c_B (using a common real lift), assign the new mass Q=A+B, center c=(A c_A+B c_B)/Q and radius Q. Since Δ=c_B−c_A<Q (strict overlap), the new interval [c−Q,c+Q] contains both original intervals, extending strictly past both of their outer endpoints. This follows directly from c−x_A etc., or the identities below. Its length is their summed lengths. Each cluster stores its original ordered owners in the same lift and its center is their weighted mean.

Assume the initial summed interval lengths per period are ≤d, so each cluster interval is shorter than d until possibly the last cluster has length exactly d. We work on the circle R/dZ and may lift a neighboring pair across the chosen cut by shifting one cluster by d. Each merge decreases the number of clusters in the period, retains the total lengths, preserves the ordered original owners, and preserves all contained original intervals. Their centers remain between the two previous centers. If nonadjacent intervals overlap strictly, some adjacent pair does too: in a lift between overlapping centers, any intervening center lies in at least one of those intervals or between their actual overlapping portions, so a neighboring strict overlap necessarily occurs. Equivalently, if every consecutive center separation around the circle is at least the sum of the corresponding radii, then all interval interiors are disjoint. Therefore the process terminates after at most N_col−1 merges with cluster intervals whose interiors are pairwise disjoint. If they tile the circle exactly they may touch; we deliberately do **not** merge mere touching. If one interval covers the whole circle at equality, use its real lift of length d and its translated copies, touching at the endpoints. At strict density below 1/2, total length<d gives a strictly positive empty gap between final lifted clusters. This argument permits rotating the cut throughout; no fixed-seam assumption is used.

The essential moment invariant of each cluster interval [l,l+2Q] is:

    any initial prefix of its original ordered owners of mass p
    has total first moment ≥ p(l+p).              (P)

By reflection every suffix obeys the reverse inequality with the right endpoint, or equivalently satisfies (P) when the line orientation is reversed. The single-owner case is equality. To verify preservation, denote the original left boundaries l_A=c_A−A, l_B=c_B−B, and new left boundary l=c−(A+B). We have

    l_A−l=B(1−Δ/Q)≥0,
    l_B−l=A(1+Δ/Q)>0.

For a prefix wholly within the left cluster its old bound is stronger. For a prefix consisting of the entire mass A of the left cluster and a prefix of the right cluster of mass b, the old first moment lower is A(l_A+A)+b(l_B+b). Subtract the required (A+b)(l+A+b); the difference is exactly

    A(B−b)(1−Δ/Q) ≥ 0.

Hence (P) is preserved. This also proves the reflected suffix version, or apply the same calculation in reverse coordinate order. No assumption about equal weights is made.

## 3. Moment control at a vacant point and exact lower bound

Suppose the stock density is <1/2, equivalently 2∑q_i<d in one period. Choose x in a strict final gap from §2, and let g>0 be the distance to the nearest cluster interval on the right. In the right half-line only owners at distances u_i=x_i−x∈(0,1] contribute to F(x). They comprise complete clusters followed by possibly one prefix of a last cluster (since the original owners are ordered and within their disjoint cluster intervals). Let Q be the total such positive weights. The cluster intervals lie to the right with gaps, so the j-th cluster's left boundary is at distance at least g+2 times the mass of all preceding complete clusters. For the last contributing prefix apply (P) with its actual contributing weight; for a full cluster its first moment is exactly its mass times center. Summing the resulting bounds gives

    sum_right q_i u_i ≥ gQ + Q²,

because sum_j p_j(2∑_(h<j) p_h+p_j)=(∑ p_j)². If Q>0, every u_i≤1, so their weighted mean bar_u lies in (0,1] and bar_u≥Q+g>Q; in particular Q<1. The semicircle function w(u)=sqrt(1−u²) on [0,1] is concave and strictly decreasing. Thus

    sum_right q_i w(u_i)
         ≤ Q w(bar_u) < Q w(Q) ≤ 1/2,

where the last inequality is Q²(1−Q²)≤1/4. If Q=0 the sum is zero. Reflect this argument for the left half-line. Therefore F(x)<1. Also x lies strictly outside every original interval I_i (contained in some final cluster). For each eligible column q_i<|x−x_i|, so q_i w(x−x_i)<|x−x_i| w(x−x_i)≤1/2, or is zero at distance one. Hence 2M(x)<1. This contradicts (1). The arbitrary periodic covering density is therefore at least 1/2, and the square stock attains it for closed disks.

## 4. Rigidity at equality for the one-dimensional resource relaxation

Now suppose 2∑q_i=d. The final cluster intervals tile the circle with pairwise disjoint interiors. At any cluster-boundary point x, the same prefix/suffix proof holds with g=0, and gives F_side≤1/2 in each half-line. The equality condition is important: if the right contribution equals 1/2, the Jensen and final inequalities all have equality, requiring Q=1/√2, bar_u=Q, and all contributing positions identical by strict concavity of w on [0,1]. Distinct column coordinates then imply there is exactly one contributing column, at distance u=Q=q_i=1/√2. In particular its original interval touches x from that side. The left equality condition is the reflection. These statements also hold if some contributing coordinate is exactly at distance one: strict concavity still precludes equality for multiple distinct positions, and the singleton necessary u=Q=1/√2 is interior.

If any cluster underwent a strict merge, its last strict merge extends both endpoints strictly past the previous child interval endpoints, hence past all original intervals it contains. At one of its boundary points x no original interval touches x from that cluster's side. The corresponding half-line cannot attain the equality condition, so F(x)<1. The other half-line is ≤1/2. Move infinitesimally from x into the merged cluster side before any original interval is reached; there is a strictly positive margin by finiteness and strict extension. The new location is outside all original intervals, including other clusters' intervals, and F remains <1 by continuity of the finite local kernel sum. It also has M<1/2, contradicting (1). If a single merged cluster tiles the whole circle, apply the same argument at its lift endpoint and use the adjacent translated copy, which touches but does not intrude. Thus **no strict merge could occur**, and the original intervals themselves tile the circle without interior overlaps.

At a boundary x of an original owner interval with q_i not equal to 1/√2, the half-line on its side again cannot satisfy the equality condition: the unique original interval touching x on that side is this owner's, and its q_i is wrong. So F(x)<1. For q_i≥1/2 its individually full-coverage possible radius r_i=sqrt(1−1/(4q_i²)) is strictly smaller than q_i unless q_i=1/√2; for q_i<1/2 full coverage is impossible at any distance. Move infinitesimally inside that original interval from x, while still outside its smaller full-possible interval and outside all other original intervals. This is possible by the strict radius gap and the tiling. Then every contribution remains <1/2, while F<1 by continuity, again contradicting (1). Thus **every** q_i=1/√2, each original interval has length √2, and distinct columns are horizontally equally spaced √2. This rigidity is already forced by the necessary scalar inequality (1) alone.

## 5. Recover actual vertical point arrangement and open nonattainment

Each column now contains n_i/h=q_i=1/√2 points per unit vertical length, and its actual average vertical gap is √2. At a horizontal position within a given column's interval and sufficiently close to its right boundary, exactly two positive-width columns are eligible, the current and the next (the others are farther than one). The next column is farther than √2/2 and therefore cannot individually cover all vertical phases, since 2q_i w<1. If the current column also failed individually, both proper sets in the cylinder would have total length strictly less than 2h, contradicting the two-band case of the cylinder lemma. The current column is therefore full there, implying its maximum vertical gap is at most 2w(x−x_i). Let x tend to the boundary from inside: the maximum gap is at most √2. Together with the actual average gap √2, every gap equals √2. This applies to all columns. Conversely, with horizontal spacing √2 and each column a √2-spaced vertical arithmetic progression of any phase, after any shear choose the nearest column and then the nearest point within it. The squared Euclidean distance is at most (√2/2)²+(√2/2)²=1. This proves the complete equality classification for the closed-cover model among periodic stocks.

For open coverage a density-1/2 stock would have this same structure by the closed result. Take the horizontal midpoint between two adjacent columns and choose a shear making their actual vertical phases coincide modulo √2 (possible since their horizontal positions differ). Choose vertical query at the midpoint of the common vertical point intervals. Both adjacent columns' closest points then have squared metric distance exactly one and all other columns are farther horizontally. The actual open disk misses, so equality cannot be attained. Contracting the square lattice realizes density arbitrarily close above 1/2.

## 6. Exact replay

The independent replay constructs actual finite horizontal-column period banks with rational weights n_i/h, executes cyclic interval merging in exact rational lifts including wraparound, verifies containment, total length conservation, explicit prefix/suffix inequalities and the merge algebra at every step, and samples actual strict final gaps. It verifies true first-moment lower bounds and directly bounds the two semicircular sums by rational square-root enclosures to certify F<1 and M<1/2. For selected physical rational vertical-offset stocks it finds an actual rational shear and vertical query whose disk is empty, enumerating every eligible column and periodic vertical offset by the exact nearest-residue condition; a separate genuine non-Bravais three-phase stock has a strictly valid unsheared disk cover, yet a real nonzero shear misses a closed disk, this complements rather than substitutes for the finite-field universal band lemma. Equality controls include genuine non-Bravais periodic phases on the classified square column pattern and a true algebraic open-boundary failure at density 1/2, as well as rational density-1/2 patterns failing the necessary scalar inequality due to strict overlapping original intervals or incorrect q_i. All proofs concern the all-shear periodic model only.
