# Optional second independent outer certificate for the 39-inner-point upper bound

The compact K=6 two-three-edge gate proof independently rejects 632 base geometric conflict cores and verifies by geometric symmetry their full 1,512-clause closure. Its exact deterministic hitting-set recursion excludes 40 occupied labels, i.e. at most 14 holes. This addendum does not change that theorem or its proof.

An independent Boolean sequential-counter encoding of the same 1,512 valid core clauses has 3,104 input clauses and 864 variables. Each omission x_i implies the first threshold on the running count; previous thresholds propagate forward, and omission plus previous threshold k−1 imply the current threshold k. The final threshold 15 is forbidden. Thus a true assignment with at most 14 holes satisfies the counter (using its exact running counts). Every satisfying count assignment for ≥15 omissions contradicts that final forbidden threshold.

The original solver generated a proof of UNSAT, and the independent C++ watched-literal checker in rupcheck.cpp validated every added clause by reverse unit propagation:
- raw proof bytes 76,090,939;
- raw proof SHA-256 447be3eaff36bb4bdf2317fa596674b0cbc6564dab315a9ea30f537bc0de549e;
- 1,459,563 records = 740,878 RUP additions + 718,685 deletions;
- zero RAT additions;
- empty clause reached, verified exit zero.
The zlib/base64 stream is 20,409,088 bytes. Since the compact independent recursion already proves the same exclusion, the raw stream need not be duplicated in the repository; the independently verified original stream is not duplicated in this compact addendum; the generator below can reproduce a valid stream. The generator reconstructs the reference exact input from the full core list, using the reference solver version (different solver versions may produce different valid proof bytes). The checker reconstructs the original input and validates the frozen raw SHA, then every RUP step. It requires only Python standard library and a C++17 compiler.

Replay the frozen stream alongside the final main proof's full-cores.json:

    python replay.py /path/to/full-cores.json /path/to/es_gate40_rup.b64

The compact primary proof and this RUP replay are genuinely independent outer exact search methods. Local geometric core validity remains the separately replayed propagator; the outer SAT proof does not assume geometry itself.

