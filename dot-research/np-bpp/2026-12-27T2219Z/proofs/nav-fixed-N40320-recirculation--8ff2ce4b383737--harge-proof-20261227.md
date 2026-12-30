# Actual local recirculation block cross-field robust charges: three physical mod3 count identities, exact GF2/F3 distinct-owner signature decoding and compact pair representatives

**Scope.** Fixed actual N40320 raw-only ordinary cubic inventory, SHA 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. Actual 48 disjoint recirculation blocks previously recovered from physical graph structure and fully verified, each600 materials/576 owned rows, only72 exposed b_D labels occur in exterior rows. Prior local finite certificate proved every clean block has all72 actual Z bits1, and b_D=0. Here improve all-word robust charge using actual modulo-three conservation and a conditional stronger per-mask support bound using full GF2 dependency signatures. No near-word chart assumption, no source/target, no fixed-gap proof. Exact lower from signature systems only, not claimed actual minimum when a signature representation exists.

## 1. Three actual integer conservation congruences, no single physical failed row per block

Use same verified actual block groups:
- T1,T2 = signed row residual sums on two private twin cubic graphs, each72 actual rows, each common Z labels72.
- P = signed residual sum on72 actual pair rows z+b_C+b_D.
- C = signed residual sum on72 H cubic rows, boundary b_C.
- M_C,M_D = signed residual sum on the two nonterminal H perfect matchings of the same 144 private c vertices with respective boundaries b_C,b_D (72 each).
- J = signed residual sum on the two J cubic graphs,144 rows total, each private c vertex labels one such row.

Each signed residual is actual row selected count minus1; may be -1,0,1,2. Do NOT assume odd. Write A=#z0, I=#b_C1, E=#b_D1, U=#selected nonterminal H private c, W_Tj, W_C, W_J the actual selected counts of each indicated private set. Exact integer material incidence sums give

```
T_j = 3 W_Tj − A,
P = I+E−A,
C = 3 W_C + I −72,
M_C = U+I−72,
M_D = U+E−72,
J = 3 W_J+U−144.
```

Eliminate counts modulo3. All actual binary words, EVEN ARBITRARY integer words, satisfy
```
T1−T2 = 0,
M_C−J−C = 0,
M_D−J+T1−P+C = 0              (mod3).
```

The actual row-layer columns in F3^3 (all nonzero) are T1:(1,0,1), T2:(-1,0,0), P:(0,0,-1), C:(0,-1,1), M_C:(0,1,0), M_D:(0,0,1), J:(0,-1,-1). These are necessary true linear *count* congruences on original physical row residuals. Direct independent script verifies for all48 blocks and each congruence that the actual original material-incidence coefficient sum is zero mod3 for each material, and constant sum zero mod3. Each of the 576 rows has precisely one of these verified columns. 144 complete actual identities, not a heuristic labeling.

Every actual non-onehot row has residual in {-1,1,2}, nonzero mod3. Hence one failed owned row alone can never satisfy these identities; **every dirty actual recirculation block has at least TWO failed owned physical rows**, regardless of every exterior bit, legal weight, or global parity. Further, two physical errors must lie in proportional syndrome-column groups: all projective columns distinct except P and M_D opposites. Thus two errors either same layer (residue multipliers opposite), or one P and one M_D (residue multipliers equal). This is exact necessary support information, not sufficiency.

Combine with previous exact proof that every clean block forces A=0 and b_D allzero, and owner-disjoint blocks. For any physical binary word:

```
number activated blocks ≤ floor(Q_owned/2),
total A ≤36 Q_owned,
total E ≤36 Q_owned.
```

No original parity assumption in this implication. D_par legal implies Q≤1.5D; arbitrary-word physical local charge factors integer. This strengthens prior72Q by factor2, still not a substantial general fixed-gap lower alone. It provides robust physical row ownership and cross-field structure for other terminal certificates.

## 2. Fixed Z mask: full GF2 left dependency syndrome and physical owner patterns

Given one actual block and a fixed actual Z mask, create GF2 augmented constraint list:
1. every one of its576 owned actual rows, require odd;
2. 72 hard pins setting actual Z labels to this given mask;
3. for each actual pair row with z=1, two necessary exactness pins b_C=0,b_D=0. These are SOFT for noisy words, not hard constraints in arbitrary physical conclusion.

Let M be coefficient matrix and rhs b of this full system. Complete exact GF2 elimination with row-provenance gives a full independent left dependency basis w_i. Each zero coefficient row records unique newest original equation coefficient, hence independence and exact left-nullity dimension #equations−rank. Directly XOR all actual equations for every dependency to verify coefficient zero and its rhs bit. Let c_j=(w_i[j])_i be the full GF2 signature column of equation j, and target t=(w_i·b)_i. For ANY actual local binary word with given Z mask, its equation violation vector epsilon must satisfy xor_j epsilon_j c_j=t. Hard Z pins are satisfied by definition. This is exact parity necessity regardless of count3 failures and even rows.

Combine this binary syndrome with the zero syndrome of three actual mod3 identities §1. Use finite abelian product GF2^k × GF3^3, with desired (t,0). For each physical OWNED row define its possible nonzero contribution signatures, charged one physical bad owner:

* Ordinary row with true selected count k∈{0,2,3}: GF2 contribution c_row when residual k−1 odd, zero for k=3; F3 contribution (k−1) times its actual layer column. When actual fixed z lies in that row, omit impossible counts (z=1 prohibits count0, z=0 prohibits count3). No additional restrictions are assumed.
* Inactive actual pair z=1 with soft pins: selected (b_C,b_D)=(1,0) or (0,1) is count2, contributes c_row xor c_corresponding_pin, F3 layer col. If (1,1), count3 contributes c_pinC xor c_pinD, F3 twice layer col. Actual (0,0) exact zero. Thus two broken pin equations never charged as two physical row owners. Active pair z0 carries ordinary allowed count0/2 contributions.

An actual arbitrary physical word therefore supplies a representation of (t,0) as sum of at most ONE listed signature per each dirty physical owner row (and no other contribution). Count3 with zero GF2 may still have nonzero F3; no physical failed row counted twice. Thus the minimum number of distinct owner labels representing target is a lower bound on actual Q in this fixed-Z block. Signature feasibility need NOT imply any actual word (row count compatibility ignored beyond local possibilities). Any nonzero F3 column already precludes a one-owner representation.

## 3. Complete up-to-four-owner meet-in-middle with exact small disjoint pair representatives

A signature includes its true owner ID, an actual allowed type, GF2 bits and radix3 encoding of F3^3; all arithmetic exact. Search distinct owners only. First check all singleton and all two-owner target sums by dictionary complement. For three-owner test, iterate every pair of distinct owner options and test its complement against singleton dictionary, keeping at most three distinct owner representatives per signature (sufficient to avoid up to two forbidden owners). For four-owner, while scanning pairs find complementary pair signatures with disjoint owner sets. A candidate cost4 is only minimum if full three-owner scan found none. If cap encountered, report proven lower only from completed shorter tests, not infeasibility.

**Compact robust exact pair-query lemma (new elementary efficiency).** For any signature's pair family of 2-element owner sets, we need preserve existence of a pair disjoint from an arbitrary forbidden owner set F of size≤2. Start with first pair {a,b}. For each x∈{a,b}, maintain I_x which is intersection of all pairs avoiding x, with special marker None if no such pair yet. Keep a new pair only when one of these intersections changes (None→that pair; otherwise decreases), plus first pair. This preserves both intersections exactly. At most 1+2·(1+2)=7 pairs retained, since each I once initializes to size2 then decreases at most twice. For correctness, any F hitting all pairs necessarily meets first {a,b}, choose x∈F∩{a,b}. If I_x=None, all pairs contain x, so F hits all. Otherwise F must have another owner in I_x to hit ALL pairs avoiding x. This criterion depends only on preserved first pair and intersections. Thus F hits all family iff it hits all retained representatives. Equivalently a disjoint pair exists iff one of at most7 representatives is disjoint. No generic assumption about signature equality owner lists, this proves exact group capacity with compressed memory. Pair option data kept along representative so actual owner signature witness can be checked.

Streaming 4-owner query checks a current pair against representative bank of previous complementary signatures; whichever of two genuine disjoint pairs arrives later, the earlier bank contains a valid disjoint representative. If a candidate4 found, continue complete pair scan for any 3-owner representation; no need store further pair bank. Thus complete through4 exact despite compressed bank.

## 4. Fixed30 already parity-excluded actual masks: quantitative lower result

Explicitly authorized diagnostic on the 30 actual exact-twin active Z masks previously excluded specifically by local GF2 contradiction in separate verified local projection (NOT all arbitrary Z masks and not new mask search). Each mask is fixed as supplied, so every physical word with it satisfies hard Z pins, EVEN if its twin or pair rows are dirty. Cases outside these 30 masks not tested here; the all-domain dirty≥2 theorem §1 applies independently to all.

Predeclared exact distinct-owner search through4, total50m pair tests,180s cap. Full local dependency basis (not merely one chosen parity proof), actual original owner mapping, exact inactive-pair grouped option logic, exact mod3 row column verification; all candidate sums independently checked directly. No source and no target. No retune.

Result COMPLETE, all48 actual block mod3 algebra verified (144 identities), all30 masks checked:
* 22 exact signature minimum2 (found a two-owner representation, lower Q≥2; this is NOT a real physical word).
* 1 exact signature minimum4 (block22 with A=48 mask), so any actual word with that fixed mask has at least4 failed owned rows.
* 7 excluded every representation through4 distinct owners, so Q≥5 on each corresponding fixed mask.
* No UNKNOWN, 9,858,441 actual distinct-owner pair tests over total, about24.68s, no cap. Canonical full compact sorted-key result SHA 7f2bbde837b9334e52d9373dd13b613be1a8709a1b44fb09b05f357ab807a8db.

Most high all-active A72 masks have symbolic min2; no stronger uniform charge claimed for them. No global small-error lower beyond true local implications. These finite mixed-mask stronger charges can supplement a terminal analysis using actual specific boundary activity rather than mere counts. We do not identify a signature representation with a feasible actual word.

## 5. Frozen actual complete bank and replay

* Main replay `nav-fixed-N40320-30-active-mask-GF2-F3-distinct-owner-signature-MITM-replay-20261227.py`: CLI original raw JSON, actual Graph recirculation block map, actual twin region map, eight prior actual local projected-mask data arrays; read-only. Full deterministic mask list and actual mod3 identities checked. Search preserves owner IDs.
* `nav-fixed-N40320-30-active-mask-GF2-F3-distinct-owner-signature-MITM-summary-result-20261227.json`: 30 exact mask lower/status entries and measured hashes.
* `nav-fixed-N40320-30-active-mask-GF2-F3-distinct-owner-signature-complete-bank-manifest-20261227.json`: all30 full exact banks, actual equations labels, entire dependency basis, target syndrome, all physical owner pattern signatures, candidate representation indices if any. Each compressed bank canonical JSON SHA and base64 SHA; manifest directs reading existing three grouped array fragments or ordered text chunks. Total762,180 base64 chars. Decode individual bank base64 then zlib as described. No source artifact.
* Prior actual local all48 clean-pin theorem, block map, exact twin menu result, projection proof bank and four exception actual checks frozen separately.

This is a true physical combinatorial robust charge plus exact owner-sparse syndrome lower on specified actual fixed masks. Retain limitations: other Z masks not tested, exact signature minimum is a relaxation lower not actual optimum, no hidden global rank guarantee or NP inclusion.
