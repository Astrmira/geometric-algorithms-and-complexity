# Split-only contraction lower: long unsplit colors need not be cut, and only eligible leaves can reduce branching

## 1. Refined statement

Keep the exact complete multipartite circular disk demand and notation from b5-circular-multipartite-slack-bad-colors-and-pendant-length-lower-proof.md. The original split chords give a dual tree with region degrees d_F. Attach one artificial empty-cap leaf for each long unsplit color in its region F; the resulting full chord dual tree is T, with original split edges designated separately from the cap edges. Let B=B(T)=sum_F max(0,d_F+L_F-2) and H_L the split edges of colors having a long run. For any realization of paid slack s=t-(k-1), the stronger necessary condition is

    there exists D contained in the set of original SPLIT edges,
    with H_L subset D, |D|<=s, and B(T/D)<=s.

In particular the cap edges of long unsplit colors never have to be contracted, even if those original colors were marked bad in the peeling argument. This is stronger than the previous allowance to contract any multi-root-color chord.

When B>0, let an **eligible leaf** of T mean a leaf not created by an unsplit long-color cap (equivalently a degree-one region of the original split dual that contains no long unsplit color). Let e be their number. For each eligible leaf a let P_a be its pendant path to its nearest degree>=3 vertex of T. These paths have disjoint edge sets, and they use exclusively split edges. Write

    u_a = |P_a minus H_L|,

and order these eligible residual lengths u_(1)<=...<=u_(e). Then every realization must obey s>=|H_L|, and if s<B,

             B-s <= e,
             |H_L| + sum_(j=1)^(B-s) u_(j) <= s.

In the singleton split-run case (H_L empty), this combines the global long-unsplit lower with the pendant-length lower, using only eligible leaves. In particular if there are no eligible leaves, or every eligible pendant path has length at least B, the constructive upper k-1+B is the unrestricted exact price. The case B=0 was already exact if and only if split runs are singleton. These conclusions require neither a tree normal form nor computational enumeration. For example if every degree-one split region contains a long unsplit color, arbitrary high-degree split-region trees still have exact price k-1+B.

## 2. Choose only good split-color crosscuts

Apply the already proved slack-accounting theorem: at most s original colors are marked bad; every unmarked original color has one common directly required actual pole, with these chosen poles pairwise distinct. Every split color having a long run is among the bad colors (the prior star-gap obstruction). Define D to be precisely the **bad split colors**' chord edges. This is a subset of original split edges, H_L subset D, |D|<=s. No unsplit color appears in D.

Retain one root of every bad split color, and two roots, one per run, of every good split color. For an unsplit long color retain two consecutive original old roots in its one run, whether its color is bad or good. Keep the old singleton root of every other unsplit color. Deleting other old roots preserves the exact complete multipartite graph on these selected roots, with all k colors still represented. All good split root pairs have distinct chosen common actual poles. Draw their mutually disjoint actual two-spoke crosscuts. These are the only cut arcs; in particular the two retained consecutive long unsplit roots are *not* required to share any pole and are not used as crosscut anchors. The region dual after these cuts is the original split-chord dual contracted along D. The region order is determined by the fixed boundary endpoint pairs as in the prior localization proof.

Each retained unsplit color has all its roots within the same cut region: its one original run is contiguous and does not include another color's split chord endpoint between its chosen consecutive roots. A bad split color has just one retained root, also in one region. Each good split color has its two old endpoints on the boundaries of its two incident regions. Within a region R these two endpoints are consecutive along its artificial cut-boundary arc, every long unsplit pair is consecutive on its original rim gap, and all other local colors are singleton. Thus the local circular color order consists entirely of consecutive blocks.

## 3. Same physical localization with non-gate double roots

The previous signed gate-localization proof applies with this selected subset of crosscuts. In its Section 3b the argument for a non-gate singleton only used that its one old endpoint lies in a rim gap belonging to region R and is not on a cut arc. The same is true of each of the two old roots of an uncut long unsplit color. Being both the roots of one color does not alter a demanded signed path between distinct colors; a within-color demand is never needed.

For every demanded local pair, a signed physical conflict route cannot leave R and return without revisiting the same hidden cut pole (the region dual is a tree). An endpoint on a cut may initially/finally use another region, but its original direct common-pole contact and the matching traversal orientation permit precisely the previously proved prefix/suffix replacement. A non-cut endpoint starts/ends in R; no special pole assumption at such a root is required. Thus all local demanded routes survive using exactly those actual pairs whose matching-edge interiors belong to R. No same-color incompatibility or self restriction can be created by deletion, and all remaining pairs/edges fit in a genuine local disk after the same boundary collar thickening. This extends the localization lemma to arbitrary multiplicities of non-cut contiguous colors. The local old roots may also include a single retained representative of a cut-free originally split color; such a root is simply a non-cut endpoint and is handled identically.

Let d_R be the number of good split chords incident to R, L_R the number of long unsplit colors located in R, and k_R the number of distinct selected colors on R's boundary. Its consecutive-block system has exactly d_R+L_R doubled color classes, so the sharp consecutive-block lower gives

               t_R >= k_R-1+max(0,d_R+L_R-2).

The one- and two-color cases follow directly from the trivial and chromatic bounds, as before. Every actual paid pair has its matching-edge interior in exactly one region. Every good split color is counted in two regions, every other original color once, and the number of regions is one plus the number of good split chords. Hence sum_R(k_R-1)=k-1. Summing gives

               t >= k-1 + sum_R max(0,d_R+L_R-2).

Now add the artificial cap leaves for *all* long unsplit colors to this region dual. This is exactly the original full chord dual T with only the split edge set D contracted: each uncut or formerly-bad split edge either remains or merges its two regions, and all long-color leaves remain attached to their original (possibly merged) region. No cap edge is contracted. The displayed sum is B(T/D). Consequently B(T/D)<=s, proving Result 1.

This refinement deliberately does not assume the uncut long colors have common poles; it relies instead on their exact contiguous local lower with the augmented-direct-clique argument. It also does not require the common-pole cut chosen for one good split color to be disjoint in coordinate from a different cut: opposite physical poles of one matched pair are allowed, and the pair is assigned by its single matching-edge interior.

## 4. Eligible leaves and forced-edge prefix lengths

For B>0 use the exact contraction loss identity from the previous pendant-length theorem:

    B(T)-B(T/D) = sum_S min(b(S),l(S)),

where the sum runs over contracted connected components, b(S) is the sum of original branching excesses, l(S) is the number of original leaves in that component. A leaf created by a long unsplit cap has its incident cap edge outside D, so its contracted component is the isolated leaf vertex. Such a component has b=0 and contributes no loss. Thus every unit of branching loss can be charged to a distinct **eligible** original leaf lying in a contracted component with at least one branch vertex. Its whole pendant path to the first original branch then belongs to D, because the component is connected in T. The pendant paths for different eligible leaves are edge-disjoint.

An eligible original leaf is exactly an original split-region vertex of degree one with no cap attached: all other full-tree leaves are the cap vertices. As B>0 its path to the first degree>=3 vertex cannot traverse a cap edge: such an edge ends at a different degree-one cap leaf, not a branching vertex. A degree-two internal vertex of that path therefore connects it onwards through a split edge. Hence every such P_a is entirely made of potentially-contractible split edges. Its required residual edges P_a minus H_L are disjoint from the fixed mandatory set H_L, as well as pairwise edge-disjoint.

Let J=B-B(T/D). Since B(T/D)<=s, J>=B-s. There are at least J eligible charged leaves, so J<=e. Since D includes all H_L and the entire pendant paths of those charged leaves,

                 |D| >= |H_L| + sum_(charged leaves a) |P_a minus H_L|.

For s<B choose any B-s of the charged leaves and lower bound this sum by the B-s smallest residual lengths. With |D|<=s, this proves exactly the asserted necessary inequalities. If H_L is empty the residual lengths are just the ordinary eligible pendant lengths.

In the absence of any eligible leaves the loss is zero for every such D; thus s>=B. If every eligible pendant path length is at least B and H_L empty, for s<B the sum of even one required path exceeds s, so again s>=B. Combined with the known regional trivalent-tree construction using k-1+B when all split runs singleton, these are new unrestricted exact families.

If B=0 the branch-loss argument is unnecessary; the already proved t=k-1 characterization requires precisely no long split runs. No exact upper beyond the existing proxy expansion is asserted when H_L is nonempty.

The refinement also includes the previous all-size half-correction bound. For m>=1 split chords, if L is total long unsplit colors and e the number of split dual leaves containing none, then B=L+e-2 (from the full-tree degree identity; when B=0 the resulting value is zero). So the lower s>=B-e is exactly L-2, consistent with the earlier global induced-clique lower. The point is that eligible limb lengths and compulsory bad split edges can make the new bound strictly stronger than either of those separate estimates.
