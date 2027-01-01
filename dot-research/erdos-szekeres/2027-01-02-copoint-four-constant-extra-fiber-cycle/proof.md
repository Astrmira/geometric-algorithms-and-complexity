# Constant-extra four-root prime: reverse-cycle plus double-shear dominating injection

**Status: proved** for genuine four-root all-three-role macro 000101121220, all arbitrary finite integer downward child sets, and continuous compact anti-blocking convex child bodies. This is the third of the five exact four-root two-way prime classes for which we establish full actual positive-count superadditivity by a stronger coordinatewise-dominating injection. It is not a proof for the other two prime classes or arbitrary larger macros.

## 1. Exact actual class and reverse-cycle base

Use children U,B,V,E in this order (indices 0,1,2,3), with directed class matrix
    —  1  2  1
    0  —  2  0
    0  1  —  0
    2  2  2  — .
The first three form all-two c(i,j)=j with own roles 0,1,2. The extra E views all other children in role2; U views E in role1, while B,V view E in role0. The matrix is exactly realized by integer tropical roots
   U=(4,1,0), B=(2,2,0), V=(1,0,0), E=(5,3,0).
This is the canonical type 000101121220 in the independent complete four-root classification.

For child L write W_{L,s}=max{x_s:x∈D_L}, and F_{L,r←s}(t)=max{x_r:x∈D_L,x_s=t} for r≠s when 0≤t≤W_{L,s}; set F=0 outside the extent as a numerical convention (no positive witness claimed there). Such a slice maximum is attained and its two-coordinate face vector belongs to D_L. Empty downsets can be replaced by the zero singleton without affecting any parent positive count. The real counterparts are measurable monotone fiber functions of compact downward bodies.

Apply the previously proved all-two cyclic injection to the first three children using the **reverse** cycle U→V→B→U (the proof works in either orientation). Explicitly:
- U preserves 0,2 and shifts coordinate1 by F_{V,1←2}(x_2) when x_2≤W_{V,2}, otherwise fixed;
- V preserves 2,1 and shifts coordinate0 by F_{B,0←1}(x_1) when x_1≤W_{B,1}, otherwise fixed;
- B preserves 1,0 and shifts coordinate2 by F_{U,2←0}(x_0) when x_0≤W_{U,0}, otherwise fixed.
All three images are already mutually disjoint and feasible in the parent without E. We add one direct image for E.

## 2. The extra map

Take x=(a,b,c)∈D_E^+. Define
   d = F_{U,0←2}(c) if c≤W_{U,2}, else 0;
   q_0 = a+d;
   t = F_{U,2←0}(q_0) (with the out-of-range convention);
   z = c−t;
   v = F_{V,1←2}(c);
   w = F_{B,1←2}(z) if z>0, else 0;
   e = max(v,w).
Map x to q=(q_0,b+e,c). Both shifts are nonnegative. The map preserves c, so recover d, then a=q_0−d, then t,z,v,w,e, then b=q_1−e; thus it is injective and coordinatewise dominating.

**Feasible face witnesses.** If e=0 and c≤W_{U,2}, select E and U: E contributes (a,b,0), U contributes (d,0,c). E sees U in role2, U sees E in role1, exactly respecting the faces. If e=0 and c>W_{U,2}, then d=0 and keep E's original point. These are the no-extra-payment cases.

If e>0 and w≥v, then z>0 and the F_{B,1←2}(z) maximum is attainable in range. Select E,U,B. Their contributions are
    E=(a,b,0),  U=(d,0,t),  B=(0,e,z).
E sees both U,B in role2; U sees both E,B in role1; B sees both E,U in role0. The vector for B is its attained face maximum. The U vector is valid because if t>0, the face vector (q_0,0,t) was attained in D_U and d≤q_0, hence (d,0,t) is in D_U. If t=0, then d either zero or an attained U coordinate0 extent in a c-slice, so (d,0,0) is likewise valid. The listed sum has coordinate0=a+d, coordinate1=b+e and coordinate2=t+z=c, exactly q. This uses a genuine joint reallocation between U and B to pay the two shifts; we do not add the two separate pair-parent volumes.

If e>0 and v>w, then c is within V's coordinate2 extent and e attained there. Select E,U,V. Contributions are
    E=(a,b,0),  U=(d,0,0),  V=(0,e,c).
E sees the others in role2; U sees E in role1 and V in role2; V sees both E,U in role0. U's pure-axis vector is feasible whether d is zero or an attained extent, and V's face vector is attained. Their sum again equals q. The zero U vector may be omitted if desired. These cases exhaust the map, including ties and degenerate zero extents.

## 3. Separate the extra image from all base images

If q collided with a U-image, recall U's reverse-cycle map keeps original coordinates0,2. Its original coordinate2 would be c; if c exceeds U's extent no collision is possible, while otherwise its coordinate0 is at most F_{U,0←2}(c)=d. But q_0=a+d>d since a>0.

If q collided with a V-image, V's map keeps original coordinates1,2. Its original coordinate2 would be c, and so its coordinate1 could be at most v=F_{V,1←2}(c) (if c exceeds the extent no collision). However q_1=b+e>v.

If q collided with a B-image, B's map keeps original coordinates0,1 and increases 2 by exactly t=F_{U,2←0}(q_0) with the same out-of-range convention; hence the original B coordinate2 at the collision is z=c−t>0. Feasibility forces q_1≤F_{B,1←2}(z)=w. But q_1=b+e>w. This excludes the last possibility.

The four tagged images are mutually disjoint, coordinatewise dominate their inputs, and lie in the full macro face-union. The full positive-count inequality and every nonnegative coordinatewise monotone weight inequality follow. For compact continuous anti-blocking convex inputs, the extra map is again a composition of two measurable translations of coordinate fibers: first coordinate0 by d(c), then coordinate1 by e as a function of updated coordinate0 and unchanged coordinate2 (recover a uniquely). Hence each preserves volume by Fubini, as do the three base maps. The disjointness and witness arguments are pointwise on strictly positive coordinates; coordinate-plane boundary pieces are null for volume. Zero-width or lower-dimensional bodies present no exceptions.

## 4. Exact independent controls and scope

Run node check.js and compare control.json. The code checks the exact integer tropical class matrix, independently constructs the parent complete four-child face-union, and enumerates every tagged positive input of 5,000 arbitrary integer downset families (1,476 degenerate families). It verifies all 2,877,759 actual mapped points for membership, domination and global distinctness, including 2,162,756 base points and 715,003 extra points. For every extra point it directly verifies the displayed face-sum vectors, membership in the original child sets and all exact forbidden coordinate zeros. The extra cases include 34,995 e=0, 278,882 via V, 401,126 via B, 590,856 c within U's coordinate2 extent and 124,147 outside. Nonseparable monotone weight (x+y+z)^3 inequalities pass in all 5,000 families.

The proof is a genuinely direct larger-prime joint injection, not an empirical statement or an extrapolation from ternary submacro volume inequalities. The remaining exact four-root prime classes 000100121222 and 001201211220 and the unrestricted general three-color macro remain open in this packet.
