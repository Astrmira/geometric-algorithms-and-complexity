# Complete independent finite certificate for the mixed rank/polygon gain bound

The associated mathematical short-boundary reduction shows that every genuine mixed pair gain >=2 would produce one of precisely 18 finite necessary Boolean cases: actual inherited boundary size n in 4..12 and orientation 0 (first crossed pair rank-critical) or 1 (second crossed pair rank-critical). The model is a conservative abstract superset; no assertion that a signotope table can be realized by points is used. The boundary cardinality and each role/sector/turn restriction are proved in the accompanying mathematical packet. Exhausting this complete necessary superset is sufficient.

All eighteen cases have now been independently discharged by deterministic CNFs, Glucose4 proof generation (PySAT 1.9.dev28) and a separate monotone RUP checker written in C++17. This is a complete finite proof of the mixed two-pair gain-at-most-one theorem for the scope of that reduction, independent of the earlier Z3 SAT observations. Every raw proof addition was either a RUP step or ignored deletion; no non-RUP/RAT claim was accepted. The checker derives unit conflicts on the entire current CNF including previously verified additions. Ignoring all deletions is sound for RUP because a unit contradiction under assumptions cannot cease to hold when more clauses are retained.

The canonical CNF generator first forms a pure Boolean formula using the exact model constraints. It parses only declare-const Bool, zero-argument define-fun Bool, and assert forms. Each declared variable gets a deterministic fresh integer literal. Named Boolean definitions alias their expression's gate literal. For each deterministic canonicalized AND/OR gate it emits the complete Tseitin biconditional clauses; NOT is literal negation, implication is OR of negated antecedent and consequent. The special constant-one variable is constrained true by its unit clause. Constant and complementary-literal simplifications are exact identities. Top-level conjunctions are split and direct disjunctions emitted as clauses, again preserving equivalence. No arbitrary model restriction is introduced by the CNF conversion. Clause order and gate-variable IDs are deterministic and checked by per-case SHA-256 of the complete DIMACS bytes.

The raw Glucose proofs were independently checked against those exact CNFs. On unit contradiction, the checker traces the actual unit-propagation reason clauses backwards, extracts a dependency subproof, and retains the zero-based indices of the original canonical CNF rows that suffice for it. Each extracted core is a complete monotone RUP certificate by itself. It was replayed a second time from only the indexed original clauses and its stored additions, reaching a verified contradiction again. Sizes 4..7 have a further independent Python watched-literal replay of these cores. The separate verifier can replay all stored cores without importing or running any SAT solver. It checks complete canonical CNF hashes, the compressed core hashes, exact selected canonical rows, and all proof additions. An optional independent Python watcher replay for every core is also supplied.

Core format: gzip-compressed ASCII. First line PASS with original verifier statistics; second line CORE followed by zero-based original CNF row indices; remaining lines are DRUP clauses terminated by zero, culminating in the empty clause '0'. The header is not trusted as proof; the verifier reconstructs and checks all rows. No large raw solver proof is needed for rechecking, though its original exact hash and compressed hash are recorded, and the generator can recreate it on demand. All retained compact cores total 1,004,050 compressed bytes; 400,810 total canonical CNF clauses across the eighteen cases and 56,351 core proof additions.

Linux replay (the memfd files avoid disk copies; no solver is needed for the first replay):

    g++ -O3 -std=c++17 checker.cpp -o checker
    python verify.py .

To independently regenerate the Glucose4 proofs and extracted cores, install python-sat==1.9.dev28 in a Python environment, set RUP_CHECKER to the compiled checker path if not ./checker, and run:

    mkdir -p regenerated
    python generator.py regenerated

Native-summary.json records every exact model orientation, size, variable/row count, source CNF hash, raw proof hash, original and core RUP statuses and stored compressed core hash. The transcript also records the earlier optional Python small-core rechecks. Elapsed timings are not part of equality checks.

Together with the independent polygon/polygon finite certificate (which must itself be completed and verified), this theorem and the elementary rank/rank additive bound give the all-kind one-unit H reassignment bound on ordered source/terminal antichains. The separate Monge inversion sorting/source-offset theorem then applies; no universal six-point geometric cut is claimed merely from these finite proofs.
