# Nonlinear Boolean switch retractions by linear finite-difference synthesis, commuting direction bank and exact coset representatives

2026-12-28, C3. Stronger than affine rank-one global relation-space invariance: along a measured direction, choose which member of each actual binary phase pair survives by an UNKNOWN bounded-degree Boolean polynomial switch, solve its coefficients LINEARLY using actual necessary polynomial identity space. For an independent bank impose exact finite-difference equivariance, obtain a nonlinear but fully explicit representative per coset, preserving existence of a true exact target while dropping one independent bit per direction. This can escape even the logical nondegenerate quadratic obstruction to every affine rank-one retraction. Crucial distinction: new phase parametrization generally nonlinear, NOT an affine odd chart on which prior actual matrix HNF readout formulas may be blindly reapplied. No generic small switch degree/bank or NP inclusion. Credit standard Boolean derivative and polynomial consequences, C3 prior exact divided monomial lattice and affine retraction, NAV/C4 global target-preserving maps. No new raw.

## 1. Actual measured target system and nonlinear one-direction switch

Start with any actual affine phase cube x∈GF2^d (independent coordinates), all actual physical bits known affine functions, odd chart as usual. Original actual exact target system consists of verified Boolean polynomials f_r(x)=0, simultaneous zeros exactly true targets via original row verification. In typical actual native odd chart, f_r actual count-three indicator, degree≤2. More general measured polynomial target system can be used if every x maps to actual candidate with exact target iff its equations zero (including a fully verified earlier nonlinear parametrization). Use k=max original degree. All polynomials represented uniquely as squarefree over GF2 in the Boolean ring x_i²=x_i. 

Let Q_K be ANY measured linear space of valid polynomial identities of degree≤K, all vanishing on EVERY true exact target in this current cube. Include original equations where degree≤K. Previous expanded eval lattice and divided Möbius product profile projection on an AFFINE current phase cube gives such identities; also ordinary known polynomial multiples of target equations are valid. If using only a partial measured space, all membership tests below sufficient, not necessary. True target locus not approximated by arbitrary numerical confidence.

For a given actual NONZERO primal translation direction v, seek unknown Boolean polynomial switch t(x) in a chosen squarefree monomial bank of degree≤s (constant included as allowed). Define map

       R(x)=x+v t(x).                                           (1)

It may be nonlinear in x. Enforce exact direction-equivariance 

       D_v t(x)=t(x+v)+t(x)=1                                    (2)

as Boolean polynomial identity. This is a LINEAR coefficient system for unknown t because translation v fixed and squarefree reduction linear. On each binary pair {x,x+v}, function t has opposite values. If t(x)=0, R fixes x; if t(x)=1, R sends to x+v with switch0. Hence image = {t=0}, exactly one representative per pair, idempotent and a genuine retraction. This is a cardinality/dimension parameterization reduction, not affine dimension of its image (image may affine-span whole domain). Such t always possible abstractly (choose linear u with u(v)=1), but additional target-preservation constraints below matter.

For any Boolean polynomial f, exact pointwise identity from t(x)∈{0,1}:

       f(R(x)) = f(x)+ t(x) D_v f(x).                            (3)

The right side is also exact in reduced squarefree coefficient ring. D_v f has degree≤deg f−1 by cancellation of top monomials under constant translation (constant f derivative0). Thus t D_v f_r degree≤s+k−1. Choose measured K≥s+k−1 (and K≥k if retaining original equations; if s=0 no nonzero v can satisfy (2)). Impose

       t·D_v f_r ∈ Q_K        for every ORIGINAL target equation r.
                                                                   (4)

No need require all higher valid identities preserved as a polynomial SPACE: if x true target, f_r(x)=0 and (4) guarantees f_r(R(x))=0 for all original rows, hence R(x) true target. This is enough for target-existence preservation. Crucially D_v f_r is known polynomial, unknown switch enters linearly; after multiplying each candidate monomial and reducing squarefree, actual membership in Q_K is a GF2 linear coefficient condition via annihilator/elimination (include new monomial IDs absent from Q_K with zero column, do not discard). Thus (2) AND (4) constitute one exact linear system on switch coefficients, solved polynomially in measured coefficient dictionary size/degree. We need not search over all nonlinear switch functions. If feasible, return actual polynomial and verify coefficients/identities exactly. If infeasible, no such measured switch meeting this specific identity-space membership criterion; not target NO and not absence of all nonlinear maps. For FULL valid degree≤K space, conditions (4) necessary for any degree≤s switch preserving target locus because f_r∘R+f_r vanishes on all true targets and has degree≤K. Thus complete for prescribed v, switch monomial bank and one-representative condition when full Q_K available; partial Q_K suffices only.

Bounded degree coefficient dictionary count O(d^K) (full sum binomial), polynomial for fixed K, N^{O(log N)} if d≤N and K=O(log N); smaller actual monomial support banks can be measured. Number of equations includes actual original row IDs and exact coefficient tests. Prior divided monomial eval-lattice acquisition may itself be N^{O(K)} when applied correctly to affine chart. No generic guarantee switch feasibility at any small degree, large usable bank, or eventual small parameter count. If no safe map found, honest UNKNOWN for this mechanism.

## 2. Independent direction bank, commuting switches and exact nonlinear chart

Given measured independent nonzero primal directions v_1,...,v_h, choose unknown degree≤s Boolean switches t_i. Demand

       D_(v_j) t_i = δ_ij   for every i,j,                      (5)

as exact polynomial identities, and for each i require (4) along its v_i and switch t_i for every ORIGINAL target equation. These constraints are all LINEAR in unknown coefficients (directions fixed). They decouple by switch index though each uses all directions. Each individual map R_i=x+v_i t_i(x) preserves actual true targets by (3)–(4) and is idempotent by diagonal derivative1. Cross derivatives zero imply t_i unchanged under translation along v_j for j≠i, hence under R_j; all maps commute. Therefore joint R=composition is

       R(x)=x+Σ_i v_i t_i(x),

and its image t_i=0 for every i, fixing image points. Composition preserves true target locus, so parent cube has actual exact target iff image does. This is existence-preserving recourse, may discard many true exact words by mapping them to representatives. Not preserving arbitrary soft near energy.

In fact (5) exactly specifies this commuting line-transversal structure: for each i diagonal derivative1 means it picks one per v_i pair. For independent v_i,v_j, if such two line-switch maps commute, comparing their independent v_i,v_j coefficients gives t_i(R_j(x))=t_i(x); on points with t_j=1 this implies D_(v_j)t_i=0, and on paired points with t_j=0 the same derivative equality follows because t_j toggles and D_(v_j)t_i invariant under v_j. So cross derivative zero is also necessary for commuting these independent one-direction switches. No claim other noncommuting/composite nonlinear maps captured.

Exact parameterization: let W be any linear complement to span{v_i}. Every original phase x uniquely equals w+Σ_i a_i v_i. From (5),

       t_i(x)=t_i(w)+a_i.

Thus the unique image representative of this actual coset is

       x(w)= w+Σ_i v_i t_i(w),      w∈W ≅ GF2^(d−h).           (6)

This is a polynomial map of degree≤max(1,s) in independent residual phase coordinates, injective (coset determines w), onto the joint image. There is EXACT dimension-of-parameter decrease h even if image affine span not reduced. Backfill original physical bits/rows by actual formula composition; any residual true target gives original exact target, and conversely every original exact target maps to one residual representative target by verified R. No target guess needed.

Measure candidate independent directions (e.g. previous support-b true eval difference list in affine chart, or any actual direction bank). Test feasibility of all switches/constraints on a proposed bank. Since subbanks of feasible ones preserve feasibility with inherited switches, greedily extend candidate bank/re-solve all coefficient systems as needed; inclusion maximal relative candidate list, not guaranteed maximum size. If large h found, meaningful compression. If residual coordinate count small O(log²N) enumerate all w, evaluate actual physical bits and original exact row counts, giving exact QP under that measured size. If larger, retain nonlinear parametrization and seek further verified solver/prolongation. No all-target affine obstruction contradiction: image only needs one representative of solution set under these maps.

## 3. Nonlinear chart continuation: explicit limitation and allowed exact alternatives

Although original x were affine phase coordinates for physical material readouts, the new actual physical word as function of w in (6) generally has degree s, NOT affine. Original target equations after substitution are exact squarefree polynomials in independent w of degree at most k·max(1,s) (direct composition; individual rank1 identity may give tighter k+s−1). We can compute them under measured expansion caps, and use actual quadratic backend if degree remains≤2 or higher polynomial methods with correct chart. We can also attempt another switch synthesis using these exact CURRENT original-target polynomials and verified valid identities (ordinary polynomial multiples included), updating degree/support bounds and physical backfill each stage. No blindly reusing old affine normal dictionary or integer real row equation on nonlinear w variables.

If one wants to use arithmetic eval lattice again, must construct actual TRUE integer Walsh expansion of current target functions on independent w (verify exact integer values; sparse expansion only measured), and apply HNF on the corresponding actual derived linear characters, NOT treat physical bit readouts as linear. A weaker always-safe formal option: for each current GF2 target polynomial, use its exact divided readout monomials on the TRUE independent w cube and impose the corresponding integer congruence modulo2 (integer slack variable). This preserves all true targets but may add no strength beyond ordinary polynomial relation linear algebra: unconditional ordinary monomial integer affine span on the full independent cube is generally full (Möbius inversion), so bare modulo-two linear monomial constraints do not magically give extra nonlinear info. Need measured stronger translated/integer consequences to gain more. No generic bounded degree under repeated nonlinear compression. This is an explicit limitation, not a claimed iterative universal NP solver.

## 4. Strict logical resolution of prior affine rank-one obstruction

Previous fixed-dual proof gives true logical target S={x:q(x)=0} for a nondegenerate quadratic q on GF2^{2m}, m≥2, with NO affine rank-one retraction preserving S in ANY direction (unmatched target points on derivative-one slab form nonaffine quadratic graph). Here show a simple degree≤3 switch along ANY fixed nonzero v, bypassing that impossibility. This is purely logical quadratic zero set, NOT asserted native direct chart without auxiliary verification.

Let δ(x)=D_v q(x) affine linear. Then D_v δ=0 (difference toggling twice, or polar alternating). Choose any linear u with u(v)=1. Define squarefree Boolean switch

       t(x)= δ(x) q(x)+(1+δ(x))u(x).                             (7)

Degree≤3, exact. Since δ invariant under x+v and D_v q=δ, D_v u=1,

       D_v t = δ·δ+(1+δ)·1 =1

over Boolean ring (δ²=δ). Thus picks precisely one representative per v pair. Moreover

       t D_v q = t δ = δ q,

as δ(1+δ)=0, δ²=δ. This is a VALID degree≤3 identity on exact target q=0 (explicit ordinary polynomial multiple). Hence (4) holds already with a verified identity space containing δ q (no full HNF needed for this control). From (3) actual

       q(R(x))=q(x)+δ(x)q(x)=(1+δ(x))q(x).

When q=0, value remains0. Intuitively in the derivative-one slab each pair has exactly one target; t=q selects the true target, while in derivative-zero slab both points have equal target status and arbitrary u selects one. Thus existence-preserving nonlinear switch works along every v of this nondegenerate q despite absolute impossibility of affine rank1 target retraction. Its image is generally nonlinear, as expected. This is a genuine next mechanism beyond all affine/quadratic-polar star restrictions, scoped one-equation logical resolution, not a general native source solver.

More generally set B(x)=Boolean OR of all actual target violation bits f_r(x) (true target iff B=0). Formally δ=D_v B, t=δ B+(1+δ)u yields same argument for every target set, and some Boolean one-representative switch always exists for any direction (select a target if pair has one). But B's exact reduced polynomial may have enormous degree/support, and proving its products in measured Q_K may require exponential data. This is NOT a generic efficient switch construction, only explanation why nonlinear search has no absolute set-theoretic obstruction when degree unconstrained. Conversely if target set contains exactly one representative per v-coset and that graph is a high-degree Boolean function on complement, any safe one-representative switch must agree with that unique graph, so no universal purely set-theoretic low-degree guarantee. We make no unproved direct native family claim from this observation.

The algorithmic contribution is the explicit LINEAR synthesis at measured degree and joint commute constraints with exact polynomial residual chart/backfill. It preserves target existence, not all target words and not arbitrary approximate cost. No generic favorable switch rank/depth, source recognition, NP⊆QP/BPP proof, or new raw run.
