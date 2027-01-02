# Actual weak-zero gap reset by a saturated predecessor

Use the actual legal no-four-cap stock and backward type definitions of the corrected unified theorem. Let h_r<h_(r+1) be the actual offset-zero anchors of rows r and r+1 (the next may be saturated tail h_D), with E_h_(r+1)=lambda=e=r+1. Consider all high points Q strictly between them. Assume there is an actual point s<h_r with lambda_s=S_s=r-1. Then W_Q<=1/2. Neither s nor any other earlier point is required to have fee one. The conclusion needs no arbitrary long cup through zero anchors.

Indeed every q in the interval has lambda_q<=r: if lambda>=r+1, its edge to h_(r+1) would be type2 and require e_q<e_h_(r+1)=r+1, impossible. Therefore h_r→q is actual type2 and e_q>=r+1. For x<z within Q, type1 implies lambda_x<=r-1=lambda_s, hence s→x actual type2 A>=e_s+1>=r, precluding cup into type1 A_xz=lambda_z<=r. Conversely type2 forces cup with s directly. Increasing relative radial slope about s therefore corresponds exactly to type2 and decreasing to type1.

Let I,J and record flags be the usual radial increasing-ending and decreasing-starting ranks. The real cup s,h_r followed by an I-chain has I+1 edges (h_r→first type2 and every increasing-radial edge type2). Source S_s=r-1 implies E_q>=r+I; on nonprefix record, earlier larger-alpha x gives actual cap s,x,q and an additional +1. The decreasing J-chain followed by h_(r+1) is an actual cup of J edges: the J-chain consists of type1 edges; its final vertex has e>=r+1=e_target, so its onward edge is itself actual type1. Thus S_q<=r+1-J. A nonsuffix record has later greater-alpha x, type2 A_qx>=e_q+1>=r+2, forcing cap q,x,h_(r+1), and S_q decreases by1. The resulting exact scaled double-record inequality

    t_q >= I_q+J_q-1+indicator(nonprefix)+indicator(nonsuffix)

gives W_Q<=1/2 by the universal Kraft lemma.

If the entire gap is native lambda=r, the same mass bound holds without s: every nonlast q has later same-row q' and A_qq'>=e_q+1>=r+2, forcing cap to h_(r+1) and S_q<=r-1. Distinct positive offsets give nonlast t>=d+1 and last t>=d, with total <=1/2.

Finally if some high s in a gap after h_r has S_s=r, then lambda_s=r since S<=lambda<=r; no high q in that gap can follow s. Otherwise s→q actual type2 A>=e_s+1>=r+2 forces cap s,q,h_(r+1), violating pair margin E_h_(r+1)-S_s=1. Thus a saturated local high is a genuine last point of its gap (among all highs, including carry), and provides the preceding source for the next gap reset.

## Consecutive missing-peak consequence, arbitrary length

Suppose every regular row y=0,...,D-1 has exactly one fee-one point, its weak zero h_y; no fee-one peak occurs. Tail is saturated with weak h_D and final fee-one point. All high points are regular and partition into consecutive gaps h_y<h< h_(y+1): each follows its own row zero, all regular points precede h_D because F_h_D=1, and no point can precede h_0 (a point before h_0 would have lambda>=0 and hence type2 into e=0, impossible). Suppose for each y>=1, either its gap contains only native row-y highs or the preceding gap contains a saturated native high s of S=lambda=y-1. Then every gap has mass<=1/2, by the reset or native bound above (first gap is necessarily native). Since the D+2 fee-one points contribute D/2+1, total W<=D+1. This is an arbitrary-length adjacent-defect subfamily. It is not the full consecutive weak-defect case: long stretches of nonsaturated gaps with carry remain the relevant obstruction to extending this proof.
