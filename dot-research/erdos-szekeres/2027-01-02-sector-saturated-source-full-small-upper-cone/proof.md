# Saturated last residue: the entire upper small cone has comparable B edges and exact incoming witnesses

This is a further structural theorem for the remaining adjacent saturated source case, but emphatically not its closure when s<a−1. It applies the newly strengthened comparable-only complete-cone locality to actual geometric labels, rather than an assumed B-only pool.

As in sector-saturated-source-full-small-maxordinary, work under real GP d1 extra-Xcap sector bounds, with two adjacent mandatory source holes M_p,M_(p+1), D0 of excess two at nonmaximal width w, and a single ordinary D_s double at the lower hole. Let t=w+1, p+1 within D0's first plateau, and suppose all small types in the relevant upset U are present. This occupancy is a necessary condition for Hall deficiency by the previous last-residue count. It is not inferred merely from boundary saturation. Use p_s,q_s and p0,p1,q0 for the repeated labels, and retain the actual p_s→q0 cap connector of length p+2.

For each s≤x≤a−1 define the upper ordinary shape

    R_x=(x,t^p,d_(p+2),...,d_b),

and set A=S_(p+2)(D0). The prior full-small theorem's first section established R_s's actual label z_s precedes p_s by a B edge of exact rank (t,p+1), and an actual b-cap W(R_s)→z_s.

**Theorem.**
1. Every R_x label precedes p_s and has an actual b-cap from its own outer W(R_x). Adjacent upper ordinary widths have a B edge z_(x+1)→z_x.
2. Every comparable pair in the *complete small principal upper cone of R_s* has a B edge from the larger ideal to the smaller ideal.
3. In that cone, the exact local incoming rank ideal at each type Y is the complement of its 180-degree rotation in the small rectangle (a−1)×(b−1). Thus all maximal incoming cells have actual witnesses and paths entirely inside that small upper cone, even if incomparable labels have C edges.

## 1. Ordinary width induction

Assume the conclusions for R_x and let Y=R_(x+1) with actual label y. These are adjacent small ideals, differing by one bottom cell, and Y is present by complete-small occupancy. If z_x precedes y, the edge must be C by reverse inclusion. Appending it to the b-cap W(R_x)→z_x gives b+1, hence y has no outgoing C. Since R_x differs from Y by just one removable corner, W(R_x) is simultaneously interlaced with Y, so has a complete a-cup to y (all sink slots present). Convex K+1 is impossible. Thus y precedes z_x, and hence precedes p_s.

If p>1, the known lower connector of p_s begins p_s→B, B=S_(p−1)(D0) an occupied full-width source slot, and then its lower suffix of p−1 edges and the two C edges of D0. Since y precedes p_s it precedes B. Their edge is B (no C can enter B), with cup coordinate t because Y minus B consists of the two cells of column t in rows p,p+1. Thus y has an actual cap connector to q0 of 1+(p−1)+2=p+2 edges. If p=1, p_s precedes p0 from its lower connector, hence y precedes p0. Their edge is C or B with cup coordinate at least t, since Y minus D0 lies in columns at least t; append the two C edges of D0 to obtain the same connector length 3=p+2.

The complete prefix W(D0)→A has b−p−2 B-cap edges, final maximum rank at most t. A minus Y consists only of a high bottom strip of columns x+2 through a and a low row-(p+2) strip of columns at most t. The actual A label precedes y by full width and inclusion. If A→y has low B rank, append it and the connector to obtain b+1 cap edges from W(D0) to q0, forcing q0 a true sink and contradicting its complete own sink cup. Hence A→y is C or exact high B of cup coordinate x+2.

Both W(R_x)→A and W(Y)→A have b−1 actual B-cap edges, removing rows b,...,2 individually. These are the same detours as in the preceding full-small theorem: above row p+2 ordinary tail intervals, row p+2 and remaining through row3 singleton t+1, row2 interval ending at x+1 or x+2, respectively. They avoid the two holes by preterminal row2 exceeding t. Appending A→y gives a b-cap from each outer to y.

Finally if y→z_x were C, the b-cap W(R_x)→y could append it, giving b+1 to z_x and contradicting its complete own sink cup from W(R_x). Thus y→z_x is B, proving the induction, including the own b-cap W(Y)→y.

## 2. The full upper small cone

Any small shape containing R_s that is contained in either missing hole must be exactly one of the R_x. Indeed M_p lacks the added cell in row p+1, so cannot contain R_s. M_(p+1) has exactly R_s's nonbottom rows and full bottom width a, so all intervening small types differ only in bottom width. Every other small shape in the upper cone is therefore source-clean: neither vacancy contains it, and all of its actual source-spine states contain it, hence are present. It has a b-cap from its own outer.

Consider any adjacent cover X⊂Y in the upper small cone. If Y is still contained in one missing hole, this is an adjacent bottom-width pair already handled. Otherwise Y is source-clean; X has own b-cap from the preceding induction or its clean source spine. The local adjacent-small principle from the full-small theorem now applies: W(X) is simultaneously interlaced with Y and has complete b-cap to Y (all required slots contain Y), so either C order across their edge would give b+1 cap and a contradictory full sink cup to its endpoint. Thus Y→X is B. The actual x and y orders are transitive along any chain of these adjacent covers, proving comparable B on the entire cone.

The cone is complete by the necessary no-small-hole condition and because U is an upset containing R_s. Apart from the two originally repeated types below R_s, every type has a unique label by the preceding total-excess reduction. In particular no arbitrary choice among duplicates has been made.

## 3. Exact incoming complement

Use the comparable-only complete-cone theorem on this actual family in the (a−1)×(b−1) small rectangle. Every selected label's full outgoing B-rank ideal lies in that rectangle by its small type. The family is upward-closed in that rectangle, complete, and its comparable pairs are B by Section 2. Thus local incoming complement equality follows with no need to assert all noncomparable pairs are positive. For any chosen type T containing R_s, its own principal upper cone is likewise complete and has comparable B pairs; the same result gives confined actual incoming witnesses.

This provides exact potential/chain constraints for the surviving width branch, stronger than an abstract occupancy census. It does not by itself resolve it: the previously constructed long cap T→q0 of b+1 edges still meets a possible high bottom strip at the outer/sink predecessor when s<a−1. We do not claim a false general cap-turn extension across that strip.

Native control reconstructs every ordinary width detour, the connector length and rank difference, and enumerates every small upper shape to verify that all remaining hole-contained shapes are precisely the ordinary width chain. The exact local incoming equality is analytic by the independently replayed comparable-only locality theorem, not an empirical geometry assumption.
