# Single-exact bent-column theorem with dynamic neutrals in exact-free rows

## Statement

An actual finite GP no-four-cap legal two-bit stock with weak zeros in all regular rows, saturated tail, e<=D on regular vertices (or valid padding), and at most one exact per regular row satisfies W<=D+1 under the following weaker replacement for the earlier no-positive-Sfree/Egap-neutral hypothesis:

* Rows containing an exact contain no positive-offset S-free/E-gap neutral.
* In an exact-free row that has a positive S-free/E-gap neutral in its actual filled low-offset prefix, the first such neutral possesses an admissible genuine weak expiry (a cup to h_R of length R-lambda, with lambda+2<=R<=e+1). Later neutrals of that row need no such extra assumption to serve as reserve anchors; only the first is used.

There is no restriction on fees, exact offsets, or existence of weak expiries for actual exacts: the latter are classified locked or unlocked and use the bent-column method. This theorem combines that method (../es-no4cap-single-exact-bent-column/proof.md) with dynamic reserves (../es-no4cap-neutral-reserve-general-locked/proof.md). It permits unlocked exact rows, locked exact rows, and exact-free neutral-reserve rows simultaneously.

## 1. Advance reservation of potential neutral tails

Choose, in each eligible exact-free row, its first positive S-free/E-gap neutral in the actual occupied low prefix as the sole potential reserve w. Treat the entire tail strictly after w as **reserved against direct column payments now**, whether or not this reserve will later activate. This is merely an accounting convention: no physical credit is spent and no native debt generated until activation. Its anchor has a valid actual weak lock by hypothesis.

Locked exacts allocate base tails in their own rows as before. Unlocked exacts allocate their whole bonuses to genuine terminal bent-column gaps using the already proved algorithm. If a terminal column group lands inside either a locked exact's base tail OR a potential neutral reserve's tail in a row s, redirect it using the same genuine predecessor argument. Let p be that saturated local anchor (the locked exact or potential neutral), e_p<c and actual column predecessor z in row s-1,e=c. Were z before p, the original unlocked source's true type1 bent path followed by z→p and p's actual tight expiry would yield an admissible weak expiry for that source, contradiction. Therefore z after p, its actual lock applies and supplies a future witnessed-debt expiry R>=s+2. The whole group mass at most beta_(c-s) becomes one virtual-origin debt at effective (s,c) with actual immutable witness z. It no longer spends its original physical hole.

This conversion is used even if the neutral reserve later remains inactive. Its debt remains a genuine redirected direct obligation, not a new native payment. If reserve activates later, that missing slot may then pay its genuine base/reserve vacancy credit without overlapping the redirected direct group. Thus all potential reserve tails are protected in advance against direct payment reuse.

Every effective origin row is now either a locked exact row or an exact-free potential neutral reserve row. All original direct source rows contain an unlocked exact, so these three categories remain disjoint. Every virtual origin slot is actually missing, distinct from any native occupied witness slot.

## 2. Terminal native/virtual debts and dynamic reserves

Advance the same actual reflection routing, rerouting at an encountered locked local exact and not rerouting at an unlocked local exact. Any occupied terminal target forced E-gap is a true double unless its row is an exact-free row containing Sfree/Egap neutral. For each terminal debt use its absolute endpoint k and pay the corresponding occupied target or first missing gap as in the single-exact theorem.

In every row the effective-origin table has at most one baseline-sized debt per pair (y,b): locked exact base tails and potential neutral reserve tails are disjoint by rows; virtual-origin debts use only their actual missing slots. When a neutral reserve activates, there is **no actual exact in its row**, so all new native witnessed debts are baseline-sized beta, with no mass-2 endpoint. They occupy genuine actual native slots, distinct from the already generated virtual debts. All newly created expiry rows strictly advance because the neutral reserve possesses a genuine saturated-source weak lock. Thus the pointwise capacity estimate remains valid at every terminal row, even after activation:

    fixed absolute e demand <= sum_{y<=r-2} beta_(e-y) <= beta_(e-r)/2.

For each first-gap destination, summing over all e at or above the gap yields <=its beta, before combining any genuine direct hole payments.

In a row with a potential neutral reserve w at offset k0, all terminal occupied demands strictly below k0 are real double payments. Combine all terminal payments at offsets >=k0 (including any later double or neutral, and the first vacant gap if used). There is no genuine direct payment to this first gap, because it is after w and its direct claims were converted in section 1. The combined demand is bounded by the sum of beta_j/2 at occupied positions starting k0, plus beta at its first gap. This is at most beta_k0 (geometric series). Activate the one neutral reserve if demand positive. Its whole tail after w sums to beta_k0; assign its actual vacancies their credits and occupied natives one beta witnessed debt each. All its actual vacant slots were previously protected against direct payments. There is no base exact-tail interval in this row, since it is exact-free. This activation occurs once, and its genuine future weak expiry means all new debts are strictly later than current row.

Other rows have no such neutral reserve. Their actual occupied targets are double, and first-hole payments jointly with any direct groups satisfy the existing bent-column single-exact theorem's combined capacity proof. This remains true with potential-reserve effective origin rows in the set of non-unlocked origins: all their per-cell debt masses are <=beta, and the original direct source rows remain disjoint. If an adjacent unlocked source contributes to a first gap, bent ordering guarantees it follows the occupied prefix and the tight-cup/cap contradiction excludes same-e terminal debt, exactly as before.

## 3. Finite conservation and no double spending

Process scheduling rows in increasing order. All original native and redirected virtual debts may be queued initially. Every later reroute and new reserve debt advances strictly; finite e bounds and unique actual or virtual origin slots give termination. Each potential reserve activates at most once.

Let B be sum of exact bonuses, V0 base locked-vacancy payments, J0 all initially generated native and converted virtual debts, and P the sum of genuine nonconverted direct payments. Then B=V0+J0+P. Let M be the total terminal mass converted to activated neutral reserves, V1 their actual direct vacancies, and J1 their new native debts. Each reserve allocation sums to beta>=its incoming M, hence M<=V1+J1. Let C denote all real terminal double/first-gap payments not converted to a reserve. By conservation and termination J0+J1=C+M. Thus

    B=V0+P+C+M-J1 <= V0+P+C+V1.

The genuine direct P and terminal C share only first-gap credits in rows covered by the previous combined-capacity proof; their joint usage is within availability. Base/reserve V0,V1 slots are disjoint and all direct column claims into them were converted instead of paid there. No double credit is used by a reserve tail itself; all converted terminal suffixes are paid through that reserve rather than independently. Hence the right side uses only actual nonoverlapping credit capacity. The weighted row identity and saturated tail prove W<=D+1.

The hypothesis separating rows containing exacts from rows containing positive S-free/Egap neutrals is essential to this argument's disjoint effective-origin and unit-native-mass estimates. We make no claim for arbitrary neutral reserves in rows with an exact, where a reserve could generate a mass-2 endpoint and share an unlocked direct source row.
