# C7: excluding 140 runs on 27 letters with a two-deletion local guard

New upper bound \(\lambda_3(27)\le139\), hence \(M(27)\le139\). This uses the preceding independently replayed \(\lambda_3(26)\le133\). The deletion recurrence first gives \(\lambda_3(27)\le\lfloor27\cdot133/26\rfloor+2=140\). At target 140 every single-letter deletion loses at least 7 and every two-letter deletion loses at least 13 (because \(\lambda_3(25)=127\)). Thus the delayed-quota cut search of c7-max26-cut applies with base 5 and total excess \(140-5\cdot27-2=3\).

## Exact two-deletion rule

For any sparse DS3 word W and two distinct labels x,y, let d_x,d_y be the lengths lost by deleting the single labels and suppressing repeated equal neighbors, and d_{xy} the corresponding loss from deleting both. Write c_{x,y} for singleton x-gaps between successive y's (the centers x flanked by y), and c_{y,x} conversely. Write g_{xy} for gaps between consecutive copies of a retained third label whose alphabet is exactly {x,y}. Then
\[
 d_{xy}=d_x+d_y-c_{x,y}-c_{y,x}+g_{xy}.
\]
Indeed for an arbitrary deleted set S the loss is exactly the total multiplicity of S plus the number of gaps between consecutive copies of a retained label whose full alphabet lies in S. Each such gap produces exactly one extra suppressed occurrence, also when several consecutive gaps coalesce in a chain. For S={x,y}, retain all single-letter gaps counted in d_x,d_y except those whose outer label is also deleted, and add exactly the mixed two-letter gaps. This proves the identity.

Suppose two labels x,y occur in a literal contiguous block x y x y. This block already contains all three switches of their contracted two-letter projection, since a fifth run of that projection is forbidden. Therefore c_{x,y}+c_{y,x}=2, corresponding to the block's middle two positions. Both global neighboring positions outside the block (if present) are third labels: equal adjacent labels are forbidden, and the opposite x/y choice gives the fifth alternation. Any retained-label gap containing both x,y and no other label must include some switch between them. All such switches are inside the contiguous block, and third-label endpoints cannot cut that block. Consequently \(g_{xy}=1\) exactly when both immediately preceding and immediately following positions exist and are the same third label, and is zero otherwise.

If the assigned multiplicity excesses u_x,u_y of these two labels are both zero, each deletion loss is exactly 7 in the target search: all eligible internal first/last occurrences are bracketed, and the quota is 5 plus global endpoint count. Hence
\[
 d_{xy}=12+g_{xy}.
\]
The required joint loss at least 13 forces g=1. This is the only new prune in the present search: when a block xyxy of two zero-excess labels is completed, force the next letter to equal its preceding third label, or reject if the preceding label does not exist, the next position does not exist, that label has no remaining occurrence, or the force conflicts with an already required bracket. Along a true word all these conditions hold; delaying the choice of the final label does not remove its actual branch, as proved in the prior note.

This is not a blanket forbidden word, and a block involving a label with positive assigned excess is not pruned by it. The identical guard is valid for the old targets n=24,25,26, since in each case the target minus \(\lambda_3(n-2)\) is also 13 (using the proven older bounds).

## Search result and controls

The replay first checks the guard against small direct order-three enumerations with prescribed minimum single/pair deletion losses. For each direct full word meeting these bounds, the necessary guarded search retains it. Then the exact delayed-quota traversal using the guard reproduces all three existing exclusions, with deepest prefixes 45,53,64. It visits respectively 7,365; 268,823; and 4,759,105 nodes (node counts differ from the unguarded searches). At n=27, L=140 it visits 55,802,173 prefixes with no completed path and deepest surviving prefix 70. Every actual word would have a surviving path, so the upper bound follows.

The guard is independently valid for any base and minimum joint bound such that the two zero-excess single deletion losses are d0=base+2, and the required joint loss exceeds 2d0−2; if it also exceeds 2d0−1 then even the guarded form is impossible, but we need not use that stronger rejection.

The new upper bound does not assert its attainability.

## Geometric lower bound update

The accompanying witness137.json retains the complete 26-label 132-run integer bank unchanged and adds a new integer cubic with descending coefficients (192684241692, -40130009780, 1220666038, -10021393). It has 137 strictly ordered rational probes of denominator 2^30 and exact minimum cross-multiplied gap 21994795593036406796306905088. The independent Sturm replay verify137.py checks 351 square-free differences, 873 globally separated real pair roots, 3562 strict probe comparisons, and 22724 root-sector comparisons, reproducing exactly 137 strict whole-axis runs with simple switches and no hidden maximum tie. Thus 137 ≤ M(27) ≤ λ_3(27) ≤ 139. The character '[' is simply the 27th distinct label, not a bracket in the word.

## Stronger geometric lower bound (138)

A separate candidate word, obtained by a legal four-occurrence/two-split insertion into the 26-label 132 word, is geometrically realized by witness138.json. Here all coefficients were optimized; the prior bank need not be preserved. The 138 increasing rational probes of denominator 2^30 have exact minimum integer cross-multiplied gap 269096488131624668615409664. The independent verify138.py Sturm replay confirms 351 square-free pair differences, 893 globally separated real roots, 3588 strict probe comparisons and 23244 strict root-sector comparisons, with exactly the stated 138 strict runs, simple switches and no hidden maximum ties. This supersedes the 137 lower bound, with 138 ≤ M(27) ≤ λ_3(27) ≤ 139 (one-run gap). Numerical optimization is discovery only; all acceptance uses the integer/rational witness and exact Sturm controls.
