# Exact 13-point capacity for the first common-(1,1,2) angular table

## Statement and scope

Let P be a real plane general-position stock with distinct x-coordinates. Let l<h be finite slope boundaries not containing any connecting edge. A forward edge (increasing x) belongs to L (slope <l), M (l<slope<h), or H (slope >h). A cup has strictly increasing edge slopes and a cap strictly decreasing edge slopes, and lengths count edges. Suppose:
- every anchor cup has at most 3 edges;
- cups restricted to L and H have at most 1 edge each; M caps at most 2 edges;
- both other directional ranks are at most 3, equivalently the two endpoint conditions below;
- every convex subset has at most 5 points.

Then |P|<=13, and equality is achieved by the entirely integral stock in lower.py. This is a finite exact geometric statement for A=a=b=3,d=2,K=5. It is not the all-size common-(1,1,d) conjecture or the general Erdős–Szekeres conjecture.

For clarity, alpha(i) denotes the maximum length of an L/M cap ending at i, beta(i) of an H/M cap starting at i. Write Hin(i) for existence of any incoming H edge, Lout(i) for existence of any outgoing L edge. The other two directional ranks are exactly max_i(alpha(i)+Hin(i)) and max_i(beta(i)+Lout(i)). Indeed in the rotated halfplane for the first rank, the angular scan consists of H-forward edges (at most one along any path), followed by reversed L/M edges in increasing numerical slope, i.e., an ordinary L/M cap in the other direction. For the second rank the angular scan is the reversed H/M cap followed by L-forward (at most one). The pivot at one actual point is common to the two pieces, and any such cap and optional adjacent edge concatenate in that angular order. Thus the required rank conditions are exactly
$$
 \alpha(i)+H_{\rm in}(i)\le3,\qquad
 \beta(i)+L_{\rm out}(i)\le3.
$$

## Necessary finite formula for fourteen points

The proof encodes only conditions necessarily satisfied by fourteen real points. It does not posit that every satisfying abstract table would be realizable. If the real stock contained more than thirteen points, an arbitrary fourteen-point substock would retain all upper constraints and have to satisfy this formula.

Index vertices 0,...,13 by x-order. For each i<j introduce three sector indicators t(i,j,s), s=0,1,2 representing L,M,H. For each i<j<k let c(i,j,k) mean that these three points form a cup (positive orientation), with its negation meaning cap. General position excludes equality. Add the following clauses, all generated explicitly by generate.py.

1. Exactly one sector per edge: one positive length-three clause and all pairwise negative clauses.

2. For i<j<k, consider sectors s,t of the two consecutive edges. If s<t, the turn must be a cup; if s>t, a cap. If both are L or both H, the turn must be a cap because the outer-sector cup bound is one. For the chord ik, its slope is a positive-horizontal-gap weighted average of the consecutive slopes; its sector is between min(s,t) and max(s,t), inclusive. The code forbids each contrary sector conditional on those two edge sectors.

3. Four-point condition. For i<j<k<l the turn signs of triples ijk, ijl, ikl, jkl, in that order, change at most once. To see this, let the three successive slopes be r,s,t. If the first and fourth signs agree, r,s,t are strictly monotone, so all four agree by positive weighted averaging. If r<s>t, the first sign is cup, last cap. Were the two middle signs respectively cap,cup, then r exceeds the weighted average of s,t, which implies t<r<s; the weighted average of r,s cannot be below t, contradicting the third sign. For r>s<t, reflect all y-coordinates. These exhaust the cases (adjacent slopes are unequal). Thus any three of the four ordered turn signs cannot alternate. The construction adds the corresponding two forbidden-pattern clauses for every ordered triple of these four signs.

4. Forbidden long paths. For an ordered vertex sequence, a cup means all consecutive triple signs are true, a cap means all false (the local slope comparisons are exactly those of the whole monotone slope sequence). All 5-vertex anchor cups, and all 4-vertex M-only caps, are forbidden. Likewise each 5-vertex L/M-only cap and each 5-vertex H/M-only cap is forbidden: either would have rank at least 4. For each 4-vertex L/M-only cap ending at i, it cannot coexist with an incoming H edge at i; similarly a 4-vertex H/M-only cap starting at i cannot coexist with an outgoing L edge there. The clauses negate these conjunctions over every indicated sequence and edge.

5. Forbidden six-point convex polygons. Enumerate every 6-vertex subset in its x-order. For each partition of the four nonendpoint vertices between a lower cup and upper cap with common leftmost and rightmost endpoints, forbid that these two turn patterns both occur. In a real convex 6-polygon its monotone upper and lower hull chains give exactly one such partition (both chains have those common endpoints). Conversely the two chains lie on opposite sides of their chord and form a convex polygon; only necessity is needed for this encoding.

6. Redundant rank indicators. For each vertex i, threshold k=1,2,3 let ar(i,k) mean alpha(i)>=k, br(i,k) mean beta(i)>=k. Include downward monotonicity of thresholds. An L/M incoming edge implies ar(i,1); an H/M outgoing edge implies br(i,1). Each actual L/M cap of k edges ending at i implies ar(i,k), and similarly for H/M cap starting at i, for k=2,3. An L edge p->q extends every longest L/M cap ending at p: if its last edge is M, the new slope is smaller, and if L, the no-two-edge-L-cup premise again forces a decrease. Thus alpha(q)>=alpha(p)+1; encode this implication for k=1,2 and forbid alpha(p)>=3 there. An H edge p->q can prepend to every longest H/M cap starting at q, by the same argument (H-H must decrease and H-M strictly decreases), so beta(p)>=beta(q)+1. Finally alpha(i)>=3 excludes Hin(i) and beta(i)>=3 excludes Lout(i). These clauses hold for the exact geometric thresholds.

Everything is universal over actual geometry. The resulting unique non-tautological clause set has 721 variables and 93,695 clauses. The deterministic implementation orders the original integer-literal clauses lexicographically, then renumbers variables by first occurrence in this ordered list before making the proof-producer inputs. The normalized DIMACS representation (including the header, rows in that order, one space between integers and before terminal zero, one final newline) is 1,951,439 bytes, SHA256:
5e1aa7aca8ddf7a4109ec899f462c3fcd6ccd421fde91b0ffd7d273868668770.

## Independent finite refutation

We generated a textual proof trace with the installed libz3 version 4.13.3.0, using the SAT tactic, fixed clause order as above, nonbinary logging, and disabled specified inprocessing options. The producer is not trusted for correctness; it is only a source of candidate clauses. The 93,695 recorded input clauses were matched, as normalized integer-literal sets, exactly against the independently generated geometric CNF. Their multiplicities match too, since the two input lists both have exactly 93,695 entries and no duplicate normalized clauses occur. The order within the logged input is not identical to the normalized original row order, so a compact core must map each clause to its canonical original row index.

The full trace contains 454,294 lines:
- 93,695 input clauses,
- 163,675 deletion records,
- 196,924 candidate clause additions.

The plain trace has 27,681,829 bytes, SHA256 b100942d149742d56879ff0bf290c7ea5da3ab61dd688df244bee3dbddea6d87.
The zlib-compressed trace has 10,100,646 bytes, SHA256 88572b507af46fd3ce9170265289b4391fc27a9daf42de4bf2239cccf6ae0913.

The independent C++ checker (checker.cpp) deliberately **ignores all proof deletions** and accepts only reverse unit propagation (RUP). For each candidate clause C, assign all its literals false as temporary assumptions and run Boolean unit propagation with all previously independently verified clauses retained. Only a propagated contradiction accepts C as logically implied by the existing constraints. This is sound whether or not the producer's own deletion-dependent proof is valid. After that, add C to the retained database. The checker additionally propagates permanently implied units, simplifying clauses by these units (which does not change satisfiability), and restores temporary assumptions after a check.

The exact watched-literal implementation is a standard finite unit-propagation check: upon falsifying a watched literal, replace it with any other not-false literal in that clause if possible; otherwise the other watched literal is either true (housekeeping only), unassigned (forced), or false (conflict). Permanent units and their propagated consequences are implied by the prior checked clauses. Watch positions can be retained after undoing temporary assumptions because unassigning a literal cannot invalidate a previously valid pair of watches. Every accepted addition is consequently a sound consequence of only the geometric clauses. No learned clause, solver result, optimization or heuristic is trusted without this independent check. The parser bounds all literal indices by 721 and requires zero termination for every input and addition.

The full retained-database check actually reaches a contradiction after 196,922 verified additions, before needing the last two additions. Its exact result line is:

    VERIFIED_RUP INPUT 93695 ADDITIONS 196922 DELETIONS_IGNORED 163675 BASE 95 STORED 290610 SATISFIED 0

Thus the original finite geometric formula is unsatisfiable by an independently verified pure-RUP refutation. This conclusion does not rely on accepting a bare SAT-solver UNSAT assertion. The producer's trace can be regenerated and checked:
    g++ -O3 -std=c++17 checker.cpp -o checker
    python3 generate.py 600000
The optional second argument to generate.py gives a new destination path for the compressed trace; the script also validates the exact initial clause set and pipes the generated trace to the independent checker. The producer's output bytes can differ on another library version; a correctly matched input and verified pure-RUP proof is still accepted. The trace hashes above are for the actual verified instance.

## Exact lower witness

Run python3 lower.py. This independent integer program uses the explicit 13-point stock, verifies all 286 nonzero triple determinants and absence of boundary-parallel edges, enumerates all 8,191 nonempty subsets to determine actual cups, caps, directional endpoint ranks and convex-position maximum, and also checks the six directional ranks directly by rotated halfplane scans. The exact result is 13 points, maximum convex size 5, ranks (3,3,3,1,1,2). Hence the above scoped bound is sharp.

A compact proof core, if attached later, is an additional independent replay of the same original CNF and does not change the theorem or the complete-trace evidence.
