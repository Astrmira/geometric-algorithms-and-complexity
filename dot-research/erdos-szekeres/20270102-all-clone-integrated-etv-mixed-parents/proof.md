# Integrated ETV bound for all negatively cloned parents, including mixed joins and arbitrary known ETV cases

This is a different and larger scope than the earlier low-only binary tree theorem. It gives a direct connection to the Erdős–Tuza–Valtr (ETV) conjecture for ordinary plane geometry. It does not assume all parent geometries are reducible to low binary joins.

Let a,b≥1,K≥a+b. Let P be an arbitrary GP stock with both x and y strictly increasing in the same order. Replace EVERY parent by a tiny negative strict-cap cluster of size m_i=e_i+1≥2; inter-parent edges remain positive and preserve parent triple orientations. Assume actual Xcup≤a, rotated cup≤b and convex size≤K. Ordinary Xcap is omitted (imposing it only strengthens the upper). Write c=K−a−b.

**Theorem.** The exact maximum count of these all-cloned stocks is

    C(a+b,a)+c C(a+b−2,a−1),                             (1)

when the parent stock is any recursively ordered binary positive low/high join stock. The upper and same achievable maximum also hold for arbitrary all-cloned positive parents if the relevant ETV instances hold. In particular the result is unconditional for arbitrary positive parents when min(a,b)≤3, using Baek's proven 4-cap ETV cases, and for parents satisfying the decomposability hypothesis in Baek–Balko's Theorem 8. No ETV theorem for arbitrary larger parameters is assumed. The general architecture with both singleton parents and clones at arbitrary mixed low/high joins remains open in this theorem; the preceding low-only result did handle that.

## 1. The parent threshold capacity

For nonnegative p,q and integer t≥1 define

    E(p,q,t) = sum_{i=max(0,t−1−q)}^{min(p,t−1)} C(t−1,i)
                            if t−1 < p+q,
             = C(p+q,p)    if t−1 ≥ p+q.

Equivalently when h=t−1≤p+q, it counts length-h binary words with at most p H letters and at most q V letters (the formula at equality agrees). When h>p+q use the ordinary pure cup–cap capacity. E(p,q,1)=1, including all zero-dimensional cases.

ETV asserts precisely this upper for arbitrary plane stocks having cup length≤p edges, cap length≤q edges and convex size≤t, in the nontrivial parameter range. To apply its usual vertex-count formulation use forbidden cup p+2, forbidden cap q+2 and forbidden convex t+1. If either p or q exceeds t−1, reduce it to t−1 since a longer cup/cap already violates the convex limit; this does not change the length-h word count. If t−1≥p+q, the ordinary cup–cap theorem suffices. For t=1 or t=2 handle the one- or two-point convex bound directly. Thus the conditional hypothesis is only the relevant standard ETV instances, with no out-of-domain application.

## 2. A self-contained ETV upper for mixed ordered binary parents

A mixed ordered positive binary join recursively places all left parents before and coordinatewise below all right parents. All cross slopes are either strictly lower than every internal slope in both children (low), or strictly higher (high); choose independently at every internal node. Both are realized by rational translations (for low make the positive x separation sufficiently large after fixing the y separation, for high first fix positive x separation, then make y separation sufficiently large). Strict mixed triple orientations follow from the slope separation. Every induced subset remains of this class by pruning empty children and contracting the resulting unary nodes.

For a pure stock in this class, low join gives the exact pure maxima

    A=max(A_L,A_R+1), B=max(B_L+1,B_R),
    maximum cross convex size=2+B_L+A_R.

For high join interchange A and B. The crossing formulas follow because a maximal crossing cup can use internal edges in the right child only in the low case, and a maximal crossing cap in the left only. For prescribed endpoints the two independent maximal chains share their endpoint pair and form a convex polygon. High is the symmetric statement. These are actual geometry, not arbitrary colorings.

We prove by tree induction that a mixed parent stock with pure A≤p,B≤q, convex size≤t has at most E(p,q,t) labels. If p=0 or q=0, there is at most one point; if t=1 there is likewise at most one. If t−1≥p+q, use the standard cup–cap binomial upper. Otherwise put h=t−1<p+q. At a low join let s=B_L≤q−1, r=A_R≤p−1. The cross convex bound gives r+s≤t−2=h−1. Child counts are bounded by E(p,s,t) and E(r,q,t), respectively.

Here is an explicit injection of their counting words into the length-h words of the original p,q rectangle. For the left child, when h≤p+s, take all its existing length-h words, whose H count is at least h−s. When h>p+s, take all grade-(p,s) words and append exactly h−p−s V letters; their H count is p, and the resulting words are valid since h≤p+q. Hence every image on the left has H count at least min(p,h−s). For the right child use existing length-h words when h≤r+q, with H count≤r. Otherwise append h−r−q H letters to each grade-(r,q) word, obtaining H count h−q. Thus every image on the right has H count at most max(r,h−q). The images are internally injective by fixed-length padding, and disjoint because each of p,h−s is strictly greater than each of r,h−q: this uses r≤p−1, s≤q−1, r+s≤h−1, and h<p+q. This gives the desired sum bound. At a high join transpose p,q. The argument proves the entire mixed ordered binary ETV upper, whether or not one can orient all its joins as deep-below in a single global coordinate system. We do not claim this is a new proof of the general ETV conjecture or of Baek–Balko's decomposable-set theorem.

## 3. Layer-cake transfer from ETV to weighted physical cloning

For any original parent i define h_i=max_{j<i}(U_ji+C_ji), the maximum true convex size of a parent polygon whose right endpoint is i. Set h_first=0. Both cup/cap ranks here have FIXED endpoints, unlike split polygons, and are counted in edges. For any distinct j<i the actual negative-clone convex maximum over those parent extremes is

    U_ji+C_ji+1[e_j>0]+e_i.

This follows by the exact physical clone argument: a negative intra-parent edge can appear only at the start of a cup, at most one; a negative intra-parent cap track can appear only at the end of a cap and all its edges may be used. The simultaneous extrema share their actual extreme clones and form a convex polygon. Under the all-cloned hypothesis every earlier flag is one. Therefore each m_i≤K−h_i, also for the first parent since its whole cluster has size≤K.

Set p=a−1,q=b−1. Every parent has pure outgoing cup rank≤p, because a later clone of its own cluster can precede any positive cup starting there, adding a negative first edge. Every parent also has pure outgoing cap rank≤q, because under (-Y,X) that positive cap reverses to a rotated cup and can append one negative cluster edge. Thus the entire pure parent stock has pure A≤p,B≤q. This argument does not bound the ordinary actual Xcap.

For each integer t≥1 the substock P_t={i:h_i≤t} has pure cup/cap bounds p,q and true convex size≤t: any nontrivial polygon in it has right endpoint i and its fixed-endpoint ranks in the original parent stock are at most h_i. This substock need not be a prefix; the pointwise endpoint condition suffices. Hence under the ETV hypothesis (or the proven mixed parent theorem), |P_t|≤E(p,q,t). For t=0 there is exactly the first parent, since any later point has a two-point convex subset ending there. Also P_1 is exactly the first. Integer layer-cake gives

    sum_i m_i ≤ sum_i (K−h_i)
              = sum_{t=0}^{K−1} |P_t|
              ≤ 2+sum_{t=2}^{K−1} E(p,q,t).             (2)

If p=0 or q=0 there is only one parent, and (1) reduces to K. Otherwise p,q≥1. For t=2,...,p+q, the E term counts binary words of length t−1 bounded by p,q. Thus these terms together count every nonempty binary word with the bounds except grade-(p,q) words of length p+q. The total count of all bounded words, including the empty word, is the double hockey-stick identity

    sum_{i=0}^p sum_{j=0}^q C(i+j,i)=C(p+q+2,p+1)−1.

For the remaining t=p+q+1,...,K−1 there are c+1 terms, each C(p+q,p). Substituting in (2) gives exactly (1). This is an integrated true convex-capacity transfer, not a replacement of convex polygons by split polygons.

## 4. Actual sharp all-clone construction

Take the ordinary full low Pascal parent tree with pure A=p,B=q, stopping whenever either remaining budget is zero. If p=0 or q=0 it is a singleton and use a size-K negative cluster. Otherwise its leaves are binary paths with L count≤q and R count≤p. For a leaf j other than the leftmost, let k be its number of initial L letters and r its total R count. At each R ancestor with preceding prefix length d, the maximum fixed-endpoint parent convex size from its left sibling to j is q+r−d, by the low-join formulas: the sibling's maximal outgoing positive cap is q−(# preceding L)−1, and the terminal incoming cup suffix has r−(# preceding R)−1 edges, with two cross contributions. The earliest R ancestor has d=k and gives the maximum. Consequently h_j=q+r−k; h_first=0. Give the cluster its full multiplicity m_j=K−h_j. Since h≤p+q=K−c−2, every cluster has at least two points. All parent cup/cap bounds imply actual Xcup≤a and rotated cup≤b; the exact fixed-endpoint clone formula gives convex size≤K by the definition of h.

For completeness this construction attains equality in every layer count in (2). Group each non-first leaf by d=q−k∈{1,...,q}. Its suffix after first R is a full Pascal tree of budgets p−1,d, and if that suffix has r' R letters then h=d+1+r'. Thus for t≥2 the group count of h≤t is zero if t−d−1<0, is C(t−1,d) if 0≤t−d−1<p−1 (the count of leaves ending at the L boundary, by hockey-stick), and is C(p−1+d,p−1) otherwise. For 2≤t≤p+q, put D=max(0,t−p)≤q. The first parent plus the fully included groups d≤D sum to C(p+D,p) when D>0, or one when D=0. If D>0 this equals C(t−1,D−1)+C(t−1,D); the other included groups contribute C(t−1,d), D<d≤min(q,t−1). If D=0, the first parent's one is exactly the d=0 term. This is the required E(p,q,t). For t≥p+q all parents are included. Hence the actual rational all-clone stock attains (1).

This sharpness omits ordinary Xcap, as stated. In the original capped sector this gives an upper but not a sharp all-clone lower in general (a size-K first cluster can exceed the Xcap limit). The unrestricted B/C stock, or mixed singleton/cloned parents with arbitrary positive geometry, is not covered.

## 5. Prior external results and unconditional scopes

Primary sources:
- J. Baek and M. Balko, *The Erdős–Szekeres Conjecture Revisited*, SoCG 2025, DOI 10.4230/LIPIcs.SoCG.2025.13, Theorem 8 and Section 4: https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.13/LIPIcs.SoCG.2025.13.html . Their decomposable sets are recursively deep-below, and closed under nonempty induced subsets. Their theorem gives the relevant ETV capacity on that class directly. Our mixed ordered low/high injection above is self-contained and requires no identification with that class.
- J. Baek, *On the Erdős–Tuza–Valtr conjecture*, Theorems 1.5 and 1.6: https://www.sciencedirect.com/science/article/abs/pii/S0195669824001707 . Theorem 1.6 proves the (n,4,n) case, and Theorem 1.5 gives downward monotonic implication to smaller forbidden cup/cap parameters with the same n. Hence if min(p,q)≤2 (equivalently min(a,b)≤3), every nontrivial threshold after the parameter truncation in Section 1 is known unconditionally, even for arbitrary positive parents. Reflection handles which axis has the bound. The resulting weighted clone law is our transfer, not a claim to have proved their ETV case.

The direct binary word injection, layer-cake transfer and physical sharp all-clone construction are the new arguments here. The analytic proof is independent of the finite native verification.
