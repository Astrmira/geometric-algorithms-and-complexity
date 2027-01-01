# Third genuine five-root one-way prime: dual nested base and dominating two-shear map

**Status: proved** for true five-root class 00001001121122221220, the third and last actual five-root class with no nontrivial proper one-way module. Arbitrary finite integer downward children admit a coordinatewise-dominating injection of their tagged positive count sets into the exact parent, with an explicit measure-preserving counterpart for continuous compact anti-blocking bodies. Thus all three genuine five-root one-way-prime classes now have direct joint dominance theorems. This does not resolve all five-root two-way primes, since the other 64 have one-way modules that need not be true two-way contraction modules.

## 1. Actual matrix and base maps

Use children U,B,C,E,V in order 0..4, with exact directed matrix
    —  0  0  0  0
    1  —  0  1  0
    1  2  —  1  1
    1  2  2  —  0
    2  2  2  2  — .
The actual normalized integer tropical witness is
  U=(6,6,0), B=(7,0,0), C=(10,1,0), E=(11,5,0), V=(15,7,0).
This is canonical type 00001001121122221220 in the independent true rank classification.

For any nonnegative downward child or aggregate count body L write F_{L,r←s}(t) for the maximum coordinate r at coordinate s=t if t is nonnegative and in its s-axis extent, zero otherwise as a numerical convention. An attained in-range maximum has its corresponding two-coordinate face vector in L by downward closure. Empty children can be replaced by the origin. For real compact downward sets these maxima are measurable nonincreasing functions.

Construct four nested base maps for U,B,C,E without V. These submacro modules do not extend to two-way modules of the full macro.

Let G be the exact two-child count region of B,C. B sees C in role0 and C sees B in role2. Keep B fixed, and translate C along role1 by F_{B,1←2}(c) at its unchanged coordinate2=c. If c is in B's extent, combine C's original vector with coordinate2 removed and B's face vector with coordinate2=c and coordinate1 its maximum, coordinate0 zero; the pair restrictions exactly allow this. Otherwise no shift and C remains fixed. The mapped C points are disjoint from B because at their preserved c their role1 exceeds B's maximum there, or c exceeds B's extent. Both maps dominate input and preserve 0,2.

Let H be the full exact count region of B,C,E. G sees E uniformly in role1, E sees G uniformly in role2. Keep the two G images unchanged. Map E by shifting role0 by F_{G,0←2}(c), keeping 1,2. The witness combines E's original vector reset at coordinate2 and the feasible G face vector with coordinate1 zero, coordinate2=c, and coordinate0 at its maximum. Every actual internal G vector therefore has coordinate1 zero and respects its additional uniform external restriction. If c is out of range E remains fixed. E's image exceeds G's maximal role0 at c or has c beyond G's extent, so misses both previous images.

Finally all B,C,E see U in role1 and U sees all in role0. Keep H images unchanged and shift U along coordinate2 by F_{H,2←0}(a) at its preserved original coordinate0=a, or keep if a out of range. U contributes originally allowed 1,2 and H's face vector has coordinate1 zero, coordinate0=a and maximal 2. The same uniform-module witness works. The shifted U image misses H because it exceeds H's maximal coordinate2 at a or a exceeds its extent.

These four actual base images are disjoint and dominating. The key coordinate invariants are: B fixed; C preserves 0,2; E preserves 1,2; U preserves 0,1 and increases 2 by exactly F_{H,2←0}(coordinate0). This is a different nested pair orientation from the preceding five-root prime.

## 2. Extra V two-shear map with actual faces

V views everyone in role2. U,B,E view V in role0, whereas C sees V in role1. For a positive V input x=(a,b,c), define
   d=F_{C,0←2}(c), q_0=a+d,
   h=F_{H,2←0}(q_0), z=c−h,
   e_B=F_{B,1←2}(c), e_E=F_{E,1←2}(c),
   e_U=F_{U,1←2}(z) if z>0, else 0,
   e=max(e_B,e_E,e_U).
Set q=(q_0,b+e,c). The mapping dominates input and is injective: recover c, then d and a=q_0−d, then h,z and e from q_0,c, then b=q_1−e. Choose ties in the order B, E, U. We exhibit a precise selected-child face sum for every output.

If e=0,d=0, keep V original. If e=0,d>0, choose V,C: V contributes (a,b,0), C contributes (d,0,c) at its attained fiber maximum, allowed as C sees V in role1. The summed q is exact.

If e>0 attained by B, choose V,B,C:
   V=(a,b,0), B=(0,e,c), C=(d,0,0).
B views both C and V in role0; C views B in role2 and V in role1, leaving pure0. Both original child vectors are valid reductions from their attained maxima, including d=0. The sum is q.

If e>0 attained by E and d=0, choose V,E with E=(0,e,c) and V=(a,b,0), respecting E's forbidden role0. If e attained by E and d>0, choose V,E,C:
   V=(a,b,0), E=(0,e,0), C=(d,0,c).
E views V in role0 and C in role2, leaving pure1; C views both V and E in role1, allowing its attained d,c face vector. Again the sum is exactly q.

If e>0 attained by U in the remaining branch, z=c−h>0 and U's (0,e,z) is attained. Choose V=(a,b,0), U=(0,e,z), respecting their source-class faces. To complete q we need (d,0,h) from B,C,E while respecting U,V.
- If d>0, choose C: its original (d,0,c) face maximum is known, h<c, and C views U,V both in role1. Thus (d,0,h) is feasible.
- If d=0, choose a child in B,C,E with enough pure role2 extent to supply h. Such a child exists because among these three base children no unordered pair omits role2 (in each pair some direction forbids role2). Therefore at most one child has positive role2 in any actual H witness; h, which is a maximum in an actual H slice if positive, cannot exceed the largest original role2 extent. Each B,C,E allows role2 when selected with U,V: B and E view U in role1 and V in role0; C views both U,V in role1. Use a pure role2 vector of magnitude h from such a child, or omit it if h=0.
The summed contribution exactly equals (q_0,b+e,z+h)=q. This case uses the actual H capacity solely to bound a pure-axis supplier, not to claim its full witness survives the additional V restrictions.

## 3. Disjointness and continuous domination

If q coincides with a C-image, that image has preserved its original 0,2, and at its coordinate2=c its coordinate0 is at most d=F_{C,0←2}(c) (or no original point exists at that c). But q_0=a+d>d.

If q coincides with a B-image, B was fixed and so at c its role1 is at most e_B. If it coincides with an E-image, that base map preserved original1,2, so its role1 is at most e_E at c. Both are excluded by q_1=b+e>e_B,e_E.

If q coincides with a U-image, U preserved original0,1 and increased 2 by exactly h=F_{H,2←0}(q_0) under the same out-of-range convention. Its original coordinate2 would then be the positive z=c−h. Its original role1 must be at most e_U=F_{U,1←2}(z), again excluded by q_1=b+e>e_U. If z is nonpositive or outside U's extent the collision is impossible already.

Thus the fifth image is disjoint from all four base images, and the whole tagged map is injective, dominating, and actual-count feasible. Consequently actual positive-count and all nonnegative coordinatewise-monotone weight inequalities hold.

The real version uses the identical maps on positive coordinates of compact anti-blocking convex children: all relevant G,H exact face-union bodies remain compact downward, fiber functions measurable and attained, and every mapping step is a translation along one coordinate depending on unchanged coordinates (or a composition of such steps). For V first translate role0 by d(c), then role1 by e(q_0,c). Each is invertible on its image and preserves volume by Fubini. The same face witnesses and strict disjointness comparisons work pointwise, and null coordinate boundaries do not affect volume. All intermediate sets are exact downward unions rather than implicitly convexified bodies.

## 4. Controls and remaining scope

Run node check.js and compare control.json. It verifies the actual integer tropical matrix, independently computes exact G,H and the full five-child parent count regions, enumerates 4,000 arbitrary integer downset families (1,408 degenerate), and checks every mapped tagged count for actual membership, domination, and disjointness. For all extra points it validates the explicit selected-child original face vectors, all forbidden zero coordinates, and their resulting sum. There are 2,877,759 mapped points (2,312,547 base, 565,212 extra), 565,212 exact extra witnesses, including 22,492 no-e cases, 288,716 via B, 220,884 via E, 33,120 via U and 16,266 pure-maximum suppliers. A nonseparable monotone weight (sum of coordinates cubed) passes in all 4,000 families.

Together with the preceding two dedicated five-root constructions, this establishes joint arbitrary-child count and dominance closure for all three **one-way** prime classes in the exact five-root classification. It does not establish all five-root macros: among the 67 true five-root all-three-role two-way primes, the remaining 64 admit one-way modules but need not admit any two-way uniform module. Their count/volume proof is a separate challenge, and the unrestricted ES conjecture remains open.
