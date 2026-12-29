# One-chord displacement sum-to-difference bound (phase-free)

The exact common-axis formulas in `c4-common-axis-quarter-geometry.md` imply a simple additional necessary condition requiring neither a lower bound on g nor any recovered axis coordinate. It complements the two-chord wave relation; it is not a claimed global numerical result.

For b=sqrt(g)>1, k=(b−1/b)/2, gamma=(b+1/b)/2, and a principal-angle phase theta, the two normalized displacements' difference and sum obey

    |D| = atan(k |sin theta|)/pi,
    |S| = atan((gamma−1)|sin theta cos theta|/(1+(gamma−1)sin²theta))/pi.

The denominator is at least one. For x=k|sin theta|≥0 and g<3 the alternating arctangent lower bound gives atan x>=x−x³/3 >= x(1−k²/3). The upper bound atan x<=x gives

    |S| <= (gamma−1)|sin theta|/pi.

If sin theta=0 then both vanish. Otherwise divide these two inequalities and use (gamma−1)/k=(b−1)/(b+1):

    |S| <= [(b−1)/(b+1)] / (1−k²/3) * |D|.

Both factors increase with b>=1. Thus the checker’s rational r0>sqrt(G) gives a valid exact rational constant

    K=(r0−1/r0)/2,
    C=((r0−1)/(r0+1))/(1−K²/3),

and all chords satisfy |S_i|<=C|D_i| for every actual ratio g<=G. In the original 67-variable coordinates the restored forms are

    D_i=x_(21+i)−x_(42+i)+x_64−x_63,
    S_i=x_(21+i)+x_(42+i)−2x_i+2−x_63−x_64.

A two-way exact branch splits the nonnegative and nonpositive sign of D_i, imposing in each child sign-adjusted ±S_i<=C*(±D_i). The union is exhaustive, and all three rows in each child are rational. No additional variable or trig approximations are needed. The bound is valid for g=1 by continuity, with D_i=S_i=0.

One of the 2.225 phase/unimodal-relaxation candidates in `c4-phase-2225-open-leaf-29b-uni.json` has a chord at direction zero with D≈0.01722 and S≈0.01289, whose absolute ratio ≈0.75 far exceeds the necessary C≈0.21. This demonstrates another common-axis relationship absent from the earlier independent difference bounds. The previous quarter-cell note contained a narrower interval-specific ratio estimate; the present elementary version applies universally under just an upper ratio bound and has a simpler two-way branch.
