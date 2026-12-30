# Quadratic paid bound for an independent complement of old degree at most two

Let H be any feasible old graph in the actual circular signed matched-polar projection model with arbitrary comparison depth, prescribed cyclic boundary order, and arbitrary direct old permissions (including D empty). Suppose K is an old vertex cover of size m, and its independent complement S consists of olds each adjacent to at most two cover labels. There is a paid bound quadratic in m independent of the number/order of S olds, with no need to compress the old inventory:

    m=4: at most 46;
    m>=5: at most floor((27m^2 - 87m + 78)/4).

For m<=3 the previously established sharp general cover maxima are 0,1,4,8 (cover zero through three) and are stronger. This improves the earlier cubic bound for arbitrary vertex-cover old graphs in this additional degree-two restriction. It is an analytic conditional upper bound, not a feasibility test or a minimum-price formula. K's internal old graph need not be independent.

## 1. Noncrossing pair-type graph on the cover

Form the simple graph F on K with an edge ab whenever some S old has exact demand neighborhood {a,b}. F has no proper crossing of its chords in the cyclic order induced on K. Indeed suppose two F edges ab,cd have alternating four distinct cover endpoints. Choose old S roots x,y of these two exact pair types. The two actual demanded physical routes from x to a,b join into a connected network between a,b; similarly y's paths to c,d join a connected network between c,d. They cannot physically meet at a private coordinate. All S root witness orientations at a shared coordinate must agree, since opposite orientations imply a forbidden S-S conflict or S self conflict. Agreeing orientations here would give x access to a c/d sink or y access to an a/b sink, outside its exact two-element neighborhood. Old terminal intersections also cannot occur, since a,b,c,d,x,y are distinct and no old is transit. Thus these two networks would be physically disjoint despite alternating boundary endpoints, contradiction. Hence F is a noncrossing simple straight-chord graph on m circular labels and has at most 2m-3 edges for m>=2 (complete its noncrossing chords to a polygon triangulation).

## 2. Few S-reachable nonstar coordinates

Apply the exact productive SCC/equal-A,B contractions, redundant comparator deletion, and star reductions of the earlier general planar budget proof (b5-general-signed-planar-quadratic-budget-proof.md). This gives the temporary signed nonstar core. Its comparison/contact graph is simple, has no direct old-old edges (these are retained separately), every hidden coordinate is productive, both literal orientations at each hidden coordinate have old source/sink bank sizes >=2, source bank A and sink bank B disjoint and A×B contained in H, and along hidden-directed arcs A grows strictly and B shrinks strictly. All old roots remain on the disk boundary.

Call a hidden coordinate P if some S old reaches either of its literal orientations. All S sources reaching it agree in orientation because S is independent. Orient P accordingly. Its nonempty sink bank B must be contained in the exact demand set of that S source, which has size <=2; nonstar gives size >=2. Thus B is exactly an edge of F. Moreover P's forward oriented literal has no outgoing hidden arc, because a strict reduction in |B| from two would violate the nonstar condition. Its two outgoing physical wires are precisely the direct old contacts to the two cover sinks (simple graph and productivity give one each; no other sink is possible). There are consequently exactly two incidence darts carrying this output sign; all other contact/comparison darts on that temporary vertex have opposite sign. Its actual sign-run refinement requires at most two paid pairs because at most four cyclic sign changes occur.

For a fixed edge ab of F, the physical two-edge paths a-P-b of all corresponding P vertices are internally disjoint. If there are at least three such paths, order them as parallel crosscuts from a to b. An intermediate one lies between two outer ones, in a region with no boundary old root except the two cover endpoints. Its S witness must enter that region across an outer crosscut, at its private P vertex or at old a/b. Old endpoints cannot be transit. At an outer P the witness necessarily arrives in its S-oriented literal (opposite would be S-S or self conflict); that literal has no hidden successor, so cannot continue to another P. This contradicts productivity from the relevant S source. Thus each pair has at most two such temporary vertices. With p total P vertices,

    p <= 2|E(F)| <= 4m-6.

This count is of temporary coordinates after exact reductions, not of crossing points in an arbitrary original drawing. The actual sign-run restoration of all these P costs at most 2p.

## 3. Bound the remaining K-only core, deleting only S old roots

Every other nonstar hidden coordinate has no S source predecessor at either orientation. Since B(u)=A(bar u), it has both predecessor and successor sets entirely in K, in both orientations. Call these K-only hidden coordinates and write h for their total number.

Delete the old S labels and all their incident core wires, retaining every P, K-only hidden coordinate and K old. No wire incident with a K-only hidden coordinate is lost (a wire from S would make one of its literals S-reachable). All its four-way directed degrees and sign runs stay exactly as in the full core. Likewise every K old-to-K-only-to-K witness survives, because no old S label is internally transit. Thus each K-only hidden bank in this smaller physical graph still uses only the K olds of its own connected component. P vertices retain their two old output contacts, though they may have lost all input-sign darts. The smaller graph is simple and planar with all retained K olds on the boundary of its respective component, no old-old edge, and no newly created literal cycle, opposite-reach or redundant-triangle configuration. Every hidden-containing component has at least two cover olds; if K-only hidden vertices occur it has at least four (their disjoint A,B sets have size at least two).

For one connected component let l be its number of K olds, p_i its number of P vertices and h_i its number of K-only hidden vertices, e its edge count. For each temporary hidden v let a(v) count cyclic sign changes, and at a facial walk let s(F) count breaks (equal-sign consecutive incidences) in actual occurrences. Exactly the earlier signed face identity holds:

    sum_F(s(F)-2) + sum_K-only(a(v)-2) + sum_P(a(v)-2) = 2l-4.

Each face has s(F)>=2: its directed walk cannot be a literal directed cycle or a path from a productive original literal to its complement; deletion cannot create either. Each K-only has a(v)>=2, unchanged; each P contributes a(v)-2 >= -2 even if it has lost every input-sign contact. All triangular faces have exactly three breaks: a two-break triangle would have the same redundant comparator as in the original reduced graph, already deleted. No face has length one or two, since the graph is simple and any length-two bridge face would require an entire one-edge connected component. The outer face includes all l old Ks, each a break, and at least 2l darts since no adjacent old occurrences can use an old-old edge. It is not triangular. Let T be the number of triangular faces. After charging the exterior l-2 slack we get

    T + sum_K-only(a(v)-2) <= l-2+2p_i.

The outer length and all other face-length inequalities imply

    2e >= 2l + 4(f-1)-T,

so Euler l+p_i+h_i-e+f=2 gives

    2e-4h_i <= 2l-4+T+4p_i.

These counts work for bridges and repeated boundary walk occurrences exactly as in the original signed break proof.

## 4. Hidden path exhaustion with interface endpoints at P

Pair incoming and outgoing implication arcs bijectively up to the smaller degree at each K-only literal, but do not pair any arcs at P or actual old vertices. Acyclicity exhausts arcs in directed paths, possibly starting/ending at a P interface. The number of paths Q is bounded by the full outgoing arc count at actual olds and both P signs, plus combined imbalances of the complementary K-only literals. At each of the latter both directed degrees remain >=2, so its combined imbalance <= physical degree-4. The sum of terminal outgoing arcs equals their physical degree even if a P uses both orientations. Hence Q<=2e-4h_i.

Each K-only coordinate has two literals each visited by at least two paths, so the total number of K-only hidden visits is at least 4h_i. Each path contains at most l-3 such visits, since their predecessor sets lie entirely inside the component's l cover olds and grow strictly along consecutive hidden arcs with sizes in 2,...,l-2. There are no intermediate P or old vertices because no arcs are paired there. Thus, whenever h_i>0,

    4h_i <= Q(l-3) <= (2l-4+T+4p_i)(l-3).

Since the K-only cyclic sign runs are unchanged from the original core, their actual restoration cost adds exactly sum_K-only(a-2)/2 over h_i. Combine with the outer-face slack to give their total restored paid price at most

    (2l-4+T+4p_i)(l-3)/4 + (l-2+2p_i-T)/2
      = (l-2)^2/2 + p_i(l-2) + T(l-5)/4.

For l=4 the T coefficient is negative, giving at most 2+2p_i. For l>=5 substitute T<=l-2+2p_i to obtain at most (3/4)(l-3)(l-2+2p_i). Components with no K-only coordinates contribute zero to this part.

Let psi(l)=max{(l-2)^2/2, (3/4)(l-2)(l-3)} for l>=4. This is the earlier boundary-core superadditive bound in the old budget proof, and c(l)=max{2,(3/2)(l-3)} is nondecreasing. Since sum l_i<=m and sum p_i<=p, the total actual K-only coordinate cost is at most psi(m)+c(m)p. Add <=2p actual coordinates to refine all P signs (each has exactly two output darts in the FULL original core), restore recorded direct old-old comparisons and copy only the m old cover roots. Every demanded old-old comparison has an endpoint in K, so this standard old fan transfer removes every impermissible direct comparison without exceeding m extra pairs. The resulting actual circular stock is exact, no direct wire required, with

    total paid <= psi(m)+(c(m)+2)p+m,
    p<=4m-6.

For m=4 this gives 2+4*10+4=46. For m>=5, psi(m)=3(m-2)(m-3)/4 and c(m)=3(m-3)/2, yielding (27m^2-87m+78)/4. No old-label run restoration is needed: the whole counting and physical restoration were carried out directly on the original stock, with all S contacts retained for the final sign refinement. The reduced graph obtained by deleting S was used solely to count the K-only portion of that same stock.

## Independent controls

The standalone positive replay constructs actual straight signed stocks using covers m=4,...,8 and old labels n=16,20,24,28,32, with varied cover-edge patterns and degree-one/two S groups. It only uses successfully physically realized positive stocks, never interprets the constructive heuristic's failure as a negative certificate. There is also an explicit double-block alternating pair-type control with two groups on both arcs, to exercise multiple P vertices of a fixed target pair. Across 301 generated stocks, 107 physically verified positives undergo the earlier actual rotation-preserving signed normal form. The replay checks each pair-type chord graph, each productive S-reachable coordinate's exact two-target bank, the at-most-two P per pair bound (443 P altogether), output-sign run charges, unchanged four-way K-only incidences, component signed break identities and boundary-face slack after S root deletion, and K-only-only arc exhaustion with P/K interfaces. There are 80 K-only core vertices, 110 post-deletion components, 409 face walks, 2,108 exhausted paths and 376 K-only hidden visits. It then independently restores the full original physical sign-run networks, verifies literal projection, Euler rotations and original boundary, observing the coupled inequalities and the new global upper in every case. These finite positives supplement, rather than replace, the analytical arbitrary-size proof.

The native replay uses the same previously audited physical normal-form implementation in a self-contained 60,198-character JavaScript file. The two supplied literal fragments concatenate in order without inserting any separator or transformation (part 1 already ends with LF). Concatenated SHA256: cdd072e121d4eeb8670aae22609a46231be1850afb1eea3e0488376af2bac094. Standard Node.js, no external package, native execution exit zero.
