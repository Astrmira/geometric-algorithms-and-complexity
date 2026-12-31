# Two-page missing triangles and tight true-edge links

Continuation of the actual page chamber theorem and the exact degree-five/three-page correspondence. This increment proves a stronger necessary condition for a hypothetical physical n=16 no-safe-five stock with min degree≥6 (a condition independently fixed by all 81 current residual five-low raw masks). It does not solve unrestricted free H(16,3).

## 1. Actual two-chamber size obstruction

Let S be a real missing triangle with all three true edges, and suppose exactly two page vertices p,q in a prime actual simplicial convex GP four-polytope on n≥16 with no generalized safe five. By the actual chamber theorem, the two cone disks form an embedded S² and give exactly two chambers. Let A,B be their outsider label sets, of total n−5≥11 (all labels aside from S,p,q).

If both |A| and |B| are at least two, choose any triple in A and any two distinct B labels. Because all cross-chamber graph edges are absent, the only possible connected triple in the five-set is the triple in A; hence it must be a generalized cap. The same argument applies to every triple of B. The previous actual cap clique lemma says a set of six labels cannot have every triple a cap: every five-subset would have exactly one missing true edge, counting each missing pair four times gives 6=4h. Thus |A|,|B|≤5, violating total≥11. Therefore one of the chambers must have at most one outsider.

If the actual minimum true degree is at least six, the smaller chamber cannot have exactly one outsider x: by the chamber edge exclusions x may have neighbors only among the five boundary labels S,p,q (there are no other outsiders in its own chamber, and no edge to any outsider in the other one). This gives deg(x)≤5, contradiction. Hence one chamber is empty and all n−5 outsiders lie in the other.

## 2. Exact tight-edge correspondence under min degree≥6

The empty chamber theorem gives the three actual facets e+p+q for e any of the three edges of S. Thus pq is a true edge, and its actual link contains the triangular cycle ∂S. In a simplicial convex four-polytope the true edge link is a connected simplicial circle; this three-cycle already uses both neighboring incidences at each of its vertices. Therefore it is the ENTIRE link of pq, not merely a subcycle. In particular pq is a tight edge of link size three.

Conversely suppose a true edge pq has actual triangular link ∂S. Its three actual facets e+p+q show that each edge of S is genuine, and p,q are genuine page vertices of S. If S itself were a true triangle, prime would force both tetrahedral facets p+S and q+S (all their triangles true). Together with the three already existing facets e+p+q they form the closed boundary of a four-simplex, which would exhaust the connected actual sphere boundary, impossible for n≥16. So S is a missing true-edge triangle. The earlier min-degree-six theorem gives at most two pages for every missing triangle in this hypothetical no-safe-five stock; hence its page set is exactly {p,q}.

These constructions are inverse, proving a **bijection between genuine missing triangles with two pages and actual true edges of link size three**, under the actual prime/no-safe-five and min-degree-six hypotheses. In particular different actual tight edges cannot have the same missing triangle link under these hypotheses. No claim that every tight edge link triangle has maximal indispensable repair core is made: page/tight-link topology does not automatically imply all opposite Radon supports contain the two page labels.

## 3. General min-degree-five singleton exception, without assuming min degree six

If one chamber contains exactly one outsider x and minimum degree is at least five, then deg(x)=5 and its neighbor set is exactly S∪{p,q}, by the same no-cross-edge bound. Its true vertex link is the unique triangular bipyramid on five labels. Since x is not a page of S, at least one of the three S pairs is not a link edge. The unique missing edge of the five-label bipyramid must be one of them, say a,b, with S={a,b,c}. Its two apices are a,b and equator is {c,p,q}. Its six real facets containing x are exactly
```
x+t+f   (t in {a,b}, f in C({c,p,q},2)).
```
The boundary triangles p+a+b and q+a+b of the singleton chamber are not in these six. They must each receive exactly one facet from that chamber. A missing S cannot be contained in a facet; with only S,p,q,x available the only candidate for both triangles is p+q+a+b. It is therefore a true facet. The other two options p+q+a+c and p+q+b+c would duplicate already filled boundary triangle incidences, so cannot be in the chamber. Hence the singleton chamber has EXACTLY the above six x facets plus one p+q+a+b, seven tetrahedra total.

The true edge pq has the actual triangular link on {a,b,x}, from its three found facets pqab,pqax,pqbx; their triangle closes the entire edge link. In the previous three-page correspondence, the degree-five x has equator {c,p,q}, a distinct genuine missing triangle with three pages x,a,b under the same full no-safe-five and prime hypotheses. This exception is a precise actual local physical structure, not an arbitrary abstract filling. It also proves at most three separate singleton-chamber relations can be witnessed by each degree-five vertex: its two bipyramid apices a,b must be the indicated pair in S and the other label of S is one of its three equator labels. A mere existence of a true deg-five vertex does not imply any of the three singleton relations occur.

Thus even with min degree five, each exactly-two-page missing triangle's page pair is a genuine tight edge, but its link is the missing triangle S itself in the empty-chamber case, or {a,b,x} in the singleton exception. This distinction matters on hypothetical degree-five residuals outside the current raw min-degree-six subsets.

## 4. Exact stronger necessary CNF and geometric effect

Define page(S,v) by conjunction of the three true T(e+v), e an edge of S. For the actual min-degree-six no-safe-five 16-stock, the preceding theorem and the already proved at-most-two page bound give, for each three-label set S, every two distinct outside labels p,q, and each e⊂S,
```
T(S) OR NOT page(S,p) OR NOT page(S,q) OR Q(e+p+q).
```
Indeed when T(S) is false and both pages are true, all S edges are true, S is a missing triangle and its page cardinal exactly two. Its empty chamber gives precisely those three Q. When T(S) is true these clauses impose nothing additional (the usual prime face incidence handles that case). This is a uniform set of C(16,3) C(13,2)×3=131040 new necessary clauses, plus page indicator equivalences and at-most-two cardinalities. It derives genuine facet incidence from link topology, not merely an abstract cap cardinality bound.

In particular every low-low tight edge's three high equator labels in a raw five-low mask have EXACTLY its two low endpoints as pages, and any other real page would contradict min degree six. More generally every actual tight edge's missing equator triangle is unique across all tight edges. No global SAT feasibility inference is made when all these conditions hold.

## 5. Exact independent actual physical controls

Reuse the 58 actual rational spherical GP stocks of the previous page and direction packets (52 repair quotient stocks, six exact rational free-sum polygon join stocks). These actual stocks need not be prime or have no-safe-five; we independently test the geometric empty/singleton chamber statements where their actual conditions hold, not infer the conditional global no-safe-five count empirically.

The verifier reconstructs the genuine strict support facets from all 232,421 exact determinants, then enumerates each missing true-edge triangle, page sets and actual chambers by excluding page triangle interfaces in the facet dual graph. Among 616 physical two-page cases:
- 603 actual empty chambers. Every one had true page edge pq and actual edge-link exactly its S triangle, verified by exact face/facet lists.
- 5 singleton chambers. All 5 actual singleton vertices had degree five, and each chamber's genuine tetrahedral complex matched the exact seven-facet bipyramid/fill pattern. Every corresponding true pq edge link was exactly {a,b,x}.
- Across all actual stocks there were 761 tight true edges whose actual edge links are triangles. In 739 of them the link triangle itself was missing T, and the edge endpoints were its two genuine pages (possibly more pages overall); all these incidences checked exactly. The remaining 22 cases are not claimed to obey prime no-safe-five assumptions.

The exact replay also verifies the already established projection direction/degree-five repair classification controls. Replay canonical JSON 29,698 bytes SHA f92b0f3375e2640be40ac5ae6238998d6f6b2fca5791dc0d23c24e712060bdf4. These include actual rational ordinary norm-lift charts by the earlier verified stocks. No abstract graph model is represented as physical.
