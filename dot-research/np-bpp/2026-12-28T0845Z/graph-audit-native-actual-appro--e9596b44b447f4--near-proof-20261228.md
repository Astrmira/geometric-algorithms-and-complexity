# Approximate coroots with genuine integer dual witnesses: exact energy-margin descent on actual charts

2026-12-28. Proof-only constructive relaxation of exact Cartan metric. The metric need not have integral coroot pairings or reciprocal rounded Gram entries. Every shift instead has an explicit verified integer physical kernel witness. Complexity is polynomial only under the measured energy-margin ratio; no general bound or metric/witness finder is claimed.

## 1. Actual residue chart and approximate witness

Let A be proper square cubic, N physical rows/materials. Full homogeneous real kernel has rational normal labels n_i, with actual affine chart x_i=(1+<n_i,p>)/3. Here <,> denotes a specified rational SPD normal metric and identifies functionals with vectors p. The actual lattice L is generated over Z by the n_i. Use the preceding verified integer-affine HNF/GF3 residue test: integer Ax=1 iff χ:L→F3 with χ(n_i)=−1 exists. If not, true exact NO. Otherwise lift χ to a rational dual vector p_0 so its evaluations are integral and have the stated residues. Let E0=||p_0||² be its measured metric energy, an exact rational. Other verified integer residue lifts or necessary/existence-safe linear restrictions may be used, provided the actual starting word and all ensuing shifts satisfy the desired chart; a failure of an existence-safe optional branch is not general NO.

Choose selected nonzero actual labels r=n_i. For each supply a rational metric dual vector q_i whose physical evaluation vector z_j=<n_j,q_i> is integer at every actual material, with z_i=2. Equivalently q_i∈L^* and q_i(r)=2. Such physical z is a genuine integer homogeneous kernel direction, and can instead be supplied directly and verified Az=0, z_i=2, z∈im Y for an actual full/restricted rational chart basis Y. Recover the unique dual vector by exact linear linear algebra, since all actual n_j span the chart. No approximate integrality of z is accepted. Define
 l_i²=||r||², q_i^*=2r/l_i², e_i=q_i−q_i^*, δ_i²=||e_i||².
Then <r,e_i>=0 exactly and ||q_i||²=4/l_i²+δ_i². These are exact rational calculations; δ_i itself need not be rational.

## 2. Exact margin and constructive descent

Suppose a positive rational gamma is verified for every selected i:
  12/l_i² − 6 sqrt(E0 δ_i²) − 9 δ_i² ≥ gamma.
This can be checked purely rationally: a_i=12/l_i²−9 δ_i²−gamma must be nonnegative and a_i²≥36 E0 δ_i². No numerical rounding is used in verification.

Starting at p_0, if some selected evaluation k=<r,p> is outside {−1,2}, then k is an integer congruent −1 mod3, so |k|≥4. Update
 p ← p − 3 sign(k) q_i.
All actual label evaluations remain integers in the same residue classes because q_i is integral dual. Every physical row remains exactly real affine because the physical shift is a homogeneous kernel vector. The drop in energy is
 6 sign(k)<p,q_i>−9||q_i||²
 = 12(|k|−3)/l_i² + 6 sign(k)<p,e_i>−9δ_i²
 ≥ 12/l_i²−6 sqrt(E0 δ_i²)−9δ_i² ≥ gamma,
where Cauchy–Schwarz applies since energy is nonincreasing from E0. Orthogonality e_i⊥r was essential to the exact squared norm. Hence after at most floor(E0/gamma) updates all selected readouts are in {−1,2}, and their actual bits x_i=(1+k)/3 are binary. A purported additional violating selected root beyond that bound would force negative energy, impossible.

All data and shifts are rational; denominators may be cleared globally from the finite input list and p_0. Numerator bit growth from the finite sum of shifts is polynomial in input bit length and log(number of steps). Each iteration scans actual labels, checks true evaluation, and performs exact arithmetic. Thus this is polynomial if the MEASURED E0/gamma is polynomial in input length; exponential bit size alone of the ratio need not make the iteration count polynomial. No classification-based energy bound is asserted for these approximate witnesses.

If every material is selected, actual integer feasibility and this measured margin imply actual exact Boolean feasibility; the result need not possess any exactly Cartan-integral normal metric. If only selected labels satisfy the certificate, clamp the unselected nonbinary physical evaluations; only rows touching an unselected material may fail. With R the number of these actual rows, the earlier cubic parity/legal trim gives D≤2R (q0,q2,q3 row counts; trim k=W−N/3 if positive, D≤q0+q2+3k=2(q2+q3)). Hence a true promised-YES near witness if 2R<epsilon N. Large payment or failure to verify witnesses/margin is UNKNOWN, not NO.

## 3. One mechanical witness rule and exact scope

For a supplied rational metric P on rational coordinate normals, the physical true coroot evaluation vector z_i^* has entries 2 n_j^T P n_i/(n_i^T P n_i). Round each entry to its nearest integer (fix deterministic tie), then directly check the entire candidate physical z against A z=0, z_i=2 and the actual chart membership. If it passes, recover q_i and compute δ_i², not by rounding an unrelated Gram. This produces a valid candidate even if rounded pairings are not symmetric and no single exact Cartan metric is recovered. Alternatively select any candidate from an explicit bank of verified integer homogeneous directions with entry 2 at the chosen material (negate sign if needed), and apply the same exact margin test. No generic rounding-success, small energy, or suitable-bank guarantee is proved.

A simple structural limiting case: if L decomposes as an actual lattice direct sum L0⊕L1, χ vanishes on L1, and every projection of n_i to L0 is nonzero and admits a full Cartan metric, one may use that metric plus a small positive rational multiple of any fixed L1 metric. Lift the projected coroot functionals by zero on L1 and similarly lift the initial integer character by zero there. They are genuine integral dual functionals on L, satisfy q_i(n_i)=2, and their metric vector errors e_i tend to zero as the L1 metric scale tends to zero; p_0 energy is independent of that scale. Finite margin is then obtained by sufficiently small positive scale. This simply subsumes the existence-safe canonical quotient method, not superiority over it. Such an actual lattice decomposition, trivial χ branch and Cartan quotient are not generically guaranteed.

Unlike the exact near-integral Gram recovery theorem, this proof does not require rounded ordered pairs to be consistent with one true metric. It pays explicitly for asymmetry/approximation using energy. It also differs from the classification-free exact partial Cartan theorem, whose component centering and length-ratio argument provided polynomial energy automatically. Here margin and initial energy are separately verified measured data. The general NP inclusions are not proved.
