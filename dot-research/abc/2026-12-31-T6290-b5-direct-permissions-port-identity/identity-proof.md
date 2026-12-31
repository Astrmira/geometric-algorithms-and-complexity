# Protected-port private price equals ordinary local price with expanded direct permissions

## Statement

In either the common marked rim model or free-placement original actual plane matching-extension model, let H be any local demand graph, D⊆E(H) its permitted direct old-old wires, and U⊆V(H) a designated old root subset. Let phi_H^D(U) be the actual protected-port PRIVATE price used in the universal block decomposition:
one designated pair p_v,q_v for every v∈U, old v has only its contact to p_v, and p_v has only this contact plus its matching edge to q_v; other interactions enter q_v. Count only the other, private paid pairs. Actual direct old wires among ordinary roots must satisfy D.

Let t_H(D') be the ORDINARY matching-extension price in the same placement model with direct wire permissions D', no designated ports. Write E_H(U) for ALL demanded edges having at least one endpoint in U. Then

                     phi_H^D(U) = t_H(D ∪ E_H(U)).

Infinity is allowed on both sides. In particular the designated-port interface in the exact universal block-price theorem introduces NO genuinely new local optimization problem. In terms of the ordinary price function, the exact marked-feasible or free-feasible block decomposition is

  t_H(D) = min_{S⊆Cut(H)} [ |S| + sum_C t_C(D_C ∪ E_C(S∩V(C))) ],

where each t_C uses the block's inherited marked order, or free placement respectively, and D_C=D∩E(C). The marked feasibility condition remains the absence of cross-block proper demand crossing and local feasibility; free only local feasibility. This is an identity of exact prices, not a polynomial algorithm for arbitrary unknown local t_C.

## 1. Unwrap an arbitrary protected-port realization

At each designated root v, contract/remove its actual pendant tail old v--p_v--q_v. Interpret the surviving q_v proxy vertex as the ordinary old terminal v (at its original boundary mark in the fixed-rim model). This is an actual edge contraction and deletion; in the rim case contract the short tail within the disk preserving the old mark and its entire inherited interior rotation, and in free placement keep the new old position free. The designated p_v pair is removed from the paid inventory; all private pairs, rotations, and their comparator edges are untouched.

Every further edge at q_v formerly was one of:
- comparison q_v OR private literal h: this becomes an ordinary old v contact to h;
- contact from another ordinary old w to q_v: this becomes a direct old wire w--v;
- comparison q_v OR q_w to another designated proxy: this becomes a direct old wire v--w.

These latter new direct-old pairs are necessarily DEMANDED edges of H, not merely allowed by a permissive geometric graph: in the original protected realization requesting selected v requires p_v true, and if w ordinary its contact requires q_v true; if w selected requesting it requires p_w true and the comparison then fails. Thus their demands are genuine members of E_H(U). The original ordinary direct wires remain in D. No other direct old wires are introduced. Loops or duplicate wires produced by a physical contraction can be deleted; in the protected pendant case the fan is simply moved to the old terminal. We obtain an actual planar ordinary candidate with permissions D∪E_H(U), and paid budget equal to the original number of PRIVATE pairs.

To check its exact old conflict graph rather than assume merely a combinatorial vertex mapping, consider an arbitrary compatible request set J of the original local realization. Restrict a witness to its private coordinates. If a designated v requested, its p_v true means q_v false, so every incident q_v OR h comparison requires h true; precisely the new ordinary old contact requirements are satisfied. For a new direct wire involving a designated endpoint, both endpoints cannot have been requested because the original contact/comparator conflicts. Every other original word/contact and direct wire is unchanged. Thus J is compatible in the unwrapped ordinary network.

Conversely take any compatible request set J of the unwrapped ordinary network, with an actual private row witness. Set the missing designated p_v true iff v∈J, q_v otherwise true. Each original comparator q_v OR h is satisfied either automatically if v unrequested, or by the new ordinary word of requested v. Each original direct-wire-derived contact/comparator is satisfied because J does not include both ends of its corresponding unwrapped direct edge. Every unchanged contact/comparator retains its witness. Selected requested old roots meet their sole p units. Thus the private row extends into the original protected module, preserving exact compatibility for all request sets. In particular singleton feasibility and all pairwise conflicts agree, and the continuous threshold bridge preserves the full old projection in the original continuous model. Therefore t_H(D∪E_H(U)) <= phi_H^D(U).

## 2. Wrap an arbitrary expanded-permission ordinary realization

For the reverse inequality take any ordinary realization with permissions D∪E_H(U). For each v∈U replace its original old terminal fan by one designated pair: move the fan to its new q_v proxy, insert old v--p_v--q_v tail in the outward rim collar or a free incident wedge. Preserve the actual cyclic rotation of all fan darts. All original contacts v--h to private poles become hidden comparisons q_v OR h; all original actual direct wire v--w with one or two selected ends become contacts/comparators as above. Thus the only direct old wires that remain are among two unselected roots, hence necessarily in D (the additional permissions were all incident to U). No direct edge at any selected ordinary old root remains. Every designated p_v is protected, having no other comparison/contact, and the old root's sole word is p_v. The original paid count is exactly the PRIVATE paid count in this wrapped realization.

For any ordinary request set satisfying its hidden words and no direct edge pair, choose the same private row and designated p exactly iff requested; the new q-proxy clauses implement exactly the original old contacts/direct edges. Conversely any compatible wrapped request's private row meets all its new ordinary requirements, since every requested selected p makes its q false, and any two endpoints of transferred direct edge cannot both be requested. Thus the old graph and the continuous projection are exactly the same. This proves phi_H^D(U) <= t_H(D∪E_H(U)) and equality.

The rotation equivalence uses the protected pendant structure, not informal treatment of any single-literal old contact as an external port. If p had extra comparison or old spokes, simply contracting it and treating q as an old root would not preserve this proof. That protected structure is exactly what the universal shared-branch normalization established for every physical optimum.

## 3. Independent actual wrap/unwrap replay

The native replay begins with arbitrary original actual marked disk rotations allowing direct wires and valid hidden words. It chooses arbitrary selected old subsets (not necessarily cut roots), physically transfers the whole fan at every selected old to a new actual q proxy with protected p tail, verifies full actual rotation faces/Euler/original rim, and then unwraps the tails. The inverse recovers the ORIGINAL rotation list exactly, not merely its abstract graph. The hidden private inventory stays unchanged. The replay checks the exact full direct-or-hidden pair conflict graph by full hidden Boolean row enumeration both before and after wrapping. For original compatible/independent requests it explicitly extends a chosen ordinary private witness by p true exactly iff requested; conversely it projects a wrapped witness's private values back. The selected p mouths and old contacts are individually checked. Original ordinary direct wires are tracked according to neither, one or both endpoints selected.

Across 350 complete arbitrary actual disk stocks, there were 911 original private pairs and 1,398 added designated ports (2,309 total wrapped pairs). All 1,046 actual old direct wires were appropriately retained (223) or transferred with one selected endpoint (503) or both selected endpoints (320). There are 39 stocks with all old roots selected and 60 with zero private pairs, so the controls exercise all-port cases and genuinely direct-only original graphs, not just one-pair wrappers on hidden graphs. All 350 full original inverse rotations recovered exactly; 8,486 pair relations and 15,933 actual forward plus 15,933 actual reverse request-row checks agree. The complete native digest covers the original and wrapped rotations. This is an independent finite control of the interface identity; general equality is the above analytic argument, and the same physical collar operation is also valid in free placement.

Prior dependency: universal block-port arbitrary-direct-permission formula and continuous threshold bridge. No claim of a new optimal local price algorithm or equality between free and common-rim local prices.
