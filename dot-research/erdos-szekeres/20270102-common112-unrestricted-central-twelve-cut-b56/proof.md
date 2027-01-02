# Unrestricted positive-family central twelve-point deletion; safe threshold b>=56

This corollary uses the now proved unrestricted approximate source offset via promoted reward exchange, and the earlier true depth-two endpoint promotion. It retains the ordinary common-(1,1,2) geometry and actual convex maximum b+2. It does not prove the original desired six-point deletion.

## 1. Reduce the full family to centrally relevant endpoints

Take the full genuine critical pair family (rank or polygon), all positive since b>=5. Every such source has Hin<=2 and every such terminal has Hout<=2 by the actual comparable-endpoint extension theorem. That theorem also proves exact genuine promotions for depth-two endpoints: an old source of Hin=2 can be replaced by an actual H-minimal ancestor at distance two, and an old terminal of Hout=2 by an actual H-maximal successor at distance two, preserving a genuine critical pair and every original longest H prefix by fixed actual prepended/appended H chains. Both promotions may be applied successively, since each intermediate pair is genuine. Therefore the set of resulting genuine pairs has all sources/terminals in their respective depth layers 0 or 1.

For sources of Hin=0 an antichain has size <=10: comparisons are LM, its ordinary cup has length <=2 because a final H edge exists, and its LM cap length <=3; ordinary cup-cap bound binomial(5,2). For sources of Hin=1, all these vertices have both H predecessor and successor, so both ordinary LM cup and cap length <=2 (reverse the LM cap after an H edge for the second direction); the bound is binomial(4,2)=6. Likewise terminals of Hout=0 have width <=10 and positive Hout=1 layer width <=6. Thus the number m of distinct selected promoted sources is <=16, and there are at most 16 distinct selected terminals. If no genuine pair exists the desired deletion is empty; ordinarily actual maxima provide some. A set restricted to central physical vertices Hin,Hout>=3 hits all original longest prefixes if it hits all the promoted longest prefixes: newly prepended vertices have Hin<2 and appended vertices have Hout<2, so they cannot account for the hit. Conversely a central cut hitting the full original family hits these genuine promoted pairs as well.

## 2. Slightly sharpen the bounded offset spread

For the relevant family the unrestricted theorem gives rational offsets with epsilon=1-1/m:

    s_v-s_u <= H(u,w)-H(v,w) + epsilon

for each selected genuine (u,w) and any selected v with weak H reach to w. The original actual prefix length h=H(u,w) is >=b-4 while H(v,w)<=b. Hence every difference-constraint arc weight is >=-4+epsilon=-3-1/m, not merely >=-4.

Choose shortest path potentials from a zero-weight super-source. Since there is no negative cycle, choose a shortest simple path to each source (remove nonnegative cycles); the number of non-super-source edges is <=m-1. The direct super-source edges are zero, so

    -(3+1/m)(m-1) = -3m+2+1/m <= s_u <= 0.

For m>=2, floor(s_u)>=-3m+2, and for m=1 all offsets can be zero. In all cases m<=16 gives floor(s_u)>=-46. This lowers the sufficient threshold from the coarse 4(m-1)+10<=70 to 56.

On any actual vertex reachable from a selected source define

    F(v)=max_{u in U:u<=_H v} (s_u+H(u,v)).

From the unrestricted theorem, on every vertex v of every actual longest prefix of a selected genuine pair (u,w),

    0 <= F(v)-s_u-H(u,v) <= epsilon <1.

Indeed any larger value appends its remaining actual longest H suffix to contradict the terminal constraint. Along real H comparisons between reachable vertices F increases by at least one.

## 3. A common central level and actual width <=12

Choose K0=3 and for each source u the integer H depth

    k_u=3-floor(s_u).

For all u, 3<=k_u<=49. If b>=56, every selected original longest prefix length h>=b-4>=52, so k_u<=h-3. Thus choose C to be the union, over all selected pairs, of their actual longest-prefix vertices v with H(u,v)=k_u. Each longest H path contains such a point because its prefix distances are its consecutive integer edge counts. They are all physical vertices with Hin>=3 and Hout>=3, so they meet the central condition of Section 1.

Let alpha_u be the fractional part of s_u. Each chosen v belongs to some source u with

    3+alpha_u <= F(v) <= 3+alpha_u+epsilon < 5.

Consequently C lies in the two integral F levels floor F=3,4. Each such level is an H-antichain of internal vertices because F increases by at least one for every H comparison. The true geometric internal-antichain upper bound is six, so |C|<=12. If two selected vertices are H-comparable, their F difference is <2 and no physical H point can lie strictly between; otherwise the two comparisons would force F difference >=2. Thus this is an actual order-convex cut and the earlier exact bipartite singleton/edge refinement applies unchanged. All true longest-prefix variants of all original pairs are hit, even with comparable source/terminal endpoints.

One can record the m-dependent sufficient threshold b>=3m+8 for m>=2, and b>=10 for m=1 by the same calculation, without claiming sharpness. The uniform b>=56 is unconditional under the stated model and already uses endpoint promotions; no large-stock finite search or common-layer stationarity assumption is made.

## 4. Real deletion reduces both original maxima

Let P'=P minus C. Its third angular rank cannot exceed b and convex maximum cannot exceed b+2 under deletion. Suppose a rank witness of size b survived. It is an actual original maximum directional path. By the rank decomposition it has a real H prefix length h' and actual shorter L and M credits. In the original stock the maximal H distance and both endpoint credits are at least these values, and their sum is at most b. Equality forces the surviving H prefix to be one of the original genuine rank-critical pair's actual LONGEST H prefixes. This contradicts that C hits every such prefix.

Similarly a surviving actual convex polygon of cardinality b+2 has the original angular decomposition into H upper prefix, LM descending upper tail, and ordinary lower cup to a common endpoint. These original actual H distance and Q reward maxima are at least the surviving achieved quantities, and the total is at most b+2. Equality forces its H prefix to be an original genuine polygon-critical pair's longest prefix, again hit by C. Thus the actual new rank is <=b-1 and actual convex maximum <=b+1, while the other directional bounds do not increase.

The result is a uniform unrestricted at-most-twelve **central physical deletion** for all b>=56 in this common-(1,1,2) model, using previous certified two-pair finite ingredients only via the new general offset theorem. It does not prove the desired at-most-six deletion, W(b)=6b-5, or any unrestricted ES formula. The previous physical asymmetric ladder still obstructs the strategy of cutting each individual lane independently at one central level. A better geometric packing/refinement of the two F layers remains necessary.
