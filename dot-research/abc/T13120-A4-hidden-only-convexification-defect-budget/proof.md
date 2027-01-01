# A4: lowering only hidden points and controlling pair-depth defect by weighted crossing covers

This relates the unrestricted downward-cap pair-depth problem to the all-lower-visible case while retaining the exact possible loss. It does not assert a lossless convexification (the five-point counterexample disproves that).

Let P consist of finitely many distinct horizontal projections p_i in R² with heights z_i and positive weights w_i normalized to total one. Label i is strictly lower-visible iff an affine function ℓ_i satisfies ℓ_i(p_i)=z_i and ℓ_i(p_j)<z_j for every j≠i, equivalently i admits a strict singleton downward cap. Write V for this set, H=P\V, and h=w(H).

## Theorem 1: an all-visible lowering preserving original visible heights

There exist heights z'_i such that every label is strictly lower-visible,

    z'_i=z_i  (i∈V),    z'_i<z_i  (i∈H).

If the original projections and lifted heights are generic (no projected collinear triple or lifted coplanar quadruple), the final heights may additionally be chosen lifted generic, changing only hidden labels.

Proof. V is nonempty because a generic affine direction gives a unique minimum score. For each i∈V take a strict exposing affine ℓ_i. Finiteness and distinct projections allow a common ε>0 such that

    ℓ_i(p_j)+ε ||p_j−p_i||² < z_j   (i∈V, j≠i).

Define a strongly convex function

    f(x)=max_{i∈V} [ℓ_i(x)+ε ||x−p_i||²].

For each original visible p_i, its own term equals z_i and all others are strictly less, so f(p_i)=z_i. For every original hidden p_h, every term is strictly below z_h, so f(p_h)<z_h. Set z'_i=f(p_i).

At any p_j choose an active maximizing term i; its ordinary tangent affine plane at p_j is equal to f(p_j), and at every other p_k is strictly less than that same quadratic by ε||p_k−p_j||²>0, hence strictly less than f(p_k). This directly demonstrates strict exposure of all the final sites. It uses no differentiability of the maximum f. Strict margins and strict hidden lowering persist under sufficiently small perturbations of hidden heights alone. Every original all-visible quadruple remains unchanged and generic; every quadruple involving a hidden label has a height circuit with a nonzero coefficient on that variable by projected general position. Avoid the finitely many coplanarity hyperplanes in the open hidden-height perturbation neighborhood. This proves the optional genericity claim.

## Theorem 2: refined individual defect bound

For distinct endpoints e={p,q}, let d_z(e) be its original minimum containing downward-cap weight. Fix any one old optimal strict cap trace T containing e and let S=P\T be its excluded labels. Denote by G_new(e,S) the graph on S with an edge uv precisely when the projected segment uv crosses the interior of projected e, and its interpolated lifted height is strictly lower than e's height at the crossing under the **new** heights.

Under projected/lifted general position as in the preceding theorem,

    d_z'(e) ≤ d_z(e)+τ_w(G_new(e,S))
             ≤ d_z(e)+w(H∩S)
             ≤ d_z(e)+h−w(H∩e).                         (1)

Here τ_w denotes minimum weighted vertex cover. The graph is bipartite across the line of e, so its τ_w is also the exact capacitated matching mass. One may minimize the first bound over all old optimal cap traces T.

Proof. For any original cap containing e and excluding u,v, an interpolated crossing of uv with e cannot have uv below e: the cap plane is above e at the crossing and below uv (strict signs and convex combinations). Thus there is no original lower crossing among the excluded S. Under the hidden-only lowering, if u,v both belong to V their segment heights are unchanged; meanwhile the interpolated e height is nonincreasing. An originally higher unchanged crossing segment cannot become lower. Hence every edge of G_new has at least one originally hidden endpoint, and H∩S is a vertex cover.

Now take any minimum cover K⊆S. The excluded remainder S\K has no lower crossing blockers in the new stock. Every final endpoint is lower-visible, so no containing lower triangle blocker exists either. The earlier exact blocker characterization in T2520 (dot-research/abc/2026-12-30-T2520-a4-pair-depth-geometric-blockers-exposed-endpoint-matching/proof.md) ensures that some strict downward cap contains both endpoints and excludes all of S\K. Its weight is at most w(T)+w(K), proving the first inequality. The remaining two follow from the displayed hidden cover. This uses T2520 as a prior result, not a re-claim of that blocker characterization.

There is also a direct weaker inequality without any general-position assumption: merely keep the old optimal containing cap plane unchanged. Original endpoints can only move down, and only hidden labels among the previously excluded S can newly enter. Thus d_z'(e)≤d_z(e)+w(H∩S) always. Distinct projections remain necessary for the all-visible target itself.

This is a global defect bound for a chosen convexification, not a per-flip summation of potentially repeated crossing losses; the matching term counts each moved blocker label only once.

## Consequence: necessity of hidden mass for a smaller constant

Let c=1/2−1/√12. The standard convex-position two-sided plane-depth lower bound of Ramos–Viaña (2009), as recalled and used in Edelsbrunner–Garber–Saghafian–Welzl arXiv:2611.19600v1 §1 and §3, implies max downward free-cap depth ≥c on every normalized weighted all-lower-visible stock. To explain the transfer carefully: any all-visible lifted stock is in actual convex position; any free containing downward cap can be moved to a plane through both endpoints while introducing no excluded labels. Indeed if the higher-score endpoint is p, move slope from the containing cap toward a direction uniquely exposing p, keeping f_p below every outside label by affine interpolation, until their endpoint scores tie; a bisector perturbation avoids other ties under genericity. Thus the two-sided through-pair bound is no larger than the corresponding downward free-cap bound up to the endpoint-count convention.

For arbitrary positive real weights, take a rational approximation. Realize rational weights by sufficiently small proportional clusters on a strongly convex function agreeing with all original visible heights (same max-of-quadratics construction); each new copy is strictly lower-visible. Every fixed strict witness for an original distinct macro pair preserves entire cluster membership after sufficiently small perturbation. For two copies of the same macro label use any original pair witness containing this label (the single-label case has depth 1). Hence the unweighted max normalized cap mass of the cloned stock is at most the original max weighted depth plus the arbitrarily small weight approximation error. Choose arbitrarily large total integer multiplicities and, if desired, generic infinitesimal perturbations preserving strict visible supports and witnesses. The asymptotic convex-position bound cN+O(1) proves the weighted all-visible assertion.

In particular, if M=max_e d_z(e), restricting to the visible substock alone and normalizing its mass gives

    M ≥ c(1−h).                                        (2)

If V has just one label (possible only in degenerate projections), use its mass as a lower bound on maximum pair depth directly. For general position, the visible substock includes projected hull vertices and has at least three labels.

Moreover some final all-visible pair e has d_z'(e)≥c. For every old optimal trace T for this pair, (1) proves

    τ_w(G_new(e,P\T)) ≥ c−M.

By the matching dual this is a concrete necessary weighted lower-crossing flow of mass c−M across previously excluded labels, each edge incident to an originally hidden label. This does not close A4 globally, but gives a necessary geometric source of any improvement below c. In particular no sequence with total hidden mass o(1) can have limsup max depth strictly below c. Quantitatively, achieving max cap depth ≤b<c requires hidden mass at least 1−b/c by (2).

## Scope

The known all-visible lower c is not a lower bound proved here for arbitrary hidden stock. The fixed-projection five-point example shows a positive loss can really occur. The new exact target construction and pair-specific defect-cover inequality identify which original hidden weights must participate in a loss, and do not restrict newly visible tangent directions or require fixed original crossing orders.
