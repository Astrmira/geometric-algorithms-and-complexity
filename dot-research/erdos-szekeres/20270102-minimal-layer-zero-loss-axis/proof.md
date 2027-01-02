# Ordinary minimum-layer deletion preserves the entire first partner row

This strengthens the exact unit critical trim theorem in the companion packet copoint-ordinary-minimal-layer-critical-trim. All scores are additive and distinct at each of three stages. Fix r=0 by cyclic relabeling; A all ordinary-minimal roots (increasing a,c order), B=S minus A, A sorted increasingly in a as m_1,...,m_k, decreasing c. The last A root m is global minimum c, and its new critical loop appears when restoring A. Each original B arc e=(u,v) has an S counterpart f=(u',v) with u'<=u. All nonempty shrink intervals (u',u] are disjoint and contained in an open consecutive A-input gap.

For an actual pair degree (p,q) in the other roles (role1,role2), the lost-cell set K_B(e) minus K_S(f) is disjoint across e. Every lost cell belongs to the new loop's pair body K_S(m,m). We prove no such lost cell can have q=1.

Suppose (p,1) were lost. By the companion canonical-cut lemma, the simultaneous minimal-a, maximal-c threshold witness in B for this pair degree lies in the shrink region: a in (u',u], c>=v. Let m_j be the A root immediately before this interval's containing open A-input gap. Then its input satisfies a_(m_j)<=u'. The input endpoint root y of the old B arc has score a_y=u, in the same open gap. Every B root has an ordinary A predecessor and its last A root of smaller a is a predecessor (A's c's strictly decrease), so c_(m_j)<c_y. Since the old arc is ordinary increasing or a loop, c_y<=v. Thus c_(m_j)<v<=c.

Now move the canonical cut from (a,c) to (a_(m_j),c), keeping the second stage fixed and defining d=-a-c as always. The third stage d increases, so the original role1 witness chain of length p remains eligible (its input threshold c stays, its output upper threshold rises). The new A root m_j itself witnesses role2 length one: its output a_(m_j) equals the cut output, and its input d_(m_j)=-a_(m_j)-c_(m_j) >= -a_(m_j)-c equals or exceeds the cut input. The new matched arc f is active there, since a_(m_j)<=u' and c>=v. Therefore this is a true physical witness in S for (p,1) in K_S(f), contradicting loss.

The new loop's pair degree body contains EVERY (p,1), p=1,...,g1(S). Indeed for each role1 critical arc, the adjacent overlap between the loop output c_m and its input is automatic (c_m is the global minimum). Every compatible adjacent arc pair extends to some full triple by the earlier exact endpoint extension lemma. The cardinality of the projection on role1 of the loop partner relation is therefore g1(S). The exact pair degree body identity (or direct max-plus common cut) yields these g1(S) first-row cells. When B is empty the conclusion also follows directly from the pair rank threshold definition.

Combining with the exact residual

    V(S)-V(B) = |K_S(m,m)| - |L| + G,

where L is the disjoint lost-cell union contained in K and G>=0 counts newly gained cells of matched old arcs, gives the unconditional new bound

    V(S)-V(S\MinOrd_r) >= g_(r+1)(S).

Reflection and cyclic relabeling give the dual bound for the complete ordinary MAXIMAL layer:

    V(S)-V(S\MaxOrd_r) >= g_(r-1)(S).

To see the reflection carefully, map scores (a,c,d) to (-c,-a,-d), reversing the cyclic stage order as well as all signs. The ordinary role0 minimal condition is then the original role0 maximal condition, and its "next" rank is the original previous role's rank, since reversed stage and sign reverse ordinary chain orientation without changing lengths. An actual cut transforms by the same signed permutation, preserving sum zero, interval feasibility, all chain ranks with cyclic roles reversed, and the degree body cardinality. Thus the dual claim is exact.

In a minimal unit counterexample to V>=n, every proper deletion satisfies the conjectured count by minimality. Consequently all six necessary strict inequalities hold:

    |MinOrd_r| > g_(r+1)(S),   |MaxOrd_r| > g_(r-1)(S),   r=0,1,2.

These inequalities alone do NOT contradict actual geometry. For example the actual (a,c) score stock
    (5172,8777),(5971,8422),(2687,8919),(60,6955),
    (3246,3813),(1634,6889),(2610,4263)
with d=-a-c (independent root-provided control) has g=(2,3,2), minima counts (4,3,5), maxima (3,3,4), satisfying all six strict inequalities. Its exact replay verifies the scope. Additional minimal-counter constraints, including no adjacent critical support overlap and the complete shell budget, would have to enter any contradiction.

This bound is not the stronger conjecture that deletion gain is at least the full size or pair body of the ordinary-minimal layer. The previous actual lost-cell overlap example remains valid.

## Replay
The checker reuses the companion exact finite cell enumeration to check zero lost cells on the q=1 row and each deletion lower bound; adds direct dual reflection and an independent real control for the six inequalities. The deterministic output is expected.json.
