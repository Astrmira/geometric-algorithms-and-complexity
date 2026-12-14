# C5 H56: maximum packing zero or one is impossible

For sixteen distinct sites in Euclidean three-space with minimum strong net size 12 for open-ball traces of size at least three, let H be the missing exact-pair graph. Suppose H is K4-free with 56 edges. **H contains at least two disjoint diamonds.** We do not claim every diamond has a partner.

## A saturation obstruction

In the local class it is impossible that H has a diamond and **every diamond** has exactly 24 exterior contacts. Indeed any external vertex sees at most two sites in a diamond by the densest-four rule, so in this case it always sees exactly two. Fix a diamond with nonadjacent tips x,y and adjacent centers a,b. Among its twelve exterior sites let T see both tips, C both centers, X just tip x and one center, Y just tip y and one center.

Both T and C have size ≤3 by the common-neighbor cap five (the other internal pair already contributes two). If v is in C, it can replace either tip: the remaining three form a triangle and v adds exactly two edges. Every other exterior site u continues to see exactly two sites regardless of which tip was replaced. Thus its adjacencies to x, y and v coincide. This forbids both X and Y, impossible since 3+3<12. So C is empty.

Neither X nor Y can be empty. Otherwise at least nine sites see a common tip and some center, giving five with that same center by pigeonhole. That tip and center also share the other center, exceeding five. Now v in X can replace y. Thus every other exterior site u sees y iff it sees v. The pair y,v shares T and Y and one original center. Hence |T|+|Y|≤4; symmetrically |T|+|X|≤4. But their sum is at least twelve, impossible.

## Application and finite replay

If the maximum packing is one, the exterior R of every diamond is diamond-free. By the obstruction some diamond has at most 23 contacts and hence leaves at least 56−5−23=28 edges on R. If there are no diamonds, take a densest four-set: it must be an induced four-cycle or paw. Indeed if no four-cycle exists, each pair has at most one common neighbor, but balanced degrees already give 16·21>120 two-edge paths. A four-site maximum of four implies at most two contacts per exterior site as in the [H57 search](../c5-h57-diamondfree/README.md). Hence R again has at least 28 edges. In either case the [diamond-free twelve-site cap](../c5-h60-equality-structure/README.md) is 31.

Use the very same labeled residual streams as H57, which depend on the residual alone. Their 3,672, 405, 35 and 1 nonisomorphic shapes at E=28,…,31 are pinned by the earlier hashes. Try all exterior attachments of size zero to two per site, deficit E−27 for a diamond and E−28 for a cycle or paw. The minimum-domain recursion allows empty rows at every applicable depth. Retain the H57 common-neighborhood and forced-completion guards, and require diamond freedom throughout only for the cycle/paw cases. At a leaf require four-site touch ≥20 rather than 21 by the [twelve-site 36 bound](../c5-h12-strength/README.md). These are necessary tests only.

Run `sh replay.sh` with C++17 and the sibling H57 directory. HIGH.txt gives the entire twelve-case replay.
