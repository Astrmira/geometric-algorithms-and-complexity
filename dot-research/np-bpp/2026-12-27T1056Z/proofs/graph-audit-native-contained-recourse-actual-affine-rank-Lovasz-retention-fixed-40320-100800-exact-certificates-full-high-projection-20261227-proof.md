# Actual affine-rank Lovász retention for contained matching recourse

## Mathematical acquisition theorem

Reuse the actual positive uniform class containment-recourse theorem: mechanically acquired low degree≤2 matching bank L, high classes H0, actual covered-row deficits δ_v from contained low packing witnesses P_v, physical owner multiplicities, and actual fractional exact-target relaxation P={x≥0:Bx=1} after necessary constant and repeated-slot pins. With retained high set S, any true exact target X can replace each selected excluded high v by P_v independently because target footprints are disjoint. Match the remaining low bank, backfill and verify all original physical rows. This yields legal D≤sum_{v∈X\S}δ_v, not all-target affine preservation. Actual weighted counts and positive uniform class scope are as in the preceding containment proof.

In any verified necessary binary affine chart, write each normalized high bit as o_v+f_v(z). The tangent forms f_v define an actual represented matroid rank r(S). Retained high profiles can be enumerated using the affine image of its projection, at most 2^r(S) assignments (basis forms and known affine offsets); no fictitious independence of high labels. Necessary chart acquisition by GF2 parity equations is mechanical and preserves every true exact target. A chart inconsistency proves exact branch NO.

For z_v∈[0,1], use rank Lovász extension R(z)=∫_0^1 r({v:z_v≥s}) ds=max_{I independent}Σ_{v∈I}z_v. Indeed sort z; the largest-weight greedy independent set attains each prefix rank, by spanning rejected vectors, so summation by parts establishes equality and any independent set has at most that prefix rank. This is standard matroid theory, used here for actual weighted containment recourse. Optimize the actual loss and rank jointly via LP:
 minimize t≥0;
 0≤z_v≤1 for high, z=0 for low;
 B^T y≥δ⊙(1−z), free y;
 Σy≤b;
 Σ_{v∈I}z_v≤t for every independent high-readout set I.
The last inequalities admit deterministic polynomial exact separation using greedy Gaussian rank. Standard rational LP optimization with separation gives polynomial runtime (the finite numerical cutting-plane experiment below is not a universal polynomial iteration bound). If P is empty, no exact target in branch. Otherwise ordinary LP duality identifies the first loss constraints with max_{x∈P}Σδ_v(1−z_v)x_v≤b. If some hidden retained comparator S* has r(S*)≤k and max fractional target loss of unretained labels≤b, its indicator is feasible with t≤k. For fixed 0<α<1 let S={v:z_v≥α}; then α r(S)≤R(z)≤t by monotonicity of rank. Also Σ_{v∉S}δ_v x_v≤b/(1−α) for every x∈P by nonnegative deficits. Enumerate the actual retained affine projection, at most 2^r(S) profiles, solve low matching in each, and obtain legal D≤b/(1−α) on YES. Thus α=1/2 gives ≤4^k branches and D≤2b. The output near packing need not satisfy all necessary parity equations after discarded high labels are set zero; it is validated directly on original rows. No universal small k. This improves the old cardinality objective even when many actual high labels have dependent material readouts.

## Fixed exact finite controls (no retuning)

Use preceding portable actual normalized certificates for N40320 YES phase1, N40320 NO phase0, N100800 YES phase1, based on prior independently verified raw GF2/stabilizer maps. No source labels, prior exact word, source parser or bucket solver read. Opposite mixed-sign phases lie outside positive uniform theorem; prior physical weight bounds reject them independently. Compute necessary residual GF2 chart from actual rowtypes, each RHS1 even for arity2, and verify every origin/basis row identity. Chart can be a superset of physical target projection; all true targets still included. Fixed b=N/200 and α=1/2 throughout, exact same three stocks. Earlier pure low matching D=N/7 on all; previous cardinality robust LP optimum 396/5 (both small stocks) and 8563/42 (large). New rank results:

| Stock | Residual tangent dim | Full high rank | Earlier cardinality-rounded count/rank | Rank-Lovász optimum | Rank-rounded count/rank | Independent epigraph cuts |
|---|---:|---:|---|---:|---|---:|
|40320 YES1|307|19|78/19|419/25|96/19|31|
|40320 NO0|307|19|78/19|419/25|84/15|30|
|100800 YES1|772|52|200/52|14869/320|240/52|129|

Both YES stocks retain the entire high span, NO stock shrinks by four. This is a real measured limitation of this rank acquisition, not an arbitrary solver lower bound. Numerical independent-set cut generation found the stated sets. Primal rational candidates verified exactly; naïve numerical dual componentwise rationalization failed, so sparse rational elimination over numerical nonzero dual support reconstructed exact feasible duals by complementary equalities and objective. Support/pivot counts 410/410,410/410,1010/1010; max denominator bits37/42/84. Independent standard-library verifier recomputes actual affine normals, checks every cut independent and greedy final separation over ALL omitted epigraph inequalities, and exact primal/dual equality.

Dual convention: u_v≤0 for −B^Ty−δz≤−δ, u_b≤0 for Σy≤b, u_I≤0 for Σ_I z−t≤0, q_v≤0 for z_v≤1. Required inequalities −δ_v u_v+Σ_{I∋v}u_I+q_v≤0, required free-y equalities −Σ_{v∈r}u_v+u_b=0, and −Σ_I u_I≤1 for t≥0. Objective −Σδ_v u_v+b u_b+Σq_v equals verified primal t. No numerical tolerance accepted.

## Fixed cap20 actual physical decode and complete full-high NO verification

Mechanical actual rowtype checks on these stocks establish: every mixed row has one high class and two low degree1 private classes; remaining low-only rows have exact packing by restriction of preceding independently verified low bank and no interaction with the mixed private classes. Thus any high packing on high-only rows backfills mixed rows not covered by a high via one private low class, and low-only rows by the fixed packing. All such rows exactly covered, D equals weighted uncovered high-only rows. This specialized scorer is verified on the actual tables before use, not assumed for arbitrary instances. High-only rowtype counts 80 and 200. Enumerate complete projected affine image using Gray code if projected rank≤20; discard any profile with high-only row count>1. Compare actual weighted uncovered mass, backfill original physical classes. A restricted profile can violate full parity after unretained highs are zeroed, but still yields verified packing.

* N40320 YES1 rank-rounded all96 high labels, rank19: all524,288 profiles,24 packing-compatible,6,317,472 high-row tests. True actual W13,440,D0, original 40,320 rows independently checked. Physical material 0/1-byte word SHA-256 4522d0a00dfc0079e4cb6c51e25bd79255ae73ab8e9a5127e8c46e6cea040be6.
* N40320 NO0 rank-rounded84 labels,rank15: all32,768 profiles,16 packing-compatible,363,884 high-row tests. Best restricted actual packing W13,320,D360; original 40,320 rows independently checked. Physical word SHA-256 6bbdf37aff4a8231cb39188e41e8364fc0e8f670886aa2c6499e79133a4f05bd. This is a legal near word, NOT a global optimum or exact-NO certificate by itself.
* Separately, same fixed cap20 and no threshold change, complete ORIGINAL full high projection rank19 on NO0: all524,288 profiles,4,850,144 high-row tests, ZERO packing-compatible. Every true exact word induces one of these full projected profiles. Every high-only row has odd count under full projection (not under truncated retained profile), and exact targets in particular have count1. Thus this proves exact NO of original actual branch; the prior verified phase map exhausts admissible phases for this NO stock. Neither exact NO nor restricted D360 implies a fixed positive gap.
* N100800 YES1 rounded rank52 exceeds fixed cap20: physical rank decode UNKNOWN. Prior actual low D14,400 still available, no improved word claimed.

No known source word or previous exact witness read. All finite stocks, not growing-girth or fixed-gap extrapolation. This independent complete high projection is a conditional exact solver on these finite actual charts, not NP⊆QP/BPP.

## Portable exact replay package

Each rank certificate references preceding actual normalized rowtype/multiplicity certificate by SHA and stores exact high normals, independent cut sets, rational primal and reconstructed exact dual. No private path strings or hidden supplied witnesses.
- graph_3747_rank_40320_yes1_exact_certificate.json SHA ce164c6db5653647c62ea806ffed358fd5c7e97295fa4e66c0cbfccd3b32d297
- graph_3747_rank_40320_no0_exact_certificate.json SHA 0bbe316fd9e43b52d77f739d27420e62190367517f332c2862f8feac72c06a88
- graph_3747_rank_100800_yes1_exact_certificate.json SHA c08b2c3cd4a26fcc6b77fc748d57640e8bbb0e93651423adb27cae4abb5223d5
- graph_3747_rank_replay.py SHA cfa6875c5b984323ac3bba650a517a231e270910af660f57eee4de62b8e36019

Usage: python graph_3747_rank_replay.py NORMALIZATION_CERT RANK_CERT [--decode | --full-decode]. Python standard library only, exact Fraction and integer Gaussian arithmetic. It reconstructs actual necessary chart, tests cut independence, checks all LP primal/dual constraints and greedy final separation, and optionally decodes fixed cap20 after verifying the specialized mixed/private structure. Prior normalization verifier separately checks actual physical raw/map provenance. Replay outputs selected anonymous class IDs for optional physical backfill, not a supplied target. All three exact certs pass.
- graph_3747_rank_40320_yes1_replay.json SHA 3ceb8bf42242cd6b5e126ac3043fb114049c5b60e125728c177ef48ccff23041
- graph_3747_rank_40320_no0_replay.json SHA 9968f7b52636b06b1893d426f0133a35da35c8456396eddd04cd3729af720e5e
- graph_3747_rank_40320_no0_full_replay.json SHA 66f479ad27f8a4b46ab96c925c1eb4b9c95b65cd04d9e65dcb00868c46976386
- graph_3747_rank_100800_yes1_replay.json SHA de6f60b8a90efaf42fae8d201149044d97e325f2384b26f5ceb3445b52a07214

The Lovász extension itself and represented matroid greedy/separation are standard. New result is their exact physical near-recourse rank-objective combination and actual complete fixed controls. No universal retained-rank bound, no generic fixed-gap algorithm, no arbitrary NP inclusion.
