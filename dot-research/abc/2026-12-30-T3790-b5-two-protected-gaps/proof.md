# Two protected split gaps eliminate all direct savings; stronger general region lower and exact low-excess families

## 1. Statement of the auxiliary two-gap theorem

Keep the original actual planar signed-pair disk model, with distinct old terminals all on the marked rim, actual paid matching pairs, arbitrary hidden comparators, and no old internal transit. Direct old-old comparisons are allowed only where stated. The exact demand is complete k-partite, k≥4. Two distinct colors A,B each have exactly two old roots, and every other color has one old root. Their cyclic order has the form

  A_1, X, A_2, Y, B_1, Z, B_2, W,

where X,Z are nonempty lists of ordinary singleton-color roots, Y,W are possibly empty lists of other ordinary roots. All lists consist of distinct colors. **No direct comparison is allowed within either protected gap** A_1,X,A_2 or B_1,Z,B_2, including their boundary endpoint edges. Other permitted direct comparisons are unrestricted except for plane geometry and the exact demand.

Then

  t ≥ k−1.                                                   (8)

Thus direct edges confined outside two disjoint protected split gaps give **no** saving below the original circular chromatic lower. This is a different, stronger restricted-geometry result than the preceding one-protected-gap lower t≥k−2. In the present two-split singleton-occurrence family the bound is attained: the split dual is a path with no long unsplit colors, so the established T2010 construction costs k−1 without any directs. The theorem also applies as a lower if there are additional split colors, provided these two protected gaps are disjoint and nonempty after selecting one representative per other color. Feasible noncrossing partitions have that property whenever the two chosen gaps initially each contain other colors: no other color can straddle one such gap, so at least one selected representative remains within it. Actual hidden paths among retained roots survive deletion of other old roots. This broader use will be applied to local region components below.

## 2. Preliminary tools and base

We use precisely the ordinary direct-clique T1660 tools and the preceding analytic single-protected-gap theorem:
- A relative-minimal physical contact stock is obtained by deleting direct old-to-hidden contacts whenever every demanded pair lacking an actual direct wire retains its hidden conflict. Nonempty individual and same-color joint witnesses persist. Each remaining literal contact p at any root O is essential for some required pair O,Q without a direct edge, and deletion makes the reduced word compatible with Q. Thus Q is incompatible with p and there is an actual hidden conflict path O–p–q...Q starting through p and its matching edge to q. O's other requirements are jointly compatible with q.
- Actual hidden conflict routes between words compatible with one literal avoid that entire paid coordinate. Further, a route from an initial literal h is coordinate-disjoint from any conflict route between two words compatible h, by the opposite-sign prefix/suffix argument. A forcing path to a literal p has every entered sign implying p. It is disjoint from a conflict route whose two initial required literals are separately compatible with q=bar(p), since otherwise one of those two forces p. These are the established signed avoidance facts.
- A direct conflict route has no interior coordinates and is physically disjoint from another route with distinct endpoints.
- The one-protected-gap theorem proved in the preceding bundle applies whenever only one color has two old representatives and its chosen nonempty gap has no direct edges.
- Actual circle clique capacity with unrestricted directs is t+3. Selecting one representative of B in the present two-gap graph and applying the one-gap theorem gives t≥k−2. It therefore suffices to exclude t=k−2.

When k=4 there are exactly two ordinary roots, one in each protected gap, and Y=W=empty. The only possible direct comparisons are A_2–B_1 and B_2–A_1. (A nonconsecutive chord would separate two roots of distinct colors, as usual.) For arbitrary productive stock on t=2 paid pairs, select common feasible Boolean witnesses for each of A,B and the two ordinary colors. They are pairwise distinct because for every pair of these four colors some demanded pair lacks a direct edge. Hence they are all four assignments of the two-bit cube. For each of the six old roots, every other color has at least one root lacking any direct wire to it, including the other occurrence of either split color. Its requirements must exclude all three other-color witnesses, so it necessarily contacts both paid coordinates. The actual contracted contact graph would have both coordinate supports containing all six old roots, an impossible four-alternating-star condition. Thus k=4 is excluded. We induct on k≥5 below.

Every actual direct edge is between cyclic neighbors here: a nonconsecutive direct chord has nonempty gaps on both sides, and unless the total old count is four, these gaps contain a demanded cross pair. Indeed if all cross pairs were nonedges then every root in both gaps would have the same repeated color, one occurrence on each side, so there would be no other roots. Here there are k+2≥6. A root lying strictly inside a protected gap has no incident actual direct comparison. Each of A_1,A_2,B_1,B_2 has at most one possible direct neighbor, on its unprotected side. Other roots have the usual at most two rim-neighbor direct edges.

## 3. Induction: singleton hidden-word cases

As in the one-gap proof, all words contain at least one hidden contact: every ordinary root in a protected gap has non-direct demands, every split root has demands into its protected gap, and a remaining ordinary root has demands to protected-gap roots. Work with a relative-minimal productive stock at t=k−2.

### 3a. One of the four repeated roots has a singleton word

Suppose O=A_1 directly requires only p. Its same-color partner A_2 is compatible p. All other-color roots incompatible with no direct edge to O force q. The only possible other compatible root is O's immediate unprotected rim neighbor R in the complementary gap. If such R were compatible p, choose Q strictly between A_2 and R along the large gap complementary to X: it exists since that complementary gap includes the whole other protected split B_1,Z,B_2. Q has no direct edge to O. The demanded O–Q hidden route starting through p alternates with the demanded A_2–R route between two words compatible p, so they would be physically disjoint with alternating endpoints. Contradiction. Thus all other colors force q. 

If A_2 is compatible q, delete O and the whole paid pair. All remaining roots' words are compatible q, so all demanded hidden routes survive, direct comparisons are unchanged, and all individual / joint witnesses restrict. The result has k colors, only B repeated, B's nonempty protected gap unchanged, and at most k−3 pairs. The one-gap theorem requires k−2, contradiction.

If A_2 is incompatible q, it forces p. Its physical forcing path to p together with O–p gives a simple crosscut between the two A roots. An ordinary root of X and one ordinary root outside that A gap are distinct colors, both force q, and their required conflict route (hidden or direct) is disjoint from the whole forcing path/crosscut. This contradicts alternating endpoints. Hence repeated roots cannot be singleton words.

### 3b. An ordinary root in a protected gap is singleton

Let O in X directly require p. Since its color is singleton and no direct edge incident to it is allowed there, every other root forces q. Delete O and the whole paid pair. All other hidden conflicts avoid that pair and all direct wires/witnesses remain. If X still has an ordinary root, both protected gaps remain and the resulting k−1-color graph uses at most (k−1)−2 pairs, contradicting induction.

If X becomes empty, the two A roots are consecutive in the remaining rim. Insert the direct A_1–A_2 comparison in a thin boundary collar along this newly empty gap, avoiding all retained edges except its own endpoints. The two A occurrences now count as two distinct singleton colors. The resulting graph has k colors (delete the ordinary color O, then split A into two colors), only B repeated, and B's nonempty protected gap unchanged because the two original protected gaps were disjoint. All original and newly added direct edges lie outside B's gap. The one-gap lower k−2 contradicts its t'≤k−3. The Z-gap case is symmetric.

### 3c. An ordinary root outside both protected gaps is singleton

Suppose O requires p, with mate q. Every p-compatible root other than O must have a direct edge to O. There is at most one actual such root R. If both adjacent rim neighbors were compatible p, they must be distinct colors: the two occurrences of A (or B) cannot be O's two neighbors outside its protected gap, since the complementary interval includes the other protected split and is not a singleton. Their demanded route alternates with the demanded O–Q route starting p for an ordinary or repeated root Q between them in the rim order cut after O. Such Q is not a direct neighbor; signed avoidance contradicts the alternation. Thus R is unique if present.

If R exists and is incompatible q, it forces p. R cannot belong to either repeated color: its same-color mate is not O's other rim neighbor (as just noted) and must force q, violating their compatibility. A discarded R is thus an ordinary root outside both protected gaps.

Apply the T1660 physical singleton contraction: discard R if incompatible q and otherwise keep it; delete edges incident p other than O–p and M_pq; contract O–p–q to the old root O at its boundary position, with q's comparator fan retained. All surviving roots other than O are compatible q, so their hidden demands avoid the deleted pair. O's former hidden routes start O–p–q and become its new valid old-to-old routes, possibly immediately direct. New direct edges are incident O and hence demanded (its color is singleton), and the two repeated colors retain their compatible joint word witnesses. The result is an exact actual plane demand realization. New direct edges can only be consecutive in the remaining rim, so none enters the interior or endpoints of either protected gap, because O stays outside both and neither split is removed.

If no R was discarded, retain k colors and t'≤k−3; select one representative of B and apply the one-gap theorem to A, contradiction. If R was discarded, only an ordinary outside color is lost, both protected gaps remain unchanged, and induction on k excludes t'≤(k−1)−2. This closes all singleton cases.

## 4. Induction: no singleton words and an overloaded ordinary-contact pair

Call a root **ordinary** when its color occurs once. There are k−2=t ordinary roots. Each now has at least two actual direct contacts.

Every signed pole has at most two ordinary contacts. This is exactly the star-gap relative-minimality argument from the preceding one-gap proof, repeated for clarity: select ordinary p-contact spokes at a pole p; if at least three, its mate q lies in the unique chamber between two consecutive selected leaves U,V. For every essential p contact of an ordinary O, its incompatible non-direct witness Q must lie in that open gap (the route O–p–q...Q cannot cross another chosen spoke, revisit p or transit an old root after q). If O is any third ordinary p-user, its O-source p route to Q alternates with U–V, which is demanded (distinct singleton colors) and between p-compatible words. Signed avoidance forbids the intersection. Thus all ordinary p users must be the two gap endpoints.

Suppose there is a pair p,q where p has two ordinary contacts U,V and q has **any** old contact W (ordinary or repeated). Retain these three actual spokes and the actual matching edge; if desired ignore other spokes for the chamber argument. The resulting actual tree has disjoint old leaves U,V,W and the three gap chambers. F_p is the unique chamber between U,V. Every other p-compatible root conflicts with both U,V (ordinary colors), so must lie in F_p by pair-avoiding paths to both anchors.

First we show that no other **ordinary** root X' is p-compatible. Such root in F_p conflicts with W (regardless of W's color). If it were also q-compatible, that conflict path would avoid p,q and could not reach W across the chamber boundary. Hence it forces p. The two-anchor refinement from the one-gap proof applies: because an extra X' lies between U,V and W outside, U,V are not consecutive and have no direct wire. Their hidden conflict route uses two requirements different from p and both compatible with q, by relative-minimality witnesses for the respective p contacts. The resulting U–V crosscut in F_p separates X' from the inner tree arc U–p–V. X''s forcing path to p cannot cross it by signed avoidance (its entered signs imply p; U–V's two endpoint requirement signs are compatible q), contradiction. Thus no extra ordinary root is p-compatible.

Since k≥5 there is some ordinary root Y' other than U,V. By the preceding paragraph it is q-compatible and not in F_p (if it were there and distinct from W, its demand with W would be impossible; if it equals W it is a tree leaf outside F_p). A nonordinary extra p-compatible root X'' in F_p also cannot be q-compatible: it has a required conflict with Y' (ordinary), which would be disjoint from the pair and unable to leave F_p. It therefore forces p, and the same two-anchor refinement excludes it. Thus the p-compatible group is exactly U,V, even when W is a repeated-color root with an unselected same-color mate.

All other roots are q-compatible. Their demanded routes avoid p/q. If W is nonordinary, the ordinary Y' is not a tree anchor and its chamber contains W and every other nonanchor, since all must conflict with this ordinary Y'. If W is ordinary and there is another ordinary nonanchor, use that nonanchor in the same way. If W is the only remaining ordinary root, there are still both repeated color pairs A and B among the other roots. Nonanchor roots cannot occupy two distinct chambers: every two roots in different chambers would have to be a nonedge because their demanded routes cannot cross T_0 without p/q; the graph on these four nonanchors has two distinct color classes, so no nontrivial partition into chambers can have all cross pairs same-color. They therefore all occupy one chamber incident to W. In every case the entire q group localizes in one chamber.

Because U,V have no singleton word and p alone conflicts with every root outside their two-root group, they cannot have a direct comparison: if they did, every other requirement of U or V would be redundant in the relative-minimal stock. Thus their demanded U–V hidden route uses at least one additional paid pair besides the separating pair p,q, within F_p. Remove U,V and retain the chamber of the q group, deleting at least two paid pairs. All remaining hidden demands localize in it, all direct demands and same-color joint witnesses are preserved, and the actual old boundary order is the induced one as before.

The deleted U,V are both ordinary roots. If both protected gaps remain nonempty, the result is the (k−2)-color problem with at most (k−2)−2 pairs, contradicting induction. If precisely one protected gap is emptied, insert a consecutive direct comparison between its now adjacent split occurrences. The other split gap remains nonempty and protected, and the graph has k−1 colors after deleting two ordinary colors and splitting that one old color into two. It uses at most k−4 pairs, contradicting the one-gap lower k−3. If both protected gaps are emptied, add both consecutive split direct comparisons, which are in disjoint empty boundary collars. The result is a full clique on k old roots and at most k−4 pairs, violating the unrestricted-direct lower k−3. Thus this kind of overload is impossible.

## 5. The remaining residue: actual ordinary contact cycles

We may now assume no actual coordinate has two ordinary contacts at one pole and any old contact at the other pole. In particular no coordinate can have three or more ordinary contacts: by the preceding at-most-two ordinary-per-sign lemma that would be precisely an excluded overload.

The total ordinary contact count is at least 2(k−2)=2t, while each paid pair contributes at most two ordinary contacts. Consequently equality holds: **every ordinary old root directly contacts exactly two distinct paid coordinates, and every coordinate has exactly two ordinary contacts** (necessarily to distinct ordinary roots; a word cannot directly contact both opposite signs of one pair).

Contract all physical matching edges and retain only the ordinary roots, the coordinate vertices and their ordinary contact edges. Every vertex is degree two, so this is a disjoint union of simple even cycles, alternating old ordinary roots and actual contracted coordinate vertices. It is simple because a root has at most one edge to a paid coordinate. Each cycle is an embedded Jordan curve, with all its ordinary roots on the original disk rim and all its coordinate vertices in the open disk. The order of its old roots along the cycle is its circular rim order. To see this, an edge path between successive old roots of the cycle (with its one intermediate coordinate) is a proper crosscut. If its two roots were not consecutive among that cycle's rim roots, the other branch of the same cycle from one endpoint to the other would have to visit old cycle roots on both sides of the crosscut, contradicting its disjointness. For two old roots the cycle has two such crosscuts with the same endpoints; this case has the same conclusion about exterior gaps.

The exterior of the cycle within the original disk is partitioned into one disk cap for each open gap between consecutive old roots of that cycle, bounded by the corresponding rim arc and its **single** two-edge coordinate path. The cycle interior contains no other rim old root. This follows by the Jordan crosscut rule applied to its edge paths, and is valid for a four-cycle with two old roots. The cap boundary other than the rim has exactly the two ordinary old anchors and the one coordinate vertex of that edge. Thus any additional old root x on the rim not belonging to this ordinary cycle is in one open cap gap of that cycle. A direct physical comparator from x to any coordinate of the cycle, after matching contraction, must end at the unique coordinate j of this cap. It cannot reach a coordinate of a different cycle edge without crossing the Jordan crosscut or using an old root internally. Consequently:

(i) Any additional old root contacts at most one coordinate of any given ordinary cycle.

(ii) If x belongs to a cycle's gap at anchors U,V with boundary coordinate j, then any demanded **hidden** conflict route from x to either U or V must visit the paid coordinate j. Indeed, after matching contraction it is a plane walk which can leave this gap only through its boundary coordinate or a boundary old root. No other old root can be used internally. If it ends at U (or V) without previously leaving the gap, its last old comparator must be from one of that ordinary root's precisely two cycle coordinates. The other coordinate lies on the other adjacent cycle edge, not in the closure of this cap. Therefore it uses j. If it reaches that other coordinate before its endpoint, it already had to leave the gap through j. The actual signed route traverses the matching edge of any coordinate it visits, so its two endpoint words force opposite signs at j.

Now choose any extra repeated-color root x (one of A_1,A_2,B_1,B_2). Its word contains at least two direct contacts by the no-singletons case. It has at most one possible actual direct neighbor, because its protected-gap side forbids direct comparisons. Consider any coordinate j contacted by x, and the two ordinary anchors U,V of the ordinary cycle edge at j (x must lie in that gap by (i)). It demands conflicts with both U,V.

If U,V contact the same physical sign at j, then x cannot contact their opposite sign (this is the previously excluded two-ordinary-anchor overload with an extra old contact on the mate). If x contacts their same sign, no hidden conflict route to either U or V is possible, since every such route must visit j by (ii) and demands opposite forced signs there. It would need two actual direct neighbors, impossible. Thus the anchors have opposite physical signs.

Exactly one of the two anchors now has the same direct sign at j as x. Its demanded conflict cannot be hidden by (ii), hence that anchor must be x's actual direct neighbor. Since x has at most one actual direct neighbor, **all coordinates contacted by x must contain that same ordinary old root among their two ordinary contacts**. But that ordinary root's two coordinates are in its one ordinary cycle, and x can contact at most one coordinate of that cycle by (i). This contradicts its at least two contacts. The residue is impossible, which completes the induction and proves (8).

The key cycle argument is about the actual plane graph of ordinary contacts after contracting paid matching edges. It does not assume hidden comparators stay within any particular ordinary cycle, and hidden paths may otherwise be arbitrary. Step (ii) is exactly why an actual hidden path that ends at an ordinary anchor cannot evade the relevant coordinate through its other contact: that other coordinate lies on a different cycle edge outside the cap.

## 6. Strengthen the additive region lower with two exposed protected leaves

Return to the original no-direct feasible circular complete multipartite model, with full chord dual T (original split edges plus artificial long-unsplit cap leaves), B=Σ max(0,deg_T−2), b=#branch vertices, H_L mandatory long-split edges, and paid slack s=t−(k−1). Choose the actual good split cuts and the set D of bad original split edges as in T2120. Keep all bad split roots when localizing, as in the preceding direct-gap/additive-region proof. Each region corresponds to a connected component C of the original split dual using edges D. The exact local full tree T_C preserves the original degrees at these region vertices; every good cut boundary becomes an artificial long-unsplit cap, and original long unsplit cap leaves remain. Let
- B_C and b_C be the sums of full-tree vertex excess and branch-vertex count within C;
- q_C be its number of uncut long color blocks (external good split boundary markers + internal original long-unsplit cap leaves);
- l_C be the number of original full-tree eligible leaves lying in C (degree-one original split regions with no long-unsplit cap);
- k_C,t_C,s_C=t_C−(k_C−1) as in that localization.
For B>0, the full tree has no isolated vertex, and the connected-component degree identity gives

  q_C−2 = B_C−l_C.

As established previously, Σ B_C=B, Σ b_C=b, Σ(k_C−1)=k−1, and Σs_C=s.

If C contains an internal D edge to an original eligible leaf, that bad split color has a local gap with precisely original short single-run colors of that leaf, and **no** good-cut long marker or long-unsplit color. It is a protected gap in the following lower argument. If l_C≥2 and C is nontrivial, at least two such internal split edges exist, and they have different split colors except for the trivial original tree of two vertices (then B=q_C=0 and the claimed lower is trivial). Their leaf gaps are disjoint, with at least one ordinary root in each. Both occurrences of every such chosen bad split can be retained; all other bad splits can be reduced to one root each, without losing any colors or emptying the chosen leaf gaps. Keep two consecutive representatives of every one of the q_C long uncut color groups. Add direct comparisons between the members of those consecutive pairs in thin actual boundary collars, as in the established T1960 induced-clique lower. All these added direct edges are outside the one or two selected protected leaf gaps. The resulting auxiliary graph has k_C+q_C colors and the selected one or two split colors; all others are singleton.

If we selected one protected split, the previous (4) gives t_C≥k_C+q_C−2. If two, the new (8) gives t_C≥k_C+q_C−1. Combine with the usual local bound t_C≥k_C−1+max(0,q_C−2). For a component with l_C=0 there is no additional correction. If a component is a single original eligible leaf with l_C=1 but no internal D edge, q_C=1 and the formula below gives zero, so no nonexistent bad split is used. For nontrivial components every eligible leaf inside it has its incident edge contracted, as explained. Thus the general true necessary local bound is

  s_C ≥ max(0, q_C−2+min(2,l_C))
      = max(0, B_C−l_C+min(2,l_C)).                         (9)

In the exceptional whole tree consisting of a single isolated vertex, B=0 and the trivial nonnegative slack bound covers the case without using the displayed degree identity. In particular, contracting one or two eligible leaves in one component cannot reduce that component's full original branch-excess lower at all. Sum (9) over C. This strengthens the preceding one-exposed-component B(T/D)+E(D) condition; combine it as before with all old local T2120 lower bounds and the additive component partition.

## 7. General strengthened lower and exact low-excess families

**Theorem.** In the original unrestricted no-direct circular complete multipartite model,

  s ≥ min(B, ceil((B+b+1)/2))  when B>0;                    (10)

for B=0 the basic nonnegative slack applies. This includes arbitrary long split runs. It strengthens the preceding ceil((B+b)/2) bound whenever B+b is even and B is larger than that previous value, without worsening it otherwise.

Proof by induction on b. Assume s < min(B,ceil((B+b+1)/2)), so s<B. Choose actual D and local component stocks as in Section 6. If no single component contains all b original branch vertices, each local b_C<b. Since T_C preserves its original branch degrees, applying induction to these exact local stocks yields

   s ≥ Σ_C min(B_C, ceil((B_C+b_C+1)/2))

for terms with B_C>0, and 0 for the rest. We need verify this sum is at least min(B,ceil((B+b+1)/2)); one cannot simply sum the unconstrained half expressions when some B_C=b_C. Instead use the deficit form

  min(B_C,ceil((B_C+b_C+1)/2))
   = B_C − max(0, floor((B_C−b_C−1)/2)).

Write h_C=B_C−b_C≥0, h=Σh_C=B−b. For any nonnegative integer h_i, the function f(h)=max(0,floor((h−1)/2)) satisfies Σ f(h_i) ≤ f(Σh_i): if at least one term is positive, summing its (h_i−1)/2 lower integer parts subtracts at least one from the total numerator, and if no term positive the inequality is immediate. Thus Σ local minima ≥B−f(h)=the claimed global minimum. This contradicts the assumed s. This explicitly handles the truncation at B_C in subcubic local trees.

Therefore some component C contains all b branch vertices, B_C=B. Its internal D edges connect at least b original branch vertices and l_C original eligible leaves, so |D_C|≥b+l_C−1. By (9), if l_C≤2 then s_C≥B, impossible; hence l_C≥3 and s≥s_C≥B−l_C+2. Therefore l_C≥B−s+2, and

   s ≥ |D| ≥ |D_C| ≥ b+l_C−1 ≥ B+b−s+1.

It follows that 2s≥B+b+1, contradiction. This closes the induction. The case of no local branch vertices uses only nonnegative slack, and the case b=1 is the same single-component argument.

Consequently if the full region tree has B−b≤2 (so at most two total units of branch excess beyond all trivalent branches), (10) gives s≥B. With singleton split runs the established T2010 upper equals k−1+B and is therefore unrestricted exact. This includes:
- all subcubic full trees already closed by the preceding result;
- all B≤3 trees, including a single degree-five branch;
- two degree-four branch vertices (B=4,b=2) and any number of trivalent branches, or one degree-five branch and any number of trivalent branches, with no larger-degree vertex.

For compressed r-arm stars with r≥3, k=2r, B=r−2, b=1, the new general lower is

   t ≥ 2r−1 + min(r−2,ceil(r/2)).

The established upper remains 3r−3. In particular r=5 has 15 old roots, 10 colors, and exact price 12 (previously 11..12 after the one-gap enhancement); r=4 exact nine remains. We do not claim equality for r≥6 where these bounds differ.

## 8. A further additive long-split exact family

This corollary already follows from the preceding subcubic lower and the stronger retained-root localization; we record it here with the new results, not as a new independent suppression trick.

Suppose the full region tree is subcubic, and each split color having a long run has **exactly one** long run, so l_s=|H_L|=h. Suppose every original branch vertex has split-tree distance at least B+h from either endpoint of every mandatory long-split edge (vacuous if one set empty). Then

   t_min = k−1+B+h.

Indeed a putative slack s<B+h permits a D of size at most s containing H_L. No D-component can contain both a branch vertex and a mandatory edge, since it would contain the tree path of at least B+h split edges from the branch vertex to that edge's endpoints. In branch-containing components the local full tree is subcubic and no local split run is long (all mandatory long splits belong to other components or would have been cut, which T2120 forbids), so the already proved subcubic exact lower gives s_C≥B_C. In zero-branch components containing mandatory edges the old mandatory lower gives s_C≥|H_L∩D_C|. These two classes of components do not overlap; summing yields s≥B+h, contradiction. The T2010 upper is exactly k−1+B+l_s, matching. This family can have short eligible pendant limbs and long-run split edges arbitrarily far along another limb; it is not restricted to the prior long-pendant singleton-split family.

## 9. Independent controls and scope

The exact base of the two-gap theorem used only the four distinct common witnesses and two-bit bank argument, and the general proof uses no finite stock filter. The attached native positive control constructs actual signed circular words with two split colors, with all their other colors singleton, and actual direct boundary edges, through k=14. It verifies 286 both-protected stocks at t=k−1; 220 deliberate one-unprotected controls at t=k−2 (one direct pair inside one formerly protected gap); and 165 deliberate two-unprotected controls at t=k−3 (one direct pair inside each of the two gaps). All exact hidden-plus-direct old pair relations and no-unary are checked; total 59,961 pair checks, 9,196 no-unary, and 96,482 direct-augmented actual rotation darts. These are genuine geometric contrasting controls, not a general proof by enumeration.

The combinatorial upgraded tree replay checks all 86,628 D subsets in 450 randomly chosen exact split/cap trees, with 616,602 component-degree/exposure/strong-local checks. Compared to earlier bounds, 157 trees gain further from the two-leaf local correction and 148 gain from the improved additive bound; all 450 meet the new universal lower check. It also verifies explicit star lower formulas for r=3..16 and the earlier separated-short-limb exact family. These are only finite controls of the analytic identities. Actual upper stocks for the newly exact degree/B−b≤2 and separated long-split families are separately rerun via true region tree stock construction and every edge suppression's signed physical checks.

We do not claim a complete arbitrary multipartite price formula, a new bound on straight-chord template palette here, or any statement beyond the original one-disk geometry and explicit direct auxiliary problems. For general higher-degree or long-split families, retain the earlier T2010 upper and T2120 plus (9)/(10) lower, or add the exact componentwise lower terms where their hypotheses hold.
