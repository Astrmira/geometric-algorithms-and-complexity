# Intrinsic integer cut-interface exact sequence: rank and torsion entropy under lattice refinements

2026-12-27. Connects bounded-rank whole-normal-flat Boolean integer-hull closure to the exact free+finite torsion shore DP. Interface depends intrinsically on the actual homogeneous lattice, not its Smith presentation. Exact rank and torsion change under refinement, measured crossing entropy budget, strict fixed-cut abstract example using the previously verified E7 first flat. No generic low budget, no native high-girth claim or arbitrary solver lower.

## 1. Intrinsic interface

Let E be physical coordinate ground, F=Z^E. For a genuine homogeneous integer lattice L⊂F (difference lattice of nonempty affine chart a+L), and cut S,T=E minus S, let L[S]=L∩Z^S and likewise L[T], restricting support to actual coordinates. No primitivity assumed. Define finitely generated abelian interface

    I_L(S)=L/(L[S]+L[T]).
    r_L(S)=rank L−rank L[S]−rank L[T].

For L=ker_Z A this free rank equals actual free-column connectivity by ordinary rational rank-nullity. In the dual coordinate normal matroid of the real homogeneous chart, rank of the labels S equals dim π_S(span_R L)=rank L−rank L[T], so its connectivity is the same r_L(S). This is the usual primal/dual matroid relation, refined by intrinsic integer torsion.

Suppose f:F→G specifies the exact homogeneous chart, L=ker f, for a finitely generated abelian group G. The earlier exact shore DP uses U_S=f(Z^S), U_T=f(Z^T), W_S=U_S∩U_T. Then I_L(S) ≅ W_S EXACTLY. Indeed write any h∈L uniquely h=h_S+h_T on physical coordinates and map h↦f(h_S)=−f(h_T). Every common w∈W_S has supported lifts h_S,h_T with images w,−w, so their sum lies in L. The kernel is exactly L[S]+L[T]. First isomorphism theorem. No assumption f onto G, no saturation or integral physically impossible extension. If chart has private auxiliary variables, first take actual projected physical lattice L by exact HNF/SNF; do not confuse it with its rational saturation.

An affine target translates the cut interface coset σ_S+W_S. The following proof concerns precisely its homogeneous difference group, and is independent of the affine anchor.

## 2. Exact refinement sequence

Let a'+L'⊂a+L be a nonempty target-safe subchart with homogeneous L'⊂L. D=L/L' (possibly infinite). Let D_S,D_T be actual images of supported lattices L[S],L[T] in D. The inclusion of L' induces I'→I, where I'=I_{L'}(S), I=I_L(S), because L'[S]⊂L[S], similarly T.

**Exact sequence:**

    0 → D_S∩D_T → I' → I → D/(D_S+D_T) → 0.

Kernel proof: a representative h∈L' mapped to zero decomposes uniquely h=s+t, s∈L[S],t∈L[T]. Since h∈L', its refinement quotient images satisfy [s]=−[t]∈D_S∩D_T. This is well defined on the kernel class in I', since altering h by L'[S]+L'[T] alters the respective part by zero-image elements. If [s]=0 then both parts individually lie in L', hence kernel class zero. Conversely for d∈D_S∩D_T, choose lifts s,t with images d,−d, supported on respective shores. h=s+t∈L', and maps to zero in I, with class mapped to d. Thus kernel canonically isomorphic to common image.

Cokernel proof: image J of I' in I is (L'+L[S]+L[T])/(L[S]+L[T]). Quotient of I by J is L/(L'+L[S]+L[T])=D/(D_S+D_T). Exactness follows.

No affine assumption enters this algebra: only homogeneous subgroup inclusion L'⊂L. For affine chart containment the particular affine origins may differ; use a new shared origin to compare the actual interface translates. If chart is empty, decide infeasibility instead of defining I'. All groups and maps are mechanically available by integer basis inclusion, supported lattice intersection, HNF/SNF and quotient presentation.

## 3. Exact rank and torsion entropy change

Set K=D_S∩D_T, C=D/(D_S+D_T). Free rank additivity over the exact sequence gives

    r_{L'}(S)=r_L(S)+rank K−rank C.

This includes real rank-decreasing refinements. If K=0, I' injects into I, so neither free rank nor torsion order increases. In particular if new refinement constraints depend only on coordinates of one shore S, every supported direction on T automatically lies in L', hence D_T=0 and K=0. Same for T. This holds for rank drops as well as congruences.

Let τ_L=|Tor I_L|, order of trivial group1. For arbitrary refinements torsion of I' maps into torsion of I with kernel in Tor K, so τ_{L'}≤τ_L·|Tor K|. This need not be equality when kernel has free part.

For finite-index refinement, D finite, K,C finite, so free rank unchanged. Image J of I' in I has finite index |C|. Every torsion element of J lifts to torsion of I': any lift has some multiple in finite K, another multiple zero. Exact torsion sequence therefore gives

    τ_{L'} = |K|·|Tor I ∩ J|
           = τ_L·|D_S∩D_T| / |im(Tor I → C)|.

Denominator positive integer. This is exact, not necessarily multiplicative equality by |K| alone. In particular

    log₂ τ_{L'}−log₂ τ_L ≤ log₂|D_S∩D_T|.

Entropy meaning: if independent X,Y are uniform on finite D_S,D_T, then X+Y uniform on D_S+D_T and every sum has exactly |D_S∩D_T| decompositions. Hence H(X|X+Y)=log₂|D_S∩D_T|. This is a genuine finite group identity, not an independence assumption on physical words. It measures maximal extra cut torsion from overlapping shore images of newly imposed quotient; old torsion can also decrease by the preceding denominator.

## 4. Whole-flat closure and fixed-tree entropy budget

A rank-r true independent readout tuple n_J has projected old direction lattice W⊂Z^r full rank. The exact whole-flat closure computes true simultaneous Boolean basis menu P⊂{0,1}^r (integer extendability plus all dependent labels Boolean), and imposes its integer affine hull with direction H_P=span_Z(P−y0). On nonempty menu, the homogeneous refinement quotient D is EXACTLY W/H_P because L→W is onto. Images D_S,D_T are computed by projecting actual supported lattice generators into that quotient, not using separate coordinate residues.

For a same-real-rank update H_P has full rank. Choose r independent actual menu difference columns, each in {−1,0,1}^r. Hadamard determinant absolute value≤r^{r/2}; H_P contains the lattice these columns generate. Hence

    |D|=[W:H_P]≤[Z^r:H_P]≤r^{r/2}≤k^{k/2}.

Rank-zero no nontrivial update and rank-one no same-rank index loss. So each finite-index rank-r update adds at most (r/2)log₂r bits of cut overlap entropy, often strictly less or zero. If readout basis n_J has all its physical linear supports inside one shore, then the inverse-image lattice restriction depends only on that shore: other shore supported directions unchanged, shared quotient zero. This stays true even if dependent flat closure labels lie outside the shore, because their actual simultaneous menu has already been compiled into n_J hull. For virtual readouts check their actual support in original physical variables, not label names.

For fixed decomposition tree and sequence of same-real-rank refinements L_0⊃...⊃L_q, define on each cut S

    B_S=Σ_{j=1}^q log₂|D_{j,S}∩D_{j,T}|.

Then by iteration r_{L_q}(S)=r_{L_0}(S) and τ_{L_q}(S)≤τ_{L_0}(S)·2^{B_S}. A sequence of one-shore updates uses zero budget there; crossing can still have disjoint quotient images and zero entropy. Coarser budget charges every crossing rank-r update by (r/2)log₂r, not by flat closure cardinality. This is a measured cumulative quantity, no universal bound.

If all refinements preserve original real affine span, keep original free equality rows and represent new restrictions by actual congruence equations. Justification: if L' has full rank in H∩Z^E for the original real homogeneous span H, the quotient Z^E/L' is free plus finite torsion by Smith form. H∩Z^E maps into the torsion subgroup (some multiple of any such integer direction lies in L'). Its torsion projection composed with ambient quotient is an explicit finite-group homomorphism; on H∩Z^E its kernel is precisely L'. Original free equations defining H plus this torsion map thus give the exact new lattice; shift targets by its actual affine origin. This does not replace original free sums by a large artificial modulus.

Consequently with original positive physical Ax=1 free rows, the preceding exact integer+torsion DP on the SAME tree has state upper

    M_S ≤ 2^{r_{L_0}(S)} τ_{L_0}(S)·2^{B_S}.

This uses intrinsic interface isomorphism and actual original coordinate interval pivot bound 0/1. More general fixed original free equations retain their original measured interval lengths. If real rank decreases, new free equalities can have different coordinate range bounds: rank formula alone not enough to claim same state sizes. In one-shore update the new interface injects into old interface; using actual old target filters for its mapped coset still bounds attainable new state count via the old affine interface (the new target implies old target). General crossing rank drops need measured new actual free interval lengths.

The exact bridge is useful when closure and a decomposition tree are combined: rank-stable same-shore refinement never increases separator state count bound, and other updates only pay actual common quotient entropy. No claim that optimizing future refinement choices, tree, or cumulative entropy is generically easy.

## 5. Strict fixed-cut example: actual Boolean flat menu can add exponential torsion states

Use the already verified E7 FIRST rank-five flat menu as an ABSTRACT standalone independent profile chart. It has y∈Z^5 with Boolean basis y_j and the other ten genuine integer affine dependent flat labels (fixed actual coefficient table in prior first-flat proof). Exact full simultaneous Boolean menu is

    00010, 00100, 01000, 01111, 10000, 10001.

Its integer affine hull is y_1+y_2+y_3+y_4 odd; verified in prior independent proof by all32 basis patterns, rank5 difference determinant2, original projected image Z^5. In this abstract profile bank, start L=Z^5 and impose homogeneous L'={h∈Z^5:sum first-four even}. All six true menu targets survive. This is a genuine rank-five whole-flat same-rank refinement, not an assumed new congruence and not a newly claimed physical cubic carrier.

Cut S={first coordinate}, T=other four. Original I_L trivial. D=Z/2 via first-four parity. D_S=D_T=D since each shore has a first-four coordinate, so K=D,C=0. Exact sequence gives I_{L'}≅Z/2. Torsion entropy growth exactly one bit, attaining common quotient bound. Both partial coordinate1 states 0 and1 actually have completions among the six true original menu words, so both interface classes genuinely reached.

Take b independent disjoint copies of this SAME fixed five-coordinate menu. Initial lattice Z^{5b}, perform one such rank-five closure per block. Fixed cut takes first coordinate of each copy on one shore, rest on other. Each update shares one quotient bit; initial cut interface trivial, final group exactly (Z/2)^b (direct product). All 2^b parity partial patterns have genuine completions in original product of six menus (independence of actual block menus, coordinate1 both possible). Thus reach-state count can really grow exponentially on this poor fixed cut, not merely the upper estimate. Maximum update rank remains5, menu size6, entropy per update1. Regrouping independent copies into whole blocks gives small width, so this is not a lower bound for optimizing tree or solving in general. It only rules out a bound on arbitrary fixed-tree cumulative entropy from maximal individual refinement rank/cardinality alone.

No new physical stock run; reuses already-fixed exact menu. The original N945 E7 physical rank5 tight hull break + scalar certificate remains distinct and previously independently audited.

## 6. Boundaries

Intrinsic cut group and exact sequence are fully general subgroup algebra. Rank-flat closure preserves required exact targets by true integer menu; DP then has measured free interval rank and common quotient torsion entropy. Exact-only chart restrictions need separate robust physical recourse/loads on near words. No general small entropy, universal SAT solver, arbitrary NP inclusion/lower, or native high-girth result claimed.
