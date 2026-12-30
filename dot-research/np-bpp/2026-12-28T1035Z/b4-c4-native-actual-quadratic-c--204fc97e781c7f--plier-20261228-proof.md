# Nonlinear quadratic-character controls of physical energy, and strict failure of uncontrolled uniform conditional expectation

## 1. Scope and actual objective

Credit earlier B4/C4/C3 weighted heavy normal span rank-density and C4/Graph quadratic Walsh/Gauss profile counting. This control space is actual quadratic exponent POLYNOMIALS, not linear material normals or linear coordinate-conditioning directions. C4 and C3 confirm that this nonlinear-control physical target-mean theorem is distinct. It requires a verified free-bit parameterization of feasible distinct integral residue tuples and an actual rational energy-character bank. No generic small control rank or small tail.

Let u∈GF(2)^d index the exact uniform feasible residue tuples (or pointwise actual integral state tuples) with verified backfill. Write
```
J(u)=C+sum_l a_l (−1)^p_l(u).
```
This is the TRUE conditional mean of physical energy E=||x||²−N/3 over independent uniform actual state preimages at fixed u, or the pointwise physical energy if states are fixed, canonical or uniquely determined by u. All used p_l here have verified degree≤2. This bank follows from the previous exact local Walsh tables and actual squared-norm expansion; first vector means and second norm means are distinct, and the latter cannot be replaced by squared means. Combine equal exponent polynomials modulo constant by the true signs, absorb all constants and remove only aggregate coefficient zero. Thus each p_l can be taken with constant zero, an exact vector of coefficients of squarefree linear/quadratic monomials in a space of dimension ≤d(d+1)/2.

The performance bound compares to an actual point u* with J(u*) small, possibly an unknown witness. If the pointwise chart preserves a true Boolean target, then J(u*)=0. If using the preimage-averaged J, existence of a true Boolean preimage at some u* alone DOES NOT imply J(u*)=0; separately verify a target-mean bound or target-preserving preimage choice. The procedure always returns E≤computed conditional mean irrespective of this comparator.

## 2. Quadratic profile conditioning and exact energy CE

Choose a subspace U of the displayed exponent polynomial space, rank r, basis psi_1,...,psi_r. Condition on actual EVALUATIONS psi_i(u)=c_i, not on linear material coordinates. Let delta(U)=sum_{l:p_l notin U}|a_l|. On any such phase all captured characters p_l∈U are constant. On the phase of u*, each captured term agrees exactly with u*, and every other term differs by at most 2|a_l|. Hence every u of this phase satisfies J(u)≤J(u*)+2delta(U), including its conditional mean.

Compute all actual profile counts and signed means by exact Walsh inversion. For each eta∈GF(2)^r compute the signed sum S_l(eta)=sum_u (−1)^[p_l(u)+sum_i eta_i psi_i(u)], also S_0 with p_0=0. All these exponents remain quadratic; use the prior exact alternating-pair Gauss elimination, with signs, constants, ranks and possible zero sums handled exactly. Then
```
M_l(c)=2^(−r) sum_eta (−1)^(eta·c) S_l(eta)
      =sum_{u:psi(u)=c} (−1)^p_l(u).
```
Equality is character orthogonality on GF(2)^r. Fast finite Walsh transformations calculate all values in 2^r times polynomial work; M_0(c) is actual fiber cardinal. Skip phases of zero count. Each positive phase has mean C+sum_l a_l M_l(c)/M_0(c). Exact rational arithmetic has polynomial bit length, since counts/sign sums are at most 2^d in magnitude and coefficients have displayed rational encoding. Choose a feasible phase with minimum mean.

Now fix free-bit coordinates by true conditional expectation in that phase, testing both feasible values. Fixing bits preserves degree≤2 and use the same sign/count formula on remaining coordinates; branch probabilities are the ACTUAL fiber counts, not assumed equal. The minimizing conditional mean never increases. Recover actual states at the final u; if using preimage-averaged J, choose actual states by conditional expectation over independent finite preimages as in the prior theorem. Thus E≤J(u*)+2delta(U). On the verified actual square-cubic chart Ax=1, integer x, earlier clamp and legal trim give D≤3E; with J(u*)=0, D≤6delta(U). Verify physical weight and rows exactly. High tail/mean is not NO, and a failed structure test is UNKNOWN. This theorem requires only small measured polynomial control rank, not small scalar polar ranks.

Mechanical rank-density acquisition: the explicit p_l vectors form a linear matroid. For positive lambda minimize the exact submodular function
```
f(I)=lambda dim span{p_l:l in I}+sum_{l notin I}|a_l|
```
using prior standard exact SFM rank-density machinery, with Gaussian rank plus rational modular weights. Close I under every displayed label in its span (no rank cost). Any useful arbitrary control space has at least as good a comparator given by the span of its displayed contained labels, whose rank does not increase. If rank≤k comparator, k≥1, has actual positive tail≤eta, lambda=eta/k yields f_opt≤2eta, measured rank≤2k and tail≤2eta. For unknown comparator parameters, scan positive dyadic lambda values from minimum positive weight divided by maximal dimension up to a constant times total weight; polynomial count in coefficient bit lengths. For every positive actual comparator tail there is lambda∈[eta/k,2eta/k] in that scale, so rank≤2k and tail≤3eta. Gate actual profile solves by the measured rank cap, not a hidden favorable assumption. For zero comparator tail, directly span all nonzero-weight exponent vectors; rank≤its successful comparator. Rank-zero comparator handled as U=0. Thus polynomial control search plus 2^{O(r)} exact profile/CE, P for r=O(log input), QP for r=O(log² input) if actual useful tail. No guarantee of favorable rank, tail, or verified free-bit inverse.

## 3. Strict actual positive carrier, all real equations and integer energy exact

Use a connected short-girth positive ternary source (no raw lift) with m independent AND packets (a_i,b_i,c_i=a_i b_i), eight rows each as previously verified: private force motif (P,F,G),(P,G,H),(P,H,F), F=G=H=0,P=1; then (a,u,F),(b,v,F),(c,u,s1),(c,v,s2),(b,s1,s3). Each free binary a,b fixes a unique binary local packet with c=ab. Forced t0=0 via a private three-row force motif. Use actual binary atoms t_i: row (t_i,bar_t_i,F) with private F=0 force motif (four total rows per atom). For each i impose even parity of (t_{i−1},c_i,t_i) with the earlier ten-row actual proper positive parity gate. Its real affine equations solve every given binary input state, and the gate coordinate half their sum is integral iff parity holds, in which case all its auxiliaries become Boolean. Thus at every integral point t_i is running XOR of c_i. Denote q=t_m=sum_i a_i b_i in GF(2).

Add independent free binary atom z0 and atom e1 (four rows each), parity gate enforcing e1=q+z0 (ten rows), and a complement e2=1−q by (q,e2,F) with private F=0 force motif (four rows). Together with t0 force these are 25 rows outside the m-dependent bank. Actual e2 readout is the affine expression 1−q, not a separate unconstrained bit.

For EACH error label e=e1,e2 attach a chain of m proper positive multiplier gadgets, with prev=e initially and prev=a from preceding gadget thereafter. Each has a private fresh F=0 force motif and five extra rows
```
(prev,u,F), (a,u,F), (b,u,F), (a,b,z), (z,w,F).
```
The a,b here are fresh local copies, distinct from independent AND inputs. Exact real equations give u=1−prev, a=b=prev=e, z=1−2e, w=2e. If e=0 all binary; if e=1 z=−1,w=2, while every other label binary. These are exact REAL and INTEGER rows for both e values; the new gadget enforces a Boolean target only when e=0. Each gadget has eight rows including force, and degree bounded by six, independent of m. The next chain copy uses a (binary), not z or w. In each gadget z occurrence degree exactly two and w exactly one, and no other occurrences. Every logical row proper and connected via packets, XOR chain and multipliers.

Canonical product chart: independent four-state packets, binary t_i, z0 and e1 atoms, necessary force pins, all parity gate auxiliary real affine readouts, e2 derived complement, all multiplier readouts given above. All logical REAL equations hold for every product tuple. Only parity gate failures can create fractional coordinates; the multiplier gadget is integer for every binary e. Therefore actual integrality is exactly chain/e1 parity. Every integral tuple is uniquely determined by the 2m+1 free bits (a_i,b_i,z0), since t_i,e1,e2, all binary complements, packet and gate auxiliaries and multiplier copies are determined. Conversely every such free point gives a true integer tuple. Any Boolean target supplies the indicated logical states. This source chart is constructed/verified and target-preserving, not a universal raw parser.

M=8m+4m+10m+16m+25=38m+25 logical rows. Apply prior proved 21-times completion: three copies per logical row, occurrence clones, two shifted triple-partition clouds per label, canonical private pair (0,1−logical x). Every true solution projects through clone equality and canonicalizes without changing existence. Physical N=21M=798m+525, proper distinct square-cubic, connected. For each logical label x of occurrence d_x the canonical physical contribution to actual integer energy sum_v X_v(X_v−1) is
```
3 d_x x(x−1)+2 d_x (1−x)(−x)=5 d_x x(x−1)
```
because it has 3d_x clones and 2d_x private cloud complement labels (the other private labels zero). All physical real rows exact. Only z,w of active multiplier gadgets can be non-Boolean on integral states. Both contribute x(x−1)=2 when e=1 and zero when e=0. Thus each multiplier contributes E=5(2·2+1·2)e=30e. Across two m-gadget banks the pointwise actual physical energy is exactly
```
E=30m(e1+e2)=30m−15m (−1)^(q+z0)+15m (−1)^q.
```
No conditional-mean target caveat needed here: the canonical integer states are unique functions of the free bits. There is a genuine Boolean solution q=1,z0=1 (choose first AND pair both1 and others0), giving both errors zero and all physical selected bits legal exact W=N/3,D=0. This family is true YES. Amplification and source bank both grow linearly; N=Theta(m), yielding constant relative bad energy below, not dilution by unrelated dummy rows.

## 4. Nonlinear rank-two control versus strict uncontrolled CE failure

The exact two exponent controls U=span(q,q+z0) capture ALL terms, delta=0; any phase q=1,z0=1 is feasible and E=0 throughout. Every linear coordinate-control space that makes BOTH characters pointwise invariant on ALL its affine fibers must instead have rank 2m+1. Indeed let W be common tangent kernel of such linear controls. Invariance of q under a vector v∈W for every free u implies B_q(v,w)=0 for all w by varying u in the identity q(u+v)+q(u)=0. The full rank-2m polar of q=sum_i a_i b_i is nondegenerate on the paired coordinates; all those coordinates of v must be zero. Invariance of q+z0 also forces z0(v)=0. Thus W=0. This is a strict exact control-rank separation, NOT a general linear-method algorithm lower bound.

The earlier uncontrolled exact uniform conditional-energy expectation with first free bit z0 strictly FAILS to find a zero-energy word on this actual YES family for every m. Each independent product a_i b_i equals1 with probability1/4, hence E[(-1)^q]=2^(−m). At z0=0, e1+e2=q+(1−q)=1 identically, conditional mean30m. At z0=1, e1=e2=1−q, conditional mean30m(1+2^(−m))>30m. Minimizing exact mean first chooses z0=0, and every completion then has E=30m regardless of later order/ties. This compares a SPECIFIC uniform-free-bit CE order to quadratic-control CE, not every alternative sampling or optimization rule.

The resulting actual clamp has a genuine constant-fraction defect after any deletion-only legal backfill. Exactly one error bit is one, activating m multiplier gadgets. Each bad z degree2 has six clones −1→0 (sum increase6), four cloud complements 2→1 (decrease4). Each bad w degree1 has three clones 2→1 (decrease3), two complements −1→0 (increase2). Net selected sum increases one per active gadget, so W_clamp=N/3+m. All cloud rows after clamp count one, since clone and canonical complement clamp to opposite bits. Every ordinary payload remains count one except the three copies of (a,b,z) per active gadget, which are now (1,1,0), count two; (z,w,F) is (0,1,0), exact. Thus original clamp histogram (q0,q1,q2,q3)=(0,N−3m,3m,0), defect 3m.

For deletion-only trim of L≥m selected bits to a legal count, let t be removed incidences on old count-two rows. Every selected material lies in at most one such row (fresh clones each have one payload), so t≤L. Every other incidence is in an old count-one row, and these rows cannot share two removed selected bits; all become zero and defective, exactly 3L−t more. At most t old bad rows repair parity. Therefore final D≥3m−t+3L−t≥3m+L≥4m. Equality at L=m achievable by deleting one a-clone from a distinct count-two payload in each active gadget, fixing m bad rows and making 2m new bad cloud rows. Final legal W=N/3,D=4m. Thus the specific CE integer point followed by ANY legal deletion-only clamp trim has defect at least4m, a positive limiting fraction 4/798 of physical N, whereas rank-two control gives verified D=0. No claim about repair by adding/exchanging bits, different CE orders, arbitrary randomized methods, or fixed-gap NO; source is true YES.

## 5. Fixed small actual controls, exact replay

Predeclared m=1,2,4. Replay exhausts ALL 2^(2m+1) integral free-bit profiles, verifies every real logical and canonical physical row, integer energy formula and actual total count, both first-bit conditional means, proper distinct cubic and connectedness. For the bad greedy representative choose all free pair bits zero after z0=0 (all later means tie); verify actual clamp histogram and chosen legal trim. Separately choose true rank-two phase representative z0=1,a1=b1=1, others zero.

* m=1: M63,N1323, max logical occurrence6, all8 profiles, one energy-zero. Means30 and45, bad E30; clamp W442 hist(0,1320,3,0); legal W441 hist(2,1319,2,0), D4. Control E0,D0. 10584 actual row checks.
* m=2: M101,N2121, all32 profiles, six energy-zero. Means60 and75, bad E60; clamp W709 hist(0,2115,6,0); legal W707 hist(4,2113,4,0), D8. Control E0,D0. 67872 checks.
* m=4: M177,N3717, all512 profiles,120 energy-zero. Means120 and127.5, bad E120; clamp W1243 hist(0,3705,12,0); legal W1239 hist(8,3701,8,0), D16. Control E0,D0. 1903104 checks.
All physical rows proper distinct degree three connected. No high-girth acceptance, no new raw stock/lift, no generic small polynomial control rank. Exact scope is the stated physical objective and measured control theorem.
