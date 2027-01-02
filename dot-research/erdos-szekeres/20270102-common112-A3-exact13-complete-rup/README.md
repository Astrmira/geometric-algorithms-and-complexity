# Exact 13-point extremum in the common-(1,1,2) angular sector (A=a=b=3,K=5)

The geometric necessary CNF has 721 variables and 93,695 canonical clauses. Root independently generated the exact canonical DIMACS (SHA256 5e1aa7aca8ddf7a4109ec899f462c3fcd6ccd421fde91b0ffd7d273868668770), matched all original proof inputs, and verified the full original RUP stream using a separate native retained-clause checker: 196,922 accepted additions before contradiction. Root also independently verified the explicit actual 13-point lower stock. See separate scope proof.

For the portable compact proof, it suffices to run:
    g++ -O3 -std=c++17 checker.cpp -o checker
    python3 verify-core.py exact13-core.rup.zlib ./checker
    python3 lower.py

No external SAT solver or Z3 is needed for this compact replay. The compact independent checker accepts 60,977 selected canonical original rows and 157,558 RUP additions, reaching contradiction before the final explicit empty clause. Root independently decoded the binary, verified compressed/raw hashes, original selected-row indices, and that all 157,558 nonempty additions occur in order in its independently accepted full proof, with the explicit final empty clause. The full original trace is retained separately but not required in the compact artifact.

This is an exact restricted finite angular geometry result, not unrestricted ES(6) or general ES.
