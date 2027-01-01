# ES path dual: near-complete prefix spectrum, explicit missing-prefix charge

Supplement to the exact complete-prefix-spectrum tight-transport packet. Let W_i be the actual rank scan words, l_i=u_i+v_i, α_i=2^(-l_i), for an arbitrary finite general-position stock of at least two points. The code is prefix-free. Write δ=1−sum_i α_i≥0.

Let B be its set of **minimal missing prefixes**: words b having no actual word extending them and no actual word as their prefix, whose proper prefix of length |b|-1 *does* have a codeword descendant. Equivalently these are the missing child subtrees in the finite trie of actual words. They are disjoint prefix cylinders and sum_{b∈B}2^(-|b|)=δ. For each b put c(b)=the number of letters opposite to its first letter in its remaining positions (number of V after initial H, or H after initial V). For every cap vector 0≤x_i≤min(2α_i,1/2), the following rigorous lower bound is achievable by random sequences of size at most two:

    E L(J) ≥ sum_i h(x_i) − 1 + δ − 2 sum_{b∈B} c(b)2^(-|b|),    (1)
    Pr(i∈J)=x_i.

In particular the loss compared to path_dual (1) is at most 2(K−1)δ where K=max l_i; the more refined displayed correction can be zero or favorable. For example if every missing prefix has only its initial letter repeated, then c(b)=0 and the exact desired bound holds with additional δ slack. This is not a general proof for all incomplete codes.

## Partial virtual pairing and missing intermediate words

Fix common length K=max l_i. A virtual word is **occupied** if it extends an actual W_i, and then has a unique actual label. Other virtual words are missing. Uniformly select a pair Vw,Hw for each tail w of length K−1, now leaving an endpoint absent if the corresponding virtual word is missing. Each actual label has inclusion probability 2α_i before any thinning.

When both endpoints are occupied, they are distinct labels i<j by the dominance/event lemma of the complete-code packet. The same virtual cup and cap transformations exist on the whole binary cube even when their intermediate virtual words are missing. Drop all missing intermediate words. The actual cup/cap can still be read from the remaining words after removing repeat actual labels, with controlled loss.

Precisely, the virtual cup transformations move the distinguished excess V rightward through successive H positions, then flip it to H. Between any two retained virtual words in this sequence (possibly skipping multiple absent words), the net change is a swap between the distinguished positions, or a final flip if the later retained word is the end B. Their incomparable-state interval is exactly the union of the consecutive transformation intervals between them: an interval of form [p,q−1] for a swap or [p,K] for the final flip. The corresponding intervals for successive retained pairs are disjoint and strictly increasing. The actual rank paths are prefixes of these virtual words and distinct actual endpoints must be ordered by dominance; their post-update vertices at the real mutual edge must lie in this differing interval by the same common-vertex lemma. Thus adjoining retained pairs causes strictly increasing real edge slopes, even across several skipped virtual operations. In the cap transformations the analogous intervals are disjoint and strictly decreasing, yielding strictly decreasing real slopes.

To control length after projection and repetitions, consider the cup. The earlier changed positions in its operations are exactly the H positions of final B. Before each such operation its common preceding prefix with the next word equals final B up to position p−1. All operations with p≤l_j are relevant (there are exactly u_j), and whenever two relevant virtual words are occupied, their labels are distinct, even when separated by missing words: their first difference p≤l_j has the shared prefix agreeing with B, so a common terminating actual leaf earlier than p would contradict l_j≥p. After the final relevant operation all remaining virtual words extend the actual B word and hence are occupied and equal j. The relevant endpoint is occupied. Consequently skipping any missing intermediate relevant virtual word loses at most one transition, and there are no other losses. The cap proof is symmetric using the V positions of initial A; initial irrelevant words equal i, and relevant occupied words give distinct actual labels. Therefore, if m_U,m_C count the missing intermediate virtual words in the two whole virtual chains for this selected pair, its actual merge cost obeys

    C_ij^merge = u_j+v_i−H_ij+1 ≤ 1+m_U+m_C.                    (2)

Counting all missing intermediate words rather than only relevant ones is a safe upper bound. Both actual endpoints are present, so no endpoint loss is charged. The merge cost is always at least one by the endpoint rank definitions. This is a genuine chain lower bound in the original physical stock; missing words are never realized as points.

## Congestion charge by the shortest missing prefix

Every internal virtual word of a cup transformation from Vw to Hw begins with H, and differs from its final virtual B only by one H position p≥2 changed to V (at the distinguished V). Thus for a given missing virtual word z beginning H, each use as a cup intermediate corresponds to exactly one of its V positions p≥2, and the final B is recovered by flipping that V to H. Distinct such positions determine distinct virtual pairs. If z extends minimal missing prefix b, the changed position must be ≤|b| for B to be occupied; a later change would preserve b and remain missing, which is excluded because we only charge pairs with both endpoints occupied. Hence z is charged at most c(b) times. For a cap transformation the internal missing z begins V and differs from its initial actual-paired virtual A by one V position p≥2 flipped to H; its possible charges are exactly of the symmetric kind H positions in the remainder, again ≤c(b). A missing word cannot be both types (opposite first bits). In particular these bounds are independent of the arbitrary common extension length and include variable-depth actual words.

There are 2^(K−|b|) missing virtual words under b. Dividing their total maximum visits by the number 2^(K−1) of equally sampled pairs gives

    E[1_both_occupied (m_U+m_C)] ≤ 2 sum_b c(b)2^(-|b|).       (3)

## Thinning, endpoint slack and resulting expectation

At any present endpoint i retain with marginal p_i=x_i/(2α_i). At an absent endpoint set p=0 and d fraction=0. For both endpoints choose the two-Bernoulli coupling with minimum joint retention b_0=max(0,p_A+p_B−1). Output the retained actual increasing sequence, possibly empty. Exact expected label margins are x_i because its unthinned inclusion probability is 2α_i. Conditional score is p_A l_A+p_B l_B−b_0 C^merge if both present (omit absent terms and use zero merge cost otherwise).

Write d_i=h(x_i)−l_i x_i. As in the complete-prefix lemma, for p_i≤1/2 its normalized d fraction d_i/(2α_i)≤1/2; for p_i≥1/2 it equals 1−p_i≤1/2. Every pair satisfies

    d_A/(2α_A)+d_B/(2α_B)+b_0 ≤ 1,

with absent fractions zero. More precisely if exactly one endpoint is absent, then b_0=0 and the single fraction ≤1/2, yielding at least 1/2 slack; if both absent, slack is one. Thus the inequality subtracts one half for each absent endpoint. There are δ·2^K missing virtual endpoints, each belonging to one pair, and 2^(K−1) pairs, hence after averaging

    sum_i d_i+E b_0 ≤1−δ.

The conditional extra merge penalty is b_0(C^merge−1), nonzero only on pairs with both present. Using b_0≤1, (2) and (3) bound its expectation by 2 sum_b c(b)2^(-|b|). Substituting into the score expectation gives exactly (1). Normalized missing-cube counts and endpoint slack have the stated factors of two.

## Real counterexample to unmodified natural pairing, not to optimal transport

On six actual general-position integer points

    (0,-21),(1,-3),(2,72),(3,-58),(4,98),(5,77),

the ordered actual words generated by the slope scan are

    VVV, VHVV, VVHH, HVV, VHH, HH.

Here K=4, virtual occupancy 12 of 16, α sum 3/4, all l_i≥2. At the maximal permitted caps x_i=2α_i, all occupied endpoints retained. Of the eight natural same-tail virtual pairs, five contain two actual labels; their total merge cost is 9, so expected penalty is 9/8 rather than the needed at most one (h(x_i)=l_i x_i). Thus natural pairing misses the target by exactly 1/8. This does not deny the existence of a different real distribution. Indeed independently enumerating all 8! reassignments of the opposite first-bit endpoints, including missing slots, gives minimum merge cost 4, which attains the feasible target. The failure specifically rules out a loss-free claim about the fixed natural pairing; global re-pairing may be much stronger.

## Controls

83 actual stocks, of which 35 incomplete, 1,218 missing virtual words in 351 minimal-prefix cylinders, and 209 occupied-both pairs on incomplete codes with 372 checked missing-intermediate visits. Native verifier tests every retained virtual cup/cap projection as an actual physical strict chain, congestion of each missing word against c(b), normalized exact rational interpolation/cap expectations, and refined prefix-hole bound. It also exhaustively certifies the fixed natural six-point failure and exact repaired pairing cost. This is a mathematically explicit structural partial bound, not a resolution of general path-dual or ES.
