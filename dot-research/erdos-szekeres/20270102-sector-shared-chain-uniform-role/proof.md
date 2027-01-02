# Uniform alternative-role law for two shared-role chains across adjacent origin sectors

## Statement

Use actual stage scores s_0+s_1+s_2=0 and a strict common origin p of zero sum. Translate p to zero. Let Z_r={s_r>0,s_(r+1)<0} be the three origin sectors. Fix a shared role s. Let U be any role-s chain in Z_(s-1), and V any role-s chain in Z_(s+1), not necessarily maximal, both nonempty. Their orders are increasing in the two common stage coordinates s,s+1.

Then every cross role-s comparable pair is directed U->V. All cross pairs NOT role-s comparable have a single UNIFORM other role (either s-1 or s+1, depending on the two chosen chains); their orientation in that other role is V->U. Moreover, the common-role cross edges form a Ferrers threshold matrix: in each U row the compatible V entries are a suffix, and the suffix starting indices are nondecreasing along U.

This lemma uses actual origin signs, not arbitrary partition assignments. It holds at any chain lengths and is unchanged by weights (weights do not change comparable pairs).

## Proof

By cyclic symmetry take s=2, using the convenient notation a=s_0, c=s_1, d=s_2 with a+c+d=0. Then U is a role-2 chain in Z_1 (c>0,d<0), V is a role-2 chain in Z_0 (a>0,c<0). In particular for every pair u in U,v in V we have c_u>c_v, hence a_u+d_u<a_v+d_v. The two strict scores a and d cannot both be greater at u than at v. Thus reverse common-role comparability V->U is impossible. If a_u<a_v and d_u<d_v, the pair is the common role-2 comparison U->V. Otherwise exactly one reversed inequality occurs:
- If d_u>d_v, then a_u<a_v. Together with c_v<c_u, this gives role-1 comparison V->U.
- If a_u>a_v, then d_u<d_v. Together with c_v<c_u, this gives role-0 comparison V->U.

Suppose both reversal types occurred somewhere among cross pairs. Along each chain both a and d increase. Thus taking the last U root and first V root combines the two reversals: the last U has both coordinates >=those of any U root, the first V has both <=those of any V root. This would produce simultaneously a_U>a_V and d_U>d_V, already excluded by the c sign inequality. Hence all non-common-role cross comparisons have exactly one uniform alternative type.

For fixed U root, both common-coordinate inequalities become easier as V advances. Its common-role successors are exactly a suffix of V, possibly empty. As U advances both its coordinates increase, so those suffixes can only shrink. This proves the Ferrers structure.

## Exact two-chain geometry consequence

Write u=|U|, v=|V|, with 1-based orders. Let h_i be the first compatible V index of U_i, or v+1 for no compatible V. The largest role-s chain in U union V has the exact length

  G = max(u, v, max_{1<=i<=u} (i+v-h_i+1)).

Indeed a mixed common-role chain must use one U prefix followed by one V suffix, since no reverse cross comparison exists. If the last U is U_i, count is bounded by i+v-h_i+1; conversely this whole prefix and suffix is compatible. Pure chains account for u,v.

If a noncommon cross comparison exists, the other active role has maximum length two: its comparisons are only V->U, as both internal chains have only the common role. The third role has maximum one. If none exists, the common chain is total. Thus the entire two-chain stock has only two active role colors (or one). Its full unit direct degree body lives on the appropriate pair face, and its size is at least u+v: any pair of distinct roots is comparable in exactly one of the two active roles, so the weighted rank rectangle argument reduces at unit weights to an injective compatible pair label (longest first-role ending rank and second-role starting rank). The pair extends to a singleton in the missing role. In particular if G<u+v, the other-role degree-two row contains at least u+v-G different common-role degrees. This exactly pays the lost common-axis slots for these TWO CHAINS considered alone.

The final observation is not yet the general sector-packing conjecture. When U,V are taken from larger sectors, the newly produced degree-two row may overlap pre-existing sector pair-body cells. The desired global proof must pay relative to the full sector bodies, rather than counting these two-chain cells twice.

## Controls

Run `node check.js`. It generates 2,400 actual strict stocks n=3..12 and strict common origins, enumerates every nonempty common-role chain in each adjacent sector, and tests every pair of such chains. It checks all cross-pair signs, absence of reverse common comparisons, uniform alternative type, Ferrers suffixes, the exact formula for G, and the actual two-chain direct count >=u+v. The proof is independent of the finite tests.
