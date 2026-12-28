# Exact residual-block PSD for full-support forest perturbations: no small mixing parameter is needed
## Scope and stronger conclusion

Companion to independently audited B2-native-actual-OR3-parity-pseudomoment-local-full-support-perturbation-PSD-tight-resource-frame-joint-minimizer-hull-adaptive-integer-chart-invariance-sqrtlog-proof-20261228.md (Sections 1–5). That proof used a determinant-small positive mixture parameter to preserve the global PSD degree-two functional. We now prove an exact orthogonal covariance decomposition, allowing the perturbation parameter τ=1, independent of the actual raw size, source maximum degree, pair-cloud multiplicity, or number of lifts.

Use exactly the checked actual OR3 selector/pair-cloud independent affine integer parameter chart L_*, including the actual repeated high-raw-girth embedding where applicable. In the notation of the companion proof, S is a set of actual source rows with |S|+2<g, and E_S is the globally defined first/second moment functional obtained from true local forest laws on S plus the one or two primitive coordinate scopes. On S use the symmetric full-support OR3 law ν (5/24 on each soletrue, 1/12 on each doubletrue, 1/8 on alltrue); outside S use parity-even μ^0. All roots have uniform marginal in their actual signed phases, selectors choose one actual true literal uniformly, and actual gadget/split bits have the previously specified conditional law. We continue using the proven pair-consistency lemma: in any actual forest U containing S and the observable scopes, the same pair moments result; a missing path factor outside S has independent two-root marginal, cutting all cross-correlation. No full-graph Boolean probability realization is claimed.

The new theorem: in a fixed invertible affine residual coordinate basis, the covariance of E_S is block diagonal. One block is an ACTUAL full-support S-forest covariance; every other block is the original strictly positive parity residual, root, private gadget, or split variance block. Hence E_S is itself SPD on the actual independent parameter affine chart, with no smallness restriction on the perturbation. The physical Boolean diagonal and true affine row identities remain exact, so E_S F=0 for F=Σ physical x_i(x_i−1).

This establishes positivity for all selected small S simultaneously by a structural argument, not by a numerical determinant check or a global law. The same proof works with any symmetric full-support fair-marginal row mixture on S of the two stated laws.

## 1. A fixed invertible residual basis

Use centered actual independent parameter coordinates: root bits a_v, independent private device phases, the private selector pair h_{r1},h_{r2} for each actual source row r, and the first member y_p of each free pair split. The original parity-even law has each root mean 1/2, each selector mean 1/3 and slack mean 1/6. Both ν and μ^0 are permutation symmetric in the actual literal positions, so these means remain exactly the same after replacement on S: h_i mean1/3 by a single uniform true selection from a symmetric law; s_i=L_i−h_i mean1/2−1/3=1/6. Complement readouts have the complementary means. Force constants and fair private phase means are unchanged.

For each r retain the original two-dimensional selector residual

    z_r = h_r − E_0 h_r − Σ_{v∈r} β_{rv}(a_v−1/2),

where the exact rational coefficient columns β_{rv} are the original regression on its three independently correlated (pairwise independent) root marginals. This is the same definition as in the audited original scalar pseudomoment construction. The residual pair covariance under μ^0 is

    C_res = [ 1/18  −1/36 ;
             −1/36  1/18 ],

strictly positive definite. By regression, its covariance with each of the three root bits is zero. Crucially, for an unperturbed row r this is a TRUE zero conditional mean given any one of its actual roots:

    E[z_r | a_v] = 0,       for v∈r.

Indeed E z_r=0, E[(a_v−1/2)z_r]=0, and a_v is a binary root with both phases probability 1/2. These two relations solve both conditional means as zero. This does not require mutually independent three-root truth patterns, and holds in the true μ^0 row marginal.

For a free pair with base aggregate gate a_p, use split residual

    ε_p = y_p − (1−a_p)/2.

Conditional on its actual gate, y_p is fair on {0,1} if a_p=0, and zero if a_p=1. Therefore ε_p has exact conditional mean zero and true conditional variance (1−a_p)/4. Its unconditional variance is (1−E a_p)/4. All gate means equal their original values by the preceding symmetry/marginal observations, so the variance remains the same; it is positive and at least 1/24 for all free nonconstant/constant-zero gates. Constant-one splits were pinned zero and omitted from the independent coordinate chart. All these transformations are fixed affine triangular invertible maps on the actual independent parameter coordinates: first root and device phases, then h residuals, then split residuals. Gate values are affine in base parameters only, never other private splits. There are no fictitious coordinates or hidden phase assumptions.

## 2. Exact orthogonality across scopes

Let W_S comprise all root coordinates incident to at least one row in S and all selector residuals z_r for r∈S. Its joint covariance under E_S is the actual covariance of the true S-forest law. The independent private device phases and split residuals are not part of W_S.

Root coordinates outside S: Two distinct such roots or one such root and any root inside S have pair moments obtained from S plus isolated required roots. A root outside S is not incident to any factor of S, so it is an independent fair singleton in this forest. The same is true for a root outside S paired with a selector residual belonging to S. Thus these outside roots have independent 1/4 variance blocks and zero covariance with W_S.

Unperturbed residuals: Take r∉S, and pair z_r with any other source root or selector residual not in the same r residual pair. The pair-scope law lies on the actual forest S plus at most r and one other row. The row r retains exactly its local μ^0 marginal. If paired with one of its own roots, the covariance is zero by the regression relation. Otherwise consider the unique incidence path from the connected scope of r to the other connected scope (possibly an isolated root). If disconnected, covariance zero is immediate. If connected, the path leaves r through exactly one actual root u of r. Conditional on a_u, the randomness in the row r (its other literal values and its own selector) is independent of the other observable's scope, by the true factor-tree conditional independence after removing u. For example, if r and another row share u, removal separates their branches; if other factors are on the path, the same separation holds. Distinct proper source rows cannot share two roots in this forest, since that creates an incidence cycle. A row r may touch multiple distinct components of S, but none can reconnect two different roots of r because S∪{r,...} is a forest. These multiple branches introduce no alternative path; the other chosen observable lies in at most one of them. The conditional mean E[z_r | a_u]=0 just proved then forces zero covariance with the other observable. This also covers pairing with a different unperturbed residual, or with an altered residual in W_S. The two coordinates within z_r retain their exact local μ^0 residual covariance block. Thus every unperturbed residual block is unchanged and orthogonal to every other base block.

Independent device phases: By construction their true forest law is fair and independent of source roots/selectors and of other independent phases. All cross covariances zero. A device phase can be shared as a gate for many split members, but those are handled by their residuals next.

Split residuals: The pair-scope lemma permits evaluation of ε_p and any base/other split variable in the single true forest law on S plus their respective gate scopes (size ≤|S|+2), by expanding the affine readouts. Conditional on all base coordinates in that forest, ε_p has mean zero, and its private split choice is independent of every other distinct split choice. Thus all cross covariances with base coordinates and every other ε_q vanish. Each individual variance is exactly its positive original (1−E a_p)/4. This holds even if two split gates are identical, overlapping, or one is a complement of the other: only the independent conditional choice matters.

No omitted connecting source factor creates an extra cross covariance: the above pair moment calculations occur in a genuine forest containing S and both scopes, and by the companion consistency lemma they are the exact globally assigned moments. If a larger forest adds parity-only connectors between them, pairwise independence in the omitted path factor reproduces the same moments. The argument does not require a joint law of all unperturbed rows simultaneously.

## 3. The altered block is positive definite, not only PSD

The W_S block is precisely the covariance of the actual full-support law on its incidence forest S, after an invertible triangular linear transformation of its root and selector coordinates. Every satisfying root+selector semantic word on that forest has positive probability, because each row's ν pattern probability is positive and every actual true selector is chosen with positive probability. The full forest Boolean menu generates the entire local root/selector integer parameter affine lattice, as proved in prior source-forest and physical dictionary theorems: for each root choose another true selected witness in all incident rows and extend independent branches, allowing a unit root toggle; for each row set all its literals true, extend branches and compare slots 1/2 with slot3 for private unit selector differences. Isolated roots are independent. Thus the full-support law has affinely spanning support in its independent parameter space.

A random vector with finite affinely spanning support and positive mass on every support point has SPD covariance: if a nonzero real linear form had zero variance, it would be constant on every support point, contradicting affine spanning. Hence the W_S block is SPD. (When S is empty this block is absent.) Every other diagonal covariance block is strictly positive, including unperturbed selector pairs, independent roots/devices and free split residuals. The fixed invertible residual basis then proves full SPD on the independent parameter chart.

The exact augmented moment matrix is PSD as before. Each physical readout x_i is genuinely Boolean in its own scope law plus S, including both actual members of each split; hence E_S[x_i²−x_i]=0, and the actual affine physical row identities Ax=1 hold identically on the chart. The repeated embedding in a repaired typed lift preserves these same actual readouts and row identities. Thus E_S F=0 exactly with τ=1, for any such S, and without considering the physical multiplicity when proving positivity.

This strengthens the companion resource-frame proof without changing its frame or rank assumptions. A selected block can now be fully perturbed with ν on every touched row, with uniform genuine positive local pattern probabilities (at least 1/12 unconditional row pattern, or 1/6 conditional on one parent root; selector probability at least 1/3). Quantitative near-tight resource consequences and a strengthened direct-joint test using the unchanged residual directions outside S are treated separately. Nothing here alone asserts any near-tight budget bound or universal SAT solver.
