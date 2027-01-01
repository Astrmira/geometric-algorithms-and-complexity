# Extra-cap sector universal upper F+G and equality-rank conditions

This is a sharpened upper bound for the D2 leading-width-two equivalent sector subfamily, not the target F itself. It uses the binary incoming ideal occupancy from d2-sector-incoming-ideal-binary. Main rank_layers proof has a general high incoming cap row estimate with at most one high row in this subclass; the present count handles duplicated types rather than charging every high label, giving the simpler stronger F+G expression. No claim of general sector bound improvement outside the extra-cap hypothesis.

Notation a,b≥1, genuine GP d1 sector with ordinary cup≤a, B-cap+C-cup ≤b from any point, C-cup≤1, whole cap≤b+1 and convex bound K=a+b. Set F=binom(a+b,a), G=binom(a+b−2,a−1). Let y_p be full *incoming* cap rank. Let O_p be full outgoing B-ideal as in sector.md.

## 1. Any top cap point has B-cup room at most a−1

If y_p≥b, take any longest incoming cap ending at p, with last edge slope t. Suppose a B-cup of length a starts at p with first edge slope s>0. If t<s, prepend that last edge to the cup, producing a+1 edges, impossible. If t>s then t>0, so the incoming cap has only positive edges (decreasing to t>0). Append the B edge of slope s, producing an all-B cap of at least b+1 edges, contradicting the B-cap bound b. GP excludes equality. Thus every top cap point has outgoing B-cup rank ≤a−1.

If such a label also has any C outgoing edge, its outgoing B-cap rank is ≤b−1, by the second-direction sum bound (there is at least one edge in its outgoing C-cup). Its full O_p therefore lies in common-small [a−1]×[b−1]. This conclusion does not require the label to be a C-source or the rank y exactly b.

## 2. Duplicates inject into the common-small lattice

By the proved truncated incoming ideal theorem, any duplicated type corresponds to an actual pair p<q of C-related labels with y_p=b and y_q=b+1, and the duplicate pairs form a matching. In particular every such p belongs to

    L = {p : y_p=b and p has a C outgoing edge}.

Every pair of points in L is B: if a pair is C the later point's cap rank is at least one larger than its predecessor's (the earlier theorem). Thus their O_p are pairwise distinct by B-rank separation, while each lies in common-small by Section 1. This injects all duplicate types into a lattice of size G. More strongly, let z count actual C-isolated labels whose full O fits common-small. They are B-related to all of L and to one another; all these O labels are distinct in the same small census. Hence

    dup ≤ |L| ≤ G−z.

The exact truncated incoming identity n=F+dup−miss gives

    n ≤ F+|L|−miss ≤ F+G−z−miss ≤ F+G.

Here miss counts actual absent truncated incoming types in the full a×b lattice, not outgoing source/sink vacancies. It must not be conflated with those other deficits.

In the D2 leading-width-two coefficient statement, the equivalence to this sector subfamily therefore gives the universal bound (for a=A,b=N+1−A≥1)

    Σ old binom(N−t_i,A−E_i)
        ≤ binom(N+1,A)+binom(N−1,A−1).

At degenerate grades a or b zero the exact leading bound holds trivially by the earlier equivalence proof. The bound still leaves a nonzero binomial term, so it does not settle original D2. As a mass consequence for that extreme-zero subcase, summing over A for any sufficiently large N and dividing by 2^N yields old mass ≤2+1/2, or total mass ≤7/2 including sole zero anchor. This is weaker than the conjectured 3, but sharper than bounds with additional rank-layer terms. (For N≥1, sum over A of binom(N−1,A−1)=2^(N−1).) We do not generalize to the full D2 problem without a boundary anchor.

## 3. Exact equality consequences; remaining gap

If n=F+G in this bound, all intermediate inequalities must be equalities: miss=0, z=0, |L|=dup=G. Every small outgoing ideal is therefore represented exactly once in the duplicated low label group L, and every such label has its distinct high duplicate partner. The local L-only stock is B-only with ordinary cup≤a−1, cap≤b−1 and sharp size G. Its own outgoing B ideals are contained in their respective global O_p, and distinct; full census forces pointwise equality (both families exhaust the same small ideal lattice and total areas agree). By the standard incoming/outgoing duality for a full ordinary cup-cap census, its own incoming ideas are exactly the rotated complements of those local O_p. These are exact rigidity constraints for an equality-in-upper-bound candidate, not an existence statement and not a proof of impossibility.

Moreover miss=0 implies every a×(b−1) incoming ideal is occupied by a genuine label with y≤b−1 (high labels and low rank-b labels have truncated height b). Thus the lower incoming-cap rank group itself is a maximal ordinary B-not-required cup/cap stock with cup≤a and cap≤b−1 and size binom(a+b−1,a). Its local incoming ideals are pointwise equal to their full incoming ideals, again by containment, injectivity, full census and area. This does not make that group B-only; its localordinary rank census and the equality constraint are what is proved. A possible next step is an actual path interaction between this lower saturated census and the two fully occupied matched rows.

The native verifier is the previous independent truncated-ideal replay augmented by full outgoing B rank reconstruction and checks of small-census injectivity and every count inequality above. The universal n≤F+G proof does not rely on those controls, and the exact target F remains open.
