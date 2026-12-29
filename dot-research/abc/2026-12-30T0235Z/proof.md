# General K17: 83 remaining necessary maximum-m/minimum-D face profiles, no joining bridge

## Result

In the general signed plane polar B5 model, a hypothetical clique of 17 old sites at eight paid pairs admits a normalized realization maximizing its suppressed old count m and, after contact saturation, minimizing D (degree excess among remaining old sites). By the preceding maximum-m m=11/m=10 exclusions and the following finite face-count reduction, its m must be seven, eight or nine, its reduced graph Q is connected without auxiliary joining bridges, and its numerical face profile is one of the 83 listed in the companion exact replay controls.

The profile counts are:

| m | D | X | Number |
|---:|---:|---:|---:|
| 7 | 1 | 2 | 1 |
| 7 | 0 | 3 | 10 |
| 8 | 2 | 1 | 1 |
| 8 | 1 | 2 | 15 |
| 8 | 0 | 3 | 23 |
| 9 | 1 | 2 | 5 |
| 9 | 0 | 3 | 28 |

There are no such necessary profiles with m<=6 or with b>0. These are necessary integer profiles, not physical drawings. We do not exclude their remaining support graphs here.

## 1. Extremal realization and numeric range

Choose a hypothetical realization of the general signed K17 at eight pairs maximizing m, and apply the safe normalization including deletion of semantic singleton-fiber words and contact saturation at all-degree-three all-C hexagons (b5-general-twenty-eight-elevenths). Any safe reduction decreasing the paid-pair budget contradicts c(7)=14, since it loses at most two old sites and leaves >=15. Additive saturation does not change m. Among these saturated maximum-m realizations choose one minimizing its nonnegative integer degree excess D.

Use D+X+b=3 and integer X>=1 from Euler and the 13/5 inequality. Let r=17−m. Q has F=31−m−X faces; at most 2X are long because their total excess sum is 2X. Each quadrangle has at most the pure-C corner bound, with at most (r+D)/2 pure-C quadrangles, and every other quadrangle uses an S side (at most 2m of them). Thus

    31−m−3X <= F−2X <= (17−m+D)/2 + 2m,
    45−6X−D <= 5m.

Since D+X+b=3, the right required minimum is m>=6 (smallest expression at X=3,D=0,b=0). The earlier maximum-m=11 exclusion and complete m=10 certificate give m<=9. Thus it suffices to enumerate m=6,7,8,9, D+X+b=3 and total face excess 2X<=6.

## 2. Necessary local long-face type controls

A long face has length ell>=5 and counts O,M,B,S with ell=2O+M+B+S, and B even, at most 2b. No three consecutive S sides gives S<=2(O+M+B). The general sharpened face theorem gives w=S+O−2M<=ell−4 except an actual all-C hexagon where w=3. Also S−M<=ell−4 as in the prior m=10 profile reduction.

We apply these already proved local exclusions:
* without matching or auxiliary bridge sides, at most two old corners cannot occur in a long face, and three old corners can occur only in an all-C hexagon (the general three-old exterior local theorem);
* with one old and one M, and no auxiliary bridge, a long face must be a positive pentagon (S=2), by the semantic redundancy one-old face lemma;
* with two olds and one M, and no auxiliary bridge, S=5 is excluded by the finite local side-path exterior test in the m=10 reduction; larger S cannot occur at ell<=10;
* with one old and two M, and no auxiliary bridges, S>=5 is impossible by the two-side-matching propagation argument (all three S runs are nonempty; the old's endpoint negatives force both middle-run endpoints negative);
* with zero old, two or three M, and no bridges, S<=4 or6, respectively;
* with four old corners, no M or bridges, S<=4 by the independent four-old gap exterior necessary test.

If auxiliary bridges occur, their two darts split the facial boundary into closed subwalks corresponding to the components of their joining forest. The nonempty closed subwalk at a leaf of that forest, with no remaining auxiliary bridge dart, cannot consist solely of S sides; it would violate no-three consecutive S, triangle-freeness or the non-reversal condition at S endpoints. There are at least two such leaves, so O+M>=2 whenever B>0. This is the previously used general bridge exclusion.

For B=2 there is just the given bridge pair in that face. The two nonempty closed subwalks are the contiguous facial walk pieces upon removing those two darts, meeting their own original bridge endpoints. Each must contain at least one old or M. A one-old/no-M subwalk must have at least three S sides: with none it would immediately reverse its C edge at the old, with one it is a forbidden triangle, and with two its outer pole pair from the old plus the two S words contradict majority/disjointness. In the length-four case with two S sides, the contact old's two endpoints and the middle pole are distinct (otherwise the old's two incident C edges would be identical and immediately reverse at that old); thus the two S words here really are distinct. A one-M/no-old subwalk must have at least four S sides: removing its unique M edge leaves an S walk connecting its two actual matched poles, and their S-graph distance must be at least four by the normalized short-distance mate prohibition. Consequently when B=2:
* O=2,M=0 requires S>=6 (one old in each subwalk);
* O=1,M=1 requires S>=7 (one old-only and one matching-only subwalk);
* O=3,M=0 requires S>=3 (at least one subwalk has a single old).
The replay inserts only these minimal necessary consequences; other bridge cases are left as relaxations.

## 3. Combined long-face charge and extremal deletions

Let a,q,c be the counts of pure-C, type-one, and zero-old quadrangles. Their exact joint weight sum is 2a−2c. Set the pure-C old-corner deficit δ=r+D−2a>=0. The exact required long-face weight is therefore

    w_long = 2n−4t+δ+2c = 2+δ+2c.

The replay uses this exact identity and the S/M/O/face-number counts (not an omitted zero-old weight).

Any positive-weight pentagon has one old, one M, two S and a redundant old contact (b5-positive-one-old-face-and-four-old-gaps). At a degree-three old it permits increasing m, contrary to the extremal choice. At a higher-degree old it occupies one of that old's non-pure-C corners. Moreover, if there is no all-C hexagon anywhere, such a pentagon cannot occur even at a higher-degree old: delete its redundant C edge, which is nonbridge since it is on a simple pentagon cycle. The old stays of degree at least three so m is unchanged, D drops by one, and X increases by one. Its two incident faces merge to a longer face of length at least seven retaining S/M sides. Hence no all-C hexagon is created, and all-degree-three hexagon saturation still holds (vacuously); all traces and the hidden bank stay unchanged. This contradicts the minimal D choice among saturated maximum-m realizations. Thus positive pentagons require some all-C hexagon elsewhere in this extremal graph.

Let H be the all-C hexagon count and split H=H0+H+ according to whether all three old degrees are three or some degree is >=4. In a saturated graph every H0 has the comparison triangle and missing requirements compatible, and each of its three olds has zero pure-C corners. Two different H0 hexagons cannot share two old vertices. In fact those two old vertices share just one actual hidden contact pole in the first hexagon (their third poles have distinct coordinates outside the three boundary pairs); in the other hexagon they would again have to share that same hidden boundary pole, because every two of three old vertices are adjacent in its alternating six boundary. At that pole, the same two actual C darts would then delimit face corners of two different hexagons, requiring adjacency in both rotation directions with no other dart between either way; impossible because the pole also has its matching edge. Thus any two H0 triples intersect in at most one old. The number R0 of distinct degree-three olds with zero pure-C corners is therefore at least 0,3,5,6 for H0=0,1,2,3, respectively. (H<=3 because every hexagon consumes two excess units.)

Charge each positive pentagon to its sole high-degree old, and each H+ to any one high-degree old corner on it. These are distinct rotation corners for distinct faces. For a high-degree old i, its non-pure-C corners number d_i−p_i=2+δ_i, with δ_i=d_i−2−p_i the pure-corner deficit. The #high degree olds is at most D, and the total of high deficits is at most δ−R0. Consequently any real split H0+H+ must satisfy

    δ>=R0,       positive-pentagon count + H+ <= 2D+δ−R0.

If D=0, neither H+ nor positive pentagons is possible. These are necessary integer charge controls, not sufficiency.

## 4. Replay

The standalone script enumerates every partition of the even long-face excess 2X into positive integer parts ell−4, and every long face type satisfying the local conditions of Section 2. To avoid repeated unordered-face permutations it uses nondecreasing lengths and nondecreasing type index for equal lengths. It matches their side totals exactly to possible quadrangle counts:

    F = 31−m−X, Q = F−#long;
    a+q+c=Q;
    q+2c = 2m−S_long = 16−M_long;
    2a+q+O_long = 3r+D;
    B_long = 2b;
    2a <= r+D;
    sum_long w = 2+δ+2c.

It imposes the no-H positive-pentagon rule and checks every possible real split H0 in 0..H against the last two deficit/charge inequalities. All counts and checks are integer operations. All actual extremal face profiles must be among its accepted counts; it does not impose any further sign/rotation conditions on them.

Exactly 83 profiles pass, in the table above. The replay's final assertion that none has m=6 or b>0 is confirmed by the explicit full recorded list. Thus this is a necessary numeric reduction to the connected m=7,8,9 cases. No additional claim of physical feasibility or complete clique exclusion is made.
