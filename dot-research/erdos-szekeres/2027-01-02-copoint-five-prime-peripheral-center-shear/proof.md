# A genuine five-root one-way prime with peripheral center: nested-base and double-shear dominating injection

**Status: proved for actual five-root three-color macro 00001001111122012222.** Its one-way module family is trivial, as the independent five-root class census shows. Despite this irreducibility, arbitrary integer downward children admit an actual coordinatewise-dominating injection of their tagged positive points into the parent count set. The continuous compact anti-blocking version is an explicit measurable measure-preserving injection on positive-measure interiors. This is our first genuinely five-root one-way-prime closure, not a claim for the other five-root or arbitrary-size macros.

## 1. Actual macro and exact nested base

Use children U,B,C,E,V in order, with directed class matrix
    —  0  0  0  0
    1  —  1  1  1
    1  2  —  0  0
    1  2  2  —  1
    2  2  2  2  — .
This occurs exactly at actual integer normalized tropical roots
  U=(6,6,0), B=(7,0,0), C=(8,4,0), E=(11,5,0), V=(12,7,0).
The three source-type outer roots U,B,V view all others in their own roles 0,1,2 respectively. Two center roots C,E both view U in role1 and B in role2, but see V in different classes (0 and1 respectively); C sees E in role0, E sees C in role2. This is one of the three genuine five-root classes without any proper nontrivial one-way module.

Write F_{L,r←s}(t)=max{x_r:x∈D_L,x_s=t} within the coordinate-s extent of a compact downward child or aggregate count body L, and set it to zero outside that extent as a numerical convention. All positive in-range maxima are attained and their two-coordinate face vectors feasible by downward closure. Empty children may be omitted or replaced by the origin. For real bodies the functions are nonincreasing and measurable.

First consider the four-child base U,B,C,E without V. It has a useful nested two-way module structure internally, whose directions do not remain two-way relative the full five-root macro. Construct the following explicit base maps.

Let G be the exact two-child count region of C,E. Keep C's positive points fixed. Move E along coordinate1 by F_{C,1←2}(c) at unchanged c=x_2 (if in range, otherwise fixed). This is an exact pair face sum: E sees C in role2 so contributes original coordinates0,1, and C sees E in role0 so provides c and its maximum coordinate1. The shifted E images exceed C's coordinate1 fiber at the same c and are therefore disjoint from fixed C. Out-of-range c also excludes C. Both maps preserve coordinate2.

Now let H be the full exact count region of B,C,E. Within this submacro, both C,E see B in role2, while B sees both in role1. Keep B fixed. Shift each of the two G image sets along coordinate0 by d_B=F_{B,0←2}(c), keeping its previous coordinates1,2 (or no change if c out-of-range). This is the pair/module face-sum injection: reset aggregate G role2 to zero, preserving any actual internal witness since nonnegative sum zero forces each such coordinate zero; B supplies coordinate2=c and the new role0 shift. The two G images remain mutually disjoint under the same fiber translation, and miss fixed B because their role0 exceeds its maximum at c. In particular C now changes only coordinate0 by d_B, and E first changes role1 (as above) and then role0 by d_B; both still preserve coordinate2=c.

Finally both these centers and B view U in role1, while U views everyone in role0. Keep all H images unchanged and map each positive U point by shifting its coordinate2 by F_{H,2←0}(q_0) at its original unchanged coordinate0=q_0. This is another exact uniform pair/module operation: U sees H in role0, H sees U in role1. Its image exceeds the H fiber in coordinate2 at its original coordinate0 and so misses all the previous images. Thus the four mutually disjoint base image sets are obtained in the exact submacro feasible count region. U preserves 0,1; B preserves all three; C preserves 1,2 and moves only coordinate0 by d_B(c); E preserves 2 and moves coordinate0 by d_B(c), regardless of its earlier move in 1. These properties will be used rather than replacing this base by its full volume.

## 2. Insert peripheral extra V by a double shear

Given positive V input x=(a,b,c), define
  d_B=F_{B,0←2}(c), d_E=F_{E,0←2}(c), d=d_B+d_E,
  q_0=a+d,
  h=F_{H,2←0}(q_0),
  z=c−h,
  v=F_{C,1←2}(c), w=F_{U,1←2}(z) if z>0, else 0,
  e=max(v,w).
The image is q=(q_0,b+e,c). Both shifts are nonnegative, and the map is injective with explicit inverse: recover c then d_B,d_E and a=q_0−d; then h,z,v,w,e and b=q_1−e. We prove exact membership in the full five-child parent by the following cases, not by an addition of full subparent counts.

Use B-on to mean c is within coordinate2 extent of B, and E-on similarly. If e=0,d=0 keep V original. If e=0,d>0 and B-on, select V,B,E with vectors V=(a,b,0), B=(d_B,0,c), E=(d_E,0,0). V views everyone in role2; B views V,E in role1, E views V in role1 and B in role2. These vectors obey every required face, with B's full fiber attained and E's pure-axis extent valid (possibly zero). If e=0,d>0 and B-on is false, E-on must hold; select V,E with E=(d_E,0,c) and V=(a,b,0). This pays all no-extra-shift cases.

If e>0 and v≥w, the C fiber producing v=e is in range. If B-on, select V,B,E,C with
  V=(a,b,0), B=(d_B,0,c), E=(d_E,0,0), C=(0,e,0).
B sees all selected others in role1; E sees B,C in role2 and V in role1, leaving only0; C sees B in role2 and E,V in role0, leaving only1. Thus all face constraints hold, and the attained C maximum provides its reduced pure-axis value e. If B-on is false, d_B=0; select V,C,E with C=(0,e,c) and E=(d_E,0,0). C sees E,V in role0, and E sees C in role2,V in role1. This is also legal even when E's extent d_E is zero. In both cases V=(a,b,0) and the summed point is q.

If e>0 and w>v, the U fiber attaining e is available at z>0, so in particular h<c. Select V and U with V=(a,b,0), U=(0,e,z), since U sees all in role0. We need additional remaining contribution (d,0,h) from a subset of B,C,E respecting both U,V:
- If B-on, choose B,E with B=(d_B,0,h), E=(d_E,0,0). B's point is feasible by lowering its attained c-coordinate to h. B observes U,V,E in role1. E observes U,V in role1 and B in role2, pure0.
- If B-on is false and E-on true, d_B=0; choose E alone with (d_E,0,h), lowering its attained c to h. It observes U,V both in role1.
- If both B-on and E-on are false, d=0. The value h, if positive, is attained in the H count body at its q_0 slice. No pair of B,C,E has omitted role2: each such pair forbids role2 at one member. Consequently **at most one selected original child** can contribute a positive role2 value in any H face-sum witness. In particular h is no larger than the maximum original role2 extent among B,C,E, even if the H witness used other coordinates. Choose such a child with pure role2 value h. This is compatible with U,V: B and E both see U,V in role1, whereas C sees U in role1,V in role0; each retains role2. If h=0 a zero summand may instead be omitted.
Together the chosen vectors sum to (a+d,b+e,z+h)=q. This is the joint reallocation needed to handle the two different center views of V. It is not an abstract capacity bound or an assumption that the whole H face witness survives V.

All maxima, ties, and zero/empty extent branches have now been covered with actual selected subsets and exact face vectors.

## 3. Disjointness of the fifth image

A B-image is the original point. If q could coincide with one, its coordinate2=c would be in B range and coordinate0 at most d_B; but q_0=a+d>d_B. An E-image has preserved original coordinate2=c and coordinate0 equal to its original0 plus d_B(c). Its original0 is at most d_E, so its total0≤d_B+d_E; q_0 is strictly larger.

A C-image has unchanged original coordinate1 and coordinate2=c (only its role0 was shifted). Hence at a collision its coordinate1≤F_{C,1←2}(c)=v, whereas q_1=b+e>v.

Finally a U-image has preserved coordinate0=q_0 and changed coordinate2 by exactly h=F_{H,2←0}(q_0), with the out-of-range convention. Any collision would recover a positive original U coordinate2 equal to z=c−h, and the same coordinate1. Thus q_1≤F_{U,1←2}(z)=w. But q_1=b+e>w. In a zero or out-of-range inverse case there is no such U point to begin with.

The extra image is therefore disjoint from all four base images. Each input map is injective and coordinatewise dominating; all images are actual feasible parent counts. This proves the full arbitrary-child positive-count superadditivity of this five-root one-way-prime macro, and all nonnegative coordinatewise monotone weight inequalities.

For continuous compact anti-blocking convex children, G,H are compact downward exact union bodies, not silently convexified. Their slice-extremum functions are measurable and attained. Every base map is a composition of measurable fiber translations, and the extra map is the two shears of role0 by d(c) then role1 by e(q_0,c). They are invertible on their images and preserve measure by Fubini. The same pointwise face and disjointness proofs apply on positive interiors; coordinate boundaries are null and degenerate bodies cause no positive mass issue. Thus the result holds in continuous volume and weighted form as well.

## 4. Independent exact controls

Run node check.js and compare control.json. The checker verifies the actual integer tropical class matrix, independently recomputes the four-child base union H and the entire five-child exact face union for each input, enumerates all tagged positive points and checks actual parent membership, global injectivity, and coordinatewise dominance. For each extra point it verifies actual original-child summand membership, every required forbidden zero coordinate and the resulting sum. There are 4,000 arbitrary downset families, 1,408 degenerate families, 2,877,759 tagged mapped points (2,312,547 base, 565,212 extra), and 565,212 explicit extra face witnesses. Cases include 52,342 e=0, 344,008 via C and 168,862 via U, with 469,749 B-supply, 32,546 E-supply, 45,540 C-supply and 13,282 pure-maximum selections. The nonseparable monotone weight (sum coordinates cubed) passes on every family. 

This is a joint theorem for the stated actual prime only. The fact that the four-child base admits nested proper modules does not make the full five-child macro decomposable; the extra peripheral center interaction forces the new direct map. The other true five-root one-way primes and general arbitrary-size count conjecture remain separate.
