# Upper accumulation: exact exterior-ball chromatic theorem and signed-radius classification

## Result

Let ℛ⊂(0,∞) have a finite positive accumulation point R_* approached from ABOVE. Then the ranges consisting of the strict EXTERIORS of Euclidean spheres with radii in ℛ in R³ have infinite heavy chromatic number. More strongly, for every c≥1,k≥2 there is a finite stock and an exact-k trace hypergraph of such exteriors which is not properly c-colourable; at most c different allowed radii are used.

This is NOT a theorem about ordinary (bounded interior) balls with an above-accumulating radius set. Combined with the ordinary-ball theorems for infimum zero, unbounded supremum and below-accumulation, it proves: **for every infinite positive-radius set, at least one of ordinary interiors or strict exteriors has infinite heavy chromatic number in R³.** Thus the signed family of both interiors and exteriors is always unbounded-heavy-chromatic when its radius set is infinite. The last open ordinary-interior case is unchanged.

## Geometry

Choose a>1/(2R_*), and put r_0=a²R_* /(2aR_*-1)>a/2. Take the tail of permitted radii R>R_* sufficiently near R_* and define
    t_0=a²R/(2aR-1),    ρ_R=(r_0-t_0)/(r_0+t_0).
The map t_0(R) is strictly decreasing for R>1/(2a). Consequently a/2<t_0<r_0 and t_0→r_0 FROM BELOW, so the aspect ratio set has infimum zero. Apply the arbitrary sparse aspect-ratio theorem to obtain any desired c,k ellipse obstruction. Normalise each chosen ellipse as F=A(x-u)^2+B(y-v)^2-K with A+B=2 and A/B=ρ_R. Then t_0=r_0(B-A)/2 and put C_0=Au²+Bv²-K, D=A²u²+B²v²-C_0.

Use the common saddle stock P_δ=(δx,δy,δ²(x²-y²)/(2r_0)). For this ellipse choose a source ordinary ball with centre c_δ=(δAu,δBv,t_δ) and radius s_δ=√(t_δ²+δ²D). The inversion pole is o=(0,0,a), and its signed power in the source sphere is
    G=a²-2at_δ+δ²C_0.
Now the nominal G at δ=0,t=t_0 is NEGATIVE, because t_0>a/2. To impose target radius R exactly, solve
   H(t,δ)=t²+δ²D-R²(a²-2at+δ²C_0)²=0.
At t=t_0,δ=0 this holds, and
   ∂_t H(t_0,0)=2t_0+4aR²(a²-2at_0)
                =2t_0(1-2aR)<0.
The implicit function theorem using δ² as parameter provides t_δ=t_0+O(δ²), with s_δ²>0, G<0, and s_δ/|G|=R exactly. The same direct source power identity as before is
   ||P_δ-c_δ||²-s_δ²
       = δ²F(x,y)
         +δ²(t_0-t_δ)(x²-y²)/r_0
         + δ^4(x²-y²)^2/(4r_0²).
One common sufficiently small positive δ preserves all the strict source interior traces.

Invert with unit inversion radius about o. The stock avoids o. Its source sphere maps to the sphere of centre C'=o+(c_δ-o)/G and radius R exactly, with the identical algebraic power identity
    ||I(p)-C'||²-R² = (||p-c_δ||²-s_δ²)/(G||p-o||²).
Because G<0, the sign is REVERSED. Thus the image range reproducing the old source INTERIOR is the new strictly EXTERIOR sphere region, not the new bounded ordinary ball. Every actual strict incidence is preserved in this exterior interpretation.

## Combined classification and limits

Partition cases for every infinite positive set ℛ. If infimum is zero or supremum infinite, the ordinary interior theorems apply. Otherwise ℛ lies in a compact positive interval and has a finite positive accumulation point by Bolzano-Weierstrass. A sequence of distinct elements approaching it has an infinite subsequence from below or above. In the below case the usual strict interior theorem applies; in the above case the exterior theorem above applies. Hence at least one of the two signed range families is unbounded heavy chromatic.

This proof emphasises the real obstruction: on the source family of tangent balls, exterior-pole inversion has increasing radius transform and maps the source interiors to interiors; interior-pole inversion gives decreasing radius transform but maps source interiors to exteriors. One cannot use the latter to claim the missing ordinary-interior half. This is an extension of the exact-radius discussion, not a new solution of the 2025 survey ordinary-ball question (already answered for unrestricted variable radii).

The associated native control takes a=r_0=1, an original ratio ρ<1/3 and target radius R=(1-ρ)/(1-3ρ)>1. It has 90 actual inverted coordinates, 171 exterior witnesses from two exact prescribed radii strictly above 1. All 15,390 source powers, 171 negative pole powers and exact radius identities, and 342 direct image exterior-power checks (one selected and one unselected label per sphere) are checked by exact rational/radical arithmetic; the sign identity covers all image incidences.
