# Slack-one smallest counterexample has at most nine roots; an additional height-four exclusion

## Scope and setup

Use the earlier minimal-counterexample results: at projection slack sigma=1, a smallest pair-consistent scalar counterexample has J=n−1, sum of the three heights n, all roles nonloop, at least two universal loops, and n≤10 (all three universal already imply n≤9). We eliminate n=10 in the exactly-two-universal case. The same mechanism supplies further height constraints for n=8,9, stated below. Pure total-order pair consistency suffices; no score arithmetic is used.

Rotate roles so role0 is nonuniversal, with the other two universal loops p (role1) and q (role2). Let f^- be the role0 minimum-output loop and f^+ its maximum-input loop, which are distinct. All genuine arcs of role0 paired with p,q count; these give the full central line. All role1 arcs paired with f^-,q count, and all role2 arcs paired with f^+,p count. Their union has g0+g1+g2−2 boxes. For a nonuniversal role1 arc g, the boxes with q and any role0 f satisfying f.out≤g.in count; likewise with role2 nonuniversal h and p whenever f.in≥h.out (the earlier direct universal-loop arguments). Let K sum the number of these direct extra boxes beyond the three extreme lines. Then K≤1.

If K=0, the outer thresholds are the same as the projection-tight distinct-extremes case: all role1 nonuniversal inputs below the second smallest role0 output, all role2 nonuniversal outputs above the second largest role0 input. The distinct-extremes three-chain payment from that theorem uses only these threshold bounds, not the absence of any other boxes; it gives Σg≥n+2, impossible here. Thus K=1. The unique extra box can involve nonuniversal role1 or role2. By reversing all three orders and interchanging stages a,c, equivalently new stage tuple (-c,-a,-d) in any numerical representation, the old role0 becomes new role0 with reversed ordinary direction, old role2 becomes new role1 and old role1 new role2. Each genuine critical arc maps to the swapped negated endpoints, as follows by reversing the ordinary chains and threshold rectangles. Counted boxes map lower and upper to the permuted negatives of the old upper and lower and exchange source/target witnesses. This is an ordinal involution preserving pair-consistency, J and heights. We may therefore take the extra to be in role1.

In this orientation only one role1 nonuniversal arc is compatible with two role0 arcs rather than just f^-, and those two are f^- and f2 (the second smallest-output arc). All other nonuniversal role1 arcs occur only with f^-,q. All nonuniversal role2 arcs occur only with f^+,p. There are no counted boxes with both outer arcs nonuniversal since the one unit of slack has been consumed. Put u2 equal to the second largest role0 critical input. Since all nonuniversal role2 outputs exceed u2, no two roots of a≤u2 can be ordinarily comparable in role2.

## 1. Maximum-chain endpoint sets

Let X be the set of all first roots of globally longest ordinary1 chains, and Y the set of all last roots of globally longest ordinary2 chains. The max-height preservation result supplies at least two distinct roots of each set in a smallest counterexample (two disjoint maxchains per role).

For every ordinary1 maxchain, choose arbitrary preceding and following arcs active at its first and last roots, respectively. By the full-height bucket theorem, their fixed pair admits all g1 role1 arcs. The preceding arc is role0, and the following role2 arc must be q, because any nonuniversal role2 arc paired with a nonuniversal role1 arc is forbidden. The role0 arc must be f^- or f2, the only central buckets admitting any nonuniversal role1 arc. If g1≥3, f2 admits only the universal and the exceptional role1 arc, so the full bucket can only use f^-. Since the preceding active arc choice was arbitrary, for every x∈X its active role0 arcs are contained in {f^-,f2}, and when g1≥3 the set is exactly {f^-}.

Similarly, since g2≥2, any full maximum-role2 bucket requires the nonuniversal role2 arcs, which exist only with role0 f^+ and universal role1 p. Consequently for every y∈Y its active role0 set is exactly {f^+}.

Two distinct X roots cannot be ordinarily comparable in role1: prepend the earlier root to a full chain starting at the later one. Two distinct Y roots cannot be ordinarily comparable in role2 by the analogous append argument.

## 2. Distinct second-output case f2≠f^+

Here every x∈X has an active role0 arc among f^-,f2, neither of which has the globally maximum input. Therefore a_x≤u2 and role2 comparability between any two X roots is excluded by the rank-prefix bound above. Together with their role1 incomparability, X is an ordinary0 chain.

For any pair in Y the common outer arcs f^+ and q are raw active at both roots. If such a pair were ordinarily comparable in role1, fix these common outer arcs; the corresponding rectangle containing the two-root ordinary1 chain admits at least two genuine role1 arcs, all giving counted boxes with the later root as source and earlier as target. To be explicit, if y→y' in role1, every role1 arc with input≥c_y, output≤d_y' overlaps the fixed predecessor f^+ (its output≤c_y) and successor q (its input≥d_y') and has lower corner bounded by y' and upper by y because the two outer arcs are active at both. However the f^+ bucket at fixed q admits only the universal role1 arc (the exceptional second bucket is f2≠f^+). This is impossible. Thus Y admits neither ordinary1 nor ordinary2 comparability, so it too is an ordinary0 chain.

For any x∈X,y∈Y, f^+ inactive at x and active at y gives c_x<c_f+≤c_y, because f^+'s input is globally largest. Choose an arc f among f^-,f2 active at x. Its output is strictly below c_f+, hence below c_y. It is inactive at y, so necessarily a_y>f.in≥a_x. Thus x→y in ordinary0. The concatenation of both entire chains is a genuine ordinary0 chain, proving g0≥|X|+|Y|≥4.

## 3. Coincident second-output case f2=f^+ and g1≥3

The stronger X activity statement gives active f^- only, so every x∈X has a_x≤f^-.in≤u2 and c_x<c_f+=second smallest critical output (f^+ inactive). The rectangle with output strictly below that second smallest value has ordinary0 rank one. The a≤u2 restriction has ordinary2 rank one. The X roots are also ordinarily incomparable in role1 as maximum-chain first roots. Therefore there cannot be two distinct roots in X. This violates the minimal-counterexample disjoint maxima condition and excludes this case whenever g1≥3.

## 4. The n=10 exclusion

The previous endpoint-slot and parity packet showed that an exactly-two-universal sigma-one smallest counterexample at n=10 has heights (4,3,3), with the two height-three roles forming the unique no-extra adjacent pair. The nonuniversal central role0 belongs to both pairs having universal third role; since the unique extra is oriented here into pair0→1, the no-extra pair is 2→0. Hence g0=g2=3 and g1=4, in both integer membership templates (pair counts 4,4,2 or 4,4,3). This uses the stronger slot-bound requirement on that pair, not just the unordered tuple of heights.

If f2≠f^+, Section 2 requires g0≥4, contradiction. If f2=f^+, Section 3 excludes it because g1≥3. Thus n=10 is impossible, completing n≤9 in all universal-role branches of a hypothetical smallest sigma-one counterexample.

More generally in this exactly-two-universal orientation, if g1≥3 then necessarily f2≠f^+ and g0≥4; if g1=2 with f2≠f^+, still g0≥4.

## 5. Additional n=8 subcase exclusion: f2≠f^+

For n=8, f2≠f^+ would require g0≥4. The sum of heights is eight, all heights≥2 and disjoint full role0 maxima give g0≤4. Thus g0=4 and g1=g2=2. Section 2 gives X,Y each of size exactly two; write x1→x2 and y1→y2 in ordinary0, with x2→y1. This is a full ordinary0 chain of length four.

Let f3 be the remaining fourth role0 arc, distinct from f^-,f2,f^+. Both Y roots are inactive under f^-,f2 and have c≥c_f+ greater than those two outputs. Therefore their input a scores exceed both f^-,f2 inputs. The ordinary0 rectangle a≥a_y1,c≤c_y2 contains the chain y1→y2, so it must count both remaining arcs f^+ and f3. In particular f3.in≥a_y1 and f3.out≤c_y2. Since f^+ alone is active at y1, f3.out>c_y1. Similarly the rectangle a≥a_x1,c≤c_x2 containing x1→x2 cannot count f^+ or f3 (outputs >c_x2), so it counts both f^- and f2. Hence f^-.in≥a_x1 and f2.out≤c_x2.

The root of the loop f^- must be x1. If its root z^- were distinct, then c_z^-<c_x1 and a_z^->a_x1 by its input bound, so it F0-dominates x1. It cannot ordinarily precede x1 in role1 because x1 starts a maximum role1 chain; hence x1→z^- is ordinary2. As g2=2, this pair is a maximum role2 chain and z^-∈Y, contradicting c_z^- minimum while every Y root has c≥c_f+>c_x2. Thus x1=z^-.

The root z^+ of f^+ must be y2. If distinct, it F0-dominates y2 (global max a and c_f+≤c_y1<c_y2). It cannot ordinarily follow y2 in role2 because y2 ends a full longest role2 chain. Thus z^+→y2 is ordinary1, a full length-two chain since g1=2; so z^+∈X. But f^+ is raw active at its own loop root and no X root is active under f^+, contradiction. Thus y2=z^+.

Since x2 follows the loop x1 in ordinary0, f^- is inactive at x2, so f2 is active there and its input≥a_x2. Its output root w2 satisfies a_w2≥f2.in≥a_x2>a_x1 and c_w2=f2.out>c_x1 (distinct critical output values, x1 global minimum c), so x1→w2 ordinary0. Moreover the rectangle a≥a_y1,c≤c_x2 admits no critical arc (f^-,f2 inputs too small and f3,f^+ outputs too large), hence contains no root. Since w2.c≤c_x2, it follows w2.a<a_y1, and w2→y1 ordinary0.

The output root w3 of f3 has a_w3≥f3.in≥a_y1 and c_w3=f3.out>c_y1, so strict a_w3>a_y1 by distinct stage scores. Also c_w3≤c_y2, with strictness because y2 is the output of the distinct loop f^+ (critical outputs unique); and a_w3<a_y2 by its global maximum input. Thus y1→w3→y2 ordinary0. In total x1,w2,y1,w3,y2 is an ordinary0 chain of length five, contradicting g0=4. This excludes the f2≠f^+ branch when n=8. The f2=f^+ case with g1=2 and other n=8 or n=9 cases remain open here.

## Replay

Run check.js. It derives genuine banks and exact J for actual/abstract pair-consistent stocks, checks the unique-extra direct-box condition for all eligible exactly-two-universal cases, orients the next-extra branch as above in the checked orientation, verifies actual maximum-chain starts/ends and activity restrictions, and the concatenated ordinary0 chain for distinct f2/f^+. No full robust all-role sample under the strict minimal-counterexample premises occurs in these bounded controls; the exclusions above are deterministic proofs and not empirical. The exact reflection argument handles the opposite extra orientation mathematically.
