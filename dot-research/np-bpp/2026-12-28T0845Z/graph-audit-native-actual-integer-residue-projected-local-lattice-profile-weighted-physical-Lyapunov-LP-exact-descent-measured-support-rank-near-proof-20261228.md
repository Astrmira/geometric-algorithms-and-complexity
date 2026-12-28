# Actual local integer-lattice profiles: weighted physical Lyapunov LP for verified discrete shifts

2026-12-28. Proof-only. This provides a finite actual local-menu acquisition for weighted quadratic descent without Cartan or approximate-coroot metric conditions. It is conditional on measured integer energy, local projected ranks and supplied exact homogeneous shifts. No generic small local profile count or shift bank is claimed.

## 1. Actual integer affine residue chart and exact local projection

Let A be proper square cubic, N rows/materials. Use the centered integer physical word k=3x−1. Integer Ax=1 is equivalent to
 A k=0, k_i≡−1 mod3 for every actual material.
By the earlier HNF/GF3 or integer linear system solver obtain a genuine integer residue k0 or certify no integer word, implying exact NO. Let Λ=ker_R A ∩ Z^N, acquired as a saturated integer kernel lattice basis by exact integer matrix normal forms. If using a verified additional rational homogeneous restriction, replace Λ by its intersection with the corresponding homogeneous directions; k0 must satisfy the desired affine chart. The full set of genuine integer residue words in the represented chart is exactly k0+3Λ: any difference of two residue words is divisible by 3 coordinatewise and remains homogeneous, and conversely every such translation preserves residue and equations.

Supply for each selected material i an actual homogeneous shift q_i∈Λ with q_i(i)=2, verified on the actual rows and chart. Let S_i=supp(q_i), so i∈S_i. Sign can be normalized if a shift has entry −2. The actual local set of integer residue profiles on S_i is precisely
 P_i = k0[S_i]+3 π_{S_i}(Λ).
Computing the image lattice basis by column HNF on the projected saturated lattice basis is exact, including nonsaturation of the image. Do NOT replace the projected lattice by its real span or by all integer points therein. Optional pinned exact values require displacement zero; optional additional phase restrictions require independent displacement verification.

Fix an integer energy cap E≥1 and let M=floor(sqrt(E)), exactly computable by integer comparison. For each i enumerate the finite profiles
 P_i^E = P_i ∩ [-M,M]^{S_i}.
Let r_i=rank_R π_{S_i}(Λ). Choose r_i actual coordinate indices within S_i on which the direction span injects, by Gaussian elimination on the projected lattice basis (the affine offset k0[S_i] is retained). Every profile in the ball's containing box is uniquely determined by its values on these selected actual coordinates. Enumerate integers in [-M,M] at those coordinates (may filter congruence−1 but not necessary), solve exactly for the unique real affine extension, check all remaining coordinates in the same bounds and integral, then check affine lattice membership by HNF. This enumerates exactly P_i^E in at most (2M+1)^r_i candidates times polynomial encoded arithmetic. Rank zero uses one affine offset candidate. No lifting cost outside S_i is included: some admitted profiles may require globally huge energy. That overapproximation is deliberate and safe. The actual full global energy-bounded residue word always projects to one of the enumerated profiles. Exact local cooccurrence, not a generic box or support-only estimate, is what makes the next LP test possible.

## 2. Linear certificate acquisition

Fix rational gamma>0. Find rational weights w_j≥1 by ordinary exact linear programming subject to
 Σ_j w_j k0(j)^2 ≤ E,
and, for every selected i, every u∈P_i^E with u_i ∉ {−1,2},
 Σ_{j∈S_i} w_j [6 sign(u_i) u_j q_i(j) − 9 q_i(j)^2] ≥ gamma.
Every coefficient is now a known integer/rational: genuine projected profile, fixed actual physical shift, its coordinate entries, and its violating sign. Therefore this is a true finite rational LP, not a search over unknown metrics or a nonlinear product of unknown shift and unknown weight. It can be acquired/verified exactly in time polynomial in encoded coefficient sizes and total profile candidates. Optional material-specific positive lower weight bounds can use corresponding coordinate box limits, but are not needed. If the LP is infeasible, only this particular sufficient certificate fails, not the target.

## 3. Exact physical descent and legal near conclusion

Start k=k0 and energy Φ(k)=Σ_j w_j k_j²≤E. While a selected material i has k_i outside {−1,2}, update
 k ← k−3 sign(k_i) q_i .
As q_i is a genuine integer homogeneous shift, every actual component still has residue−1 mod3, all actual rows sum zero, and any separately verified pins remain preserved. Since w≥1 and current energy≤E, every coordinate satisfies |k_j|≤M. Its actual local restriction u on S_i therefore belongs to the enumerated P_i^E. The energy decrease is EXACTLY
 Φ(k)_old−Φ(k)_new
 = Σ_{j∈S_i} w_j[6 sign(u_i)u_j q_i(j)−9q_i(j)^2],
because all other coordinates unchanged. The LP certifies this ≥gamma. This simultaneously maintains the energy cap and guarantees termination after at most floor(E/gamma) iterations. At termination every selected actual coordinate x_i=(1+k_i)/3 is an integer bit. No unproved assumption of small future residual or profile restriction is used. The eventual word is verified on the actual physical rows.

All-selected success gives exact Boolean word. For partial selected sets, clamp the remaining nonbinary integer entries, marking only actual rows incident with unselected materials. If R such rows, Q≤R; cubic legal trim gives D≤2R by the earlier exact count identity (if weight over N/3, k_trim=(-q0+q2+2q3)/3, D_after≤q0+q2+3k_trim=2(q2+q3)). If 2R<epsilon N this supplies a genuine promised-YES near witness. Otherwise no general conclusion. Integer infeasibility in the necessary actual chart is still exact NO independently of the LP.

Runtime polynomial in encoded input and total enumeration (2M+1)^r_i summed over selected, plus O(E/gamma) exact arithmetic iterations. For example if E and inverse gamma are polynomial and maximum r_i=O(log N), this is quasipolynomial; constant r_i gives polynomial. With a direct explicit profile bank of smaller verified size the same LP applies only if that bank covers every actual projected energy-bounded word. No generic polynomial E, favorable local rank or witness availability is proved.

This is distinct from the previous common Lyapunov SDP for supplied q_i: it uses the REAL physical integer evaluation lattice to provide finite exact local tests for a diagonal physical energy and can certify asymmetric nonlinear integer-profile effects without near-coroot assumptions. Conversely local overapproximation can make it fail where a geometric norm proof succeeds. No superiority or general complexity inclusion claimed.
