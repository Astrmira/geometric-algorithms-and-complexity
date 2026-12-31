# Sharp two-direction total-motion envelope and universal supporting cuts

For two midpoint chord directions of a common reciprocal metric pair with r<=R and projective angular difference Δ in [0,pi], denote the actual signed endpoint-to-endpoint motions by S1,S2 in radians. Put k=(R−1/R)/2>0. The exact sinusoidal direction law gives tan Si=k_r sin(2θi), k_r=(r−1/r)/2<=k, with θ measured from the true principal axis. Therefore

 |tan S2−tan S1| = 2 k_r |cos(θ1+θ2) sin(θ2−θ1)| <= 2 k sin Δ.

For any real a,b with |a−b|<=M, monotonicity of atan and its derivative 1/(1+x²), which is even and decreases with |x|, give |atan a−atan b|<=2atan(M/2): among all intervals of a given length the integral of this derivative is maximal for the interval centered at zero. Since actual S_i lie strictly in (−pi/2,pi/2), this proves the **sharp** two-direction bound

 |S2−S1| <= F_R(Δ) := 2atan(k sin Δ).                 (1)

Equality is physically attained for every Δ by choosing r=R and two actual midpoint chord directions at −Δ/2,+Δ/2 relative to the same principal axis. Then tan S2=−tan S1=k sinΔ. At Δ=0 or pi, the two projective directions coincide and equality is zero. No stock realization condition beyond these two directions is required for sharpness of their envelope.

On [0,pi], F_R is concave because sin is concave and nonnegative, atan is increasing and concave on nonnegative reals. It is strictly concave on the interior since sin is strictly concave there. At rational half-angle t=tan(Δ0/2)∈[0,1], the supporting slope

 m=F_R'(Δ0)=2k cosΔ0/(1+k² sin²Δ0)

 is rational for rational R, as sine and cosine of Δ0 equal 2t/(1+t²) and (1−t²)/(1+t²). The supporting offset h0=2atan(k sinΔ0)−2m atan(t) is nonnegative by F_R(0)=0 and concavity. Our exact checker uses outward upper h>=h0/pi from rational atan series and Machin pi brackets. The reflected tangent m'=-m,h'=h+m gives the same valid normalized support at pi-Δ0; include it whenever distinct. Thus for any pair with known projective midpoint angular order i<j,

 ±[(θH_j−θL_j)−(θH_i−θL_i)] <= m(θM_j−θM_i)+h

 is a universally necessary affine inequality (common phase cancels). The checker adds one child containing one to 64 chosen supporting rows; every selected row is regenerated from its two ordered direction labels, rational tangent index, and sign. It neither imposes a false binary axis branch nor changes earlier certificates. The physical envelope is sharp; the finite seven-point/eight-point tree uses only a finite outward approximation, with no global lower claim before complete replay.

Independent tighter rational atan-bracket controls on 24 directions (including a vertical one), four real rational R bounds, and two true reciprocal factors per bound verify all 24288 actual supporting inequalities. 24 rational symmetric-direction identities separately realize the exact envelope equality relation on tan S without floating arithmetic.