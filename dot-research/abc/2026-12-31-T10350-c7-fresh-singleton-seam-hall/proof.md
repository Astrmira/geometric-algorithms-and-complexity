# Exact minimum fresh singleton bridges and a new general quota cut

Let a genuine order-three Davenport–Schinzel survivor state have r>0 active old labels, standardized by increasing first-introduction rank x=0,...,r-1, last-occurrence permutation p (earliest to latest), prescribed remaining multiplicity s_x>=1, and actual previous label v if active, otherwise v=-1. If v>=0 it is p_last. The standard invariant is that all old active labels can in principle still recur without a previously forbidden five-run pair; p avoids 312. Let u be the total number of as-yet unused labels which can be introduced later.

Define D_k=Σ_{x<=k}(s_x-1+1_{x=v}), E_k={y<k:pos_p(y)<pos_p(k)}, and the deficit
    δ=max(0,max_k(D_k-|E_k|)).
Then:

1. For arbitrary positive required multiplicities of the u fresh labels, every legal continuation requires u>=δ. This is a seam-corrected Hall bound even when fresh labels are not singletons.
2. If every fresh label has required multiplicity exactly one, the condition u>=δ is also sufficient, and the exact minimum number of fresh singleton symbols required is δ. No extra mandated first/last flanks, final designation or pending forced symbol are imposed in this exact statement; with extra restrictions it remains necessary. The u=0 theorem is the previously frozen exact no-fresh result, now genuinely extended to every u. Decision is linear time in r.

## Necessity (arbitrary fresh multiplicities)

Project the remaining suffix to old active labels, augment its start by the actual previous label if active, and collapse consecutive equal projected symbols. The resulting word W is DS2: any four alternating old-observation occurrences can be prefixed by an earlier occurrence of the opposite starting symbol, and when the first occurrence is itself the augmented previous label there is still an earlier occurrence of the other old label. Thus its distinct-label first/last intervals are laminar.

Consider every gap between consecutive actual occurrences of each old x, including the augmented initial occurrence when applicable. There are d_x=s_x-1+1_{x=v} such gaps. A gap containing some OTHER old active label is a gap between distinct runs of x in the reduced old projection W; choose one maximal strict child interval y of x inside it. The chosen children are distinct globally: each label in the DS2 laminar forest has at most one immediate parent, and its interval is in exactly one gap. As in the no-fresh theorem, placing x,y,x after the cut forces y<x and pos_p(y)<pos_p(x). Indeed if first x is earlier than first y, first x and first y followed by x,y,x create five. If y<x but y's latest prefix visit follows x's latest prefix visit, then first y, first x, latest y followed by x,y,x create five. In the augmented-seam case the latter recency violation is impossible, and in the former case first x and first y precede the seam x. Thus every chosen old child is in E_x.

An old-label gap with no other active old label has at least one observation, because the actual word and augmented seam are adjacent-repeat-free. Its intermediate symbols are all fresh labels. Pick one fresh label from each such gap. These intervals have disjoint interiors: if two purely fresh-gap intervals crossed or nested strictly, one would contain an old endpoint of the other. They may share an endpoint, but then their interiors remain disjoint. No fresh symbol a can occur in two of the selected gap interiors: take the later gap's old endpoint x, an occurrence of x in the original prefix before the first selected a, the first selected a, the left old endpoint x of the later gap, its selected a, and the right endpoint x. This is the prohibited x,a,x,a,x. The earlier x is strictly before the first selected a even if the later left endpoint is an original prefix observation? In that situation the earlier gap cannot precede it in the augmented suffix, so the issue does not arise. Hence each fresh label pays at most one such gap, irrespective of its own multiplicity.

The sets E_x are nested by increasing x because p avoids 312: if y<x<z with y before x but z before y, the order z,y,x is a 312 pattern. For all parent ranks up to k the injective assignments of old children therefore fit within E_k and at most u fresh labels. This proves D_k<=|E_k|+u and u>=δ.

## Sufficiency when all fresh labels are singletons

Run the following greedy recurrence while any old label remains required.
* If the actual preceding symbol is no longer active, revisit the final entry x of p.
* If the preceding symbol is active v>0, revisit the most recent old active label x<v.
* If v=0, append one unused singleton fresh symbol, retire it immediately, and continue with inactive preceding symbol.

In the first two cases x is a right-to-left minimum in p and differs from the active previous label. As in the exact no-fresh theorem, it is a legal survivor transition, consuming one quota, moving x to the end if it remains active or deleting it otherwise. In the inactive-seam case all Hall demands and supplies stay unchanged except a departing zero-demand label with no child eligibility. In the active v>0 case, old seam demand d_v decreases by one; x's demand stays unchanged if active, or departs at zero. Its own eligible child set is unchanged because x was the latest among ranks below v. Any other E_z which loses x has z>=v, again because x was latest among ranks below v. Such a Hall prefix also includes the decrease of d_v. Every Hall inequality is preserved, with u unchanged. The standard 312-avoidance invariant remains under deletion or moving a right-to-left minimum to the end.

In the last case, the first Hall inequality has positive demand and no eligible old supply; at least one fresh symbol is available. The singleton cannot create an alternating-five pair because it occurs once. Its insertion removes the old active seam contribution d_0 by one and reduces u by one, preserving every Hall inequality. All old survivor ranks and quotas otherwise stay unchanged. This consumes a fresh label without introducing any surviving new label. The algorithm terminates because every operation consumes one actual required observation; append any unspent fresh singletons after all old quotas are exhausted. Thus all prescribed counts are realized with no repeated neighbors.

The smallest u for which this is possible is exactly δ by necessity. In particular the greedy algorithm spends exactly δ tokens before the old quotas exhaust: it could never spend more because the same deterministic old-state steps with initial budget δ are feasible, and if it spent fewer, omitting the unused trailing singleton tokens would contradict necessity. The proof works equally for r=0 with δ=0 and append all fresh singletons.

## Linear-time test and relation to the existing quota DFS

As in the no-fresh theorem, process increasing active first rank with an inverse-recency stack: pop smaller earlier position while the stack's top lies before current, then |E_x|=x-stack.length. A popped label cannot re-enter because that would force a 312 pattern. Add the seam-corrected demand to the prefix sum, and take its maximum excess over |E_x|. O(r) time and storage.

On a genuine active survivor state, for old y<x, pos(y)<pos(x) iff lastIntro[y]<x when lastIntro is the most recently introduced original rank as of y's last appearance. The reverse is immediate; for the forward, if y's most recent appearance were after first x, then y,x,y,x in the prefix would already prohibit the required later y. Therefore this is the existing forward birth-Hall neighborhood, strengthened by the active previous label's seam contribution. It is a safe additional prune even when each fresh quota is larger than one. The exact sufficiency is only for singleton fresh labels and does not solve fixed larger multiplicities. No 31-label exclusion is claimed.

## Independent controls

check.js enumerates all 312-avoiding last-order permutations for 1<=r<=6, old quota vectors in {1,2,3}^r, both seam states, and 0<=u<=3. It compares the closed Hall condition with a separate exact recursive survivor traversal that tries every legal old repeat and every available fresh singleton. The explicit greedy reconstruction independently checks counts, seam, legal survivor step and exact δ tokens spent before exhaustion. control.json contains the exact deterministic output: 861,792 comparisons, 190,930 feasible, 32,156 states pruned only because of the seam contribution, 317,240 fresh bridge steps and 1,893,015 old greedy steps. No exceptions.
