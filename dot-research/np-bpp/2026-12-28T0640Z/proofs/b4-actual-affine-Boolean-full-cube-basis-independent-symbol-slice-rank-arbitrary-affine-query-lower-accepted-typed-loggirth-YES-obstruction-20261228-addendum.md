
# Basis-independent actual affine Boolean cube obstruction to small symbolic slice rank and few affine sum queries, with genuine typed logarithmic-girth YES transfer

2026-12-28. B4, root. Pure abstract source mathematics and explicit method boundary. Common actual Boolean independent-cube algebra/degree-space lower bound credited to Graph's row-disjoint real homogeneous-direction pack and actual independent Boolean flip-cube result, and prior C4 private-phase/cube analog. The new scoped part here is a **basis-independent lower bound on actual free-coordinate slice rank and on the NUMBER of arbitrary linear query contractions**, not just total symbol dimension or number of solutions. It applies to any actual affine chart preserving the indicated entire genuine cube. Together with the previously audited exact-rank full-iid typed log-girth lift, it gives an explicit genuine highgirth YES family where the full solution-preserving chart cannot universally meet our low-symbol/slice-rank parameters. No generic solver lower bound, no false inference about target-selecting safe pins or nonlinear simplifications, no new raw run.

Mothers:
- B4 source small-third finite quotient: `b4-c7-actual-affine-Boolean-source-small-nonzero-third-symbol-squarefree-prolongation-finite-rational-quotient-exact-log-symbol-QP-no-supplied-moments-20261228-proof.md`.
- B4 exact residual noncoordinate contraction: `b4-c7-actual-affine-Boolean-third-symbol-noncoordinate-bounded-integer-sum-query-exact-contraction-rank-randomized-acquisition-conditional-QP-many-triangle-carrier-20261228-proof.md`.
- B4 full symbol slice rank method: `b4-actual-affine-Boolean-symbol-slice-rank-cover-deterministic-last-nonzero-small-integer-sum-query-stack-exact-P-log-rank-QP-coupled-dense-support-positive-source-20261228-proof.md`.
- C3/NAV exact typed lift: `c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md`.

## 1. Actual whole-cube assumption and invariance under actual-coordinate choices

Let actual rational affine chart be Ax=b, x∈{0,1}^n, with a genuine injective affine Boolean cube of dimension k:
    x(z)=a_c+L_c z, z∈{0,1}^k,
    rank L_c=k,
and EVERY one of these actual cube words satisfies the actual chart. We do not merely assume many isolated solutions. First elementary fact: any real affine function a+sum_j c_j z_j which is Boolean on the entire cube has either all coefficients zero (constant0/1), or exactly one nonzero coefficient ±1. Each coordinate increment by toggling z_j is a constant difference of two 0/1 values, hence c_j∈{−1,0,1}. Its total range on actual cube is sum |c_j| by choosing signs independently, so ≤1. Thus each row of L_c is 0 or ±e_j, and every actual physical/material readout is a constant, one z bit or its complement. This follows from complete cube Boolean support, not an arbitrary affine embedding assumption.

Choose ANY actual original coordinate basis of the containing affine chart, as in C7/B4: x=a+Ny with d actual free material bits y. Project the cube onto the selected free coordinates:
    y(z)=a_y+R z.
R is d×k with each row 0 or ±e_j. Its rank is k because L_c=N R and N injective; conversely the cube injection into x cannot lose an axis after taking free coordinates. Therefore every cube axis occurs up to sign among actual selected free-coordinate rows. All original actual readout normals n_i (rows N) satisfy
    n_i R ∈ {0,±e_1,...,±e_k},                               (1)
regardless of the containing affine chart's dimension d or free-basis choice.

The argument applies unchanged if additional exact affine equations have been imposed on the source provided they preserve the ENTIRE stated cube; change the chart and choose actual free coordinates again. It does not imply survival under arbitrary target-selecting pins.

## 2. Embedded cube leading symbol and new slice rank lower

Fix h≥2 with k≥h. Measured rational h-symbol S_h of the actual containing chart consists of symmetric h-tensors T with contraction by each actual n_i on two factors zero. Actual free-coordinate normals include all e_j, so symbols squarefree in that basis. Consider the complete squarefree h-tensor space on the k cube-coordinate axes, dimension binom(k,h). Map it injectively into tensors on the containing chart by
    T ↦ R^{⊗h} T.
Tensor-power injection follows from a left inverse of R (rank k). For every original normal n_i, double contraction of the image is zero because by (1), n_i R either zero or signed coordinate vector, and the cube tensor is squarefree. Thus its whole image lies in the actual measured S_h. In particular
    s_h=dim S_h ≥ binom(k,h).                                 (2)
This is the degree-space/cube obstruction related to earlier independent cube algebra bounds.

New **slice rank lower, for any actual free basis**: select h−1 distinct cube axes j_1,...,j_(h−1), and for each choose a distinct free-coordinate index p_a whose row of R is ±e_(j_a), which exists as above. Let P={p_a}. The actual extension slice subspace W_P in that chart consists of tuples (T_(P,i)) over i, for T∈S_h; repeated indices zero. In the embedded cube symbol use, independently for each remaining cube axis j outside {j_a}, the symmetric squarefree tensor supported on the h-set {j_a}∪{j}. Contract its image by the h−1 actual coordinate covectors corresponding to P. Their R pullbacks are the signed distinct cube axes. By symmetry and squarefree coefficient convention, the resulting last-index vector is a nonzero scalar times R e_j (the sign is product of the chosen signs; with normalized coordinate-per-unordered-set tensor, coefficient is exactly that sign). These vectors for the k−h+1 remaining axes are linearly independent because R injective. Therefore
    max_{actual (h−1)-subsets P} dim W_P ≥ k−h+1.            (3)
Their full support extension codegree is at least this much as well. This is a lower bound on the slice-DIMENSION parameter of the new exact common integer-sum query acquisition, not merely number of potentially nonzero coefficients. It is basis-independent within ANY actual-coordinate chart preserving the full cube.

## 3. Arbitrary affine sum stack needs linearly many ranks on this cube

Stronger method boundary, not just per-slice cover: take any q affine query rows on the containing chart (arbitrary integer/rational/real linear functionals ell, not necessarily actual bit pins), and consider their simultaneous contractions on S_h. On the embedded cube symbol their contraction action factors exactly as
    C_ell (R^{⊗h} T) = R^{⊗(h−1)} C_(ell R) T.
Contracting a squarefree h-tensor on the cube with any vector leaves a squarefree (h−1)-tensor (all repeated indices still vanish). Thus rank of ANY one such contraction restricted to the embedded cube subspace is at most binom(k,h−1), even if the full actual symbol is much larger or heavily coupled.

The stacked map of q arbitrary queries has rank on that embedded domain at most q binom(k,h−1). By dimension, if it annihilates no nonzero tensor of S_h, then in particular is injective on the embedded cube symbol, which forces
    q ≥ ceil[ binom(k,h)/binom(k,h−1) ]
      = ceil((k−h+1)/h).                                    (4)
More generally the residual symbol after these affine constraints has dimension at least
    binom(k,h) − q binom(k,h−1)                              (5)
when positive. The exact symbol restriction equality of the prior noncoordinate theorem applies to each affine-consistent branch: its symbol is isomorphic to original symbol intersected with the contraction kernels of all appended affine query normals. This includes arbitrary choices of actual free-coordinate basis recomputed after each query, since tensor change-of-basis is injective and all appended source queries have actual original material coefficients. Thus (4)–(5) are bounds for using only affine pins/sum constraints to bring the exact homogeneous h-symbol to zero (or tiny polylog-sized terminal). Even if a branch excludes many of the original cube WORDS, its homogeneous symbol restriction obeys these rank bounds because affine offsets do not enter leading normal contractions, provided the branch is real-consistent. No bound on other nonlinear deductions or changing ideal language. A selected true solution could be found trivially without carrying out this method. Hence no general query or solver lower bound.

For fixed h=3 and k growing, (2), (3), (4) give at least binom(k,3) full third symbol, max slice rank≥k−2, and at least ceil((k−2)/3) arbitrary affine query rank slots to reach the zero-third terminal using this homogeneous method alone. The full algebra of all Boolean words also has ≥2^k solutions, so any full exact enumeration necessarily huge. This is consistent with the prior cube algebra lower, but rank/slice obstruction is new and pertains to finding favorable tensor-query structure.

## 4. Genuine proper cubic positive cube and accepted typed highgirth YES transfer

For m logical independent bits t_1,...,t_m, use the explicit positive proper logical force motif
    (P,F,G), (P,G,H), (P,H,F)
with exact Boolean P=1,F=G=H=0 (subtract rows => F=G=H, P+2F=1). For every logical t_j add one actual complement row
    (t_j, bar_t_j, F)
with unique complement. Thus M=m+3 logical rows, proper distinct and connected via F. Every t_j unrestricted Boolean, bar_t_j=1−t_j; all force values constants.

Apply the audited actual 21× occurrence-cloud completion (previous source theorem explicitly defines it): three copies per logical payload row with fresh occurrence clones; for each logical label of degree d_v, its 3d_v clones in two consecutive/shifted triple partitions; each triple has two fresh private labels a,b and three positive rows (clone_i,a,b). Every clone degree3 (one payload, one per partition) and every private label degree3; square N0=21(m+3) physical rows/materials, proper distinct, connected. Two shifted partitions connect copies of every logical label, including d_v=1 (the same triple in the two partitions, distinct private pairs). For each logical cube bit word, assign each clone its logical value and each group's private pair (1−value,0). This gives an injective affine map of all 2^m true logical words to actual Boolean physical exact-one words. All physical readouts of this cube duplicate/complement/constant. Exact legal W=N0/3 by degree sum. Thus k=m actual affine cube, not extrapolation from rank alone.

Use the prior C3/NAV typed iid exact-rank loggirth lift theorem cited above, which applies to an arbitrary connected simple square cubic base. Its exact theorem parameters (audited, not rerun): sufficiently large fixed C≥100000, L=n0^C (or nearby odd width if needed for other transfer statements), N=n0 L, physical incidence girth at least G=2 floor(log₂ N/2000)=Theta(log N) asymptotic; acceptance probability≥1/3 for all sufficiently large base size after verified same-type cycle repairs and at most one additional rank-increasing same-type switch. The YES aspect requires no fixed-gap NO premise; the separate all-word gap arguments are irrelevant here. Each type-preserving actual lift A, before/after switching, satisfies A J=J_rows B exactly over the integers for fiber-repeat injection J, where B base incidence matrix. Therefore every base exact word x repeats to actual exact Jx because Bx=1 and J_rows 1=1. This holds for every typed switch, independent of rank acceptance. The whole affine cube Jx(z) remains injective, since J is injective. On accepted outputs one has the genuine highgirth proper cubic YES inventory and the full repeated affine cube of dimension k=m.

Since n0=21(m+3), N=n0^(C+1) (or within constant factor for nearby widths), k=Omega(N^{1/(C+1)}), positive fixed exponent. Apply (2),(3),(4) to ANY actual free-bit affine chart of that actual highgirth inventory preserving the entire repeated cube. For h=3 the symbol is at least Omega(k³), max slice rank Omega(k), and even arbitrary affine query stack to zero third needs Omega(k) independent rank slots by (4). All exceed polylog N asymptotically. No need to infer rank from girth; true repeated words are explicit type-preserving consequence. This is a natural family showing why no universal low third symbol/low slice dimension or few-query-to-zero-symbol property of the FULL solution-preserving chart can follow from proper cubic loggirth alone. No raw lift generated.

These carriers are EASY YES by choosing one logical cube word. A safe target-selecting reduction (fix every independent cube axis, or output one feasible word directly) can and should bypass the obstruction; preserving all words is not required for decision. The lower applies to a class of algebraic solution-space compression/affine-query certification methods, and does not refute a different favorable chart or generic algorithm. It specifically motivates nontrivial safe projection or choice acquisition beyond maintaining the entire affine solution cube.

## 5. Finite analytic check and scope

As a tiny symbolic control of the arbitrary-basis argument, take k=4,h=3, any actual free-coordinate signature list containing all four axes, e.g. rows R=(e1,−e1,e3,e2,0,−e4,e2). Embedded complete squarefree cubic symbol has binom(4,3)=4 independent tensors; choose P corresponding to e1,e3, and remaining axes e2,e4 give slice vectors R e2 and R e4 independent (indeed their supports disjoint among the chosen physical coordinate rows). Thus max slice rank≥2, matching k−h+1. Every arbitrary single contraction on that embedded cube has rank≤binom(4,2)=6 so the general query lower is only ceil(4/6)=1 on this small case; its strength is growing k/h. For k=10,h=3, embedded dimension120, each contraction rank≤45, require at least3 to zero even before any extra actual symbol directions. These are analytic illustrations, not separate raw stock experiments.

The theorem is explicitly about a genuine injective affine Boolean cube, not just a large solution count or a large real nullity. Large linear-exponential solutions without a verified affine cube do not by themselves justify the slice argument. Graph's earlier independent-cube algebra lower is credited; new conclusions (3)–(5) are basis-independent actual-coordinate slice and arbitrary-query rank obstructions, along with the accepted typed highgirth YES realization. No generic NP inclusion or algorithm lower result.
