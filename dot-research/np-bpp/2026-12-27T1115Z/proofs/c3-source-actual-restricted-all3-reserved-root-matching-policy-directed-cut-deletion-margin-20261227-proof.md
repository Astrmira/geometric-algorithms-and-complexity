# Actual restricted all-three reserved-root repair: fixed matching deletion cut and tight restricted-policy margin

Date: 2026-12-27. C3 mathematical sequel to the actual all-three critical Hall pseudoforest and the dark-core Rado nullity SFM. No raw stock retuning. This is a DIFFERENT practical exact directed-cut lower certificate for a prospective region: it measures surviving distinct demand slots and clean reserved roots, not successor cycle rank.

## 1. True restricted matching gain

Use an actual proper signed OR3 incumbent with variable set V, actual critical-row IDs H (t=|H|), actual bad rows B (h=|B|), and source Berge girth g. For each critical r its actual sole oldtrue variable is o(r) and oldfalse variables a(r),b(r).

Choose any forbidden-to-flip set R and allowed region Y=V minus R. Critical rows owned in R stay satisfied and require no action. Among the t_Y=|{r in H:o(r) in Y}| other critical rows, let q2 be those with both oldfalse variables in R. They have no available false successor in Y. Keep the t_Y-q2 selectable critical rows, each adjacent in a bipartite graph to all its actual endpoints lying in Y (including its owner). Also include every actual bad row as a left vertex adjacent to all its variables in Y, possibly no such variable. Let m_Y be the exact maximum matching cardinality in this restricted graph.

First maximize matching of selectable critical rows; let r_Y its cardinality and d=(t_Y-q2)-r_Y. Augment on actual bad rows, preserving matched critical rows, to obtain full maximum, with k=m_Y-r_Y distinct reserved bad labels matched. For each matched selectable critical row select the edge owner--matched false variable if matched to a false vertex, or owner--any available false if matched to the owner. Give it the AUXILIARY orientation out of the matched endpoint. This is an actual pseudoforest with reserved distinct bad endpoints unused by the critical matching, hence each in a different tree component. Append one available false successor edge for each of the d unmatched selectable critical rows. The k root-bearing components may merge, by at most d mergers. Among the resulting at least k-d marked components, at most q2 contain an owner of an unprotectable critical row (each such row has just one owner; multiple rows or owners in a component only improve the count). Therefore there are at least

    k - d - q2 = m_Y - t_Y                                  (1)

CLEAN marked components, disjoint supports entirely in Y.

If m_Y-t_Y > |Y|/g, a smallest clean marked component has fewer than g variables. Flip its entire actual variable support. Every selectable critical row whose owner flips has its chosen false successor inside the same selected component. Every unprotectable critical row's owner stays outside this clean component, as do all owners in R. A reserved bad row is repaired. Any originally multi-true row is external to the selected critical spanning-tree labels, and cannot meet two variables of this small component by the actual Berge girth argument, so no old multi-true row is lost. Thus this is a true strict improvement preserving every originally satisfied row, not just a matching score.

Use a verified positive integer price parameter L<=g (finite g), or any finite L when g=infinity. The stronger sufficient margin

    m_Y - t_Y - |Y|/L > 0                                   (2)

implies (1)'s small-component guarantee. At g=infinity any positive count m_Y-t_Y suffices without a size term. One may also test all available components and the earlier actual small-connected-tree DP beyond this sufficient bound. All actual original clauses must be checked.

This handles arbitrary forbidden sets R without requiring reverse closure. In particular no false-in-R boundary row is pretended to have a fictitious successor. The unprotectable q2 rows are charged exactly via subtracting the total t_Y, not just selectable critical count.

## 2. One directed mincut acquires a certified region for a fixed matching policy

Fix any actual matching M of original critical+bad row IDs to their three actual variable endpoints (possibly nonmaximum; the method does not require matching every row). For each matched critical row choose one actual false successor s(r): if the row was matched to a false variable, use that matched variable; if matched to its owner, choose either false variable with a deterministic convention. For a bad matched row use its actual matched endpoint m(b). These are fixed policy data, not independent choices for different deletion trials.

At deletion R, a matched critical row survives in the restricted matching whenever its owner and chosen false successor are BOTH in Y. This guarantees that it is selectable and its matched endpoint is still in Y, whether the matched endpoint was owner or false. A matched bad row survives whenever its matched endpoint is in Y. Delete the other matched rows. The surviving set F(R) is a true matching in the restricted selectable-critical+bad graph, because we have only removed previously matched edges, and all surviving endpoints and false candidates are genuinely available.

Write u_v for the number of UNMATCHED critical row IDs owned by actual v; write p_v for the number of matched bad rows whose matched endpoint is v (zero or one by matching injectivity). Let

    C_s(R) = number of matched critical rows r with
              s(r) in R and o(r) outside R.

Then the mismatch identity is exact:

    |F(R)| - t_Y
      = |M| - t + sum_{v in R} u_v - sum_{v in R} p_v - C_s(R).    (3)

To verify it, first drop every matched critical whose owner was deleted, regardless its successor. In t_Y all deleted-owner critical rows vanish, including those originally unmatched. The net gain of these removals is exactly the number of unmatched critical rows owned in R, counted by u_v. Next remove matched critical rows whose owners remain but chosen successor is deleted (one charge C_s per actual row), and remove matched bad rows whose matched endpoint is deleted (one charge p_v). These categories are disjoint. Unprotectable critical rows owned in Y remain included in t_Y; if originally matched they cannot survive (their chosen false is deleted). Thus no extra optimistic q2 credit is present.

Since m_Y>=|F(R)|, a sufficient lower bound on (2)'s margin is

    |M|-t-|V|/L + G(R),
    G(R)=sum_{v in R} (u_v-p_v+1/L) - C_s(R).               (4)

There is an exact ordinary directed minimum-cut optimizer for G on all actual R. Scale by L. A variable has signed unary weight L(u_v-p_v)+1, and for each matched critical row add a directed arc of capacity L from actual chosen false successor s(r) to actual owner o(r), whose cut is paid exactly when s deleted but o retained (R is the source side). Positive weights are source capacities; negative weights sink capacities. No other constraint, auxiliary state, guessed target, or rank oracle is required. Repeated physical rows contribute repeated capacities, not fictitious variables. Recompute actual F(R), t_Y and, if desired, the exact restricted matching m_Y; a positive certified margin (4) gives an actual gain by §1. If no positive certificate, no general failure is inferred: the fixed policy may omit useful alternative endpoints or successors.

If a chosen physical root variable must remain available for a particular trial, it can be forced to the sink side by capacity exceeding the finite objective range. This is a restricted repair policy, not an all-target pin.

## 3. Tight-at-current-region policy improvement and non-global scope

At any current deletion R, compute an exact restricted matching M_Y of maximum cardinality m_Y on the actual selectable critical+bad rows and the actual allowed variables Y. Embed this partial matching unchanged in the full original demand graph, without requiring it to be a maximum full matching. For each matched critical row choose an available false successor (if matched to a false endpoint use it; if matched to the owner choose one of the nondeleted false vertices). All edges of this embedded policy survive at the current R. Hence |F(R)|=m_Y and the lower certificate (4) equals the EXACT actual restricted margin (2) there.

Optimize the directed cut with this fixed policy. The current R remains feasible, so its best certificate cannot decrease, and actual new restricted margin is at least its certificate. If the certificate or the independently recomputed actual margin has strictly increased, update R, compute a fresh exact restricted matching, and iterate. Scaled by L the actual margin is integer of magnitude O(L(m+n)+n), so if 1<=L<=n and every accepted update is strict, the number of such candidate-region updates is polynomial. This is a policy iteration on a FIXED incumbent; a true source-word decrease is claimed only after one actual clean sufficiently small marked component is flipped and all original clauses verified. One may stop earlier upon a verified gain.

Maximizing over ALL matching/successor policies and cuts would give the exact global restricted margin: any fixed policy provides a lower bound at any R, while at an optimal R its own exact restricted matching gives a tight policy. But no theorem bounds how many different policies must be examined or makes this alternating ascent globally optimal. In particular a unique empty-region optimum can trap the policy even on an easy acyclic source. No universal positive margin or source solver follows.

One useful implementation can begin with a full maximum matching that maximizes critical coverage then bad augmentations (previous theorem), use its actual chosen false successors, and try this one exact cut. The closure charge uses only unmatched critical owners and chosen matched arcs, unlike the Rado-nullity credit which pays rank deficits and hyperedge boundary charges. The two certificates are complementary, not identical.

## 4. Strict actual fixed-policy stall, acyclic proper source (analytic control)

Use the seven actual variables p,q,a,r,x,s,y and three proper clauses, all-zero incumbent:

    bad:       (p OR q OR a)
    critical: (not p OR r OR x)
    critical: (not p OR s OR y)

The actual source incidence graph is an acyclic connected tree with one shared variable p; there are no repeated pair incidences, and maximum variable occurrence is 3. It has an obvious satisfying assignment by flipping q alone. Take L=2 for the conservative size price, not as an assertion of finite girth. Fix the full maximum demand matching assigning the bad row to p and the two critical rows to r and s respectively; their actual false successors are r and s.

For any nonempty allowed region Y not containing p, none of this fixed policy's matched rows survives: the bad matched endpoint and both critical owners are outside Y. Its margin certificate is -|Y|/2<0. If p is in Y, t_Y=2. With both successors retained the policy has three surviving matches, but at least three active variables p,r,s, so |F|-t_Y-|Y|/2<=1-3/2=-1/2. With fewer successors retained it is even smaller (one or two surviving matches, and positive size price). Thus the fixed-policy cut's UNIQUE optimum is Y=empty, certificate 0. Starting from the complete allowed region, that is a strict certificate increase (the full region's value is 3-2-7/2=-5/2). Upon updating to the empty restricted matching, the policy again uniquely optimizes at the empty region and stalls at margin 0.

In contrast the actual region Y={q} has t_Y=0 and maximum matching m_Y=1 (the bad row to q), so its actual margin is 1-1/2=1/2>0; flipping q truly repairs every bad clause and loses none. This proves that the true global margin can exceed the attained fixed-policy stationary value, with no reliance on rank-oracle error or ambiguous cut ties. It is only a limitation of the particular policy iteration and chosen full maximum matching, not a hard instance or an algorithmic lower bound. Another initial matching or root seed can solve this easy formula.

## 5. Scope

This is an exact directed-cut certificate for surviving actual matching slots, plus a true small clean reserved-root source repair. It permits arbitrary forbidden variables, handles unprotectable rows with a real charge, and admits a provable strict-integer policy ascent on region margins. The max-over-policies identity and strict fixed-policy stall delineate the remaining acquisition gap. No claim of all-source polynomial or quasipolynomial solution, no universal YES near-margin theorem, no retained-target assumption, and no new empirical run on the fixed Q2003 stock.
