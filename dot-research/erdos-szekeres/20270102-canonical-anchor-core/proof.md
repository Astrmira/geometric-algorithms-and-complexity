# Canonical lower-anchor core with local certificates and enumerator recurrences

This is an exact structural result for actual planar no-four-cup stocks, generalizing the earlier one-anchor convex-enumerator correspondence. It is not a claim that every such stock has an empty core.

Use a finite planar general-position stock with distinct x coordinates and no four-point ordinary cup. A removable anchor is any of:
1. an internal vertex of the global lower hull;
2. the leftmost label if no three-point cup starts there;
3. the rightmost label if no three-point cup ends there.

For the singleton stock its unique point is an endpoint anchor; the empty stock has none. These definitions are those in exact-lower-anchor-convex-enumerator.md, where the exact convex-deletion correspondence is proved.

## 1. Heredity and unique core

A removable anchor remains removable in every substock that retains it. For an endpoint anchor the required extreme order persists, and deleting points cannot create a cup. For an internal lower-hull anchor v, every spanning triple p,v,q is a strict cup. This persists under deletion. If there remain points on both sides of v, then v remains an internal lower-hull vertex: it is below every chord spanning its x, which is precisely being strictly below every convex combination at that x of other points. In the plane this also follows from the segment generating the lower convex envelope at v.x. If one side becomes empty, v is the appropriate endpoint and still has no relevant starting/ending three-point cup. That last fact holds already in the original stock: a starting cup at v could be prepended by any earlier point using the spanning cup, and an ending cup could be followed by any later point, producing a forbidden four-point cup.

Call a stock anchor-free if it has no removable anchor. The empty stock is anchor-free. The union of any family of anchor-free substocks of a fixed no-four-cup stock is anchor-free: if a union label v were an anchor, one of its member substocks containing v would also have v as anchor by heredity, contradiction.

Thus there is a unique maximal anchor-free substock C, the union of all anchor-free substocks. Sequentially delete any currently removable anchor until none remain. No deletion can remove a member of C, again by hereditary removability and the fact C is anchor-free. The terminal stock is itself anchor-free and hence contained in C; being still a superset of C it equals C. This proves confluence without prescribing deletion priorities.

## 2. Exact geometry and local certificates of the core

A nonempty anchor-free stock must have at least three points and has exactly the following description:
* its first and last points a,z bound a single lower-hull chord: every interior-in-x point is strictly above line az;
* there is an actual three-point cup starting at a and an actual three-point cup ending at z.

Indeed a lower-hull internal vertex would be removable, whereas general position permits no intermediate label lying on the chord. Conversely the first condition precludes any internal lower vertex; the second precludes either endpoint deletion.

Choose the two actual endpoint cup triples in an anchor-free stock. Their union uses at most six labels, retains a,z as x-extremes, and every other retained label remains above their chord. Consequently that union is itself anchor-free. Adjoining any other label from the original anchor-free stock also preserves these properties. In particular:

* every nonempty anchor-free stock admits a nonempty anchor-free substock on at most six labels;
* a specified label belongs to the canonical core C **if and only if** it belongs to some anchor-free substock on at most seven labels of the original stock.

Necessity follows by taking the two endpoint witnesses of C and adjoining that label; sufficiency follows from maximality of C. These are criteria in actual geometry, not arbitrary triple-sign patterns.

There is also an exact two-endpoint reconstruction. For any ordered pair a<z of original points, take C_az to consist of a,z and all original labels strictly between them in x that lie strictly above line az. Check the existence in C_az of the two endpoint cup witnesses. If both exist, C_az is anchor-free. Any nonempty anchor-free substock with extremes a,z is contained in C_az, which then itself contains those witnesses and is anchor-free. Therefore C is exactly the union of these eligible C_az over all original endpoint pairs. If C is nonempty with extremes a*,z*, it equals C_(a*,z*): adding any other original point between those extremes and above their chord preserves the two endpoint witnesses and the lower-chord condition. This yields an order-independent direct characterization of the final core.

## 3. Exact cap and convex enumerators through deletions

Let C_X(t)=sum_j C_j(X)t^j and H_X(t)=sum_j H_j(X)t^j include the empty subset as one. The previous single-anchor bijection gives

    H_X(t)=H_(X-v)(t)+t C_(X-v)(t)

for every current removable anchor v.

For an endpoint anchor, every cap avoiding v extends at that endpoint, and conversely removing it from any cap leaves a cap. Therefore

    C_X(t)=(1+t) C_(X-v)(t),
    H_X(t)-C_X(t)=H_(X-v)(t)-C_(X-v)(t).

Along a sequence of r successive endpoint-anchor deletions, with remaining stock T (not necessarily the final core),

    C_X(t)=(1+t)^r C_T(t),
    H_X(t)=H_T(t)+((1+t)^r-1) C_T(t).

If r>=1 then chi(X)=r+cmax(T), with the empty-stock convention cmax(empty)=0. In fact the leading term from the added multiple of C_T has that degree and chi(T)<=cmax(T)+1, so the equality follows (also directly from the first-anchor cardinality identity).

For an internal lower anchor v, no cap containing v can have labels on both sides (every such spanning triple through v is cup). Conversely any cap entirely on one side may be augmented at v because no cup starts or ends at v. Write L,R for the two one-sided label stocks. The caps containing v are exactly those adjuncts, counting the singleton only once. Thus

    C_X(t)=C_(X-v)(t)+t(C_L(t)+C_R(t)-1).

In particular

    (H_X-C_X)(t)=(H_(X-v)-C_(X-v))(t)
                  + t(C_(X-v)(t)-C_L(t)-C_R(t)+1).

The correction enumerates precisely caps spanning both sides, with nonnegative coefficients (it counts their resulting lower-anchor augmentations). These recurrences are exact irrespective of which legal peel sequence is taken.

## 4. Real nonempty irreducible example in the original sector

The six integer points

    (0,0), (1,9), (2,19),
    (10,68), (11,69), (12,73)

have strictly increasing x and y. Subtracting the common linear function 6x from y, the two groups have coordinates (0,0),(1,3),(2,7) and (10,8),(11,3),(12,1). Each group is a strict cup. Every cross-group slope is strictly between -2 and 3: inspection of endpoint extremes gives values in [-0.6,0.8]. The local slopes of the left group lie in [3,4], and those of the right group lie in [-5,-2]. Thus every mixed triple is strict cap, and no four-point cup occurs. Every cap uses at most two labels of each group (a three-label same-group subsequence is cup), so the cap edge maximum is exactly three, attained by two from each group. In the original sheared stock all edges are B, so its rotated cup bound is b=3 and there are no C cups. The true convex cardinality is at most five by the ordinary cap maximum four vertices and no-four-cup property; this suffices for the sector K=5.

In the unsheared coordinates every interior point is strictly above the lower chord from (0,0) to (12,1), a property preserved by the shear. The endpoint cups are the two described real groups. Therefore the whole six-point stock is anchor-free and has itself as canonical core.

## Scope

In the signed sector the previously proved sharp results for an internal lower anchor and either universal endpoint imply that a putative minimally overfull stock must itself be anchor-free, so all its labels lie in the above core geometry. The seven-point membership certificate and exact recurrences offer a geometric reduction for any substock created by a further deletion. They do not give the missing numerical bound on an arbitrarily large irreducible core, and the real example excludes any assertion that the peeling operation always empties every stock. No abstract or computational realizability assumption enters this argument.
