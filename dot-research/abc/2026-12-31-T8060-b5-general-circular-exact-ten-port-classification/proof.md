# B5 arbitrary circular feasibility: exact through TEN via output-sensitive prime generation

A genuine size-ten extension of the previous exact arbitrary circular n≤9 theorem. Same three universal forbidden conditions, now jointly sufficient through ten. Unlike n9, there is **no** full labelled size-ten census; it is unnecessary. Every reducible ten-vertex graph is settled by general geometric reductions, and every remaining irreducible graph is generated completely from the exact nine-port dihedral table. All 62,280 canonical residual graphs have actual signed planar realizations. Fourteen require a change of convex point spacing relative to the first layout. The conclusion is exact feasibility, not optimal payment, and no sufficiency at n≥11 is claimed.

## 1. Scope and the old necessary conditions

Ten or fewer old vertices lie on one prescribed circular boundary, in the original signed-pair/comparison model. Each old vertex has one pole, each paid pair two opposite-value poles joined by a matching edge, and a comparison requires their endpoint sum ≤0. Exact old conflict graph H, no self-conflicts, no old transit; no direct old-old comparison wires in the positive witnesses. Transport by boundary-preserving homeomorphism permits an arbitrary geometric convex/circular placement with this same order.

Use the same conditions as the exact nine-port packet:
- For alternating demand chords ab and cd, at least one switched demand matching ac+bd or ad+bc is present.
- No selected cyclic five (a,s,b,c,d) demanding ab,sc,sd while ac,bd absent. The four-point condition forces additional edges as set out in the previous proofs; for machine checking use the equivalent template on cyclic 0,1,2,3,4 with required pairs 01,02,04,12,13,14,23 and absent 03,24, plus all dihedral copies.
- No selected six alternating labels A1,B1,A2,B2,A3,B3 having independent A's, complete A-B demand adjacency and at least one B-B demand.

These are universal necessary conditions by the previously frozen geometric Jordan proofs; their necessity does not depend on convex straight chords. They are hereditary. Previous n≤9 classification produced exactly 26,458,713 labelled nine-port masks, 1,475,514 D9 canonical masks. Use those actual staged generators and proofs.

## 2. Divide all ten-vertex passing graphs by geometric reductions

Call a graph reducible if it has (i) old isolate, (ii) old leaf, (iii) proper consecutive module of size 2…n−2, (iv) two-terminal separator whose two open arcs are nonempty with no demanded edge between their interiors. All are universal exact geometric reductions already proved for arbitrary n in the nine-port proof. Isolate restore unattached; adjacent leaf via boundary-collar one-pair exact gadget; nonadjacent leaf via the two real subdisks split by its leaf chord (alternating matching condition forbids all cross-arc demands); module via true paid matched proxy and cone in a boundary collar, exact by p=max of the module's old values; separator via two actual subdisks sharing only both old values u,v. The proper child graphs, including module cone with one universal representative, are induced smaller circular graphs, and inherit all three necessary conditions. Thus by proved n≤9 theorem **every passing reducible ten-vertex graph is feasible**, independently of whether we explicitly enumerate it. (For the module with external neighbor choose a true external neighbor from its common row; its cone is actually induced.)

Everything not reducible is called prime here. This word denotes only these four exact reductions, not abstract prime graph decomposition.

## 3. Complete output-sensitive prime generation, no omissions

Fix n=10, N=9. Let P be a prime ten-port graph satisfying all three conditions. Delete an arbitrary old vertex x. Its inherited cyclic graph P−x satisfies the hereditary tests and is therefore represented among ALL prior D9 canonical mothers: some actual rotation or reflection takes P−x to that canonical mother. The missing position x maps to one of the nine insertion gaps; the incident old-neighbor set is one of 2^9 binary patterns. The enumerator visits every D9 mother and every gap and searches all its potentially prime neighbor patterns with only the necessary pruning below. Consequently one generated case is dihedrally identical to P. All case rejections before final canonicalization are individually necessary, not based on fixed straight drawing results.

For each canonical parent, let x_i∈{0,1} be new adjacency. Maintain for each insertion gap a bitset of ALL possible 2^N neighbor patterns, not one partial assignment. Word operations implement exact intersections, using JavaScript BigInt (512 bits at N=9). A rule deletes patterns iff its explicit Boolean condition fails. The following deductions suffice to prune:
1. Parent isolate implies its child degree ≤1, impossible in prime stock. Parent leaf requires its child x_i=1. New degree must ≥2. This justifies the initialization/skip.
2. Enumerate every cyclic proper parent interval M, length 2…N−1, with an identical outside adjacency row. If insertion DOES NOT split its existing consecutive interval (gap not internal), M remains a consecutive child proper interval of length ≤n−2. For child primeness, x must distinguish its members, i.e. at least one x_i=1 and at least one x_j=0 within M. Apply precisely this necessary condition independently to each unbroken parent module. If gap splits M, no pruning is made from this module; another child module may later be detected normally.
3. For each pair u,v of parent vertices, let L,R denote open arc interiors. Include also adjacent parent u,v (one open arc empty), unlike the final proper child separator test. If L×R has no demanded edge, then insertion of x into one gap on L side keeps that same separation unless x has a neighbor in R. So on gaps on L side, if R nonempty require at least one x_i=1 on R; symmetric rule for R side. If opposite side empty, the child separator still has empty interior and no constraint follows. This is exactly necessary: the original L/R cross edges do not change, and only new x cross edges could break separator. Works for adjacent old poles whose formerly empty gap becomes nonempty after insertion.
4. Rotate parent order so insertion x is last. For every i<j<k of parent vertices, alternating chords ik,jx require ik absent, or x_j=0, or switch (x_i=1 and jk demanded), or switch (ij demanded and x_k=1). Intersect this Boolean predicate simultaneously across all parent triples. All four-point tests not containing x already hold in the mother. Consequently no new four-point violation survives (but necessity alone is sufficient for completeness).
5. Enumerate every bit still present. Rotate old labels to actual child cyclic order and append x last. Check all child consecutive modules and all proper two-terminal separators directly. Min-degree condition already exact. Then check all old five/six templates containing x, in every cyclic selected order and required orientation. All old-only templates already pass because mother passes. These checks remove exactly reducible or old-condition-violating children.
6. Convert each remaining 45-edge mask (exact binary64 integer, strictly below 2^45; bitset adjacency masks use ≤10 bits) to the minimum of all twenty true D10 rotations/reflections. Store unique canonical masks. No arbitrary relabeling is applied.

The completeness argument above is symbolic: a prime passing P yields one D9 mother, gap and adjacency pattern satisfying every pruning condition. No mistaken assumption of global arbitrary-n sufficiency is used. Conversely every generated graph passes the old tests and is prime because each final predicate is checked. Thus list exactly covers all D10 prime passing graphs, independent of unknown count of labelled passing ten-graphs. There is no need to enumerate omitted reducibles.

## 4. Independent n9 crosscheck and native exact counts

Replay exactly the same generic generator at N=8, input ALL 98,192 previously enumerated D8 mothers. Its 4,971 D9 prime output masks agree as sets, not merely cardinalities, with the older fully independent labelled nine-port census and geometric reduction catalogue.

| stage | n9 regeneration | n10 |
|---|---:|---:|
| input canonical mothers | 98,192 | 1,475,514 |
| parent isolate skipped | 38,954 | 608,992 |
| insertion gaps still allowed before 4-point | 426,926 | 7,045,879 |
| nonempty gap bitset after 4-point | 34,108 | 384,425 |
| enumerated surviving row patterns | 152,046 | 2,011,582 |
| prime after exact final reductions | 81,259 | 1,088,682 |
| passing remaining five/six tests | 45,895 | 623,181 |
| distinct dihedral prime masks | 4,971 | 62,280 |

Stages are row/gap events, not labelled unique stock counts. This is substantial output sensitivity: exact prime masks recovered without enumerating the 26 million labelled mothers or all 2^45 possible children.

## 5. All 62,280 actual physical witnesses, including 14 alternate layouts

For each output prime H construct all demand strands as straight chords on exact strictly convex parabola positions with dummy vertices interleaved around their boundary. Generic point spacing is chosen by integer PRNG with rejection of coincident chord-crossings (rational exact arithmetic, no floating-angle approximations). A true chord intersection becomes one paid matched pair: two consecutive boundary-wire blocks aligned by one crossing sign, so splitting inside its small disk is planar. Uncrossed demand gets a private paid pair on its chord. Every permitted switching sign meets local required cross demands. The O1/O2 feasible-order filters from preceding eight/nine proof only guide choosing signs. The decisive acceptance is an **independent actual literal BFS** on the physically expanded comparison edges, requiring exactly every desired old reach and no old self-reach, not the local filters.

Then expand physically: for all hidden chord crossings, split the two contiguous sign blocks into actual opposite poles, join matching edge and preserve exact cyclic port order via rational direction sorting. Insert the boundary cycle through auxiliary interleaving dummy vertices, count all rotation dart face cycles, check sphere Euler and a distinguished exterior face, validating one simultaneous planar embedding of the actual pole graph with exact prescribed old circular order. No direct old-old comparison edges are used. The actual post-gadget literal graph is traversed from every old source. The uniform fixed sign search limit is never hit, although failure of a fixed-layout search alone would not imply impossibility.

Native replay:
- 62,280 stocks, 62,266 accepted in first convex layout, 14 in alternate layouts.
- 62,324 sign-search calls, 66,993 search nodes, 62,351 completed assignments considered, max search nodes per call 11.
- 22,417,306 actual rotation darts, 1,572,682 demanded reaches counted unordered, 2,928,280 actual paid pairs across all physical witnesses, max 136 pairs in a witness. These are construction sizes, not optimum costs.
- 14 first-layout failures all resolve at alternate trial 1 (4), trial 3 (5), trial 5 (5). The 14 masks and exact integer positions from native output recorded separately. Initial layout failure is not a nonrealizability theorem; the alternate controls demonstrate this directly.

Thus every old-condition-passing ten-vertex prime is physically realizable, and every passing reducible stock is feasible by induction. Every failing stock is universally impossible by prior three necessary conditions. **Exact ten-port feasibility theorem proved.**

No claim that every arbitrary-n H satisfying the same finite list is feasible, no optimum-payment statement, no count of all labelled ten-port graphs, and no assertion that the first straight layout or a global chord orientation always suffices.

## 6. Reproduction

Inputs come from the previous frozen n9 packet:
  node enumerate-eight.js > eight-inventory.json
  node enumerate-nine.js eight-inventory.json > nine-inventory.json
(Use previous packet's exact argument convention if named differently; both input inventories have canonical masks under C.)
  node prime-generator.js 8 eight-inventory.json > nine-prime-check.json
  node prime-generator.js 9 nine-inventory.json > ten-primes.json
For crosscheck run:
  node verify-nine-prime-set.js nine-prime-check.json prior-nine-prime-masks.json
where prior-nine-prime-masks.json is the previous census's exact prime catalogue (if staged in two parts concatenate byte-identically; the supported forms are a plain array or P).
  node physical-replay.js ten-primes.json > ten-actual.json
Compare exact outputs to native-summary.json; P is large and intentionally regenerated, not archived piecemeal. The alternative positions and PRNG seed are in physical replay and native summary. 
