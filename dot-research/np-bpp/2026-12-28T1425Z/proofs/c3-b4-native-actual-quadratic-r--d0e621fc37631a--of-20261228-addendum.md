# Degree-two response synthesis from a measured quarter-anchor cover

C3/B4, 2026-12-28. Pure constructive supplement to quadratic response rank-collapse and eighth-integral means. A measured mean row-type pattern and small quarter-material cover now give a concrete exact Gaussian recourse backend, not an arbitrary finite selector CSP. Known finite Boolean coefficient linearization and actual legal trimming credited. No new data or generic favorable mean/cover acquisition.

## 1. Fixed-function exact row is a linear coefficient constraint

Let H be a full binary affine template cube, parameterized by d independent bits η. Unknown material response functions are squarefree Boolean polynomials of degree at most r (r=2 in the main application), with their coefficients in GF(2) as independent unknown scalar parameters. The specified template material readouts are fixed affine functions. We require every actual row to have integer sum exactly one for every η∈H.

Suppose an actual row contains one material whose response function f(η) is already fixed (constant or nonconstant), and the remaining two response functions are g,h. Some of these may also be fixed. Then its entire universal exact-one condition is equivalent to the identities of Boolean functions

    f+g+h=1,
    f g=0,
    f h=0.                         (1)

Indeed these hold under integer exact-one. Conversely at a mode with f=1 the products force g=h=0; at a mode with f=0 the parity equation forces g+h=1 over GF(2), so precisely one of g,h is one. Thus every mode has actual integer count one. It is not necessary to add gh=0; it already follows pointwise.

Since f is fixed, each equation in (1) is LINEAR/AFFINE in the unknown coefficients of g,h. Compute products in the squarefree Boolean ring (η_j²=η_j) and set their coefficients equal to zero. Equality of coefficients is equivalent to pointwise function equality on the FULL cube H. Products have degree at most 2r when the fixed f also has degree≤r, so this uses at most polynomially many degree-≤2r coefficients for fixed r. Alternatively impose the universal linear evaluation equations g=h=0 on the explicit support of f and the parity identity. The coefficient method needs no 2^d enumeration of template modes. Exact Gaussian elimination solves the simultaneous system for all actual rows that have at least one fixed response function. It works for arbitrary degrees with the corresponding measured feature sizes, and is deterministic polynomial for fixed degree once all row anchors are specified. A solution supplies genuine exact responses on those rows; if ALL rows were anchored, every mode is a true global physical target and belongs to the full raw odd chart. There is no hidden normal consistency guess in the full actual-row version. Additional unrelated chart restrictions would have to be imposed separately.

This statement differs from the prior affine coverage theorem (there every outside material has a row with a NONCONSTANT template anchor, and one could have all-outside rows handled by 2SAT). Here every row needs a fixed function on at least one material, possibly the identically-zero function. The gain is exact LINEAR coefficient recourse even for nonlinear bounded-degree responses.

## 2. Measured mean protocol and actual row types

By the preceding quadratic rank-collapse theorem, if a universal degree-two exact response exists on an affine template, there is one with all polar ranks≤4. Its uniform mean p is an actual real feasible point Ap=1 with entries in

    {0,1/4,3/8,1/2,5/8,3/4,1}.

This is an existence implication, not a general way to acquire such a feasible point. Here we are GIVEN (or have separately verified) a candidate p with precisely that menu, all actual integer/rational row equalities Ap=1, and compatibility with the prescribed template readout means. Constant template readouts have means zero or one and nonconstant affine template maps mean one-half. Verify these facts exactly; otherwise the measured mean protocol does not apply.

Pin the response functions at every material with p_i=0 or 1 to the corresponding constant. These pins would be necessary in any response having mean p because Boolean means at endpoints force constants. Keep all prescribed template functions fixed.

Every row whose p tuple contains a zero already has a fixed anchor from this rule, independent of other fractional coordinates. A row with all three p entries positive must have, up to permutation, one of the two types

    (1/4,1/4,1/2)   or   (1/4,3/8,3/8),

as shown in the previous note, simply by adding three positive values in eighths to obtain one. Each such row contains either one or two quarter materials. The quarter materials cannot be nonconstant prescribed affine template functions compatible with p (their affine means cannot be one quarter).

If p is the mean of an actual degree-two response, a material with p_i=1/4 has a rank-two quadratic function equal to the indicator of a codimension-two affine subcube of H. This was proved by the quadratic normal form mean calculation: rank four gives balanced or 3/8,5/8, rank zero affine means endpoints or half, rank two nonbalanced gives precisely product (or complement) of two independent shifted linear forms, and quarter is the product. Thus its possible anchor functions are exactly

    f_i(η) = 1[ℓ_1(η)=b_1 and ℓ_2(η)=b_2],

with independent linear normals ℓ_1,ℓ_2 on the d-bit template coordinates and b_1,b_2∈GF(2). This expression is a product of two Boolean affine literals, hence quadratic. Enumerate them literally and remove duplicates if convenient. There are at most 4(2^d−1)(2^d−2)≤2^(2d+2) choices for d≥2; if d<2 there is no such codimension-two subcube and a proposed quarter mean cannot come from a degree-two response on that cube.

A **quarter-anchor cover** is a set Q of material IDs with p_i=1/4 such that every row with all three p entries positive contains at least one material in Q. Use actual material IDs, not only normal types, since their unknown response values and incidences are physical. All other rows are already anchored by a p-zero coordinate. The cover parameter q is its size. The mean protocol and cover do not require knowing the true response functions in advance.

## 3. Exact constructive conditional backend

Given Q, enumerate all combinations of quarter subcube indicator functions for its materials, as above. For each combination, fix these functions along with the existing constants and prescribed template functions. Every actual row now has at least one fixed material response: either a p-zero constant or one of the chosen quarter anchors (possibly also other fixed functions). Apply §1 with r=2 to all rows, solving the remaining unknown quadratic coefficients by one exact affine linear system over GF(2). A consistent solution produces a genuine universal quadratic response matching the prescribed affine template, so choose any mode, reconstruct actual bits and verify the physical exact row sums and weight. No separate target word or compatibility CSP solver is needed.

**Completeness in the measured regime.** If there is a true degree-two universal response having the specified mean p, then for any quarter-anchor cover Q the true functions of every material in Q are among the enumerated subcube indicators. Its constants and template function coefficients are also among the prescribed ones. At that correct combination all row polynomial equations hold; the Gaussian system is therefore consistent. Consequently the algorithm succeeds whenever p actually comes from a true response and a cover of the specified size is found. Conversely every successful linear solve gives a true response on every η, because (1) is an exact row condition. Its mean on UNFIXED material coordinates need not equal the supplied p, because we used the mean pattern only to acquire constants and a row cover, not to impose nonlinear mean constraints. This deliberate relaxation cannot produce a false exact word; it can sometimes succeed with p merely a useful guide even if no response realizes that precise p. Failure for the tested mean/cover rules out a universal response REALIZING that mean (under completeness of the function enumeration), but no general infeasibility of other means or individual modes.

If a cover itself is not supplied, search for one of size≤q by taking any currently uncovered all-positive row and branching on its at most two quarter material IDs. Add one such ID, remove all rows it hits from the uncovered list, and repeat. This is a deterministic binary depth-q search, complete for existence of a cover within budget. It may stop at the first found cover, since if a response realizes p every cover works by completeness above. Or enumerate covers if p is merely a structural guide and other covers might produce a different response. The latter is still at most 2^{O(q)} trials. A row of type (1/4,3/8,3/8) has just one quarter branch; a row of type (1/4,1/4,1/2) has two.

The fixed-template and constant pin setup, cover search and each coefficient system are polynomial in actual N and d, with all squarefree coefficients of degree≤4 sufficient for the row products, and O(N d²) unknown scalar coefficients. Total cost is

    2^{O(q)} * (2^(2d+2))^q * poly(N,d)
      = 2^{O((d+1)q)} poly(N,d).

Thus with measured d,q=O(log N), this is a deterministic N^{O(log N)} (quasipolynomial) response acquisition; if d=O(log N) and q constant, polynomial. If q=0, every row already has a p-zero material, and Gaussian coefficient recourse is polynomial in N and d even without a logarithmic template dimension premise. No generic theorem of a favorable p or q, or an automatic all-input search over mean patterns, is implied. This is a concrete response backend with measured inputs, not merely a finite ternary CSP over the earlier catalogue.

## 4. Paid uncovered-row variant (actual legal parity witness)

A useful near variant selects quarter IDs Q hitting all but a measured set of p_bad genuine positive-triple rows. Drop exactly those uncovered rows from the universal polynomial equation list; retain every other actual row and every constant/template pin. All retained rows still have a fixed function anchor by the same construction. If a true response with the specified mean exists, the correct chosen functions again make the relaxed Gaussian system feasible; any returned map is exact on every retained row at every template mode. No claim optimization of the paid cover is tractable merely by the linearization. For a measured Q and paid set, the function enumeration and exact Gaussian recourse are unchanged.

Choose any template mode and output its Boolean word x. On the paid actual rows let n_j be the number with selected count j, j=0,1,2,3. Every other row has count one. Its raw parity defect (even row count) is D_0=n_0+n_2. Actual cubic degree counting gives

    3W−N = −n_0 + n_2 + 2 n_3.

Assume N divisible by three, as in the native promise. If W≤N/3 the word is legal and D=D_0≤p_bad. Otherwise the excess e=W−N/3 is a positive integer. Delete any e currently selected physical materials; this affects at most three owner parities per deletion. The legal resulting defect is bounded by

    D <= D_0 + 3e
       = 2(n_2+n_3)
       <= 2 p_bad.

This is the established parity degree-count/trim argument, now with paid rows arising precisely from omitted quarter anchors, not a new universal rounding claim. If 2p_bad<δN for a fixed-gap NO separation δN, the verified actual legal word is a valid near witness below that threshold. The drop is of actual row conditions only; every actual material remains in the reconstruction and the final physical rows/weight/defect are checked. No false below-gap witness is inferred from consistency of the reduced equations alone.

In particular a measured mean pattern with very few genuine three-way rows can pay all of them (q=0), pursue the bounded-degree coefficient recourse by Gaussian elimination from the known zero anchors, and, if it succeeds, obtain the stated actual near bound. More generally small chosen quarter covers can reduce this paid mass. This does not turn an arbitrary fractional feasible point or arbitrary sign of a coefficient representation into a target: the exact retained-row tests and verified physical reconstruction remain required.

No generic algorithm for finding the measured response mean p, a small quarter cover, or a favorable affine template is given here. The contribution is the exact linearization/branching once these actual geometric properties are available, together with its scoped fixed-gap-facing near variant. The unrestricted NP⊆QP/BPP problem remains open.
