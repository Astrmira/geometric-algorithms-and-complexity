# A deterministic sheared reservoir: no recurrent pairs, yet bounded rank

There is a single common-set construction for all sufficiently large N with the following properties.

* The sites are distinct rational points in **eight dimensions**. For every integer N^{1/3}≤k≤N^{2/3} there is a bank of open balls whose k-heavy rows require Ω((N/k) log N) sites to hit. Every site belongs to at least a quarter of its indexed incident rows at heavy mass in that bank.
* Sites have common identities repeated across a binary reservoir. Any two **distinct** identities can occur together at **at most one** reservoir depth. Each depth supplies Θ(log N)-size rows on one representative leaf, with a linear transversal there for the corresponding large-row list.
* All the banks together have sign rank ≤10; the 8D construction uses O((log N)³) bits per rational coordinate and squared radius.

The point is structural, **not** improving the ambient dimension of known simultaneous lower bounds. This bypasses the [endpoint pair budget](../c1-reshuffled-pools/README.md) even on internal levels, and the [independent permutation obstruction](../c1-reshuffled-rank/README.md) by using **correlated** reshufflings. It uses extra group labels and clipped tables near their ends, not arbitrary full-table permutations. No rank-five representation or 3D ball claim is made.

## 1. Uniformly participating core

Take all internal levels of the depth-d even-switch table, d≥65. A label has an h-bit horizontal index and j=d−h bit vertical index, 1≤h≤d−1, both ending in zero. A grid row (s,t) takes the matching prefixes of the two d-bit query words. Write a=d−1 and b=ceil(a/64). Simultaneously peel labels having fewer than half their 2^d incident rows still carrying ≥b current labels. Each deletion charges >2^{d−1} incidences to small rows, and every row receives <b charges over all rounds starting from its first charge. The resulting core size m satisfies

    3a·2^d/16 ≤ (a/4−2b)2^d ≤ m ≤ a·2^d/4.

No endpoint level is used. In any one whole core, hitting all rows of size ≥b requires ≥m/2 labels: fewer selected labels leave >m/2 split among 2^{d−1} avoiding rows by [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md), with deleted addresses ignored. The average exceeds m/2^d≥b.

## 2. Translation rather than random reshuffling

Put p=3d+1, D₀=pd. For every core label at level h give it 2D₀ group indices g=0,…,2D₀−1. An identity is (label,g). Give every identity one point at every 3d-bit reservoir leaf z. Before extra cloning there are N_d=2D₀ m 2^{3d} sites.

At depth u=0,…,3d take each block Z of leaves with a fixed u-bit prefix. Write i=u+1. For each slope σ=±i, integer G from −D₀ through 3D₀, and grid row (s,t), use the test

    z in Z,     g=G+σh,     core label taken by (s,t).

Each row has at most one identity per level. If two distinct identities occur together then their h values differ and (g−g')/(h−h') recovers σ, hence u. In particular there are no recurring pairs anywhere. Each level need only store the one group index, not an independent index for each depth.

For σ=+i and 0≤G<D₀, these are D₀ disjoint **whole** copies of the core on every leaf. They retain at least half the identities. Boundary rows additionally ensure participation on the whole sample. For a fixed (label,g) and incident core row, take G=g−σh for each sign. If g<D₀, the positive slope permits every level h'≥h and the negative slope every h'≤h. If g≥D₀ the roles reverse. Thus for each incident core row of size ≥b, at least one sign takes ≥b/2 identities. Such rows are at least half of the label's 2^d indexed incidences. Exactly two signed choices are incident per core row at a given site, hence at least a quarter of the site's incidences reach this bound. This also gives common support of large rows when restricting to any one leaf and its chain of blocks.

For arbitrary large N choose the largest d with N_d≤N. The bounds in §1 show that N_{d+1}/N_d is bounded by an absolute constant and d=Θ(log N). Balance N points among the N_d sites by q=floor(N/N_d) or q+1 distinct clones. For a requested k in the band, choose the smallest dyadic block size w=2^{3d−u} with w q b/2≥k. This exists and is >1 for all large N: q=O(1), b=Θ(d), and N=Θ(d³ 2^{4d}). Also w q b<4k. By participation every site lies on the asserted fraction of heavy rows. By the whole copies alone the required number of sites is at least

    (2^{3d}/w) D₀ m/2 = N_d/(4w) ≥ Nb/(32k).

No projection to an arbitrary subleaf is used to count hits here: the full-group tables on disjoint blocks take entire w-leaf identity fibres, so any hitting set projects to an actual hitting set separately in each such table.

## 3. Ten scalar features

The kinetic exchange polynomial is the one in [the meridian construction](../c1-kinetic-fan/README.md). For completeness, read binary words in the indicated radix. Let u₀,w₀ be the two label indices padded on the right to d bits; define

    D=4^d,   B=4096 D²,   U=B^j,   V=4^h,
    X=[u₀]_B+U/16,     T₀=D+[w₀]_4,   T=D+[t]_4,
    Z₀=U²/(T₀²−V²/4),     R₀=Z₀ T₀.

The core score P₀=2R₀T−Z₀T²−256(X−[s]_B)² has correct strict signs and absolute gap ≥1/(32D²). Indeed after division by Z₀ this equals

    V²/4−(T−T₀)²+(T₀²−V²/4)[1−(1−16e)²],   e=([s]_B−[u₀]_B)/U.

A horizontal match gives |e|≤1/(B−1), so the last term has magnitude <1/32. A vertical match gives |T−T₀|<V/3 and a miss gives ≥2V/3 by radix separation. A horizontal miss has |e|≥1−1/(B−1), giving a negative with magnitude ≥1 after division. Use Z₀≥1/(2D²), V≥4.

Now put C=B^{d+2}, x=X+Cg, Y=[s]_B+CG, H=B^{2d+10}, and let φ(z) be the fraction with the 3d bits of z in radix H. Let φ_Z be the same fraction for the prefix padded with zeros. Use the score

    P=2R₀T−Z₀T²−256(x−Y−Cσh)²−M_u(φ(z)−φ_Z)²,
    M_u=64 B^{2d} H^{2u}.

The first two terms sum to ≤Z₀T₀²≤2B^{2d}. A wrong group incurs |x−Y−Cσh|≥C−2B^d. An incorrect reservoir prefix incurs |φ−φ_Z|≥H^{-u}(1−1/(H−1)), hence either miss excludes. For a matching prefix the last penalty is at most 64 B^{2d}/(H−1)²<1/(64D²). At the right group the horizontal term equals the original one. This proves every sign with absolute margin ≥1/(64D²).

Expansion uses just

    1, x, x², h, h², xh, R₀, Z₀, φ, φ².

The scores have rational height O(d³) bits since log H=O(d²) and there are 3d reservoir positions. Thus rank ten is an **upper bound**, not a minimality assertion.

## 4. Actual open balls

Divide P by 256 and write it as −x²+A·(x,y)+E, where y comprises the last seven features after x² in the displayed list. Place a site at (x,εy) in eight dimensions. The center is (A₁,A_rest/ε)/2 and the squared radius is the squared center norm plus E. This power (radius squared minus distance squared) equals P/256−ε²‖y‖². Choose one sufficiently small positive dyadic ε so the error is <1/(32768D²); O(d³) bits suffice. Any nonempty trace now has positive squared radius. For empty traces use a small ball far away. Distinctness follows already before cloning: φ determines the leaf, h fixes the level, x determines g and the horizontal index, and R₀/Z₀ gives the vertical endpoint. Rational cloning in sufficiently small disjoint neighborhoods preserves all strict incidences. Nonzero rational coordinate separations and margins are at least 2^{-O(d³)}, distances at most 2^{O(d³)}, so the clones can also be taken with O(d³) bits. The rank bound holds after cloning by repeating rows in the sign representation.

Run python3 -B check.py for reduced exact integer sign controls, pair nonrecurrence, and the two-slope boundary check. These are independent finite checks, not substitutes for the asymptotic estimates.
