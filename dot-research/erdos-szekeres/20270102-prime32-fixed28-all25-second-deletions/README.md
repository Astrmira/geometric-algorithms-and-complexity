# Exact capacity two for all 25 second deletions after fixed original label 28

Starting with the first genuine prime32, six-hull, opposite-gate, no-seven stock, fixed original label 28 is deleted, then one of the other 25 interior labels is deleted. Each of these surviving 30-label order types admits exactly two added inner labels as its maximum, in all real coordinate realizations with the prescribed hull/gate (even abstract necessary GP sign systems). Actual lower witness is the original stock restored. Not any arbitrary 30-point stock or all 325 double deletions, nor unrestricted ES(7).

The 22 parameterized cases are proved by a single selector formula and a two-color obstruction, original hash c67c7bb3a2573e4fe0afb63554de4bc0acbfdb1db5883244e50e5369072722b1; root independently rebuilt formula and all 22 exact restoration controls, 72,496 selected original rows and 83,130 deletion-free pure RUP additions accepted. Remaining three choices 23/26/31: independent root exact original formula+inherited rows and ordered-hint checks on 43,100 / 3,273 / 2,651 RUP additions respectively, no SAT solver used. Total 25 choices, no missing case.

Dependency: the prior [all26 compact original-row proof](../20270102-prime32-all26-joint-insertion-compact/README.md). Reassemble its evidence.tar.gz parts and extract it into a directory named all26 adjacent to param22 and rare3. Required dependencies are all26/original (original manifest, joint.py, stock.json) and all26/compact (exact compact manifest and per-case metadata). The source manifests bind original proof provenance. Only default dependency paths in param.py and verify.py have been adapted for portability (see portable-adaptation.json); mathematical compiler/proof bytes otherwise unchanged. From each package directory run:

    cd param22
    ES_JOINT_DEP=../all26/original python check.py
    cd ../rare3
    ES_JOINT_DEP=../all26/original ES_COMPACT_DEP=../all26/compact ES_PARAM_DEP=../param22 python verify.py

The root replay logs are included. No solver required; the 22-case compact checker may take several minutes. A separate ordered-hint variant is not needed for this exact proof.
