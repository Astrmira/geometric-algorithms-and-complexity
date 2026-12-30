# Real quadratic response means: half-component anchors and exact quarter-function graph recourse

C3/B4/C4, 2026-12-28. Pure constructive actual-row consequence of the sharp cross-prime Boolean response degree rigidity. This is a stronger measured response backend than the prior small quarter-anchor cover: for the SAME Boolean maps quadratic over GF(2) and GF(3), real degree≤2, the only genuine three-way mean type is quarter,quarter,half. Fixing a half-function component root makes all remaining quarter constraints binary functional relations, allowing exact graph propagation without enumerating a large quarter-material cover. Standard functional graph propagation and previous actual half-integral pair-component arguments credited. No raw data or generic favorable mean/root count.

## 1. Real quadratic mean types and the measured problem

Let the actual positive proper square cubic inventory have N material IDs and N rows of three distinct materials. Fix a nonempty full binary affine template cube H parameterized by d independent binary coordinates. The prescribed template material response functions are Boolean and are themselves checked in the chosen real degree≤2 function class. By the preceding CRT mixed-difference theorem this class is exactly the SAME Boolean functions quadratic over both GF(2) and GF(3) on the full binary cube. We do not assume arbitrary GF(2)-affine prescribed functions meet this real degree condition without checking.

A real squarefree degree≤2 Boolean function has integer multilinear coefficients (subset Möbius inversion). Its uniform mean on H is

    E f = sum_(monomial supports S) c_S * 2^(−|S|),

hence is a multiple of one quarter lying in [0,1]. Therefore its possible means are exactly contained in

    {0,1/4,1/2,3/4,1}.

The complete Boolean degree≤2 catalogue for d template bits was acquired in the preceding theorem: every such function depends on at most FOUR relevant template bits, and all maps can be enumerated by constant-size truth tables in O(d^4) candidates (exact count polynomial given there). Thus all function means and actual universal row identities are exactly computable, without enumerating the whole 2^d cube. This class is narrower than general GF(2) quadratics, whose means may also be 3/8 or 5/8 as in the earlier degree-two response theorem.

Here we are GIVEN or separately verify one proposed quarter-integral mean vector p, satisfying Ap=1 as rational equations with entries in the displayed menu. Also check that every prescribed template function's mean equals the corresponding p_i. We seek an EXACT universal real-degree≤2 response on H with those actual means (unlike the prior quarter-cover relaxation, which permits different unfixed output means). Existence of an arbitrary feasible p is not identified with existence of that response.

Since each actual row has three nonnegative means summing to one, the only possible local patterns, up to order, are

    (1,0,0),  (1/2,1/2,0),  (1/4,3/4,0),
    (1/4,1/4,1/2).

All mean zero/one materials must be the corresponding constant Boolean functions in any response realizing p. Fix them. All other materials are designated quarter (mean 1/4), half (1/2), or three-quarter (3/4), and receive the complete verified catalogue restricted to their own mean and any additional prescribed function. In particular every genuinely three-positive row has TWO quarter materials and ONE half material. These are actual row types, not assumed surface/graphic representations.

## 2. Exact half-component reduction

Build a graph on the half material IDs with one edge per actual row of type (1/2,1/2,0) joining its two half materials. The zero third material is fixed zero. Thus on any exact universal response the endpoint functions obey

    f_j=1−f_i

as real Boolean functions on every template mode. Every odd cycle is an exact obstruction for this mean response class: following complements would give f=1−f pointwise, impossible for a Boolean function on nonempty H. Otherwise the graph is bipartite, and half root functions determine every half function in each connected component by equality or complement along its path parity. Isolated half vertices (which may occur if all their rows are genuine three-positive ones) are components too. Different actual row edges or repeated endpoint pairs are counted as actual occurrences, without losing constraints.

If a component contains one or more prescribed fixed half functions (from the template or other verified response-function propagation), take a root. The fixed function at a vertex prescribes the root or its complement according to the path parity. All such prescriptions in the component must agree as exact Boolean functions, meet the mean/degree catalogue, and are checked literally. If they agree the component is fully determined. If a component has no fixed root and does NOT touch any genuine three-positive row, it is independent of subsequent quarter constraints: choose any Boolean real-degree≤2 half function in its catalogue (e.g. one coordinate when d≥1, unless a stricter verified condition requires a different one). If H is a singleton there is no such mean-half Boolean function, so the measured mean response class correctly fails.

The only unresolved half roots that matter for the remaining quarter constraints are the components that both:
* have no prescribed/acquired fixed root, and
* contain a half material incident to a genuine (quarter,quarter,half) row.

Let k be their measured number. Enumerate independently a candidate mean-half root function from the complete real quadratic catalogue for each such component, and propagate its actual complements. This is a finite enumeration with at most O(d^4)^k possibilities (interpret the constant/small d cases literally). Every true response realizing p supplies such a root choice, hence the enumeration is complete in the measured function class. No generic bound on k follows. In particular a large number of independently free half components with no genuine triples need not be enumerated at all.

## 3. Once these half roots are fixed, every residual constraint is binary functional

Fix one candidate collection of half root functions, and hence all half material functions. Check all constant and half-only actual rows. The remaining unknown maps have mean one-quarter or three-quarters. In a pair row of type (1/4,3/4,0), its zero output is fixed and the exact constraint on the two unknown maps is

    g = 1−f.

In a genuine row of type (1/4,1/4,1/2), its half material has a now fixed Boolean function h. The exact constraint on the two unknown quarter functions is

    g = 1−h−f.                                    (2)

These are literal REAL function equalities. Given f, the other endpoint function g is uniquely determined. The row is valid iff this proposed g is Boolean-valued, in its prescribed mean/degree catalogue, and satisfies any fixed function at that vertex. If both endpoints meet these checks, the real sum f+g+h=1 on every mode forces true integer-one, since all three are Boolean. There is no extra hidden nonlinearity. Equation (2) is a partial involution between the two local catalogues (apply the same transformation to recover f from g on valid endpoints). Complement is its special case h=0. Even if a function appears in more than one row, its single global candidate must agree across all propagated copies; no assumption of free independent edge values.

Build the actual graph of these unknown-function variables with edges of the two displayed types, retaining any already fixed quarter/three-quarter functions as singleton catalogues. Each edge carries its exact fixed function 1 or 1−h to implement the transform. Solve each connected component by trying one root function from its complete catalogue, propagating the UNIQUE proposed neighbour functions across all its edges, rejecting if any proposed function is not in that vertex's allowed catalogue or if a previously reached vertex obtains a different function. Check all remaining cycle edges. This exact functional-CSP procedure is complete: a true compatible collection is determined by its root function along any path, and must pass those same checks. Conversely every successful propagation satisfies every edge identity. Components are independent since the half functions have been fixed. If raw equal-bit material classes have been merged by an independently verified identity, handle a possible within-class edge as the corresponding self-consistency check; no assumption of low quotient degree. One may simply keep distinct physical variables throughout.

All functions use the complete real quadratic Boolean catalogue on the same template coordinates. Exact coefficient comparisons and sums are polynomial; mean and Booleanhood/same-function checks can equivalently use the bounded relevant-coordinate truth tables where useful. Every physical row is now exact on EVERY mode, so the selected functions define the desired true universal response realizing p and all prescribed template functions. Its physical word at any chosen mode has weight N/3 and satisfies every actual row, without hidden odd normal constraints (actual exact rows are enough on the unrestricted raw chart). If all root branches fail, no response realizes this measured mean and full template/degrees, but another mean/template/mode or higher-degree response may yield a target.

**Complexity.** The half-root enumeration has at most O(d^4)^k possibilities, each followed by polynomial actual work, including at most O(d^4) catalogue-root trials per residual function component. Thus deterministic d^{O(k+1)} poly(N,d) exact synthesis, or N^{O(log N)} when d is polynomial in N and measured k=O(log N); polynomial for constant k. In particular k=0 permits polynomial time even if the quarter-material count or quarter-row cover is linear and d itself is large. This is a different measured parameter from the earlier quarter-anchor cover: fixing a small number of relevant half-root functions can make a large quarter-function system purely functional instead of requiring many quarter guesses. No theorem automatically finding a favorable p or small k is asserted.

## 4. Exact local quarter/half geometry (optional measured pruning)

Every degree-two Boolean function in this class with mean 1/4 is in particular quadratic over GF(2). The prior quadratic normal form mean calculation shows it is the product of two independent affine binary literals: its 1-set is a codimension-two affine subcube. In a genuine three-positive row the two quarter supports A,B must be disjoint, since at every mode at most one material is selected. Their codimension-two affine equation systems together are inconsistent. Since each alone is consistent, there is a nonzero common linear normal in their two normal spans with opposite prescribed values: a contradictory dependency in the combined equations must involve nonempty parts on both sides, whose sums give that common nonzero normal. (Each side's two normals are independent.)

Choose that common normal ℓ as first basis form of each of the two codimension-two constraints, with second forms m,n. The top homogeneous GF(2) quadratic forms of the corresponding indicators are ℓ m and ℓ n in the squarefree graded algebra, up to their affine lower terms (normal basis changes preserve top form and indicator value). The half function forced by integer exactness is h=1−f−g, hence mod two h=1+f+g. Its top form is ℓ(m+n), whose polar rank is at most two. Therefore **any half material touching a genuine (quarter,quarter,half) row must have GF(2) polar rank at most two** in a feasible response, even though arbitrary balanced degree-two functions may have other portraits. This is an extra measured filter on its catalogue, not an inference that all hypothetical half maps work.

A nonconstant affine half is one possible case. For a genuinely quadratic balanced half at polar rank two, the quadratic normal form over GF(2) has a nonzero radical linear term (otherwise its mean would be quarter or three-quarters). In suitable affine coordinates its support is the graph z=x y+c of a quadratic on two bits over a three-coordinate quotient (choice of constant/orientation immaterial). Let π be this affine projection onto x,y,z; the unused variable directions form a kernel T of dimension d−3. The graph has four points and is NOT an affine plane, because xy is genuinely nonlinear. Any affine codimension-two subcube P on the original template contained in this support has image dimension at least

    dim P−dim T = (d−2)−(d−3)=1.

It cannot have image dimension two because that would be an affine plane of four points equal to the nonaffine support graph; larger would have too many points. Hence π(P) is an affine line (two distinct points). Its direction intersection with T then has dimension d−3, so P contains the entire corresponding fibers of π: precisely the full preimage of that two-point line. Conversely the full preimage of any two points of the graph (an affine line over GF(2)) is a codimension-two affine subcube contained in the support. Thus there are exactly binomial(4,2)=6 possible quarter support subcubes inside this nonlinear balanced half support, BEFORE requiring real-degree≤2 of their indicators in the original template coordinates. Its complement has the same characterization. Splitting that four-point support into complementary two-point pieces gives three unordered possibilities (again before the real-class filter).

For our real quadratic catalogue, some of these six may be excluded by their real degree; one must test, not assume every affine change over GF(2) preserves real degree. This geometry can prune quarter domains next to a known nonlinear balanced half to at most six choices by intersecting the actual real Boolean catalogue with the exact support condition (test disjoint products etc.). An affine half support admits potentially many codimension-two subcubes, so use the complete polynomial quartet catalogue there. The main functional propagation theorem does not need this optional six-choice bound.

## 5. Strict growing actual positive control with a large template and large quarter cover

For an elementary analytic control fix m≥1. Use logical positive exact-one rows with force row

    z_0+z_0+z_1=1,

so z_0=0,z_1=1 in every true assignment (the repeated slots become distinct actual clones below). Take template bits h,a_1,...,a_m independently free, and introduce their fresh logical complements by rows

    h+c_h+z_0=1,
    a_i+c_i+z_0=1  for i=1,...,m.

For each i introduce a pair of additional logical bits g_i,g'_i and one genuine target row

    h+g_i+g'_i=1.

Every template input assignment has a universal response with real degree≤2, explicitly

    g_i=(1−h)a_i,       g'_i=(1−h)(1−a_i),

along with the constant/complement functions above. All rows are exact at every input mode. These product/affine functions have degree≤2 over both GF(2) and GF(3) by reduction of their real squarefree expressions. Hence this is a genuine example of the joint-degree function class, not an assumed cross-field property of arbitrary gates.

Under uniform independent template bits, h,a_i and their complements have mean one-half, g_i,g'_i have mean one quarter; constant forces have their endpoints. Each genuine row is quarter,quarter,half. The half graph has the h-complement pair component and the independent a_i-complement pair components. Its active h-root is fixed by the prescribed template bit h. Hence the parameter k above is zero. The quarter-function graph consists of the independent g_i,g'_i pairs with fixed h, so the exact functional propagation algorithm can acquire their maps using the complete Boolean real-degree≤2 catalogue, WITHOUT a supplied g function (the displayed maps certify existence). For example each component can choose any allowed quarter function supported within {h=0} and its determined complement there. The measured mean is realized.

The logical row count is M=1+(m+1)+m=2m+2, and all logical materials are used. The logical incidence is connected via z_0 connecting complement rows, h appearing both in its complement row and every genuine row. Apply the preceding exact 21× proper cubic occurrence-cloud compiler (repeat logical rows three times with distinct occurrence clones, then connected cubic equality clouds for each variable with private pairs). This gives N_0=21M materials and rows, proper and connected. The repeated slots in the force row are now distinct physical clones, synchronized by the actual equalities. All exact logical assignments backfill using canonical private pairs (1−x,0), preserving real degree≤2 Boolean functions; any exact physical target synchronizes its actual clones and projects to the logical exact rows. In each actual cloud equality row the canonical mean pattern is (p_x,1−p_x,0), a complementary pair or constants, never a genuine all-positive row.

The template normal subspace generated by actual representative clones of the input bits has rank d=m+1, since every one of their Boolean tuples is attained by a true exact physical word. Full raw normal equality synchronizes clones of each logical bit already in the odd chart, so every actual clone of a template input has the corresponding fixed affine template readout. In the certified canonical response mean, every physical half pair component is also anchored: each half private material in a cloud row connects in the fractional half graph to a half clone of its owner; half clones of the input variables are fixed, and each clone of a logical complement c_h or c_i participates in a payload complement row with a fixed input clone (these complements each have exactly one logical occurrence). Thus all active physical half components have prescribed roots. Mean-zero canonical private partners are fixed zero in this MEAN response class; we do not claim arbitrary unpinned exact physical completions choose those partners zero. The quarter/three-quarter function constraints across every actual cloud row are exactly of the pair-complement type, so the stated functional graph backend works on this verified physical mean directly, not merely on a hidden source cost.

In contrast any quarter-material cover of the genuine physical payload rows has size at least 3m: each of the 3m repeated genuine payload rows uses its own distinct pair of quarter-material occurrence clones, with neither clone in another genuine payload row (their other rows are equality pairs). Even if verified equal-bit material classes are merged, the corresponding logical cover still needs at least m entries. The previous small quarter-anchor-cover parameter can therefore be large while the new active half-root parameter k=0. Moreover d=m+1 grows linearly with the base size, not logarithmically; the cross-prime real quadratic catalogue remains polynomial via its four-relevant-bit theorem. This is a strict structural parameter contrast on an easy positive class, not a universal algorithm lower bound.

The established deterministic exact-GF(2)-repeat polynomial-size logarithmic-girth lift applies to this proper connected cubic base. On an accepted repeat lift the actual raw template clone normals repeat, and the true exact universal response words/means above repeat by the incidence covering; every actual payload/equality row retains its base type. Every actual half private vertex still has its equality edge to a corresponding half clone, and every complement clone still has its payload complement row with a fixed template-input clone, so all physical active half components remain anchored in the repeated template normal convention. The quarter owner count scales by L (payload rows distinct, each occurrence in one such row). Only exact-repeat positive transfer is used here, no generic parser of raw lifts, no fixed-gap NO claim, no new raw experiment.

## 6. Scope

The quarter-grid mean, compatible real quadratic (or exact joint GF2/GF3 low-degree) response functions, template and active half-root parameter are measured prerequisites. The procedure is exact for the specified response mean and degree class and returns actual physically verified exact words, without a small quarter-anchor cover requirement. It does not imply every native YES provides such a mean, few unrecovered half roots, any suitable small-degree response representation, or a universal fixed-gap algorithm. The general NP⊆QP/BPP target remains open.
