# Finite flexible column/lock debt flow: exact sufficient certificate

## Scope

This is a constructive sufficient certificate on any actual weak-anchor no-four-cap legal two-bit stock with saturated tail and all regular e<=D. It permits nonharmless no-lock exacts, mixed exact/neutral offsets, and competing direct/lock obligations. It is **not** a theorem that every such stock has a saturating flow. Its purpose is to model the currently known legal payment alternatives without imposing the false earliest-occupied diversion or false terminal witness uniqueness assumptions.

Write beta_d=2^(-d-1). The exact row identity remains: total exact bonus B=sum beta_d over exacts, and genuine credits are beta_d on vacant slots, beta_d/2 on double slots. If a finite network transports all B to these actual credit sinks without exceeding capacities, W_regular<=D and W<=D+1. All edges below are mere transportation choices between these source obligations and real capacities, so sufficiency is immediate by conservation; no hypothetical sink is introduced.

## 1. Real sinks and sources

For each regular row y, create a credit node for every vacant slot d<=D-y and every actual double of positive offset. Give it an outgoing edge to the super-sink of its exact vacancy/double credit. Aggregate the entire necessarily vacant infinite tail d>D-y into one further node of its geometric sum (2 beta_(D-y+1)). Every actual exact source q receives from the super-source its surplus beta_(e_q-lambda_q).

All direct choices are limited to the actual later same-column vacancies (lambda larger and absolute e unchanged) and actual later own-row vacant offsets. These are real credits regardless of any geometry of a column detour. A direct payment node for q connects to each such genuinely vacant sink, whose one global capacity prevents reuse. It may accept both q's own bonus and extra incoming redirected flow. This permits continuing through an occupied reserved column slot to a later real hole, which was essential in the actual 19-point early-diversion counterexample.

## 2. Tail-reserve nodes with shared capacities

Permit a reserve for every exact q, and for the first positive S-free/E-gap neutral in a row's actual filled initial prefix before any exact. The reserve has total throughput at most beta_(e_q-lambda_q); its slots run strictly after q up to the next actual exact (if one exists), or the whole tail. Each intermediate slot receives capacity beta_j; the next exact endpoint receives capacity 2 beta_j for the omitted infinite-tail remainder. All outgoing uses of each slot share that one local capacity through a slot node. An actual vacant slot may pay its real globally capped credit; an occupied slot can send flow to an actual witnessed-debt node if a valid geometric expiry exists. At a missing slot one may alternatively use its actual same-absolute-column predecessor in the immediately previous row as witness, if that predecessor is physically after q and has a valid expiry from q (defined below). This encodes the possible displacement of locked-tail payment by a column claim without making the diversion mandatory.

Allow reserve flow alternatively to use q's direct payment node. Exact source q may choose its tail reserve, direct node, or split. Neutral reserves may receive later debt flow and then use tail/direct choices. Every reserve and slot budget is shared across all its incoming paths, so no extra reserve capacity is created if several debts target it.

## 3. Actual witnessed-debt nodes and legal structural alternatives

A node (q,x,r) exists only when q is a genuine S-saturated source, x is after q with lambda_x<=lambda_q, r>=lambda_q+2, r<e_x, weak h_r physically precedes x, U(q,h_r)=r-lambda_q, and the actual backward edge score A_qx>=r. These conditions allow any actual witness-specific expiry; they are automatically covered by the previously established admissible weak-lock lemma when q possesses that stronger universal expiry. They do not assert that every q,x pair satisfies them. Every reserve native or missing-slot predecessor edge is checked against these conditions.

At such a debt node, inspect the real occupied offset prefix of row r through k=e_x-r, stopping at the first gap. Allow the following structural outflows:

* To any actual double prefix slot w after x whose exact pair ranks satisfy U(q,w)=e_w-lambda_q and C(q,w)=2 (the genuine tight cup/cap target). E_w=e_w+1 and S_w=lambda_w-1 are checked.
* To the real first vacant offset if it lies at/before k.
* If an actual exact p occurs in this prefix before x, reroute to any later valid expiry node (p,x,R), or to p's direct payment node. In the former case R>=r+2, ensuring chronological forward routing. The latter alternative permits a no-lock p to use its actual same-column/own-row free capacity instead of demanding a nonexistent genuine weak lock.
* If the first suitable neutral reserve of row r lies at/before the inspected end (or gap), allow its reserve node. Its one beta capacity prevents creating independent resources for several nominal sink payments.

The direct-to-vacancy alternatives intentionally allow competition with other reserves; no claim that a first-hole credit remains disjoint is made. The shared real sink capacity is what enforces consistency. Every debt can divide its mass among allowed destinations. In particular the network does not merge identical geometric witnesses into a single {0,1,2} cell; different source flows can share a conduit and compete globally.

All non-sink structural paths either advance scheduling row strictly or enter a direct node that only exits to actual sinks. They never cycle back to produce new source mass. The graph is finite (regular slots and actual vertex pairs, with finitely many eligible weak expiries). All capacities are exact dyadic rationals, so scale to an integer network and use standard max flow. A saturating flow provides an explicit certificate. A minimum cut of smaller capacity, if found in this **restricted structural network**, would refute its sufficiency as a universal mechanism, not refute W itself: more geometric payment edges could exist.

## 4. Controls and status

The implementation is in verify.js. It independently computes exact BigInt orientation signs, fixed-start penultimate-edge cup/cap ranks, backward actual score table, all legal labels, weak anchors and two-bit conditions, then constructs the finite network and exact Dinic flow. The compact four-fixture controls include actual failures of the earlier earliest-diversion and no-before-witness-lock mechanisms. It is intended as a rigorous certificate/diagnostic, not empirical proof of universal maxflow. The next mathematical problem is to either prove every structural cut has capacity >=B, or identify a concrete actual smaller-cut stock and strengthen the allowed payment graph.
