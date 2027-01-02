# Full-small last residue: maximal ordinary competitor is impossible

This closes a further actual Hall-obstruction branch of the adjacent saturated two-source problem, using small types only after their complete occupancy has been logically derived. Work in the original real GP d1 extra-Xcap sector, Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Let U be an upset with exactly two missing boundary types, both nonouter source types. Suppose D0 of width w<a−1 has excess two, and its holes are adjacent mandatory source slots M_p,M_(p+1) with p+1 within its initial width-w plateau. All other saturated cases were closed in the earlier packets.

The preceding last-residue theorem showed that total duplicate excess is at most three; if it is three, the other repeated class is exactly one ordinary double

    D_s=(s,(w+1)^(p−1),d_(p+1),...,d_b),    w+1≤s≤a−1.

Thus an actual Hall-deficient U must have no missing small type at all. Here we assume that necessary complete-small hypothesis and prove:

**Theorem.** The remaining competitor cannot have s=a−1. There is no further width-level or tail restriction on D0. The case s<a−1 is explicitly open. The constructed long-cap chain below is valid for all s≥w+1, even though the final contradiction uses s=a−1.

Use t=w+1 and row notation d_i for D0. Let p0,p1,q0 be its three labels in x order, and p_s,q_s the two labels of D_s. The connector lemma of sector-saturated-source-multi-hole (its Section 1, not the upper-end return result) gives an actual cap of p+2 edges from p_s to q0, starting with a B rank at least t or a negative C edge. For p>1 it passes through B=S_(p−1)(D0), with first B rank t, then the occupied lower suffix and two C edges. For p=1 it goes directly through p0 and the two C edges.

## 1. The next ordinary small type rigidifies an actual high return

Put

    R=(s,t^p,d_(p+2),...,d_b) = D_s union {(t,p+1)},
    A=S_(p+2)(D0).

R is small, contains D_s, and therefore belongs to U. It is occupied by the necessary complete-small hypothesis; write z for its label. It cannot itself be duplicated by the previous upper-run theorem. A is full width and occupied, with p+2=b allowed.

The source prefix W(D0)→A has b−p−2 cap edges, entirely above the two missing slots, last cup-rank maximum at most t. The difference A minus D_s consists of the bottom columns s+1 through a, and the low added rows p+1 and p+2 at columns at most t. The actual A label precedes p_s by inclusion and full width. If A→p_s has B cup rank at most t, append the known p_s→q0 connector to obtain b+1 cap edges from W(D0). The endpoint q0 has no outgoing C, so its complete own sink cup gives convex K+1. Thus A→p_s is C or exact high B with cup rank s+1.

Now W(R)→A is a full b−1-edge row-removal B-cap. Remove rows b,...,2 individually: the common upper tail has ordinary interlaced intervals, row p+2 shortens from t+1 to t, the remaining nonbottom rows through row3 shorten singleton t+1 to t, and row2 shortens from s+1 to t. The intervals are nondecreasing. All preterminal states have row2=s+1>t, and A itself is present. Hence no vacancy appears. Append the forced C or high B to p_s to obtain an actual cap of b edges W(R)→p_s. Appending C p_s→q_s gives b+1, so q_s is also a true C-sink.

If p_s precedes z, their edge must be negative C, by reverse ideal inclusion. The b-cap W(R)→p_s then appends C to z, giving b+1 cap edges and forcing z a true sink. Its complete own a-cup from W(R) gives convex K+1. Hence z precedes p_s.

We show their edge cannot be C. Suppose it were, so z→p_s→q_s is a two-edge C track. Reuse the lower-connector construction for the upper ordinary shape R, with the two consecutive missing source indices p,p+1 and lower occupied index k=p−1 (or zero). If p>1, take F from R by deleting column t in rows p,p+1 and, when s>t, deleting the last cell of its bottom row. The monotone row-removal detour W(F)→B, B=S_(p−1)(D0), has b−1 edges, avoids both holes by its raised row2, and ends with rank at most s+1. If B preceded z, its edge is C or exact high B s+1, and appending that edge and z→p_s→q_s would give b+2 cap edges. Therefore z→B is B of cup coordinate t, since R minus B consists only of column t in rows p,p+1. Appending the fully occupied lower suffix of p−1 edges and D0's two C edges yields a cap of p+2 edges z→q0.

For p=1 the same F lowers only row2 of R, retaining bottom width s. The b−1-edge cap from W(F) to p0 removes rows b,...,3 then merges the bottom two rows; all rank intervals are nondecreasing and every preterminal state has row2=s+1>t. If p0 preceded z then p0→z would be negative by reverse inclusion, followed by the two supposed negative edges, giving b+2 cap edges. Hence z precedes p0, its edge is C or B of cup coordinate at least t, and appending the two D0 C edges gives the same cap of p+2 edges z→q0.

The difference A minus R consists of the high bottom strip and the low row p+2 strip, with low coordinates at most t. If A→z were low B, it would join the W(D0)→A prefix and the new z→q0 connector into a b+1 cap; the same full sink cup contradiction applies. So A→z is C or exact high B s+1, and the full W(R)→A detour gives a cap of b edges W(R)→z. The supposed two negative edges extend it to b+2. Contradiction.

Consequently z→p_s is B of exact rank (t,p+1), its only ideal difference cell. Append the p_s→q0 connector, now obtaining a cap of p+3 edges z→q0. Repeat the high/low argument at A→z: a low B edge would now give b+2 directly. Hence A→z is high B/C, so W(R)→z is an actual b-edge cap. These conclusions required only occupancy of R, not any other small labels.

## 2. Exact adjacent-small B rigidity and long cap extension

Here is the local extension principle. Suppose small ideals X⊂Y differ by one added cell, both are occupied, Y lies above neither vacancy (neither hole contains Y), all sink/outer slots are present, and there is an actual b-cap W(X)→x to the chosen X label. The latter holds for X=R by Section 1, and for every other X used below by its complete own source spine. The smaller parameter X is simultaneously interlaced with Y, since exactly one corner cell is deleted. Thus there is also a complete b-cap W(X)→y, using source slots containing Y.

If x precedes y, the edge must be C by reverse inclusion. Append it to W(X)→x, forcing y a true sink via b+1 cap edges and contradicting its complete a-cup from W(X) (sink interlacing with Y). If y precedes x with a C edge, append it to W(X)→y and similarly contradict the complete own a-cup to x. Therefore the actual edge is B from y to x. This proves exact reverse-inclusion x and y order along every such adjacent cover. In particular a chain of occupied adjacent covers gives a B edge directly from its largest to smallest shape by transitivity of the strict coordinate orders, without requiring its larger jump itself to be simultaneously interlaced.

Starting with R, for each successive row r=p+2,...,b−1 raise that row to d_(r−1)+1, one cell at a time. These are valid ideals: the previous row has already been raised correspondingly, and all subsequent rows are no larger than the original d_r. All these intermediate small shapes contain R, hence are occupied in U. As soon as even one cell in row p+2 is added, neither missing source slot contains the resulting shape, because both have old D0 tail in that row. Thus every adjacent step satisfies the local extension principle, including the first step from R using its b-cap of Section 1.

Let T be the final small type,

    T=(s,d_1+1,...,d_(b−2)+1,0).

Keep just one B jump for each raised row, traveling backwards from T to R. Its exact ideal-difference interval in row r is columns d_r+1 through d_(r−1)+1. Descending r, the previous interval maximum d_r+1 equals the next interval minimum, forcing every turn to be cap. The last interval maximum is t, so it turns cap into z→p_s of rank t. Append the p_s→q0 connector. This constructs an actual cap from T's label to q0 of

    (b−p−2)+1+(p+2)=b+1

edges. The first positive edge has cup rank at least d_(b−1)+1; when no rows needed raising, T=R, p+1=b−1, and that value equals t. In particular q0 is a true C-sink. This construction works at any s≥t, with arbitrarily gapped D0 row widths; no assumption that all intermediate width levels occur among D0's own rows is made.

## 3. Final contradiction when s=a−1

Set

    S=(a−1,d_1+1,...,d_(b−1)+1),

the outer W(D0) with its bottom width truncated by one. This is a full-height nonouter sink type, present in U because it contains D0. It strictly contains T, and differs from T only in the last row: columns 1,...,d_(b−1)+1.

There is a complete B-cup of a−1 edges from its label to q0. In transpose notation its positive column heights through column a−1 are exactly those of W(D0). Remove columns a−1,...,1 individually down to D0. Each difference is strict, with the usual canonical sink cap-coordinate intervals nondecreasing. All preterminal states have full height, hence are present and have no outgoing C; the last label q0 is a true C-sink. Comparability forces the B directions. This proves the stated cup.

If T's label precedes S, the edge T→S is negative C, by strict reverse ideal inclusion. Prepending it to the a−1 B-cup S→q0 produces an a-cup T→q0 (negative followed by positive makes a cup turn). Together with the b+1 cap from Section 2 this gives convex K+1.

Otherwise S precedes T. Its edge is B because S has full height and cannot have C outgoing. The entire S minus T difference has cup-coordinate maximum d_(b−1)+1, no greater than the first rank of the long cap. Prepend S→T to that cap, obtaining b+2 edges, impossible by original Xcap≤b+1.

Both orders contradict the original geometry. This completes the maximal ordinary width branch. In a=b=3 it handles, for example, D0=(1,1,0) triple and D_s=(2,1,0) double under full small occupancy. The construction does not settle s<a−1, where S minus T contains an additional high bottom strip and the same rank-turn argument is insufficient.

The native exact checker independently enumerates the mandatory adjacent hole shapes, all lower connector intervals, the full return detour, all refined single-cell covers, aggregate row-jump intervals and final sink-column intervals. Every tested added small shape is verified not to be contained in any hole; full occupancy is an explicit theorem hypothesis derived from the preceding last-residue count, never a random assumption.
