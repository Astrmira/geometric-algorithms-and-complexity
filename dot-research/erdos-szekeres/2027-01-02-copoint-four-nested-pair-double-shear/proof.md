# The last four-root three-color prime: nested pair base and double-shear dominating injection

**Status: proved** for the genuine macro type 000100121222, the last of the five actual all-three-role four-root two-way primes. For arbitrary finite integer downward child sets we obtain an actual coordinatewise-dominating injection of their tagged positive counts into the parent count set; for continuous compact anti-blocking convex bodies the map is explicitly measurable and measure-preserving on the positive interiors. All nonnegative coordinatewise monotone weights therefore satisfy superadditivity at this class.

## 1. Actual class and nested pair base map

Label the macro children U,B,A,V in order 0,1,2,3. Their directed class matrix is
    —  0  0  0
    1  —  0  1
    2  2  —  1
    2  2  2  — .
This is exactly realized by integer normalized tropical roots
  U=(1,1,0), B=(2,0,0), A=(5,2,0), V=(6,5,0),
and is the canonical class 000100121222 in the independent complete classification.

Place arbitrary finite nonnegative downward sets D_U,D_B,D_A,D_V at them, containing zero (discard empty sets or replace by the zero singleton; positive parent counts are unchanged). For a child or union count body L write
  F_{L,r←s}(t)=max{x_r:x∈L,x_s=t}
when 0≤t≤its coordinate s extent, and zero otherwise as a numerical convention. A nonzero value is always attained within range. The corresponding vector on the (r,s) plane lies in L by downward closure. These functions are monotone nonincreasing and measurable in the continuous version.

First form the exact two-child count region G from U,B alone. U sees B in class0, B sees U in class1. The following two maps are feasible and mutually disjoint in G. Keep all positive B points fixed. For a positive U point (a,b,c), increase coordinate2 by F_{B,2←0}(a), keeping 0,1 unchanged. When a is within B's coordinate0 extent, the image is the sum of U's face vector (0,b,c) and B's face vector (a,0,F_{B,2←0}(a)); otherwise the formula shifts by zero and retains the original U point. There is no collision with B: either a exceeds B's coordinate0 extent, or the moved coordinate2 is strictly larger than B's maximal coordinate2 at that fixed a. The U map is injective because its shift is determined by the unchanged coordinate0; both maps dominate their input. This is the direct two-child face-sum translation argument.

Now combine G with A. Both U,B see A in class0, and A sees them both in class2, so this is an exact uniform two-way interaction between the whole G module and A within the submacro U,B,A. Keep the two prior image sets unchanged. For a positive A point (a,b,c), increase coordinate1 by F_{G,1←2}(c), preserving 0,2. If c lies within the G coordinate2 extent, take A's face vector (a,b,0) and the feasible positive/nonnegative G face vector (0,F_{G,1←2}(c),c); every selected U or B child realizing this G vector has coordinate0 zero because the sum consists of nonnegative contributions, and so all satisfy their additional forbidden class from A. The center A has coordinate2 zero and meets its reciprocal restriction. Otherwise retain the A point. The out-of-range convention gives the same formula. The A image misses all prior G images because it exceeds G's coordinate2 extent or has coordinate1 strictly above G's maximum at that c. This is a globally injective, dominating map for the three base children.

Important exact features of these base maps: B preserves all coordinates; A preserves 0,2; U preserves 0,1 and changes 2 by exactly F_{B,2←0}(coordinate0). These features permit the fourth map even though the full four-child interaction does not factor through G.

## 2. Extra V map: two sequential shears

For a positive V input (a,b,c), put
  u = F_{B,0←2}(c), v = F_{A,0←2}(c),
  d = max(u,v), q_0 = a+d,
  t = F_{B,2←0}(q_0),
  z = c−t,
  e = F_{U,1←2}(z) if z>0, else 0.
Define the image q=(q_0,b+e,c). It dominates the input and is injective: recover c, d, then a=q_0−d; then t,z,e from q_0,c, and finally b=q_1−e. All numerical out-of-range maxima are zero, so no negative shifts occur.

We establish exact membership in the full actual parent by the following cases.

If e=0,d=0, keep V's original vector. If e=0,d>0 and d=u, choose V,B: V sees B in role2 and contributes (a,b,0); B sees V in role1 and contributes (d,0,c), whose face witness was attained by the definition of u. If e=0,d>0 and d=v, choose V,A in the same fashion: A sees V in role1 and its (d,0,c) is attained. In both cases the sum is exactly q. Ties may use B.

If e>0 and u≥v (including d=0), choose V,U,B:
   V = (a,b,0),  U = (0,e,z),  B = (d,0,t).
V sees all in role2. U sees V and B in role0 only. B sees V and U in role1 only. Thus the listed faces all meet the exact external restrictions. Positive e means z>0 in range and the U vector is attained. For B, if t>0 then it was attained at coordinate0=q_0≥d, so (d,0,t) belongs to D_B by downward closure. If t=0, d=u is either zero or attained in a B fiber at coordinate2=c, so its pure axis0 vector d is still feasible. Their sum is q since t+z=c.

If e>0 and v>u, select all four:
   V = (a,b,0), U = (0,e,z), B = (0,0,t), A = (d,0,0).
V still sees only role2 and U only role0. B now sees roles0 (from A) and1 (from U,V), so its pure role2 vector is allowed. A sees roles2 (from U,B) and1 (from V), so its pure role0 vector is allowed. The U face witness is attained by e; B's pure axis2 value t is a reduction of its attaining fiber vector if t>0 and otherwise the origin; d=v is an attained A projection and gives its pure-axis0 value. Their sum is again q. This case requires simultaneous four-child accounting, not just an additive combination of full subparent volumes.

The cases exhaust every input, including zero fiber maxima and all boundary equalities. No positive out-of-range maximum is used as a witness.

## 3. Disjointness from the base images

If q collided with a B image, B was fixed, so at coordinate2=c its coordinate0 could not exceed F_{B,0←2}(c)=u, and c must lie within its extent. But q_0=a+d>u because a>0. The same argument applies to A images: their base map preserves 0,2, so their coordinate0 at c is at most v, whereas q_0>d≥v.

If q collided with a U image, recall U's base map preserves coordinates0,1 and shifts coordinate2 by exactly F_{B,2←0}(q_0)=t under the same out-of-range convention. Its original coordinate2 at the collision must be z=c−t>0. Its coordinate1 would therefore be at most F_{U,1←2}(z)=e. But q_1=b+e>e, contradiction.

Thus the V image is disjoint from each of the three prior child images. All four maps are injective, feasible in the full parent and coordinatewise dominate their tagged input. Summing their images gives the desired positive-count superadditivity, as well as every nonnegative monotone weight inequality. No binary partition of the full macro was presumed to preserve arbitrary-child counts.

## 4. Continuous form and exact controls

All maps just used are fiber translations. The U map translates coordinate2 by a function of unchanged coordinate0; the A map translates coordinate1 by a function of unchanged coordinate2. The V map composes two such triangular shears, first coordinate0 by d(c), then coordinate1 by e(q_0,c), with coordinate2 unchanged. For real compact anti-blocking bodies all maxima are attained and measurable, G is itself compact and downward (finite union of face sums), and each map preserves measure by Fubini. The proof of exact feasibility and every disjointness comparison is unchanged on strictly positive coordinates. Coordinate-plane boundaries are null for volume; lower-dimensional/zero-width cases cause no positive measure contribution. The union of four disjoint images therefore proves the continuous volume and monotone-weight statements as well.

Run node check.js and compare control.json for the exact integer replay. It verifies the actual macro class matrix, independently forms the pair G count region and complete four-child face-union parent, enumerates 5,000 arbitrary integer downset families (1,476 degenerate cases), checks every mapped tagged input for actual parent membership, coordinatewise domination and distinctness, and independently checks each explicit V witness summand and every forbidden zero coordinate. There are 2,877,759 total mapped points, comprising 2,162,756 base points and 715,003 extra points with explicit face witnesses. These include 129,609 e=0 cases, 65,551 no-e payments via B and 51,635 via A, 347,503 positive-e payments via the triple V,U,B, and 237,891 via all four children. A nonseparable monotone weight (sum coordinates cubed) passes for all 5,000 inputs.

This closes the last of the five genuine all-three-role four-root two-way prime classes at the arbitrary-child actual count/volume level. The separate complete class census and true two-way module contraction argument can combine these five with the smaller macro theorems to give all actual four-root macros; the one-way module property must not be substituted for two-way uniformity. The general arbitrary-size three-color conjecture and the unrestricted geometric Erdős–Szekeres theorem remain open.
