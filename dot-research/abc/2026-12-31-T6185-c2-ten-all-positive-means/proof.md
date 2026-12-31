# Consequences of the global ten-equation pointwise endpoint: every positive mean, logarithmic moments, and matching linear lower

This addendum uses the full moving-ten-equation pointwise theorem in `c2_global_ten_endpoint_quasiplanar/proof.md`. That theorem resolves the monograph's formerly open **ten-equation bare first-moment linear-net sub-question of C2**, not the entire C2 frontier, nor the free C1/C3 all-scale problems. The following stronger quantitative averaging consequences need no further geometric hypothesis.

For every fixed \(q>0\), put \(M_q=(n^{-1}\sum_i\delta_i^q)^{1/q}\), in the original coefficient normalization. Then on the actual original margin-separated halfspaces,
\[
          \boxed{\quad
                \tau_k\le C_q R\ln(2+M_q/\gamma),
                \qquad R=n/k\ge1 .
            \quad}
\tag{1}
\]
For \(M_q\le K\gamma\) this is linear for **every positive q**, not only the original q=1 or the previous q>1 partial result. This is the same averaging mechanism as main Theorem paired-projections (`11-paired.tex`) for m=11,13, now justified for m=10 by the new pointwise theorem.

Indeed let \(\rho_0=\max(\gamma,M_q)\), and split original labels with cutoff \(\rho_j=2^j\rho_0\). On shells j≥1 the population fraction is at most \(2^{-q(j-1)}\) by the actual q-mean and strict lower cutoff. Assign absolute thresholds \(k_j=c_q k\,2^{-qj/2}\) with the positive constants chosen so their infinite sum is k. Apply the full logarithmic pointwise bound on every nonempty shell. As always take the whole group at a subunit threshold if convenient, and omit groups below their real assigned threshold. The net cost is at most
\[
 C_q R\sum_{j\ge0}2^{-qj/2}
               \ln(2+2^j\rho_0/\gamma)
             =O_q(R\ln(2+M_q/\gamma)).
\]
If a trace missed the resulting union, its integer counts in each of the finitely many nonempty shells would be strictly below its assigned real threshold, so summing contradicts the heavy threshold k. This also proves the claimed equality/rounding validity and permits arbitrary query margins and point precision.

A stronger statistical weakening is possible. Let \(L_i=\ln(2+\delta_i/\gamma)\) and fix \(t>1\). Write \(L_0=\max(1,(\frac1n\sum L_i^t)^{1/t})\). Split the actual labels by successive cutoffs \(2^jL_0\) in \(L_i\). On shell j one may use the genuine original residual cutoff \(\rho_j=\gamma\exp(2^jL_0)\ge\gamma\), so the full ten-equation pointwise cost multiplier is \(O(2^jL_0)\). The mass on shell j≥1 is at most \(2^{-t(j-1)}\). Assign absolute shares proportional to \(2^{-j(t-1)/2}\), summing to one. The cost is at most
\[
        C_t R L_0\sum_{j\ge0}2^{-j(t-1)/2}
                         =O_t(RL_0).
\tag{2}
\]
Thus even a bounded t-th mean of the logarithmic residual ratio with fixed t>1 suffices for linear order. The pure first-log-moment t=1, as distinct from the now solved first residual moment, is not asserted solved by this proof.

For completeness the linear lower order can be realized on a single real S³ circle with the original equation restrictions fixed. In rational stereographic coordinates take
\[
 x(u)=\left(\frac{2u}{1+u^2},0,0,\frac{1-u^2}{1+u^2}\right).
\]
Write its homogeneous numerator as \(J_0+uJ_1+u^2J_2\), where
\(J_0=(1,0,0,0,1), J_1=(0,2,0,0,0), J_2=(1,0,0,0,-1)\).
The first three Taylor columns of the homogeneous evaluation numerator belong to the four-space spanned by
\[
 J_0J_0^\mathsf T,\quad J_0J_1^\mathsf T+J_1J_0^\mathsf T,\quad
 J_0J_2^\mathsf T+J_2J_0^\mathsf T+J_1J_1^\mathsf T,\quad
 J_0J_3^\mathsf T+J_3J_0^\mathsf T ,
 \qquad J_3=(0,0,2,0,0).
\]
They are independent and lie in the homogeneous sphere-restriction hyperplane. Its Frobenius annihilator in that hyperplane has dimension ten; orthonormalizing under the monograph fixed coefficient norm makes the maximum original residual \(O(|u|^3)\) uniformly for small u by the exact higher terms of the numerator and bounded denominator.

For any integer R≥2, choose \(p=1/(B R^3)\) with fixed B sufficiently large (depending on a chosen positive residual budget K and the fixed norm), \(\gamma=p^2\), and the R actual labels \(x(2ip)\), \(i=0,\ldots,R-1\). Their maximum parameter is \(O(Rp)\), hence every \(\delta_i\le K\gamma\). The actual chord distance is
\[
 \|x(u)-x(v)\|=\frac{2|u-v|}{\sqrt{(1+u^2)(1+v^2)}}.
\]
For distinct displayed labels its square is at least \(6\gamma\) by the chosen generous spacing and sufficiently large B. The true unit-normal score with query normal equal to a selected site's x and threshold \(1-2\gamma\) is \(2\gamma\) at that site and at most \(-\gamma\) at all others (use \(x_i\cdot x_j=1-\|x_i-x_j\|^2/2\)). Thus every singleton is a true separated trace and at k=1 all R labels must be selected, proving \(\Omega(R)\). Replicating each label k times gives the same lower at arbitrary integer absolute k; if distinct positions are desired, the strict slack from the actual slightly wider spacing permits sufficiently small distinct rational perturbations of each cluster on the same circle while retaining both margin and residual bounds. The construction also obeys every positive-q critical mean bound and the stronger log-moment budget. It is an elementary lower for this specific ten-equation mean question, not a free all-scale lower.

The replay verifies exact actual Gram residuals and all strict unit-normal cap signs on six finite rational circle stocks at \(R=2,4,8,16,32,64\) in the displayed four-space. All analytic general bounds above remain separate from these finite controls.
