# Pure-poset K17 at eight pairs: remove every profile with a positive pentagon

## Result

For a hypothetical pure-poset clique of 17 old sites on eight paid pairs, among the 27 necessary integer face profiles previously certified in b5-t8-pure-k18-controls, the 15 profiles with at least one positive-weight pentagon are unnecessary: there is a safely normalized, pure-hexagon-saturated realization with one of the remaining 12 profiles, all having no positive pentagon. This is a reduction of the open pure K17 frontier, not yet its exclusion.

Use the known exact c(t)=2t for t<=7 to rule out every normalization deleting at least one pair while losing at most two old words: it would leave at least 15 olds on at most seven pairs. Thus every hypothetical t=8,n=17 instance can be kept normalized at this budget. The normalized all-zero/all-one pure extremes remain feasible.

Among all actual pure normalized realizations of this hypothetical clique size choose one maximizing the number m of degree-two olds. This maximum exists as an integer bounded by 17; stronger known pure bounds give m<=8 in the saturated profile analysis. Apply the pure all-C hexagon contact-addition saturation of b5-pure-five-halves. These additions only affect existing degree-three olds and leave m unchanged (and the pure sign bank and n,t unchanged). If any safe normalization were to reduce the budget after an addition, the previous small-budget contradiction already excludes the clique. Thus we have a normalized saturated realization still maximizing m.

The already independently verified pure K17 face-profile enumerator gives exactly 27 necessary profiles with the following aggregate classes:

    m=7, homogeneous S count 2, homogeneous high count 0, D=0,b=0,X=3: nine;
    m=8, homogeneous S count 2, homogeneous high count 0, D=0,b=0,X=3: nine;
    m=8, homogeneous S count 2, homogeneous high count 0, D=1,b=0,X=2: nine.

We retain all prior assumptions of that enumerator (pure saturation, mixed support-cut count, exact Euler and face conditions), and now impose a genuine semantic contact-deletion argument.

## Delete the redundant positive pentagon contact

The positive pentagon has one remaining old corner, two S sides and one M side. By b5-positive-one-old-face-and-four-old-gaps, its unique old vertex U has one redundant contact: the two consecutive S words force their outer pole incompatibility, and the neighboring matching edge gives an implication from the old's other boundary literal to the redundant one. Deleting that one C wire changes neither the hidden bank nor any positive old trace.

If U has degree three, deletion makes it degree two, increasing m while preserving t,n and pure feasibility/physical planarity. This contradicts our maximal m choice. (Any subsequent normalization reducing t would already contradict the exact small-budget upper.) Hence no positive pentagon exists in the two D=0 profile classes.

In the D=1 class there is just one high-degree old of degree four; a positive pentagon, if present, must have that unique high-degree old as its only old corner. Delete its redundant C boundary edge. It lies on the simple pentagon cycle, hence is not a bridge. The old degree becomes three and m stays eight. In Q the deletion merges the positive pentagon (length five, containing two S sides and one M side) with the other incident face, whose length is at least four. The merged face therefore has length at least seven and at least two S sides and at least one M side. These side counts are exact dart counts; even if a retained S/M edge also occurred in the other face, both of its surviving boundary occurrences count. The deletion decreases D to zero and increases X to three, keeping b=0. No hidden sign or word trace changes.

Inspect the nine necessary D=1 profiles. Every one with a positive pentagon has at most one all-C hexagon. The merge itself cannot create an all-C face because it contains the retained S/M sides of the pentagon. If the sole original all-C hexagon (if any) was the other merged face, it is gone. Otherwise it remains. All high olds now have degree three, and there are no homogeneous high olds: the same two homogeneous suppressed words contain the two pure extreme states, so any homogeneous remaining word would intersect one of them. Therefore the pure contact saturation theorem can add a feasible contact to that remaining all-C hexagon if it survives. This one addition returns D to one, decreases X to two, and splits the all-C hexagon into two quadrangles. It does not change the merged long face, which is distinct and has S/M sides. (If there was no all-C hexagon remaining, no addition is needed.)

We have obtained another normalized and pure-hexagon-saturated eight-pair K17 with m=8 and either D=0 or D=1, containing a long face of length >=7 with both M>=1 and S>=2. But **none of the eighteen m=8 necessary face profiles** in the prior exact pure K17 face enumerator contains any such long face. This is a direct inspection of the frozen finite list, independently replayed before. Contradiction.

This excludes every positive-pentagon profile in the D=1 class as well, for the maximal-m saturated realization.

The remaining twelve necessary profiles comprise six of the m=7,D=0 class, two of the m=8,D=0 class and four of the m=8,D=1 class. They are a strict reduction of the previous 27, not a claim of physical realizability. In particular the argument does not assume semantic irredundancy and contact-addition saturation can always be maintained simultaneously; it uses maximal m and the explicit effect of the single high-degree deletion, followed if necessary by one pure saturation addition, and the exact profile list.
