# One fixed eight-point rational stock has infinitely fragmented strict trace support on a compact co-axial ellipsoid chain in R³

The prior finite-m construction does not need an m-dependent stock. Here there is one fixed rational stock of eight distinct sites, one compact continuous strictly Minkowski-ordered chain of co-axial smooth ellipsoids, and one target trace whose strict shape support has infinitely many connected components, accumulating at a limit shape. We derive its exact feasibility boundary and give explicit rational witnessing samples on both sides. The successful individual strict margins may shrink to zero at the limit; no uniform positive strict margin is asserted.

## Fixed stock and base geometric curve

Use u=899/901,z=60/901,v=399/401,w=40/401, with u²+z²=v²+w²=1 and 0.03<w−z<0.05. Let δ=10^(-6), fixed once and for all. Around every one of the four common unit-sphere points (±u,0,z),(0,±v,w), make an in-site by multiplying its horizontal coordinate by 1−δ and an out-site by 1+δ. The target is the four in-sites only.

For c∈[3,4], use the exact curve from the finite-fragmentation proof:
    t=(c−3)/100, d0=c+t, s1=z−t, s2=w−t,
    A=u²c²/[s1(2c−s1)], B=v²c²/[s2(2c−s2)], C=c²,
    S=diag(A,B,C).
The translate of the base ellipsoid K(c) with center (0,0,d0) passes through all four unperturbed points. Put h1=u²/A, h2=v²/B; these equal 1−(d0−z)²/C and 1−(d0−w)²/C respectively. Both h_i lie between 1/50 and 7/100, and s_i∈(1/20,1/10). A uniform scaled shape has matrix Q S, Q>0, and arbitrary translate center (a,b,d).

## Exact upper boundary for the scale Q

Define
    I1(d)=(1−δ)²h1+(z−d)²/C,   O1(d)=(1+δ)²h1+(z−d)²/C,
    I2(d)=(1−δ)²h2+(w−d)²/C,   O2(d)=(1+δ)²h2+(w−d)²/C,
    H=a²/A+b²/B.
Both inner x sites have squared S-distance at most Q iff
    H+I1(d)+2(1−δ)u|a|/A≤Q,
and both outer x sites have squared S-distance at least Q iff
    H+O1(d)−2(1+δ)u|a|/A≥Q.
The y analogues replace a,u,A by b,v,B and index 1 by 2. These weak inequalities are necessary even for strict/open/closed signs, so first work with weak signs.

Comparing the x-inner and x-outer conditions, and the same y conditions, gives |a|≤δu, |b|≤δv. Comparing x-inner against y-outer, and conversely y-inner against x-outer, bounds d exactly. Define
    D+ = C δ [(2−δ)h1+(2+δ)h2]/[2(w−z)],
    D− = C δ [(2+δ)h1+(2−δ)h2]/[2(w−z)],
    d+=d0+D+, d−=d0−D−.
Then I1(d+)=O2(d+), I2(d−)=O1(d−), and the two cross comparisons imply
    d−≤d≤d+−C[(1−δ)u|a|/A+(1+δ)v|b|/B]/(w−z).
In particular d−>w+2: D−/c<14δ since c h_i=2s_i−s_i²/c<0.2, w−z>0.03 and the two coefficients sum to four.

Let F(c)=O2(d+)=I1(d+), rational at rational c. Since throughout the allowed d range d−w>2,
    O2(d+)−O2(d)≥4(d+−d)/C
       ≥4[(1−δ)u|a|/A+(1+δ)v|b|/B]/(w−z).
The rightmost bound exceeds H for every nonzero horizontal center, since H≤δu|a|/A+δv|b|/B. Therefore the y-outer bound gives Q≤H+O2(d)≤F(c), with equality only possible when a=b=0 and d=d+. At equality the x-inner and y-outer constraints both have tight contacts: the trace cannot be realized strictly. The weak threshold itself is attained at that vertical center, because O1(d+)−I1(d+)=4δh1 and O2(d+)−I2(d+)=4δh2 are both positive. Thus F(c) is an exact upper feasibility boundary, not just a norm estimate.

## Strictly feasible scales immediately below F

For any g=F−Q∈(0,δ/10), set
    μ=(2d+−z−w)/C>1/4, k=g/μ, d=d+−k, a=b=0.
If k<δ and k<w−z, then
    I1(d)−Q=(k²−(w−z)k)/C<0,
    O2(d)−Q=(k²+(w−z)k)/C>0.
The other conditions remain strict: at d+ the differences O1−O2 and I1−I2 equal 4δh1 and 4δh2, and at d+−k each decreases by 2(w−z)k/C<δ/90 (whereas each original margin is >0.08δ). Here k<0.4δ follows from the chosen g and μ. Therefore Q in this interval is realized by the explicit rational center (0,0,d) whenever c,Q are rational. This proves a uniform one-sided strict feasible band below the exact boundary.

## A compact strictly ordered shape path oscillating across the feasibility boundary

The unscaled axes have logarithmic rates between 3/5 and 1 for the horizontal axes, exactly 1 for the vertical axis, as shown in the finite-fragmentation theorem. Multiplication by sqrt(F(c)) does not spoil this strict order. To check quantitatively, put f=1−s2/c, k0=D+/c. Then
    0<k0<14δ, |k0'|<2δ,
    0<f<1, |f'|<0.015, |h2'|<0.03,
    F=1+(2δ+δ²)h2+2 f k0+k0².
All bounds follow from c∈[3,4], 0.05<s_i<0.1, s_i'=-0.01; for k0' use |(c h_i)'|=|(2s_i−s_i²/c)'|<0.03. Accordingly 1<F<1+30δ and |F'|<5δ, so the additional logarithmic rate of sqrt(F) is bounded in absolute value by 10δ.

Take the infinitely many rational parameters c_j=4−2^(-j), j=0,1,..., and rational squared scaling factors
    Q_j=F(c_j)(1+e_j), e_j=(-1)^(j+1) η2^(-j), η=δ/100.
Even j have 0<F-Q_j<δ/10 and are strictly feasible by the explicit rational center just derived. Odd j have Q_j>F and cannot realize the trace even weakly. The stock has stayed fixed.

Adjacent log-axis increments remain within the strict summand cone. Indeed the contribution from sqrt(F) is at most 10δ in rate per log c. Also |e_(j+1)−e_j|=3η(c_(j+1)−c_j), so the contribution from sqrt(1+e) has magnitude at most 6η/(1−η) per log c since log c increments are at least (c_(j+1)−c_j)/4. The sum of these perturbations is less than 0.001. Thus all horizontal relative rates lie between 0.599 and 1.001, and the vertical relative rate between 0.999 and 1.001. Twice the minimum exceeds the maximum. This proves for every adjacent sampled pair min(relative axes)²>max(relative axes), the sufficient strict Minkowski comparison via normalized ellipsoid curvature. Connect the samples by log-linear interpolation of axes as before: every nontrivial subinterval remains strictly comparable. At the accumulation endpoint c=4 take the limit Q=F(4), which is strictly comparable to any earlier shape by the same summed log-inequality, or by transitivity followed by weak limit. This defines a continuous chain on a compact parameter interval. Its strict trace support has infinitely many connected components, since infinitely many even samples are separated by odd impossible samples. The terminal shape itself does not realize the strict trace by the exact threshold result.

## Exact replay

The standard-library Fraction control uses the *same* eight rational sites at 201 sample shapes and the limit. It confirms 101 strict successes by actual rational translated centers and 808 strict endpoint signs, 100 globally impossible scales by the exact threshold, and 201 independent exact strict relative-curvature comparisons. At all odd parameters the weak threshold body is separately checked against all eight signs. All axes remain co-axial and bounded; no rapidly growing coordinate magnitudes or number of sites is used. Finite-prefix denominators grow with precision j, while the point stock is fixed once and for all.

This is a strictly geometric dimension obstruction to interval support and exact greedy trace-palette selection on Minkowski-ordered shapes. It does not concern general computation or algorithmic hardness.
