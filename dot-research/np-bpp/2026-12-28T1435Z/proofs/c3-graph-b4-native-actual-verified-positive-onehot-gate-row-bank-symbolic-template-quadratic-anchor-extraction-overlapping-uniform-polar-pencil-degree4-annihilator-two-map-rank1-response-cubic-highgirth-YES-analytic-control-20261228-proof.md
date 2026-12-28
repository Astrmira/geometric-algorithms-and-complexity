# Actual verified gate banks acquire overlapping high-rank quadratic anchors and force two degree-four response maps

C3/Graph/B4, 2026-12-28. Pure analytic positive source and structural response acquisition control for the new projective-pencil annihilator theorem. The construction deliberately uses simple positive exact-one arithmetic gates whose local menus can be verified and composed without an unknown target word. It shows how highly ranked overlapping quadratic anchors can arise from actual fixed template data rather than being externally supplied symbolic functions. No claim of a general blind gate parser, generic favorable pencil, fixed-gap NO, or new raw generation. Standard positive onehot/occurrence cloud compilers credited.

## 1. Exact function propagation from measured local row banks

In a verified actual or exactly reconstructed logical exact-one row bank, a small local set of zero/one relations can be tested literally: identify its input materials, enumerate their feasible finite profiles and all internal assignments, and check whether a designated output is uniquely determined by the inputs. If the input materials' response FUNCTIONS on a fixed template cube are already known, then this checked local menu gives a necessary output response function for every globally exact extension on that cube. This is simple finite composition, not a promise that arbitrary raw local regions have a suitable output or an efficient parser. When a polynomial feature class is used, compute the composed squarefree function and verify its degree; if it exceeds the measured class, no response of that degree can realize the same full template with that forced output. The output uniqueness statement holds for every exact target extension, not just for one canonical choice of otherwise-free private functions.

We give an explicit analytic source where a verified sequence of such local banks produces two high-polar-rank quadratic output functions with a uniform projective pencil, even though the template readouts themselves are affine coordinate bits. The later degree-four response maps are those of actual physical words after the known occurrence compiler and a verified existence-preserving canonical split choice.

## 2. Small positive exact-one onehot gates and their response degrees

We use positive logical exact-one rows, each row a sum of three Boolean occurrences equal to one as an INTEGER equation; repeated logical slots are allowed in this source and become distinct physical occurrence clones later. Introduce a common forced-zero logical variable z_0 and a forced-one z_1 by the row

    z_0 + z_0 + z_1 = 1.

Boolean integrality gives z_0=0, z_1=1. Whenever a complement of a logical bit x is needed, create a fresh complement c_x with row

    x + c_x + z_0 = 1,

so c_x=1−x. Fresh copies of complements in different gates are allowed and exactly enforce the same target value.

For two input bits x,y in a gate, introduce four state indicators w_00,w_01,w_10,w_11 and two private bits a,b. Make fresh input complements c_x,c_y with their two rows, and the following five core rows:

    w_00 + w_01 + a = 1,
    w_10 + w_11 + b = 1,
    a + b + z_0 = 1,
    w_10 + w_11 + c_x = 1,
    w_01 + w_11 + c_y = 1.

Adding the first two and using the third gives sum of the four w indicators equal to one (ordinary integer equations). Hence exactly one state is selected. The last two enforce its first and second state bits to be x and y. This gives precisely the four intended states and a unique choice of all internal bits for each pair of inputs: w is the onehot indicator of that pair, while a and b are fixed by the first two equations. Conversely the intended state and private values satisfy every row, so there are no additional input restrictions.

* **AND gate:** take output to be the material w_11 itself. It equals xy. Including the input complement rows, there are exactly seven logical rows, eight new logical variables (two complements, four w, two a,b), with the output among them.
* **XOR gate:** use the same bank and add a fresh output t, its fresh complement c_t and rows t+c_t+z_0=1 and w_01+w_10+c_t=1. The output is t=x XOR y. This has exactly nine logical rows and ten new logical variables. All internal values remain uniquely defined by x,y.

These are verified finite row menus with standard 0/1 semantics. For functions of the template bits, if inputs have Boolean squarefree degree≤2, each w indicator is the product of two input literals (x or 1+x, y or 1+y), hence degree≤4. Input complements have degree≤2, a,b are determined by lower group sums (in fact a=x,b=1+x), and their degree does not exceed four. The XOR output itself is the GF(2) sum x+y, hence remains degree≤2; its complement has the same bound. An AND gate used on affine template bits has output degree≤2 and all its auxiliary functions also degree≤2. Thus an XOR chain of such quadratic product outputs propagates fixed quadratic parity sums and may have quartic onehot auxiliaries, but **no response degree exceeds four**. Every forced output/function can be acquired by propagating the verified gate table from the fixed template input bits; no target phase is supplied for that propagation.

## 3. Two overlapping high-rank quadratic anchors with uniform projective pencil

Fix r≥3. Take three disjoint groups A,B,C, each containing r independent pairs of template bits (x_{G,i},y_{G,i}), so there are d=6r independent freely varying template bits. First acquire the 3r pair products by AND gates. Define the fixed output functions by XOR chains:

    f_1 = sum_(i in A or B) x_{G,i} y_{G,i},
    f_2 = sum_(i in B or C) x_{G,i} y_{G,i},

where the sums are over GF(2). Each chain uses 2r product inputs and 2r−1 XOR gates, with the product outputs in the shared group B reused by both chains. The gates enforce exactly these quadratic functions for every choice of the template bits, not merely their expected values. All logical gate material responses exist with degree≤4 by §2.

These quadratic anchors share the entire B block, so they are not disjoint-function guards. Their top polar pencil has a particularly transparent uniform rank certificate over the algebraic closure of GF(2). For any (λ,μ) not both zero, the top combination λf_1+μf_2 has coefficients λ on all pairs of group A, λ+μ on group B, and μ on group C. At least TWO of these three scalars are nonzero: if one input scalar is zero the other and the sum are nonzero; if both are nonzero and the sum zero the two individual scalars are nonzero; otherwise all three are nonzero. Each group with nonzero coefficient is the direct sum of r nondegenerate two-coordinate alternating blocks, and different groups act on independent coordinates. Therefore every projective pencil direction has polar half-rank at least 2r≥6, strictly greater than the degree bound s=4. This verifies the full algebraic-closure rank premise of the P¹ overlapping-anchor annihilator theorem, not just the three GF(2) directions. Alternatively the measured polynomial pencil rank test from that theorem can verify it directly.

## 4. Many independent nonlinear recourse variables with automatically acquired two-map catalogues

For an integer m≥1, add distinct logical materials g_j,h_{j,1},h_{j,2} for j=1,...,m, and two positive exact-one rows per j:

    f_1 + g_j + h_(j,1) = 1,
    f_2 + g_j + h_(j,2) = 1.

Here the material names f_1,f_2 denote the outputs of the already verified gate chains, so their response functions are fixed by actual row semantics across all template modes. In ANY degree≤4 universal exact response extending this full affine template cube, both rows force the function g_j to vanish on the respective anchor supports:

    f_1 g_j = f_2 g_j = 0 pointwise.

Apply the exact overlapping quadratic annihilator theorem with s=4 and the uniform pencil certificate from §3. We obtain

    g_j ∈ (1+f_1)(1+f_2) P_0
        = { 0, (1+f_1)(1+f_2) }.                    (1)

Thus every downstream output's complete possible degree-four response catalogue is contained in two explicitly acquired functions; there is no externally guessed map bank. The product guard is nonzero, because the all-zero template assignment gives both anchors zero. It has exact degree four: for example choose one pair from A and one from C; their full-pair product occurs in q_1 q_2 with coefficient one, since only the A factor can come from q_1 and only the C factor from q_2 in that monomial. Higher-degree terms are absent. The two maps in (1) are genuinely different and one is nonlinear.

Both options really extend, independently for every j. If g_j is either zero or the displayed complement product, it is pointwise disjoint from each f_l. Define

    h_(j,l) = 1 + f_l + g_j    in GF(2),    l=1,2.

These have degree≤4 and each actual integer row then has exactly one selected bit at every mode. All gates already uniquely extend the input. Choosing one of the two g functions for each j therefore gives a valid universal degree-four response, with the corresponding h functions forced. Conversely every such response on the logical downstream materials must have precisely these choices by (1) and row parity. The response coefficient projection for each g_j is EXACTLY rank one (a two-element affine space of functions), and that of each matching h material also rank one with its fixed offset. This is a constructive measured acquisition of a complete nonlinear response bank using the overlapping pencil theorem, not a small-affine-hull assumption on the original target phases.

No universal response of degree≤3 can realize this entire fixed template with these verified gate rows: in the first XOR gate combining two distinct pair product outputs on disjoint template pairs, the forced w_11 state indicator is their product, the monomial on four distinct independent template bits. Its Boolean squarefree degree is exactly four, so no degree≤3 representation on the full cube is possible. This strict degree distinction is a statement only about this universal response class and template; ordinary individual exact targets obviously still exist.

The original unconditioned target space is large. At the all-zero template INPUT assignment (all x,y zero), both fixed anchors are zero, and each individual g_j target bit may be chosen independently, with h_(j,1)=h_(j,2)=1−g_j. All earlier gate bits are fixed. These are 2^m exact logical words forming an affine product cube of dimension m. Thus a small template response rank parameter here does not require a small global affine target/kernel dimension. We do not assert the entire target affine HULL equals this cube.

## 5. Actual positive proper cubic compiler, exact counts, and high-girth repeat scope

Count the explicitly described logical rows, always keeping each occurrence:
* One constant force row.
* 3r AND gates, seven rows each, for the pair products.
* Two XOR chains, each with 2r−1 gates of nine rows.
* 2m downstream rows.

Thus the logical row count is exactly

    M=1+21r+18(2r−1)+2m = 57r−17+2m.

For clarity the two XOR chains contribution is 2*9*(2r−1)=36r−18. The number of distinct logical variables in this literal fresh-gate implementation is

    6r + 2 + 8*3r + 10*2*(2r−1) + 3m
      = 70r−18+3m.

Every logical material is used: input/complement, four state indicators, private pair and gate outputs occur in their gate equations, and the downstream bits occur in their stated rows. The logical incidence is connected via the common z_0 constant used in every gate's complement/core rows, the gate wiring, and the downstream edges. Duplicate logical slots in the force row are the only necessary repeated-slot device; actual properness will not rely on any source row distinctness.

Apply the established 21× occurrence cloud compiler for positive logical exact-one rows. Briefly, repeat each logical row three times with a distinct clone for each occurrence in every copy (including separate clones for repeated logical slots). There are 9M clone materials and 3M actual payload rows. For a logical material of occurrence count d_i≥1, synchronize its 3d_i clones using the edges of a connected cubic bipartite multigraph with d_i vertices on each shore (e.g. two identity perfect matchings and one cyclic-shift matching). At each graph vertex introduce a fresh private pair (a,b) and three actual rows (clone,a,b) using the three incident edge clones. Every clone belongs to one payload row and two equality rows; each private material belongs to three rows. All actual row scopes are distinct, and all have three distinct physical IDs; parallel auxiliary graph edges correspond to distinct clones, not duplicate scopes. There are sum_i 2d_i=6M such private groups, 12M private materials, and 18M equality rows, so the actual inventory has

    N_0=21M materials and 21M rows,

is proper square cubic and connected.

Exact physical assignments synchronize all clones of each logical material by comparing their actual equality rows and using the connected auxiliary cloud; projection of payload rows then gives the exact logical assignment. Conversely every logical exact solution extends to actual exact rows by choosing the canonical private pair

    a=1−x_i, b=0

at each cloud group. These are true 0/1 functions, so if x_i has polynomial degree≤4, this canonical physical backfill also has degree≤4. The logical affine template cube is carried by one actual representative clone for each of the 6r original freely varying input bits. Its actual homogeneous coordinate normals are independent in the full odd phase chart: every Boolean tuple of these input values is realized by a true exact physical assignment as constructed, so no affine relation among their actual readouts can hold universally. Thus the template is an actual normal subspace of rank d=6r. Any other physical material whose raw affine normal lies in that span has its bit fixed by the corresponding affine template evaluation, and the constructed physical exact response automatically obeys it.

In any actual universal response, exact equality rows synchronize the relevant clone response FUNCTIONS at every template mode, so the measured logical gate projection, fixed anchors and downstream annihilation argument remain valid on their payload readouts. On the **full unpinned** physical chart the private pairs may admit additional free response functions; we do not claim all their local projections have rank≤1. The canonical existence-preserving split makes the stated two-map acquisition an exact sufficiency/backfill method for the physical whole instance, and the necessary rank-one bound for the downstream logical clone readouts already holds for all true degree≤4 responses. There are no hidden source labels assumed in the abstract recipe: the gate row bank and equality identifications are part of the verified construction/certificate, not a universal blind parser of arbitrary raw stocks.

Choose m=2^(6r) as r grows. Then d=6r=O(log N_0), while the true target cube of dimension m at the zero input tuple gives physical binary homogeneous dimension at least m (canonical clone coordinates injectively realize it). Real dimension is also at least m because varying these independent downstream bit choices yields independent physical affine directions. No exact formula for the entire full physical real or binary nullity is needed or asserted. This is a growing high-dimensional positive class with a small template and mechanically acquired fixed high-rank **function-space** anchors, not a small kernel stock.

The established deterministic exact-GF(2)-repeat polynomial-size logarithmic-girth lift for proper connected square cubic bases applies here. On an accepted exact-repeat L-sheet lift, all raw odd phase normal dependencies repeat from the base, and every true exact physical word (hence the degree≤4 response map) repeats. Recovering or using the verified base quotient is a separate measured prerequisite for its gate certificate. The anchor template rank d and response functions/degree restrictions persist; the true target cube dimension at least m also persists. Because lifted N=N_0 L is polynomial in N_0, d=O(log N). We claim only exact-repeat positive transfer, not fixed-gap NO soundness, not a generic automatic gate-bank parser on unrelated high-girth inventories, and no new raw lift construction.

This actual analytic example illustrates a concrete source of overlapping high-polar-rank anchors from certified local row-bank geometry and a genuine degree-four two-map compression proved by the projective annihilator theorem. It is an easy satisfiable family (one may simply choose g_j=0 everywhere), so no generic algorithm lower or NP/QP/BPP implication follows. The broader challenge of mechanically acquiring such anchors and favorable response/template geometry on arbitrary inputs remains open.
