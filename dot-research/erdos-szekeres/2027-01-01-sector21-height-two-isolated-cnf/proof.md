# Isolated C-height-two branch of the central sector21 CNF

This is a solver-discovery branch, no UNSAT result claimed. Imports the base necessary model and exact rank-capacity cuts.

For each increasing x triple i<j<k, C-height≤2 is equivalent to forbidding both edges i→j and j→k negative. The clause Y_ij∨Y_jk is exactly that condition. Introduce Z_i iff all incident edges are B (the existing y comparisons). Its equivalence clauses enforce Z_i⇒each incident Y, and their full conjunction⇒Z_i. Thus Z_i marks a C-isolated label. If n=21,K=6,a=b=3 and C-height≤2, the exact proved nonisolated upper F=20 forces at least one isolated label. Add disjunction of Z only for n>20 in this fixed target's formula. Every actual counterexample in this branch therefore satisfies the added constraints. The complementary h≥3 branch is not addressed.

With base rank cuts: exact 45510 variables, 491298 clauses, full DIMACS SHA256 e94de110bdb67d9886a8b4d75a42fcb10da0e6f731ca96d20f872901dcdc80e7. Added 1330 height_two clauses, 441 isolated-equivalence clauses and 1 must_isolated clause. Native CaDiCaL3.0 proof-producing solve in progress.
