# B5 dense local replacement law and exact neutral odd-flip certificate

Status: general exact decomposition theorem in the ordinary signed disk comparison model, with actual topological odd triangle replacement controls. This packet follows the independently proved annular rim operation and the full-crossing local signature theorem. It does not assume a general fiber connectivity theorem.

## 1. A dense local tangle is non-reentrant in every no-self completion

Cut a physical signed comparison witness along a simple curve separating one inner tangle from its exterior. At each traversing arm put a virtual port pair (p_i, bar p_i), i=1,...,k. The literal p_i is the input into the inner tangle, and its mate bar p_i the inner output. Equivalently one may subdivide each crossing comparison wire by a physical paid pair, without changing any reach; the pair is only a physical connection for the two polarities, not a literal transit arc. The exterior includes all actual old sources x and their barred sinks, the p_i as exterior sinks, bar p_i as exterior sources; the inner includes these as sources/sinks in the reverse roles. No other shared vertices. Implications in both graphs are paired by mate reversal.

Assume:
1. the inner learned port conflict relation L is a simple graph, with no local self reach: p_i reaches bar p_j precisely for distinct ij in L;
2. every port input p_i is reachable from some actual old source x_i using the exterior only (the old source may depend on i);
3. L has the common-neighbor property: for any i,j, including i=j, there exists k with ki,kj in L. In particular complete multipartite with at least three nonempty colors has this property. Complete bipartite need not have it.

**Theorem (no reentry).** If the full witness has no old self reach, then the exterior has no implication path from any inner output bar p_i to any inner input p_j. This includes i=j.

Proof. Suppose such an exterior path exists. Choose a common neighbor k in L. By the accessibility hypothesis, an old source x_k reaches p_k by an exterior-only path. Follow the inner path p_k -> bar p_i, the alleged exterior path bar p_i -> p_j, the inner path p_j -> bar p_k, and finally the mate-reverse of the first path from bar p_k to barred x_k. This is a legitimate global old self reach. Every step is a literal implication path; in particular the proof never traverses a hidden mate edge as a physical wire. A repeated vertex does not invalidate a directed walk and can be removed if necessary. Contradiction.

This theorem is independent of the size of the exterior, topology of other arms, and placement of all hidden pairs. Its precise accessibility condition matters: an unexposed arbitrary internal port would not license this argument.

## 2. Exact full boundary relation and no-self test after cutting

For each actual old source x define P_x = {i: x reaches p_i in the exterior alone}. Let H_E be the learned old-old conflict relation in that exterior alone, and let S_E be its self reaches. If the exterior has no output-to-input reentry and the inner has no self, then every full implication path from an old source to a barred old sink either stays in the exterior or enters the inner tangle exactly once. This follows from its only external connections and the prohibition on reentering after any inner exit; the virtual ports are ordinary input-source/output-sink endpoints of the constituent graphs.

The exact learned full relation is therefore
  xy in H_full  iff  xy in H_E or there exist i in P_x,j in P_y with ij in L.
The formula holds for any two distinct old x,y. Indeed a full path using the inner tangle must enter at some p_i reachable from x, then exit at bar p_j with ij in L, and follow an exterior path to barred y. Such a final path is equivalent by mate reversal to the exterior path y -> p_j. Conversely these three paths concatenate. The same argument with x=y proves the exact self test:
  x has full self iff x in S_E or P_x is not an independent set of L.

Thus under assumptions 1--3, the full completion is no-self **iff** (i) no exterior output-to-input reach; (ii) no exterior old self; (iii) every P_x is independent in L. Necessity of (i) is the common-neighbor theorem; (ii) and (iii) are directly necessary; sufficiency follows from the decomposition. Conditional on (i) the displayed exact formula is valid even when the full completion is not no-self. We make no claim for an exterior with reentry except the unconditional self consequence when L satisfies common-neighbor and is fully accessible.

This is a general exact substitution/replacement law: in any existing no-self network containing such an inner tangle, the exterior is automatically non-reentrant. To replace L by another no-self port relation L' on the same port roles, the same external P_x and H_E compute the entire new learned H and its self reaches, without any internal reach ambiguity. The new relation may or may not itself satisfy common-neighbor; non-reentry is already established from the original core. Both inner physical realizations and the common external fan geometry must of course be given; this is not an abstract graph-to-plane sufficiency theorem beyond those witnesses.

## 3. Exact necessary and sufficient neutral odd-triangle flip criterion

Specialize to a lensless simple matching of distinct boundary old endpoints. At an empty triangle formed by three pairwise crossing signed strands, cut six arms just outside a small disk containing the three crossings and no other intersections. Each port is accessible from its strand's old endpoint along its arm in the exterior; the six ports are distinct. This cuts precisely the part changed by a YB flip.

For an odd triangle allowed in a no-self completion, the ordered local relative signs are 010, and the two possible orders have the local learned relations L_+ and L_- each complete tripartite K_(2,2,2), with different independent perfect matchings on the six ports. (See prior exact local/sign theorem.) Both have the common-neighbor property and their union is the complete graph K6; their symmetric difference is exactly the six consecutive edges of the cyclic six-port order. Neither local relation has a self reach.

It follows that the two globally glued layouts both have no-self **iff** the fixed exterior has no reentry, no exterior self, and every actual old source reaches at most one inner input port. Necessity uses the common-neighbor theorem on either completion and independence of every P_x simultaneously in L_+ and L_-, hence in K6. For sufficiency any singleton/empty reachable-port set is independent in both, so the exact test in section 2 applies.

In this two-feasible-layout case, put U_i = {x : P_x={i}}. These are disjoint old source type classes, possibly leaving some untyped old terminals. Every U_i is nonempty because the original arm endpoints give the required access. The two exact learned graphs are
  H_+ = H_E union (union over ij in L_+ of U_i x U_j),
  H_- = H_E union (union over ij in L_- of U_i x U_j).
Products denote all unordered edges between the two distinct types. There is no competing local route through a second port for a terminal, so the flip is neutral (same complete H, both no-self) **iff**
  U_i x U_j is already contained in H_E for each of the six consecutive pairs ij in the symmetric difference L_+ triangle L_-.
This is necessary as well as sufficient, including all other old terminals of the network and all exterior conflict paths. It gives a genuinely external signature certificate rather than relying merely on the six original old endpoints or on edge counts. Any type class may have many members, and the exterior relation may have any complicated physical geometry.

The earlier physical annular rim construction is now explained by this law: for the three-strand core, the exterior has six three-element U_i classes, no reentry or exterior self, and exactly the complete six cyclic adjacent rectangular blocks (6*9=54 exterior edges). It fills precisely the six differing local port pairs and hence masks the odd phase. The complete glued old relation is K_(3,3,3,3,3,3), 135 edges, in both phases. The native here independently isolates the actual core from that real layout and recovers P_x, H_E, no reentry, both local relations and the full match of their composition.

Conversely **saturating only the six original endpoints is not enough**. An actual six-strand case on 12 old endpoints, signed pairing frozen in six, has both no-self layouts around one empty odd triangle. In one layout the six original ends of these three strands induce K6, yet the full learned graphs before/after have 60 and 48 edges and differ. The exterior sets include other old sources in the relevant types, and not all differing type-product edges are externally supplied. Both exact physical rotations and the literal exterior decomposition are checked. This prevents incorrectly reading a neutral condition from just induced K6 on the core's old endpoint labels. In particular the boundary H itself need not reveal any particular odd phase (earlier exact neutral rim is the counterexample).

This local replacement law is also available for any internal nonbalanced full-crossing rectangle with the common-neighbor complete tripartite signature from the earlier theorem, including arbitrary block masses. It says the outer geometry cannot feed that local tangle's output back to any input in a globally no-self witness with the stated exposure condition. This is a substantial interface restriction on general overlapping-clique mechanisms. It does not say that every global witness admits a decomposition solely into such exposed dense local tangles.

## 4. Independent exact controls

The native source constructs actual convex-parabola starts and each actual empty-triangle flip graph with the same fixed endpoints. It cuts the six local arms in the ordered strand lists, independently builds the external-only mate-reversed implication graph with port nodes, computes its old-old relation, every P_x and every exterior output-to-input reach using literal BFS, and separately computes both full original/single-flipped layout reaches. It checks exact self/complete support decomposition on both layouts whenever the exterior has no reentry, the necessary self consequence in both when reentry exists, both-feasible singleton condition, and the full type-product neutral criterion whenever both are feasible. It tests only locally admissible signs and odd empty triples, so each local signature is precisely the two K222 phases.

- r=5: all 945 pairings of 10 labeled old positions; 6447 locally admissible sign stocks with triangle geometry, 5100 undirected odd empty flips; 210 reentrant exteriors and 4890 reentry-free. 9780 exact composition comparisons (two layouts per reentry-free flip), 1020 both-no-self flips, zero neutral in this small bank.
- r=6: deterministic every-seventh pairing sample, 1485 pairings of 12 labeled old positions, 37141 locally admissible sign stocks; 95284 odd empty flips, 13146 reentrant and 82138 reentry-free. 164276 exact composition comparisons; 7174 both-no-self flips, zero neutral in this particular sample. This is not exhaustive r=6.
- Total 100384 odd empty flip checks, 13356 reentrant (both layouts always self), 87028 reentry-free with 174056 exact full relation/self comparisons. The both-no-self cases are 8194; the general theorem is not an extrapolation from these finite banks.
- Actual neutral rim on 18 old terminals and the actual induced-K6-but-not-neutral six-strand example are independent explicit controls with true crossing orders, signs, outer vertex coordinates of straight starts or legitimate triangle-flip descendants, physical rotations and complete reach checks.
- As a separately labeled nongeometric algebraic control, 600 arbitrary exterior directed mate-reversed implication banks and complete tripartite inner signatures of various port counts (independent from the actual strand geometry): 140 have reentry and all yield a self reach, 460 reentry-free cases match the exact composition formula, 106 full banks no-self. These are tests of the literal law as an algebraic statement, not claims of arbitrary physical realizability.

All controls use only actual comparison implications and mate reversal; no paid matching edge is used as a directed transit. The actual control counts record no-self constraints on complete learned graphs rather than just demanded local pairs.

The structural significance is an exact composability principle for dense port signatures. It identifies what intermediate geometry is forced to disappear (all reentrant paths) and which exterior data remain relevant (port accessibility and external conflict matrix). It provides a precise move-admissibility certificate for arbitrary genuine odd triangle flips, while also explaining how outer geometric layers can conceal an inner odd holonomy phase. This is a useful ingredient toward the genuinely global question of boundary-signature fiber connectivity and geometric representation, not a solution of that question.
