# Exact deletion locality and rank-cell conservation in fully saturated positive cup-cap stocks

Let P be a planar GP stock strictly increasing in both coordinate orders (all B pairs), with all its positive cups of at most a edges and caps of at most b edges. Let L be the finite lattice of downsets of [a]×[b], and suppose |P|=|L|=binom(a+b,a). The outgoing rank ideal O_p is the union of rectangles of actual first-edge pairs (u_{pq},c_{pq}), the maximum positive cup and cap edge lengths beginning with edge pq. Incoming I_p defined analogously ending at p. Shape empty is allowed.

## Exact ordinary rank separation and duality

For p<q in the common order, actual edge rank (u,c) lies in O_p but not O_q. Otherwise there exists outgoing q→r edge with actual rank at least (u,c) componentwise. If p,q,r is cup, prepend pq to the maximizing cup chain of qr, forcing u≥u+1. If cap, analogous c≥c+1. Thus distinct outgoing ideals; reverse argument distinct incoming ideals. This applies to every induced subset.

Let R rotate the cell rectangle by 180 degrees, R(u,c)=(a+1−u,b+1−c). For any p, O_p is disjoint from R(I_p): if an outgoing and complementary incoming cell have the indicated witness rank edges, comparing the actual incident slopes at p gives a cup of at least a+1 edges or cap of at least b+1 edges. Therefore O_p⊆Lrect\R(I_p). Both sides are downsets. At full saturation, outgoing and incoming each biject the labels with all lattice types; complement-rotation also permutes the lattice. Summing cardinalities forces pointwise equality O_p=Lrect\R(I_p). In particular |O_p|+|I_p|=ab.

## Arbitrary deletion, disjoint vacancy chains

Identify each original label by its unique outgoing type T∈L. Delete any k labels of type set D. Recompute exact outgoing ideals in the induced real survivor stock. This defines f:L\D→L, with f(T)⊆T (chains cannot grow after deletion), and injective by the same geometric separation. Let H=L\f(L\D) be the new missing types, |H|=k.

Draw T→f(T) for survivors, self loops allowed. Every vertex has indegree≤1. Every nonidentity edge strictly descends inclusion. Thus apart from self loops the graph is a disjoint union of paths descending from a type in H to a type in D; D∩H are length-zero paths. No infinite path or nontrivial cycle. Consequently each changed type T has some deleted type strictly below it (continue the path); each new vacancy in H is matched bijectively to its terminal deleted type D below it. In particular every surviving T with no deleted type contained in T retains its full original outgoing ideal exactly. For every lower set J⊆L, the induced actual stock of labels of types J retains all their exact original outgoing ideals, since every deleted type lies outside J. Hence every original maximal cell at T may be witnessed entirely within its principal lower cone of actual type labels. This statement holds for arbitrary lower sets, not just rectangular subboxes.

Incoming ideals give the same result in the reversed common order, and original incoming labels identify complement-rotation of O. Thus a surviving label's incoming ideal can change only if some deleted original O type contains its O type. Incomparable label types are immune to both changes after single deletion. More generally if deleted types form an antichain, no surviving vertex can have both ideal directions changed (that would place it strictly between two deleted comparable types).

## Uniform rank-cell stability independent of number of labels

Outgoing total lost rank cells across all surviving labels equals sum_{H}|T|−sum_D|T| by subtracting total original surviving and new occupied type sizes, or by telescoping along disjoint paths. As every new vacancy has size ≤ab, this is at most kab−sum_D|T|. Incoming loss ≤kab−sum_{p deleted}|I_p| = sum_D|T| by exact duality. Add: total rank cells lost across BOTH directions is at most kab, hence also ≤kab changed rank objects, independent of original binomial point count. The proof concerns deletion directly from a saturated original stock, not repeated deletion from arbitrary nonsaturated stock. It also shows for any downset J, |H∩J|≤|D∩J| by matching new vacancy heads to deleted lower endpoints. When one rectangle dimension is1, a strictly monotone all-cap/all-cup extremal stock has n=ab+1 points, and deleting one changes exactly one cell in each of n−1 other points (incoming or outgoing), so the uniform single-deletion bound ab is sharp over all parameter pairs. Whether sharper in both dimensions≥2 is open; no claim of general sharpness.

## Exact control

All twenty physically realized central 2×2 middle signature banks (separate exact rational/GP realization package) × all 64 induced subsets, 1280 cases. The independent Python checker recomputes all outgoing and incoming rank chain DPs and verifies full duality, injectivity, exact lost-cell telescoping, lower-cone locality, antichain exclusivity, and combined cell loss ≤4k. 160 downsets and 160 antichain deletions pass. Maximal observed single-deletion total loss2 (80 cases loss2,40 loss1), so no sharpness claim for 2×2. Recursive classical integer stock experiments additional, not needed for theorem.

This theorem is a physical induced-substock locality statement, not merely abstract Hall matching; ordinary rank separation and geometric restriction monotonicity connect it to actual chain ranks.
