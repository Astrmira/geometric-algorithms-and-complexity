# Independent root replay and scope review

All three finite obstructions were checked against the actual disk-embedded signed matching-pair model. Reviewed the all-size proof's strong induction (contiguous K222 physical core, long-strip uncrossed separator), the interblock minimum-route argument, and the inheritance of local restricted route tests by W0 positive assignments. The positive W0 bank was independently replayed previously in T5675 (7,672 positive of 8,009 candidates, 777 rotations, no unknown).

Replayed the frozen source independently using `node -e "$(cat b5-degree-five-all-size-physical-feasibility-three-obstruction-theorem-anchor-replay.js)" n` for n=5,...,10. Concatenated six stdout files in increasing n; `cmp` against the frozen native JSONL returned exit code 0.

Total: 3,617,754 complete passing anchor leaves, 321,998 proper W0 short-block tests, 488,330 allowed local bit retests, zero bad/empty. Earlier four-root local control is separate.

The result is an all-size physical feasibility iff at maximum degree <=5, arbitrary finite paid budget. The proof is finite-certificate-assisted; not a bound for minimum price, unrestricted degree, or a claim that every physically valid stock admits the same generic split.