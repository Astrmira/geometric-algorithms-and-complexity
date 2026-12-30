# Guarded mode and recursive split DP gives a full-chart positive indicator certificate

2026-12-28. Graph/C3/B4/C7. Extends the direct min-sum slack certificate to all-phase mode/split solvers. Unlike a certificate on only one restricted branch, the resulting identity holds on the FULL original phase chart; it does not assume any branch pin is necessary. A losing branch of a successful all-phase objective solve itself supplies a necessary forbidden phase coefficient. No new stock run, no general rank/width guarantee, no arbitrary nonodd gap inference.

## 1. One full mode split and exact guarded identity

Let Q be the actual rational objective on a verified independent phase normal space V (e.g. Q3 on the full raw odd chart). Choose a measured subspace H of normal directions to branch, choose a fixed linear complement L so V=H direct sum L. For each evaluation mode eta in H*, write Q_eta for Q restricted to the affine phase mode, as a function of the remaining independent functional on L. These cover ALL full phases without assuming any mode is a target-safe single branch.

Suppose the true minimum beta_eta of each residual objective is computed exactly, with a finite nonnegative indicator certificate

    Q_eta = beta_eta + sum_(j,e) lambda_(eta,j,e) I_(U_eta,j,e),
    lambda >=0,

on its entire quotient phase chart, where identified U_eta,j are subspaces of the chosen complement L. The direct min-sum elimination slack extraction theorem supplies this certificate on a complete parity-factor chart of measured small width: each bag evaluation extends to a global residual functional, its finite message slack is nonnegative, and the exact telescope gives beta_eta. In this local identity beta_eta itself need not be nonnegative if the global objective or a component has signed cost; only true FULL minimum being certified as nonnegative uses Q>=0 globally.

Put beta=min_eta beta_eta. The full phase identity is

    Q = beta
        + sum_eta (beta_eta-beta) I_(H,eta)
        + sum_(eta,j,e) lambda_(eta,j,e) I_(H,eta) I_(U_eta,j,e).

For any full phase, exactly one H indicator is one, and on that mode the displayed identity is simply its residual certificate. All coefficients outside beta are nonnegative, including the branch surplus beta_eta-beta. Because H and L are independent subspaces, each product I_(H,eta) I_(U,e) is precisely the single full phase indicator I_(H+U, eta direct sum e), of rank dim H+dim U. This is an exact coefficient equality on the entire original independent phase cube, hence every newly introduced virtual coefficient not in the actual objective is exactly zero after summation. Check it by exact Fourier arithmetic if delivering a certificate. More generally a product of compatible affine phase predicates on any overlapping subspaces is one full indicator on their sum, and incompatible ones give zero, but the chosen complement avoids any uncertainty here.

If Q>=0 globally, beta>=0. If beta=0 and a mode has beta_eta>0, every true exact target has I_(H,eta)=0, now with an explicit positive multiplier beta_eta in the FULL raw certificate. For dim H=1 this is a necessary unary affine pin acquired directly from exact both-branch optimization, not presumed necessary in advance and not reliant on a positive-coefficient LP. If more than one mode ties at minimum, no strict exclusion of those tied modes follows. For an exact NO, beta>0 is the true positive odd minimum; not an arbitrary legal nonodd gap.

For a full dictionary period H, the number 2^dim H of modes is already polynomial in original dictionary size. With measured residual elimination width w the residual bag rank is at most w+1, so this full certificate has rank at most dim H+w+1 (branch-surplus indicators rank dim H) and explicit size 2^{O(dim H+w)} polynomial in the original encoded chart. The actual mode coefficient lists are computed by the earlier exact Walsh transform; their signed physical multiplicities preserved.

Root's separately reported actual raw full hub control had phase minima W=18596 and W=13440=N/3 on N=40320. In Q3=(3W-N)/2 units these are 7734 and zero. Therefore the above full-chart construction, if implemented using the exact residual tables, gives the losing hub unary phase a positive coefficient 7734 immediately. This is a mathematical consequence of the verified both-phase minima, not a separate actual certificate replay here. The raw exact NO slack proof and future guarded YES certificate are root-administered measured artifacts.

## 2. Recursive component split-tree and guarded context certificates

Use C7's exact structural phase-independent split tree. At each current true normal matroid component, choose a nonzero pivot label h (or a whole chosen block subspace of pivots P). Split the normal space into P plus fixed complement; after quotient, child components have independent direct-sum spaces. Geometry, children and residual bags are independent of actual pivot phase. A path from an original component to a node has a canonically chosen lifted ancestor pivot span H_A in the ORIGINAL normal space (directly sum the successive pivot spaces using their fixed nested complements). Each chosen pivot at its level is nonzero in current quotient, so lifts are independent of all previous ancestor pivots. Distinct child components occupy independent complement directions. For a branch context alpha, the values of ancestor pivots are a genuine evaluation on H_A; they are not new physical coordinates.

For an incoming objective context alpha at a structural node u, write the exact local mode-e expression as

    Q_u^alpha restricted to e
       = c_(u,alpha,e) + sum_(v child of u) Q_v^(alpha,e),

where c collects actual zero-normal/constant contributions and child objectives contain correctly reaggregated signed physical coefficients. This is the standard exact coefficient split. Let m_u^alpha be its true component minimum, computed recursively by

    m_u^alpha = min_e (c_(u,alpha,e)+sum_v m_v^(alpha,e)).

Define the nonnegative local branch surplus

    g_(u,alpha,e) = c_(u,alpha,e)+sum_v m_v^(alpha,e)-m_u^alpha >=0.

At a leaf, compute exact measured-width elimination and extract local phase slack tables R>=0, so leaf objective minus its minimum is their nonnegative indicator sum. If a leaf uses some further explicit feedback branching rather than eliminating directly, it can be treated as additional pivot context before the leaf slack extraction, with the corresponding rank/count increment.

Fix any full original phase and follow its unique phase mode at every structural pivot in its component tree. The local identity

    Q_u^alpha - m_u^alpha
       = g_(u,alpha,e) + sum_v (Q_v^(alpha,e)-m_v^(alpha,e))

holds on that mode. Recursive substitution and summing independent initial components (plus the fixed original constant) gives Q minus its true global minimum as the sum of the selected branch surpluses over all internal nodes and all selected leaf slacks. Each internal node appears for its one ancestor context in this evaluation, not for the Cartesian product of sibling modes. Each leaf slack term depends only on its bag phase and that leaf's ancestor context.

Turn this into one full-chart coefficient identity by including EVERY possible local context term, guarded by its exact context indicator. More explicitly:
* for each internal node u and ancestor context alpha, each current pivot evaluation e, add g_(u,alpha,e) times the phase indicator on H_A plus the lifted current pivot subspace, prescribing (alpha,e);
* for each leaf context alpha and each local bag slack atom lambda I_(U,e) (U lifted by nested complements into the original space), add lambda times the combined phase indicator prescribing both ancestor values alpha on H_A and local evaluation e on U.

A branch/leaf term vanishes automatically on full phases not having its ancestor choices. Therefore on every full phase this combined sum is exactly the recursive selected-context sum just proved. All coefficients are nonnegative. Every guarded term is a genuine full original normal-space phase indicator, rank at most the number of ancestor pivot dimensions plus its local indicator rank; nested complements give independent sums. The exact Fourier coefficient identity follows pointwise. This is a single certificate on the full raw chart, not a list of separate unexplained branch certificates.

If maximum cumulative pivot dimensions on any root-to-leaf path is K and max residual elimination width is w, all guarded leaf atoms have rank <=K+w+1, internal branch-surplus atoms rank <=K (or the precise cumulative current pivot rank), and total context enumerations follow the same 2^K times polynomial-node bound of the phase-context optimizer. Include full phase partition of each used bag span, explicit term expansion takes 2^{O(K+w)} polynomial, with measured exact rational coefficient costs. In the exact recursive full-period method previously frozen, each path mode count is at most |S|+1 by multiplicative coset shrink, so K<=log2(|S|+1); this avoids any product of sibling decisions. No generic small K or w is asserted.

## 3. Scope and robust proof compatibility

The identity holds on the original whole affine chart before the mode/recursive branch decisions. Thus if that chart was the FULL raw odd affine chart, there is no untracked branch restriction for this certificate. B4's robust full-word direct coefficient transport can use its actual concrete phase lifts and verified row-span witnesses, if appropriately computed. The existence of an odd positive coefficient certificate is not itself a robust LEGAL defect lower; a separate charge bound is essential. B4's high-girth fixed-rank robust method barriers remain in force under their precise assumptions. If the original chart already contained untracked canonical or necessary pins, guarding only later search branches does not remove that earlier issue.

This proof is an elementary exact partition-and-telescope composition. It extends the direct min-sum slack certificate and does not require a normalized pseudo-moment polytope to be globally exact. C3 prior exact bag moment gluing, C7 recursive component contexts, and B4 phase indicators and robust transport credited; Graph guarded extraction. The construction has conditional measured rank/width only, no generic favorable pivot tree or NP/QP/BPP claim.
