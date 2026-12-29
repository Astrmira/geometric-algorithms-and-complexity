# Two disjoint suppressed S squares cannot support K17 on eight paid pairs

## Theorem

Consider the remaining actual normalized eight-pair old clique profiles with m=8 suppressed S words, zero zero-old quadrangles, and either fifteen or sixteen type-one quadrangle corners (at most one S-side dart belongs to any long face, in total). As proved in b5-m8-remaining-unicyclic-support, every paid pair is S-used. If its actual suppressed S graph consists of two vertex-disjoint four-cycles, then the total number of mutually disjoint nonempty old traces is at most sixteen. Thus these two-square support inventories are impossible for K17, independently of the old degree excess.

This is a direct actual plane and majority/sign argument, not a finite sign-bank or support search. It excludes the unique support with a model in the recent relaxed q15/16 D0 side-incidence sieve (other inconclusive supports remain).

## 1. Two empty caps and their hidden poles

Let one S cycle have actual hidden poles q_0,q_1,q_2,q_3 in cyclic order. Adjacent S words with a common endpoint force the two opposed negative requirements q_0,q_2 incompatible, and likewise q_1,q_3 incompatible. Choose their actual simple hidden-only signed conflict routes. Each route avoids the other two boundary coordinates (their negatives are compatible with both endpoints of its incompatibility by the adjacent S words). The two conflict routes are coordinate-disjoint by signed intersection: each possible crossed incompatibility pairing includes an adjacent S endpoint pair, which is feasible. Their actual physical paths cannot cross the S cycle or visit its other boundary poles, since S edges suppress original old-contact paths in the plane. Thus each lies on one side of the S Jordan cycle, and the two lie on opposite sides because their endpoints alternate.

Every actual conflict route starts and ends with its endpoint M edges. Hence the two actual mates of one opposite parity pair lie on one side, and the two mates of the other parity pair lie on the opposite side. The second S square is a connected disjoint drawn cycle, lying wholly on one side of the first. All its actual paid mates lie on the same side as that second square because their matching edges cannot cross the first S cycle. There are exactly eight S-used physical poles in the two squares together, and all eight paid pairs are represented by S-used poles. Therefore each paid coordinate is represented by exactly one such physical pole; the eight mates are distinct physical poles not on either S cycle. There are no other hidden coordinates.

On the sphere the two disjoint S cycles bound two disjoint open disk caps (each chosen on the side not containing the other S square), with the remaining complement an open annulus. For each square relabel its parity so that the mates of q_0,q_2 lie in its empty cap and those of q_1,q_3 lie in the annulus. The only hidden poles lying strictly inside a given cap are thus the two mates bar(q_0),bar(q_2). No actual direct contact from an old strictly inside a cap can reach a hidden pole strictly outside that cap except at a boundary pole: it would cross the actual S-cycle curve. Likewise an annular old cannot contact a cap-interior hidden pole. Every remaining (unsuppressed) old lies strictly in one of the two caps or the annulus because the S cycles themselves consist only of their hidden endpoint poles and the original two-contact S paths, disjoint from remaining old vertices.

## 2. Exactly two cap words per square

A remaining old inside the cap has degree at least three. It can require at most one of the four q_i-negatives: two adjacent negatives would satisfy an already existing S word, and two opposite negatives are incompatible. It can have at most the two other physical cap-interior contacts bar(q_0),bar(q_2). Therefore it has exactly three contacts, namely both these mate negatives and one boundary negative. That boundary negative cannot be q_0 or q_2 because the corresponding opposite mate is already required. There are just two possible cap old words:

    {bar(q_0),bar(q_2),q_1},  {bar(q_0),bar(q_2),q_3}.

Each can occur at most once, since two identical nonempty words would not be disjoint. Thus at most two remaining olds inhabit the cap.

Each of the four S-cycle edges has one facial side toward the cap. With zero zero-old quadrangles and at most one long S dart in the entire graph, at least three of these four sides are type-one quadrangles. A type-one face on the cap side uses the matching edge of its S endpoint whose mate lies in the cap (there is exactly one such endpoint by the opposite parity geometry). Its unique remaining old is in the cap and directly requires that mate negative and the other S endpoint negative. Across the four possible cap S sides the four contact-pair requirements are therefore

    {bar(q_0),q_1}, {bar(q_0),q_3},
    {bar(q_2),q_1}, {bar(q_2),q_3}.

Either candidate three-contact cap word can account for at most two of these distinct type-one corner occurrences, those using its boundary literal. A single cap old cannot cover three genuine cap-side units. Thus at least two cap olds exist. The preceding upper bound proves exactly the two displayed three-contact words are physically present and nonempty. This reasoning applies separately to both squares even if the unique omitted long S side lies in one cap. There are exactly four cap olds in total.

## 3. Annular old count by actual remaining sign traces

Let W' be the actual feasible hidden sign bank restricted to states that witness none of the eight S words and none of the four cap words just proved present. Every annular old's nonempty trace lies wholly in W', by pairwise disjointness of all old traces.

For each square, no state of W' can require q_1-negative or q_3-negative. Indeed if q_1-negative, avoiding the two incident adjacent S words forces q_0-positive and q_2-positive, equivalently bar(q_0),bar(q_2) negative, giving the actual established first cap word. The q_3 case is identical. Therefore in every state of W' both actual annulus mates bar(q_1),bar(q_3) are negative, and the two boundary negatives q_1,q_3 are never selected. The two other possible boundary negatives q_0,q_2 are mutually incompatible by the S-square diagonal conflict.

An annular old can contact only the four respective boundary poles or the two actual outer mates of each square; it cannot contact either cap-interior mate. Nonempty trace excludes any direct requirement of q_1-negative or q_3-negative. Its direct requirements at the outer mates bar(q_1),bar(q_3) are automatically true throughout W'. The only remaining useful conditions are at most one boundary negative from {q_0,q_2} of the first square and at most one from the analogous opposite pair of the second square. Thus each annular word's actual trace is exactly W' intersected with its selected requirements of this simple two-group form. Extra physical contacts to automatically satisfied annulus mates cannot create further distinctions.

No selected requirement set can be contained in a distinct old's selected requirement set: if it were, the second old's nonempty W' trace would lie in the first one's, contradicting disjointness. Equal selection sets are also impossible. If some annular old has no chosen requirement, its trace is all W' and there is at most one annular old. Otherwise the selection sets are one of two first-square single selections (rows), two second-square single selections (columns), or the four two-choice selections (cells). If r rows and s columns are used, no cell incident to a selected row or column can be used, by the just-established containment rule. Hence their number is at most

    r+s+(2−r)(2−s) = 4−r−s+rs <= 4,   for 0<=r,s<=2.

This bound uses no assumption that W' is the full 3-by-3 bank or has any particular distribution: it only uses real trace inclusion and nonempty words.

There are at most four annular olds, exactly four cap olds and eight suppressed S olds, giving at most sixteen olds in total, contradiction to K17. The degree of an annular old may exceed three; the physical contact restriction and trace-inclusion argument cover arbitrary extra contacts. There is no sufficiency assertion about any of the other contracted unicyclic support types.
