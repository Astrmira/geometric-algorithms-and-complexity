# Complete finite p=q=3 same-cut star count: equal-substitute residue

This is the finite complement to the two general star theorems (block repair and outward-switch closure). It proves the ordinary ETV count for the entire stated same-cut star architecture at p=q=3. It does not prove the unrestricted ETV count at p=q=3, much less general ETV or ES.

## Reduction to the four finite inventories

Budgets p=q=3 are cup/cap lengths in edges, and convex six vertices are forbidden. Assume all fullheight-only column boundary types occupied, every absent fullwidth-only row type lies on the canonical row path of a fixed actual double D, and all other actual doubles share their missing type with D at the SAME cut. By the general star theorem there is at most one helper per hole. Only d=h+1,m=0 could exceed the three-term binomial count 14. The single-hole case and uniform/outward/missing-middle cases were already proved; the final general residue has an adjacent inward pair of equal substituted labels and degenerate free widths.

At q=3 there are only two possible boundary cuts, 1 and 2. Therefore h=2, d=3 and m=0 in this remaining residue. Write D=(s,t,0), low helper E=(e,t,0), high helper F=(s,f,0). The exact residue conditions are 0≤t<s≤2, t≤e<s, t<f≤s, f=e+1 and either e=t or f=s. They give exactly the four tuples (s,t,e,f)=(1,0,0,1),(2,0,0,1),(2,0,1,2),(2,1,1,2).

The two absent row labels are (3,t,0),(3,s+1,0). All other row boundary labels and all four column boundary labels occur. All three inner/outer pairs D,E,F and W_D,W_E,W_F occur. Since m=0 and there are exactly three doubles, every other middle type occurs in exactly ONE of its two preimages. The empty ideal must occur because the last point has no outgoing edge; thus any remaining empty middle type is fixed inner-only. These rules enumerate all possible labeled inventories, with no assumption about coordinates. There are 8,8,4,4 inventories respectively.

Write P=W_D, Z=B_E=C_F=(3,f,0), Q=D. Both actual orders P before Z before Q follow from inclusion. Their exact ranks obey two further forced restrictions:

* P→Z must use row3 with U∈[1,t+1]. Otherwise it uses row2 with U∈[f+1,s+1]. Then W_F→P→Z, followed by F's canonical last edge, forms the complete cap of F (the first difference is pure row3, U∈[t+2,f+1]); the existing column cup is forbidden.
* Z→Q must use row1 with U∈[s+1,3]. Otherwise it uses row2 with U∈[t+1,f]=[t+1,e+1]. Then W_E→Z→Q→E is the complete cap of E: its first canonical edge has U≤t+1, and Q→E is pure row1 with U∈[e+1,s]. Forbidden.

Thus we enumerate every reverse-inclusion linear extension of each actual type inventory, and every pair of these allowed edge ranks. This yields 21,798 rank cases for the first three tuples and 3,062 for the fourth.

## Exact necessary constraint system, original checker

For each ordered edge i<j let its rank pair domain consist of cells (u,c) in D_i minus D_j, satisfying u≤width(D_j)+1, c≤height(D_j)+1, and max(u,c)≤n−j (with indices starting zero). If u=1 then every later turn after i,j is cap, hence c=1+height(D_j); dually c=1 implies u=1+width(D_j). Restrict the P→Z and Z→Q domains as above. Each maximal cell of D_i must occur as the exact rank of some outgoing edge. These conditions are necessary directly from the definition of outgoing ideals.

For each ordered triple i<j<k keep possible strict turn signs. Cup implies U_ij>U_jk; cap implies C_ij>C_jk. For each quadruple i<j<k<l, the sequence of signs on triples (i,j,k),(i,j,l),(i,k,l),(j,k,l) has at most one change. For completeness put a=m_ij,b=m_jk,c=m_kl. The four signs are the signs of b−a, m_jl−a, c−m_ik, c−b, where m_jl is a strict weighted mean of b,c and m_ik of a,b. If a<b<c, all are positive; if a>b>c all negative. If a<b and c<b, first is positive and last negative, and whenever the second is negative we have c<a<m_ik, so the third is negative too. This excludes the only two-change alternative +,−,+,−. The remaining case a>b and c>b is its sign-reversed analogue. Thus at most one change. Thus the stated eight patterns are necessary for actual coordinates (not a sufficient straight-line representation).

Each rank u>1 must have a continuation of rank u−1 with a cup turn (same for cap c>1); sole shared cup and cap witness cannot be the same triple. Forced-sign DP between fixed endpoints rules out maximal cup/cap above 3 or a sum of cup and cap edge counts ≥6 between common endpoints. The latter implies a strictly convex polygon with that many vertices: the strict cup and cap between the same endpoints have lower and upper interiors respectively, and their union is strict convex.

Two further maximal-chain endpoint restrictions are used. If a 3-cap ends at X and a 3-cup starts at X, comparing the last/first slopes extends one of them to length4; likewise with types exchanged. If X is a 3-cap ender and Y later is a 3-cap starter, then both concatenations using edge X→Y must turn cup, else a 4-cap. Thus the last-edge cup rank r at X and first-edge cup rank l at Y satisfy r>U(X,Y)>l. Always r≤width(X)+1. In particular impossible if width of the last row of D_Y (maximum l among its outgoing cap-3 edges) is ≥width(X). The exchanged cup/height/column statement is identical. These give necessary endpoint prunes.

The original checker iteratively enforces these finite domains and necessary propagation until no change; a contradiction excludes the whole order/rank case. It rejects all first-three tuples at root. For the fourth it leaves 359 possibilities; these were NOT taken as actual stocks.

## Strengthened necessary propagation

A second checker includes the following additional exact rules.

**Terminal rank monotonicity:** For a cup i,j,k, m_ik is strictly between m_ij and m_jk, so m_ik<m_jk. Any cup continuation after edge j→k has next slope strictly greater than m_jk, hence also works after i→k. Any cap continuation after i→k has next slope strictly smaller than m_ik, hence also works after j→k. Therefore
U_ik≥U_jk and C_ik≤C_jk.
For a cap the slope ordering reverses and U_ik≤U_jk,C_ik≥C_jk. This is an exact actual geometry implication (no unverified comparison of incoming ranks). Arc consistency filters all THREE edge rank domains against the turn sign.

**Unique continuation witnesses:** If an exact edge rank pair has only one possible cup-continuation witness of the required next rank, that triple must be cup and the successor rank domain must be restricted accordingly. Same for cap. This is valid whenever the edge domain is a singleton.

**Unit propagation of forbidden paths:** A 4-edge cup/cap is forbidden, so on any increasing five-point sequence its three consecutive turns cannot all be cup or all cap. At p=q=3, between fixed endpoints a<b the existence of a 3-edge cup forbids a 3-edge cap and vice versa. Either can be witnessed by a four-point path, requiring just two strict equal-type turns. If one direction is forced by an existing two-turn path, each opposite two-turn path must have at least one turn opposite, and if one of that pair is already forced the other is forced oppositely. The same two-turn unit propagation applies when the maximal-chain endpoint tests above ban any 3-cup or 3-cap ending at the given endpoint. All are ordinary finite clause consequences. None assumes realizability of abstract survivors.

These exact propagations reject ALL 359 remaining rank cases at root, without branching. The resulting partial implications are independently controlled on 675 literal GP integer stocks (including both earlier actual 13- and 14-point no-six two-double examples), with 11,899 actual triple signs and 8,603 actual rank edges: fixing the complete actual ranks and signs always survives and reproduces the exact ideals.

## Scope and replay

The standalone checker reconstructs all 24 possible inventories across the four tuples, every reverse-inclusion extension, the permitted P,Z,Q ranks, baseline first-root results, and strengthened rejection of baseline survivors. It then independently derives exact BigInt ranks and signs for the physical test stocks and checks preservation by the strengthened checker. Root contradiction exhausts the necessary constraints, so no physical candidate is silently discarded on account of a failed realization search. No LP, approximate numerical value, or unverified SAT feasibility participates in the exclusion.

The general equal-substitute star residue for larger p,q remains open. This is a finite proof only within the same-cut star architecture.
