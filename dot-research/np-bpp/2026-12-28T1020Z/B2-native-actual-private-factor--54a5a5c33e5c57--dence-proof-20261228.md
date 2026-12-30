# Actual macro factor aggregate acquisition from verified primitive boundary menus

2026-12-28 C7. Extends the just frozen commutative-monoid actual owner-incidence solver by acquiring a complete finite aggregate description from a finer primitive factorization. Uses ordinary GF2 linear elimination, translation periods and finite group subset/cost DP (NAV prior finite abelian cut/period methods credited). Distinct scope: complete macro feasible boundary menu and actual private physical witness without enumerating every macro boundary assignment. No generic primitive decomposition or small measured ranks.

## 1. Actual nested primitive interfaces

A macro factor B consists of its verified original owner rows (as in previous factor-incidence proof), with shared macro boundary classes b and macro private classes. Further partition or cover these actual row IDs of B by verified primitive groups p. Their union is all owner IDs of B; no omitted row. Each primitive group has a designated interface class set I_p and private interior class set P_p. Require every actual literal label in its original owner rows belongs to these sets or is a constant; primitive private classes disjoint and appear in no other primitive group. All macro boundary classes in the factor are primitive interface classes wherever used, never purely primitive private; every other class crossing primitive groups is an internal interface class u. All remaining actual class variables of B are confined to one private interior. Thus satisfying all primitive constraints with consistent shared interface bits gives an exact assignment of all original actual owner rows of B.

Suppose each primitive's COMPLETE feasible interface menu S_p⊆GF2^{I_p} is supplied or exactly acquired, with full verified local private witness for every attainable interface assignment. Completeness means every assignment on the interface extending to the primitive's original exact-one rows appears, and no spurious assignments appear. For bounded primitive arity and independently efficient local feasibility/witness routine this is polynomial; e.g. constant-sized actual logical selector gate templates or finite actual physical regions proof. Merely bounded interface arity does not by itself make an arbitrary private CSP efficient. If S_p empty, no macro exact extension.

This step is independent of the topology of the primitive interface network inside B; it can contain arbitrary cycles. It is also not an assumed Boolean-affine chart on all original private witness bits: their dependence may be arbitrary within each actual verified local menu.

## 2. Acquire primitive exact period quotient

For nonempty S_p, its translation stabilizer is

    T_p = {v∈GF2^{I_p} : S_p+v=S_p}.

It is a linear subspace, since zero preserves, sums of two preserving translations preserve, and char2 inverse equals self. With explicit bounded-arity S_p, enumerate v and test equality of finite sets exactly, then get basis by Gaussian elimination. Any independently verified subgroup of T_p also suffices; maximal one optional.

Let P_p (in this section a linear map; not the similarly named private class set in §1) be a quotient coordinate map onto G_p=GF2^{I_p}/T_p, with kernel exactly T_p, choose actual binary matrix for it. Let A_p=P_p(S_p). Because S_p is a union of full cosets of its stabilizer,

    x_p∈S_p iff P_p x_p∈A_p.                                          (1)

The backward implication: if image equals that of some s∈S_p, then x_p−s∈T_p and s plus this translation remains in S_p. Thus primitive feasibility has exact finite group aggregate description. Identity quotient always works even if no useful period. If S_p is affine subspace (coset), T_p is its direction subspace and A_p a singleton. Signed actual literal offsets have already been accounted for in true S_p enumeration; no hidden sign assumption.

If preferred, simply verify each affine S_p by direct affine-span rank and cardinality exactly (nonempty affine span has 2^dimension points), obtaining its parity equations without period enumeration.

## 3. Eliminate internal interfaces and fold only measured variation

Stack primitive linear quotient maps (1), extending each on global macro boundary bits b and internal interface bits u. This gives one linear map to the direct sum G=⊕_p G_p:

    y = M b + N u ∈ G.

Write the primitive-specific acceptance lists as the Cartesian product Y=∏_p A_p in G, with coordinate embedding iota_p:G_p→G. Existence of consistent internal interfaces satisfying every primitive's projected menu is exactly

    exists u : M b+N u∈Y.

Take quotient map pi:G→G/im N via Gaussian elimination on the actual internal-interface columns. Then equivalently

    pi M b belongs to pi(Y) = sum_p pi iota_p(A_p).                  (2)

Proof: forward obvious. Backward if pi M b = pi y for y∈Y, then y−M b∈im N, so solve N u=y−M b. Thus all primitive quotient coordinates match accepted syndromes and by (1) actual primitive interface assignments feasible. Crucial: this is elimination of actual internal interface variables once, not independently choosing incompatible u per primitive.

When all primitive menus affine, Y is a singleton, so macro menu is an affine linear system pi M b=s. Check s belongs to H=im(pi M); otherwise no macro extension. Compute basis of H and express every column pi M e_c in it with Gaussian elimination; rank r=dim H is the exact rank of the feasible macro affine system on its boundary when s∈H. All this is polynomial without any enumeration of 2^r states. The true macro menu can have 2^(k−r) distinct boundary patterns, including exponentially many. Its complete monoid representation is additive H≅GF2^r, boundary c contribution b_c*pi M e_c, acceptance singleton s, and the exact local witness routine below. Later incidence DP has measured size 2^r unless a separate cut-rank refinement applies. No claim r small generically.

For general nonlinear primitive menus, avoid folding through the full quotient group unnecessarily. Choose a_p∈A_p for each primitive, set

    y0 = sum_p pi iota_p(a_p),
    D_p = { pi iota_p(a−a_p) : a∈A_p },
    V = span_all_p D_p,      t=dim V.

All D_p contain zero. The span V is acquired by Gaussian elimination on these explicitly known difference lists. In the coordinate basis of V, fold sets by addition starting from {0}, one primitive at a time, to get

    L = D_1 + D_2 + ... + D_m ⊆ V.

At each prefix at most 2^t distinct elements. Store one predecessor state and one original a∈A_p realizing each retained transition (if multiple differences collapse, any actual a suffices). This is exact finite group subset DP, not an approximation by the whole affine span. Induction gives pi(Y)=y0+L. Runtime at most O(2^t sum_p |A_p|) group operations plus polynomial input elimination and backpointer costs. This improvement separates affine part y0 and true variation rank t; a huge internal quotient dimension alone need not cause exponential folding.

Let H=im(pi M), r=dim H, basis again acquired algebraically. Filter the computed points y0+ell, ell∈L, retaining exactly those in H. Express retained points in chosen H basis, forming an explicit acceptance set A_B ⊆H, of size at most min(2^r,2^t). Store the matching final DP/backpointer state. If empty, no macro exact extension. An actual macro boundary b is feasible iff

    sum_c b_c h_c ∈ A_B,     h_c=pi M e_c ∈H,                       (3)

exactly by (2). Thus we mechanically acquire the previous aggregate solver's monoid H, individual contributions, and complete acceptance list. Acquisition time exponential only in measured variation t (not all boundary arity or quotient dimension), plus polynomial primitive representation. The later ordinary incidence-width DP has state group size 2^r, not necessarily |A_B|; r and t are DIFFERENT measured parameters. In particular affine primitive menus have t=0, even when r large. Both r,t=O(log N) suffice for polynomial macro acquisition and polynomial incidence-state size for fixed minor/epsilon. The theorem makes no generic bound on either rank.

## 4. Actual local witness reconstruction

Given ANY accepted full boundary pattern b (possibly obtained from true retained bits and local copied bits after incidence relaxation), compute s=pi M b∈A_B. Find its stored prefix DP witness, backtrack one accepted primitive syndrome a_p for each p. In affine special case these are fixed singleton syndromes. Assemble y=(a_p)_p∈Y; by construction pi y=pi M b. Solve N u=y−M b over GF2, selecting any solution. This gives one coherent actual internal interface assignment, shared across every primitive that uses its labels.

For each primitive take its actual interface pattern x_p read from b,u. By equality to a_p and (1), x_p∈S_p; use its preverified private witness. Private classes occur only inside their own primitive, so union gives one actual local assignment of B. All B's original owner rows covered by some primitive are exact, including any duplicated rows (actual shared labels consistent within B). Verify every such actual row and all actual class assignments. No need to choose private bits via the linear quotient itself; their nonlinear witness construction remains the supplied exact local routine. Runtime polynomial in stored DP representation and actual witness lengths.

This validates precisely the semantic condition (complete acceptance iff actual exact local extension, plus attainment) required in the prior commutative aggregate incidence theorem. Plug into owner-local deleted incidence relaxation: same actual incidence cost sum<=3N for disjoint owner partition (or fractional owner allocation variant), same Dlegal<=2 paid edge weight. If measured outer macro factor-incidence quotient is H-minor-free for fixed H, t and r logarithmic and primitive acquisition polynomial, fixed-gap promise solver is polynomial by prior bound. No transfer to arbitrary raw or assumption outer factorization can be found. This just acquires a complete implicit local menu when actual finer primitive interface structure passes verified tests.

## 5. Strict parity-chain macro and nonlinear scope

In the previous physical parity-chain calibration, each 8-positive-row XOR gate has actual three-bit interface (a,b,c), complete affine menu c=a xor b, nonlinear selectors privately backfilled, force gadget private. Final c=F=0 can be handled as a verified fixed interface phase or as the last primitive's affine two-bit projected relation requiring a=b. Consecutive gates share chain state; all other gate-private classes disjoint. Thus primitive syndrome groups rank1 each, accepted singleton, variation t=0. Gaussian elimination of chain internal states yields exactly one boundary equation xor of all k bits=0, rank r=1, recovering the prior small aggregate automatically without checking 2^(k−1) macro patterns. In actual positive occurrence compiler image, internal cloud rows grouped with the appropriate primitive (shared cloud internal rows allotted once, adding no feasibility restriction on its one boundary bit); each actual logical payload row copy belongs to the corresponding primitive, verified cloud class aliases, private splits extend. This is the previous proper physical analytic family; no new raw.

More broadly, nonaffine primitive menus can be arbitrary verified bounded-arity relation tables. Their product of finite syndrome possibilities is NOT replaced by an affine hull; the exact finite fold in measured projected variation V is essential. If variation rank large, acquisition may be exponential; even if t small, macro rank r may block later DP. No universal small period, small primitive width, small rank, minor-free quotient, fixed-gap solver, or NP claim.

Standard group elimination/folding credited, related prior NAV finite group period/cut methods, with new actual primitive-to-macro owner-menu integration. Independent audit requested.
