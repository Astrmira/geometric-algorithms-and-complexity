# A rank-twelve C6 template: all-mode extension and three-map selector synthesis are NP-complete

C3/NAV, 2026-12-28. Pure analytic sharpening of the six-anchor prescribed-mode extension boundary and the verified two-response 2SAT theorem. No new data or instance generation, no generic algorithm lower and no fixed-gap inference.

Use the preceding explicitly reduced bipartite three-color graph, with three prescribed anchors L_1,L_2,L_3 on the left shore and R_1,R_2,R_3 on the right. The prescribed identity mode colors L_i and R_i with color i. It is NP-complete to decide whether this single mode extends, by the self-contained 3SAT→NAE3→palette-gadget construction in the preceding six-anchor note. Unpinned bipartite coloring is always easy. We now add only the six cross-anchor edges

    L_i R_j whenever i != j.

The induced graph on the six anchors is exactly K_(3,3) minus its matching, a cycle of length six. There were no anchor-anchor edges in the construction: list attachments are from nonanchors to anchors, and optional connectivity paths have fresh interiors. The added edges maintain a simple connected bipartite graph, and they are satisfied by the prescribed identity mode. Hence deciding extension of that mode is unchanged.

Let B be the six-anchor template, and H be **all** proper three-colorings of its induced C6, i.e. precisely the template assignments satisfying all internal local zero relations. This is a fixed finite set of at most 3^6 profiles, containing the identity η^id. We claim

    every η in H extends to a proper coloring of the full graph
       iff
    η^id extends.

The forward direction is immediate. For the reverse direction suppose c is a proper coloring extending the identity. For each η∈H, define the full response color on an arbitrary left vertex v to be η(L_(c(v))), and on a right vertex w to be η(R_(c(w))). Because every edge joins the two shores and c(v)≠c(w), its endpoint colors in this response are those of the ACTUAL template edge L_(c(v)) R_(c(w)), which η colors differently. For an anchor, c(L_i)=i and c(R_i)=i, so the response keeps its own η-coordinate. Thus every η extends simultaneously by the given shore-dependent copying rule. No claim that η must arise from a common permutation of the colors is needed: C6 permits other color distributions as well, and the actual cross-template edges suffice.

This proves NP-hardness of the all-mode extension question, despite the template's constant six vertices and the unpinned graph always being YES. Membership in NP follows by giving one full coloring extension for every η in the fixed finite H (in fact a single identity extension suffices on this particular class). Thus the all-mode extension problem on these instances is NP-complete.

## Exact three-map bank

Moreover the above response is found, when it exists, as a selection from a particular explicit **three-candidate** bank. At each nonanchor left vertex the three maps are

    m_v^i(η)=η(L_i), i=1,2,3,

and at each nonanchor right vertex they are m_w^j(η)=η(R_j). At each anchor retain only its own coordinate projection. Each map always obeys the local nonzero color menu. For an edge, a pair of candidate choices i,j is compatible universally on H iff i≠j: for distinct indices the actual template has that edge, and for equal indices the identity η^id has equal colors, so the universal test fails. Exactly the same argument applies when one or both endpoints are anchors. Consequently the universal candidate-selection constraint system is exactly proper three-color extension fixing the six anchor indices. Deciding whether this bank has a universal selection is NP-complete. A candidate selection is a polynomial certificate, since the constant H and every edge compatibility can be checked literally. This establishes a concrete sharp contrast with the preceding deterministic polynomial **two**-map (or two universal compatibility classes) theorem, not an impossibility statement about other methods.

In terms of the established proper-three-color rank-two logical phase chart and canonical cubic occurrence compiler, the template is a constant rank-twelve sum of independent normal blocks, with precisely these finite local nonzero-phase menus. The actual canonical objective factorization into nonnegative vertex/edge costs is unchanged for the added simple edges. All template and candidate arguments concern genuine zero modes of that verified objective; private exact completions are available by the same compiler. The previously proved exact-repeat polynomial logarithmic-girth lift preserves the relevant prescribed phase feasibility and unpinned positivity if applied. No new raw construction is run, no assumption of fixed-gap soundness, no claim of a lower on solving the full unpinned chart.

The point is not to reclassify ordinary bipartite three-coloring (trivial), but to identify why **small template rank and a finite response bank of three states do not automatically imply** the exact all-mode safe extension property. The response acquisition premise of the two-map theorem is substantive; neither this reduction nor the positive theorem asserts or denies the sought general NP⊆QP/BPP inclusions.
