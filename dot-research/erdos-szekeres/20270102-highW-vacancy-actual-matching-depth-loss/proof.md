# Actual bad-lace matching, predecessor depth, and W-forced loss constraints

These are refinements of highW-incomplete-height-vacancy-cover-criterion.md. They give additional exact necessary structure, but do not prove that the remaining joint occupancy patterns are physically realizable or close the full arbitrary-b sector.

Use the same original signed high-W overage, true convex bound<=K, and full ordinary first high row. Retain the notation D (occupied ordinary R heights), I (incomplete ordinary high heights), a=|D∩I|, delta low deficiency, J(h)=|{j∈D:j>h}| and g(h)=b-1-h-J(h).

## 1. The cover obstruction can be witnessed by actual caps

Delete precisely the matched incomplete R heights, leaving actual T⊆S of size

    |T| = binom(b+1,2) + k,     k=b-delta+1-a>=1.

The independent distinct-source / distinct-terminal laced matching theorem (laced-cap-bipartite-matching-strengthening.md) gives k actual ordinary b-edge caps in T, pairwise distinct sources and pairwise distinct terminals, each ordinary laced in T. All terminals are retained original R of actual complete heights.

For each such cap from v to p=R_h, let r=c_P(v)-1, r_T its incoming ordinary rank in T, t its actual ordinary outgoing cap edge length at p in T, and define u=b-1-r. If two such sources are in increasing x-order, their edge cannot be L in the original stock (else prepend the later actual bcap, entirely within T), hence is R and strictly increases their original incoming c. Thus their original r's, and therefore their u's, are pairwise distinct.

All the anchor/redirection/row-restore contradictions of the preceding criterion apply to each individual actual laced cap. In a true viable original stock necessarily

    h < u,   u∈I,   J(h)<b-u,
    t >= u+(r-r_T),   J(h)+t <= b-1.

The last inequality follows because otherwise prepend the entire same-R original predecessor L chain (all its labels earlier than p, even if removed from T), creating a genuine b-edge cap ending retained complete R, of original source rank b. That cap appended to the complete high column contradicts W. The t lower bound is merely the ordinary lacing r_T+t>=b-1.

Consequently these actual witnesses supply a size-k matching in the earlier vacancy graph G, not just a combinatorial lower bound on the matching number. The actual ordinary source lacing rank loss satisfies

    0 <= r-r_T <= b-1-J(h)-u = h+g(h)-u.

In particular if there is exactly one missing ordinary R height, every bad matching edge must satisfy u=h+1 with that missing height above h, and necessarily t=h+1, r_T=r=b-2-h. These are true saturated one-short laced Kcaps after appending their own complete height-h columns, not the fully mixed-laced caps of the two-interweaving theorem.

## 2. Sharper geometric depth in place of the same-row count

Let Q be the original set of all R and high labels except W. Every element is nonwide. For p∈R, define ell(p) to be the maximum number of edges of an actual positive cap ending p using only Q. Equivalently it is the maximum size minus one of a sequence of Q-labels increasing in both x and y and ending p: every positive edge from a nonwide point universally prepends, so every such actual increasing sequence is indeed a cap. This uses the true coordinate inequalities, not an abstract assignment of ranks.

The actual same-R predecessor chain gives ell(R_h)>=J(h). Also ell strictly increases along the original R x-order, since its equal-c positive edge to any later R label universally extends a positive predecessor chain (the previous edge was L).

For every actual laced witness of §1, its real t-edge tail begins at p and is entirely after it. A depth-ell(p) positive cap prefix from Q can append this tail at p because its last edge is L (the nonzero-depth case). If ell(p)+t>=b, the resulting true ordinary cap has exactly b edges or already violates its final original low caprank, and the terminal is retained original R of complete height. Its source has original c>=b+1 and is not W. Thus the same genuine anchor contradiction applies.

It follows that in a viable original overage the inequalities strengthen to

    ell(p)+t <= b-1,
    0 <= r-r_T <= b-1-ell(p)-u.

Accordingly the actual size-k matching must belong to the narrower interval graph G_ell with edge (u,h) only if u∈I, h∈D\I, and h<u<=b-1-ell(R_h). Its upper endpoint remains increasing in h, so ordered matching uncrossing for this interval graph is also valid. This uses more actual high/low geometry than the height-only predecessor census. It may be used as a sharper physical necessary test. It does not assert that every abstract assignment of depths can be realized.

## 3. The exact uncovered-right count and a genuine limitation of height-only counting

Let s_miss=b-|D| count the missing ordinary R heights, excluding the necessarily absent low height b (W is high). Then the positive hybrid low deficiency is

    d2=delta-s_miss-1.

The earlier a+nu(G)>=b-delta+1 condition is equivalently

    |D|-a-nu(G) <= d2.

Thus a hypothetical overage must cover all but at most d2 complete matched R labels by the bad-lace matching graph. The same conclusion holds for the stronger G_ell. Conversely if any subset U of the complete right labels has fewer than |U|-d2 neighbors, the ordinary matching deficiency already gives the contradiction. In particular d2+1 isolated complete right labels suffice.

The height-only cover inequality is not a universally successful combinatorial count. For instance the purely abstract signature b=6,delta=3,D={0,1,2,3,4},I={1,3,5} gives d2=1, a=2, lambda=b-delta=3. The three graph edges (1,0),(3,2),(5,4) are disjoint, and a+nu=5>lambda. Its abstract high missing-slot budget |I|=3 fits lambda. This is only an occupancy-level example, not a true geometric stock and not a counterexample to the target theorem. It shows that additional physical restrictions, such as those in §§1–2 or below, are necessary for a proof using this framework.

## 4. Highest top forces actual W-source negative-tail loss

The following holds at arbitrary deficiency even if the first high row is not full. Suppose some original top q (c(q)=K) has actual ordinary height b-1. The high W precedes q: a reverse q->W cannot be negative due original ranks and cannot positive due nonwide q's height. W has no C successor. Thus the actual fullheight-anchor threshold at q is zero, and every genuine Kcap to q starts W (an internal W lowercup contradicts its cap subsequence; a preceding W can prepend).

Every such Kcap has its exact positive-to-negative pivot of original rank ell+1<=b+1, with all subsequent negative vertices in consecutive original c rows. In particular it passes through a unique original R vertex p of rank b+1, strictly after W. That p **loses** its maximal incoming caprank after deleting all high points: if there were a true b-edge cap to p in S, append the actual original negative tail through q, giving a W-avoiding Kcap to q, impossible. Hence every such reachable R label belongs to the set of at most d2 original R losses in the exact joint-low-deficiency transport theorem.

Since the independent high-W source gate forces the first successor of a W-starting Kcap to have c>=c(W)>b+1, there is an actual ordinary high label z (the first successor) strictly before p. Its h is at most b-1. The edge z->p is reverse caprank positive L and gives h(z)>=h(p)+1. When the first high row is full, all its ordinary heights j>=h(z) precede z, hence precede p (if a row-first-height j>=h(z) were after this high z, the reverse/same-c rank edge would force a positive prepend and strictly larger height at z). Their positive-L chain into p shows ell(p)>=b-h(z).

Therefore the backwards negative reachability layer at rank b+1 of a highest top is contained in the real rank-loss set, and must be preceded by actual positive high-to-low arcs. This is a genuine further restriction on the same physical stock; it does not force such low labels to belong to the complete-height matching bank. No stronger closure is asserted.