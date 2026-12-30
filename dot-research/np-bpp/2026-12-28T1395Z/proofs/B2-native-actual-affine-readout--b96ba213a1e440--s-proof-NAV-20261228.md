# Exact reachable residue sets: minimum projected forbidden scopes and functional dependencies

NAV, frozen 2026-12-28. A stronger local arithmetic acquisition theorem beyond the earlier omitted-gcd/factorization-free certificates. Distinct from generic subset-sum solving: the modulus is explicitly measured small, and the DP optimizes WHICH actual coordinates to fix or to use as prerequisites. Target-safe necessary projection, not arbitrary true discrete projection completeness. No raw experiment.

## 1. Scaled actual readout, permitted residues, and exact omitted reachability

For an actual rational affine Boolean readout condition, clear denominators to obtain
\[
L(x)=C+\sum_{i=1}^k b_i x_i,\quad x_i\in\{0,1\},\quad C,b_i\in\mathbb Z,
\qquad L(x)\in\{0,D\},\quad D>0.
\]
Use the actual coefficients, signs, constants and state coordinates. Fix a measured integer modulus \(m\ge2\), not necessarily prime. Work in the finite cyclic group \(\mathbb Z_m\). For exact bit feasibility the necessary permitted residue set is \(J_0=\{0,D\bmod m\}\), possibly a singleton.

More generally an explicitly designated tolerated condition \(\operatorname{dist}(L/D,\{0,1\})\le\epsilon\) permits scaled integers in the two closed real intervals \([-D\epsilon,D\epsilon]\), \([D(1-\epsilon),D(1+\epsilon)]\). Its sound necessary residue set \(J_0\) is mechanically acquired: for each of the \(m\) residues, determine whether either interval contains an integer in that residue class by exact ceiling/floor comparisons. This does not require enumerating all tolerated integers. The following algorithms work for any such explicitly verified necessary permitted residue set, including the exact two-target case.

For a fixed partial assignment on scope \(T\), write its known sum residue
\[
r=C+\sum_{i\in T}b_i x_i\bmod m.
\]
The omitted coordinates have the exact set of reachable total residues
\[
S_T=\sum_{i\notin T}\{0,b_i\bmod m\},
\]
where the sum is the ordinary setwise sum in \(\mathbb Z_m\), and the empty sum is \(\{0\}\). The elementary update for adding a new omitted coefficient \(b\) is \(S\leftarrow S\cup(S+b)\). It captures all and only actual choices of that omitted bit, by induction from the empty sum.

If
\[
(r+S_T)\cap J_0=\varnothing,
\]
the pattern on the actual scope \(T\) is certainly forbidden for every exact designated target completion. This is an exact exclusion in the residue relaxation, stronger than merely replacing the omitted sumset by its containing gcd subgroup. The actual integers may still fail the original condition even when their residue passes; no completeness for actual unrestricted integer subset sums is asserted.

## 2. Exact minimum-width forbidden scope without enumerating scopes

The earlier gcd method acquires a certificate of minimum width by a factorization-free search over a few modulus supports for two exact targets. For a FIXED measured small modulus \(m\), the stronger reachable-set certificate admits a direct dynamic program optimizing the actual scope and its assignment together, without \(k^h\) scope enumeration.

Process the actual coefficient indices in a fixed order. At each index choose one of three statuses: omitted, fixed to 0, fixed to 1. Keep DP states \((r,S)\), where \(r\in\mathbb Z_m\) is the currently fixed sum residue (including \(C\)), and \(S\subseteq\mathbb Z_m\) is the exact reachable sumset of all currently omitted coefficients among the processed indices. With each state store the smallest number of fixed coordinates used to reach it, and a deterministic backpointer. Initialize \((C\bmod m,\{0\})\) with cost zero.

For coefficient \(b\), the transitions are:

* omit: \((r,S)\mapsto(r,S\cup(S+b))\), cost increment 0;
* fix 0: \((r,S)\mapsto(r,S)\), cost increment 1;
* fix 1: \((r,S)\mapsto(r+b,S)\), cost increment 1.

All residues are taken modulo \(m\). Future transitions depend only on the current state and future coefficients, not on which old indices attained it. Keeping a minimum-cost backpointer for duplicate states is therefore exact by ordinary DP induction. After the last coefficient, inspect all states with \((r+S)\cap J_0=\varnothing\) and choose the least cost. Reconstruct its actual scope and fixed bits. If no state passes, no projected forbidden pattern exists in this particular modulus-residue relaxation, irrespective of width.

This proves exact minimum width over all actual partial patterns certified by this reachable-residue test for the chosen readout and modulus. There are at most \(m2^m\) states per step, hence \(O(km2^m)\) state transitions and comparable backpointer scale. With bitsets of length \(m\), cyclic shifts/intersections have \(O(m)\) bit work by direct implementation; bit complexity is thus bounded by \(O(km^2 2^m)\) times ordinary polynomial encoding/index overhead, or use precomputed transitions. We do not count a length-\(m\) bitset operation as constant in an unbounded bit model. For measured \(m=O(\log N)\) and polynomial actual input size this is polynomial. Moduli and coefficient bit lengths are explicit; iterating a polynomial list of such moduli retains the corresponding bound. For large unbounded \(m\) this can be exponential, and failed caps give UNKNOWN.

A witness adds its exact forbidden pattern (not every pattern on that scope) to the earlier actual support-hypergraph prefix bank. Original truth conditions remain in the complete local menu. Acquiring just one minimum-width witness per readout/modulus need not acquire all useful projected edges; alternative scopes can be sought by additional tests or enumeration. No generic small width or support independence is inferred.

## 3. Exact actual prerequisite-scope DP for a uniform functional dependency

Fix a prospective dependent index \(j\). Seek a set \(A\) of other actual coordinates such that, for EVERY assignment of their known values, at most one bit value for \(j\) can extend to a word satisfying the single readout's necessary residue relaxation.

For a chosen prerequisite set \(A\) and omitted set \(U=[k]\setminus(A\cup\{j\})\), define
\[
R_A=C+\sum_{i\in A}\{0,b_i\}\subseteq\mathbb Z_m,\qquad
S_U=\sum_{i\in U}\{0,b_i\}\subseteq\mathbb Z_m,
\quad J=J_0-S_U.
\]
Both sumsets are exact actual reachable residues of independent Boolean choices on their respective sets. For a particular known assignment on \(A\) with sum \(r\in R_A\), candidate \(j=0\) can pass the residue test iff \(r\in J\); candidate \(j=1\) can pass iff \(r+b_j\in J\), equivalently \(r\in J-b_j\). Thus the precise uniform functional criterion in this residue relaxation is
\[
R_A\cap J\cap(J-b_j)=\varnothing. \tag{1}
\]
If (1) holds, no actual prerequisite assignment allows both candidates. Conversely if the intersection is nonempty, a known Boolean assignment attaining that \(r\) exists by the exact definition of \(R_A\), and the omitted set has a residue completion for each of the two candidates (possibly different omitted assignments). Hence this modulus relaxation is NOT functional on that prerequisite set. This proves exact equivalence for the residue relaxation, not for the unknown true local target projection after all other conditions.

Earlier arithmetic FD tests used the stronger sufficient condition \(J\cap(J-b_j)=\varnothing\), equivalently \(b_j\notin J-J\). Formula (1) is more precise because it uses the actual reachable prerequisite residues, not every abstract group residue. One can optimize the stronger uniform-all-residues test by a DP on omitted \(S\) only (at most \(2^m\) states). The exact prerequisite test uses the following larger but still measured DP.

Process every coefficient other than \(j\). Keep state \((R,S)\) consisting of the reachable prerequisite sums (with constant \(C\)) and reachable omitted sums, and the minimum number of prerequisite indices used. Initialize \(R=\{C\bmod m\},S=\{0\}\), cost zero. At each actual index \(i\ne j\), choose:

* include in prerequisite set: \(R\leftarrow R\cup(R+b_i)\), leave \(S\), cost +1;
* omit: \(S\leftarrow S\cup(S+b_i)\), leave \(R\), cost +0.

At the end evaluate (1) on each state, choose the minimum cost passing state, and reconstruct its actual prerequisite set \(A\). If none passes, no uniform functional dependency from ANY such set exists in this modulus relaxation. As before, keeping only minimum cost per state is exact because future updates depend only on the stored sumsets.

There are at most \(4^m\) states, \(O(k4^m)\) transitions, and polynomial bit work in \(m\) per transition or final set-difference/intersection test. Thus the exact minimum prerequisite scope acquisition is polynomial in actual input size for measured modulus \(m=O(\log N)\). Running for every actual \(j\) adds a factor \(k\). No factorization or prerequisite-assignment enumeration is needed.

For the acquired dependency and an actual known prerequisite assignment, compute its residue \(r\), use the stored exact omitted set \(S_U\), and test the two candidates by membership in \(J\). The true target value must pass, if a true target with those known bits exists. Uniqueness follows from (1); neither passing means a contradiction within that necessary relaxation. This supplies precisely the functional test needed by the previous automatic structural seed closure. That closure's measured seed cap remains necessary; no general small seed is proved by this minimum-scope DP.

## 4. Strict actual hierarchy on the prior positive quadratic-modular path

The preceding strict positive ten-stage logical path had actual final integer affine readout
\[
z=x+2(a_1-b_1)+4(a_2-b_2)+4(a_3-b_3),
\]
with all seven displayed basis bits independent in the real affine chart, and all original positive rows verified. Its integer Boolean polynomial \(z(z-1)/2\) reduced modulo 2 to the true equality \(a_1=b_1\). The independent fixed complete full-bank comparison showed the equality was missed by rational affine extraction from the degree-two coefficient span and by all width-two combined INTERVAL+OMITTED-GCD projected certificates.

It is NOT missed by the stronger exact reachable-residue projection just proved. In modulus 4 the allowed \(J_0=\{0,1\}\). Fix either mixed pattern \(a_1\ne b_1\); its fixed sum residue is 2. The exact omitted reachable set is \(S=\{0,1\}\) from the bit \(x\), since the other omitted coefficients are multiples of 4. Then \(r+S=\{2,3\}\), disjoint from \(J_0\). Thus width-two certificates directly exclude both mixed patterns. No unary projected exclusion of this readout can prove that equality by pinning either bit, since both values actually occur on true original targets, as previously verified.

Moreover for dependent bit \(a_1\) and prerequisite set \(A=\{b_1\}\), the exact prerequisite residue set is \(R=\{0,2\}\) and omitted \(S=\{0,1\}\). Thus \(J=J_0-S=\{0,1,3\}\). Here \(J\cap(J-2)=\{1,3\}\) is NONEMPTY: the previous uniform difference criterion on all residues does not suffice for this scope. But its intersection with the actual reachable prerequisite set \(R=\{0,2\}\) is empty. The exact prerequisite FD criterion (1) therefore acquires the actual dependency \(b_1\to a_1\) on this pair, specifically equality. With no prerequisites a uniform dependency for \(a_1\) cannot exist because the actual target set attains both values; the scope of size one is minimum for this readout's residue relaxation.

This is a strict hierarchy of the specified arithmetic acquisition certificates on an actual complete positive logical chart. It also states the essential limitation of the earlier mixed polynomial control: that proof beat the full width-two interval/gcd bank and the rational degree-two linear span, NOT every possible residue-set DP. The new DP is another valid way to acquire the same particular equality. Other polynomial/finite-field/actual target solvers are not claimed inferior.

## 5. Direct proof-load composition when the all-word row identity is verified

The earlier modular count-type physical proof-load theorem transfers unchanged from a pure omitted-gcd exclusion to an exact omitted reachable-set exclusion, under its actual all-word coefficient-identity hypothesis. Namely suppose the actual physical readout satisfies on EVERY Boolean material word
\[
D z_i=C+\sum_j b_j z_{v_j}+\sum_r \lambda_r(n_r-1)
\]
with all coefficients integral after verified denominator clearing. For a fixed projected pattern having \(r+S\) disjoint from the two allowed target residues, the affine part of ANY physical Boolean word with that pattern lies in \(r+S\), by the actual independent omitted reachability superset. Its actual \(D z_i\) lies in the disjoint permitted residues. Hence the residual sum is nonzero modulo \(m\), at least one actual row term is nonzero, and the previous count-type support inequality
\[
\mathbf1_{\rm forbidden}(z)\le\sum_r\mathbf1\{m\nmid\lambda_r(n_r-1)\}
\]
holds. Aggregate overlapping row loads and apply the earlier cubic legal conversion. This does not assume actual arbitrary words remain in the exact affine chart, and no target-only pin is silently used in the physical identity.

If the earlier residue-set certificate used a smaller clearing denominator, scaling all coefficients by an integer \(E\) and its modulus by \(E\) preserves the exclusion: the affine and target residues are scaled injectively from \(\mathbb Z_m\) into the multiples of \(E\) modulo \(Em\). Thus clearing the row multipliers does not lose such a certificate, although directly running the small-modulus DP at the enlarged modulus might be expensive; the known witness transfers without that rerun.

For the actual logical ten-stage path, subtract its two original rows at each stage and telescope. On arbitrary logical label assignments the final \(z\) equals the affine expression above PLUS the sum of the ten differences of actual row residuals, with each coefficient ±1. The modulus-four mixed-pair exclusion thus uses those actual twenty row residual supports, with no force pin. This is a verified logical load illustration; physical cubic coefficient identities require their own actual cloud/type reconciliation, not inferred from the logical one alone.

The acquired projected scopes and FDs remain measured local target-only certificates. Large all-near covers, global factor coordination, absence of a small useful modulus, large seed set and arbitrary raw chart acquisition retain their previously established limitations. No new raw experiment or general NP inclusion is asserted.
