> **Status correction:** the final universal conjecture is false (see `counterexample.md`); the restricted forward/inverse equivalence remains valid.

# Inverse forest realization: exact equivalence to separated geometric normalization

The cap-budget prefix forest condition is exactly equivalent, at the level of unordered cost multisets, to realizability by a recursive slope-separated real geometric stock with the same D and cap bound B. The forward implication was proved in the forest theorem. Here is the converse, providing an explicit exact integer-coordinate normal form for every feasible forest histogram.

For B=0 the forest contains one H-only root, so at most one word, realizable as a singleton with E=0,F=D+t. Suppose B>=1 and assume the converse for budget B-1.

Use D distinguishable regular roots with budget B-1 and one main root with budget B. For each nonempty regular root indexed j=0,...,D-1, its words themselves form a D_inner=0 forest with budget B-1. Recursively realize its cost multiset as an inner stock, with valid inner labels. For each word in the main root containing V, write it uniquely H^(h-1) V followed by its suffix, with h>=1. For each nonempty common-h class the suffix words form a budget-(B-1), D_inner=0 prefix family, because removing a common prefix preserves prefix-freeness. Recursively realize that inner stock and designate the outer group index j=D+h-1. Finally there is at most one all-H word in the main root, by prefix-freeness. If such a terminal word has length h, it becomes a singleton group indexed j=D+h; no nonempty V-offshoot can occur later, since otherwise the all-H word would be its prefix.

Order the resulting nonempty groups by the index j, skipping missing indices. Join them by the low-cross, increasing-target slope operation. Its exact integer-coordinate realization was already supplied; induced ranks within each group remain unchanged. Across groups with indices i<j the actual ordinal group distance is at most j-i, so
[
U_{(i,p),(j,q)}\le j-i+u_q^{inner},\quad
C_{(i,p),(j,q)}=1+v_p^{inner}.
]
Every nonterminal inner stock has cap rank at most B-1, so the outer stock has cap rank at most B, even if no terminal all-H group was used.

In a regular group put h=0. In a V-offshoot group use its removed prefix length h. A point of inner cost t' has prescribed global cost t=t'+h. Assign
[
E_p=j+E_p^{inner},\qquad F_p=D+t_p-E_p.
]
Because the inner table has D_inner=0, t'=E_inner+F_inner. Therefore in a regular group F=F_inner+D-j>=F_inner+1; in a V-offshoot F=F_inner+1. Both cover all actual outgoing cap ranks (the increment is at most one). Incoming ranks are at most j+u_inner<=E. For a terminal all-H singleton set inner E=F=t'=0, j=D+h, yielding global t=h, E=j and F=0, valid since it is globally last.

Within a nonterminal group each full pair bound is inherited:
F_p+E_q=D+h+F_p^{inner}+E_q^{inner}>=D+H_inner-1. Across groups the expression becomes
[
F_p+E_q=D+j-i+h_p+F_p^{inner}+E_q^{inner}
\ge D+j-i+v_p^{inner}+u_q^{inner}\ge D+H_{pq}-1.
]
Thus every global pair inequality holds, all prescribed original costs match exactly, and the stock is actual GP with the stated cap bound. Empty root groups need not be realized and only lower the number of cross edges available. This completes the induction.

Consequently the general prefix-forest conjecture can equivalently be phrased as a geometric normal-form conjecture: every actual legal D stock admits some recursive slope-separated stock with the same cost multiset, same D, and no increase in cap bound. No claim is made about retaining its point order, labels, or order type, nor that the original stock partitions spatially into such groups. The stronger geometric D0-substock decomposition is false as previously documented; this is a genuine change of geometry.

## Controls
The native inverse replay uses exact greedy code assignment and recursive integer scale-and-shear joins to build 1,216 actual stocks: 496 cost spectra sampled from real legal no-four-cap stocks, and 720 abstract prefix-forest spectra with budgets B=1,...,4 and D=0,...,5. It verifies every original length is realized once, the resulting individual and full pair legality, actual cap bound, and 2,425,607 nonzero GP triples plus 183,509 pair checks. Maximum stock size 80, largest coordinates 102 digits. The proof is independent of these controls.
