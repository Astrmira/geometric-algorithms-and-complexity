# Endpoint dichotomy: a convex bridge without a prescribed final negative partner

Actual GP planar d1 sector with directional cup bounds a,b and maximum convex size K. B edges positive, C negative; actual sources have no incoming C, sinks no outgoing C, isolated labels no C. Actual rank pair of B edge p→q lies in O_p\O_q, and along a strict B-cap/cup the corresponding first cap/cup coordinate decreases. These are the already established outgoing B rank facts.

## 1. General forced bridge theorem

Suppose actual C-track s→...→m has k≥1 edges (strict cap by d1). From a common actual start w, there is a real B-cap of L≥1 edges to s and a real B-cup of R≥1 edges to q, where q is an actual sink or isolated label, q distinct from m and O_q strictly contains O_m. Suppose the actual last positive edge of that cup has cap rank at most

  min { c : (u,c)∈O_q\O_m }.

These are actual geometric path requirements; a forced nested rank path supplies the inequality by its last difference-domain maximum. Then χ≥L+R+k+1.

Proof: between q and m, C q→m impossible because q sink/isolated, and B m→q impossible by O_m⊂O_q. Hence exactly two possibilities.

- If actual C m→q, append this edge to the upper cap from w through s's C-track. It remains a strict cap (positive-to-negative transition, then d1 negative cap). Upper length L+k+1; lower cup length R, same endpoints w,q.
- Otherwise actual B q→m. Its cap rank belongs to O_q\O_m and hence is at least the preceding last cup-edge cap rank. A negative turn there would require preceding cap rank strictly larger, impossible. Therefore the lower cup extends strictly to m, length R+1. Upper cap to m has length L+k. If this extension exceeds a, actual sector impossible immediately.

In both cases upper and lower chains lie on opposite sides of common strict-x end chord, so no shared internal label can occur. The union gives a genuine convex polygon of L+R+k+1 vertices. The argument does not require q to be a known C partner; it handles both possible relations. If q is a distinct actual middle and all middle labels B-related (C-height≤3), its C branch impossible, but the B extension proof still applies.

Reflection (x,y)→(y,x) swaps source/sink and B cup/cap, C track direction, giving the exact dual: a C-track m→...→v, real cup from w to v, cap from w to q∈S∪W (or another middle in height-three), O_q⊃O_m and last cap-edge cup rank≤min cup(O_q\O_m), gives the same vertex bound.

## 2. Independent short central K6 contradiction (seven actual occupancy requirements)

In the standard sorted 3×3 ideal type enumeration, consider actual outer W17 (rows 3,3,1), actual M4 (horizontal domino rows 2,0,0), occupied augmented source slots types 4,10,16 and sink slots6,8. This is seven actual presence/occupancy requirements. Actual M4 precludes isolated W4, hence augmented S4 is genuine S4 and equal type gives C S4→M4.

Source path W17→S16→S10→S4 uses ranks in successive strict differences with cup-coordinate intervals [1,1], [1,3], [3,3], respectively. At each turn preceding max≤following min, so every actual turn must be cap, giving cap3. Intermediate occupied augmented slots may be actual S or isolated W; both in the actual B pool.

Sink path W17→V8→V6 uses strict differences with cap-coordinate intervals [1,2],[2,2], so a real cup2. V6 may be actual sink or isolated W. O_6 strictly contains O_4 and difference cells exactly {(1,2),(1,3)}; min cap coordinate2. Last cup-edge cap rank2. Apply §1 with L=3,R=2,k=1: convex≥7, contradict K6. If an actual C M4→V6 exists, this is upper cap5 vs lower cup2; otherwise forced B V6→M4 gives upper cap4 vs lower cup3. All paths true, no abstract sign model realization assumed.

This direct geometric proof was extracted from actual independently replayed compact Qcore of δ4 adaptive case id17105, mask (68759,975,0,48,917504) in canonical residual list. The raw 8-clause core includes redundant explicit absent W4, implied by actual M4. The proof works for ANY actual central K6 h3 stock with these seven requirements regardless n or augmented deficit, and explains a compact cross-deficit occupancy obstruction. It neither claims that category mask itself is real nor that all δ4 classes eliminated.

## 3. Necessary finite screening

For each candidate middle t, any actual S predecessor and V successor are needed. Same-type endpoints, if occupied as true labels, must be chosen. For every potential s, if any shared outer start w, forced cap path length L to s, forced cup path length R to any sink/isolated q with O_q⊃O_t, and last cup-edge cap-domain max≤min cap(O_q\O_t) yield L+R+2≥7, then no actual C s→M_t is possible. Similarly for any potential v by dual theorem. This **forbids individual C edges into or out of M**, rather than merely one endpoint pair route. A candidate category survives only if every M has at least one potential predecessor and at least one successor not individually forbidden (this is a relaxation because simultaneous choices need not exist). The nested-path bank computes exact finite rank difference ranges and final-edge upper bounds, including skipping gaps where forced inequalities permit. No actual C partner identity assumed.

Any numerical necessary reduction is recorded separately after exact full run; the analytic theorem and concrete seven-condition contradiction are independent of all solver outputs.