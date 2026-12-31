# Common physical scale: lower secants forced by another chord

For positive absolute reciprocal motions a,b (normalized angle units), let s=a+b and d=|a−b|. With true scale r>1, C=r+1/r, the exact single-chord motion boundary is
  cos(πd)=(C cos(πs)+2/cos(πs))/(C+2),
   0≤s≤Smax(r)=2 atan((r−1)/(r+1))/π.
The function d=D_C(s) is strictly concave and vanishes at the two endpoints, as previously proved. Its monotonicity across different scales is also strict: holding s>0 fixed in both domains,
  ∂/∂C [(C cos πs+2/cos πs)/(C+2)]
   =2(cos πs−1/cos πs)/(C+2)² <0.
Thus d is strictly increasing with C at fixed nonzero s, and C is strictly increasing with r>1.

Any actual chord e supplies a lower bound r>k, k>1 rational, if either (i) its s_e exceeds a rational upward bound on Smax(k), or (ii) its absolute angle ratio a_e/b_e or b_e/a_e exceeds k. The latter follows from the exact tangent ratio lying strictly between 1/r and r and monotonicity of tan x/x on (0,π/2).

Then any other chord f with s_f inside the domain of D_{C_k} must have d_f≥D_{C_k}(s_f), where C_k=k+1/k. This gives a universal **lower** motion envelope, complementing the old upper supporting tangents at an a priori maximum R. In particular a large-contrast chord cannot coexist with a nearly balanced very small motion on another chord.

An exact rational lower-line bank requires only rational tangent slopes t>1 and their actual motions at k. For each selected pair of sample boundary points (s_i,d_i),(s_j,d_j), s_i<s_j, compute outward rational intervals [sl_i,sh_i],[dl_i,dh_i], etc., by Machin/atan rational bounds. Choose any rational line m s+h with
  h≤min(dl_i−max(m sl_i,m sh_i), dl_j−max(m sl_j,m sh_j)).
Then the line lies below D_{C_k} on [sh_i,sl_j] by strict concavity and endpoint comparison. The origin (0,0) is allowed exactly, and sample at t=1 has d=0 exactly. Every chosen lower segment is therefore independently reproducible at rational precision.

An exact prefix split may select distinct chords e,f, a lower-bound witness type (i) or (ii), rational k, and one lower segment. For e use either the signed s_e exceeding its upward bound (one strict linear antecedent), or selected actual sign plus signed absolute ratio exceeding k (two). For f use signed s_f in the segment's open range, and both inequalities m s_f+h±(u_f+v_f)>0. The conjunction says d_f<m s_f+h while actual r>k, contradiction. Weak complements give a finite exact branch; no optimization output is part of validity. At zero motions or segment endpoints, equality stays in the cover.

This new condition enforces a common lower scale, rather than simply limiting each chord by the same R. It is not the earlier radial relation comparing the two s_e,s_f values: a highly uneven small chord can force a much greater lower scale although its sum is much smaller than the other chord. Nor is it a global contrast conclusion. The independent exact controls below use actual rational slopes and scales, separately evaluate lower lines and check genuine triggering witnesses.
