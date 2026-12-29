# Universal 8/5 coefficient via single-short-gap protected double centers

## Statement

In the original actual-plane signed clique model, with no direct old-old wires, every old word of size at most two,

    c_2(t) <= floor((8t+4)/5),   t>=1.

This analytically improves the earlier universal coefficient 5/3. We use the same permitted first-counterexample reductions and exact face/corner slack accounting, plus a new **one-short-gap irredundance lemma**. The proof does not claim any actual stock attaining the coefficient 8/5.

## 1. First-counterexample setup

Use the exact continuous-to-Boolean plane-clique equivalence. Suppose a smallest paid-budget counterexample to f(t)=floor((8t+4)/5) exists. The t=1 and t=2 state-count bounds two and four give t>=3; any violation then has at least six old labels. Since each unit increment of f is at least one and each two-coordinate increment at least three, the two safe reductions deleting at least one paid pair at loss at most one old, or at least two pairs at loss at most three olds, both preserve a violation at a smaller positive paid count. If the resulting paid count is zero there would still be more than one surviving old, impossible.

Remove individually redundant direct-contact requirements without changing traces. A singleton old can be removed by fixing its opposite fibre, losing one old and at least one pair, so none exists in the minimal violation; an empty word likewise impossible. Globally fixed coordinates may be removed at no old loss. Thus all actual old words are irredundant two-literal words and every individual sign feasible.

Use the genuine unjoined rotation skeleton Q of actual M edges and S-suppressed old paths. Let m be the old count, g=2t−m, L the number of hidden poles with no S contacts, B the old corner occurrences touching M at both ends, and c_0 the number of connected Q components. The global corner identity for degree-two olds is

    2g=2L+B.

Any facial rotation orbit has at least one matching dart, and its cyclic gaps between successive M darts have sizes 0,1,2. A longer gap would have its second S old corner doubly ordinary, contradicting the local Jordan theorem. The exact total counts of gap occurrences of sizes zero and one are L and B respectively (immediate matching reversal at a hidden leaf, or doubly marked S corner). Thus the total short-gap count is

    R_short=L+B=2g−L.

The Euler orbit count, summing component rotation face walks with no joining bridges, is

    F=t−g+2c_0.

All these counts include repeated actual edges and vertices exactly through their physical dart occurrences.

## 2. Protected middle center and the safe deletion

In a double gap q--S--h--S--p, the two actual S old words W_1={q,h},W_2={h,p} are different: the shared hidden pole h has its distinct retained M dart, so immediate reversal of a single actual S contact there is impossible. Both words are feasible separately and pairwise disjoint. Therefore F(q,p) holds (outer negative incompatibility): if q,p were jointly feasible, all three pairs of {q,h,p} would be feasible; 2SAT majority closure supplies a joint state satisfying all three negatives, overlapping both words. Here and below word notation denotes the required physical negative signs of its listed poles.

Call h protected if conditioning on h-positive preserves a nonempty trace of every actual old other than W_1 and W_2. Those two are then exactly the old traces lost by this conditioning. If a protected h has a nonisolated actual matching mate, some original S old directly requires the mate's negative, distinct from W_1,W_2 because it cannot directly require both opposite poles. That word survives the condition and loses its h-coordinate contact, becoming a singleton on its other coordinate (if that remaining contact is fixed negative the resulting empty word contradicts coexistence of the many other surviving olds; fixed positive would contradict nonempty survival). Conditioning on the singleton's opposite fibre and deleting it loses just one more old and at least one more paid pair. Thus a protected h with nonisolated mate supplies a safe two-pair/three-old deletion contradicting minimality. Every protected center in a minimal counterexample must have an isolated actual matching mate.

In the applications below a protected center has actual S-degree two: any other S old directly contacting h would have no surviving witness with h-positive, contrary to protection. Thus its two S contact darts and one M form exactly one ordinary hidden turn between its S darts. Every occurrence where it is a protected middle of a double gap uses this one turn. No actual protected center can be counted twice across the collection of face rotation orbits. As matching mates of distinct poles are distinct, at most L protected centers can be counted in the whole stock.

## 3. Every wholly double (clean) orbit supplies protected centers

Write the cyclic matching darts p_i--q_i and their following double gaps q_i--S--h_i--S--p_(i+1). The outer incompatibility F(q_i,p_(i+1)) just proved gives the full negative implication q_i-negative=>q_(i+1)-negative, because the latter is the opposite-polarity mate of p_(i+1). Around a wholly double cycle these implications make all q_i negative requirements equivalent. Thus the outer q_i,p_(i+1) are globally complementary; precisely one is negative in every full feasible state.

Consequently the two S words at h_i partition its entire negative fibre. Fixing h_i-positive loses just those two and preserves all other old words; hence h_i is protected. Every wholly double (clean) orbit supplies at least one actual protected center. No actual identity distinction has been assumed across its cyclic matching labels; a literal equivalent to its opposite would already contradict individual sign feasibility.

## 4. An orbit containing exactly one length-one gap (and no zero gaps)

Write its unique short gap as q_j--S--p_(j+1), with actual short old W={q_j,p_(j+1)}. All other gaps are double. There is at least one double gap, since otherwise the single M dart would join the two opposite required poles of W, impossible.

No actual matching edge repeats on this one-short face orbit in a clique with more than one label. Indeed every feasible state witnessing some other old word does not witness W. Its absence restores the negative implication q_j=>q_(j+1) *in that state*, because the only forbidden transition here is precisely the simultaneous short requirements q_j-negative and p_(j+1)-negative. All other gaps have their full-bank q_i=>q_(i+1) implications. Thus in such a witness all cyclic q indicators agree. If a physical M edge had both opposite darts in the orbit, this q occurrence list would contain both opposite literal requirements, which cannot agree in a feasible state. Since another old has a nonempty trace, such repetition is impossible.

Nor can the actual short S word W appear again somewhere in a double gap of this same orbit. If it did, its physical suppressed edge would have both opposite darts on this orbit. Its one-gap occurrence is immediately M-adjacent at both endpoints; its supposed double-gap occurrence immediately M-adjacent at one endpoint (the outside gate of that double gap). At this common actual hidden endpoint the same S old-contact dart would consequently be adjacent to the retained M on both sides, so that hidden pole has only those two retained edges in its Q rotation. The adjacent actual M dart would then occur in both opposite directions in this very orbit, already ruled out. Thus every actual double-gap old in this orbit is distinct from W, and adjacent words within any double gap are distinct as before.

Fix any double gap i with middle h. We claim W has a feasible witness with h-positive. Suppose otherwise: its full word forces h-negative. Since W is a feasible pair of direct negatives, the 2SAT pair consistency property implies that at least one of its individual two negatives forces h-negative. Otherwise each of q_j-negative and p_(j+1)-negative would be separately compatible with h-positive, and their feasible mutual pair together with those two witnesses would yield by majority a state satisfying all three requirements (including h-positive), contradiction.

The full-bank negative implications along the other double gaps form a linear chain from q_(j+1)-negative through all subsequent q positions to q_j-negative. For the selected double gap i in that chain,

    q_i-negative implies q_j-negative,
    p_(i+1)-negative implies p_(j+1)-negative

where the second follows by reverse complement (contraposition of the corresponding forward chain from q_(j+1) to q_(i+1)). If q_j-negative individually implied h-negative, the first implication would make the direct h contact of S(q_i,h) redundant. If p_(j+1)-negative individually implied h-negative, the second would make the h contact of S(h,p_(i+1)) redundant. Both are forbidden by normalization. Therefore W indeed has a witness with h-positive.

For every other actual old X distinct from W and from the two actual S words at h, any feasible witness of X has W absent. As above the q indicators in that witness are all equal around the cycle, so the two outer negatives of this double gap are complementary in that particular state. If h-negative were also true, it would witness one of the two actual S words at h, contradictory to disjointness. Thus every X of this kind forces h-positive. W has its just-proved h-positive witness, and the two adjacent S words require h-negative. Consequently h is protected in the exact safe-deletion sense of Section2. This applies to **every** double gap of the one-short orbit, not just some of them. It is independent of global matching comparators elsewhere and does not assert h-negative incompatible with W's entire word.

This proves any orbit with exactly one length-one gap and no zero gaps has at least one actual protected middle center.

## 5. Count short gaps and protected faces

A face orbit with a unique short gap of length zero is impossible. Such a gap is an immediate reversal of one actual matching edge at its isolated hidden pole, giving successive q labels that are actual opposite physical poles. All the remaining double gaps yield a cyclic chain of negative implications from one of these labels to the other, which forces a feasible individual negative literal to imply its opposite, contradiction. If an orbit has no nonzero gaps at all in this case it would consist of only one M dart, impossible for a closed physical walk; the argument applies to every possible unique zero gap.

Call a face orbit good if it is wholly double (no short gaps) or if exactly one short gap occurs and it has length one. Each good orbit supplies at least one protected center by Sections3–4. Such centers are globally distinct across gap occurrences and require isolated actual matching mates in the minimal violation. Hence the number of good orbits is at most L.

Every other face orbit has at least two short gaps (the unique-zero case is excluded). Thus their number is at most R_short/2=(2g−L)/2, without even subtracting the short gaps used by the good orbits. Combining,

    F <= L + (2g−L)/2 = g+L/2.

Since L<=g (from 2g=2L+B, B>=0), the exact Euler count yields

    t−g+2c_0 <= g+L/2 <= 3g/2,
    2t+4c_0 <= 5g,
    m=2t−g <= (8t−4c_0)/5.

In particular m<=f(t), contradiction to the first violating stock. This proves the asserted universal 8/5 coefficient and its stronger normalized subtractive component term.

No old word support-degree cap other than the given size-two rule, no polarity saturation, and no simple-boundary assumption is used. Repeated actual matching/old identities in the one-short case were explicitly accounted for before applying the sign and contact arguments. The proof's possible further improvement lies in counting clean single-M triangles, not in assuming the upper coefficient is achievable.

## 6. Additional exact local control

The companion b5-degree2-one-short-exact-control-replay.js independently enumerates all actual abstract 2SAT banks for the small one-short orbit systems with k=2 (three bits) and k=3 (five bits). It first keeps only assignments obeying the necessary double-gap implications and at most one orbit old-word activation, then exhaustively checks all subsets for every-sign feasibility, every old trace nonempty, exact binary pair-closure, and individual contact irredundance. For k=2 it examines 63 subsets of six local states, finding one legal bank, in which the short word has an h-positive witness. For k=3 it examines 1,023 subsets of ten local states and finds no legal bank; this is only a small local conditional control and is not extrapolated. The same script separately checks the basic two-zero special-orbit sign pattern used in subsequent refinements. The general one-short protected-center assertion is analytic by pair consistency and signed implication chain above, regardless of these small results.
