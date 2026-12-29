# Every joining-bridge face has at least two matching darts; universal 17/7 clique coefficient

## Statement

In any actual normalized plane polar old clique, maintain the connected reduced graph Q with auxiliary joining bridges between hidden poles, choosing actual comparators as bridges when available and otherwise adding free arcs. Every face whose boundary contains an auxiliary joining-bridge dart contains at least two actual matching (M) darts, counted as occurrences. More precisely:

**Ungated bridge lobe lemma.** Let B be one of the auxiliary joining bridges incident twice to face F. Cutting at its two occurrences splits the facial walk into two closed lobes, each lying on one connected component of Q−B. Suppose one lobe contains no matching dart and no other auxiliary joining-bridge dart. Then every actual old label lies in that same component of Q−B.

This is a local topological obstruction including nonsimple face walks and arbitrary comparator wires. Consequently, the universal signed planar clique coefficient sharpens to

    c(t)<=max{2t,floor((17t−12)/7)}.

A normalized violating realization admits the stronger parameter inequality

    7n<=17t−12−3D−4b−3L_bad,

where D is the remaining old degree excess, b the number of joining bridges, and L_bad the number of bad long faces. This improves the prior 27/11 general bound; no connectedness hypothesis on the reduced stock remains. It does not close the universal 2t conjecture.

## 1. Cross-component original wires are in the one bridge face

The actual auxiliary bridge B has distinct hidden attachment poles p,q. Since B is a bridge of connected embedded Q, Q−B has exactly two connected components Q_L,Q_R. Its two darts occur in the same face F; the two closed subwalks after deleting these darts use only vertices/edges of Q_L and Q_R respectively. In particular each face other than F has its entire facial walk in one component: crossing from one component to the other along its walk would require a B dart. Every original matching and true old-contact edge (after expanding S paths again) lies in a single component.

For any actual comparator between hidden vertices on opposite components, if its arc is not the auxiliary B arc itself, its open arc lies in one open face of Q. Since it has endpoints on both components, that face has boundary vertices on both components and must be F. This uses the connected Q facial-walk property and does not assume F or its lobes simple. If B was chosen as a physical comparator, that exact edge may be used by actual paths exterior to the open F; if it was a free auxiliary arc, no actual comparator occupies that arc. All original comparators not occupying B have their interiors disjoint from reduced edges (including the chosen bridges), by construction.

It follows that an actual hidden-only signed route entirely exterior to the open F can pass between the components only by traversing the physical comparator occupying B, if any.

## 2. Ungated leaf lobe: no full-bank incompatibilities from its ordinary poles

Assume the left lobe of F contains no M dart or other auxiliary bridge dart. In its expanded facial occurrence interval the only gate occurrences are its two end occurrences of the common attachment pole p. Every intermediate hidden occurrence is ordinary, incident at its chosen turn to two distinct actual old contact darts. The interval is nonempty, since an immediate reversal at p of B would make p degree one, impossible with its retained original matching edge. Its first actual non-B boundary dart goes to an old (after expanding S), since it has no other matching or auxiliary dart. Thus there is an actual boundary old A directly requiring p-negative.

Take an ordinary hidden occurrence h in this left lobe. The occurrence gate-arc descent theorem implies that any exterior incompatibility E(h,z) to a hidden occurrence z in the same lobe, including either p end occurrence, is impossible: there is an open gate-free occurrence arc within that interval. Likewise exterior T(h,A') to any boundary old occurrence A' in the same lobe is forbidden. This holds if actual pole labels repeat; a self-incompatibility is impossible from individual sign feasibility.

No exterior E/T from h to a boundary target in the right lobe can exist either. Its signed hidden path would need to pass from Q_L to Q_R via the physical comparator B, by Section 1; for a target old this applies to its last hidden requirement because the appended old contact stays on its own side. Immediately before this first passage the route reaches p-positive via its retained matching edge. Its exterior prefix is an actual E(h,p), already forbidden by the gate-free occurrence arc in the left lobe. If h is the same actual pole p in an intermediate ordinary occurrence, this prefix would be an impossible self-incompatibility. If B is a free arc, passage is impossible directly.

Hence there is no exterior E(h,z) to any actual hidden boundary pole z of F and no exterior T(h,A') to any boundary old. Any proposed full-bank negative incompatibility F(h,z) or full-word incompatibility K(h,A') would be either wholly exterior (excluded) or would have a first interior comparator. The prefix of such a route before its first interior comparator is an exterior E from h to that comparator's starting boundary pole (the preceding signed matching step arrives there positive). Again excluded. Therefore every ordinary occurrence h in the left lobe is negative-compatible with every boundary negative and every whole boundary old word in the full bank.

In particular A has a feasible witness simultaneously satisfying all negatives of actual hidden poles occurring in the left lobe. Its own word requires p-negative, and every other distinct hidden pole in the lobe has an ordinary occurrence. All these ordinary negatives are pairwise compatible and each is whole-word-compatible with A; the pair-consistency / majority property supplies the simultaneous witness. No assumptions about sign values outside the face are imposed.

## 3. Side splice and the two-M consequence

Suppose an actual old C lay in Q_R. Take one full-bank witness of C and the above full-bank witness of A. Form the paid assignment coordinatewise using the A witness on Q_L and C witness on Q_R. Every actual matched pair is wholly in one component, since its retained matching edge is not B. Every original old contact and every internal comparator on each side is satisfied as in its witness. Every cross-component comparator has its left endpoint on the left lobe boundary (or is B itself): by Section 1 it lies in F or occupies B, and the facial occurrences in Q_L are exactly the left lobe plus attachment p. All these left endpoint poles are negative in the A-side witness. A comparator requires at least one endpoint negative, so every cross comparator is satisfied regardless of its other endpoint value. Both distinct old words A,C would be witnessed by this combined state. Contradiction.

This proves the ungated bridge lobe lemma.

Suppose now F contains k>=1 auxiliary bridges but at most one actual M dart. These k bridges are graph-theoretic bridges of Q. Contract each connected component of the graph obtained by deleting all k of them. The quotient is a tree on k+1 vertices: contracting connected components preserves connectedness, and each of the deleted edges remains a bridge (otherwise it had a path avoiding it already in Q). There are at least two leaves. Each leaf gives one of the closed face lobes cut off by its unique F joining bridge; it contains no other F joining bridge, and since all joining-bridge darts of the face were deleted, it contains no auxiliary joining-bridge dart at all. The lobes for distinct leaves have disjoint face-dart intervals and reside in disjoint Q vertex components (for k=1 these are simply the two original B lobes).

At most one leaf lobe contains a matching dart, so at least one leaf lobe has no M or auxiliary dart. It supplies an actual old A as above. Any other leaf lobe also contains an actual old: the lobe must have positive length (its attachment hidden pole has the retained matching edge, prohibiting immediate reversal of its joining bridge). If it had no actual old, then it would have no C or S side, and since it has no other joining bridge its entire positive-length closed walk would consist of M sides only. The stock has at most one M dart in all of F, and one loopless matching edge cannot form a closed walk of length one. Contradiction. Thus an actual old C lies in another leaf component, on the opposite component of Q−B from the first leaf. Apply the ungated bridge lobe lemma to exclude F.

Therefore every face with a joining bridge contains at least two M darts. This proof includes dangling isolated matching pairs (their contribution is two M darts, and hence they were not silently excluded) and auxiliary bridges coinciding with an original comparator. It does not claim that an arbitrary non-joining matching bridge shares the analogous property.

## 4. Universal asymptotic consequence

Use the same safe paid-pair normalization and exact Euler/weight/eligible-corner accounting as b5-general-twenty-seven-elevenths-proof. In a normalized hypothetical violation of the piecewise bound let n=m+r, D>=0, X=(1/2)sum(ell−4), b auxiliary joining bridges, P actual pure-C quadrangle corner count, delta=r+D−P. The exact relations are

    n=3t−4−D−X−b,
    2n−4t = W_good+W_bad−delta−2c_0 <= W_bad.

The second inequality is the irredundant eligible-corner capacity W_good<=delta. Each good long face has no joining bridge and at most one M dart; all other long faces are bad. By the theorem above every bad long face has M>=2, including those with joining bridges. Every joining-bridge face is long: cutting a bridge yields two nonempty closed source lobes of length at least two (retained matching edges ensure its attachments have other edges), so the whole face has length>=6. Let k be the number of joining bridge pairs of darts on a bad face, and ell,O,M,S its occurrence counts as before. The cyclic no-three-S bound is S<=2(O+M+2k). Therefore

    4w−3(ell−4) = S−2O−11M−6k+12
                 <= 12−9M−2k
                 <= −6−2k.

Summing the new strict face bounds, with L_bad the number of bad long faces and sum k=b, yields

    2n−4t <= W_bad <= (3/2)X−(3/2)L_bad−b/2.

Euler now gives

    7n <= 17t−12−3D−4b−3L_bad.

In particular a normalized violating stock cannot exceed floor((17t−12)/7). The candidate bound max{2t,floor((17t−12)/7)} has unit integer increments at least two, so any first violation survives the safe deleted-pair reductions (at most two old labels per deleted paid pair), the singleton/zero-bank base cases are trivial, and normalization preserves the hypothetical violation. This proves the universal piecewise bound for original plane stocks.

The newly sharpened estimate is strict beyond the leading coefficient whenever a positive gap n>2t requires at least one bad long face. The remaining barrier is genuinely multi-M facial interactions rather than the disconnected reduced stock itself.
