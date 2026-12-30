# Original-expander small-interface parity correction by exact pruning and entropy T-join

2026-12-28 C7. Stronger measured near criterion than requiring uniform expansion AFTER deleting the cographic overlap basis: verify original representing graph expansion and small deleted interface volume; prune a small exceptional vertex set, route its terminal parity with one-use rooted forest edges, then entropy Tjoin on remaining core. Credit classical expander pruning/Cheeger sweep and prior NAV expansion residual routing/entropy, C3 graph correction, our residual entropy theorem. New actual owner-weighted root correction with deterministic rational sweep and uniform legal near bound, not generic small interface or graph representation. No new stock.

## 1. Actual cographic representation and connectivity

Use previous verified actual GF2 odd-chart root overlap correction (or any single two-child split with actual local homomorphisms). Corrected child B has verified cographic representing graph F: normal group edge space modulo cut space, actual material readouts and overlap basis h_j represented by actual graph edge classes. Graph may multiedges/loops. Let J be edge representatives of r independent overlap basis labels. Delete ALL r edges before free correction. Residual K=F\J has the same components as original, because a disconnected residual original component would yield a nonzero cut fully supported on J, a forbidden dependence of those independent edge classes in cographic quotient. This exact connectivity no assumption from expansion. Terminal parity completion on K therefore feasible for every prescribed mismatch m (select M<=r of deleted edges, their vertex boundary T even per original/residual comp). Actual correction even subgraph = prescribed deleted edges + free Tjoin, so overlap restriction exactly m, all other boundary bits and actual odd-chart compatibility preserved. Graph loops cause no terminals.

Assume each original nontrivial component on n_j vertices has verified edge expansion gamma>0:
    |∂_F S| >= gamma |S|,   0<|S|<=n_j/2,
and max degree <=Delta. This can be certified by rational original Laplacian Poincare bound gamma_spec and use gamma=gamma_spec/2; no exponential subset scan. Need NOT assume expansion after deleting J. Let n total graph vertices, Bmax max actual owned-row-occurrence weight of a graph edge (aggregate true physical readout multiplicities, prior retraction proof). Seek low cost for mismatches when r small relative n or physical volume. All costs on actual representing graph are explicit, no generic assumption actual cubic graph directly cographic.

## 2. Deterministic exact rational expander pruning for good components

First one original connected nontrivial component F0, n0>=2, r0 deleted edges within it. Treat good when r0<=gamma n0/16. Let current induced residual graph on V\P, initially residual K0. Set rational
    gamma0 = gamma²/(32 Delta)>0.
Test L_current−gamma0(I−11^T/n') positive semidefinite exactly by rational elimination (n'=current vertex count). When it holds, current graph connected if n'>1 and has edge expansion >=gamma0/2, vertex expansion alpha'=gamma0/(2Delta)=gamma²/(64 Delta²), as previous proof via indicator Rayleigh and max degree. If n'=1 trivial core, no terminal pair issue. Stop.

If test fails, exact rational symmetric elimination gives a nonzero negative quadratic witness (standard LDL/Schur complement with rational arithmetic; zero diagonal/nonzero offdiag gives a rational negative direction directly). Center to nonzero y of mean0, so Rayleigh y^T L y /||y||² < gamma0. Let a median of its actual coordinates, f=(y−median)_+, g=(median−y)_+. Both supports <=n'/2. For every edge the sum of squared f/g differences at most squared y difference (split at zero), hence E(f)+E(g)<=E(y). Also ||f||²+||g||²=||y−median||²>=||y||² by zero mean. Thus at least one nonzero nonnegative f or g has Rayleigh <gamma0. Use that one, denote f.

Squared-threshold coarea:
    sum_edges |f_u²−f_v²|
      <= sqrt[ (sum(f_u−f_v)²)(sum(f_u+f_v)²) ]
      <= sqrt(2 Delta E(f) ||f||²)
      < (gamma/4)||f||².
The first Cauchy-Schwarz, second degree bound (f_u+f_v)²<=2f_u²+2f_v². Integrating threshold sets S_t={v:f_v²>t} over t>=0 gives numerator sum_edges|f_u²−f_v²| and denominator sum_v f_v². Therefore some nonempty threshold set S has |∂_current S| < (gamma/4)|S|. It lies in support of f, so |S|<=n'/2. Sweep actual rational squared values and verify boundary/size inequality exactly; no approximate spectral decision needed. Remove this S into P, repeat. At most n0 rounds; each step rational PSD/sweep polynomial, bit bounds standard Gaussian minor bounds on Laplacian/rational gamma0, not exponential numerical iteration.

Bound pruned size: for any cumulative union P of removed sets, each residual edge from P to final outside was included in the relevant threshold cut at removal; thus
    |∂_{K0} P| <= sum removed-cut boundaries < (gamma/4)|P|
unless P empty (zero). Original graph differs by r0 edges, hence |∂_{F0}P| <= r0+(gamma/4)|P|.
While |P|<=n0/2, original expansion gives |P|<=4 r0/(3 gamma)<=n0/12. Suppose first pruning step crossed half, previous p<=n0/12, new size p'<=p+(n0-p)/2 = n0/2+p/2<=13n0/24. Then complement size n0−p'>=11n0/24 and <n0/2. Apply original expansion to smaller complement:
    gamma * 11 n0/24 <= |∂_{F0}P'|
       <= r0 + gamma p'/4
       <= gamma n0/16 + 13 gamma n0/96
       =19 gamma n0/96,
impossible (11/24=44/96). Thus never crosses half; final |P|<=4 r0/(3gamma), core >=11n0/12. This is elementary deterministic expander-pruning variant; no assumption finding exact sparsest cut. Residual K0 initially connected by actual cographic independence; even if current induced graph disconnects, spectral test/sweep still works, final large core positive gap connected.

## 3. Route outside parity to core with each forest edge used at most once

For a good component, final core C=V\P. In full residual K0 (before pruning), connected, construct multi-source BFS forest with roots all C vertices: each outside vertex chooses a parent neighbor at distance one less to C. Distances decrease, no cycles, exactly one root per tree, all outside included, number forest edges=|P|. Non-tree edges ignored. Given actual required terminal set T0 (boundary of prescribed mismatch edges) even in component, select parent edge of each outside vertex iff the number of terminals in its descendant outside subtree odd. Then every outside vertex parity matches its T0 indicator (telescoping children contributions), leaving modified terminal set T'_C at core roots given original core terminal indicator xor forest boundary there. This residual core terminal set even (boundary conservation); each original outside terminal contributes at its tree root and cancellations only reduce count, so |T'_C|<=|T0|. Forest cost <= Bmax |P| regardless distances outside, because each edge selected at most once and actual occurrence weights nonnegative bounded by Bmax. No capacitated multi-commodity route assumption.

Now solve core Tjoin via earlier expansion entropy theorem alpha' common. Its unweighted size <=C_alpha' h' ln(e n_C/h'), weighted Bmax times, with h'<=|T0|, n_C<=n0 and zero convention. XOR forest correction with core Tjoin then with prescribed overlap edges yields even functional on original representing graph satisfying every interface bit. Actual homogeneous chart correction, all actual row parity preserved; physical owner occurrence cost exact support-weight upper. Can use min weighted Tjoin on full residual instead, at most this constructed cost.

Multiple original components: singleton components (including loops) have zero vertex terminal boundary, no free route needed. For nontrivial components failing small-deletion condition r_j>gamma n_j/16, call them bad; total vertices in all bad components <=16 r/gamma. Residual individually connected by cographic independence. Route their even terminals using any spanning tree parity (one edge per vertex at most), cost<=Bmax sum n_bad <=16 Bmax r/gamma. Good comps pruned total <=4r/(3gamma). Core entropy sums over good comps by logarithmic Jensen as prior note; total terminals<=2M from M prescribed overlap edges, total core vertices<=n. Thus duplicate-free correction weight uniformly bounded
    actual correction cost <= Bmax [ M + (16+4/3)r/gamma
                                   + C_alpha' h ln(e n/h) ],
h total core terminals<=min(2M,n), dropping zero terms. With prior elementary bound h ln(e n/h)<=6 M ln(2+n/M), get
    cost <= Bmax [ 18 r/gamma + K_alpha' M ln(2+n/M) ],
    K_alpha'=2+6(1/ln(1+alpha')+2).                         (1)
Constants intentionally coarse. If ALL components good, replace18 by4/3. No need small r per component for inequality (bad comps paid proportionally), useful when TOTAL r/n small. If r huge bound may unhelpful, no generic near. This is parity route with owner weights, not merely §2 core existence.

## 4. Uniform near certificate removing residual expansion condition

For any valid tuple of local chart homomorphisms, H_pre is actual absolute row residual BEFORE this root correction evaluated under each child on its owned rows (lower merges already applied). Because global parity chart odd, each pre-row odd. After actual delta correction and merge, H_final=2Q3<=H_pre+cost by summing physical occurrence differences. Legal trim as previous D<=2Q3=H_final (N divisible3), verify original rows. Let supplied actual law on tuples have measured H0=E H_pre and Mbar=E M. By concavity M ln(2+n/M), expected legal bound from (1)
    D_out <= H0 + Bmax [18 r/gamma + K_alpha' Mbar ln(2+n/Mbar)].
Deterministic actual output via prior conditional feature Carathéodory compression retaining H_pre and M means, then per-tuple parity correction and choose lowest true final Q3 (or exact min weighted/signed Tjoin only improves selected objective). No generic local-law acquisition; actual signed character/evidence oracle used as before. All corrections preserve actual odd chart until legal trim.

Even stronger if r itself small: M<=r for every tuple. Thus one supplied verified local tuple with small H_pre needs no low mismatch coupling at ALL. Bound deterministic
    D_out/N <= H_pre/N + (Bmax n/N) [
        18 (r/n)/gamma + K_alpha' (r/n) ln(2+n/r) ] .
Monotonic of x ln(2+n/x) justifies worst r; r=0 zero. If original representing graph expansion gamma and max degree Delta bounded constants, Bmax n/N bounded (actual multiplicities), r/n<=eta, H_pre/N<=eta, obtain true legal D/N=O(eta ln(2+1/eta)) uniformly in N even if deleting the interface destroys residual expansion. This extends previous entropy theorem that required actual residual expanders and small measured M mean, at price small full interface ratio. Measured premise, not generic small separator guarantee; no exact target assumption to construct near word beyond actual pre-row quality. For promised exact-vs-fixedgap lower, if a proved acquisition in YES supplies such local tuple/bounds below epsilon threshold, verified legal output distinguishes; does not imply arbitrary source has these structures. No raw stock or NP inclusion.

## 5. Scope and credit

Classical expander pruning and sweep ideas acknowledged, proof above elementary exact rational version with explicit half-crossing control. Prior NAV expansion residual routing entropy and cographic Tjoin correction mothers distinct; actual parity forest pays each outside edge once, actual physical occurrence objective and odd retraction yield uniform legal bound. No new sample, no claim all highgirth physical charts cographic/expanders or interfaces small. Independent audit requested.
