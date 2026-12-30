# Rotating affine conditional lines force small symbolic response coefficient rank

C3/B4, 2026-12-28. Pure finite geometry and Boolean polynomial tool for the preceding mechanical feature coefficient saturation. A measured family of conditional line menus whose directions rotate affinely across the template can force an automatically acquired two-map catalogue, rather than assuming its small projection dimension. The criterion concerns response **functions**, not the affine hull of all true phase assignments. Prior low-degree minor acquisition and squarefree coefficient tools are credited. No instance access, no universal favorable line geometry.

## 1. Conditional line directions as a response-space bound

Use the preceding coefficient-map acquisition framework, with a template evaluation set H and an enforced affine coefficient solution space L for response maps. We work first on a full binary affine cube of template dimension d, identifying it by fixed affine coordinates η∈GF(2)^d. All allowed response scalar functions have squarefree degree at most r, with 0≤r≤d. Subspaces of that feature class are also allowed. We consider one output block with binary state space D; its candidate responses are functions f:H→D in the chosen polynomial class.

Suppose for each mode there is a checked necessary affine conditional line restriction

    f(η) ∈ u(η) + span{v(η)}.

The offset u(η) may be arbitrary and need not be affine across modes. The direction v is an affine map of the template coordinates into D. The zero direction means a singleton restriction, when explicitly allowed. The restriction is imposed on the entire current coefficient solution space L by exact linear pullbacks of these pointwise affine conditions. Alternatively it can already be read from the affine output image of L at each mode. It is not merely an unverified property of a presumed true solution.

Then the difference d_f of any two responses in L satisfies

    d_f(η) ∈ span{v(η)} for every η.

The measured dimension of the block's response coefficient projection is therefore bounded above by the dimension of the vector space of degree-≤r difference functions with this property. A pair of true responses alone is not enough for this dimension argument: we apply it to ALL current affine coefficient candidates.

## 2. Exact polynomial multiplier dimension when the affine direction image excludes zero

Suppose v is affine and its affine image excludes 0. Let m be the rank of its linear part (the affine dimension of its image). Write v(η)=v_0+Mη. The exclusion of 0 means v_0∉im M. Choose an output linear basis starting with v_0 and a basis of im M, then extending to D. Since the m coefficient functions along im M are independent binary linear forms, extend them to an affine coordinate system of the d template bits. In these verified coordinates the vector function v has the form

    v(η) = (1,z_1,...,z_m,0,...,0),

where z_1,...,z_m are the first m independent template coordinates. Affine coordinate changes preserve degree at most r in the squarefree Boolean polynomial ring (substitution by affine linear forms cannot raise degree, and the inverse change gives the reverse inclusion).

A difference function is pointwise a scalar multiple of v. Because the first coordinate is always 1, this multiplier is uniquely the first coordinate function t(η) of d_f:

    d_f(η) = t(η) (1,z_1,...,z_m,0,...,0).

Thus d_f has coordinate functions of degree at most r exactly when

    t ∈ P_r, and t z_j ∈ P_r for every j=1,...,m,

where P_r is the space of squarefree degree-≤r functions. Multiplication uses z_j²=z_j, as equality of functions on the Boolean cube.

Write t as its unique squarefree expansion. For a fixed j, a monomial of degree r+1 in t z_j could only be contributed by a degree-r monomial of t not containing j; the unique possible source for that product support is obtained by deleting j. There is no cancellation with any other degree-≤r source monomial; a degree-r term already containing j stays degree r, and lower-degree terms cannot reach r+1. Consequently multiplying by z_j preserves degree≤r iff EVERY nonzero degree-r monomial of t contains j. Requiring this for all m controls is exactly the condition that every top-degree monomial contains {1,...,m}. All lower-degree monomials are freely allowed.

The multiplier space thus has exact dimension

    T(d,r,m) = sum_(j=0)^(r−1) binomial(d,j)
                  + binomial(d−m,r−m),

with empty sum zero and binomial zero if its lower argument is out of range. This convention includes r=0. The correspondence t↦t v is injective by the first coordinate and linear. This is the dimension of the entire permitted degree-≤r difference space, and therefore an upper bound on the block's actual projected response coefficient dimension after the line constraints. If a restricted feature space was used, its actual difference space can only be smaller.

**Affine case.** For r=1 and m≥2, T=1: the only multipliers are constants 0 and 1. Hence, if the current coefficient space is nonempty, every local block projection of this type has dimension ≤1. The possible affine response maps are one particular response and that response plus v (or only one of them); exact Gaussian projection in the acquisition theorem returns the actual catalogue. If all blocks have either this geometry or an already fixed response, their local catalogues are automatically of size at most two, and the exact symbolic 2SAT plus measured hidden-XOR backend applies.

The rank threshold is sharp as an algebra statement. For m=1 and r=1, T=2 (allow t=c_0+c_1 z_1); for a constant nonzero direction m=0, T=d+1 (all affine scalar multipliers). The top-degree formula also shows that whenever m>r≥1 the scalar multiplier has degree at most r−1. For example at r=2 and m≥3 the projection dimension is at most d+1, supplying polynomial-size explicit local response catalogues when d=O(log N). Additional compatibility/selector rank tests are still required; this is not a general tractability claim.

### Extension to a measured unisolvent template subset

If H is a proper subset of a d-dimensional binary affine cube, the same nonzero-image proof works provided evaluation on H is injective for every squarefree polynomial of degree at most min(r+1,d). This is a directly measurable full-rank condition on monomial profile rows. All equalities of differences and multipliers hold pointwise on H; differences have degree≤r, t is its first coordinate, and the polynomial identity d_component=t z_j has degree≤r+1. By the injectivity premise it extends identically to the whole ambient cube, yielding the same dimension bound. The affine v is verified as an actual affine map on this ambient cube and its image excludes zero there. The normalizing coordinate changes preserve this injectivity property. In particular ordinary affine spanning of H alone is NOT sufficient for the r=1 argument: degree-two evaluation completeness is the relevant measured condition.

## 3. Affine zero-containing image (with singleton zero modes)

For affine responses only, a useful other case exists on a FULL affine cube. Allow direction v(η)=0 only when the imposed menu restriction is a singleton. Suppose the affine image of v contains 0. Shift template origin to an actual η_0 with v(η_0)=0. Then v is represented by a linear map M in the shifted coordinates.

Any affine difference function must vanish at η_0, so it is linear after shifting. It also vanishes on all ker M because the line restrictions there are singletons. Therefore it factors through M as a linear map L' on im M, where L'(w)∈span w for every vector w of that image. If the image dimension is one, L' is either zero or identity immediately. For dimension at least two use a basis w_i, write L'(w_i)=λ_i w_i with λ_i∈GF(2); applying the constraint to w_i+w_j forces λ_i=λ_j for every pair. Hence L' is a common binary scalar times the identity. If image dimension zero, all differences vanish. Thus the degree-one response projection has rank at most one in this zero-containing case as well, even when m=1.

Here there is no claim of the nonzero-image general-degree multiplier formula, because a multiplier would not be unique on the zero fibers. The proof uses all singleton modes of ker M on a full template cube; arbitrary H can invalidate that step. The separate unisolvent criterion above pertains only to nonzero affine direction image.

## 4. Mechanical acquisition of the sufficient direction geometry

In the coefficient saturation backend, compute the affine output image at each η for a block (or another independently verified necessary affine menu). If every image is a line or singleton, it gives precisely the following finite direction data:

* At a rank-one image its unique nonzero direction vector v_η is known (the difference of its two states).
* At a singleton any direction envelope contains its state; no particular nonzero direction is required. Its actual singleton constraint may of course be retained, which only helps.

An empty image indicates no response in the current class. Higher-dimensional images do not meet this particular criterion.

Seek an affine direction function v(η)=v_0+Mη agreeing with the prescribed v_η at every nonsingleton. These equations are linear in the unknown affine direction coefficients. For the nonzero-image criterion further seek a linear covector ℓ on D such that

    ℓ(v_0)=1,   ℓ M=0.

This is exact characterization of an affine image excluding zero: if v_0∉im M then a linear functional equal one on v_0 and zero on im M exists by linear extension, and the displayed equations imply exclusion conversely. Enumerate the covectors on the measured small block state space (at most 2^dim D). For each fixed ℓ, the remaining equations on v_0,M are affine linear. Solve them exactly; they ensure v agrees with all nonsingleton directions and is nonzero at every ambient mode. At singleton modes the original stronger constraint still implies the fitted line envelope.

To require m=rank M≥h, where h is a measured fixed integer (h=2 for the affine rank-one criterion), there is a complete low-degree finite search within this affine solution space. Express its free affine parameters p_1,...,p_s. Each h×h minor of M is a Boolean polynomial in these parameters of degree at most h after squarefree reduction. If any solution has rank≥h, some minor is a nonzero Boolean function. Such a function of degree at most h has a nonzero value on a parameter vector of support at most h: otherwise evaluating all characteristic subsets of size≤h and using triangular coefficient uniqueness proves all possible nonzero coefficients zero. Thus enumerate all parameter supports of size≤h, construct the actual direction map and directly verify rank M≥h. This is at most (s+1)^{O(h)} candidates, polynomial for fixed h, exact Gaussian checks. This is the earlier low-degree minor witness idea applied to the direction-fitting problem; it requires no generic rank algorithm or unverified matrix completion. Combined with covector enumeration, it completely searches for the stated nonzero-image rank≥h criterion within these given line/singleton data. Failure is merely failure of this sufficient geometry.

For the affine zero-containing criterion on a full cube, one can instead choose one singleton mode η_0, impose v(η_0)=0 along with the required directions at all nonsingletons, and solve the affine linear system. Every such direction map meets the zero-image premise; if there is a nonsingleton it necessarily has nonzero linear rank, and if all are singletons the response is already fixed pointwise. Enumerate the possible η_0 among singleton modes. The direction need not vanish at all singletons: retaining their stronger actual constraints preserves the difference property. No nonzero-direction covector is needed in this case.

In both searches, after fitting a usable direction function, verify every observed conditional menu is contained in its affine line envelope; the offset at each mode can simply be any member of that menu. Imposing these finite line constraints in the feature coefficient system is linear and target-response-safe. If the initial conditional images came directly from the current coefficient space, containment is already implied. For the measured unisolvent extension, verify full monomial profile rank and the ambient affine normal form before invoking the degree calculation.

## 5. Strict abstract full-affine-target and threshold controls

Take a two-bit unrestricted template (a,b), one rank-three output block with state y=(y_0,y_1,y_2), and the finite binary template/output relation

    y ∈ span(1,a,b).

This is a line at each of the four template evaluations; its direction varies affinely, has image dimension two, and excludes zero. Regard this as an explicit abstract nonnegative 0/1 factor table, not an unproved actual physical compiler. All eight true phase parameters of the form

    (a,b,t,t a,t b),  a,b,t∈GF(2)

are allowed. Their affine hull is all five formal coordinates: 1,a,b,t,ta,tb are distinct squarefree monomials and hence independent as functions on the three free Boolean bits, by subset evaluation and triangular uniqueness. Thus no nontrivial original-phase affine restriction preserves all true targets. Nevertheless among all affine response maps from the entire template cube, the exact line constraint permits precisely y=0 and y=(1,a,b). Indeed the nonzero-image multiplier theorem with r=1,m=2 forces t constant. Both choices are genuine; the catalogue rank one is attained, not just bounded. The coefficient-space tests acquire these two maps without any candidate bank.

Replacing the direction by (1,a) gives dimension two of permitted affine response differences (t may be any affine function of a), and keeping a constant nonzero direction allows all affine scalar functions of the template. More generally for v=(1,z_1,...,z_m) and pointwise line-through-zero relations on the full cube, the degree-r multiplier count above is attained exactly: every t with the stated top-degree support condition gives a valid difference and valid response, and no other polynomial does. For zero-containing affine example v=(a,b), all singleton zeros and all line modes are checked, and the two responses 0 and v again attain rank one.

These controls demonstrate a response-rank collapse arising from varying finite-state line geometry, not high additive energy, ordinary true-target affine restriction, or externally supplied map candidates. They are analytic finite relations only. The proof yields conditional coefficient acquisition and the earlier exact selector backend under measured direction, feature, and global selector-rank hypotheses. It supplies no generic low-dimensional line envelopes, no favorable template theorem, no physical fixed-gap lower, and no general NP⊆QP/BPP result.
