# Exact 5-regular proper 3CNF all-private-pair counterstructure

C4 pure logical structural boundary to private-group projection/majority/arrangement results. Pervasive actual cooccurring degree5 private pairs alone do NOT force tractable unary/2SAT residual: any proper 3CNF with max occurrence≤5 can be encoded into exact 5-regular proper 3CNF whose EVERY clause contains one private incidence-twin pair, yet eliminating all such pairs projects back the original arbitrary clauses plus free dummy variables. Neutral deficit fillers preserve projection while completing exact degree5, no duplicate/improper clauses. No new physical compiler/highgirth stock, no unsupported hardness/reduction claim for B2; purely logical method boundary.

## 1. Clause payload with degree5 private pair

Input proper 3CNF Φ on n original variables, m clauses, each clause three distinct variable IDs with literals a,b,c (sign arbitrary), each variable occurs in 1..5 clauses (discard unused variables). No exact regularity assumption on input. For each original clause introduce fresh two private variables u,v and one fresh dummy external bit d. Replace the clause by FIVE proper 3CNF clauses:
    (u ∨ v ∨ a),
    (u ∨ ¬v ∨ b),
    (¬u ∨ v ∨ c),
    (¬u ∨ ¬v ∨ d),
    (¬u ∨ ¬v ∨ ¬d).
When fixing private (u,v), exactly one sign-pattern of private literals all false:
- (0,0) requires external a true;
- (0,1) requires b true;
- (1,0) requires c true;
- (1,1) requires both d and ¬d, impossible.
All other clauses satisfied by some private literal. Thus existential projection on u,v is EXACTLY original clause a∨b∨c, for BOTH values of dummy d (no constraint on d). Actual backfill choose mode corresponding true original literal. Every clause proper (fresh pair distinct from external ID), all five distinct (first three different private sign patterns, last two same pattern opposite dummy sign); pair occurs together in all five, each degree5. Every original external variable occurrence count unchanged, because each original literal used exactly once in its payload. Fresh dummy degree2.

After all m gadgets: external variable set includes n original variables +m dummies, total external occurrences 5m (one per payload clause), each ≤5 (dummy2, originals ≤5). Sum deficits to exact5 equals 5(n+m)−5m=5n. Need exact degree completion without constraining these external bits.

## 2. Neutral deficit filling with n fresh degree5 pairs

List one slot for each missing external occurrence needed to reach degree5, total 5n. Arbitrarily group into n batches of exactly5 (each slot labeled external variable ID). For each batch add new private pair p,q and 5 proper width3 clauses, each has both p,q plus a literal of that slot's external ID. Use ONLY THREE private sign patterns (p∨q), (p∨¬q), (¬p∨q), completely omit fourth (¬p∨¬q). For repeated SAME external ID inside batch, assign distinct combinations of these 3 patterns and 2 external literal signs, six possible; at most5 repeated slots in any batch, so feasible. Different external IDs yield distinct clauses regardless signs. All clause variables distinct because private pair fresh and external IDs separate. Thus all five clauses within this filler proper and distinct, and clauses across different private pairs distinct automatically. p=q=1 satisfies at least one private literal in EVERY used pattern, so all filler clauses simultaneously satisfied for ANY external assignment. Projection tautology, explicit neutral witness. Each new private pair cooccurs all5, degree5; every deficit slot now filled exactly, no overshoot.

Final ext vars n+m, private pairs m payload+n neutral, private vars2(m+n). Total variable count **3(n+m)**; total clauses **5(n+m)**; every variable exact occurrence degree5; every clause contains exactly one designated private pair and one external variable; all proper distinct 3CNF. Ext variable sets of occurrences pairwise disjoint because no clause contains two external vars, each nonempty. No ext variable has same 5-clause occurrence set as a private pair: payload contains three distinct original external IDs plus dummy, filler cannot have all five slots same ext ID (each ext initially positive occurrence degree, so deficit at most4; dummy deficit3). Thus genuine maximal equal-occurrence twin classes are precisely designated private pairs of size2, no accidental triple. Mechanical private-pair hash acquisition would detect all of them. If original incidence graph connected, replacing each original clause by its payload pair connects its three originals/dummy via private pair, so connectedness preserved; neutral pairs attach only existing ext variables, also connected. Not a physical cubic/girth statement.

## 3. Exact projection and limitation

Given any external assignment, all payload pairs independently satisfiable iff original n-variable assignment satisfies every original clause (dummy bits arbitrary). All neutral pairs independently satisfiable via p=q=1. Conversely any satisfying encoded word projects to original satisfying assignment, because each payload fourth mode impossible and another mode requires its corresponding original literal. Thus entire exact projection after eliminating every private incidence twin group is original Φ AND free dummy bits. No further structural restriction imposed on original clauses. Can be arbitrary proper max-occurrence≤5 3CNF, including nonbijunctive residual clauses. This shows why root's measured sibling core private pairs forcing unary and tiny 2SAT components are special actual source patterns, not consequence of pervasive private pairs or exact occurrence degree5. It is not a lower bound on solvers or new NP hardness theorem (no complexity separation claimed), and no claim transferring to physical B2/highgirth compiler without separate verified reduction.

## 4. Pure fixed replay

`../replay/c4-synthetic-exact-five-regular-private-pair-gadget-neutral-deficit-filler-degree-and-global-projection-replay-20261228.js` two pure logical original formulas n4,m3 and n5,m4, proper max≤5 occurrences. Exact encoded counts vars21/27, clauses35/45, private twin pairs7/9, all variables degree5, all clauses distinct/proper, exact maximal occurrence twin groups. Independently verify each group's projection against its clause or tautology on all relevant external assignments (72+92=164 local checks). Verify entire existential private-pair projection for ALL original+dummy external assignments (128+512=640), matches original formula, neutral p=q=1 witness. No raw/native physical source generated.
