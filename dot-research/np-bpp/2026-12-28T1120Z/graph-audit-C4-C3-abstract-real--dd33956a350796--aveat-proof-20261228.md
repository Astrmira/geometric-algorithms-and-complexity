# Global integer repeated-right-side transfer from exact real kernel repetition

Pure integral linear algebra corollary complementing the protected-prime localized Smith transfer. Uses only verified exact REAL kernel repetition of a typed permutation cover. It must not be confused with preserving all modular kernels at unprotected primes.

Let A be an actual integer base row/material matrix, A_L a typed permutation cover of uniform width L, and assume every real homogeneous lift solution is the repeated lift of a real base kernel vector. Write rep for the map repeating each base material or row coordinate on its fiber. Let av denote actual averaging over each fiber (real or rational sum divided by L). Since every base incidence maps fibers by a permutation,

A_L rep(x)=rep(Ax),
av(A_L y)=A av(y).

These are exact actual incidence identities, not an approximate averaging argument.

For any base right-hand side b, if A_L y=rep(b) over the reals, then x=av(y) solves Ax=b. The repeated vector rep(x) is a lift solution, and y−rep(x) is in the lifted real kernel and has zero mean on every fiber. By exact real repetition this difference is repeated as well, and a repeated zero-mean vector is zero. Thus y=rep(x). Conversely every base solution repeats to a lift solution. This proves exact full affine repetition for ANY repeated real RHS, including inconsistent cases (no base solution iff no lift solution).

In particular for integer b, every actual integer lift solution belongs to this repeated real affine space and therefore is exactly repeated; its common fiber values are actual integers and form a base integer solution. Conversely every base integer solution repeats to a true integer lift solution. The same argument applies to rational solutions, or to Boolean solutions with any repeated coordinate-wise domain requirement. Hence global integer feasibility of a REPEATED RHS transfers without a separate assumption at every prime. This does not say an arbitrary nonrepeated integer raw RHS obeys the same rule, nor that solving only selected local modular tests implies global integer feasibility.

For b=0 this identifies the full integral kernel lattice of the cover with the repeated integral base lattice, not just their rational spans. A given integral basis of the base kernel lattice repeats to an integral basis of the lifted kernel lattice, preserving its coefficient parameterization. Likewise a measured integer full real-kernel parameter matrix T (not necessarily integral lattice basis) repeats into an exact full real-kernel chart; actual row norms are unchanged on each fiber and for every field the rank of that PARAMETER matrix T is unchanged by row repetition. Thus verified mod3 saturation and short-row conditions on a base parameter matrix transfer to its repeated chart. This last statement concerns the parameter matrix, not arbitrary unprotected modulus rank of the ACTUAL lifted incidence matrix.

The protected-prime theorem separately gives exact modular and localized kernel/cokernel repetition for every power of a protected p because the zero-sum block is p-unit. The real argument above does not establish such a modular transfer at unprotected primes; a zero-mean nonzero modular kernel may exist there. No general unprotected Smith, nonrepeated RHS, fixedgap, or complexity consequence follows.
