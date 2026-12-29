# A2: the same-count integer and fractional theorem also holds at the original drawing scale 60000

The preceding global same-count integer-and-fractional theorem used an intentionally enormous absolute separation in order to prove a uniform Taylor estimate for the physical shear interpolation. That enlargement is unnecessary. The periodic row support is finite and has a much larger actual nonzero-key separation than the coarse estimate. This note replaces the interpolation estimate with an exhaustive exact finite comparison check and verifies the geometry fits the **original monograph drawing construction**.

## Statement

Take the actual original unexpanded stock P of main \`paper/geometric-transversals/chapters/19-hardness.tex\`, with its specified 60000 grid scaling, A/B reserve positions 20000/40000, and exterior margin 20000. Write B0 for its original price count and let n and G be its drawing labels and graph. There exists P' arbitrarily close to P, with exactly the same labels, all unordered pair distances distinct, for which

    OPT_undir(P')=OPT_undir(P)=B0-alpha(G),
    LP(P')=LP(P)=B0-n/2.

This removes the extra absolute-scale enlargement in A2-global-same-count-integer-and-fractional. Its conditional integer port correction, convex averaging for the fractional equality, local core certificates and coordinate perturbation field are otherwise unchanged. In particular the successful same-field integer core atlas and extreme marking interfaces remain the evidence. This is price preservation in the original geometric family, not a new general complexity assertion.

## 1. Exact finite interpolation check, not a numerical approximation

Use the same physical formula as before, now with the following actual integer constants:

    a0=3000, T=4000;
    C(x)=c x for x<=a0, and 0 for x>=a0+T;
    t=(x-a0)/T inside the transition,
    C(x)=c a0(1-10t^3+15t^4-6t^5)
         +T c(t-6t^3+8t^4-3t^5);
    U(x,y)=((sigma-C'(x)) y, C(x)).

The two possible affine starting representatives have c=0 or c=sigma, sigma=+/-1. Joins remain coherent: on the starting side U=( (sigma-c)y,cx ) and on the ending side U=(sigma y,0). The exact old affine third comparison for displacement d is sigma dx dy. The actual interpolated third comparison of candidate a relative to target t is d dot (U(a)-U(t)).

Every selected periodic bank source has x-coordinate equal to its base period (multiple of 100) or that base plus 50. All its named targets have distance strictly below 224; every potential weak competitor is at most twice that distance from the source. Thus any comparison whose three points do not lie wholly on an affine side of the transition comes from a base period in the integer list

    2000,2100,...,8000.

The extra one-thousand-unit margins on both ends are more than sufficient, since 50+2*224<1000. At every base period outside this list, all relevant coordinates are on a single affine side, where the third key equals sigma dx dy (the alternative affine representative differs only by an antisymmetric linear map). There is no missing intermediate period or distant candidate.

The companion exact replay checks **every** period in this 61-element list, both primary axes, both signs, both starting representatives, every literal selected support row and every true nominal competitor tied in squared distance and compressed-coordinate key. Comparisons already strict in the first two keys cannot change at the third. For each genuinely unequal original third comparison, the rational interpolated comparison has the same strict sign. All still-tied third comparisons remain admitted as weak potential candidates. No numerical proximity assumption, Hessian estimate, or sampling is used in this replacement.

For completeness the replay uses all eight extreme banks p=0,1, plus the twelve earlier intermediate banks p=1/3,1/2,2/3. All 40 cases pass, across 43,920 literal support-row instances, 46,360 equal-first-two-key candidate checks, and 19,520 strict third-sign comparisons in both directions. There are zero reversed signs and zero formerly excluded candidate sign failures. In particular it establishes the uniform result over the entire finite transition for the endpoint bank family required by the integer proof. The data and arithmetic are exact Fraction values and integer nominal distances.

## 2. The original-scale geometry fits all fields with room to spare

Main's scale 60000 and reserve positions 20000/40000 put every two successive core centers along a stretch at distance D at least 20000, and D is a multiple of 20000. Nonincident pieces are separated in maximum norm by at least 20000, as in its verified template/locality section.

Use the core affine second field throughout the square of maxnorm a0=3000 about each core. The independent core atlas reports maximum support coordinate magnitude 1300 and maximum candidate span 850. Its exterior rows have their own nominal local target radii within the same finite support (periodic <224, regular 100). All relevant exterior-source targets and candidates are within maxnorm 2000 of the core. The explicit localized primary field of C has support only at 74 sites of maxnorm <=400. The core quadratic fields (H and C) on the maxnorm-3000 square therefore cover the entire verified local comparison and outside-row neighborhood. No comparison used by a core certificate reaches the transition starting at 3000.

On each outgoing arm use the width-2000 tube and the exact transition above, from longitudinal 3000 to 7000. It matches the core affine field at the first boundary and the longitudinal shear field at the second. Outside the core square, tubes on different perpendicular incident arms are disjoint: one coordinate is >3000 in magnitude while its perpendicular is <=2000. Opposite arms are disjoint as well. Nonincident pieces' tubes and core neighborhoods are separated by far more than every support-edge span because their nominal centerline separation is >=20000.

On a shortest stretch of length D=20000 the left and right transitions thus finish at 7000 and D-7000=13000 in the common frame, leaving six thousand units of exact longitudinal affine fields. If a sign interface is needed, put its center at D/2; this is a multiple of 100, so the complete four nominal periods align exactly. The common affine region extends at least 3000 to each side of this center. The interface's verified comparison data involve period bases from -1200 through 1100, together with their representative offsets <=50 and candidate spans bounded by 2*224<448. Thus all these coordinates lie within its chosen maxnorm-2000 square and the affine sides of the middle stretch. The interface's local fourth field can be defined on that square independently of every core fourth field; even at the shortest stretch there is no overlap. Longer stretches only improve the margins.

Every relevant band comparison remains within its tube: representative transverse magnitude <=200 plus target/candidate displacement <=448 is far below the 2000 allowance. Regular background rows remain directionally disjoint under the primary compression irrespective of lower-order fields; near the C primary correction and other core edits this was checked explicitly in the atlas. At the outer rectangle the margin of 20000 keeps all such neighborhoods away from missing boundaries. The executable margin checks use the exact periodic target-radius bound and these minimum distances.

Consequently the same simultaneous physical fields of the global integer-and-fractional theorem can be assigned on **the actual original scale 60000 stock**. The only former reason for the larger scale was the loose Taylor interpolation bound, now replaced by a complete exact comparison verification. The finite source partition, original row-allocation objective, conditional H port corrections for integer graphs, and exact fractional averaging over the same local extreme row states are unchanged.

## 3. Evidence and conclusion

The no-optimizer replay in this package takes the combined literal periodic bank data file (all endpoint and previous intermediate sheets), constructs the polynomial displacement exactly, enumerates the finite period list and all original tied candidate comparisons, and verifies the original-scale spacing inequalities. A separate stats file gives the full exact test totals. Together with the independently verified local atlas and the accounting proof in A2-global-same-count-integer-and-fractional, this proves the above theorem for the original 60000 instantiation, without adding any point before or after perturbation.

This refinement does not claim arbitrary fixed-scale templates outside the monograph's specified separation conditions. Its point is that the monograph's **own** original separation and core edits already suffice for simultaneous integral and fractional price preservation with all pair distances distinct.
