# Irredundant two-old long faces with one matching side: two surviving gap words

## Result

In a normalized actual plane B5 clique, consider a long reduced face with O=2,M=1,B=0 and S=3 or4; suppose its old corner contact edges are semantically irredundant in their respective full old words. Up to exchanging the two gaps and reversing the cycle, the only possible boundary gap words under the exact necessary exterior-route test are

    S=3:  SMSS | empty
    S=4:  SSMSS | empty.

The bar separates the two old corners' intervening hidden gap walks; S is one suppressed old edge, M is one actual matching edge. In particular the two remaining old vertices share an actual hidden pole at the zero-length gap. These are necessary patterns, not claimed realizations.

The assumption holds for all degree-three old vertices in a maximum-m extremal realization. It also holds at a degree-four old on the sole long octagon of the m=9,D=1 K17 profile from b5-t8-k17-m9-degree4-hexagon-reduction: deleting a redundant contact boundary edge of that long face maintains m, lowers D, merges the long face with another face (the edge is nonbridge, as the repeated-edge subwalk argument below also shows), and creates no all-C hexagon, contrary to the minimum-D choice. The same deleted-edge argument applies at any degree-four old in that sole-long-face profile.

## 1. Occurrences and distinct S edges

There are two old boundary occurrences, and their intervening gaps have the form S^i M S^j and S^k, with each run length at most two. The old occurrences are distinct: across a zero-S gap equality would immediately reverse the contact edge at a hidden pole which also has its matching edge; across one S it would contain the whole S trace; across two S their outer negative requirements are incompatible. These are impossible.

All S side occurrences in these faces are different actual S edges. Indeed if any occurs twice it is a bridge of the connected reduced plane graph (both darts of one edge belong to one face precisely for a bridge). Removing those darts splits the boundary into two nonempty closed subwalks: each endpoint of S has a matching edge, so immediate reversal cannot occur. The two subwalks together have just two old corners, one matching side, and at most two S sides. A nonempty pure-S closed subwalk of length at most two is impossible: a loop is forbidden and a reversal at its inner endpoint cannot occur by its retained matching edge. A closed subwalk with one old and no M must have at least three S sides. Zero S reverses an old contact at its hidden end; one S is a triangle with an old whose trace would be contained in the S trace; two S require the outer endpoints incompatible, contradicting the old trace, and these endpoints are distinct because the old corner uses distinct C darts. Similarly a closed subwalk with one M and no old must have at least four S sides, because the S-distance between matched poles is at least four after normalization. Thus neither split subwalk can have O+M<=1 (the O=M=0 case just discussed), but their total O+M is three, contradiction.

A repeated C edge would also be a bridge, whose two darts create at least two occurrences of its old endpoint because immediately reversing that edge at the old is impossible (degree at least three). The two old occurrences of the face were proved distinct. Thus no boundary C edge repeats and all are nonbridges.

For the surviving SMSS|empty shape write the boundary A--a--p--q--s--b--B--v--A, with S edges a-p,q-s,s-b, matching p-q, and two boundary C contacts for each of A,B. The five path poles a,p,q,s,b are distinct: a=q or s=p would give an S edge between mates, s=a would place matched poles p,q at S-distance two, b=p would likewise put mates at distance two, b=a puts them at distance three, and b=q would immediately reverse an S edge at s. v is distinct from a,b since these are distinct contacts of A,B; v=p or s intersects the corresponding boundary S word; v=q conflicts with b-negative by the two-S run. Thus this actual octagon is a simple cycle, even if some distinct physical poles belong to the same additional paid pair. In particular its C boundary edges are nonbridges.

## 2. Extra exact route constraints

Start with the occurrence Boolean relaxation F,E,K,T in b5-t8-k17-m10-profile-reduction, Section 4, and its standalone companion b5-two-old-one-M-five-S-replay. F(s,t) is ordinary incompatible negative requirements, E(s,t) exterior incompatibility, K(s,O) incompatible source with some direct requirement of old O, and T(s,O) exterior analogue. Keep every original necessary clause and add the following.

* Every two distinct S words are disjoint. Thus among their four cross-negative pairs at least one is incompatible: the four-term F clause. Section 1 establishes that all S occurrences really are distinct actual words in these faces; no assumption about distinct hidden occurrence labels is needed.
* For the actual matched poles a,b, no old can have both K(a,O) and K(b,O). Otherwise its nonempty trace forces both opposite signs. Further F(i,b) and K(a,O) imply K(i,O), because i-negative implies a-negative. Swap a,b for the other orientation. E(i,b) and T(a,O) similarly imply T(i,O) by signed exterior concatenation along the retained boundary M. These exact implication rules apply independently of hidden occurrence coincidences.
* If an old O's boundary contact p is one of the matched poles p,q, and its other boundary contact is r, then F(q,r) is false under contact-irredundancy. Otherwise r-negative implies p-negative, so deleting the C contact to p leaves the whole word trace unchanged.

These new constraints are literal necessary Boolean clauses. The geometric proof of the original occurrence/exterior separation allows nonsimple boundary walks, so the tests cannot lose an actual candidate due to omitted equality constraints. For the relevant high-degree sole-octagon case, it suffices to enforce the last irredundancy clause at the matched-endpoint adjacent old in the MS|SS and MSS|S patterns: its C edge lies on the sole long face and is nonbridge. This follows also directly for these two patterns: the hidden S/M path has length two or three with no repeated pole (mates cannot be S distance <=3, and immediate S reversal forbidden), and the other one-/two-S gap forms distinct poles by the same reversal rule. If an incident C edge were a bridge, the original long face would visit that old twice, already excluded by the distinctness of its two old occurrences. In any long face a C bridge is traversed once in each direction, forcing its old endpoint to occur at least twice because the old has degree >=3; immediate reversal at that old is impossible. Thus the deletion argument in the result applies without any supposition of surviving patterns.

## 3. Finite replay

The inequalities 0<=i,j,k<=2 and i+j+k=3 or4 give eight gap types up to reversal (i<=j). The exact bounded replay gives:

| Gap words | Variables | Clauses | Nodes | Survives relaxation |
|---|---:|---:|---:|---|
| MS, SS |36|246|1|no|
| MSS, S |36|249|1|no|
| MSS, SS |50|429|3|no|
| SMS, S |36|251|1|no|
| SMS, SS |50|433|5|no|
| SMSS, empty |36|258|1|yes|
| SMSS, S |50|438|1|no|
| SSMSS, empty |50|447|7|yes|

The two surviving records in the controls are Boolean necessary-relation assignments only. The recursion is a complete truth-value branch search to first model, with unit clause propagation; all exclusions are exact, and no limit is reached. This is a local reduction, not a physical sign-bank existence claim or elimination of the remaining octagon.

