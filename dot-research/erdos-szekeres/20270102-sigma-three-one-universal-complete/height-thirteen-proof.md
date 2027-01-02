# One-universal sigma-three residual: the two nonuniversal heights are three, and n≤13

## Scope

Assume a minimum-cardinality counterexample to J≥n in the hereditary sigma≤3 class, where sigma≤2 was excluded previously. Suppose it has exactly one universal loop Q, rotate into role2, and exclude all-loop banks. Set P notation aside: the other banks have two extreme loops O0,I0 and O1,I1, with O≠I in each. The three extreme lines have Σg−1 boxes, while sigma=3 gives J=Σg+1. Thus exactly two extra boxes occur. Let m be the number of inner compatible pairs of role0/role1 (excluding O0 from E0 and I1 from E1). Since Q is universal, all compatible f/g pairs count at Q. The inner pair (I0,O1) always occurs on the role2-varying line. Hence 1≤m≤3 and exactly m−1 of the extra boxes have h=Q. The earlier m=1 proof excludes that branch under height robustness.

For the remaining branches m=2,3 we establish
   g0=g1=3, 2≤g2≤5,   n=g2+8≤13.
This is an analytic bound on a minimum counterexample, not an all-stock height bound or a completed sigma-three proof. It reduces the one-universal branch to genuine finite order cases. We make no claim about which inner pair is the missing corner when m=3 beyond the proved Ferrers shape.

## 1. Isolated inner arcs and endpoint requirements

Use the same endpoint lemma already proved in the sigma-two and m=1 arguments. If some nonanchor f≠O0 has no inner neighbor, then all its outputs (its one output) lie strictly above all nonanchor g inputs. Every last root of a maximum ordinary0 chain has c≥out(f), hence c above all nonanchor g inputs. Such endpoints have I0,I1 active; the only possible role1 active arc is I1. Two distinct maximum-chain last roots cannot compare ordinarily in role0 (would append to an already maximal chain) or role1 (the high-c suffix has rank one), so they form an ordinary2 chain. Height robustness gives at least two distinct last roots. Their crossing rectangle requires a non-Q h at fixed pair (I0,I1): this pair has only Q on the three extreme lines, so an exceptional box with that pair must occur.

Dually if some nonanchor g≠I1 has no inner neighbor, then maximum role1 first roots have c below all nonanchor f outputs. They have O0,O1 active, form an ordinary2 chain of at least two, and force a non-Q exceptional box with fixed pair (O0,O1). These two required pair coordinates are distinct.

Every assertion here uses the genuine maximum-chain spanning rank (all critical arcs of that bank are contained), the ordinal rank-one suffix/prefix, and actual endpoint witnesses when the two ordinary2 endpoints are extended to counted boxes.

## 2. The m=2 Ferrers domino forces one height three and one exceptional pair

Order the nonanchor f arcs by increasing output, and nonanchor g arcs by decreasing input. The overlap inner pairs form a Ferrers downset. With m=2 its shape is a domino, one row or one column. Both nonanchor banks have at least two arcs: each nonuniversal bank has at least two loops and, by exclusion of all-loop roles, at least one nonloop.

There is only one non-Q exceptional box. Therefore both banks cannot have an inner-isolated arc, since the endpoint argument in Section 1 would demand two different pairs. If the domino has two cells in one f-row, E0 has an isolated nonanchor f (every other row empty). Thus E1 can have no isolated nonanchor g: exactly its two nonanchor g arcs occur, so g1=3. The one occupied f-row must be I0 as (I0,O1) is among the inner pairs. The unique non-Q exception is (I0,I1,h_*) by the isolated-f endpoint argument. The opposite domino orientation is transformed to this form by the stage involution (a,c,d)↦(−d,−c,−a), which reverses stage orders and cyclic order, swaps the roles0,1 and preserves role2's universality and the two-sided count. We therefore analyze the row case, with no loss for a minimum counterexample.

Let C be the maximum input among all nonanchor g in E1, and R={x:c_x>C}. Each ordinary0 maximum-chain last root lies in R with active I0,I1 by the isolated-f argument. Their set Y is an ordinary2 chain of at least two roots. With fixed pair (I0,I1) only the two h arcs Q and h_* occur, so the true spanning rank shows |Y|≤2; thus Y={y1,y2} of ordinary2 order y1→y2.

Every R root has I1 active (its only role1 active arc), and I0 active (global max input and out(I0)≤C). No ordinary1 pair exists in R. Every ordinary2 chain in R has length at most two, since common active I0,I1 can count only Q,h_*. Thus R has a two-color comparison structure, ordinary0 or ordinary2.

## 3. The rank-code and chain-reassembly bound g0≤3 in the domino case

For each x∈R define p_x=longest ordinary2 chain ending at x inside R and q_x=longest ordinary0 chain starting at x inside R. Distinct roots have distinct (p,q) by their ordinary comparison; p≤2.

If p_x=2 take z→x ordinarily in role2 inside R. Its spanning rectangle must contain h_* (it gives at least two h arcs at fixed I0,I1, only Q,h_* available), so in(h_*)≥d_z,out(h_*)≤a_x. For any ordinary0 chain in R starting at x and ending y, every f=(u,v) in its spanning rectangle has u≥a_x,v≤c_y. With fixed I1 and h_*, each such arc forms a true counted box:
   lower source y satisfies a_y≥a_x≥out(h_*), c_y≥v, d_y≥out(I1) since y∈R;
   upper target z satisfies a_z<a_x≤u, c_z≤in(I1) globally, d_z≤in(h_*).
The overlaps are automatic: out(h_*)≤u, v≤in(I1), and out(I1)≤d_z≤in(h_*) since z∈R. A non-Q arc with g=I1 occurs only in the unique exceptional box (I0,I1,h_*), because the role2 line uses O1≠I1. Therefore there is at most one spanning f arc and q_x≤1. This proves that p=2 implies q=1, so there is at most one such root by rank-code injectivity.

The ordinary2 pair y1→y2 shows y2 is this unique p=2 root. All R\{y2} roots have p=1, hence form an actual ordinary0 chain (an ordinary2 pair would give p≥2 at its later root). Its last root must be y1, because y1 was a maximum ordinary0 chain last root, and if another clean R root followed it the maximum chain could be extended.

The complement A={c≤C} has ordinary0 rank exactly two: the only f outputs at most C are O0,I0 by the single nonanchor row of the domino. Assume g0≥4, and choose two disjoint maximum ordinary0 chains. They end at y1 and y2, respectively, as Y is precisely the two possible last roots. Each chain has at most two members of A and therefore at least two in R. The chain ending y2 has a nonempty block of clean R roots before y2; the one ending y1 has a nonempty clean R block (of size≥g0−2). Both clean blocks are contiguous intervals of the clean R total order: c monotonicity guarantees an R suffix in each chain; any omitted clean R root between two of its clean members could be inserted, contradicting maximum length. Their intervals are disjoint by the given chain packing, and the y1 block ends at the final clean R root, so the y2 block precedes it.

Concatenate the chain ending y2 with its last root y2 removed, and then the clean R block of the chain ending y1. All its comparisons are ordinary0 by the ordered clean R blocks and the preserved prefixes. Its length is at least (g0−1)+(g0−2)=2g0−3>g0 for g0≥4, contradiction. Thus g0=3 (it was at least three), and in the dual domino orientation also both nonuniversal heights equal three.

## 4. The m=3 Ferrers L shape already forces g0=g1=3

Both exceptional boxes now have Q; any inner-isolated f or g is impossible under height robustness by Section 1 (it would require a non-Q exception). The inner matrix has three compatible cells and at least two distinct rows and columns (one per nonanchor critical arc). Having no isolated row or column and being a Ferrers downset, it must be a two-by-two L shape (three cells): if there were at least three rows and two columns, the first row would have at least two cells and each other row at least one, giving at least four. Likewise for columns. Thus each bank has exactly two nonanchors, so g0=g1=3. In particular each has two loops and one nonloop, but the location of the missing cell relative to its extreme loops is not asserted to be fixed.

## 5. Three disjoint maximum chains in one nonuniversal role, and n≤13

In m=2 row case, the two distinct fixed-other-pair buckets (O0,Q) and (I0,Q) both contain all three role1 arcs, so both have full rank g1=3. In the dual column case obtain two such full buckets for role0 instead. In m=3, the L shape has a row with both nonanchor g values and a column with both nonanchor f values. With the base double star and universal Q, there are at least two distinct full-height fixed-other-pair buckets in each nonuniversal role.

For any of these roles r with two full-height buckets, a set of at most two roots meeting all maximum ordinary-r chains would lower its height after deletion. Replacing only that bank while all other banks and witnesses remain fixed loses at least one in **both** distinct full-rank buckets by the genuine rectangle-rank identity. The subsequent other bank and witness restrictions cannot increase the count. In a smallest counterexample, J=n−1; deleting k≤2 gives a smaller nonempty stock of size n−k with J≥n−k, so the allowed loss is at most k−1≤1. Contradiction. The usual vertex-capacitated integral maxflow on the DAG of maximum ordinary chains (successively comparable consecutive rank layers) then gives at least three mutually vertex-disjoint ordinary maximum chains in that role.

Thus at least one of roles0 or1 has three disjoint actual height-three chains, giving nine distinct roots. Role2 has at least two disjoint actual maximum chains of length g2 by single-deletion height robustness. Each chain of one role meets any chain of a different role in at most one root by pair consistency. Their two unions therefore share at most six roots. Consequently
   n≥9+2g2−6=2g2+3.
In this residual minimum counterexample sigma=3, J=n−1 and J=Σg+1 with g0=g1=3, so n=g2+8. We conclude g2≤5, while a nonloop role2 gives g2≥2, i.e. 10≤n≤13.

This finite reduction is purely analytic. The finite elimination of these sizes, and other numbers of universal loops at sigma three, are separate remaining tasks.
