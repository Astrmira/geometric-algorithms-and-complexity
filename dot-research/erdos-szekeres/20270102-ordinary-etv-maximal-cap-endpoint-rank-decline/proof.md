# Maximal-chain endpoint rank decline and the p=2 complete-column obstruction

The ordinary ETV convention is that p and q are maximum cup and cap lengths in **edges**, with no convex polygon on p+q vertices. All points are strictly x-ordered in planar general position. Exact outgoing first-edge ranks are U(i,j), C(i,j), and outgoing Ferrers ideals D_i. These results concern actual rank geometry; they do not assume the primary raw-matching theorem.

## 1. A general rank filtration of maximal-chain endpoints

For a point Y from which a q-edge cap starts, let l(Y) be the maximum U(Y,j) of a first edge of any such cap. For a point X at which a q-edge cap ends, let r(X) be the minimum U(i,X) of the last edge of such a cap.

If X<Y, then necessarily
r(X)>U(X,Y)>l(Y).
Indeed if r(X)≤U(X,Y), choose its attaining maximal cap ending X; the connecting edge extends it by a cap turn, because consecutive nondecreasing U ranks force cap. This violates maximality of q. Symmetrically if U(X,Y)≤l(Y), prepend X→Y to the attaining q-cap starting Y. Thus a strictly inverted pair requires a rank gap of at least two. If X=Y, concatenation forbids r(X)≤l(X), leaving a gap of at least one.

In threshold form, all maximal cap starters with l≥t precede or equal all maximal cap enders with r≤t+1, for every t=1,...,p. These nested threshold cuts are a general exact geometric constraint, not a proof of ETV. Transpose gives the corresponding maximal cup endpoint filtration with C ranks.

## 2. The p=2 separation lemma

Now assume p=2, so there is no four-point cup. All edge ranks U are 1 or 2. Thus U=1 on i→j forces every turn i,j,k with k>j to be a cap, while U=2 on j→k forces every turn i,j,k with i<j to be a cap (otherwise a cup could be prefixed to obtain U≥3). In particular lower-to-higher U, including equality, forces cap.

The preceding filtration shows that a q-cap endpoint cannot lie strictly before another q-cap start. Under the additional no-convex-(q+2) condition they cannot coincide either. This is the cap-transposed shared-endpoint lemma of Balko–Valtr, presented as Lemma 5.1 in Seonghyuk Baek, On the Erdős–Tuza–Valtr Conjecture, arXiv:2206.04260v1 §5. Here is a direct rank proof for clarity.

Suppose q-caps meet at endpoint X, and write a for the predecessor of X in the first, b for the successor of X in the second. If U(a,b)=1, the edge a→b followed by the entire remainder of the second cap forms a q-cap from a to its final point c. If a,X,c is a cup then that two-edge cup has the same endpoints as this q-cap, yielding a convex (q+2)-gon. Otherwise a,X,c is cap and extends the original first maximal cap, impossible. If U(a,b)=2, use the first cap with X removed and append b, which is a cap turn by U=2; this is a q-cap from its initial point d to b. If d,X,b is a cup, combine with it; otherwise d,X,b is cap and prepends d to the original second maximal cap, contradiction.

Hence every q-cap start lies strictly before every q-cap end. The strictness uses no convex q+2, while the noninversion statement only uses the two rank budgets.

## 3. Full-height column and outer endpoint decline

When p=2 write a type as (a,b), the heights of its second and first columns, 0≤a≤b≤q. A full-height-only column is the unique type z=(0,q), and an outer middle-bank type is W_t=(t+1,q), 0≤t≤q−1. Assume z is actual.

For every point G>x_z, since z has outgoing cup rank at most one, every edge z→G has U=1 and every subsequent turn is cap. Consequently
C(z,G)=b_G+1,
where b_G is the maximum outgoing cap rank at G (its own ideal height). This is equality, not merely a lower bound: any maximal cap starting G can be prepended with z, and no longer cap can start with that edge.

Suppose W_t is actual. Its ideal strictly contains z, so W_t<z. Their rank difference consists solely of column-two cells of row 1 through t+1. Thus the actual edge W_t→z has U=2 and C≤t+1.

Let G be ANY endpoint of ANY q-cap starting W_t. Such a cap exists because W_t has height q. The strict separation lemma applies to the q-cap starting z as well; thus G>z. If b_G≥t, then C(z,G)=b_G+1≥t+1≥C(W_t,z). Nondecreasing C forces cup, giving a two-edge cup W_t,z,G with the same endpoints as the q-cap. Their union is a forbidden convex (q+2)-gon. Therefore
**every maximal cap endpoint G from W_t has b_G≤t−1.**

This is a genuine endpoint-rank decline for real geometry, independent of the number of missing row or middle types. At t=0 it is impossible, so W_0 cannot be actual in any such stock containing z.

## 4. Consequences for the sole-hole and multi-hole charges

The p=2 interior types are E_t=(0,t), 0≤t≤q−1, and their outer partners are W_t. A row-boundary type A=(a,b), 1≤a≤b<q, supports exactly two middles: E_b, at cut a, and E_(a−1), at cut b. This follows either from the Boolean support identity or directly from the canonical row spine: for E_t its row hybrid at cut i is (i,t) if i≤t, (t+1,t+1) if i=t+1, and (t+1,i) if i>t+1.

Every double must support a missing row hole when z is occupied, because otherwise the canonical two-edge cup and q-edge cap exist. For a missing A=(1,b), the possible supported doubles are E_b and E_0, but E_0 cannot be doubled by §3. Thus such a hole can support at most one double, regardless of other holes. In particular when ALL missing row holes have a=1, the strong count d≤h follows, where d is the number of doubles and h the number of missing row types. No missing-middle compensation is needed.

For a sole row hole A, the previously proved same-cut exchange excludes two doubles when a=b. The interior distinct-cut exchange excludes them when 2≤a<b≤q−2. The new W0 obstruction handles every a=1, even b=q−1. Therefore the ONLY remaining possible two-double sole-hole census for p=2 is the bottom family 2≤a<b=q−1. This is a strict qualitative strengthening of the earlier sole-boundary count: the latter allowed both top and bottom residuals with missing-mid compensation. No claim is made here that the bottom residual is impossible in unrestricted actual geometry.

For antichain row holes, their support chains are disjoint (prior Boolean shadow result), and every other row boundary comparable to a given missing A is occupied. The same-cut and two-internal-cut exchange arguments use only such comparable labels, so they apply locally to each hole. Consequently if the antichain has no hole with b=q−1, each hole supports at most one double and d≤h. If there is a hole at b=q−1, it is unique within the antichain; all potential overcharge is concentrated there. These antichain conclusions rely on the earlier exact geometric cross-edge theorem, not merely abstract rank words.

## 5. Exact finite diagnostics

The standalone verifier includes:
* all x-ordered rank-three signotopes on up to 7 points with no four-point cup or convex five, using the necessary one-sign-change rule on each ordered quadruple. This overapproximates straight-line realizability, so finding no desired rank inventory in it is a legitimate finite exclusion, not a physical search assumption. At p=2,q=3 a two-double sole-hole stock with z would have exactly 7 labels (E0 and E2 doubled, E1 missing, row A=(1,2) absent); none occurs in the 457 surviving signotopes. This is now also immediate from W0 absence.
* exhaustive rank-inventory recursion for the widely used separated-slope binary-join architecture, for p=2,q≤5 and no convex p+q, up to the ETV cardinality bound. Each such inventory is generated exactly by the child inventory rank transformation and kept only at minimum achieved convex number. No two-double sole-hole census appears. This is architecture-specific, not a proof for arbitrary planar stocks.

For the binary recursion: in a high join L<R all cross slopes exceed every internal slope. Outgoing first-edge U on an internal L edge increases by one (append a final cross edge), C unchanged; cross edge U=1 and C=1+outgoing cap of its right endpoint. Thus for a left rank type (a=0,b) (required because p≤2 and high join boosts cup rank), the new second-column height is b and first-column height max(b,1+q_R). In a low join all cross slopes are lower than internal slopes; internal L C increases by one, U unchanged, cross C=1,U=1+outgoing cup of right endpoint. Hence the left height pair (a,b) becomes (max(a+1 if a>0 else 0,1 if p_R>0 else 0), max(b+1 if b>0 else 0,1)), with p_R≤1 required. Right types unchanged. A cross-part convex polygon's lower and upper chains in a high join consist of a left cup then its cross edge, and the other cross edge then a right cap. Its exact largest size is p_L+q_R+2. In a low join the corresponding value is q_L+p_R+2. These formulas include singleton children. Physical realization uses arbitrary sufficiently separated slopes and preserves GP. Future joins depend only on the rank inventory and previously attained maximal convex size, so keeping the smallest such size for each inventory is sound for completeness of this restricted binary architecture.
