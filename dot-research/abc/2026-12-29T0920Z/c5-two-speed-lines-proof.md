# C5: collinear two-velocity block motions and an exact near-sharp translation-pair obstruction

Scope: ordinary finite Euclidean ball geometry. This extends the single-point line motion primitive to simultaneous multiple-site motions. It is used here to examine the remaining stronger six-omission question for eight translation pairs. The sixteen-site example below has exactly six maximal safe omissions (hitting number 10), not five and not twelve hits. A later companion sharp witness establishes that the general eight-translation-pair maximum is eleven. The present note is a separate exact line-search obstruction around a different stock of value ten.

## 1. Event degrees for simultaneous collinear motions

Let the physical sites depend on a real parameter by
\[
 p_i(t)=p_i+t\lambda_i v
\]
where \(v\ne0\) is fixed and the scalar velocities \(\lambda_i\) may vary by site. Assume augmented affine rank four on the parameter intervals of interest. Write \(\lambda=(\lambda_i)\) on any selected row subset.

**Degree theorem.** The four-row affine determinant of any such motion has degree at most one in t. The five-row paraboloid determinant has degree at most three. If the selected \(\lambda_i\) take at most two distinct values, the five-row determinant has degree at most two. If all velocity values on a determinant are equal, it is constant by common spatial translation.

Proof. Each of the three affine spatial columns has variable part \(t v_j\lambda\). Two columns simultaneously using their variable parts give proportional columns, so only one linear affine-column term can contribute to a determinant. The height column is
\[
 (\|p_i\|^2)_i+2t(\lambda_i p_i\cdot v)_i+t^2\|v\|^2(\lambda_i^2)_i .
\]
Together with the one possible affine-column linear term this gives at most degree three. If \(\lambda_i\in\{\alpha,\beta\}\), then \(\lambda_i^2=(\alpha+\beta)\lambda_i-\alpha\beta\). The degree-three contribution uses both an affine derivative column proportional to \(\lambda\) and the quadratic height column proportional to \((\lambda_i^2)_i\); these are linearly dependent with the first homogeneous constant column, so the contribution vanishes. This proves the stronger degree-two theorem. The special case \(\lambda_i\in\{0,1\}\) translates any selected block of sites together along a line while others remain fixed. The case \(\lambda_i\in\{1,-1\}\) shifts two complementary groups in opposite directions, including varying the common translation vector in paired stocks.

The degree-three bound for three or more speeds is sharp: take five starting sites
\[
 (0,0,0),(1,0,0),(3,0,0),(0,1,0),(0,0,1)
\]
with velocities \(0,1,2,0,0\) along \(v=(1,0,0)\). The lifted determinant is
\[
 (1+t)(3+2t)^2-(3+2t)(1+t)^2
 =(1+t)(3+2t)(2+t)=6+13t+9t^2+2t^3.
\]
Hence a degree-two claim without its two-speed hypothesis would be false.

For a two-speed motion, the complete affine-circuit trace criterion from the companion work applies exactly as in the single-point line theorem. A five-set of rank four has its circuit weights given by signed four-row cofactors, and its norm residue is the five-row determinant. All their signs are constant on every open interval cut out by the finitely many distinct real linear and quadratic determinant roots. Every strict event-point trace persists into the neighboring intervals, so event points cannot lower the number of safe omission subsets of any specified size below the open-interval minimum. Isolated coincidences are excluded for distinct-site assertions. If augmented rank drops at isolated events they need not be enumerated as rank-four circuits there, since the continuity argument still applies. In our concrete lines there is full affine rank on the open intervals: at least one nonzero affine determinant polynomial exists at the reference stock and its zeros are included as events.

Thus the two-speed joint motion has an exact finite complete line catalogue, with roots of algebraic degree at most two. The possible event total is bounded by the number of mixed-speed four-sets plus twice the number of mixed-speed five-sets. Exact dyadic root isolation and incremental forbidden-triple/omission counts work without a general-position hypothesis, including zero residues and lower-support circuits.

For direct coefficient construction using the cofactor expansion, write the i-th cofactor as \(w_i(t)=u_i+t v_i'\) (its velocity polynomial, not the physical direction v). Write squared norm \(h_i(t)=h_{i0}+t h_{i1}+t^2 h_{i2}\). The residue expansion is
\[
 R(t)=\sum_i[u_i h_{i0}+t(v_i'h_{i0}+u_i h_{i1})
 +t^2(v_i'h_{i1}+u_i h_{i2})+t^3 v_i'h_{i2}].
\]
The cubic coefficient cancels exactly under the two-speed hypothesis, as the determinant proof shows. The constructor explicitly checks this zero integer coefficient for every included five-set, not merely omitting cubic terms heuristically.

## 2. Exact eight-pair near-sharp control

The companion translated-pair theorem proves that every sixteen distinct sites of the form \(b_i\pm a\), \(i=0,\ldots,7\), admit five safe omissions, using an ordered high-six/low-two split and the v5 six-site bound. Whether six always exist is not determined by that theorem alone. The later separate sharp example answers it negatively; the control here documents a genuine method barrier rather than an unresolved lower target.

Consider these integer base sites (zero-based order):
\[
\begin{split}
 &(6016,-466,-2748),\quad(-6402,17356,1974),\\
 &(-4623,-18702,8140),\quad(12923,4552,4159),\\
 &(4926,11863,-14644),\quad(1309,10654,1962),\\
 &(32458,-7501,29211),\quad(3759,3211,2553).
\end{split}
\]
Take \(a=(0,0,10000)\), and list the eight upper points \(b_i+a\) before the eight lower points \(b_i-a\). Every physical point is distinct.

The complete affine-circuit test on the actual integer geometry gives 157 strict exact triple traces, 217 safe five-sets and **exactly one safe six-set**, namely mask 40032 (bit zero first). An independent homogeneous determinant calculation verifies all 4368 rank-four five-subset relations (17472 affine coordinate equalities); all have nonzero norm residues, while some have zero entries due to parallelogram subcircuits. Any safe set of seven or more would contain at least seven distinct safe six-subsets, contradicting uniqueness. Thus the actual hitting number equals \(16-6=10\). In particular this is not the desired sharp counterexample to universal six omissions.

The unique safe six consists of upper base labels 5,6 and lower labels 2,3,4,7. In increasing axial order its assigned-layer pattern, with nonomitted fibers marked by underscore, is \(L\_U\_LLLU\). The upper omitted label 5 has height 1962, less than lower omitted heights as large as 8140. Therefore this unique actual safe six does **not** satisfy the ordered-cut condition of the companion theorem. No ordered upper/lower cut can give six safe omissions for this stock, since any such output would be the unique six-set and violate the cut hypothesis. In fact there is an axial cut where the same unique omission set has eligible mixed sites exceeding two, so the stronger sufficient argument based solely on forbidding simultaneous near-mates is not a proof of its safety either. The actual coupled ball geometry supplies additional exclusions. This is a concrete failure of the ordered method to attain the six-set size, not evidence against the underlying six-omission property.

## 3. All-line joint motion controls of this exact stock

From this same starting stock, exhaust the following specified **entire real lines** of two-speed motions; ranks, residues and quadratic roots are exact:
1. Translate one base point together with its two physical mates along one Cartesian axis. There are \(8\cdot3=24\) such full lines.
2. Translate any two base points together in the same direction, i.e. their four physical mates, along one Cartesian axis. There are \(\binom82\cdot3=84\) full lines.
3. Vary one Cartesian coordinate of the translation vector a. Upper sites move with velocity \(+1\), lower sites with velocity \(-1\), along that coordinate direction. There are three full lines.

These motions preserve the repeated-translation structure, unlike changing a single physical mate in isolation. Isolated parameters at which physical sites coincide do not create exceptions to the distinct-site claims.

The exact event counts and results are:
| Motion family | Lines | Distinct real determinant events, summed over lines | Total open intervals attaining the minimum | Minimum number of safe six-sets on every line |
|---|---:|---:|---:|---:|
| One base point | 24 | 82,430 | 1106 | 1 |
| Two base points | 84 | 460,420 | 3197 | 1 |
| Translation vector coordinate | 3 | 19,117 | 89 | 1 |

Thus all 111 specified joint-motion lines, totaling 561,967 exact algebraic-event roots counted separately by line, retain at least one safe six at every real distinct-site parameter. Each line has a certified rational sample attaining one. This shows a strict line-search obstruction to removing the unique safe six using these moves; it does not imply an unrestricted minimum over all 24-dimensional base configurations or all joint velocity directions.

Additional experimental controls were attempted (not used for the theorem): a random 180-step exact two-speed line plateau walk from this translated control did not eliminate its final safe six. A subsequent annealed multi-point perturbation reached a different integer translation stock with no safe six (documented in the companion sharp witness). Thus the present line obstruction is not global, even within translated stocks. Multicluster/unrestricted geometric searches have not found an H(16,3)=12 witness. These negative searches are only search-method observations, not impossibility results. The rigorous result is the specified finite set of complete real line censuses and the exact reference stock.

## Replay

Run \`node construct.js > regenerated.json\` to generate the 111 line controls. The generator extends the prior circuit line engine to two-valued per-site speeds, checks cancellation of every residue's cubic term and uses exact rational/quadratic root keys and dyadic intervals. It records minima, complete event counts, each minimum interval count, and one explicit rational minimum witness per line. For audit, run \`node audit.js certificate.json\`. The independent auditor derives affine coefficient slopes by summing the homogeneous determinant's row-replacement terms and checks them at t=2, reconstructs lifted determinant quadratic coefficients at 0,±1 and verifies at 2, builds exact root isolations by integer binary square roots, then scans events **in reverse** using rational-mediant interval witnesses. It verifies the root count, attained minimum, number of minimizing intervals and exact listed minimum-witness triple and safe-six masks by a direct full circuit replay. A separate direct homogeneous determinant bank verifies the starting stock's unique actual safe six and its failure of the ordered condition. The continuum validity rests on constant complete circuit signs on each isolated interval and event continuity.
