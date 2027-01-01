# C6 — complete-owner linear tetrahedral families with label degree≤3: full actual Delaunay classification

## Theorem

Every finite linear 4-uniform hypergraph H with label degrees at most three and **complete owner adjacency** admits an actual strict empty-circumsphere tetrahedral realization in R³, hence selected genuine tetrahedral facets of an inscribed convex 4-polytope. Complete owner adjacency means every two distinct hyperedges/owners share exactly one label. Isolated labels may be placed far away. All selected tetrahedra are nondegenerate and all nonincident sphere powers strictly positive; rational/general-position coordinates are permitted.

This closes the entire complete-owner subclass, not just the fully saturated AG(2,3) or Fano incidence. It does **not** claim arbitrary owner intersection graphs at degree three, or uniformly acute/common-radius realizations jointly. The fully saturated nine-owner AG(2,3) actual Delaunay theorem from ../T12880-c6-affine-plane3-actual-delaunay-polar-ellipsoid/proof.md and the seven-owner transverse Fano/private-expanded actual theorem from ../T12655-c6-delaunay-triangle-private-Fano/ are the two geometric base families. Deleting selected tetrahedron owners and one actual local triple-to-three-pair splitting operation generate every other incidence type.

## 1. Reduction to a small pair-cover design

Ignore owner-free labels. At each owner i, let t_i,p_i,q_i denote the counts of its labels of degree3,2,1. Linearity and complete owner adjacency mean every unordered owner pair is covered by exactly one shared label, either as the two-owner degree2 block or within a degree3 block. Thus the degree3 labels form a linear triple packing of the m owner vertices, and the degree2 labels are exactly all remaining uncovered owner pairs. Private labels fill to four contacts:
    2t_i+p_i=m−1,    t_i+p_i+q_i=4,
    q_i=5−m+t_i.
This gives m≤9 and max(0,m−5)≤t_i≤floor((m−1)/2). The abstract incidence up to relabeling is determined by the selected triple packing; all uncovered pairs and the q_i singleton multiplicities are forced.

The complete classification follows, and the small independent exhaustive orbit check in §4 verifies each row is one isomorphism type for each listed triple count.

### m=9 and m=8

For m=9 every t_i=4,p_i=q_i=0. This is a Steiner triple system on nine points, unique up to isomorphism (affine plane AG(2,3)); actual by the new fully saturated positive.

For m=8 every t_i=3,p_i=1,q_i=0. The leave pair graph is a perfect matching. Add one new owner, extend each remaining pair to a triple containing the new owner. Every unordered pair of the resulting nine owners now belongs to exactly one triple, a Steiner system of order9. Deleting this added owner from the actual AG3 realization gives exactly the required m8 incidence with original owner tetrahedra unchanged.

### m=7

Each t_i is 2 or3, with p_i=2 or0 and q_i=0 or1 respectively. Let L be the number of vertices with t_i=2. The leave pair graph is 2-regular on those L vertices and isolated elsewhere. The total triple incidence 21−L is divisible by3, so L=0,3,6.

- L=0: the full seven-point Fano Steiner triple system (each owner three triple labels plus one private). This is the actual Fano/private-expanded base.
- L=3: leave graph a triangle. Merge its three pairs into a single triple to give the Fano system; conversely split that Fano triple into all three pairs, deleting one private at each of its three owners as in §2. The resulting family has exactly 6 triple labels, three leave pair labels and four private labels.
- L=6: the leave 2-regular graph on six vertices is either C6 or two disjoint triangles. Two disjoint triangles are impossible: merging both into triples would produce two disjoint lines in a Steiner system on seven points, which is the Fano system and has no disjoint lines (also follows by pair counting). Hence the leave graph is C6, with one isolated owner c. Add new owners a,b; split the C6 edges alternately into its two perfect matchings, extend one matching into triples with a and the other into triples with b, and add triple {a,b,c}. This covers every pair among the nine owners exactly once, thus gives STS(9). Deleting a,b from actual AG3 leaves this exact seven-owner system. The triple {a,b,c} becomes the private label required at c.

### m=6

Here every t_i is 1 or2; p_i=3 or1, q_i=0 or1 respectively. Let k count t_i=2. Total triple incidence 6+k divisible by3 gives k=0,3,6.

- k=6: leave graph is a perfect matching, with one private per owner. Add one new owner and extend each leave pair into a triple with it; this gives the Fano system. Deleting that owner from the actual private-expanded Fano yields the required six-owner incidence, including one private per surviving owner.
- k=3: leave graph has three degree3 vertices A (t_i=1) and three degree1 vertices B (t_i=2). Let e_A,e_B be internal edge counts. Difference of degree sums gives 2(e_A−e_B)=9−3=6, hence e_A−e_B=3. Since e_A≤3, necessarily e_A=3, e_B=0, so A is a triangle and its three other edges form a matching to B. Merge the pair triangle A into a triple, obtaining the k=6 design; or equivalently apply the split operation of §2 at that triple in the actual k=6 deleted-Fano family. Each of its three owners has exactly one private available for deletion.
- k=0: each owner belongs to exactly one triple, giving two disjoint triples that partition the six owners, leave graph K3,3 between them. This is realized by deleting from AG(2,3) the three owners of one affine line: the two other parallel lines remain triples, and every nonparallel line loses exactly one owner and becomes a pair between these two triples. Every remaining owner retains its four original tetrahedron contact labels, with no private.

### m=5,4,3,2,1

For m=5 there are at most two triples: any two 3-sets on five points intersect, by linearity exactly once, and three such triples would have union size≥9−3=6, impossible. Thus either no triple, one triple, or two triples meeting at one owner; each is unique up to relabeling, with pairs and singleton counts forced. Delete two owners from the actual Fano/private-expanded family. The unique Fano line through the deleted pair becomes a singleton at its remaining owner c; the two surviving full triples are the other two lines through c. All other shared labels become pairs, and each remaining owner still has exactly four labels. This gives the two-triple type. Split either surviving triple to obtain the one-triple type; then split the other for the zero-triple type. Every affected owner has the necessary private label at each step: here q_i=t_i, with splitting reducing both by 1. Surviving triples retain their original transverse sphere contacts.

For m=4 or3 there is at most one triple (any two triples in four vertices overlap in at least two). Their zero-triple and one-triple types are obtained from the corresponding m5 types by deleting owners not in the surviving triple, or arbitrary owners in the pair-only case. m=2,1 simply delete further from the pair-only design. This exhausts all possible complete-owner patterns.

Deletion of an owner from a strict actual family is exact: remove that sphere/owner and any labels no longer incident to a remaining owner. Every untouched owner retains its actual four contacts and same circumsphere, all strict outside signs against the surviving other labels hold, and remaining label degrees decrease appropriately (a triple may become pair or singleton). Private labels may arise automatically from deletion, and those fill exactly the forced counts above.

## 2. Exact local splitting lemma

Suppose an actual strict linear tetrahedron family contains a triple label p incident to owners A,B,C whose three inward sphere-center vectors at p are linearly independent. Assume each of the three has at least one private label. Replace p by three new distinct pair labels AB, AC, BC, and delete one private label from each of the three owners. This preserves uniform owner size4 and realizes the corresponding split triple incidence as actual strict-Delaunay tetrahedra on the same designated spheres.

At p let a=C_A−p,b=C_B−p,c=C_C−p. The AB sphere intersection is a genuine circle through p (the two normals independent), in the radical plane orthogonal to b−a. Its tangent direction h=a×b can be oriented so h·c<0, possible by triple independence. A smooth departure near p in that tangent direction on the AB circle has strictly positive sphere power against C, since derivative is −2c·h>0. Every other owner sphere already excludes p strictly, hence excludes a small neighborhood. This gives a nonempty relatively open arc of AB contacts strictly exterior to all other spheres, arbitrarily close to p. Likewise for AC and BC.

There is a rational exact local formula when the spheres and p are rational: d=b−a, w=a−d(a·d)/||d||² is a nonzero vector in the radical plane with a·w=||w||²>0. For rational tau>0 sufficiently small set u=h+tau w and
    q=p+2(a·u)u/||u||².
Then q is on sphere A exactly by the sphere chord identity and on sphere B by u·d=0 (their powers agree on that radical plane). Its displacement from p tends in direction to h (positive factor), so its C sphere power and all nonincident powers strictly positive. All parameters can be rational.

For owner A after deleting its private and the old shared p, two remaining old labels r,s are retained. They are noncollinear with p by the old genuine tetrahedron. It must replace these two removed contacts by the pair points from AB and AC. Their two circle radical planes through p are distinct: otherwise their center-difference normal vectors proportional, forcing dependence among a,b,c. At most one plane equals the affine plane through p,r,s. Choose the point on the other circle's open arc off that plane (a genuine open circle arc spans its plane), then the second new point arbitrarily close to p on its arc. At the limiting second point p the four labels have nonzero volume, so sufficiently nearby choices also have nonzero volume. This proves owner A's volume determinant is nonidentically zero on the two arc choice domains. Same for owners B,C. Finitely many nonzero analytic determinants of the independent pair-circle choices can be avoided simultaneously. Other owners unchanged. The three new pair points differ from one another and all old points by strict missing-owner signatures and by being off the retained labels (volume/choose local neighborhood). All new contacts and retained old points have the required strict powers against every owner; every owner has four independent contacts, so its fixed sphere is still its actual circumsphere. Rational arc points are dense and may be chosen in the simultaneous open set.

Every nonsplit triple label retains its original sphere vectors and hence its transversality (if still incident to all three owners). Thus repeated splitting in the finite constructions is valid when the private counts allow it. Any arbitrary tiny final rational general-position perturbation of sites preserves strict powers with recomputed circumspheres and all nonzero volumes.

## 3. Actual all-seventeen-type exact rational construction

The standalone actual checker starts from the frozen rational Fano/private-expanded seven-tetra bank (its old triple vectors were all transverse, as previously exactly checked) and the new rational AG3 nine-tetra bank. It performs the deletion and rational chord-split operations above, preserving the actual fixed designated spheres. For every one of the seventeen m/triple-count types, it independently recomputes each owner's exact rational circumsphere from its actual four resulting coordinates and checks equality to the original center, verifies all strict powers for every active label, four contact counts, pairwise complete linear adjacency, distinct labels, and max label degree3.

Exactly 17 banks, representative types:
    m: triple counts
    1: 0
    2: 0
    3: 0,1
    4: 0,1
    5: 0,1,2
    6: 2,3,4
    7: 5,6,7
    8: 8
    9: 12.
Totals 1017 exact sphere-sign tests and 88 genuine owner tetrahedron volume/circumcenter recomputations across all banks. No type merely abstract: each is realized by actual rational contacts from these two explicit base banks and the geometric operations. The optional global general-position perturbation does not affect any finite strict conditions.

## 4. Independent exhaustive labeled and isomorphism census

The combinatorial checker enumerates all pair-cover designs on m≤9 labeled owners without using their geometry. Select the lexicographically first still-uncovered owner pair; branch to cover it by a degree2 pair or by a triple extending it with a third owner whose two other pairs are uncovered. Each owner must use at most four blocks; prune whenever its used blocks plus ceil(remaining uncovered incident pairs/2) exceeds four. This lower bound is necessary since one future block covers at most two of its remaining pairs. At a terminal every pair covered exactly once; the forced private count makes it a 4-uniform family. Every valid incidence arises exactly once via the first-pair branching. Then group by number of triples; for one representative in each group generate its entire vertex-permutation orbit and verify exactly equals the entire enumerated group. This independently establishes one isomorphism type per listed class (and uniqueness of the two finite Steiner systems used above, without relying on external design classification).

Labeled counts by m and triple count:
    1: 0→1
    2: 0→1
    3: 0→1, 1→1
    4: 0→1, 1→4
    5: 0→1, 1→10, 2→15
    6: 2→10, 3→120, 4→30
    7: 5→420, 6→210, 7→30
    8: 8→840
    9: 12→840.
All 17 orbit tests agree exactly. The classification proof explains all branches via finite design extensions to Fano/AG3 or pair triangle splitting, while the realized representatives and exhaustive orbit checks give a completely independent finite verification of complete-owner universality.

This is the maximum permitted owner-count class for complete adjacency at degree≤3; higher owner counts can occur only without complete pair overlap (or with larger label multiplicity, outside scope). No general degree-three closure follows.
