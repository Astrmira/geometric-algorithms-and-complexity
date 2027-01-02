# Width-tight single-role height-one stocks and safe-gap budgets of rainbow-free stocks

## 1. Ordinary height one in any role implies width-tight actual usage in every missing role

Fix missing role 0, with actual K palette of E_1×E_2 compatible pairs and eligibility rectangles. If ordinary0 height is one, the entire stock is one F0 chain. The previous F0-chain budget theorem or the direct pair-code plus chain eligibility construction supplies n distinct compatible colors, and width requires n. (The true K-cover proof for an F0-chain is the earlier F-series ordinary-chain full cover, whose singleton ordinary blocks are this case.)

If ordinary1 height is one, then c and d are exactly oppositely ordered. The role1 true bank has a single arc, the loop at the c-max/d-min root, since every nonempty ordinary1 rectangle has rank one precisely when it contains that F1 extreme. Every role2 arc is compatible with this G arc (its input d>=the global minimum d), and the c upper threshold is universally valid. Thus the eligible colors at x are exactly the H arcs with output A_h<=a_x, an initial prefix of the H bank ordered by ascending A_h. The count equals H_2(−infinity,a_x).

For this stock the F0 order is exactly ordinary2 in its forward orientation: a increasing and c decreasing imply d increasing, and ordinary2 implies c decreasing because no pair is unanimous. Let k_x be the ending height in F0. The ordinary2 rank H_2(−infinity,a_x) is at least k_x. Assign x the kth color of the ascending-A_h order. Every such color belongs to its prefix list, and comparable F0 roots have strictly increasing ending heights, so each color class is an ordinary0 chain. At most height(F0) colors are used, and at least this many are required by a longest F0 chain. This is a literal width-tight K-cover.

If ordinary2 height is one, then d decreases along increasing a and F0 equals ordinary1 with reversed orientation. The H bank is the single genuine loop at d-max/a-min and is compatible with all G arcs; a lower threshold is universal. Eligible colors form a prefix of G arcs ordered by decreasing input C_g, of length H_1(c_x,+infinity). An F0 ending chain, reversed, is an ordinary1 increasing chain starting at x and lies entirely in c>=c_x, so rank at least its ending height. Again assign the kth color at each F0 ending rank. These proofs and cyclic rotation deal with every missing role.

Since Q always at least the F0 height, each such stock has an integer and hence fractional Q-budget in every d gap. This is not a claim that all rainbow-free stocks are width-tight (previous physical and ordinal examples disprove that).

## 2. Rainbow-free A and a safe internal d gap

Suppose A is rainbow-free (no ordinary rainbow triple of either chirality). Call a gap h in its d order *safe* when no ordinary0-comparable pair has d values on opposite sides of the gap. Extremal gaps are automatically safe. Let B be any of the tight markers of the previous packet, with arbitrary m,u,v positive. The shifted stock A+B remains rainbow-free.

Indeed an ordinary rainbow within A or B is impossible (B is a cloned F0 chain and is rainbow-free). Any root x of A has the same cross color with every B root, because all A a below B, all A c above B, and x lies wholly above or below B's d interval. Thus triangles with one A root and two B roots cannot be rainbow. For two A roots and one B root, the two cross colors are the two distinct colors 1,2 only when the A d values straddle the gap; their third edge would have to be ordinary0 for a rainbow. The safety hypothesis excludes precisely that. This proof uses no assumptions on gap geometry beyond exact ranks.

The previously established complete rainbow-free actual J>=n theorem therefore gives K(A+B)>=J(A+B)>=|A|+|B| after a genuine zero-sum realization. (All rainbow-free stocks belong to the no-coherent class, whose actual realization was just proved.) Tight equality K(B)=|B| and the exact clipped-pressure decomposition give
   C_m(A)+m Q_{u,v}(A,h)>=|A|
for every positive m,u,v, hence the unit gap budget after minimizing. Moreover ordinary0 microchain cloning preserves rainbow-freeness and safety: any cross-macro edge has its original color, and no cluster is split by the designated gap. Weighted microchain dual equivalence at the same safe gap now yields the full fractional expected-occupancy budget <=Q(A,h). This includes arbitrary nonnegative real weights and does not assert an integral budget from the fractional one.

Thus all safe-gap shifted merges from rainbow-free first components satisfy the one-sided count inequality (and, given fractional covers, the Hall composition). The unsafe gaps create exactly the possible opposite-chirality cross rainbows and are not addressed by this argument. Both results rely on earlier exact palette-count and tight-marker tools, not a new assertion of the general no-coherent count.
