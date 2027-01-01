# C3: exact finite ball-trace criterion on every affine-Chebyshev stock via alternating oriented-matroid circuits

This develops the central mathematical observation of 200 into a complete finite sign oracle in **every** dimension, even with vanishing or sign-changing norm divided differences. It does not assume scale limits, global behavior of the curve at infinity, polynomial coordinates, or a monotonic derivative of the lifted norm. It supplies a direct LP/circuit characterization of all actual free-radius ball traces, including anchored cases missing external cuts. The mechanism is the strict linear inequality alternative and alternating orientation of a Chebyshev stock; these standard ingredients are fully stated and proved where needed, not claimed as new oriented-matroid theory.

## 1. Complete finite criterion

Let \(p_1,\ldots,p_N\in\mathbb R^d\) be an ordered actual stock whose affine evaluation row vectors \(u_i=(1,p_i^\top)\) (or these same coordinate functions in an invertible affine frame) have all maximal ordered minors strictly positive:
\[
             \det[u_{i_1};\ldots;u_{i_{d+1}}]>0
                        \quad\text{for every }i_1<\cdots<i_{d+1}.
                                                                    \tag{1}
\]
Assume also that rows of every size≤d+1 are independent; this follows automatically from (1) if N≥d+1. When N≤d+1 it is the natural relevant assumption. This is the finite positive affine-Chebyshev order condition. It holds for the curve stocks of 200 under its oriented Wronskian hypothesis and for the affinely deformed moment curve after choosing orientation.

Let \(h_i=|p_i|²\) be the actual Euclidean squared norm (not the norm in a nonorthogonal coordinate frame). For any ordered tuple of d+2 distinct labels \(J=(j_1<\cdots<j_{d+2})\) put
\[
                 \Delta_J=\det[(u_j,h_j)]_{j\in J}
\]
using ordered rows. Given a desired exact subset, let σ_i=−1 for included labels and σ_i=+1 for excluded labels.

**Theorem.** The subset is the trace of an actual ordinary Euclidean ball of positive unspecified radius iff the following complete finite conditions hold:
\[
 \boxed{\quad
       \operatorname{sign}\Delta_J=\sigma_{j_{d+2}}
       \quad\text{for every ordered }(d+2)\text{-tuple }J
                        \text{ on which }\sigma\text{ strictly alternates}.
       \quad}                                                       \tag{2}
\]
Here sign(0)=0, so a zero \(\Delta_J\) forbids either alternating orientation on that particular tuple. No conditions are required for nonalternating tuples. If no such alternating tuple exists, the subset is automatically realizable. The theorem applies equally to open and closed balls, and indeed feasible nontrivial subsets admit strict physical signs at every finite label.

This is an exact finite test for each desired subset, not a claim of polynomial-time algorithm in unbounded dimension or a solution to unrestricted C3 nested-net optimization. For fixed low d the criterion can be checked by enumerating only the ordered alternating tuples. It applies to genuinely physical stock coordinates with a chosen positive affine order, not to arbitrary sign tensors lacking that order.

## 2. The strict linear alternative

For a physical ball, writing its actual center c, one has the power values
\[
        |p_i-c|²-r²=h_i-a\cdot u_i,
                 \qquad a=(r²-|c|²,\,2c^\top)
\]
in physical Euclidean coordinates. In an invertible affine frame the same span of affine functions is obtained. Thus strict requested signs are equivalent to the system
\[
                 \sigma_i u_i\cdot a<\sigma_i h_i,\qquad 1≤i≤N .
                                                                    \tag{3}
\]
If a nonempty desired subset has a strict solution, at least one of the physical power values is negative, so the derived actual squared radius \(r²=|c|²+a_0\) is strictly positive. It is not necessary to impose a separate quadratic feasibility constraint. Empty trace is always realizable by a small ball far away. Conversely any actual open-ball trace with selected points can be made strict by decreasing its squared radius sufficiently slightly, preserving all strictly included comparisons and positive radius, so excluded equality labels become strictly excluded. For an actual closed-ball trace enlarge squared radius slightly to make included equalities strict without changing any strictly outside label. Thus (3) captures actual open and closed traces exactly.

Recall the strict finite linear alternative (a form of Motzkin/Farkas separation): a system \(A a<b\) is feasible iff every nonzero vector \(\lambda\ge0\) with \(\lambda^\top A=0\) has \(\lambda^\top b>0\). Necessity is immediate by summing the strict inequalities. For sufficiency consider the affine subspace \(b-\operatorname{im}A\) and the open positive orthant. If they are disjoint, separating a convex set from an open convex set gives a nonzero separating normal λ with \(\lambda^\top(b-Aa)\le\lambda^\top y\) for all a and all strictly positive y, with orientation chosen accordingly. Varying a over all R^{d+1} forces \(\lambda^\top A=0\); varying positive y with any coordinate arbitrarily large forces λ≥0, and taking y→0 forces \(\lambda^\top b\le0\), which violates the premise. This proves the alternative including zero right-hand-side degeneracies.

Apply it to rows \(A_i=\sigma_i u_i\), \(b_i=\sigma_i h_i\). We need only check supports of minimal nonzero nonnegative kernel vectors.

## 3. All minimal nonnegative dependencies are alternating affine circuits

Any nonzero nonnegative kernel vector has support size at least d+2 by independence of affine rows on ≤d+1 labels. Every such vector is a positive linear combination of nonnegative kernel vectors supported on exactly d+2 labels. To see this directly, restrict to its positive support. If support size>s=d+2, the linear nullspace of that row submatrix has dimension≥2. Choose an independent null vector z and subtract a multiple of the original positive vector λ so that z has both positive and negative entries on its support (the coordinate ratios z_i/λ_i are not all equal, so subtract a strict intermediate value). Then there are finite positive maximal steps in both signs of z until one component of λ±t z reaches zero while no component becomes negative. The two resulting nonzero nonnegative dependencies have smaller supports, and λ is their positive convex combination. Repeating finitely decomposes into size d+2 supports. If N<d+2 there are no nonzero kernel vectors at all. This proof avoids assumptions about generic vertex counts of the cone.

For an ordered tuple J of d+2 affine rows, their unique linear relation, up to an overall nonzero scalar, is the cofactor relation
\[
                    \sum_{i=1}^{d+2} \mu_i u_{j_i}=0,\qquad
          \mu_i=(-1)^{i+d+2}\det[u_j]_{j\in J\setminus\{j_i\}} .
                                                                    \tag{4}
\]
All minors are positive by (1), so the coefficients strictly alternate and the last one is positive. A positive kernel vector on the corresponding signed rows \(\sigma_{j_i}u_{j_i}\) exists **iff** their prescribed signs alternate: indeed the coefficients after undoing the signs must be a nonzero scalar multiple of (4). If σ alternates its orientation fixes that scalar's sign, equal to \(\sigma_{j_{d+2}}\) (or equivalently choose dependency coefficients \(\lambda_i=|\mu_i|\) on the signed rows).

The corresponding strict-alternative scalar is
\[
         \sum_{i=1}^{d+2}\lambda_i\sigma_{j_i}h_{j_i}
                       =\sigma_{j_{d+2}}\sum_{i=1}^{d+2}\mu_i h_{j_i}
                       =\sigma_{j_{d+2}}\Delta_J .
\]
The last equality is last-column expansion of the actual augmented determinant. This must be >0, exactly (2). If it is >0 for every alternating tuple, the positive combination argument above proves it for every nonzero nonnegative kernel vector, giving strict feasibility of (3). Conversely any failed tuple supplies a forbidden nonnegative kernel vector. This proves the theorem, including degenerate \(\Delta_J=0\) situations, and positive actual radii follow from §2.

The same method for a general uniform affine stock uses its actual affine circuit signs in place of the alternating signs; the Chebyshev hypothesis is the special structural property turning those circuits into one-dimensional alternating subsequences. Here we do not claim all arbitrary spatial stocks admit such an order.

## 4. Exact even-dimensional one-sided anchored families, without any external-root argument

Let d=2m, and suppose all ordered augmented determinants \(\Delta_J\) are strictly positive. This occurs on an oriented ECT curve whenever Lh≥0 and no zero open interval, by 200's generalized Rolle/determinant proof (that determinant proof works in every dimension). The finite criterion immediately yields:
- Every subset of ≤m runs has at most 2m=d sign changes, hence no alternating d+2 subsequence. It is always realizable.
- A subset of m+1 runs whose first run contains the first stock label is realizable: its alternating subsequences of length 2m+2, if any, must begin with an included label (otherwise there would be enough excluded/included transitions through m+1 runs to require first-run anchoring to fail), and end with an excluded label. More explicitly the whole pattern has at most 2m+1 changes including any trailing excluded segment, starts negative, and an alternating subsequence with 2m+2 entries must use every one of these changes; thus it ends positive. Its circuit conditions therefore all ask for positive determinants, which hold. The pattern may include or exclude the last label.
- An m+1-run subset not anchored at the first label contains an alternating d+2 subsequence starting with an excluded label and ending with an included label. This would require a negative determinant, impossible. An m+2-or-more-run subset likewise contains such a subsequence.

The exact family is therefore **≤m runs plus all and only left-anchored m+1 runs**. If all \(\Delta_J<0\), the symmetric right-anchored family is exact. If merely all determinants nonnegative, the same upper on run type holds, and all ≤m-run sets still occur. Specific anchored extras may be excluded by zero circuit determinants; (2) is their exact condition. Likewise for nonpositive determinants. This recovers and generalizes the one-sided moment-curve results of 188 to arbitrary finite positive affine-Chebyshev stocks, without needing the power polynomial to tend to positive infinity before/after the observed parameter domain.

In odd d=2m−1, the same criterion recovers 200 immediately: all-positive determinants yield exactly the ≤m-run family, because an extra m+1 runs contains an alternating d+2 subsequence with negative first and last entries, requiring a negative determinant. Every ≤m-run pattern has at most 2m changes, so if it has any alternating tuple of length 2m+1 it begins and ends positive, requiring positive determinant only. Zeros can exclude such full internal m-run patterns; the finite test is exact. This also gives a short independent proof of the odd finite pattern criterion beyond generalized interpolation.

For 188's nested anchored result, the same purely ordered argument applies to the new even-dimensional one-sided exact families. If τ denotes independent optimum at threshold k and τ^(m) the ordinary ≤m-run optimum on N−1 labels, then \(\tau=1+\tau_k^{(m)}(N-1)\) for either exact anchored family. To recall the structural reason for the left-anchored case: any strong net not selecting the first label can replace its smallest selected label by the first without losing feasibility; before the replacement, the largest missed size is exactly the initial unselected gap length g₀ plus the sum of the m largest other gaps (or all if fewer exist). After replacement the initial gap vanishes and the next gap grows by g₀; the m largest remaining gap lengths sum to no more than the old bound, since all extra anchored runs hit label1. This is the ordered-gap characterization of 188 §7. Nested containment persists under applying this same operation at each k (when minima differ between included sets, the larger set already contains the smaller set's old nonminimum labels). Once first is selected, no extra-run trace can miss it, and the remaining problem is the ordinary ≤m-run family on N−1 labels. Thus physical stocks with these finite determinant signs inherit the C3 nested harmonic law in its appropriate growing-m regime; no global C3 claim.

## 5. One-change generalized curvature gives even-dimensional mixed-sign run bound

For a smooth oriented ECT curve in even d=2m, suppose the monic Lh changes sign at most once **from nonpositive to nonnegative** along I (possibly an initial or terminal empty side, possibly intervals of zeros). With the factorized D_d of 200, any residual \(F=h-a\) has \(D_d F = D_d h-\text{constant}\). Its derivative is a strictly positive multiple of Lh, so D_d F is nonincreasing then nondecreasing, a weak valley.

A genuine ball trace with m+2 runs supplies d+3 ordered labels alternating strictly negative and nonnegative, with negative endpoints. Apply the mean value theorem between consecutive labels: differences have strict alternating signs, so D₁F takes strict alternating signs at d+2 intermediate ordered points, beginning positive (division by its positive weight does not change signs). Repeat with generalized derivatives d times. Since d is even, D_d F has three ordered values with signs negative, positive, negative. This contradicts the weak valley shape, whose middle value cannot exceed both extreme values. Thus max m+1 runs, with every ≤m-run pattern still realizable and every specific extra-run pattern decided by the finite alternating determinant criterion (2). This generalizes 188's even derivative-monotonic upper to arbitrary ECT coordinate operators with this valley property; monotonicity of ordinary divided differences in each cut variable and the polynomial exterior-root behavior need not hold. No assertion of a simple endpoint-cut straddling rule in this general nonpolynomial class is made.

An opposite orientation of Lh may permit an extra run; (2) remains exact. More generally the same generalized mean-value argument bounds the number of alternating power values by the sign-variation budget of Lh, but the present theorem already gives an exact finite decision from the determinant signs themselves.

## 6. Independent native exact finite trace oracle

In addition to evaluating (2) on all patterns of small actual rational stocks, the controls independently enumerate every strict chamber of the coefficient-space arrangement
\(u_i\cdot a=h_i\)
for generic cases with all augmented d+2 determinants nonzero. At each choice of d+1 active labels solve their exact affine interpolation, then every assignment of strict signs on those active labels is realized by a sufficiently small computed rational displacement using the invertible active row matrix. Nonactive margins retain their signs. Every full-dimensional feasible chamber has an incident vertex: its closure has no full affine line since the coordinate rows span, and one may iteratively choose a direction annihilating its current active rows, move in the sign direction until one more inactive inequality tightens, and increase active rank until d+1 independent active rows are reached. Genericity makes exactly d+1 active at each vertex; all chamber patterns are found by the enumeration. Each nonempty pattern witness is checked to have actual positive squared radius and exact prescribed round-ball signs. Thus this oracle does not use the alternating-subsequence criterion to decide feasibility.

Controls include genuine odd-dimensional non-moment polynomial curves as in 200, even-dimensional moment curves spanning a curvature sign change, and a degenerate rational spherical stock with all augmented determinants zero. In the latter independently verify the alternating-circuit prediction by interpolation signs of affine coordinate functions for all patterns with at most d changes (and by the ordinary distinct-zero bound for the remainder), where h is exactly constant. These finite controls test complete truth tables rather than just necessary signs.

The proof is a finite oriented-matroid/strict-LP bridge specialized to true ball powers and alternating affine stocks. It may be useful as an efficient exact combinatorial oracle for curve-stock C3 experiments, but no unrestricted geometric algorithm or arbitrary stock lower follows.
