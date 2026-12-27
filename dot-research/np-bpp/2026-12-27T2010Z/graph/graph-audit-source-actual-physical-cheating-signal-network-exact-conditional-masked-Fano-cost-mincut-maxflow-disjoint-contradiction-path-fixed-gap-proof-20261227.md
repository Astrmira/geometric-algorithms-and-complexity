# Exact cheating-aware physical MinSAT by true signal-network conditional costs and maxflow contradiction paths

## 1. Actual local cost tables, not asserted MaxSAT preservation of hard aliases

The earlier actual affine/graphic source owner theorem gives a consistent hard-equation backfill upper and physical bad-sink lower. These need not coincide: paying some hard equation can sometimes reduce many semantic defects. Here a genuinely recognized source network has exact CONDITIONAL physical local cost tables, so we optimize this cheating possibility instead of assuming hard rows stay true. The unary/pair graph-cut principle is classical and was used previously in C4/C7 region-response frameworks; the new content is the actual masked Fano source module conditional table including arbitrary local XOR cheating, the signal-network physical proof certificates via maxflow, and a strict connected nonempty-gap proper source carrier. No assertion that arbitrary hard source admits such a decomposition.

The following actual proper signed OR3 gadgets have explicit conditional cost (ordinary number of false original rows). Each owns disjoint real rows and private variables except its stated shared signal root(s).

### (a) A marked masked-Fano module with shared signal bit s

Take the preceding true masked Fano source module: seven local bits x_u, seven private mask bits t_i (one per Fano line), 21 separate occurrence bits p_{i,u} and seven actual complementary NAE pairs on the per-line p triples. For each occurrence enforce p=x_u+t_i by four proper signed OR3 rows for its parity equation, except ONE marked occurrence on a designated line whose equation is replaced by two actual XOR blocks

    h=x_u+t_i,
    p=h+s,

with fresh private h. Each XOR block exactly enforces its parity at zero defect. Count 36 local variables (7+7+21+1), excluding the shared s, and 22*4+14=102 original proper signed rows.

For fixed s=0, if EVERY owned row true then all actual XOR equations hold and the true NAE relations reduce to monotone Fano lines on x (local t cancels). Impossible. Therefore any word with s=0 pays at least one actual module row, even if it cheats on the XOR equations. Conversely color the marked line monochrome and its complement opposite; by the already audited Fano cap/line argument every other line mixed. Set all local masks/derived bits consistently, satisfying every XOR block. Exactly one original complementary OR row of the marked line false, so true physical optimum for s=0 is one.

For fixed s=1 the same semantic colouring becomes all NAE true: the marked occurrence is flipped relative to its other two line bits, making that line mixed; all others unchanged. Again solve all XOR equations consistently, giving original physical defect zero. Thus the exact conditional physical cost table, allowing arbitrary local cheating, is

    f_M(s)=1-s.

True conditional witnesses exist at both boundary values as described. The strict YES comparison flips the corresponding literal sign in BOTH complementary rows of the marked line, preserving their complementary pattern. That reverses this table to f_M^YES(s)=s (under s=0 the formerly monochrome line mixed, under s=1 the original monotone Fano condition restored). For the YES carrier only the verified s=0 zero witness is needed.

### (b) Pin-to-zero gadget

For one actual signal bit s and two fresh private bits a,b, own four proper rows

    (NOT s OR ±a OR ±b)

using all four independent sign choices. If s=0 every row true regardless of a,b. If s=1, for every a,b exactly one of the four remaining two-literal sign patterns false. The exact conditional cost is f_P(s)=s, and any private assignment attains it. This is not an arbitrary hard pin assumption: paying its one physical row is legal in MinSAT and is included.

### (c) Equality edge gadget

For two distinct actual signal bits s_u,s_v and two fresh private guards g,h own four proper rows

    (NOT s_u OR s_v OR g), (NOT s_u OR s_v OR NOT g),
    (s_u OR NOT s_v OR h), (s_u OR NOT s_v OR NOT h).

The first pair existentially enforces the indicated binary implication at zero defect; if that implication false exactly one of its two real rows false independent of g. Likewise second pair. If s_u=s_v both implications true, all rows true. If unequal exactly one implication false, exactly one physical row false. Thus exact conditional cost f_E(s_u,s_v)=[s_u!=s_v], all private assignments attain. Arbitrarily breaking equality costs precisely this one actual row, not a fixed prohibitively large penalty.

All rows in these gadgets are ordinary proper OR3, all private auxiliaries distinct except their declared uses. They are allowed to be paid as original source rows.

## 2. Signal-network true physical objective and exact mincut

Take an actual undirected multigraph of shared signal variable IDs. At vertex v attach m_v copies of a monotone marked masked-Fano module of (a) and p_v pin gadgets of (b), using that single actual signal bit as their only exposed variable. For every actual network edge attach one equality gadget of (c) between its two endpoints. All actual row owners are disjoint across gadgets; private roots never occur elsewhere. For multiple edges use fresh private guards and distinct row IDs. The network may have any size and structure; vertex multiplicities and degrees must be bounded if claiming bounded occurrence.

For any FIXED actual signal bits s, each gadget cost is at least its proven conditional table even if one cheats on its local XORs/guards. Choices of private witnesses are independent given the signals, so the sum of those conditional minima is attained simultaneously. Consequently exact physical MinSAT cost of the entire ACTUAL source equals the minimum over signal bits of

    E(s) = sum_v [m_v (1-s_v)+p_v s_v]
           + sum_{actual network edges uv} [s_u!=s_v].

This is not a relaxation or an approximation to original physical objective. Solve by ordinary s-t mincut: let super-source side mean signal bit zero and super-sink side bit one. Source-to-v capacity p_v (paid when v on sink side), v-to-sink capacity m_v (paid when v on source side), each undirected network edge unit capacity (two opposite directed arcs if required). Cut cost exactly E(s). Integral capacities, standard polynomial maxflow/mincut. Backfill the cut signal assignment by each actual local table witness, then verify every original physical row. Hard equality and pin violations are included in the optimizer and may be cheaper than retaining former consistent chart. No false claim that a SAT-preserving parser preserves arbitrary weighted MinSAT automatically; each conditional table was independently established even with cheating.

Nonnegative integer multiplicities here model actual physical repeated gadgets with separate owners, not arbitrary fractional penalties. Signed YES module replacements have unary cost reversed as proved, and the two terminal capacities can be adjusted accordingly. More general genuinely verified unary tables or submodular pairwise physical tables could use standard graph-cut framework; not required for this theorem.

## 3. Integral maxflow as true disjoint physical contradiction packing

The network LP dual has a direct physical interpretation, even without trusting the mincut objective calculation. Take an integral maximum flow from super-source to super-sink. Cancel opposing flows on each pair of arcs representing an undirected equality gadget (this changes no net conservation/value); decompose the resulting nonnegative integral flow into unit source-to-sink paths and cycles, discarding cycles. Since each physical equality edge has unit total usable undirected capacity after cancellation, no two unit paths share its actual edge gadget. Multiple copies of a terminal capacity correspond to distinct actual pin/module owners; associate each path's source terminal capacity unit to a different pin gadget at its first vertex and sink terminal capacity unit to a different marked module at its last. Vertices can repeat across different paths, but actual physical owner rows cannot. A path of zero intervening network edges (pin and module at same vertex) is allowed.

For each unit path take the full actual original rows of its chosen pin, every actual equality gadget along that path, and its chosen monotone marked module. This is an intrinsically UNSAT physical subformula: if all these actual rows true, the pin forces its signal to zero, each true equality propagates zero along the path, and the final marked Fano module at s=0 has no all-true word. This contradiction holds irrespective of arbitrary cheating outside its counted support, or which local equation one might prefer to violate. Distinct flow paths give row-disjoint such actual contradictory subformulas (though sharing signal variables is harmless). Thus every physical source word violates at least one actual row per integral flow unit, true lower equal the maxflow value. Combined with mincut backfill upper, get exact physical optimum. This is a concrete physical-support interpretation of the ordinary cut dual, beyond just a lower computed from one hard-affine chart. No generic contradiction packing integrality claim outside this verified signal format.

## 4. Actual mechanical parser for the declared source family

One can be given the verified gadget partition, but on the explicit carrier below its signal network can also be acquired by actual local occurrence checks, without semantic labels.

- Equality: group actual rows on a common unsigned triple. The two-row pattern with the same two signed literals and opposite signs on one private guard, verified guard occurs only in those two rows, is exactly an implication (binary OR) with conditional minimum 0/1 physical cost as above. Pair two such binary patterns of complementary signs on the same two signal IDs to form the equality gadget; check actual row/guard ownership disjoint and correct orientation. On the constructed source these scopes are unique two-row groups. Ordinary complementary NAE pairs have all signs reversed, not just one private guard, and four-row XOR groups aren't these two-row groups. In an arbitrary ambiguous raw inventory reject unsupported grouping or use only independently verified disjoint candidates, not assume role names.
- Pin: a four-row scope with one fixed negative literal and all four sign patterns on its two other roots, verified private other roots exhaust their occurrences. This is exactly (b), distinct from a parity block (whose forbidden truth tuples are a parity class and each variable has two signs each). Record actual pin variable as signal.
- All actual endpoints of verified equality gadgets and true pin variables can be marked as signal roots. On the declared connected path carrier below this identifies every signal, since everyone is incident to the equality path. Delete only the verified equality/pin owned rows and their private guards/spares. In the remaining incidence graph, remove the signal vertex nodes for connectivity analysis but keep all their original rows and signs marked as boundary incidences. Remaining local module components have disjoint private variables; require they meet exactly one identified signal variable each, and every residual physical row belongs to one checked component. If a component has multiple or no boundary signals, this specific parser does not license its claimed unary type; separately verify a table or return UNKNOWN.
- For each such component compute its actual CONDITIONAL table at s=0 and s=1 by the earlier true XOR-block and graphic NAE parser with the given signal bit fixed. The explicit masked Fano component has exactly its 22 actual XOR groups and seven complementary NAE pairs; after fixing s the affine chart and true difference normals recover K7 as before. If s=0 monotone case, C3 exact bad-sink proof gives no zero-defect word on that local owner inventory, and a one-false-row consistent physical witness; no-zero plus one-upper proves actual conditional cost one even under arbitrary local hard cheating. If s=1, true zero backfill proves cost zero. The signed YES comparison reverses these cases. The exact table is verified, not inferred merely from a syntactic module signature or presumed all aliases satisfied. General local components can be accepted only if their true physical conditional tables independently verified, not only hard-affine opt estimates.

Thus the intended raw gadget image is mechanically recognized through exact local row/occurrence checks and the preceding conditional graphic/source theorem. It does not assert arbitrary source formula can be parsed into independent unary/equality modules. On a verified partition all original physical rows are owned exactly once; local table and network mincut are then exact.

## 5. Strict connected bounded-occurrence fixed-gap carrier: P-M-M path

For L>=1, take a simple path of 3L actual distinct signal vertices in the repeated order

    P_1, M_{1,1}, M_{1,2}, P_2, M_{2,1}, M_{2,2}, ..., P_L,M_{L,1},M_{L,2}.

At each P vertex attach one actual pin gadget (b). At each M vertex attach one actual monotone marked masked-Fano module (a). On every path edge attach one actual equality gadget (c). All private source variables distinct across all gadgets. Actual source counts:

- 3L signal roots.
- 2L marked modules, each 36 private real variables +102 real rows, totaling 72L variables and 204L rows.
- L pin gadgets, each 2 private variables +4 rows, totaling 2L variables and 4L rows.
- 3L-1 equality edges, each 2 private variables +4 rows, totaling 6L-2 variables and 12L-4 rows.

Hence exactly 83L-2 actual variables and 220L-4 actual proper signed OR3 rows. All original rows distinct because private labels separate gadgets and local XOR/NAE/pin/equality groups use their specified distinct sign patterns. Physical incidence connected: each mask module core connected by Fano incidence and its private mask/XOR path, attached to its signal by the marked XOR equation; pin attached to its P root; equality pair rows connect adjacent signal roots and their private guards. Each signal root occurs four times in its terminal gadget (pin or marked final XOR block) plus four per incident path-equality edge, at most twelve. Other module x,t occur twelve times, p six, h eight; pin private bits four and equality private guards twice. Thus max degree <=12 uniformly. This is a genuine ordinary bounded-occurrence proper source, NOT balanced exact-five or native logarithmic girth.

The fully consistent hard signal choice would force every s=0 (pins and equality all true) and incur 2L marked module defects. But the actual physical optimum is only L: choose every signal s=1, then all equality gadgets and all marked modules truly satisfy; exactly one actual row false in each pin gadget, defect L. Conversely for each block take the contradiction subformula consisting of P_i's actual pin, its adjacent P_i--M_{i,1} equality gadget, and M_{i,1}'s actual marked module rows. All these L supports row-disjoint, and if any were all true the pin/equality would force its impossible marked Fano at s=0. Thus every full physical word costs >=L, even if it varies signals or cheats inside gadgets. This exactly equals the cut upper and is the maxflow witness (one direct flow path per such adjacent pin-module pair). In particular an approach that only optimizes NAE defects with all signals hard-fixed to zero overestimates true physical optimum by factor two on this family.

For the strictly matched YES family, replace every marked module by its one-literal sign-flipped complementary-pair variant of (a). Under all signals zero, all pin/equality gadgets and all these modules have genuine zero witnesses. All physical variable and row counts, bounded occurrence and connectedness unchanged. Thus we have nonempty exact YES versus true fixed-gap NO family, with all-ordinary row count gap

    L/(220L-4) >= 1/220

for L>=1. This is a verified recognized structured source class, not a universal NP-hardness reduction or claim that arbitrary source cost can be represented by this network. Local masks/projection truth and exact conditional costs are real, so the mincut and integral physical contradiction packing operate on actual original row objective, not on a simulated semantic optimum.

## 6. Scope

This exact source network shows a genuine MinSAT optimization of physical equality/pin cheating, beyond a consistent hard-affine upper and disjoint lower with potential gap. Classical unary/pair graph-cut composition is credited, as are C3's masked/graphic Fano truth and actual supporting-row lower ideas. The actual conditional cost table verification and row-disjoint maxflow proof paths make the physical conclusion rigorous under arbitrary local cheating. No generic module parser or source graph cut structure assumed, no balanced-five/native girth assertion, no new stock retuning or NP inclusion.
