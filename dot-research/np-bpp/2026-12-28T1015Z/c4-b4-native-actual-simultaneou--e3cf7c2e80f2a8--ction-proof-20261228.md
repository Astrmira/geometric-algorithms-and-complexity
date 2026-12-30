# Simultaneous original sparse-basis actual pin bank of rank ≤b−a, exact selected relation-kernel image

2026-12-28 C4. Stronger addendum to the earlier rank-efficient iterative pin bank (16,645B) and near-coordinate FPT/sparse consistency solver (18,220B). Credit prior B4 exact small-syndrome solver and independently audited actual coordinate-pin monotonicity. New algebraic identity eliminates iteration and charges ONLY triangle-derived deficit t=k−a, not total k. No new raw stock. This improves the concrete actual reusable query rank; it is not a universal small-deficit theorem.

## 1. Exact relation-kernel image under multiple ACTUAL coordinate pins

Work on a verified actual affine GF₂ odd chart. Let E be its homogeneous normal span, G the dictionary of distinct nonzero actual readout labels (possibly includes verified auxiliary required labels), rank d. Actual rank2 row planes P all have distinct nonzero labels x,y,z with x+y+z=0. A valid selected dictionary S contains every required label and at least two labels per actual rank2 plane; each omitted h∈G\S appears in some actual plane, so represented as sum of two selected labels. Thus S spans E. Write map

    σ:F₂^S→E,   e_s↦s,
    W=ker σ,   dimW=k=|S|−d.

This W is the full TRUE selected-label consistency relation space (the earlier R∩F₂^S). Let K=W∩R0 where R0 is span actual triangle relation vectors in F₂^G (use zero extension for F₂^S). Then dimK=t=k−a, a=dimR−dimR0, as previously proved by omitted-coordinate surjection. All definitions use actual homogeneous normal coefficients; physical readout affine offsets separately retained.

Let H be ANY finite set of original actual labels from G that are to be pinned, and P=span H in E, q=dimP. Choose an independent subset H0⊂H basis of P from ORIGINAL actual pin directions, with actual material representatives when the pin bank is physical. Consider quotient E→E/P, and S' the set of distinct nonzero images of old selected labels. Define

    ρ:F₂^S→F₂^{S'},   e_s↦e_[s] if [s]≠0, else0,

so ρ identifies equal selected images and deletes zero. It is onto by definition. Let σ':F₂^{S'}→E/P be true selected image-normal evaluation map, W'=ker σ'. That is the exact consistency relation space AFTER simultaneous quotient. Then the key identity is

                              W' = ρ(W).                                    (1)

Proof. For every h∈H fix a representation w_h in old selected label-coordinate space with σ(w_h)=h and ρ(w_h)=0. If h selected, use w_h=e_h: h pinned so image zero. If h omitted, take an ACTUAL plane {h,s,t} containing it; s,t necessarily selected. Then w_h=e_s+e_t, normal h, and their quotient images are equal (possibly both zero) since h∈P, hence ρ(w_h)=0. Either representation uses at most two selected labels. This holds even when multiple pins overlap, h directions dependent, or further unrelated labels collide; equality in quotient remains exact.

One inclusion immediate: ρ(W)⊂W', since σ'(ρ(w)) is image of σ(w)=0. Conversely take any z'∈W'. Lift to z∈F₂^S with ρ(z)=z' using one actual selected representative per nonzero image. Then σ(z) lies in P because σ'(z')=0. Express σ(z)=Σ_{h∈H0} α_h h; subtract (XOR) Σ α_h w_h to obtain z0∈W without changing ρ(z), since each w_h is in kerρ. Hence z'=ρ(z0). This proves (1), with no unsupported relation rank equality or assumption that all relations are triangles. The proof can also use H rather than a basis, but q is the independently measured actual pin rank, NOT generator count.

Moreover S' is a valid selected dictionary on the actual restricted chart for EVERY affine phase of H0, by applying the previous one-actual-coordinate-pin theorem successively along independent basis H0. At every step the next direction has a nonzero image of an original material label (independent modulo previous directions); surviving rank2 rows keep ≥2 selected, collapsed merging labels selected and hence any new unary-required/nonplane labels covered, original boundary/required labels projected as needed. All possible rank1 unary value choices still determined by true affine offsets; dictionary inclusion is not forcing a bit. This works even if some profile makes an actual constant row wrong (then that phase exactly infeasible). The final selected chart still spans E/P. Identity (1) concerns full consistency relations regardless of which affine phase is imposed; their RHS homogeneous once actual chart origins chosen. No new relation independent of the old selected relations is created by these actual-coordinate quotients. This strengthens simple rank monotonicity. For an arbitrary affine direction that is NOT an actual label nor admits such a ≤2 selected representation killed in quotient, (1) need not hold: a genuinely new selected relation may arise. Do not extend to arbitrary pin spans without the representation condition.

## 2. A simultaneous bank killing the entire actual triangle-derived consistency K

Take a basis k_1,…,k_t of K from the canonical original generator list:
 - actual triangle relation r_P of a zero omitted-image plane (all three labels selected);
 - actual difference r_P+r_Q for two distinct planes with the SAME NONZERO omitted unit h, so h omitted in both, remaining four labels selected (support≤4).
This basis exists by prior exact kernel generation. Choose the following original actual pin normal per generator:
 (i) for r_P, any ONE actual label h of that triangle;
 (ii) for r_P+r_Q, the actual omitted label h common to those two planes.

Let H be this set of chosen original actual normals (duplicates allowed initially). Its span rank q≤|H|≤t. Select basis H0⊂H from ORIGINAL actual material representative labels. For the simultaneous quotient by P=span H, each chosen k_i maps to zero under the selected-label projection ρ:
 (i) pin h makes its selected coordinate zero and the other two labels of P equal, thus ρ(r_P)=0;
 (ii) h itself was omitted, so in each of the two planes the pair of selected remaining labels maps equal (because pair sum h); their contributions each cancel. Hence ρ(r_P+r_Q)=0.
These cancellations persist when further pin directions quotient/merge/delete labels. Every generator dies simultaneously, independent of phase, so ρ(K)=0.

Extend the basis of K to basis of W by exactly a extra vectors. Equation (1) now gives W' spanned by images of only these a extra relation vectors, hence

    k'=dim W'≤a,   q≤t=k−a≤b−a.                                            (2)

This is stronger than the previous iterative productive bank bound q≤b: with arbitrary extra global relation rank one charges only the triangle-derived deficiency. No need to recompute/productively decrease k after each pin, or pretend t must decrease while a decreases. All geometry chosen from the ORIGINAL dictionary, simultaneous quotient and actual rank verification. Rank of pin directions may be even smaller than t because same h reused or ordinary dependencies; take actual Gaussian basis H0 to branch only q independent physical bits. A redundant original chosen h need not be separately assigned a phase: its value is determined by the basis phases and actual affine offsets, and its homogeneous image is still zero. No hidden assumption about physical offset equality across materials sharing h: fix actual representative and translate selected bit to correct homogeneous value per chart.

Branch over all 2^q actual physical representative phase profiles (or enumerate homogeneous evaluated values and translate), computing true restricted chart offset/readout for each. In each branch:
  - verify constant row restrictions and actual parity chart;
  - build the ordinary 2SAT clauses from the final S' for each actual rank2 row, using its two chosen selected line labels and correct physical affine offsets; rank1 rows true unary/automatic as appropriate, constants checked;
  - require the full actual selected consistency kernel W' (dimension≤a) by computing its basis or use the images of original extra basis rows spanning it. For a=0 no remaining syndrome, S' independent and ordinary exact 2SAT. For a>0 apply prior B4 rank-a (or actual smaller k') exact 2SAT-plus-syndrome solver.
  - reconstruct the actual restricted parameter by Gaussian image consistency and all physical readouts, verify every original actual row. For inherited necessary/existence-equivalent chart restrictions, verify original full physical backfill separately.

Every original chart target chooses one actual phase profile and satisfies all its verified clauses and W'; every branch solution is a genuine chart target by previous dictionary equivalence. Exact NO requires every phase rejected by complete exact target solver or verified contradiction, never structural comparator rejection. Earlier dictionary acquisition may fail at the outset if no budget-b comparator; then UNKNOWN.

Time after acquisition is at most 2^{q}N^{O(a)}poly≤2^{b−a}N^{O(a)}poly, and acquisition 4^{b−a}poly as previously proved. For a=0 yes entire measured solver FPT, P for b=O(logN), QP for b=O(log²N). More generally constant a and logarithmic b−a gives P; a=O(logN), b−a=O(log²N) gives QP. Main improvement is the rigorous reusable physical rank-q certificate (q≤b−a) and simpler exact relation image, not new asymptotic NP inclusion. No generic small b or a.

## 3. Optional conservative rank-cover optimization (not needed for theorem)

For each actual candidate normal h, let ρ_h be the selected-label projection for its single quotient. Define D_h=K∩kerρ_h by direct Gaussian. The canonical generator pin construction proves that sum_h D_h=K. Therefore selecting any bank of labels whose D_h span K also kills all K in the simultaneous quotient (projection to larger quotient factors through each single projection). Mechanically choose the largest marginal dim gain until span K is full. At most t selections (gain≥1), then independent actual pin rank≤that number. Standard submodular coverage argument: if OPT is the minimum NUMBER of labels whose individual D_h span K, at a current deficit r>0, some optimum label adds at least r/OPT (sum of their marginal rank increases upper bounds total possible gain), so greedy reduces r multiplicatively by 1−1/OPT. This gives the usual ≤OPT·(1+ln t) up to integer rounding bound for t≥1 (or direct separate handle t0). This is only a conservative rank-cover comparator, NOT minimum rank of arbitrary synergistic pin span (some generator might vanish only after multiple pins together even if not in any individual D_h). The basis construction in §2 already proves q≤t without any approximation dependency. No new solver result from greedy itself.

## 4. Scope and evidence

The exact relation-kernel image lemma applies to the ACTUAL near-coordinate selected dictionary and spans generated by actual known labels; it uses the true two-selected-label covering property. All ordinary raw full odd charts have a=0 by the earlier verified projected rowspace completeness proof (also actual coordinate/alias pin restrictions within that prior scope); arbitrary extra affine restrictions may leave a>0, keep measured. The prior independent synthetic productive-pin controls checked the less sharp iterative method; no new raw inventory or new exhaustive fixture here. The algebraic lift proof (1) and generator-kill proof (2) establish the general simultaneous result. They distinguish number of original relation generators from independent actual pin rank q and preserve all-phase exact feasibility logic. No claim universal favorable deficit, arbitrary solver lower, or NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP.
