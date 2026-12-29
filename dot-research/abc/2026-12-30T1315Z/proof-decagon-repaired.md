# Fully analytic exclusion of the sole two-M, four-S, two-low-old decagon at zero pure deficit

## Scope and result

An actual normalized plane polar old clique with semantically irredundant remaining degree-three old contacts cannot have the sole long reduced facial walk of the original eight-pair K17 #77 profile: O=2,M=2,S=4,B=0,length10, and global pure deficit δ=0. Thus every remaining low old has one pure-C corner, by the universal one-pure-corner ceiling. This note proves the exclusion without truth-branch enumeration or any F5/maximum S degree assumption. It applies under this local zero-deficit premise at arbitrary paid budget. Combined with the new eligible-corner compensation and arithmetic, it is the last substantive local obstacle for an analytic small-budget ceiling.

An important correction to the older finite gap proof is explicit in Section 2: an actual hidden pole with just its matching dart can immediately reverse that M edge in a facial walk. We handle repeated M first, including its dangling-leaf empty-lobe case, rather than assuming every subwalk has length at least four. Only then invoke the older nonempty 4+4 and 4+6/5+5 conditional-splice geometry. The old 19-case Boolean computation is retained as an independent control of simple gap shapes, not a substitute for this repaired boundary argument.

## 1. Local virtual-S rule from a low old's pure capacity

Consider a boundary occurrence of a degree-three contact-irredundant old A with required negatives k,h,x, adjacent in that face to an actual suppressed S old T whose two negatives are h,z (ordinary h, with one actual old-contact dart to A and the other to T). Suppose A has a pure-C quadrangle elsewhere. Then the two outer negatives k,z must be incompatible in the full bank.

Indeed otherwise T's full word is compatible with k-negative (h,k feasible within A, h,z feasible within T, and k,z assumed feasible). T can serve as the target for A's long ordinary-neighbor corner: T directly requires h, and whole-word compatible with k. The actual disjoint A/T words have an incompatible direct required pair, so its only possible A-source is the third x. Draw the near-boundary artificial diagonal from A to T within the chosen face wedge along A--h--T, as in the irredundant eligible-corner capacity proof; the diagonal is only potentially crossed by comparisons physically incident to h. Every conflict route from any A direct negative avoids all its other direct-contact coordinates by irredundance, and if its source is h it starts via M_h and cannot revisit h. Thus such a route cannot cross this diagonal. The actual pure partner V of A occupies another adjacent A-corner (one of h,x or k,x), supplies the other near-boundary diagonal, and has a conflict from the unused third A source (k or h). The two target labels T,V are distinct, because T is suppressed degree two and V is a remaining old of a pure-C quadrangle. Their two paths have alternating endpoints in the simple artificial star contour on the two adjacent corners of degree-three A, and are disjoint by signed intersection: the two A sources are jointly feasible, and the cross source unused by the pure partner is compatible with the T full word (either h directly or k by assumption). This is precisely the k=2 distinct-neighbor case of the eligible-corner shortest alternating-route proof. Contradiction.

This argument is valid even when the long face walk is nonsimple: the local actual two-edge arc A--h--T has distinct vertices, its selected facial wedge is a local occurrence, and the near-boundary artificial diagonal can be chosen in that wedge. The other pure face is a distinct simple quadrangle; the star's two artificial arcs are internally disjoint and only use those local arcs, not a global simple boundary assumption.

Likewise if two low olds A,B with pure capacity share an ordinary boundary pole h and have other boundary poles k,l, respectively, then B's full word is incompatible with k-negative and A's full word with l-negative. If for example B were whole-word-compatible with k, use B as the long-corner artificial target of A in the above argument. It cannot coincide with A's pure partner V: if the pure corner uses h,x and V=B, B contains h,x and is whole-word-compatible with k, hence overlaps the entire A word by pair consistency; if it uses k,x and V=B, B also directly contains h via its long-face incidence and would overlap A immediately. So the two-target star contradiction again applies.

Accordingly in the expanded boundary write W for an old-corner path through either a suppressed S old or an unsuppressed low old of this profile (which has pure capacity). At any consecutive W,W pair with at least one S, their outer negative poles are incompatible: for two S this is ordinary shared-literal disjointness; otherwise it is the virtual-S rule just proved. If two unsuppressed A/B corners are consecutive, the stronger full-word incompatibilities just stated apply instead.

## 2. Repair the repeated-edge analysis by treating M first

Assume some boundary edge repeats. It is a bridge in connected reduced Q, so both darts occur in this facial walk. A hidden endpoint has its retained matching edge, and hence cannot immediately reverse a C, S or auxiliary bridge dart; an unsuppressed old of degree three likewise cannot immediately reverse its C dart. **But an M dart may reverse immediately at a hidden pole whose only Q edge is that M.**

### 2a. A repeated M with an empty lobe (the missing leaf case)

Since the entire long face has two M darts, repeating a matching edge uses both. If its two darts immediately reverse at q (the leaf pole), write the facial occurrence block as p--M--q--M--p, with q having Q degree one and no actual direct old contacts. The remainder is an eight-edge closed boundary walk with O=2,S=4 and no M; in expanded W notation it is

    p --W-- h_1 --W-- h_2 --W-- h_3 --W-- h_4 --W-- h_5 --W-- p.

No assumption that these intermediate occurrence labels are distinct actual hidden poles is needed. All three gate occurrences are the consecutive block p,q,p. Every h_j occurrence in the W chain is ordinary. By the nonsimple occurrence Gate theorem, an exterior incompatibility E(h_j,u) is impossible for any actual boundary hidden pole u except q: for any occurrence along the W chain choose the gate-free subarc, and for the physical pole p choose its nearer end occurrence of the chain. Only the leaf gate q has both arcs from a chain occurrence meeting a gate occurrence. The leaf q has no W occurrence elsewhere.

At least one of the two pairs of consecutive W edges (#2,#3) or (#4,#5) contains an S, since the whole chain has just two unsuppressed old occurrences. In the former pair the outer negatives are h_1,h_3; in the latter they are h_3,h_5. The virtual-S rule gives a genuine negative incompatibility F(h,h_3), for h=h_1 or h_5. This is valid in the original facial turns, with both selected W sides adjacent away from the leaf excursion. S/S words there are distinct (immediate reversal at their shared hidden pole forbidden); if one side is low old, its pure capacity and the occurrence version above apply. If h_3 were the same actual pole as h, the incompatible literal itself is impossible; if h_3=p, the W word adjoining p,h gives an immediate feasible pair contradiction. It cannot equal q, the physical leaf. Thus any exterior route for this incompatibility is forbidden by the gate-free occurrence arc; a full route must use a first interior comparator, with exterior prefix E(h,u) at a boundary hidden pole u. The only possible u is q. Therefore E(h,q) holds and h-negative forces p-negative (p,q are mates). But the boundary W word immediately adjoining the bridge at p has direct requirements p,h; they are distinct (no loop, no duplicated direct contact at a corner). Its direct p requirement is now redundant given h-negative, whether that word is S (safe singleton reduction / irredundance) or a degree-three low. This contradicts normalization. Thus the empty-lobe repeated M case is impossible even if the remaining W walk repeats other vertices/edges.

### 2b. Every other repeated M and then other repeated edges

If a repeated M edge has both cut-off lobes nonempty, its two darts account for all M darts. Each remaining lobe has no M, and cannot have length two (a reversed C/S edge at its internal turn is impossible as above) or length three (triangle-free). Both lengths are at least four, total eight, so each length four. These are simple cycles: a nonsimple four-step walk in a simple graph necessarily has an internal immediate reversal, not permitted on its C/S darts. Thus the older analytic matching-bridge case in b5-t8-k17-m9-last-two-M-face-exclusion Section 1 covers it: the lobes are pure-C and a four-S square; condition p-negative, splice pure-C negative boundary witness with an S square word feasible in this condition, all cross comparators have negative endpoint on pure-C side. Contradiction. Hence **no M edge repeats**.

Only now consider a repeated C or S edge. Neither side is empty (immediate C/S reversal forbidden), and a length-two subwalk would now have to reverse M at an internal turn, impossible because all repeated M already excluded, or else reverse C/S, also impossible. So both subwalks are simple four-cycles by the same length argument. The previous Section 1 analytic cases apply unchanged: for a repeated C the O/M/S lobe counts are impossible; for a repeated S the pure-C plus hidden square splice or the two type-one choice lobes yield a contradiction. In particular any potential length-two isolated-M subwalk on a repeated C/S bridge would have contained both darts of an M edge, already ruled out by 2a/b. There is no surviving missed short lobe.

With no repeated edges, any repeated actual vertex would split into edge-distinct 4+6 or5+5 closed walks. There cannot be a length-two reversal because no edge repeats. Old degree three prevents a repeated old consuming four distinct darts. The previously established Section 2 and3 conditional-splicing argument of b5-t8-k17-m9-last-two-M-face-exclusion therefore applies verbatim to a repeated hidden vertex, with its exhaustive actual lobe types and common-fixed-sign/product witnesses. Each step of that earlier lobe-splicing is analytic, not the subsequent gap SAT. The old proof's missed M-reversal case is precisely the earlier repeated-edge step now repaired. Thus the long face boundary is a simple Jordan ten-cycle.

## 3. Compressed W runs after simplicity

There are two actual M sides (not repeated); they cannot be consecutive because distinct matching edges have disjoint endpoints. The remaining six expanded old-corner paths are four S and two old A,B of degree three with pure capacity. Compress each two-edge old path to a W edge. The matching sides split this cyclic W stock into two nonempty W runs with total six edges. Along any consecutive W pair, their outer negative poles are incompatible by Section 1, except for the possible consecutive A,B pair, for which the full-word incompatibilities of Section 1 hold instead. Every single W edge, whether S or low, has its two boundary negatives jointly feasible by its actual old witness.

If A,B are not consecutive, no exception occurs. If they are consecutive, both M sides lie in the other gap. The W run lacking A,B then contains only S edges and has length at most two by the no-three-consecutive-S facial rule. Thus up to exchanging the two runs there are three cases 1+5, 2+4, 3+3. In 3+3 neither consecutive-low exception is possible: both A,B in one run would make the other three W all S, forbidden.

Label the matching pairs p--q and r--s. The first W run goes from q to r, the other from s to p; the only gates are p,q,r,s. Every internal hidden pole of either run is ordinary.

### 3a. Run lengths 1+5

Write the length-five path q--W--h_1--W--h_2--W--h_3--W--h_4--W--r. The other path is one W between s,p. The first two W edges and last two W edges in the long run cannot be a consecutive A,B pair. If the two low olds are not consecutive this is automatic. If consecutive, both occur in the long run with three S edges around their two-edge block; the adjacent S runs on each side have length at most two and sum three, so their lengths are 1 and2. Thus A,B occupy either positions2,3 or3,4, never the first or last pair.

Consequently F(q,h_2) and F(h_3,r). So h_2-negative forces p-negative, while h_3-negative forces s-negative. The two h_2,h_3 negatives are jointly feasible by the W word between them, so h_2-negative is also compatible with s-negative (use that joint witness). The hidden source h_2 is ordinary. For every other hidden pole along the same long run, including its endpoints q,r, there is a gate-free open arc within this run, hence the exterior E from h_2 to it is forbidden by gate descent. The only other boundary hidden poles are p,s of the length-one run, both compatible with h_2-negative as just shown. Thus h_2 has no exterior incompatible boundary negative at all. But F(h_2,q) holds; an actual route for it would either be exterior (impossible) or would require a first interior comparator preceded by some exterior E from h_2, also impossible. Contradiction. This handles even when the length-one opposite W is a low old rather than S.

### 3b. Run lengths 2+4

Write the length-four path q--W--h_1--W--h_2--W--h_3--W--r and the length-two path s--W--k--W--p. The latter's two W words are not a consecutive A,B pair: if both lows were consecutive there, the other run would have four consecutive S, forbidden. Hence F(s,p).

If both the first and last W pairs of the long run contain at least one S, the virtual rule gives F(q,h_2) and F(h_2,r), forcing any h_2-negative witness to have both p-negative and s-negative, impossible by F(s,p). This includes the exceptional A/B pair at the two middle W positions, if any.

Otherwise a consecutive low A,B pair occupies one end of the length-four run, and up to reversal write the long run q--S--h_1--S--h_2--B--h_3--A--r. The first two S words give F(q,h_2); B therefore forces p-negative since it directly requires h_2-negative. Across the ordinary shared h_3, the adjacent-low virtual rule says B's full word is incompatible with A's other boundary negative r (both have pure capacity). Thus B also forces s-negative. Again F(s,p) contradicts nonempty B.

### 3c. Run lengths 3+3

Write the two runs q--W--u--W--v--W--r and s--W--w--W--z--W--p. There is no consecutive low pair, as noted. Outer incompatibilities give

    F(q,v), F(u,r), F(s,z), F(w,p),

so, in the full bank,

    u-negative => s-negative,
    v-negative => p-negative,
    w-negative => q-negative,
    z-negative => r-negative.

Every nonopposite pair of gate negatives is feasible: q,u jointly feasible implies q,s feasible; u,v implies s,p feasible; v,r implies p,r feasible; w,z implies q,r feasible. Each ordinary negative is compatible with all gate negatives except the one opposite its forced gate: u compatible q via their W, p via u,v, s by force, incompatible r; v compatible r via their W, s via u,v, p by force, incompatible q; w compatible s via W, r via w,z, q by force, incompatible p; z compatible p via W, q via w,z, r by force, incompatible s.

Consider F(z,s), witnessed by the virtual rule in the second run. Its exterior path is forbidden by the gate-free arc from z to s. Take the first actual interior comparator h--l of this conflict path oriented from z-negative toward s-positive. The necessary prefix E(z,h) cannot use any boundary pole of z's own segment (gate-free arc), and cannot use either q or r as they are compatible with z. Therefore h is one of the other segment's two ordinary poles u,v. The suffix F(l,s) is possible only when l is r or z: every other gate negative is compatible with s, and u,v,w are all compatible with s by the explicit feasibility table. Because an actual simple route cannot revisit the starting coordinate z, l=r. But if h=u, the actual comparator u--r would join incompatible u,r negatives, with u ordinary. This is impossible by the local semantic-opposite comparator rotation theorem (its interior comparator dart is between two old-contact darts and M outside, giving a fixed-bit Jordan separator with two same-literal olds on opposite sides). Thus h=v, so the actual comparator v--r must exist.

Finally u-negative forces s-negative, hence r-positive; the forced comparator r--v then forces v-negative, which in turn forces p-negative by the virtual rule. So u-negative implies p-negative, contradicting the feasible W boundary pair q-negative,u-negative. This excludes all 3+3 cases, irrespective of placement of A and B within their separate runs.

The three length cases exhaust the two-M simple boundary, and each is excluded by explicit signed implications, actual gate-arc topology, and the virtual-S pure-capacity rule. There is no remaining finite branching or reliance on the earlier 19-case SAT output.

## 4. Result and dependency scope

Sections 2 and3 exhaust the actual possible boundary walks of the sole O2,M2,S4 decagon. The old simple-boundary conditional-splice cases of b5-t8-k17-m9-last-two-M-face-exclusion Sections1-3 (nonempty four/six and five/five lobes) are analytic and remain valid once the newly repaired repeated-M priority argument has removed the previously missed immediate matching reversal. Their exact sign and splice assumptions are satisfied: all remaining old contacts irredundant, pure deficit zero, no joining bridges, every hidden sign feasible, all paid-coordinate projection/deletion rules available. The later Boolean gap SAT of that packet is superseded here by the analytic run partition above.

This does not claim that arbitrary two-M faces or positive-deficit low olds meet the virtual-S rule; the pure capacity is essential. It repairs the exact zero-deficit last local obstruction required by the finite eight-pair proof.
