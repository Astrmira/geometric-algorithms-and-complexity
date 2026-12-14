# Exponentially many unrelated bent-stack patches

There is an absolute c>0 for which the Ω(m²/log m) data bound of [the local-maximum argument](README.md) holds even if the bent-stack hypotheses are satisfied on just **exp(−c m) of all vertical leaves** (as a fraction); there is no constraint on the other fibres. Thus one may reset the whole geometry on up to exp(c m) arbitrary parts of the vertical address set: different spatial curves, units of length, angle schedules, radii and sides of tangency, with no consistency across parts. This permits jumps but not independent discontinuities at every leaf.

It suffices to exclude a sequence with b=o(m²/log m) and a good set T* of vertical density exp(−o(m)). Indeed if no fixed positive c gave a uniform Ω bound, take c=1/i and choose an increasing sequence m_i with cost below m_i²/(i log m_i) and a good set of density at least exp(−m_i/i).

## Axial charging on a sparse set

Use h=⌈C log m⌉ as in the local-maximum proof. Sample uniform t in T* and uniform horizontal s independently. The narrow-sector and horizontal rank exclusions of [the bent proof](../c2-bent/README.md) are still negligible since for **every** fixed t their probabilities over s are o(1), summed over all needed pairs v,w. Use only members of T* when defining the axial clusters of each v-prefix at fixed s.

The vertical extreme exclusions cannot simply be union-bounded conditional on T*. Instead, for fixed s and every depth w, declare a w-prefix forbidden when it contains an extreme leaf from **any** cluster of any earlier v≤w−h on its ancestry in the tested range. For any fixed w−h prefix these lists forbid at most 4m continuations to w: every earlier v-prefix is already fixed. They are determined by s and T* before drawing any vertical leaf.

First sample from the full vertical tree. In one residue class modulo h, any specified r forbidden events have simultaneous probability ≤(4m q^(−h))^r by successive conditioning. If at least εm depths are forbidden for fixed ε>0, some residue class has ≥εm/h such events. The union over subsets in one class costs exp(O(m/h)), and there are h classes. Thus the probability is exp(−Ω_ε(m)), uniformly in s, still vanishing after conditioning on T*. In particular the expected fraction of forbidden depths is o(1) there.

Delete these depths before greedily spacing the axial heights. At every surviving pair v<w with gap ≥h, the relevant same-side extreme exists in T* and is outside the w-prefix, so the three-witness comparison and the pairwise log separation are unchanged. The expected fraction of axial heights is therefore o(1) also in this sparse set.

## Re-anchoring without losing vertical entropy

Use the same two-colour count conditional on t∈T*. Before choosing the bottom prefix J₀ at b₀, ignore prefixes with conditional T* density less than m^(−2) times the original density of T*. For any b₀ their combined relative mass within T* is at most m^(−2), and even the sum over all b₀ is negligible. The previous equal-colour lower bound 1/16−o(1) on pair counts divided by m² leaves the same 1/25 after trimming. Hence J₀ can be taken with density exp(−o(m)), and the probability over its **T*** leaves and horizontal paths still yields ≥1/50 after orientation.

Only signed comparisons for leaves in T*∩J₀ are needed. Product rows at the new anchor height and at all tested occupied prefixes still exist, and outsiders in the selected population still miss. Path sampling and grouping in the local-maximum argument now give a final T of relative mass exp(−o(m)) in the full tree inside J₀, since the additional density factor is exp(−o(m)). Both the original-chart global losses and the simultaneous local-window losses are exp(−Ω(m)) before conditioning. The same contradiction follows.
