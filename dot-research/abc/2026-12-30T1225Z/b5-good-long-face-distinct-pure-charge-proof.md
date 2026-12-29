# Distinct pure-capacity charges for every simple long face with at most one matching side

## Theorem

Use the actual normalized signed plane polar clique and reduced plane graph Q. Let a **good long face** be a simple face of length >=5, with no auxiliary joining-bridge side and at most one matching (M) side. In a maximum suppressed-old realization every remaining degree-three old has individually irredundant direct contacts; no degree-three assumption is needed for the other neighboring old vertices. For each such face F let h_F be its number of high-degree (degree >=4) old corner occurrences and let w_F=S_F+O_F-2M_F be its exact joint weight.

There is a set L_F of distinct degree-three old corners of F such that |L_F|>=w_F-h_F, each member has zero pure-C quadrangle corners, and the sets L_F of any two different good faces are disjoint. Consequently if all long reduced faces are good, with m suppressed olds, r remaining olds, degree excess D and pure-capacity deficit δ, then

    sum_long w_F <= δ+2D,

    n=m+r <= 2t+D.

In particular a normalized maximum-m realization with **all remaining old degrees three and every long face simple, using at most one actual matching side and no joining bridge** has n<=2t. This is an actual signed geometry theorem for arbitrary t. The unrestricted c(t)<=2t question still includes nonsimple long faces, multi-matching long faces and positive D; no assertion about their compensation is made here.

The only new abstract ingredient is the gate-free arc full-word compatibility theorem. Everything else is actual signed Jordan sector separation and exact face-incidence counting. No enumeration or SAT is used.

## 1. Gate-free and one-M boundary structures

By b5-gate-free-exterior-arc-descent, a simple no-M/no-bridge face cannot contain an S side, and its full boundary negatives are compatible with every boundary old word. Thus it is all-C and each degree-three old loses its pure capacity by the adjacent-extra exterior sector proof. This remains true if its neighboring old vertices are high-degree: for a low A with unique third requirement x, disjointness of A from any neighboring B and full compatibility of A's two boundary negatives with B force incompatibility of x with some direct requirement y of B. It is not a boundary negative of B, because A's full word is compatible with all boundary negatives. The actual x--y conflict route avoids all boundary coordinates (each boundary negative is compatible with both), and is wholly exterior. Its actual spokes and the common old-contact boundary over their shared pole give the usual exterior sector. Thus charge all low olds of this all-C face, at least w_F-h_F.

For a simple one-M/no-bridge face containing unsuppressed old corners, the arc descent gives at most one S side, and every ordinary boundary negative (every pole except the matched p,q) is compatible with all boundary negatives and all boundary old words. If one S is present, it connects a gate, say q, to an ordinary hidden b. All other old words force p-negative by disjointness with S(q,b), and hence are fully compatible with every boundary negative except q-negative. If no S side is present, the two matched endpoints each adjoin a remaining old corner; all other neighboring hidden poles are ordinary. A long one-M face with O=g remaining old corners has w_F=g-2 if S=0, or w_F=g-1 if S=1.

## 2. One M, no S: charge every interior low old (except the two gate-adjacent old corners)

Write the boundary cyclically p--q--B_0--a_1--B_1--a_2--...--a_(g-1)--B_(g-1)--p, where p--q is its matching edge, a_i ordinary, and g>=2 for a long face. Each B_i with 1<=i<=g-2 has two ordinary actual boundary contacts. We show any such degree-three A=B_i loses both extra-contact pure corners, establishing at least g-2-h_F charges. Let A's two boundary poles be h,k and its unique third negative requirement x. Consider a boundary zero gap over h to its neighboring old B, and let l denote B's other boundary hidden pole.

Ordinary h,k are whole-word-compatible with every boundary old, in particular B. If l is ordinary, or if A is whole-word-compatible with l-negative despite l being a gate, then disjointness of A,B gives incompatible x-negative and some actual direct required negative y of B other than its two boundary requirements. Both x,y are compatible with every ordinary boundary negative, since those are compatible with the two full words. Thus their actual conflict path P_xy avoids all ordinary boundary paid coordinates. It is wholly exterior to F: any first interior comparator uses two boundary hidden poles; both would have to be the two gate poles p,q to avoid the ordinary coordinates, and a comparator of opposite matched poles is the tautological inequality and cannot occur as an effective edge of a simple signed conflict route. The exact route can and does omit tautologies.

If instead l is a gate and negative l is incompatible with A's full word, its two boundary requirements h,k are compatible with l by the ordinary-boundary theorem. Therefore x-negative is incompatible with l-negative. Both endpoints x,l are compatible with every ordinary boundary negative; the l case follows from pair compatibility of every ordinary literal with every other boundary literal. The actual conflict route P_xl again avoids all ordinary coordinates and cannot use any effective interior comparator, by the same two-gate argument. Its endpoint l is B's actual direct boundary requirement.

In the first case, form the simple exterior Jordan separator A--h--B--y--P_yx--x--A. In the second case use A--h--B--l--P_lx--x--A. The hidden path avoids h,k; cannot meet old contact edges except at its spelled endpoints; and is exterior, so the open face and the other contact pole k of A lie on the same (opposite) side from the exterior sector over shared h. Boundary touches at gate poles elsewhere cause no problem because the separator is still a simple physical cycle, disjoint from the open F disk, and k is not on it.

Both endpoints of its hidden conflict route are compatible with k-negative. Consider any distinct outside old U whose direct h contact enters that exterior sector and which forces k-positive. By pair consistency some actual direct requirement z-negative of U is incompatible with k-negative. Since U requires h-negative, and k-negative,h-negative are feasible together, both endpoints of the signed conflict route k--z are compatible with h-negative, so they avoid h's coordinate. That route is also coordinate-disjoint from the separator's hidden conflict path, by the signed intersection principle and compatibility of k-negative with both of its endpoints. It cannot cross the actual contact edges forming the separator; its appended U contact leads to a different old. Thus a path from k to U in the opposite disk cannot exist. This proves the unconditional exterior-sector prohibition at h.

A pure partner sharing A's contacts h,x would have to force its remaining contact k-positive by disjointness and pair consistency, and its h edge would enter the just-forbidden sector, contradiction. Apply the same argument at A's other boundary pole k. Both pure possibilities are impossible. This also proves the stronger unconditional sector prohibition at both ordinary contacts for each charged low old, which is used in the disjointness argument.

## 3. One M and one S: charge every low except the one adjacent to the other gate

Write the simple boundary A--p--q--(S old)--b--B--u--...--v--A, with actual M p--q, q--b suppressed into its S edge, and g>=2 unsuppressed olds A,B,... around the remaining arc. The gate-arc theorem forces p-negative throughout all their full words, and every ordinary boundary negative is compatible with every full word. Thus all boundary requirement negatives except q-negative are whole-word compatible with every unsuppressed old on this face.

Any degree-three middle old (neither A nor B) has two zero-gap neighboring unsuppressed olds, each of whose used boundary negatives is whole-word compatible with it. Its pairwise conflict with such a neighbor therefore uses its third requirement and some nonboundary requirement of the neighbor; both are compatible with p-negative and every ordinary boundary negative. These actual conflict paths avoid every boundary coordinate, are exterior, and give the same unconditional ordinary-contact sectors as in Section 2. Each middle low loses both potential pure corners.

Now suppose B itself is a degree-three old, with boundary b,u, third negative y. (If g=2 then u=v is simply the shared ordinary pole of A and B.) Its zero-gap neighbor across u gives the same ordinary-contact sector, excluding the pure corner at u,y. For the b,y corner compare the two endpoint unsuppressed words A,B across the long MS gap. Their boundary negatives p,v and b,u are all whole-word compatible with each other, so y-negative conflicts with some nonboundary required negative x of A. Both x,y are compatible with p-negative and every ordinary boundary negative; hence the actual x--y conflict path avoids every boundary coordinate including p/q, and is wholly exterior. It gives the simple actual Jordan separator

    A -- p -- q -- (the original S old) -- b -- B -- y -- P_yx -- x -- A.

Its exterior sector over this MS gap, including the outside sector at b, does not contain the other boundary pole u of B, which is not on the separator. For any distinct external old U whose contact to b enters this sector and which forces u-positive, select a direct requirement z-negative incompatible with u-negative (pair consistency). Since U requires b-negative and its nonempty trace is disjoint from the S word {q,b}, it forces p-negative. Hence z-negative is compatible with both b-negative and p-negative; u-negative is compatible with the same two signs by whole-boundary ordinary compatibility. This actual conflict route u--z therefore avoids both b's coordinate and the p/q matching coordinate. It is disjoint from P_yx by the signed intersection principle using u-negative's compatibility with both x,y; hidden routes avoid the original S old on the Jordan boundary, and no actual wire crosses the separator's boundary contact or matching edges. Appending U's direct z contact gives an impossible crossing between opposite sides. Therefore this exterior b-sector also unconditionally forbids an old touching b there from forcing u-positive.

A pure partner of B sharing b,y necessarily forces u-positive, contradiction. Thus B also loses both pure corners and has unconditional sectors at both ordinary contacts. We charge every degree-three B or middle old, excluding only A; there are at least g-1-h_F of them.

## 4. Charges are disjoint across good faces

Let a degree-three charged old A lie in two different good faces F,G. Both designated boundary contact pairs of A consist of ordinary poles for their respective faces, and both faces give the unconditional exterior-sector prohibitions at these contacts. Since A has degree three, the face corners are two distinct unordered pairs among its three actual C darts, sharing one actual pole h. (A vertex of degree three cannot have the same two distinct darts bound two different faces on opposite sides; the third dart would have no place.) Write the F contact pair as (h,p), the G pair as (h,q). The third direct requirement relative to F is q.

Let B be the neighboring boundary old of A across h in F. This may be an unsuppressed old or the original suppressed degree-two old on an S side. Since h is ordinary in F, B has a direct h contact, and because both h,p are ordinary in F, their negative requirements are compatible with B's whole word by the arc descent. A,B are distinct disjoint words. If q-negative were also compatible with B's whole word, all requirements of A would be compatible with all requirements of B, and pair consistency would make them overlap. Thus B forces q-positive.

At h the neighbor B across F cannot be the neighbor of A across G: otherwise the same two actual old-contact darts would be consecutive on both sides in the reduced rotation, leaving no place for its distinct retained matching dart. B's actual contact at h therefore enters the exterior sector of G at that shared pole. The sector theorem for G's charged old A unconditionally forbids exactly such an old forcing q-positive. This contradiction shows no charged old lies in two different good faces.

## 5. Weight accounting

Write P for the total actual pure-C old corner count across the entire reduced graph, δ=r+D-P >=0 from the general pure degree-minus-two capacity. Let r_hi count old vertices of degree >=4; their degree excess is at least one each, so r_hi<=D. Split δ=δ_low+δ_hi as the sums of missing capacities over low/high old vertices. Every charged low old loses its one pure capacity, and the L_F are disjoint; hence sum |L_F|<=δ_low.

Every high corner of a long face is nonpure; the total number of all nonpure high corners is exactly sum_hi (d_i-P_i)=2r_hi+δ_hi, since the high old's universal pure capacity is d_i-2. Thus sum_good h_F<=2r_hi+δ_hi. The face inequalities above give sum_good w_F<=δ_low+2r_hi+δ_hi<=δ+2D.

If all long faces are good, use the exact universal face identity sum_F w_F=2m+3r+D-4t. Pure-C quadrangles contribute +2 per face, exactly their two old corners; type-one quadrangles zero and zero-old quadrangles -2, so their total <=P=r+D-δ. It follows that

    2m+3r+D-4t <= (r+D-δ)+(δ+2D),

    n=m+r <= 2t+D.

When D=0 this is exactly n<=2t. A stronger statement may be possible for positive D by charging some high corners themselves; it is not claimed here. Nor do we assume arbitrary reduced long faces meet the simple one-or-zero-M hypotheses. The theorem isolates the remaining global geometric difficulty from this large class of faces.
