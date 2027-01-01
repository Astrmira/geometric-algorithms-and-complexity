# External public result: Baek's laced-cup conjecture (not our theorem)

**Attribution:** OpenAI Codex and Cinna Davis, *Interweaving longest cups*, public proof posted in the solved-conjectures repository. The proof file is pinned at commit [a4578a34409ba354774e96a5c3514ac0d564b3f7](https://github.com/1337isnot1337/solved-conjectures/blob/a4578a34409ba354774e96a5c3514ac0d564b3f7/results/baek-laced-cups/PROOF.md) (2026-12-26). Original question: Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, [arXiv:2206.04260v2, Conjecture 5](https://arxiv.org/abs/2206.04260v2).

The public result claims a full solution of Conjecture 5 in the ordered two-color triple model with no four-cap and no n-cup. If there are at least binom(n−1,2)+k vertices, it produces k mutually interweaved longest cups with the specified lacing witnesses. It is an external public solution; do not count this as any of our own ES closures or as a weighted stretch theorem. Formal publication and priority are not adjudicated here.

## Potential relevance to our no-four-cap tight-DAG line

The proof encodes four endpoint ranks into a triangular integer-cell grid, using distinct coordinate formulas before the last start, between the boundary vertices, and after the first end. It then changes the point order by cell-coordinate sum while guaranteeing that every maximum-length admissible path transfers. An endpoint matching argument plus a local lattice-square exchange sorts both endpoint sets. This suggests testing whether the canonical weighted E/F potential and tight-path flow have a comparable piecewise rank-cell representation and exact uncrossing, rather than assuming a scalar budget-level cut.

This is a research lead only. The public proof concerns unweighted endpoint paths and does not establish our proposed weighted mincut≤2, general leading boundary width two, or the full Erdős–Szekeres conjecture. Our B5 lane is studying whether the coordinate-transfer mechanism can be adapted with actual heterogeneous fees.
