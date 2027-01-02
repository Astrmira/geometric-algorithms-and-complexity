# Complete independently checked compact proof core

Companion to es-common112-A3-exact13-complete-rup-manifest.json (complete trace theorem and source). This additional certificate avoids any dependence on the proof producer for verification.

The original complete textual trace was checked by retaining all clauses and independently verifying each used RUP addition. During a second forward scan of that same accepted trace, record the actual unit propagation reason clauses used for each accepted addition, including the prior causes of permanent unit assignments. At the final conflict, trace these dependencies recursively backwards and retain only the referenced input clauses and derived additions. The resulting core retains 60,977 input clauses and 157,558 derived clauses (all in their original order), plus an explicit final empty clause.

The traced input records were mapped to the 1-based row indices of the canonical 93,695-clause DIMACS CNF by exact normalized integer-literal equality. Store only those strictly increasing row indices as positive differences, followed by each derived clause's literal list. Binary format: ASCII magic ES112RUP1 (9 bytes), then nonnegative little-endian 7-bit varints N=721, original row count 93695, selected row count 60977, derived count 157559. Next are the positive differences of sorted selected 1-based row indices, then for each addition its length varint and encoded literals, where positive literal v is 2*v and negative literal -v is 2*v+1. The final clause has length 0. Compress using zlib. No deletions or extra axioms are present.

verify-core.py regenerates the complete original necessary geometric CNF (including its known DIMACS SHA), validates every index, decodes the additions, reconstructs the selected original clauses and invokes the independent pure-RUP checker. It has no dependency on Z3, on the original trace, on the dependency extractor, or on the producer's learned clauses beyond the literal lists that it independently checks. The sorted selected input order differs from original log order, but the second native verification explicitly replayed that canonical-row reconstruction and passed.

Exact native result:

    VERIFIED_RUP INPUT 60977 ADDITIONS 157558 DELETIONS_IGNORED 0 BASE 88 STORED 218528 SATISFIED 0

The checker stops upon permanent unit contradiction before needing the explicit final empty clause; no unchecked candidate is used. This is an independently verified compact refutation of an actual necessary subset of the full geometric CNF, and therefore a second independent certificate of the same finite geometric theorem. No general common-(1,1,d) or unrestricted ES statement is implied.

Reproduce:
    g++ -O3 -std=c++17 checker.cpp -o checker
    python3 verify-core.py exact13-core.rup.zlib ./checker
    python3 lower.py

The complete original trace and raw extracted trace remain preserved in the persistent archive, along with the original producer and extractor. The compressed core is 2,987,429 bytes; the decoded compact indexed binary is 5,004,243 bytes. All hashes are in the manifest.
