# Global moving ten-equation first-mean upper bound improves to O(R loglog R)

The remaining bare first-moment linear endpoint is not proved here. Nevertheless a pointwise-to-mean refinement gives a genuinely global quantitative improvement, without any fixed subspace, local jet/nondegeneracy, precision condition, or restrictions on the separated query family. The same elementary abstract allocation gives critical mean-transfer bounds for other rows of the existing pointwise scale theorem. The new point is to combine the *actual finite-ratio* linear-scale bound with ordinary VC before optimizing all threshold shares, instead of committing a priori to geometric shares.

## 1. Statement, norms and existing pointwise input

As in the current monograph, let ten orthonormal quadratic restrictions on \(S^3\) be allowed to vary with the stock. On a finite nonempty labeled stock \(P\) of \(n\) points, put
\[
     \delta_i=\max_{1\le l\le10}|F_l(x_i)|,\qquad
     M_1=n^{-1}\sum_i\delta_i.
\]
The norm is the monograph's fixed coefficient inner product on the fourteen-dimensional quadratic restriction space; using joint Euclidean residual instead of maximum changes only the fixed constants. Keep the actual separated tests of margin \(\gamma\), \(0<\gamma\le1\), with unit ambient affine normal, and an absolute threshold \(b>0\). Write \(R=n/b\), assuming \(b\le n\); otherwise the empty net suffices. In particular \(R\ge1\). For every fixed \(K>0\), the new uniform conclusion is
\[
     M_1\le K\gamma
     \quad\Longrightarrow\quad
     \boxed{\tau\le C_K\,R[1+\ln\ln(3+R)] .}
\tag{1}
\]
One can also take the minimum with \(n\) and with any better independent geometry-specific bound.

The two inputs are already available for **all** allowed systems and separated query parameters:
- Main `paper/geometric-transversals/chapters/11-uniform.tex`, Theorem residual-staircase, table moving-powers and the stronger common scale estimate `eq:scale-cost`. For \(m=10,\ p_m=1\), whenever every label on a substock of size \(n_j\) satisfies \(\delta_i\le \rho\), \(\rho\ge\gamma\), its original separated tests at any absolute threshold \(b_j>0\) have cost
  \[
                     C(\rho/\gamma)(n_j/b_j).
  \tag{2}
  \]
  The theorem states the estimate for every \(\rho\ge\gamma\); it explicitly includes skipping subthreshold stocks and the bounded-below \(\rho\) regime using projection slabs on the whole sphere. Its affine-row argument for ten equations is uniform in the moving orthonormal system. In particular no finite-type or first-jet restriction from the recent archive is being substituted for this input.
- Ordinary VC strong-net bound \(C (n_j/b_j)\ln(2+n_j/b_j)\) on every qualifying substock. The tests are affine halfspaces on the actual \(S^3\) stock, a fixed VC dimension; taking a subfamily of separated witnesses does not alter that bound.

For a fractional threshold \(b_j\) both statements are interpreted as hitting whenever the actual integer count is at least \(\lceil b_j\rceil\). If \(b_j\le n_j\), the inverse fraction for the integer threshold is at most \(n_j/b_j\); both displayed cost functions are monotone in that inverse fraction. If \(0<b_j<1\), taking all \(n_j\le n_j/b_j\) labels is always a valid alternative. If \(b_j>n_j\), do not pay anything on the substock. These conventions ensure the bounds remain valid without assumptions on sample counts or divisibility.

## 2. Optimized allocation at the critical mean

Set \(E_j=2^j\). Let \(P_0\) contain labels with \(\delta_i\le\gamma\); for \(j\ge1\), let \(P_j\) contain labels with \(2^{j-1}\gamma<\delta_i\le2^j\gamma\). Only finitely many layers are nonempty. Write \(p_j=|P_j|/n\); for every actual label in its layer, \(E_j\le 2\delta_i/\gamma\) if \(j\ge1\), and \(E_0=1\). Hence
\[
          \sum_j p_j=1,\qquad
          \sum_j p_j E_j\le1+2K=:A.
\tag{3}
\]
There is no bound on the number of nonempty layers and no dependence on \(\gamma\) in this inequality.

For the global inverse threshold \(R\ge1\), put
\[
 L=1+\lfloor\log_2 R\rfloor,\quad
 c_j=\min\{E_j,L\},\quad
 S=\sum_{p_j>0}\sqrt{p_jc_j},\quad
 \beta_j=\frac{\sqrt{p_jc_j}}S\quad(p_j>0).
\tag{4}
\]
All empty layers get no threshold or work. Since \(c_j\ge1\) and \(\sum p_j=1\), \(S\ge1\). By Cauchy–Schwarz and (3),
\[
\begin{aligned}
 S^2
 &\le \left(\sum_j p_j E_j\right)
         \left(\sum_{j\ge0} c_j/E_j\right)\\
 &\le A\,[3+\lfloor\log_2 L\rfloor].
\end{aligned}
\tag{5}
\]
Indeed each term with \(2^j\le L\) contributes one, and the geometric tail \(L\sum_{2^j>L}2^{-j}\) is less than two. This is exactly where the number of costly scales changes from \(O(\ln R)\) to \(O(\ln\ln R)\): the VC upper bound caps the layer cost multiplier at \(L\), irrespective of the unknown precision.

Give the nonempty layer \(j\) absolute threshold \(b_j=b\beta_j\). If \(n_j\ge b_j\), its inverse threshold using real shares is
\[
        R_j=n_j/b_j=R S\sqrt{p_j/c_j}\le R S.
\tag{6}
\]
Since \(K\) is fixed, (5) implies \(\ln(2+R_j)\le C_K L\) on all qualifying layers. For example
\(\ln(2+R S)\le\ln(2+R)+\ln S\) and \(\ln S=O_K(1+\ln(1+\log_2 L))=O_K(L)\). Apply the better of (2), with \(\rho=E_j\gamma\), and ordinary VC on the actual layer. The resulting cost is at most
\[
 C R_j\min\{E_j,\ln(2+R_j)\}
                     \le C_K R_j c_j .
\tag{7}
\]
The same expression upper-bounds the zero cost of an omitted underpopulated layer. Summing gives
\[
 \sum_j C_K R_j c_j
   = C_K R S\sum_{p_j>0}\sqrt{p_jc_j}
   = C_K R S^2
   \le C'_K R[3+\log_2 L].
\tag{8}
\]
The union of these nets meets every original trace with at least \(b\) labels: a missed trace would meet every processed layer in fewer than \(b_j\) labels, and every omitted layer has \(n_j<b_j\). There are finitely many nonempty layers and their allocated shares sum exactly to one, so its total count would be strictly less than \(\sum_j b_j=b\). There is no equality or rounding exception, including \(b_j<1\). Intersecting any query with a substock preserves its original separated labels; no new projected or altered-range quantifier is introduced. This proves (1).

The more precise data-dependent statement is \(\tau\le C_K R(\sum_j\sqrt{p_j\min(2^j,L)})^2\). In particular a bounded \(\sum_j\sqrt{p_j2^j}\), e.g. residual energy concentrated in a uniformly bounded number of dyadic bands, already gives linear cost at the bare mean. Bounded \(q>1\) mean in the monograph satisfies this condition by exponential tail.

## 3. Abstract transfer and a limitation of this allocation method

For any row of the main scale theorem with exponent \(p_m>0\), use the transformed residual \(d_i=\delta_i^{1/p_m}\). Under the critical transformed first mean \(n^{-1}\sum d_i\le K\gamma\), the same argument uses layers \(d_i\le E_j\gamma\) and (2) with \(\rho=E_j\gamma\), giving (1). Equivalently the \(1/p_m\)-mean residual \(M_{1/p_m}\) is at most \(K^{p_m}\gamma^{p_m}\). This is a general transfer corollary and not an assertion of new optimality in rows where stronger bounds already exist (in particular the paired-projection rows). Our primary target is exactly \(m=10,\ p_m=1\).

For the payment majorant in (7), any other positive shares \(\widetilde\beta_j\) summing to one satisfy
\[
      \sum_j\frac{p_jc_j}{\widetilde\beta_j}
            \ge\left(\sum_j\sqrt{p_jc_j}\right)^2 .
\tag{9}
\]
Our shares attain equality. Under the mean budget alone, this right-hand side can grow as \(\ln\ln R\). This is only a limitation of this fixed dyadic allocation and its pointwise upper bounds, not a lower bound for actual strong nets or impossibility of further geometric arguments.

To see this on genuine sphere sites, take north pole \(x_*=(0,0,0,1)\), and the ten fixed restrictions spanned by the pairwise products (including squares) of
\((x_1,x_2,x_3,x_4-1)\). They are independent: near the pole write \(y=(x_1,x_2,x_3)\) and \(h=x_4-1<0\). A linear relation has form \(y^\mathsf T A y+h\,\ell\cdot y+c h^2=0\). Comparing \(y,-y\) at any fixed nonzero small radius first gives \(\ell=0\). Varying its directions makes \(A=a\mathrm{Id}\). Then \(\|y\|^2=-2h-h^2\), and varying \(h\) forces \(a=c=0\). Orthonormalizing this fixed span under the monograph's fixed coefficient inner product changes the maximum of the ten raw product values by fixed factors independent of all scales.

Let \(B=16\), integer \(J\ge2\), \(t_0=B^{-J}\), and \(\gamma=t_0^2\). On the real great circle use rational sites
\[
 x(t)=\left(\frac{2t}{1+t^2},0,0,\frac{1-t^2}{1+t^2}\right),\qquad
 t_j=4^j t_0,\quad j=1,\ldots,J .
\]
The raw maximum product residual at \(t_j\) is exactly \(4t_j^2/(1+t_j^2)^2\), since the first coordinate exceeds the magnitude of \(h\) for the displayed small positive \(t_j\). Thus its ratio to \(\gamma\) lies strictly between \(2B^j\) and \(4B^j\). Take relative label masses \(p_j=1/(J B^j)\) on these sites and the remainder at \(x_*\). The base inventory size \(J B^J\) makes all masses integers divided by this size; replication preserves them. The raw mean residual is less than \(4\gamma\) and after fixed orthonormalization remains \(O(\gamma)\). All these labels are physical sphere sites; the monograph's definition permits repetition of original labels. If distinct sites are desired, finitely many rational perturbations of each parameter on the same small circle arc preserve every constant-factor residual scale and the mean bound.

Choose an integer \(R\) with \(1+\lfloor\log_2R\rfloor\ge D B^J\) for a sufficiently large fixed \(D\), and at most another fixed multiple of \(B^J\). This is achieved by symbolic power-of-two replication of the base stock, using the base inventory as the absolute threshold \(b\). For the raw residuals there are \(J\) distinct dyadic bands with \(E=4B^j\); each has \(p_j c_j=4/J\) when the log cap is inactive there, so \(S^2\ge4J\). For the actual orthonormal residuals the constant-factor comparability may change the dyadic cutoff indices by a bounded additive number, but every band still contains only a bounded number of these geometric scale groups, and all except at most a fixed number of the groups are above the baseline. Their \(p_j E_j\) are bounded below by a constant times \(1/J\); the chosen \(D\) keeps the log cap inactive. Choosing one group from each occupied nonbaseline band yields \(S^2\gtrsim J\). Since \(\ln\ln(3+R)=\Theta(J)\), (9) may genuinely require a factor of this order as an upper-bound payment.

On these very same stocks, however, the actual affine cap traces on the great circle are cyclic intervals. A k-hit cyclic interval is stabbed by every k-th label in cyclic order with at most \(\lceil n/k\rceil+1\) marks (take consecutive blocks of k and mark their boundary labels, including wrap). Coincident positions share every membership sign; labels can still be ordered consecutively. So the actual geometry has a linear net here. The mass bank distinguishes the payment obstruction from a false new lower bound on the original question.

## 4. Independent replay

The replay uses exact rational arithmetic for 128 allocation banks where \(\sqrt{p_jc_j}\) all share a common radical, so every \(\beta_j\), real threshold share, \(R_j\), and objective can be checked without numerical square roots. It checks 1,122 layer slots, including 226 empty layers, 52 omitted underpopulated layers, and 561 nonempty subunit thresholds. For all 896 nonempty layers it verifies the exact integer maximum unhit count is strictly below its real allocated threshold; summing verifies the global threshold even at fractional \(b\). All 128 objective and cap-series bounds (5),(8) are exact. Six genuine rational sphere mass banks at \(J=2,3,4,6,9,12\) verify every site identity, all ten raw product residuals, their distinct dyadic cutoff intervals, the finite inventory counts, \(M_1/\gamma<4\) in raw norm, and the exact \(4/J\) per-band optimized-payment mass. The huge replication ratios are symbolic powers of two, not impossibly materialized point tables. Orthonormal norm equivalence and the general arbitrary-system theorem are analytic, not inferred from these finite examples.

The remaining question is whether (1) can be reduced to \(O(R)\) on all moving ten-equation systems at \(M_1=O(\gamma)\), or whether some true geometric lower family forces divergence. The optimized allocation argument by itself cannot remove its logarithmic number of scales under only the first moment, and the sphere mass control does not furnish such a geometric lower family. New inter-scale geometry or another method is still needed.
