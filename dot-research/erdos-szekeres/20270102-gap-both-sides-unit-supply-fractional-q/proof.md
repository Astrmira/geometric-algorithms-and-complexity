# Full fractional Q budget when both sides of the gap have one common supplying-role height at most one

Fix a real zero-sum rank stock A and a d gap h with low and high subsets L,R. Suppose H_2(L)<=1 and H_2(R)<=1 (empty subsets have height0). Then the actual fractional K-bucket usage optimum is <=Q(A,h), with no bound on ordinary0 height and no requirement of having no coherent rainbows. The symmetric statement holds if both H_1(L)<=1 and H_1(R)<=1. By the realization theorem this also applies to the corresponding abstract no-coherent ranks.

## 1. Exact minimization may use a unit marker role2 height

Write p=H_1(L), g_R=H_1(R), q=H_2(R)<=1. Since any ordinary2 chain in A crosses the d-separated split at most once, its length is at most H_2(L)+H_2(R)<=2. Use the earlier exact pair-body formula of a shifted join with a full u×v marker tile. The following shape discussion uses all actual integer ordinal pair cells; it is not a rounding.

If L is nonempty, every d cut through the low d range (at an actual low d value, or below the last low value where the suffix is nonempty) has H_L(t)=1. In the joined rank function its H height is max(H_A(t),v+H_L(t))=v+1 because H_A(t)<=2 and v>=1. The G height is G_L(t), ranging up to p, and reaches p at the last low d value, at which H_L=1 still holds. Hence the union of all low rectangles is exactly [p]×[v+1]. If L is empty take this as empty. At high cuts H_R(t) is at most1; the accumulated high rectangle union is [s]×[1] when R nonempty, where
   s=max(H_1(A), u+g_R).
The maximum is reached at the last high d value while H_R=1. When R is empty this high part is empty (set s=0). In the B range the exact outside part is the same as that of [max(p,u)]×[max(q,v)], whose height is v; since q<=1<=v, it contributes no outside cells beyond the low rectangle and the tile. Thus the full outside-tile cardinality can be written
   Q_{u,v}(A,h) = p + max(p−u,0) v + max(s−max(p,u),0)
for fixed u>=1, v>=1 (with p=0 if L empty, s=0 if R empty). To verify the count, the low rectangle contributes the p cells of its extra top row plus v cells for each low row i>u. The high rectangle has only column1, so its incremental outside cells are just the rows beyond both u and p. The gap padding is already included. This also handles the extreme empty-side cases.

The expression is nondecreasing in v at fixed u. Consequently the minimum Q(A,h) over u,v>=1 is obtained with v=1. The same argument with roles reversed and low/high exchanged yields the symmetric unit-u statement when both side role1 heights are at most one.

## 2. Tight-marker reduction to the true ordinary-height-two theorem for all clip levels

Fix any positive integer m and u>=1. Insert the previous tight full u×1 marker B (macro d-word one decreasing block of length u; m ordinary0 microchains) into the prescribed d gap of A, with all B a above A and all B c below A. This is physically realizable with strict zero-sum rank inequalities, as proved in the tight-marker packet. It has K(B)=|B|=mu, g0(B)=m, and its role2 height is 1.

Any role2 chain in the joined P is either entirely A, entirely B, or crosses from A into B (a_A<a_B). In the crossing case it can use only the low A part because all high A d values exceed B's d interval. Hence its length is at most H_2(L)+1<=2. The internal A height is <=2, and B height1. Thus P has ordinary role2 height at most two, regardless of m and the ordinary0 heights. The complete previously proved genuine V height<=2 theorem gives K(P)>=V(P)>=|P|=|A|+K(B). By the exact tight marker identity,
   C_m(A)+m Q_{u,1}(A,h) = K(P)−K(B) >= |A|.
Choose the u minimizing Q_{u,1}, justified in §1, to obtain the clipped criterion with Q(A,h) for every integer m>=1.

Finally positive ordinary0 microchain expansions of A preserve the side partition (no cluster split across the gap) and preserve both side role2 heights, since no role2 chain uses two roots from one such cluster and macro order comparisons hold exactly. They also remain actual zero-sum realizable. Thus apply the just-proved unit criterion to the weighted clones, use the exact bank and Q invariance of the fractional-dual packet, divide rational denominators, and continuously extend to all nonnegative real weights. The dual bound for all weights gives a fractional cover of total expected used buckets <=Q(A,h). This fully proves the fractional budget and is not the earlier fixed ordinary0-height-two unit-only statement. The symmetric argument using u=1, and ordinary1 chain crossing from B to the high A side, proves the other alternative.

No blanket Q budget for sides with heights greater than one is asserted. This theorem covers several of the possible Q=4 plateau extensions of the earlier four-root middle obstruction.
