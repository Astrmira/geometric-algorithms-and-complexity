# Beyond tightness: bad-color slack, mandatory split obstructions, and an arbitrary-size pendant-length paid lower

## 1. Results

Work in the unrestricted actual signed-pole one-disk model, with complete k-partite demand H (k>=3), prescribed feasible circular color order, all old roots distinct, no new direct old-old comparisons. Hidden comparisons are arbitrary. Every feasible order is noncrossing and has at most two maximal runs per color.

Construct its **full chord dual tree T** as follows: for each split color draw a chord between one old representative in each of its two runs; for each long unsplit color draw a chord between two consecutive old roots of its one run. All chords are disjoint in the disk by the color-order condition. They induce a region dual tree T. Long unsplit chords cut off separate empty caps. Put

    B(T) = sum_(v in T) max(0, deg_T(v)-2).

Equivalently B(T)=sum_F max(0,d_F+L_F-2), using the split-only regions of the earlier regional-tree theorem. If T has at least two vertices, B(T)=number of leaves minus two. Define B(T)=0 when T has no edge. Let H_L denote the set of chord edges of split colors having a long run (thus at least three original roots), and m_L=|H_L|.

For any realization with t paid pairs, let its slack be s=t-(k-1)>=0. Then:

1. There exists a subset D of original multi-color chord edges, with H_L subset D and |D|<=s, such that

                  B(T/D) <= s,

where T/D is the region tree obtained by contracting precisely those edges. This is a necessary condition in the unrestricted network, not a tree-sign realization assumption.
2. In particular

                  s >= max(m_L, ceil(B(T)/2)).

3. If B(T)>0 and every leaf-to-first-branch path of T has length at least r>=1 (number of tree edges), then

                  s >= ceil(r B(T)/(r+1)).

More sharply, if u_1<=...<=u_ell are these pendant path lengths for every original leaf, then for s<B(T) one needs

                  u_1+...+u_(B(T)-s) <= s.

This follows solely from the actual signed geometry and a combinatorial degree identity on T, not an average-case assumption.
4. For every feasible circular multipartite order, t_min=k-1 **if and only if** B(T)=0 and H_L is empty. Thus the preceding tight classification now also covers arbitrary long split runs.
5. If all split runs are singleton, the prior actual regional trivalent-tree construction gives t_min<=k-1+B(T). Together with (2) this is exact at B=0,1; together with (3) it is exact for arbitrary B>0 whenever every pendant path has length at least B(T). These include unbounded branching dual trees and not only small template instances.

The independent physical localization lemma from b5-circular-multipartite-tight-branching-analytic-classification-proof.md is a premise: for any retained set with two-root colors having pairwise distinct common direct actual poles, cutting along their two-spoke arcs and summing exact consecutive-block local lower bounds gives t>=k-1+B of that chord dual. The lemma permits distinct common poles that are the opposite endpoints of the same matching pair. We use the complete force-group conditioning theorem from the arbitrary-H coloring proof, not any tree normal form.

## 2. Slack accounting produces common poles for all but at most s original colors

First perform productive reduction to a satisfiable hidden bank if needed. If any coordinates are globally fixed, delete the fixed coordinates (with their forced values understood), retaining the exact graph: any demand route between feasible words avoids such coordinates, and no extra incompatibility is introduced. The sharp coloring bound means these preliminary deletions consume only available slack. From now on the number of remaining flexible pairs p_i and the number of nonempty remaining original colors k_i satisfy p_i>=k_i-1, and define remaining slack s_i=p_i-(k_i-1).

As long as at least three colors remain, apply the independent forced-sign group theorem. Select an actual literal h whose old roots forcing h-negative form an independent set F_h. This group is contained in one remaining color class (or empty). Condition its opposite q-negative. The exact conditional deletion theorem allows deleting all newly fixed pairs and the old roots F_h, retaining the exact complete multipartite induced graph on the other roots. At least one pair becomes fixed; let a_i>=1 be the number deleted. Put delta_i=1 if this deletes one whole remaining color, and delta_i=0 otherwise. Then

                  s_(i+1) = s_i - (a_i-delta_i).

This is exact because we need not delete any remaining flexible paid coordinate. Every term a_i-delta_i is nonnegative, and the stage cannot violate the universal coloring bound. The process must eventually reach exactly two nonempty colors: each step deletes at least one paid pair, while a graph with at least three colors needs positive budget. We stop there.

Mark an original color **bad** the first time a nonempty proper subset of its current roots is deleted (delta_i=0), or the first time its entire remaining color is deleted in a step fixing at least two pairs (delta_i=1,a_i>=2). Empty force-set deletions need not mark any color. At each step at most a_i-delta_i new bad colors are marked: a partial deletion costs at least one slack, and an entire deletion with a_i>=2 costs at least one. A color marked once stays marked.

Every unmarked color deleted before the two-color stage has all its original roots in its single whole-color deletion, fixing exactly one pair (a_i=1). The chosen literal h has no incoming implication from another surviving coordinate: q conditioning would otherwise force the complement of that incoming literal and fix an additional coordinate. Hence each old word forcing h must directly require h, by binary-clause unit entailment. In particular all of that color's original roots have the same actual direct h pole. All these good distinguished poles are distinct because their actual pairs are deleted at different stages. No condition/substitution step has created an edge, so they are original physical contacts.

It remains to bound the number of newly bad colors in the final two-color stage by its remaining slack p_f-1. Its circular order is noncrossing, because deleting original roots from a noncrossing color partition cannot create four alternating representatives of two colors.

### 2a. The final two-color, one-pair case

If p_f=1, both classes have nonempty words and must conflict across classes, so no word is empty and none requires both signs. All surviving roots of the two classes directly require the two opposite actual poles, one sign per class. The same sign must be used throughout a class by pair compatibility. Any previously unmarked original color still has all its roots, so its corresponding pole is a common original direct contact. Assign both unmarked colors their respective signs if needed. They are distinct actual poles of the final pair, disjoint from all earlier deleted-pair distinguished poles. There are zero newly bad colors, as required when p_f-1=0.

### 2b. A two-pair nonalternating bipartite lemma

If p_f=2, at least one of the two remaining colors has one actual pole directly required by every root of its class.

To prove this, suppose neither class has a common direct pole. Each class has a common hidden witness by the 2-clause unit pair-consistency theorem: the union of its individually nonempty words is consistent because every pair of same-color words is compatible. In a chosen witness for the first class the two negative signs can be named p,r of the two distinct pairs. Every word of the class is a nonempty subset of {p,r}, since an empty word could not conflict with another color in a no-direct network. Absence of a common direct sign forces the presence of a singleton word {p} and a singleton word {r}. Similarly the other class's witness has two signs, each appearing as a singleton word. Its signs cannot share either p or r, because that would give two equal singleton words of distinct colors with nonempty overlapping traces. Therefore they are q=bar(p), w=bar(r).

The cross incompatibilities of {p} with {w}, and {r} with {q}, give implications p->r and r->p. In a two-coordinate bank no implication path from p to r can traverse q or w: p and r have a joint feasible witness. After removing repeats it must be the direct implication p->r, provided by the actual comparator q--r. Likewise the other implication forces actual comparator w--p. Together with the actual matching edges p--q and r--w, these are a genuine simple physical four-cycle

                        p -- q -- r -- w -- p.

The four selected singleton old roots directly attach to its four different vertices, two of one color at p,r and the others at q,w. All old roots are on the disk rim and the simple hidden cycle is in its interior. Their four disjoint old-contact spokes must lie in the exterior annulus of that cycle (a spoke starting on the interior side cannot reach the rim without crossing the cycle). Disjoint arcs between the two boundary contours of an annulus preserve their cyclic order, up to reversal. Hence the four selected old roots alternate colors around the outer boundary, contradicting the original noncrossing order. This proves the lemma. Additional comparators or old contacts do not help, as the actual cycle and its four actual spokes are still present.

Consequently at p_f=2 choose one such common-pole color. If it was unmarked, this pole is a common original contact, and mark the other unmarked color bad if necessary. If that first color was already marked, at most the other color needs a new bad mark. In all cases at most one new bad color is marked, exactly within slack p_f-1=1. The selected pole lies on a surviving final coordinate, hence is distinct from all earlier good poles. We do not need to assign both final colors common poles in this case.

If p_f>=3 simply mark both remaining colors bad if unmarked; at most two new marks fit within p_f-1>=2.

Summing all stage charges and this final-stage charge, plus any preliminary fixed deletions, proves that at most the original s colors are bad. Every unmarked original color has one actual common direct pole on all its old roots, and these distinguished physical poles can be chosen pairwise distinct. This holds for arbitrary slack, with no assumption on the hidden comparison graph's topology.

## 3. A long split color is necessarily bad

Suppose a split color A has at least three original old roots and a common actual negative requirement p directly contacted by every such root. Consider the physical star of those contact spokes. If it has r>=3 old leaves in their circular order, its complement in the disk has exactly r gap chambers, each meeting just the two consecutive leaves bounding its open rim gap (by successive Jordan crosscuts or the elementary rooted-tree contour lemma). As A has exactly two nonempty circular runs, exactly two such gap chambers contain other-color old roots on their open rim gaps. The actual mate q of p lies in one chamber, because its actual matching edge leaves the star at p and cannot cross a spoke.

Choose one of the two occupied chambers F not containing q. It has only its two neighboring A leaves on its boundary. Since r>=3, an A old root X exists not incident to F. Choose any other-color old root Y on F's open rim gap. Their demanded signed conflict path must enter F through p, since its only interior entry across the star is that actual pole, without crossing edges or using another old endpoint internally. But the path oriented from X, which directly requires p-negative, can traverse this paid coordinate only in the direction p--q (negative pole to its mate), never q--p: the latter would force X to require q-negative as well, impossible for its nonempty trace. The traversal p--q puts it in a chamber different from F, not into F. A later entry via p would repeat the visited paid coordinate. A purported entry into F by a comparator after q--p would use the disallowed reverse sign direction. Thus no such signed path exists. Contradiction.

This proof is independent of tight budget and of the disjoint-chord localization. It uses all original roots of A simultaneously, including at least one root not adjacent to the chosen occupied gap. Hence any split color with a long run lacks a common direct pole across its original roots and must be among the bad colors of Section 2. There are at most s bad colors, so immediately s>=m_L. For s=0 the prior tight pivot bound is now strengthened to rule out every long split run, not merely the branching obstruction.

## 4. Contract bad-color chords and apply the actual localization bound

For every good multi-root original color retain the two representatives used to define T. For every bad multi-root original color retain just one arbitrary representative, and for every singleton retain its root. This is an actual induced old-site deletion: all k distinct colors remain, and their original pair demands survive with the same paid budget. The good multi-root colors have distinct original physical common poles on these retained two roots, by Section 2. Use the independent crosscut localization theorem for this retained disk network.

Let D consist of the chord edges of the bad multi-root colors. Then |D|<=s and H_L subset D. Removing a chosen noncrossing chord merges precisely its two incident region disks; doing this for every edge D contracts those edges in the full dual tree T. Removing its discarded old endpoint makes no further change to the remaining crosscut incidence. The retained good color crosscut system (drawn through their actual distinct common poles) has exactly that dual tree T/D: as with the original split/long chord system, disjoint crosscuts with the same endpoint pairs have the same region incidence determined by their boundary arcs. The deleted old roots create no crosscut or interior transit. Thus the actual localization theorem and exact local consecutive-block lower yield

                  t >= k-1+B(T/D),

so B(T/D)<=s as claimed. This is not a claim that all bad colors are removed along with some hidden coordinate in the original network. We keep the original paid pairs, and only remove redundant old representatives to obtain a valid lower bound. The slack accounting supplies common poles, while the region-summed lower uses original physical pair counts.

## 5. How much can contracting chord edges reduce branching?

Assume T has at least two vertices; if B(T)=0 the branching part is trivial. For each connected contracted component S of the forest (V(T),D), including singletons, let

    l(S) = number of original degree-one vertices in S,
    b(S) = sum_(v in S) max(0,deg_T(v)-2).

The quotient degree of S is the number of boundary edges of that connected subtree. Since the original tree contributes exactly |S|-1 edges within S,

    deg_(T/D)(S) = sum_(v in S) deg_T(v) - 2(|S|-1)
                = 2+b(S)-l(S).

This remains true if the entire tree is contracted to one vertex with quotient degree zero. (For the trivial original one-vertex tree simply take B=0 separately.) Therefore the exact loss in branching correction is

    B(T)-B(T/D)
      = sum_S [b(S)-max(0,b(S)-l(S))]
      = sum_S min(b(S),l(S)).

It also follows directly by considering one tree-edge contraction that the branching correction decreases by at most one: for degrees d_1,d_2>=2 it is unchanged, for a leaf next to degree d it drops by at most one, and for the lone edge both are degree one with zero correction. Hence B(T/D)>=B(T)-|D|>=B(T)-s. Combined with Section 4, this gives s>=ceil(B(T)/2) and the bound in Result 2.

When B(T)>0, every original leaf has a unique path to its first vertex of degree at least three. These pendant paths have pairwise edge-disjoint interiors and in fact disjoint edge sets: until that first branching vertex, all their intervening vertices have degree two, so two paths from distinct leaves could only meet at a branching vertex, not share an edge. If a contracted component S contributes positive loss, it contains an original leaf and a branching vertex. For each original leaf in S the entire pendant path to its first branching vertex is within S and has all edges in D, since S is connected in the original tree and contains some branch. Charge min(b(S),l(S)) distinct such leaves to the loss. Across components the charged leaves are distinct and their pendant edge sets are disjoint. Thus if the loss is J then D contains the full pendant paths of at least J distinct original leaves.

Let the ordered pendant path lengths be u_1<=...<=u_ell. Then

                  u_1+...+u_J <= |D| <= s.

By Section 4 J=B(T)-B(T/D)>=B(T)-s. If s<B(T) this implies the asserted prefix-length inequality. In particular if each u_i>=r, then J<=floor(s/r), so

                  s + floor(s/r) >= B(T).

For integer s this is equivalent to s>=ceil(r B(T)/(r+1)). These inequalities require no special location of the bad colors; the marked condition H_L subset D can sharpen them further if some bad chords are not cheap leaf-limb contractions.

## 6. Consequences and infinite exact families

When s=0 the necessary condition gives D empty, H_L empty, and B(T)=0. Conversely if H_L is empty and B(T)=0, all split runs are singleton and the prior trivalent regional construction attains k-1+B(T)=k-1. Therefore the sharp-budget decision is fully classified for arbitrary feasible circular multipartite orders, including long split runs.

If all split runs singleton, the same known construction attains t<=k-1+B(T) for every tree. For B=1 any positive required slack is exactly one. More generally if every pendant limb length r is at least B(T), the lower s>=ceil(r B(T)/(r+1)) is at least B(T), so the construction is optimal for these arbitrarily large branching instances.

For example take a star of ell>=3 arms and subdivide every arm to have length r>=ell-2. Use that tree as the split-chord dual. Such a dual is realized by a noncrossing set of pairwise disjoint endpoint chords: starting with one disk, iteratively attach a desired leaf region by drawing a new chord in a free boundary arc of its parent region. Distinct chord endpoints leave local open rim arcs for further additions. Assign one distinct split color to each chord's two endpoints and one singleton color in each final leaf region. Every split chord has distinct colors on both sides, since each component of a tree after deleting an edge contains a final leaf. Hence its endpoints occupy distinct maximal runs, there is no alternating color pair, and all split runs are singleton. Internal regions may contain no original singleton colors. In this r-subdivided star k=ell*r+ell and B=ell-2, so the unrestricted exact price is

                         ell*r+2*ell-3.

The result covers arbitrary ell and arbitrarily long arms. For smaller limb lengths it gives the stated nontrivial lower, not necessarily the exact tree-construction price. In particular no unrestricted normal form asserting all optimal networks are trees is used or claimed.
