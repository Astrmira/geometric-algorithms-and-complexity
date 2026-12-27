# Linked actual physical cross-field residual menu DP and exact robust owner-load separation LP

NAV, 2026-12-27. Ordinary Boolean exact-one/cubic incidence mathematics, extending the actual local GF2/F3 distinct-owner mask-signature lower sweep and certificate-carrying robust cross-field closure. This is a scalable **lower-bound/certificate acquisition** method on a finite linked residual abstraction, not a genuine word construction: allowed physical row-error signatures may combine in ways no actual physical Boolean word realizes. Only lower/necessary conclusions follow. Generic syndrome DP and subgroup intersection tree-interface methods are the mother; new integration is exact physical shared-owner residual model and optimization of robust row loads by oracle separation. No small width/group-rank theorem, no NP inclusion, no new fixed-stock run.

## 1. True linked owner signature representation

Let original actual row r have integer residual e_r(x) = L_r(x)−b_r, where each row intended exact. For ordinary positive proper ternary exact-one, e_r∈{−1,0,1,2} for arbitrary actual binary x. Let d_r(x)=1[e_r≠0], Q=sum_r d_r. Distinct physical owners indexed once, even when many projected relations involve the same row.

Acquire a bank of genuine modular linear residual identities, over possibly different moduli m_j, for actual physical linear forms:

```
ell_j(x)−h_j ≡ Σ_r a_{jr} e_r(x) (mod m_j).
```

These hold as algebraic identities on ALL physical words in the stated domain; e.g. from exact modular row-combination provenance. A real integer linear identity can likewise be reduced modulo any known modulus for this purpose, with a possibly weaker relaxation. Do not use exact-target-only nonlinear pins as if they were linear identities on arbitrary words; they may instead be separately charged by predicate proofs.

Let G=⊕_j Z/m_j Z, finite abelian group, and let c_r=(a_jr mod m_j)_j. For a fixed actual local Boolean profile s on sufficient physical coordinates (containing support of the projected forms), the target syndrome t_s=(ell_j(s)−h_j mod m_j)_j is known. Every actual physical word x with this profile obeys

`sum_r e_r(x) c_r = t_s in G.`

CRITICAL LINK: the same actual integer e_r simultaneously contributes in each modulus. It cannot independently choose a bit over GF2 and an unrelated residue over GF3 when both describe that physical row. Nor can several broken projected relations charge the same physical row several times. For each owner choose one actual allowed residual e∈E_r(s) (subset of its full range based on known actual fixed bits, or conservative all residuals), one group signature e c_r, and dirty cost 1[e≠0]. Every physical x realizes one such option per owner. Thus any lower bound on cost of a signature representation is a valid actual physical defect lower, even if some residual selections have no simultaneous physical realization.

More generally, each owner r and profile s may have an explicit finite option menu M_r(s) of pairs (g,kappa), where g∈G, kappa∈{0,1}. The verified necessity must state: for any actual physical word with profile s, select one option per actual physical owner, sum g=t_s, and kappa≤d_r(x). This covers grouped soft equations from a single physical row (e.g. inactive pair row's GF2 row-plus-pin combination), while preserving one owner charge. Options can be deliberately optimistic, but must contain the actual option. Keeping least cost among duplicate signatures is safe. We do NOT assume these owner options independently realizable as physical words.

Actual previous finite example: N40320 recirculation local mask certificates used one physical row residual and three F3 count relations combined with exact GF2 left syndrome; for inactive z=1 pair rows, two pins and row syndrome tied to the true pin pattern as one physical owner. All 30 finite signature banks were exact menus in this sense. Their min2/4 or excluded-through4 lower was proved by restricted support search; here exact larger support solution conditional measured group complexity.

## 2. Exact minimum weighted signature support DP

Fix actual profile s and nonnegative rational physical owner load weights lambda_r. Define

`g_s(lambda)=min { Σ_r lambda_r kappa_r : choose one option (g_r,kappa_r)∈M_r(s), Σ_r g_r=t_s }.`

Set +infinity if no representation. Any actual word x of profile s satisfies g_s(lambda)≤Σ_r lambda_r d_r(x). This is a necessary error relaxation lower only. If no representation exists, no actual word of that profile exists in specified domain; representation existence says nothing of physical feasibility.

If generated subgroup H of all actual option signatures is small, exact sequential group DP solves g_s:
initialize F_0(0)=0, other states infinite; then

`F_i(g)=min_{(a,kappa)∈M_i(s)}[F_{i−1}(g−a)+lambda_i kappa].`

Return F_N(t_s), reconstruct actual owner OPTION list via predecessor tracing. This is not a physical word witness, explicitly labeled signature-representation witness. Runtime polynomial in physical option-bank size and |H|, exact rational arithmetic. If some owners have no options, then profile impossible. To reduce group dimension, choose one reference option b_r per owner, shift all signatures by b_r and target by Σ b_r. The generated difference subgroup can be smaller; option costs unchanged. Zero reference-shift need not mean clean row—cost remains actual original option's indicator.

## 3. Large total group but small measured actual subgroup intersection width

Let actual row-owner leaves of a verified binary/subcubic tree be indexed by R. For each node-side A, H_A is subgroup generated by the (reference-shifted) actual owner options on that side. Work with residual target t after reference shifts. Every partial signature in a representation belongs to H_A, and if it extends to full target it must belong to t−H_out. Thus necessary interface set

`J_A = H_A ∩ (t−H_{R\A}).`

Either empty or a translate of H_A∩H_out. Its size exactly the intersection group order when nonempty. Store only states in J_A. At a leaf, choose actual owner option(s) realizing each eligible signature. At a merge, combine two child signatures by addition, retaining parent eligible signature and min exact sum of costs. At root require t, reconstruct actual owner options.

Correctness: any complete target representation has each partial sum in all corresponding actual interface sets by definition, so no complete solution is discarded. Conversely stored children represent actual owner-option choices (in the relaxed sense) on disjoint physical owner sets; merge adds signatures and sums costs once per owner. By induction the root minimization is exactly g_s. Eligibility only removes partial sums unable to combine even algebraically with outside subgroup; it does not assert every eligible state outside-completable. Exact actual DP still checks choices.

If w=max_A log2 |H_A∩H_out| on tree edges, runtime 2^{O(w)} times poly in actual tree/option-bank and integer/modular encoding, plus exact subgroup operations. Pair combination costs O(2^{2w}) per merge. The tree may be given or mechanically proposed and measured from actual signatures; no hidden target needed. If one universal tree is verified with larger subgroups generated by ALL possible owner options, taking smaller profile-specific menus and shifts cannot increase the subgroup intersection orders. Thus a single measured structure can support all local profile separation calls. When known prime primary factors and branchwidth tools are applicable, earlier verified finite abelian subgroup-connectivity cut-width acquisition can supply such a tree; no generic small value asserted.

There is no need to enumerate all of G merely to compute J_A. Represent G=Z^d/M Z^d, diagonal M of given positive moduli. A subgroup generated by columns X_A corresponds to full-rank integer lattice L_A=span_Z(X_A,M). This column lattice, its sum and intersection, and membership are standard exact HNF/SNF operations with polynomial bit complexity. For intersection one solves L_A u=L_B v using integer kernel of the concatenated generators, then collects actual equal-image generators. To find a coset representative in J_A, test t∈L_A+L_out modulo M (already includes M lattice), return witnessing decomposition t=a+b by normal form; a modulo M is a representative. The intersection subgroup is (L_A∩L_out)/M Z^d, with actual order from integer determinant/index. Enumerate just this subgroup by adding its generators, shifted by a, under the measured width cap. No factoring of moduli required for these algebraic tests. If interface order/representation basis exceeds cap, report no small measured tree condition, not original infeasibility.

This section is a specialization of the prior finite-abelian subgroup-intersection tree DP to actual linked physical row-error owner menus. The new optimization below uses it as a separation oracle, not just a feasibility solver.

## 4. Exact robust load LP within the linked signature relaxation

Suppose a desired target-safe local property has known nonnegative violation v(s) on each actual Boolean local profile s (indicator is enough). Want a shared physical row-load vector lambda≥0 proving

`v(x_S) ≤ Σ_r lambda_r d_r(x)`

for ANY actual physical word in the domain. To certify through the above relaxed signature system, require for EVERY local profile s and EVERY owner-option representation of t_s:

`Σ_{r:kappa_r=1} lambda_r ≥ v(s).`

This is a finite robust covering polyhedron, possibly exponentially many 0/1 coefficient constraints. Each constraint charges a physical owner once, regardless of how many moduli or projected relations its one option affects. It is sufficient: actual x selects one permitted representation, its kappa≤actual d, and chosen inequality yields actual bound. It is also necessary for this particular linked signature abstraction, not for all legitimate possible physical proof systems.

Handle degenerate cases exactly:
* If a profile has no representation even in relaxation, it is physically impossible in the claimed domain; no load constraint needed.
* If a positive-violation profile has a representation of total kappa=0, no vector lambda can prove that profile's positive charge through this abstraction. Report genuine abstraction failure, not physical feasibility or algorithm lower. There may be stronger constraints/identities.
* Otherwise let M=max_s v(s). Uniform lambda_r=M is feasible, as each positive constraint has at least one charged owner. We may restrict 0≤lambda_r≤M without excluding a best feasible solution for any coordinatewise monotone objective: capping any lambda> M keeps every constraint yes (if that row included, its own M≥ RHS; if not, no effect). Include exact slack max variable for bottleneck objectives if wanted.

**Exact separation oracle:** given rational candidate lambda, for each finite actual local profile s with v(s)>0 compute the exact min-weight signature representation g_s(lambda) by §2 or §3. If g_s(lambda)<v(s), return its actual owner option support, a violated linear inequality. If all minima adequate, lambda passes every exponential representation constraint. Reconstruction provides explicit separation witness. No need enumerate all physical words, even all residual combinations; one exact algebraic DP suffices per profile. This separation is for the defined robust abstraction only.

Given polynomially bounded bit lengths (0/1 coefficient rows, given rational v(s), bounded box), ordinary exact rational linear optimization/separation theorem (ellipsoid for well-described rational polyhedra, including lower-dimensional feasible sets) solves the LP, for example minimize actual weighted total row load or maximum row load. Polynomial in number of owner variables, bit encoding, and separation oracle cost. For k-variable profiles, ≤2^k actual states; if the measured subgroup interface width w is small, overall conditional 2^{O(k+w)} poly physical input/bit lengths for fixed set of profile-specific menus and a suitable tree. This is an exact optimal load certificate for the chosen linked representation relaxation and selected objective. It does not promise a useful numerical optimum, positive signal, or a universally small tree.

A returned load vector can feed the earlier certificate-carrying saturation and owner-capacity packing. For example a pin violation indicator certified with max load L gives Q≥1/L whenever pin wrong; many such constraints can be combined by weighted load packing. Or choose a quantitative local feature displacement v(s) (#bad pins, actual count-to-menu distance, signed alias cut objective), as long as its values real local profile data. The LP may route through many simultaneous field identities without the looseness of separately summing each individual proof. It enforces actual one-owner residual linkage. Nonlinear exact hull consequences need their own valid physical loads as in prior theorem, not imaginary direct modular row coefficients.

## 5. Strict actual controls of the abstraction and scope

Earlier actual N40320 576-row recirculation local block has three independently verified physical mod3 count identities whose row layer columns all nonzero. Thus any one non-onehot residual has nonzero F3 signature, incompatible with target zero. For each of the earlier 30 parity-excluded fixed Z masks, combined full GF2 dependency t≠0 and those actual mod3 relations yielded no zero-owner or one-owner representation. Exact support search through4 found 22 symbolic min2, one min4, seven excluded through4 (lower≥5). Therefore for those specific mask-profile indicators uniform load 1/2, 1/4 or1/5 respectively is a valid physical charge on that profile. This is an actual prior result, not new DP/LP numerical experiment. A signature representation at min2 is not a physical solution. Unspecified masks still need the already proved dirty-block charge≥2 or separate reasoning. It illustrates why linking all modular effects of one physical owner matters, and why proof-volume counts alone may not measure the best charge.

The actual 36-row boundary control of previous cross-field theorem gives a tiny strict linked target calculation without needing a synthetic chart. On each physical six-row partial triangle/equality gadget, t2=1−(s mod2) in GF2 from triangle sum, t3=(s mod3) in GF3 from equality sum, s=u+v+w. For any actual boundary values:
* s0 demands a nonzero triangle parity syndrome, so at least one triangle bad owner; equality syndrome zero. This is attained by an actual partial word with q_T1,q_E0.
* s1 demands equality nonzero F3 syndrome, triangle zero, attained by q_T0,q_E1.
* s2 demands both independent triangle GF2 and equality GF3 syndromes, hence at least two distinct actual owners; attained e.g. boundary (1,1,0), all five private bits0, one triangle count0 and one equality count0. A single-field count gives at most one of these two necessary bad owners.
* s3 no boundary violation. Physical full proper cubic triple completion previously verified. This demonstrates linked residual support lower with actual physical states, not generic tightness.

Do not mistake these small strict controls for a universal good proof bank or fixedgap. Arbitrary additional relations acquired only inside exact target chart may lack a direct physical linear residual identity; use the earlier proved predicate-load framework or a verified grouped owner-option necessity instead. Global signature representation feasibility is optimistic, exact load optimization within this abstraction may remain weak, subgroup width may be large. The theorem establishes deterministic conditional scalable robust proof acquisition, not solving NP or a physical error correction algorithm.
