# Exterior sectors need neither boundary comparators nor irredundancy: use the particular conflicting route

## Theorem

Let an actual simple face have an old A with boundary contacts a,c, and neighboring old B across the actual shared hidden pole a. Suppose there are directly required negatives x of A and y of B which are incompatible, have compatible negatives with all of a and c, and yield a simple actual exterior hidden conflict route P_xy avoiding the shared pole a's coordinate. Suppose moreover the actual Jordan curve

    A -- a -- B -- y -- P_yx -- x -- A

is simple, cuts off the exterior a-sector of the face, and leaves c on the opposite side (as in the established adjacent-old sector constructions).

Then no distinct old U with actual contact to a entering that sector can force c-positive. This conclusion does not need an actual comparator a--c, irredundancy of the a contact, nor disjointness of whole forcing regions.

In particular every whole-word missing-compatible all-C hexagon (arbitrary old degrees) has the unconditional exterior-boundary-force exclusion: any noncorner old directly contacting a boundary pole cannot force either other boundary pole positive. The same local argument applies to a pair of neighboring olds in longer simple faces when the stated exterior-route conditions hold.

## Proof

If U forces c-positive, pair consistency supplies a direct required t-negative of U incompatible with c-negative. Unlike the earlier proof using the entire c-positive forcing region, take a **particular actual simple conflict route** T between the required negatives c and t.

The a-negative requirement is compatible with both endpoints of T: c-negative is compatible with a-negative by A's nonempty word, and t-negative with a-negative by U's nonempty word since U directly contacts a. Consequently T avoids the entire a paid coordinate by the exclusive-neighbor route criterion (no comparator or implication-region condition needed). It also cannot intersect the physical P_xy at any coordinate: a signed intersection would yield one of the two crossed incompatibility pairings, and each would make c-negative incompatible with one of x-negative,y-negative, both feasible by hypothesis. It misses all original old vertices and their actual contact-edge interiors because it is hidden-only. Thus T cannot meet the delimited Jordan curve at the shared a coordinate, the hidden route, or any old/spoke edge.

The actual C contact a--U places U strictly in the cut-off a-sector (or this placement is explicitly assumed in the general local form). Its direct t contact similarly puts the t endpoint inside that sector: t cannot lie on the Jordan curve already proved avoided, and the actual edge cannot cross it. But c is on the opposite side. This contradicts existence of T. The result follows.

For a compatible all-C hexagon, neighboring words A,B disjoint and compatible with every boundary negative imply an incompatible pair of extra boundary-external requirements x,y, both compatible with every H boundary negative. Their actual simple conflict route avoids all H boundary coordinates and is wholly exterior, and their original extra contact spokes give precisely the simple actual Jordan curve above. This verifies all hypotheses for either of the other boundary negatives c. The exterior-contact placement of U is as in the earlier proof. Therefore neither actual comparison wires nor irredundancy is needed for this special hexagon exclusion.

When the long boundary arc replaces a shared pole (as in the MS six-face argument), the extended Jordan curve may contain further hidden poles not directly required by U. Avoidance of those additional coordinates still needs the appropriate actual sign compatibility or irredundant-contact argument. The present strengthening is exact for the shared-boundary-pole sector, not a claim of arbitrary multiple-coordinate avoidance.

## Extension of the degree-four three-quadrangle obstruction

The proof of b5-degree4-compatible-hexagon-three-quad-obstruction Sections 1--3 only requires the following geometric setting: a degree-four old A in rotation a,x,y,c, with a specified non-quadrangle corner (c,a), the other three corners quadrangles, and the sector consequence that any other old directly contacting a in its exterior neighboring sector cannot force c-positive, and vice versa. If a possible pure partner is itself a boundary old of that face, the same conclusion must hold by whole-word compatibility. Under these assumptions it is impossible for A to have two pure-C corners, even if A has redundant contacts.

Indeed the pure boundary-extra partners are forced to force the other extra sign positive, exactly as in the earlier proof. If the two boundary-extra corners are pure and the extra-extra one type one, their words overlap the corresponding S word, contradiction. If the extra-extra corner is pure, let its partner U force a-positive up to reflection. The adjacent-pure-corners alternating-route argument excludes the second pure corner at (a,x), so it is (y,c), with partner W forcing x-positive and compatible with a-negative by the given sector consequence. The type-one corner is (a,x), and its S word is necessarily S(a,bar x), since S(x,bar a) intersects U's actual word.

In the same simple disk of three quadrangles (explicit boundary a--S--bar x--M--x--U--y--W--c--A), the a-negative to U chosen conflict route cannot enter the type-one rectangle because a-negative is compatible with both x-negative and bar x-negative. The x-negative to W conflict route could first enter only through an interior comparator starting at bar x; an actual effective comparator bar x--a would globally imply a-negative from x-negative. But U directly contains x-negative and forces a-positive, so its nonempty trace is an explicit witness contradicting that implication. Hence this comparator is impossible **without invoking irredundancy**. The other possible chord bar x--x is tautological. Both routes are exterior to the pure rectangles too by compatibility of the source with all their A contact poles. Appending their target contacts gives alternating exterior paths disjoint by the same signed feasibility crossing argument (a,x feasible in A; a-negative compatible with chosen W requirement; x-negative compatible with chosen U requirement). Contradiction.

Thus this degree-four obstruction is valid under the actual local sector conclusions alone, with no direct-boundary irredundancy. In particular it applies to any whole-word missing-compatible all-C hexagon carrying that degree-four old, irrespective of how the drawing was obtained by previous additions.
