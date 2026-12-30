# All-word overfull quadratic transfer: physical parity-error provider span, weighted pair density certificate, and exact syndrome-lift gauge

Native proper square cubic actual incidence A, arbitrary binary word x. This extends the odd-chart zero-polar necessary affine bank to a true arbitrary legal-word lower certificate without enumerating parity error syndromes. Novel point is exact quadratic error coactivation, rational fractional edge orientation, and Gaussian acquisition of right-inverse gauge that annihilates chosen error interactions while preserving original physical error IDs. Same analytic lowgirth cyclic Fano local owner gives complete strict control; stronger bound reaches known disjoint-owner charge, not a superior original solver. Overlapping bank example explicit but weaker than best local owner. No generic small supports or fixedgap extraction guarantee.

## 1. Exact parity/overfull identity on all physical words

For each actual row r of degree3 let count_r be integer selected count, e_r=1[count even] actual parity residual, and z_r=1[count>=2] actual overfull. Then exactly count_r=1−e_r+2z_r at each row (four values 0,1,2,3). Hence 3W=N−D+2|z|, D=|e|; when legal W<=N/3 one has 2|z|<=D. This distinguishes parity residual from Q number nonexact rows; z is not the parity defect, includes count2 and count3.

Set y=1+x over F2, so Ay=e because actual cubic row sums odd. Define symmetric Boolean quadratic q*_r(y)=sum of products over the three unordered row-material pairs in F2. Its value is choose(count_r(y),2) mod2, equal 1 iff complement count>=2 (original selected count<=1), so z_r=1+q*_r(y). For any binary row subset λ write Q_λ=sum λ_r q*_r(y). If |λ| odd then **on every actual word**

  1 = λ·z + Q_λ(y) over F2.                                (1)

Suppose Q_λ vanishes on the actual homogeneous chart K=ker A (equivalently λ odd-chart defect parity constantly1). This condition is mechanically verified by unique quadratic coefficient expansion on a computed basis of K, zero constant automatically. Then (1) is a true odd-chart contradiction, but we want a robust proof for arbitrary e. Local version: choose any actual row set S containing λ, use variables of those actual physical rows, verify Q_λ vanishes on K_S=ker A_S on ALL local homogeneous words, no assumptions on outside bits. Every physical word restricts to such local variables, with local equations A_S y=e_S (not necessarily zero). All proofs below permit different certified local charts per test; physical output symbols e,z remain actual row IDs. A global chart is a special case.

For completeness polar of any Q_λ on full material space V is

  B_λ(u,v) = (Au)^T diag(λ)(Av) + u^T diag(A^T λ) v   (F2).

This is per-row identity cross terms = product of row sums plus within-row dot; diagonal cancels. On K it reduces punctured self-orthogonal dot as mother. For any zero-polar λ and u∈K, w=(A^T λ), the vector w⊙u belongs to K^⊥=row A, so choose a verified actual row proof r with A^T r=w⊙u. Then B_λ(y,u)=r·Ay=r·e, confirming derivative change coset formula with exact physical syndrome. When Q_λ vanishes on K, derivative is exactly syndrome-linear. No division or weight approximation.

## 2. Actual right-inverse and quadratic provider formula

For each certified local/inherited global bank, choose independent ORIGINAL physical rows J spanning its row space (ordinary Gaussian), so e_J are actual row error coordinates, not arbitrary transformed syndrome bits. Let K_i be a basis of its homogeneous kernel. Choose vectors R_j satisfying A_J R_j=unit_j; possible since A_J independent. Then every local physical y has unique expression y=sum_{j∈J} e_j R_j+sum_i t_i K_i. The other local row errors are determined by e_J but we do not need their extra constraints for lower.

For each Q_λ vanishing on K, let

  b_{λj}=Q_λ(R_j),
  M_{λji}=B_λ(R_j,K_i),
  c_{λjk}=B_λ(R_j,R_k), j<k.

Exact expansion (squares reduce to coordinate bits):

  Q_λ(y)= Σ_j b_{λj} e_j + Σ_{j,i} M_{λji} e_j t_i
                      + Σ_{j<k} c_{λjk} e_j e_k.              (2)

Terms purely in t vanish because Q_λ|K=0. All coefficients verified by actual quadratic evaluations and row basis. Substitution into (1) is exact for every physical binary word, including arbitrary row errors. When composing identities from different local charts, use their actual physical e IDs, retain distinct local t's; even if those free coordinates agree in some actual word, we never assume them independent to infer feasibility. If term with same error repeated, reduce e_j²=e_j. A sum of an odd number of certified identities is a certified overlapping test with RHS1; cancellations can be made only when actual corresponding polynomial terms coincide; conservative union charge also valid. Each λ odd can also be tested directly.

Vector version: stack (1)+(2) over any common chart bank. Let T actual λ-row coefficient matrix and c allones. Then c=Tz+Σ_j b_j e_j+Σ_j e_j M_j t+Σ_jk c_jk e_j e_k. For each j group vector b_j, image M_j, and each quadratic coefficient c_jk assigned to either endpoint into a span U_j. For every legal physical word, c lies in span of T columns for z_r=1 together with U_j for physical e_j=1; |z|<=|e|/2. This is a necessary provider-span relaxation, not a sufficient feasibility test. Assigning all pair interactions to single endpoint is valid because active pair implies both endpoints active, but loses coactivation. Next obtain stronger direct weight bound.

## 3. Fractional pair-density charge; exact rational LP

Take any fixed bank of certified RHS1 identities (1)+(2), give each nonnegative rational weight ω_λ. Bank mass B=sum ω>0. Define for each actual row r:

* Lz = max_r sum_{λ: λ_r=1} ω_λ, weighted support load of physical overfull column;
* u_j = sum weights of those tests having b_{λj} nonzero OR some M_{λji} nonzero (charge ANY possible actual e_j t term once per test; include linear and cross jointly without assuming they are both nonzero in a word);
* w_{jk} = sum weights of tests with nonzero quadratic coefficient on actual e_j e_k, j<k distinct. Missing terms from local chart have coefficient0. If repeated pair terms conservatively not consolidated, count weighted support sum (still upper). Nonnegative by design, not relying on parity cancellations.

For each test, RHS1 implies some summand is1. If none of its selected z terms, no e_j with linear/cross potential, and no pair with both errors active, RHS0 contradicts1. Multiply the resulting real OR≤sum bound by positive weights and sum tests, obtaining for arbitrary actual word with physical E={j:e_j=1}:

  B <= Lz |z| + sum_{j∈E} u_j + sum_{j<k both in E} w_{jk}.    (3)

For legal word |z|<=D/2. Define density

  ρ = max_{nonempty S⊆physical row IDs}
           [ Σ_{j∈S}u_j + Σ_{j<k both in S}w_{jk} ] / |S|.

Then every legal word satisfies exact lower

  D >= B/(Lz/2+ρ).                                           (4)

If denominator0 bank contradictory for all words; otherwise usual finite bound. No enumeration of e syndromes needed, no claim density small. In contrast arbitrary charge both endpoints of each pair gives upper bound max_j[u_j+Σ_k w_jk], often worse.

Density is exact fractional orientation LP: for each unordered pair choose nonnegative split α_{jk→j},α_{jk→k} summing w_jk. Minimize h subject u_j+Σ incident α_to_j<=h all j. Necessity h≥ρ by summing over subset S (every internal pair contributes total w_jk). Sufficiency at h=ρ: u_j<=h by singleton constraints; assign pair weight as flow from source to pair nodes cap w, each pair node to its two endpoints infinite cap, endpoint to sink cap h−u_j. All pair input can be routed iff for every vertex subset S, total weight internal pairs in S <= Σ_{j∈S}(h−u_j). To prove via maxflow-mincut, any finite cut source-side set of pair nodes requires both endpoints on source side S; for given S maximizing included pair nodes means include all internal pairs (nonnegative), giving min cut capacity total_w−internal_w+Σ(h−u), at least total_w exactly by density definition. Thus feasible fractional orientation, implemented with rational arithmetic/LP or exact flow parameter. Arbitrary physical row IDs including isolated vertices allowed, w zero omitted. This is an exact continuous LP certificate independent of unknown solution.

One may jointly optimize fixed-bank weights and orientation: normalize B=1, variables ω≥0, Lz≥ all actual weighted z column loads, h≥u_j(ω)+Σ α, α endpoint sum w_jk(ω). Minimize Lz/2+h. All constraints linear rational, polynomial number in explicitly acquired bank/physical terms. Verify rational outputs exactly (a feasible weighted bank/orientation gives (4) with h even if not optimal). No claim on generating large low-load banks. This LP not over arbitrary possible identities/provenance, only a fixed verified supplied/acquired bank. Positive weight enables dropping useless overlapping tests.

## 4. Exact Gaussian gauge elimination of fixed support interaction terms

Right-inverse is not unique. For same row error basis J, every replacement R'_j=R_j+K a_j (a_j arbitrary binary coefficient vector) remains right-inverse and preserves ACTUAL e_j, not changes error basis or physical weights. For all tests on that same chart with Q_λ|K=0, also B_λ|K×K=0. Therefore

  b'_{λj}=b_{λj}+B_λ(R_j,K a_j),
  M'_{λji}=M_{λji},
  c'_{λjk}=c_{λjk}+B_λ(R_j,K a_k)+B_λ(R_k,K a_j).             (5)

No quadratic terms in gauge unknowns since K totally singular and polar zero there. Thus prescribed set of linear/pair coefficients to annihilate simultaneously across a bank is exactly an affine GF2 linear system in gauge coordinates. Solve by deterministic Gaussian; if feasible gives actual right-inverse gauge with exactly those coefficients zero (verify all). Infeasible means no gauge with that specified zero pattern in this fixed error basis; not no alternative basis, not no useful partial gauge. Linear/cross load u may remain unchanged if any cross M nonzero. Quadratic pair weight and density can strictly drop. One may choose high affected-cost coefficients in deterministic order and add zero equations only if consistent, then evaluate exact weighted bank LP in new gauge. No optimization guarantee over all gauges; only exact feasibility of specified zero pattern. Independent local gauges allowed; overlapping composed test expansion follows actual sum of identities after substitution. This structural acquisition is target-free and does not enumerate syndrome e.

## 5. Strict actual fixed control on same switched Fano owner

Use exactly previous cyclic Fano physical owner (not new random or retuned stock): local variables bits 0..6 own p1..p7; bit7 next copy foreign p1. Actual seven rows are (7,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5). λ selects all7 rows, |λ| odd. Previous local proof gives Q_λ vanish on true local homogeneous kernel, because six unchanged rows force original missing-row parity and seventh forces equality of own/foreign p1; Fano nonzero homogeneous phases produce even total q on complement. Recheck by direct 8 kernel states.

Fixed actual row basis J=[0,1,2,3,5] (indices within owner). Binary 8-bit masks:
K=[30,102,173] (independent, all five chosen row errors0 and all seven zero);
R=[45,14,15,47,41] (each gives exact one chosen row error).
All 256 masks expressed uniquely in R e + K t (32×8), actual local parity basis rank5. All actual q*=overfull identities checked.

Initial expansion b=[1,1,0,0,1], cross matrix M rows [[0,0,1],[1,0,0],[1,0,0],[1,1,1],[1,1,0]]. Every e_j has u_j=1, since all M nonzero; actual quadratic error pairs exactly coordinate pairs (0,3),(1,2) in J-index numbering. Each weight1. Thus vertex+pair max density ρ=3/2 (choose an error-pair's endpoints; fractional split1/2 each attains), naive both-endpoints max2. Lz=1 per owner. On disjoint bank of m owner tests, B=m, so bound (4) D>=m/2, strictly better than naive m/(1/2+2)=2m/5, still weaker than known best local charge.

Now use deterministic exact gauge solution (encoded 15-bit mask2240, a_j three consecutive bits each) R'=[45,14,119,130,41]. Verify row basis physical errors unchanged, exact M unchanged, b'=[1,1,1,1,1], and EVERY quadratic pair coefficient zero. Thus ρ=1, bound (4) improves to D>=2m/3=2N/21, matching earlier true local disjoint-owner charge, not exceeding it. Companion exhausts all 2^15 gauge choices only in these same fixed eight physical variables as finite check: 64 pair-free; zero simultaneously pair+linear free. Full all256 physical word polynomial identity verified separately in BOTH gauges. This finite gauge check is not a proposed general exponential acquisition; Gaussian (5) suffices for prescribed zero pattern.

Explicit actual overlapping bank: for each disjoint three-owner block in same cyclic physical stock m multiple3, retain its three individual λ tests and the test summing them (selects 21 disjoint actual owner rows, odd count, RHS1). The union test uses their exact summed local polynomial identities for actual e,z; row-variable overlap through incoming p1 harmless (every identity true universally for a physical word). Per group four weight1 tests, B=4m/3; each physical row appears in exactly its own and triple test, Lz=2. Each relevant physical local e_j occurs in those two tests, u_j=2; same two pair interactions per owner with weight2, no interactions between owners (local identities add). Therefore initial fractional ρ=3, naive max4, gauge ρ=2. Unit-weight (4) gives respectively D>=m/3, naive4m/15, and gauge4m/9: strict charge improvement with actual overlapping bank. Still weaker than disjoint-owner best 2m/3 (and much weaker than sharp port response 10m/9 for m multiple9). Fixed-bank LP may drop redundant triple weights and retain disjoint local bound. Honest strict gauge/density arithmetic, no claim original solver/runtime superiority.

## 6. Artifact and scope

Same analytic connected cubic cyclic Fano raw family, bounded girth, not row-colored generally. Exact physical legal upper/lower distinction; equation (4) true arbitrary legal binary word lower, not only odd chart. General theorem no assumption hidden solution, but requires actual verified Q_λ vanishes on true local/global homogeneous chart and odd λ. No generic small bank density, low gauge support, or highgirth conclusion. All proof vectors use chosen actual row parity basis, and row-combination variants must preserve actual error IDs/load by expanding provenance.

Companion graph_native_qstar_density_gauge_fixed_20261228.py (2429B SHA256 9ff40c720df4e13ad26373518c1ccd8e6054e28513a25923d2301f69b09aeeb7), graph_native_qstar_density_gauge_fixed_20261228_result.json (560B SHA256 e37eb4e56f00b72f88b634f5f6115c303299f791f383999968b2885a988b4c51). All actual rows, chart masks, full coefficient profiles, exact density and gauge counts retained. No other inventories examined.
