# Output-sensitive reachable support for actual modular projection scope acquisition

NAV, frozen 2026-12-28. Concise continuation of the actual minimum-scope residue-set DP. The new bound depends on the full reachable support, rather than on the entire ambient modulus/group size, and allows coupled actual readouts. Standard finite sumset operations; no new raw experiment or general small-support claim.

## 1. Coupled actual readouts and measured support

Combine any explicit set of verified actual rational affine readout conditions, clearing denominators separately and reducing at chosen measured moduli. Their integer affine coefficient residues give an actual vector-valued affine form
\[
L(x)=C+\sum_{i=1}^k b_i x_i
\]
in a finite abelian group \(G\) (for example a direct product of the selected cyclic residue groups). The true designated targets must have \(L(x)\) in the explicitly verified permitted residue subset \(J_0\), e.g. the product of each exact two-value target residue set, or a separately verified stronger joint allowed table. Its membership test must have the specified exact complexity. We do not assume that an arbitrary huge joint table can be enumerated. Coordinates, constants, moduli and coefficient encoding are actual and fixed. Group operations and comparisons are polynomial in their explicit bit encoding for these product groups.

The previous scalar DP applies verbatim in this additive group: omitted coefficient update \(S\cup(S+b_i)\); fixed residue update, and target intersection test. A naive state bound in terms of \(|G|\) may be unacceptable.

Instead mechanically compute the actual FULL reachable support of the coefficient sum
\[
T=\sum_{i=1}^k \{0,b_i\}\subseteq G,\qquad R=|T|.
\]
Initialize \(T_0=\{0\}\) and iteratively form \(T_i=T_{i-1}\cup(T_{i-1}+b_i)\) by exact set union/deduplication. The sets form a nested sequence because selecting each next bit zero preserves all existing sums. Their cardinalities are therefore at most \(R\). A preset cap can be checked by stopping once the current support exceeds it. If the cap is met, full support acquisition takes \(O(kR)\) group operations plus polynomial indexing/sorting overhead. This is output-sensitive and does not enumerate the ambient group. A failed cap is UNKNOWN for this route, not a target infeasibility claim.

For any subset of coefficient indices, every reachable partial sum belongs to \(T\), since its chosen pattern extends to all coefficients by setting the others zero. Thus every intermediate omitted reachable set in the previous DP is a subset of \(T\). Every currently fixed sum less the constant \(C\) is an element of \(T\). Likewise every prerequisite reachable set less \(C\) in the two-set FD DP is a subset of \(T\).

Consequently the exact minimum projected forbidden-scope DP uses at most \(R\,2^R\) states per layer instead of \(|G|2^{|G|}\): index the fixed sum by \(r-C\in T\), and the omitted set by a bitset on \(T\). The actual transitions remain omit, fix0, fix1 and the final test \((r+S)\cap J_0=\varnothing\). Store minimum number of fixed coordinates/backpointer as before. Every shift used in an actual reachable transition stays in \(T\): the new coefficient had not previously been processed, so the augmented partial sum is an actual sum of distinct processed choices and extends to the full support. No fictitious shift outside the full support is inserted.

For the exact prerequisite FD DP (fix proposed dependent bit \(j\)), both \(R_A-C\) and \(S_U\) lie in \(T\) (or in the smaller full support omitting \(j\)). Thus at most \(4^R\) states per layer. The final exact criterion is the same as before:
\[
R_A\cap(J_0-S_U)\cap(J_0-S_U-b_j)=\varnothing.
\]
It can be tested without enumerating \(J_0\) or \(G\) by scanning actual \(r\in R_A\), \(s\in S_U\) and the given exact membership test for \(J_0\). For each \(r\), find whether \(r+s\in J_0\) for some omitted residue and whether \(r+b_j+s'\in J_0\) for some omitted residue; reject that prerequisite set if both exist. This is exactly the two actual candidate pass condition. All earlier DP optimality and reconstruction proofs retain their hypotheses.

The state-transition counts become \(O(kR2^R)\) and \(O(k4^R)\) respectively, with polynomial work in \(R\) and the exact group/target encoding per transition or final check. Therefore both are polynomial for measured \(R=O(\log N)\) even if the ambient moduli or product group are exponentially large in \(R\). Weighted nonnegative scope costs can replace unit cardinality costs with the same DP state structure, if actual costs are supplied and the desired optimization is explicitly defined. There is no general guarantee of such a small attainable support.

## 2. Strict support versus ambient group, and actual coupled projection example

The full generated subgroup can be huge while the actual full reachable set is small: one exceptional coefficient \(1\) modulo an arbitrary huge even modulus \(m>4\), together with arbitrarily many coefficients \(m/2\) and zeros, generates all of \(\mathbb Z_m\). Yet if at least one \(m/2\) coefficient occurs, its exact Boolean reachable sumset is just \(\{0,m/2,1,1+m/2\}\), cardinality 4. The individual exceptional bit can be selected only once, not an arbitrary number of times; this is the difference from subgroup/gcd compression. The output-sensitive bound sees four residues, not the full cyclic order. This is a strict mathematical encoding control, not a new actual positive physical source.

Multiple actual readouts can also jointly exclude a pattern missed by their separate projections. For example take independent actual bits \(x,z\) with positive logical readouts \(y_1=x+z\), \(y_2=1-x+z\), each required Boolean. They are realized using a common forcedzero \(f\), actual complement \((x,\bar x,f)\), and two positive sum/complement row pairs \((x,z,\bar y_1),(y_1,\bar y_1,f)\), \((\bar x,z,\bar y_2),(y_2,\bar y_2,f)\). At \(f=0\) the formulas hold exactly; the force sector can be the previously verified three positive rows. The basis bits are real independent and all fresh sum/complement labels solved by their two unit pivots. For the individual readouts, the partial pattern \(z=1\) has a completing \(x\) (0 for the first, 1 for the second), so no separately sound unary projected certificate of that pattern exists. But jointly modulo 3, \(z=1\) gives actual reachable pairs \((1,2)\) or \((2,1)\), neither in the product \(\{0,1\}^2\). The coupled reachable-set certificate excludes it. This is a strict joint-vs-separate readout example; other rational polynomial or original truth solvers also see that pin, and no global separation from them is claimed.

The same output-sensitive argument works for exact finite reachable sums in the infinite group \(\mathbb Z\), or integer vector sums, if a small full attainable set is actually acquired. Use the exact allowed integer target set then. For a single exact integer affine readout this makes the partial-pattern test and uniform FD complete for that readout's actual discrete truth, rather than only its residue relaxation. Without such a measured small support (in particular many independent nonzero integer coefficients can yield large reachable sets) no efficient exact subset-sum algorithm is implied.

All actual proof-load transfers, mixed closure and seed-list bounds retain their previous separate hypotheses. No universal small support, modulus, target menu or NP inclusion.
