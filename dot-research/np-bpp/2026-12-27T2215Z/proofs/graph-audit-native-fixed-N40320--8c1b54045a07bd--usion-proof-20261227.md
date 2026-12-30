# Exact local rational exposed-boundary rigidity and measured witness-load limitation

**Actual finite result, independent of NAV's local GF(2) chart enumeration.** The 48 recirculation blocks were previously acquired blindly from the fixed N40320 raw row topology (no source labels). Each has 576 owned physical rows, 600 materials including 72 z labels and 72 exposed b_D labels. All other 456 labels are private for this projection. The original paired twin subregion of each block has an already exhaustive actual z activation menu. We now prove directly with real linear row identities and integer exposed boundary that a completely exact block cannot have any nonzero activation.

## 1. Local rational projection ranks

Fix the 72 z coordinates and consider homogeneous variations of the other labels. On each actual block, eliminate the 456 private coordinates first from the 576 original physical row equations over the rationals, then rank the remaining equations on its 72 b_D coordinates. In all48 blocks the private elimination rank is450, projected rank72, hence the exposed homogeneous projection has dimension zero. This is checked by exact rational echelon elimination and construction/testing of projected kernel coordinates. There is no free exposed direction when z is fixed.

For z=0 uniformly, an explicit feasible real local word is: every original twin material 1/2; both b_C,b_D 1/2; H cubic materials 1/4; nonterminal H-cycle vertices 1/4; J cubic materials 3/8. Check every one of the 27648 actual owned rows across all48 blocks sums exactly one. Therefore with z=0 all 72 b_D are exactly 1/2 in every real exact local solution, incompatible with binary boundary. This does not say the internal real solution is unique or that fractional assignments violate count equations.

Replay graph_nav40320_recirculation_real_projection.py (SHA256 9710a38e75cf13f4510d601f0d325348ffcf8c18c193df5ff52a1fa00375be59), result graph_nav40320_recirculation_real_projection_result.json (SHA256 e8153fb3bb9d54e6e1403ee9977d3e1d953d9703be8857daced3091cdd2b8a13). Actual inputs raw rows and the previously verified recirculation block map.

## 2. Direct physical rational witness identities

Rerun the same fixed exact elimination with rational physical row provenance, without trying alternative pivots to reduce loads. For every exposed material d=b_D of each block, back-substitute the projected echelon rows to isolate d. This yields rational weights w_{d,r} on the actual 576 owned rows such that

sum_r w_{d,r} A_r = e_d + sum_z q_{d,z} e_z.

Independently reconstruct and verify every physical coefficient of each witness: exactly one non-z coordinate d with coefficient one, all other internal/exposed coordinates zero, and only the reported z coefficients remaining. The row weights sum to 1/2 and the z coefficients also sum to 1/2; the former follows from the checked z=0 half-boundary word, the latter is also independently verified by direct coefficient arithmetic. Therefore for arbitrary physical bits with actual integer row residual r_r=(A x)_r-1,

b_D(d) = beta_d(a) + sum_r w_{d,r} r_r,

where a_z=1-z and beta_d(a)=sum_z q_{d,z} a_z.

For every actual clean first-twin menu activation a of each block, compute beta exactly and its distance to the Boolean boundary cube, measured in L1:

delta(a)=sum_d min(|beta_d(a)|, |beta_d(a)-1|).

All 132 local menu masks inspected, 48 inactive masks have beta=0; every one of the nonzero 84 masks has strictly positive delta. Thus no nonzero activation mask of a completely exact block can be extended to integer exposed b_D, even allowing all other recirculation materials real. This independently establishes that every all-exact block must choose a=0, z=1 and b_D=0, using rational equations plus actual menu completeness, and without NAV's separate 768-state final parity-chart exclusion. This conclusion is valid for true exact first-twin menu and exact remaining block rows; arbitrary dirty z patterns are not silently assumed to belong to an exact menu.

## 3. Measured quantitative load, and its honest limitation

For a block define the measured rational load

C = max_r sum_d |w_{d,r}|.

Since b_D is binary, the direct witness identities imply for any actual a (whether or not a clean menu)

delta(a) <= sum_d |b_D(d)-beta_d(a)| <= C * L1_block.

For all-active a=1, beta=.5 on every coordinate and delta=36, so L1_block>=36/C. For the actual exact menu masks record delta(a)/C and the minimum ratio per active label over nonzero masks. This is a completely rigorous real row-weight certificate, not a spectral approximation, but the measured quantitative values are weak.

All48 blocks completed the fixed witness calculation. There are 3456 direct exposed-coordinate identities, total 1,471,992 nonzero rational row coefficients. Measured C ranges from about 83.4465 to 7892.8432. Uniform all-active lower 36/C ranges from about .0045611 to .4314141, always less than one. The minimum nonzero clean-menu charge per active bit across all48 is about 6.33485285e-5; every such charge is positive. Exact rational values, per-block load, complete per-menu distance/charge data, and support/bit-size statistics are retained in the result. These load values do not improve the elementary integer dirty-block charge and should not be presented as a substantial physical gap.

More precisely, for arbitrary physical words, the independent clean activation exclusion implies A<=72 Q_block where Q_block counts non-one rows in all 48 disjoint owned blocks. If a block has any activation at all, it must have at least one non-one physical row, and there are at most72 activation bits in it. For a legal global word Q_block<=3D/2, hence A<=108D. Combining the separately certified terminal segment/projector inequality 72<=(129/2)A+258D gives

72 <= 7224 D.

This is unconditional on this finite stock, but only D>=72/7224, strictly less than one. It does NOT improve the previously known exact NO and left-syndrome exclusion of D=1. There is no fixedpositive gap conclusion. The real local rigidity and exact rational certificate are genuine, while a useful asymptotic activation-vs-defect charge would require much stronger control of witness loads or a different robust mechanism.

## 4. Reproducibility and full witness provenance

Replay graph_nav40320_recirculation_real_witness_load.py (4095B, SHA256 1104e528a5c838e16ffe8eaaf1712d1e05a95d596e8278c68ac9ecffa32c59fc). Inputs raw JSON, actual recirculation block map, initial twin-region extractor JSON, and the complete initial twin menu sweep text. It reconstructs every rational provenance witness deterministically, verifies the actual physical coefficients and computes exact loads and distances. Optional --witnesses FILE writes the full original witness stream as JSON lines, one line per exposed coordinate: block ID, physical d ID, all actual (row ID,numerator,denominator) weights, all actual z coefficients. The complete measured stream is about 72 MB, SHA256 e375c1e413382e159e59279ef5964d9f63caa9fee5ff1d8aa1c5ddcfe6b6f295. It is reproducible in full from the portable raw artifacts and deterministic replay; the large stream itself is not duplicated into this text note. The script computes and records its hash even without explicit stream export.

Result graph_nav40320_recirculation_real_witness_load_result.json (32850B, SHA256 a0c535113b0133d6eee08d9917370c2502efc77db1dbedfae5c763803f435a1c). Every reported rational quantity is generated by exact arithmetic. All48 completed under the fixed cap, no pivot/load tuning, no source or known target data read.

This is finite actual source-free evidence and an honest quantitative boundary of the chosen recovery certificate, not a general computational complexity lower or NP inclusion.
