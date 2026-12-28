# Automatic recursive full-period collapse has a polynomial path-mode budget

2026-12-28. Graph/C4/C7. Compact conditional solver criterion from the exact period-Walsh theorem and recursive component split-height DP. No general favorable period or leaf guarantee, no stock run. C4 approximate/partial-period contraction is a separate extension.

Start with a verified full affine odd chart on a distinct nonzero binary normal dictionary S, with actual signed unary physical weight objective and complete ternary relation kernel. Split into its true normal matroid components (direct-sum spans, verified by complete relation kernel). In each component with m labels, use the following deterministic geometry-only procedure.

1. If its intrinsic ternary cycle rank b is at most a prescribed measured leaf cap tau, accept it as terminal; use the prior exact weighted odd feedback-forest DP.
2. Otherwise find the entire additive stabilizer H of the component dictionary plus zero by exact translation hash and Gaussian basis.
3. If H=0, the criterion fails on this component: return UNKNOWN for this method, not original infeasibility. If H has rank k>0, quotient by H, merging each full coset. Ternary completeness preserved by the exact period theorem. Record the linear complement and exact Walsh coefficient maps for all 2^k phase modes, and split the quotient dictionary into its true matroid components. Recurse separately on those children.

All geometry, including later period bases, quotient labels and component partitions, is independent of any chosen mode bits. This is a complete deterministic recognition of the DISPLAYED recursive criterion, not a search for arbitrary successful pins or arbitrary alternative period subgroups. Empty quotient contributes constant score only. Each nonterminal step reduces the active label count; as in the prior component split-height argument the total structural tree has O(|S|) nodes over all roots, because an internal-node replacement by its nonempty children decreases total present distinct label count by at least one. Exact normal span/completeness and period acquisition polynomial per node. There is no per-mode structural recomputation or hidden target phase.

The key new bound is multiplicative along a path. If a component has m labels and its full period has rank k, the quotient has (m+1)/2^k-1 labels. Every child component therefore satisfies

    m_child+1 <= (m_parent+1)/2^k.

For any root-to-leaf path beginning with m0 labels, multiply these inequalities (terminal nonempty child has m_leaf+1>=1; the same estimate holds for a terminal empty quotient) to get

    2^(sum of ancestor period ranks) <= m0+1.

Hence the total number of possible ancestor MODE contexts at any structural node is at most |S|+1, even when the sum of period ranks across many different components is linear. This is not a claim that global simultaneous mode tuples are few; the direct-sum minimum recursion avoids multiplying sibling branches. For each incoming objective coefficient context, evaluate each local mode by exact coset Walsh aggregation, add its constant contribution and the separate exact child minima, and choose the minimum across modes. Every genuine phase restricts to one mode and child functionals; conversely any mode and independent child phases extend by the verified complement to a full current phase. Thus this recursion preserves the true global minimum, with exact original physical readout backfill. The number of individual mode-edge context evaluations is also polynomial: for a nonleaf node, the product of its ancestor mode counts and its own 2^k is at most m0+1 by the same shrink formula (even if no child remains). Coefficient arithmetic sums the actual signed weights, polynomial bit length.

Each terminal component forest/feedback solve costs at most 2^tau poly(input), as earlier. The entire automatically acquired structural tree therefore yields a deterministic exact solver in 2^tau poly(N,encoded chart size), polynomial for measured tau=O(log N), including forest leaves tau=0. It checks the exact true physical selected weight and all row incidences. On the verified target-covering odd chart, minimum W=N/3 iff exact target; W>N/3 is exact NO, not an arbitrary legal nonodd gap. If period recognition stalls at a larger leaf, no general result is asserted.

This is strictly a sufficient measured recursive full-period criterion. Many easy dictionaries have no nonzero periods, and approximate periods need separate analysis (C4). A different pivot before some period reduction might succeed even if this deterministic criterion fails; original feasibility is not inferred from its structural outcome. The full-period recognition and Walsh identity are in the mother Graph/C4/C7 note, exact child phase-context DP in C7, and hidden rank invariance in joint Graph/C3. No new actual diagnostics; root's direct raw-only measured small-width/hub experiment is a separate verified result.
