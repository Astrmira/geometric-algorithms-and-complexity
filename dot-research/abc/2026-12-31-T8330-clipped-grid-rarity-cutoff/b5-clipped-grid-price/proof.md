# B5 clipped-grid exact price: binary-source/sink two corners (1/12) and mixed-role four corners (1/8)

Exact all-parameter family of fixed circular old graphs, with arbitrary true physical re-embedding allowed in lower bound. This strengthens earlier rectangular grid t=ab, n=2(a+b), coefficient1/16. Sharing appropriate old terminals on clipped diagonal corners reduces boundary count, while independent row/column threshold demands still force every remaining interior cell into a distinct actual paid pair.

Two NW/SE same-role clips yield a bipartite family of leading coefficient1/12 (one clip1/14). Four clips including NE/SW mixed-role old poles yield nonbipartite family coefficient1/8. Thus the proposed global sharp1/16 conjecture is false; the proven1/16 upper in the special bipartite reduced o(n)-boundary-triangle class is unaffected. No claim of sharp global1/8.

## 1. Parameters and clipped planar domain

Take integers a,b≥3, u,l,m,p≥0 with

 u+m≤b−1, m+l≤a−1, l+p≤b−1, p+u≤a−1,
 u≥max(m,p), l≥max(m,p),
 u+l>m+p unless m=p=0 (pure bipartite case).

The four clip sizes: NW=u, SE=l, NE=m, SW=p. Adjacent cuts separated by at least one unmerged old terminal along each side (sum≤side−1). All cut sizes≤min(a,b)−1. Opposite cuts disjoint as well. Grid coordinates i=row increasing downward, j=column east. Define U=a+b−l+1, V=u+1, D_hi=b−m, D_lo=p−a. The convex clipped polygon is

 [0,a+1]×[0,b+1] intersect {V≤i+j≤U, D_lo≤j−i≤D_hi}.

A paid cell is an integer coordinate 1≤i≤a,1≤j≤b with all four cut inequalities strict:

                        u+1 < i+j < a+b−l+1,
                        p−a < j−i < b−m.

There are exactly
        q = ab − [u(u+1)+l(l+1)+m(m+1)+p(p+1)]/2
paid cells: for each NW,SE,NE,SW the deleted closed triangular corner of size x (including replaced boundary diagonal old points) has x(x+1)/2 grid points. Adjacent conditions ensure these triangular sets disjoint (e.g. NW i+j≤u+1 and NE j−i≥b−m would give i+j≥b−m+2>u+1; symmetric). Opposite inequalities cannot overlap; e.g. u+l≤2min(a,b)−2<a+b.

## 2. Old coordinates, identifications, exact demand relation, fixed boundary order

Define a horizontal row witness with old left endpoint L_i and right R_i, and vertical column witness top T_j and bottom B_j. Four groups initially a+a+b+b terminal slots. These slots can identify only as follows:

* NW same-source: for i=1,…,u, L_i=T_{u+1−i} at coordinate (i,u+1−i).
* SE same-sink: for i=a−l+1,…,a, R_i=B_{a+b−l+1−i} at (i,a+b−l+1−i).
* NE mixed-role: for i=1,…,m, R_i=T_{b−m+i} at (i,b−m+i). This old serves row sink and column source.
* SW mixed-role: for i=a−p+1,…,a, L_i=B_{i−a+p} at (i,i−a+p). This old serves row source and column sink.

All unmerged L_i at (i,0), R_i at (i,b+1), T_j at (0,j), B_j at (a+1,j). Adjacent cut-sum assumptions ensure no slot participates in two identifications and all resulting physical old coordinates distinct except stated pairs of names. Every old coordinate lies on clipped polygon boundary. Number distinct old labels

                         n=2(a+b)−u−l−m−p.

Prescribe clockwise circular order as traversal of polygon boundary:
  unmerged T_{u+1}…T_{b−m};
  NE mixed R_1=T_{b−m+1},…,R_m=T_b;
  unmerged R_{m+1}…R_{a−l};
  SE merged R_{a−l+1}=B_b,…,R_a=B_{b−l+1};
  unmerged B_{b−l}…B_{p+1};
  SW mixed L_a=B_p,…,L_{a−p+1}=B_1;
  unmerged L_{a−p}…L_{u+1};
  NW merged L_u=T_1,…,L_1=T_u.
Empty sequences omitted. Topological map of clipped polygon to circle preserves this cyclic boundary order. We do not require physical old points at rectangle coordinates in arbitrary lower-bound realization.

Let A=L∪T be old labels with source role, D=R∪B with sink role. A and D overlap exactly m+p mixed NE/SW labels. Role counts |A|=a+b−u, |D|=a+b−l. Importantly, these are roles in an auxiliary directed grid, not an assertion old positive literals may transit in actual signed network. All old positives still pure sources, negative formal complements sinks.

Define directed abstract grid reach predicate x⇒y exactly if x≠y, x∈A,y∈D, and their old coordinates obey componentwise i_x≤i_y and j_x≤j_y. The EXACT undirected old demand graph H has edge {x,y} iff x⇒y or y⇒x. ALL other old edges forbidden, including self. This explicitly specifies every old pair even for mixed-role nonbipartite cases; no extra hidden projection or implicit transitive closure through old mixed labels. If m=p=0, A,D disjoint and H bipartite. With positive mixed cuts the general family can be nonbipartite (actual controls check).

## 3. Physical exact realization with q paid pairs

At each paid cell introduce one actual matched pair input negative, output positive. Retain the grid's directed east/south neighbor relation among paid sites, and between each paid site and adjacent permitted old source/sink. Every paid cell has actual west and north incoming neighbor (paid or old with source role), east and south outgoing neighbor (paid or old sink role). Why: stepping one east/south increases sum by1, one west/north decreases by1; differences change by±1. Neighbor of strict interior either remains strict paid, hits one of four cut diagonals at specified old vertex, or hits rectangle boundary at specified unmerged old. Adjacent cuts separated by inequalities, so no ambiguous missing corner neighbor. At NW old shared source both east/south go into paid region; SE shared sink both west/north from paid region; NE mixed old has outgoing south, incoming west; SW mixed outgoing east, incoming north. Other old terminals one neighbor as ordinary grid.

Each directed edge in this auxiliary graph realized as comparison from actual active positive grid pole or old source pole to negative input pole of next grid site, or actual old sink pole. Physical matching edge input→output. Incoming north/west are consecutive at a grid site, outgoing east/south consecutive, so splitting site into pair preserves true plane embedding; negative rotation [west,north,positive], positive [east,south,negative]. Fan for NW old clockwise [east,south] (after two boundary intervals), SE [west,north], NE [south,west], SW [north,east]. This yields actual planar embedding inside convex clipped polygon. No direct old-old wires: by adjacency gap≥1 each source's actual inward neighbor is paid, and sink's actual incoming neighbor paid. In particular mixed old never used as directed transit: an incoming grid path terminates on its old negative literal, outgoing grid path begins at old positive, these are distinct formal reach states. At mixed old its single physical pole may offer both path types, but no edge enters positive old in literal graph.

### Proof exact directed coordinate predicate

All active-grid comparison steps move east/south, so directed old source to old sink path implies componentwise coordinate dominance. Need converse despite clipped corners (a rectangular monotone path could otherwise leave the difference strip).

First show from any old source x all paid cells z with coordinate z≥x are reachable by active grid steps. Induct on integer Manhattan displacement from x. If one step, z must be one of x's inward paid east/south neighbors and comparison exists. For displacement>1, choose a predecessor by decreasing row or column where z exceeds x. Sum remains strictly above NW cutoff: if z sum=u+2, x sum≤u by displacement>1, but all old sources satisfy sum≥u+1, contradiction. Decreasing sum cannot hit SE upper. If two candidate predecessor coordinates available, their differences j−i differ by2, only at most one can hit strict strip boundary because D_hi−D_lo=a+b−m−p≥max(a,b)+1≥4. If one predecessor exits rectangle via row0 or col0, choose other: e.g. z row1, the other predecessor moves west and remains difference≥0 since a top source x has j_x≥1 and j_z>x_j, while D_lo≤−1; decreasing difference cannot hit upper. At column1 symmetric (other north produces difference≤0 below D_hi≥1). Both boundary-exit candidates would require x=(0,0), no old terminal. If only one coordinate can decrease, and this predecessor hits difference boundary/rectangle edge, any further same-direction decrease toward x would leave polygon, contradict displacement>1 and x inside closed polygon. Thus some paid predecessor still dominates x, by induction reached.

Now take old sink y≠x with y≥x and choose its incoming paid neighbor z≥x:
* Unmerged right (i,b+1): predecessor (i,b), all old source columns≤b; unmerged bottom similarly.
* NE mixed sink at j−i=D_hi, predecessor west (i,j−1). If x reaches coordinate condition but j_x=j, then i_x≤i−1 (distinct), giving diff≥D_hi+1 outside polygon. Therefore j_x≤j−1, so x≤pred.
* SW mixed sink at diff=D_lo, predecessor north (i−1,j). If i_x=i, j_x≤j−1 contradict diff bound; hence x≤pred.
* SE shared sink sum U, west/north predecessors paid; at least one coordinate strictly exceeds x, take that predecessor.
That predecessor is paid and distinct from x (old), reached by induction then step to sink. This establishes exact x⇒y even with all four clipping inequalities. No active path from an old source to its identical sink role because every step strictly increases sum, and no zero-step old-to-own-negative implication.

Finally physical signed comparison graph has two sheets: old positive may start along active grid east/south if source role, or along complement-reversed west/north if sink role; hidden state cannot switch sheet because every comparison wire joins output sign to input sign consistently. Ends old negative of corresponding sink/source. Thus old conflict iff x⇒y or y⇒x, exactly H, no forbidden edge or self. Every paid site one true matching pair; t_min≤q.

## 4. Lower bound in ANY feasible physical signed realization of this H

Choose actual directed witness paths P_i:L_i→bar R_i for all i and Q_j:T_j→bar B_j for all j (these coordinate dominance demands exist as each row and column traverses paid interior). Paths can be simple in literal graph; productive own-complement forbidden. Physical meeting at actual hidden matching pair may involve same or opposite literal states even if traces touch same pole. Inspect state assigned by directed traversal, not physical pole label. Same state allows concatenating one prefix with other suffix. Opposite state allows concatenating prefix with complement-reversed prefix and suffix with complement-reversed suffix. This accurately preserves signed comparison semantics. No old transit, physical old contact only one of exact original endpoints.

### Row family pair-disjoint, including opposite sign case

For any i<i', chosen row paths share no old endpoint (L labels distinct, R labels distinct, all L physically disjoint from all R). Suppose they visit common actual hidden pair q.
- SAME literal state implies L_i'→bar R_i, hence old edge L_i'--R_i. Active-coordinate direction L_i'⇒R_i impossible by row i'>i. Reverse direction R_i⇒L_i' possible in roles only if R_i is NE mixed source (i≤m) and L_i' SW mixed sink (i'≥a−p+1). Then R_i column b−m+i≥b−m+1, L_i' column i'−a+p≤p. Since p≤u, u+m≤b−1 ⇒ m+p≤b−1, columns strictly decrease in this reverse direction, impossible. Thus this old edge forbidden under EXACT undirected H, not merely forbidden one direction. Contradiction.
- OPPOSITE states imply BOTH old edges L_i--L_i' AND R_i--R_i': if P_i visits q_s, P_i' visits bar q_s, complement-reverse P_i' prefix to get q_s→bar L_i', and complement-reverse its suffix to get R_i'→q_s; compose with P_i prefix/suffix. Because rows i<i', any active direction giving respective edges must be L_i⇒L_i' and R_i⇒R_i' (reverse row-decreasing impossible). Thus L_i' must have sink role (SW mixed i'≥a−p+1) and R_i source role (NE mixed i≤m). By u≥m and l≥p, L_i then NW shared source at column u+1−i, R_i' SE shared sink at column a+b−l+1−i'. Actual L_i' SW sink column i'−a+p, R_i NE source column b−m+i. Required coordinate inequalities become:
       L_i⇒L_i' : i+i' ≥ a+u−p+1
       R_i⇒R_i' : i+i' ≤ a+m−l+1.
Both cannot hold since u+l>m+p. If m=p=0 impossible mixed roles already. Thus at least one of these two old edges forbidden. Contradiction.
So no physical matched pair common to any two row witnesses, irrespective internal SCCs, signs and topology.

### Column family pair-disjoint

For j<j', same-state intersection yields T_j'--B_j. Direct active direction impossible col decrease. Reverse B_j⇒T_j' requires B_j SW source (j≤p) and T_j' NE sink (j'≥b−m+1); B_j row a−p+j≥a−p+1 and T_j' row j'−b+m≤m. Since m≤u and p+u≤a−1, rows strictly decrease, impossible. Opposite-state intersection yields BOTH T_j--T_j' and B_j--B_j'. Only active direction increasing column, so T_j' NE mixed sink and B_j SW mixed source necessary. With u≥p, l≥m, T_j NW source row u+1−j, B_j' SE sink row a+b−l+1−j'. Coordinates require
      T_j⇒T_j' : j+j' ≥ b+u−m+1
      B_j⇒B_j' : j+j' ≤ b+p−l+1,
impossible same strict parameter inequality. m=p=0 case no mixed roles. Thus columns actual-pair-disjoint.

### Every paid cell forces one distinct cross-family physical intersection

In explicit convex clipped polygon, the straight horizontal segment L_i–R_i and straight vertical T_j–B_j meet transversely IN THEIR RELATIVE INTERIORS iff (i,j) is paid (all cuts strict). If equality at a corner cut, they meet only at shared old endpoint (by identifications); if removed cell, one segment ends/starts before intersection and they don't cross inside polygon. For paid cell, four old endpoints distinct and circularly strictly alternate (two transverse interior crossing chords of convex disk). This proves boundary alternating property in prescribed circular order, independent of later layout. Equivalently after homeomorphism polygon to round disk, crossing endpoints same order.

Therefore ANY actual signed witness P_i and Q_j joining those endpoints must meet physically by Jordan separation. No shared old terminal: endpoints distinct for this paid cell even if some labels carry two roles elsewhere; old cannot transit, so no intersection on a third old pole. Plane traces intersect only at real graph vertex/edge. At a hidden pole or matching edge both visit actual matched pair; if shared comparison edge choose hidden endpoint (no new direct old-old wire). Select q_ij actual pair visited by both. We do not need same sign at cross-family meeting; opposite allowed, count still works. Suppose q_ij=q_i'j' for distinct paid cells. If i≠i', two row paths share actual matched pair, contradicted row lemma. If j≠j', two col paths share pair, contradicted column lemma. Thus one distinct productive actual paid pair per paid cell; t≥q. No assumption of common bank or grid embedding in competing realization. Combined with true split-grid upper, t_min=q EXACT. This strictly includes sign reversal cases crucial after shared source/sink mixing; naive same-color argument insufficient in four-corner family.

## 5. Explicit extremal subfamilies and historical conjecture status

* Ordinary rectangle u=l=m=p=0 returns prior ab and asymptotic1/16.
* Single NW clip u=r/2,l=m=p=0, a=b=r even (r≥4): n=7r/2, t=r²−(r/2)(r/2+1)/2=7r²/8−r/4, ratio→1/14, bipartite.
* Double same-type clips u=l=r/2,m=p=0, a=b=r even (r≥4): n=3r, t=3r²/4−r/2 = n²/12−n/6, ratio→1/12. Entire true H bipartite. Prior 1/16 upper for reduced o(n) boundary triangles not contradicted: clipped diagonal shared old sources/sinks create linearly many boundary triangles.
* Four clips a=b=r=2s, u=l=s,m=p=s−1 (s≥2): adjacent cut sums2s−1=r−1, gap one old, and strict u+l>m+p. n=2r+2, q=r²/2=(n−2)²/8 EXACT. True nonbipartite H (e.g. native explicit stocks); mixed old poles crucial to coefficient. Ratio→1/8. Thus general worst-case liminf along even n ≥1/8 (pad isolates for all n). Earlier general n²/3+O(n) upper remains; sharp coefficient open.

These are new lower constructions beyond original grid minor analogy. Historical global1/16 leading extremal conjecture explicitly WITHDRAWN; two- and four-clip families falsify it with true arbitrary-reembedding lower. Proven localized 1/16 with o(n) boundary triangle condition remains. No claim exact general constant1/8. Unlike false older linear conjecture, no ambiguity whether older quadratic order was known (it was); this improves explicit lower coefficient not order.

## 6. Independent exact native controls

All parameter stocks in a,b=3…10, u,l=0…3, m,p=0…2 satisfying constraints, plus 8 symmetric balanced families r=4,6,8,12,16,24,32,48. Total2,671 actual physical networks,1,752 nonbipartite,919 bipartite;62,758 old labels;116,001 true actual paid pairs,298,013 unordered demands,1,023,118 physical rotation darts. Every single old ordered pair checked by literal BFS against exact coordinate predicate (including all forbidden same/reverse-threshold and self). Every row/column witness physical state path, all same-state forbidden edges, opposite-state two-edge conjunction exclusion, all ab strict alternating endpoint tests iff paid, and116,001 distinct actual grid intersection witnesses checked. Actual rotation Euler+outer old order; macro SCC all singleton, excess ring charge zero and local Euler identity holds. Largest stock r48,n98,t1,152, ratio0.11995. Explicit n18,r6,u=l=2,m=p=1 (extra boundary slack) complete old coordinates/labels, exact E, comparison records, matching list, rotation, all row/column witnesses included. Generic solver can output any legal stock.

Reproduction:
  node clipped-grid-replay.js families
  node clipped-grid-replay.js solve 6 6 2 2 1 1
  node clipped-grid-replay.js solve 48 48 24 24 23 23
arguments a b u l m p. families rebuilds deterministic totals/full controls. No external packages.

Ordinary B5 true fixed circular signed matching model only. No B2/NP/Q2/Q7; no claim general B5 original feasibility or price fully closed.
