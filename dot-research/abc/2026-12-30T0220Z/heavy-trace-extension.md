# Near-cubic complete-palette lower bound persists for arbitrarily heavy traces

For every fixed 0<alpha<1 and every positive exponent loss xi>0, the near-cubic trace-palette result can be strengthened: there are strictly convex rational n-point stocks and arbitrarily narrow positive coaxial metric intervals for which preserving only the traces containing at least alpha*n sample points already requires Omega_{alpha,xi}(n^(3-xi)) distinct metric coefficients. The palette may even use any positive common-axis rho outside the original interval. This is exact heavy-range trace preservation, not a lower bound on strong or weak epsilon-net size.

Modify only the arithmetic sextuple family in c4-near-cubic-complete-trace-palette-theorem.md. Let x=-m,...,m, n=2m+1, and d=(1-alpha)/100, with 0<d<1/100. Consider the six ordered center values
 c1=-(1-4d)m, c2=-m/3-3dm, c3=-m/3+3dm,
 c4= m/3-3dm, c5= m/3+3dm, c6=(1-4d)m.
They sum zero. Independently choose the first five roots r_i as integers within c_i±dm/10. Each interval has Omega_alpha(m) integer choices for sufficiently large m, and they are disjoint and in their correct increasing order. Let r6=-sum_{i=1}^5 r_i. Its deviation from c6 is at most dm/2, so it is strictly after r5 and within [-m,m]. All six roots are distinct. This gives Omega_alpha(m^5) ordered zero-sum sextuples, the same order required by the original arithmetic energy argument.

The monic polynomial P6 with these roots is negative exactly on its three bounded alternating intervals (r1,r2), (r3,r4), (r5,r6). Their total length equals
 (r6-r1)-(r3-r2)-(r5-r4)
 >= [2(1-4d)m-(d/2+d/10)m] - 2*(6d+2d/10)m
 = 2m-21dm.
Since roots are integers, the number of sample sites strictly interior to those three intervals is the total length minus 3, hence at least 2m-21dm-3 >= alpha*(2m+1) for every sufficiently large m. These sites are strict negative polynomial samples, excluding roots.

Apply the exact same common-translation injection, Wooley cubic VMVT input, Cauchy-Schwarz energy argument, and pigeonhole on integer A=(sum r_i^2)/2 as in the near-cubic theorem. Only the starting lower cardinality constant depends on alpha; one A still admits Omega_{alpha,xi}(m^(3-xi)) distinct integer cubic coefficients t=-sum r_i^3/3. Set the one common height function a0=x^6-A*x^4. For each selected sextuple choose the five roots excluding the smallest and the same eta perturbation. The full model witness P6+(eta/5)P5' has the five required strict confined signs, and preserves all signs away from the six roots since the latter have nonzero integer polynomial values and the perturbation is strictly smaller than 1/2 there. Thus every one of the already counted alpha*n negative sites remains in the witnessed full trace. The positive smallest omitted root sign follows from P5' there. The five-sign parameter simplex confines t near its separate integer center, exactly as before.

The actual rational near-circle feature transfer preserves all these finitely many strict witnesses with the same arbitrarily narrow coaxial rho interval and confines every feasible positive-rho realization of each target trace to its disjoint small center interval. If desired the model heights can again be made generic by further sufficiently small rational perturbation, preserving the heavy trace witnesses and localization while achieving the full maximum trace arrangement. Any palette retaining the family of traces with >=alpha*n sites must hit each such distinct feasible parameter interval, proving the claimed lower bound. The original proof already establishes the geometric transfer and number theoretic input; no new computational claim is needed for this strengthening.

This result is deliberately about preserving every heavy trace, not merely hitting them by a set of sample sites. Many of the constructed heavy traces share sample points, and the theorem provides no near-cubic lower bound for hitting sets or strong epsilon-nets.
