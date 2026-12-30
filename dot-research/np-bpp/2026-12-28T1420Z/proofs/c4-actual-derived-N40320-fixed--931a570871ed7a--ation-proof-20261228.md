# Fixed actual derived N40320 signed-objective exact minmax and type-level all-row witness

C4, parent approved ONE optimization pass after the frozen canonical sparse multiaffine decomposition/capacity census. No raw inventory, no rechart, no basis tuning, no threshold/retuning, no known target phase or target weight supplied to optimizer. Existing root-verified derived files only:
- `../../2026-12-28T1390Z/data/root-actual-YES-N40320-reduced-rank296-types-20261228.json`: actual normal_hex/offset/physical multiplicity types, necessary-pin restricted odd chart, declared d296.
- `../../2026-12-28T1390Z/data/root-actual-YES-N40320-reduced-rank296-rows-20261228.json`: actual ordered row-type triples of indices into companion types and physical row multiplicity.

## Fixed solver and exact certificate

Identical numeric ascending greedy actual normal basis, same full signed integer polynomial T=2W coalesced, same exact canonical additive/shifted product decomposition as frozen prior census. No objective comparison target is input to recursive optimizer. Ignore only entirely invisible coordinates in objective (79), assign them deterministically zero. Root active217, 309 terms including constant. Root additive split 69 components; genuine local shifted-product split dimension7 with kappa=-288, lambda24, primitive factors6 and1; child6 additive unary split. Exactly 75 terminal leaves (22 dimension1,48 dimension3,1 dimension7,4 dimension11). Every leaf evaluate all +/- phase assignments, choose exact integer min and max with deterministic smallest global basis-bit assignment tie-break. Additive extrema sum plus constant, witness bits union within disjoint scopes. Shifted product extrema combine all four minmax endpoint choices per child (eight endpoint products across two factors), account exact scalar shift/multiplier (swap min/max if needed). At each parent directly evaluate original node polynomial at composed representative; exact equality verified. Final full polynomial evaluated at extremum witness. 75 leaf calls and EXACTLY 8,748 leaf phase evaluations; no full d296 enumeration or arbitrary solving beyond this fixed algebraic decomposition.

Result independently evaluating actual type bits and multiplicities after solver:
- Min doubled T=26880, true physical W=13440 = N/3.
- Max doubled T=37440, true physical W=18720.
- Min chosen basis phase `0x4000000000000000000000000000000000000000000000`; reconstructed original-coordinate phase `0x200000000000000000000000000000000000000000000000000000000000000`.
- Max chosen basis phase `0x8504001340a8004d4099462e890e6029cbe004f357815067a63eb06a850612caef51b44ce`; original-coordinate phase `0x20500200000010c400882000001032801060901413904802330111a40ae0021e652e009414f20a1e82c0ca210818088cae3a906c84060c4`.

Reconstruct original phase by exact GF(2) linear equations given all chosen actual basis label evaluations (highest pivot elimination and increasing-index back-substitution). Verify every basis evaluation and every actual type readout two ways: original phase dot normal plus offset, and basis representation dot basis phase plus offset. Actual physical selected weight by sum type-bit times verified physical multiplicity agrees EXACTLY with T/2 for both extrema. Witness type bits for all582 distinct type entries attached in result JSON (no individual physical row stock rerun).

## Independent derived row type checks

Companion 305 distinct weighted row types. For every ordered triple of type indices (repeated type allowed because distinct physical materials may have same type), XOR of three ORIGINAL actual normal labels exactly0 and XOR of their actual offsets exactly1. Sum row multiplicities 40320. Aggregate each type's occurrences among all weighted row triples equals exactly three times its given physical material multiplicity, all582 type counts, 120960 weighted incidences. This independently checks type-level parity identity and regular count consistency in inherited actual chart.

For final min and max type bits, evaluate each weighted row's actual count of selected bits directly:
- Min selected row counts 0/1/2/3 = **0 / 40320 / 0 / 0**. All actual original row multiplicities count one, exact true YES in the inherited verified chart, D=0 and W=N/3. No parity-only inference.
- Max selected row counts 0/1/2/3 = 0 / 32400 / 0 / 7920, actual odd, 3W=N+2Q3 also checks exactly.

Scope: fixed previously verified actual derived type partition covers physical rows/materials; each physical copy of a type gets exactly its computed affine bit. These weighted checks therefore cover all physical row multiplicities by inherited partition. They do not freshly validate raw incidence identities or reconstruct ordered individual physical material IDs; no raw file touched. Exact minmax for this chart and exact YES witness are established, not generic high-girth/QP or NP inclusion. No fixed-gap NO claim. The measured small factor tree is why this particular solver fast; no favorable decomposition guarantee.

Standalone `../replay/c4-actual-derived-N40320-fixed-canonical-add-shift-product-leaf-exact-extrema-type-level-row-verification-replay-20261228.js` consumes ONLY these two already-derived JSON files. Full result `../replay/c4-actual-derived-N40320-fixed-canonical-add-shift-product-leaf-extrema-type-phase-witness-result-20261228.json` includes both exact type phase witnesses, every leaf cut rank/capacity result, parent algebraic split events and derived weighted row checks; no target phase input. This is the one fixed approved optimization pass, with separate direct row type validation.
