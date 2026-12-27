# Affine dominant safe updates: exact stable-image and orbit compression of actual boundary response

## 1. Actual local dominance and affine function acquisition

Use the earlier true material-feedback forest nonlinear dominance setting. A verified private actual material set D exposes the retained incidence forest. For any local neighbor pattern alpha of variable v, the actual full boundary response comparisons on its touched initial forest components give

    A_v(alpha)={b: R_(1−b)(alpha) subset R_b(alpha)}.

Every permitted value b is a certified dominance recourse: from any current actual physical exact extension with other D bits fixed, set v=b and replace its current touched-component private material bits by a genuine exact forest backfill preserving the entire original physical boundary profile. If v already equals b, no replacement. Empty local menus are handled by actual inclusion: if both empty, both choices are permitted (there was no witness there); if a required A_v is empty, no such function certificate exists.

The earlier DAG theorem allowed arbitrary table functions f_v(alpha)∈A_v(alpha). For an affine function over F2, write f_v(alpha)=c_v+sum_{w in U(v)} c_vw alpha_w. Every singleton entry A_v(alpha)={b} imposes one exact linear equation on the coefficient vector (c_v,c_vw). Both-allowed entries impose nothing. If any entry is empty reject; otherwise solve the resulting linear system by Gaussian elimination. Its consistency is equivalent to existence of an affine dominant function in this full local neighbor chart, and an actual returned coefficient vector is checked on every table entry. Coefficients may be zero for inessential dependencies. All full-response comparisons and table acquisition costs still apply; no universal small neighbor bank or affine function existence is claimed.

Fix a retained set K of D labels, including unresolved ones, and an assignment k to K. Choose a subset S=D minus K with verified affine dominant functions (or use any smaller such subset and retain the others). Substitute k into the affine functions on S, leaving an affine self-map family on its d=|S| actual feedback coordinates. No acyclicity, monotonicity or fixed point is assumed.

## 2. One fixed full sweep is an actual safe affine map

Choose a fixed ordering of all coordinates of S. In a sweep, replace each coordinate v, in that order, by f_v evaluated on the CURRENT state of the other feedback bits (including those already updated). Keep all other feedback bits and retained k unchanged at that elementary step. This is not a simultaneous stale update.

Each elementary coordinate assignment is an affine map on F2^d, with identity rows for untouched bits and the actual affine functional in row v. The composition of the fixed ordered sweep is therefore an exactly computable affine map

    T(x)=M x+b

over F2. Compute M,b by actual matrix/affine composition, not by treating simultaneous functions as a sweep. For an actual original physical extension at state x under k, every elementary step can be implemented by the local full-response dominance backfill. Overlap of successive touched components is harmless: each step starts from the current exact physical word, preserves the complete physical boundary, and changes only its named v among D. Therefore if R(x) denotes the full actual boundary menu of state x with k fixed,

    R(x) subset R(T(x))

for all x. This also holds for infeasible states, where R(x) is empty. If a state is feasible, its successor genuinely has an exact physical extension with each previously feasible boundary assignment. No requirement to construct a hidden comparator at acquisition time is made.

## 3. Stable affine image completeness

The sequence V_j=T^j(F2^d), j≥0, is nested: V_1⊆V_0 and application of T preserves inclusion. Each V_j is an affine subspace, with direction image(M^j). Whenever two successive dimensions agree, nested affine spaces of equal dimension are equal, and all later images coincide. Since dimensions are nonnegative integers starting at d, stabilization occurs by step d (and is verified by one more image computation). Denote the stable affine image by V_*, with dimension r=rank(M^d). It has particular point b_d=sum_{i=0}^{d−1} M^i b and direction image(M^d) (for d=0 the domain is its unique zero-dimensional point). It is mechanically acquired by exact binary linear algebra.

Every original actual full boundary profile with retained assignment k has some feedback state x admitting it. Applying d consecutive true safe sweeps, each executed by actual physical same-boundary replacements, provides an actual exact extension in the state T^d(x)∈V_* with precisely the same boundary profile. Conversely every feasible state in V_* is an original state and its exact forest backfill is an original physical word. Thus the union of full boundary response menus is unchanged when restricting to V_*; the same follows for all partial boundary observation feasibility predicates. This is existence/response-preserving, not necessarily full-target preservation or a guarantee for near physical words.

One can enumerate only 2^r stable-image state representatives for this k (exact binary basis enumeration), check original residual forest requirements, and supply the resulting complete bank to the previous exact common-observation nogood solver and menu dominance compression. Account for local table acquisition, all retained k values, actual stable ranks r(k) and any unresolved fallback. The theorem makes no universal small-r promise and does not reinterpret a cap as infeasibility.

## 4. Orbit equivalence within the stable image

Because T(V_*)=V_* and the finite sets coincide, T restricted to V_* is a permutation, even if the original full-space M was singular. Every point belongs to a finite directed orbit cycle. Along each directed update T we have R(x)⊆R(T(x)); going all the way around its orbit returns to x and hence all these inclusions are equalities. Thus every state on one orbit has EXACTLY the same full physical boundary response, including the possibility that all are empty.

Retaining one state per orbit is a further safe compression. If all stable states are enumerated, follow the exact affine permutation to deduplicate their orbits without pairwise boundary inclusion tests. For large r this alone does not promise an efficient complete enumeration of orbit representatives. A separately verified compact orbit bank can be used even if the stable rank is high, provided its completeness is actually proved using the real acquired affine permutation, not a presumed algebraic period.

For example, in stable-image coordinates suppose one verifies a fixed point of T, shifts it to the origin, and obtains an invertible linear map P on F2^r whose characteristic polynomial is a verified primitive irreducible polynomial of degree r (r≥1). Then F2^r is a one-dimensional vector space over the field F_(2^r) under multiplication by P's root, using any nonzero vector as cyclic generator. Primitivity means the multiplier generates the nonzero multiplicative group, so its orbits are exactly the zero vector alone and all nonzero vectors. One actual state from each orbit suffices for complete boundary response even when r is arbitrarily large. The algebraic certificate can be checked by exact irreducibility and order tests with a verified full prime factorization of 2^r−1 (test P^((2^r−1)/p) not identity for each prime divisor p, and P^(2^r−1)=I). No claim of efficient factorization or generic primitive dynamics is made. This example is an algebraic sufficient certificate only; no actual physical carrier realizing such a primitive sweep is asserted here.

The method differs from fixed-point canonicalization (there may be no fixed point at all) and from acyclic functional elimination (cycles can persist). It uses actual local physical response dominance, an ordered affine composition, exact rank stabilization and orbit inclusion. It does not infer any physical near/fixedgap lower bound, uniform small image rank, nor general NP algorithm. No raw stock rerun.
