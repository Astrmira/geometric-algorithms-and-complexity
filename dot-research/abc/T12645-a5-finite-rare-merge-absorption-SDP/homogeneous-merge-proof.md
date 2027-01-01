# Homogeneous rare heights merge exactly

In the finite-rare flexible-primary exact variational model, suppose all positive rare types have the SAME normalized height h_i=h>0. Then any feasible such multi-type model can be merged without decreasing its objective to a one-rare model. Consequently its exact optimum (allowing arbitrary number of equal-height rare labels) is the previously proved one-rare algebraic coefficient.

To prove it set P=ΣP_i, m=Σm_i=P h, u=Σu_i, q_src=Σq_i, L=ΣL_i and g=Σg_i. The resource D is unchanged. On each short pattern retain s,ℓ, replace j by j_tot=Σ_i j_i and y by y_tot=Σ_i y_i. All integer pattern and tail budget conditions hold. The actual scalar short interaction is exactly the sum of all old interaction matrix entries:

    C_sh^merged=Σ_a s_a[(a0 j_tot+y_tot)^2−a0² j_tot]
               =1ᵀ C_sh 1.

The cap u≤P h² and q_src≤2a0 h Σ s_a j_tot hold by summing individual caps using common h. Pair transport is now unnecessary: all antisymmetric x contributions sum zero, so g=u+q_src, and g≤2nL. Compress the original PSD block by keeping its low coordinate and summing the rare coordinates (the subspace score vector all rare types equally). Its merged rare diagonal is

    C0 P²− C_sh^merged−a0²Σ_ij b_ij.

The other entries are exactly C0 D² and C0 D P−L. Since b nonnegative and the merged rare pair term becomes only a same-type collision, increase that one diagonal by a0²Σb_ij; this is PSD and yields precisely the one-rare model's covariance condition. Objective unchanged. This model transformation is physically realizable through the earlier strict-density/sufficiency theorem, rather than a direct change to any particular array.

Common height is essential: without it the total raw square cap need not equal P(m/P)^2, and the total positive short budget can correlate primary load with larger heights. No arbitrary heterogenous merge is implied.

