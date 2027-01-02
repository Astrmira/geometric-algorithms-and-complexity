# Weighted one-forest direct count by exact box substitution

Use the strict consistent three-order model, cyclic role chains and compatible degree body of the unit one-forest theorem. A weighted macro root x now has positive integral role widths w_0(x), w_1(x), w_2(x). A role-chain length is the sum of its widths; its degree box includes all positive integers up to that sum, as in the weighted macro construction. Let Vol D be the body volume, equal to the count of its positive integer degrees for integral weights. Assume its opposing order N_1 (defined by c increasing, d decreasing from descendant toward ancestor) is a rooted forest. Suppose w_1(x)=1 at every nonleaf. At leaves w_1 is arbitrary.

**Theorem.** Vol D >= sum_x w_0(x) w_1(x) w_2(x). No restriction on the integral positive role-0 and role-2 widths. This does not require a actual additive stock; only weak consistent ranks, so in particular applies whenever an actual stock has these macro ranks.

## Full-box unit fibre

For positive integers (u,v,w), build v copies of an N_1 chain of uw distinct unit roots. Inside a copy let d ascend, c descend, and choose a in w increasing blocks of u successively decreasing values within each block. The maximum role-0 chain length is u (decreasing a along d ascent stays within one block), the maximum role-2 length is w (increasing a can select at most one per block), and N_1 is a total chain. Its role-1 width is one. No pair increases in all three ranks because c,d disagree.

Between copies, arrange c and d increasing and a decreasing, so every cross pair is role-1 comparable (and only role 1). This keeps consistency and N_1 a disjoint union of v chains. The overall three unrestricted widths are exactly (u,v,w).

For v=1 the compatible body is entirely at middle degree 1, and it has all uw outer pairs: the map x -> (S_0(x),E_2(x)) of longest role-0 starting rank and role-2 ending rank is injective since every pair is comparable in exactly one of those two roles, and the two chains are compatible at x, extending by the third singleton. There are uw roots and at most uw cells. For v>=2, a length-u role-0 chain in the first copy and length-w role-2 chain in the last copy are automatically compatible in rank a; select a role-1 antichain from their last/first endpoints and arbitrary single roots of all intervening copies. Its length is v, satisfying both shared cuts since different copies have strict c,d order. The full maximum triple occurs, and down-closure gives the whole [1,u] x [1,v] x [1,w] degree box. Consequently each fibre has exactly uvw unit roots and exact full body equal to its weight box.

## Lexicographic replacement is exact

Replace each root x by a fresh such fibre of widths (w_0(x),w_1(x),w_2(x)). In each of the three ranks, substitute the fibre's own order within the consecutive slot of x while preserving all strict inter-fibre ordering. Inter-fibre pairs inherit macro consistency and intra-fibre pairs preserve fibre consistency; hence the expanded unit model is consistent.

Contract any expanded compatible triple of chains onto macro roots. Each role can visit a fibre in only one contiguous subsequence, since both rank orders of that role put fibres in blocks. Distinct visited macro roots form a compatible macro chain, and its weighted length is at least the original length by each fibre's unrestricted role width. Thus the expanded body is contained in the weighted macro body.

Conversely take any compatible macro triple of chains. For every visited macro root select the full-width local chain in each role in which it occurs. If one or two roles are present, use those roles of a full local maximum triple; if all three, use the full triple. Concatenate the selected local chains within each role in macro order. Across distinct roots, strict macro compatibility of the shared cut persists for arbitrary members of the two fibres. If adjoining roles share a macro cut root (equality of ranks), their corresponding local cuts are compatible by the local maximum triple. No other cut restrictions occur. This realizes all three maximal macro weighted sums simultaneously, and hence the whole macro degree box by down-closure. The bodies are exactly equal.

The expanded N_1 remains a forest. For a root in a fibre at x, its ancestors comprise its own fibre ancestors and all roots of fibres at strict macro ancestors. Such strict macro ancestors are nonleaves, so each of their fibres is a single N_1 chain by w_1=1. Those ancestor fibres are wholly ordered under the original macro ancestor chain of x. Any intra-fibre ancestors also form a chain. Therefore every expanded upper ideal is a chain. Applying the unit one-forest theorem yields Vol D >= expanded root count = sum_x w_0(x) w_1(x) w_2(x), completing the proof.

## Real-width base consequence

In particular if w_1 identically 1, the result holds for arbitrary nonnegative real w_0,w_2. First scale these two axes independently to make positive rational widths integral, apply the result and divide by their scaling products. Extend through continuity: the weighted body is a finite union of axis-aligned boxes anchored at the origin, with each side a sum of finitely many root widths. Its volume depends continuously on all widths (each individual box does, and inclusion-exclusion of finitely many boxes gives union volume). Zero widths follow by a limit of positive widths. This version is the base for a separate monotone-weight extension; no nonleaf width above one is claimed here.

## Controls

Run `node check.js`. It reconstructs all 180 fibre boxes with widths (u=1..6,v=1..5,w=1..6), checks all individual role maxima and original positive cut-table counts. It then generates 1,400 random consistent forest macros (n up to10), assigns integral weights as in the theorem, expands lexicographically, checks consistency and every expanded local-one condition, and independently recomputes both weighted macro volume and expanded exact degree count. The proof does not depend on these tests.
